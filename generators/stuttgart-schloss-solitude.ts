/**
 * Schloss Solitude, Stuttgart: the rococo pleasure palace of Duke Karl Eugen
 * (Johann Friedrich Weyhing, Philippe de La Guepiere, 1763-69): the oval domed
 * White Hall between two low wings with bow-ended pavilions, on a high arcaded
 * terrace (the Altan) with four sweeping stairs, two on each long side.
 *
 *   bun generators/stuttgart-schloss-solitude.ts
 *     -> models/stuttgart-schloss-solitude.glb and .detail.glb
 *
 * The building kit comes from stuttgart-grabkapelle.ts.
 *
 * Frame: anchor 9.084331, 48.786852 (centre of the oval hall), bearing 33.15.
 * +y is the meadow side (compass 33), -y the court with the Officenbau and
 * Kavaliersbau (not in this model), +-x the bow ends. The plan is symmetrical
 * about both axes in OSM and the lidar to about 0.3 m, and drawn so.
 * y = 0 (z here) is 0.3 m under the lowest map terrain in the footprint; the
 * meadow side stands at about 0.5, the court at 1.15, the arcades' floor at 1.35
 * (court and floor raised 0.2 m over the lidar to clear the map's smoother terrain).
 *
 * Sources
 * - OSM (ODbL): relation/18864672 with its outline way/1369392476 (terrace and
 *   stairs), way/16349152 (palace), relation/9521787.
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz
 *   Deutschland - Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de:
 *   deck, eaves, ridges, dome and stair heights, plan of roofs, chimneys, stairs.
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "Schloss Solitude Südseite.jpg", Harke, CC BY-SA 3.0 (south front, middle)
 *   "Schloss Solitude Mitteltrakt Südseite.jpg", CatalpaSpirit, CC BY-SA 4.0 (south front, middle)
 *   "Schloss Solitude Stuttgart 44.JPG", Dr. Bernd Gross, CC BY-SA 3.0 de (south, oblique)
 *   "Schloss Solitude Stuttgart 39.JPG", Dr. Bernd Gross, CC BY-SA 3.0 de (passage, close)
 *   "Schloss Solitude Stuttgart 48.JPG", Dr. Bernd Gross, CC BY-SA 3.0 de (balustrade, close)
 *   "Schloss Solitude Stuttgart 09.JPG", Dr. Bernd Gross, CC BY-SA 3.0 de (north front)
 *   "Schloss Solitude Nordseite 2012 (1).jpg", Harke, CC BY-SA 3.0 (from the north-east)
 *   "Schloss Solitude Nordseite 2012 (3).jpg", Harke, CC BY-SA 3.0 (from the north-west)
 *   "3 Schloss Solitude (Stuttgart) Innenhof von Osten.jpg", R.kaelcke, CC BY-SA 4.0 (arcades from the east)
 *   "Aerial image of Solitude Palace (view from the northeast).jpg", Carsten Steger, CC BY-SA 4.0 (from the air, north-east)
 *   "Schloss Solitude - panoramio (1).jpg", qwesy qwesy, CC BY 3.0 (whole)
 *   "20201122 Schloss Solitude in der Dämmerung.jpg", Schrauber5, CC BY-SA 4.0 (dusk, lighting)
 *
 * Measured: plan, deck 5.65, wing eaves 12.05, wing ridge 15.3, hall cornice 16.4,
 * parapet 17.8, the stairs' slope. Scaled from photos: bays, windows,
 * pilasters, dome curve, platform (22.5, within the lidar's 22.4 to 23.3), arcades (4 + 1 + 3 + 1 + 4 arches to each end), the arches
 * under the stairs, railing, vane. Estimated: moulding depths, the arcades'
 * inner wall (taken straight down from the palace's) and its windows, the depth of
 * the rooms under the stairs, the number of steps. The west and east ends are drawn alike.
 * The crown is a viewing platform with an iron railing and a small vane: photos from
 * 1952 to 2025 show no figure on the dome.
 * Left out: carved ornament finer than a boss, shutter louvres, the oval windows'
 * inner ring, the joints of the arcades' rustication, inscriptions, lanterns, downpipes, the
 * gates, the barrier chains, the glass casing round the iron steps by the west chimney, the
 * second colour of the gilded medallions and vane.
 * The arcades' back wall and ceiling, the rooms under the stairs and the passage's vault are
 * drawn in the slate's dark tone: every photo shows them as dark openings.
 * Night: "20201122 Schloss Solitude in der Dämmerung.jpg" shows only the arcades lit
 * from inside; the palace's shuttered windows are dark.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { face, faceAt, makeKit, offset, poly, triangulate, writeModel, type Face, type XY } from './stuttgart-grabkapelle'

// heights over y = 0
const DK = 5.65 // terrace deck
const FLR = 1.35 // arcade floor
const CEIL = 5.1
const EAV = 12.05, RDG = 15.3, PK = 15.9 // wings: top of cornice, ridge, the pavilions' peak
const HC0 = 15.35, HC = 16.4, HP = 17.8 // the hall's cornice and parapet
const PLAT = 22.5
const GN = 0.5, GS = 1.32 // foot of the stairs on the meadow side and in the court (terrain up to 1.25)
// plan
const A = 9.9, B = 7.7 // the hall's oval
const YW = 5.4, YP = 8.0, XP = 27.6, X0 = 18.95 // wings, pavilions
const TY = 12.15, TX = 31.3, TB = 6.2, TI = 14.9 // terrace
const AX = 25.5, AR = 4.69, TR = 8.5 // the bow ends of palace and terrace

const rad = (d: number) => (d * Math.PI) / 180
const el = (x: number, k = 1): XY => [x * k, B * k * Math.sqrt(Math.max(0, 1 - (x * x) / (A * A)))]
const mir = (q: XY[], gx: number, gy: number): XY[] => q.map(([x, y]): XY => [x * gx, y * gy])
/** A ring from its first-quadrant points (from the +x axis round to the +y axis), mirrored about both axes; counter-clockwise. */
function four(q: XY[]): XY[] {
  const all = [...q, ...mir(q, -1, 1).reverse(), ...mir(q, -1, -1), ...mir(q, 1, -1).reverse()]
  return all.filter((p, i) => { const r = all[(i + all.length - 1) % all.length]; return Math.hypot(p[0] - r[0], p[1] - r[1]) > 1e-6 })
}

export function buildSolitude(detail: boolean) {
  const K = makeKit(detail)
  const { box, fbox, cap, lathe, limb, lump, fpoly } = K
  const render = new Part(), trim = new Part(), stone = new Part(), slate = new Part(), shutter = new Part(), glass = new Part()
  const both = (f: (g: number) => void) => { f(-1); f(1) }
  const quad4 = (f: (gx: number, gy: number) => void) => { both((gx) => both((gy) => f(gx, gy))) }

  const HW = detail ? HC0 + 0.1 : HC - 0.05 // where the hall's walls end
  // ===== small parts =====
  const archPts = (s: number, w: number, sp: number, n: number, rise = w / 2): XY[] => Array.from({ length: n + 1 }, (_: unknown, i: number): XY => [s + (w / 2) * Math.cos((Math.PI * i) / n), sp + rise * Math.sin((Math.PI * i) / n)])
  /** A raised band following a line of points in a face's plane, `T` wide to the outside (line runs counter-clockwise), `d` proud. */
  const frame = (part: Part, F: Face, inner: XY[], outer: XY[], d: number, closed = false) => {
    const m = inner.length, cx = inner.reduce((s: number, p: XY) => s + p[0], 0) / m, cz = inner.reduce((s: number, p: XY) => s + p[1], 0) / m
    for (let i = 0; i < (closed ? m : m - 1); i++) {
      const j = (i + 1) % m
      poly(part, [F.P(...inner[i], d), F.P(...outer[i], d), F.P(...outer[j], d), F.P(...inner[j], d)], F.N)
      for (const [r, g] of [[outer, 1], [inner, -1]] as [XY[], number][]) {
        const ex = r[j][0] - r[i][0], ez = r[j][1] - r[i][1]; let n: XY = [ez, -ex]
        if ((n[0] * ((r[i][0] + r[j][0]) / 2 - cx) + n[1] * ((r[i][1] + r[j][1]) / 2 - cz)) * g < 0) n = [-n[0], -n[1]]
        poly(part, [F.P(...r[i], 0), F.P(...r[j], 0), F.P(...r[j], d), F.P(...r[i], d)], [n[0] * F.t[0], n[0] * F.t[1], n[1]])
      }
    }
    if (!closed) for (const i of [0, m - 1]) poly(part, [F.P(...inner[i], 0), F.P(...outer[i], 0), F.P(...outer[i], d), F.P(...inner[i], d)], [0, 0, -1])
  }
  /** Tall shutters: two leaves with rails, square or round headed. */
  const shutters = (F: Face, s: number, w: number, h0: number, hs: number, round: boolean, fr: Part = trim) => {
    const n = detail ? 6 : 4, D0 = 0.13, D = 0.06
    const out: XY[] = [[s - w / 2, h0], [s + w / 2, h0], ...(round ? archPts(s, w, hs, n) : [[s + w / 2, hs], [s - w / 2, hs]] as XY[])]
    poly(shutter, out.map(([a, b]) => F.P(a, b, detail ? (round ? D : D0) : 0.07)), F.N)
    if (!detail) return
    const T = 0.2
    if (!round) { // a plain raised surround
      fbox(fr, F, s - w / 2 - T, s + w / 2 + T, h0, hs + T, 0, 0.06, 'kb'); fbox(shutter, F, s - 0.05, s + 0.05, h0, hs - 0.02, D0, D0 + 0.05, 'ktb')
      for (const f of [0.34, 0.68]) { const h = h0 + (hs - h0) * f; fbox(shutter, F, s - w / 2, s + w / 2, h - 0.06, h + 0.06, D0, D0 + 0.035, 'klr') }
      return
    }
    const inn: XY[] = [[s + w / 2, h0], ...(round ? archPts(s, w, hs, n) : [[s + w / 2, hs], [s - w / 2, hs]] as XY[]), [s - w / 2, h0]]
    const ou: XY[] = [[s + w / 2 + T, h0], ...(round ? archPts(s, w + 2 * T, hs, n) : [[s + w / 2 + T, hs + T], [s - w / 2 - T, hs + T]] as XY[]), [s - w / 2 - T, h0]]
    frame(fr, F, inn, ou, 0.13)
    fbox(shutter, F, s - 0.05, s + 0.05, h0, hs + (round ? w / 2 - 0.03 : 0), D, D + 0.07, 'ktb') // where the leaves meet
    for (const f of [0.34, 0.68]) { const h = h0 + (hs - h0) * f; fbox(shutter, F, s - w / 2, s + w / 2, h - 0.06, h + 0.06, D, D + 0.05, 'klr') }
  }
  /** An oval window with a moulded ring and glazing bars. */
  const oval = (F: Face, s: number, h: number, a: number, b: number, garland = false) => {
    const n = detail ? 12 : 8, at = (r: number, i: number): XY => [s + (a + r) * Math.cos((2 * Math.PI * i) / n), h + (b + r) * Math.sin((2 * Math.PI * i) / n)]
    const ring = (r: number) => Array.from({ length: n }, (_: unknown, i: number) => at(r, i))
    if (!detail) { poly(trim, ring(0.22).map((p) => F.P(...p, 0.06)), F.N); poly(glass, ring(0).map((p) => F.P(...p, 0.12)), F.N); return }
    poly(glass, ring(0).map((p) => F.P(...p, 0.06)), F.N)
    frame(trim, F, ring(0), ring(0.24), 0.16, true)
    fbox(trim, F, s - 0.04, s + 0.04, h - b, h + b, 0.06, 0.13, 'ktb'); fbox(trim, F, s - a, s + a, h - 0.04, h + 0.04, 0.06, 0.125, 'klr')
    if (garland) both((g) => { const P = (x: number, z: number): V3 => F.P(s + g * x, h + z, 0.05); limb(trim, P(a + 0.36, 0.1), P(a + 0.4, -0.55), 0.1, 0.13, 4); limb(trim, P(a + 0.4, -0.55), P(a + 0.12, -1.05), 0.12, 0.09, 4) })
  }
  const boss = (F: Face, pts: XY[], d: number, part: Part = trim) => {
    const c: XY = [pts.reduce((q: number, p: XY) => q + p[0], 0) / pts.length, pts.reduce((q: number, p: XY) => q + p[1], 0) / pts.length]
    pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; poly(part, [F.P(p[0], p[1], 0), F.P(q[0], q[1], 0), F.P(c[0], c[1], d)], F.N) })
  }
  /** A small rounded lump: an eight-sided stone, half sunk in the wall. */
  const knob = (part: Part, F: Face, s: number, h: number, d: number, w: number, hh: number) => {
    const R: XY[] = [[s + w, h], [s, h + hh], [s - w, h], [s, h - hh]], c = F.P(s, h, 0)
    R.forEach((p, i) => { const q = R[(i + 1) % 4], a = F.P(...p, d * 0.45), b = F.P(...q, d * 0.45), out: V3 = [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1], (a[2] + b[2]) / 2 - c[2]]
      poly(part, [a, b, F.P(s, h, d)], out); poly(part, [F.P(...p, -0.02), F.P(...q, -0.02), b, a], [out[0] - F.N[0] * 0.01, out[1] - F.N[1] * 0.01, out[2]]) })
  }
  const pil = (F: Face, s: number, w: number, h0: number, h1: number, d = 0.14) => fbox(trim, F, s - w / 2, s + w / 2, h0, h1, 0, d, 'ktb')

  /** A balustrade along a path of [x, y, z] (z: the ground it stands on), rail 0.95 m over it; the path is its centre line. */
  const balustrade = (path: V3[], o: { closed?: boolean; piers?: number[]; every?: number; raked?: boolean } = {}) => {
    const n = path.length, t = 0.2
    const xy = path.map((p): XY => [p[0], p[1]])
    const side = (d: number): XY[] => xy.map((p, i) => {
      const e = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
      const has0 = i > 0 || o.closed, has1 = i < n - 1 || o.closed
      const n0 = has0 ? e(xy[(i + n - 1) % n], p) : e(p, xy[i + 1]), n1 = has1 ? e(p, xy[(i + 1) % n]) : n0, k = 1 + n0[0] * n1[0] + n0[1] * n1[1]
      return [p[0] + ((n0[0] + n1[0]) * d) / k, p[1] + ((n0[1] + n1[1]) * d) / k]
    })
    const bar = (part: Part, d: number, z0: number, z1: number, bottom: boolean) => {
      const R = side(d), Q = side(-d), m = o.closed ? n : n - 1
      for (let i = 0; i < m; i++) {
        const j = (i + 1) % n, zi = path[i][2], zj = path[j][2], out: V3 = [R[i][0] - Q[i][0], R[i][1] - Q[i][1], 0]
        poly(part, [[...R[i], zi + z0], [...R[j], zj + z0], [...R[j], zj + z1], [...R[i], zi + z1]] as V3[], out)
        poly(part, [[...Q[i], zi + z0], [...Q[j], zj + z0], [...Q[j], zj + z1], [...Q[i], zi + z1]] as V3[], [-out[0], -out[1], 0])
        tri2(part, [...R[i], zi + z1], [...R[j], zj + z1], [...Q[j], zj + z1], [...Q[i], zi + z1], 1)
        if (bottom) tri2(part, [...R[i], zi + z0], [...R[j], zj + z0], [...Q[j], zj + z0], [...Q[i], zi + z0], -1)
      }
      if (!o.closed) for (const [i, k] of [[0, 1], [n - 1, n - 2]]) poly(part, [[...R[i], path[i][2] + z0], [...Q[i], path[i][2] + z0], [...Q[i], path[i][2] + z1], [...R[i], path[i][2] + z1]] as V3[], [xy[i][0] - xy[k][0], xy[i][1] - xy[k][1], 0])
    }
    if (!detail) { bar(stone, t, 0, 0.95, !o.raked); return }
    if (!o.raked) bar(stone, t, 0, 0.2, true); bar(stone, t + 0.03, 0.75, 0.95, true)
    // piers at the ends, at the corners named, and between them; balusters elsewhere
    const segs = o.closed ? n : n - 1, len: number[] = [0]
    for (let i = 0; i < segs; i++) len.push(len[i] + Math.hypot(xy[(i + 1) % n][0] - xy[i][0], xy[(i + 1) % n][1] - xy[i][1]))
    const L = len[segs], at = (u: number): { p: V3; d: XY; sl: number } => {
      let i = 0; while (i < segs - 1 && len[i + 1] < u) i++
      const j = (i + 1) % n, f = (u - len[i]) / (len[i + 1] - len[i]), l = len[i + 1] - len[i]
      return { p: [path[i][0] + (path[j][0] - path[i][0]) * f, path[i][1] + (path[j][1] - path[i][1]) * f, path[i][2] + (path[j][2] - path[i][2]) * f], d: [(xy[j][0] - xy[i][0]) / l, (xy[j][1] - xy[i][1]) / l], sl: (path[j][2] - path[i][2]) / l }
    }
    const PW = 0.75
    let fix = (o.piers ?? []).map((i) => len[i])
    if (!o.closed) fix = [PW / 2, ...fix, L - PW / 2]
    fix.sort((a, b) => a - b)
    const stops: number[] = [], ev = o.every ?? 4.2
    for (let i = 0; i < fix.length - (o.closed ? 0 : 1); i++) { const a = fix[i], b = i + 1 < fix.length ? fix[i + 1] : fix[0] + L, m = Math.max(1, Math.round((b - a) / ev)); for (let k = 0; k < m; k++) stops.push(a + ((b - a) * k) / m) }
    if (!o.closed) stops.push(fix[fix.length - 1])
    const corner = new Set((o.piers ?? []).map((i) => len[i]))
    stops.forEach((u) => {
      const cor = corner.has(u), pw = cor ? 0.4 : PW
      const { p, d, sl } = at(Math.min(L - 1e-6, u % L)), E = faceAt([p[0], p[1]], [d[1], -d[0]], pw / 2), F: Face = { ...E, P: (s: number, h: number, q = 0) => E.P(s, h + sl * (s - pw / 2), q) }
      fbox(stone, F, 0, pw, p[2] + (o.raked ? -0.05 : 0.1), p[2] + 0.8, -t + 0.02, t - 0.02, cor || o.raked ? 'b' : 'tb')
    })
    for (let i = 0; i < stops.length - (o.closed ? 0 : 1); i++) {
      const a = stops[i] + PW / 2, b = (i + 1 < stops.length ? stops[i + 1] : stops[0] + L) - PW / 2, m = Math.max(1, Math.round((b - a) / 0.8))
      if (b - a < 0.4) continue
      for (let k = 0; k < m; k++) {
        const { p, d } = at((a + ((b - a) * (k + 0.5)) / m) % L), z = p[2]
        const R = (r: number, zz: number): V3[] => [[1.2, 0], [-0.7, 1.1], [-0.7, -1.1]].map(([u, v]): V3 => [p[0] + r * (u * d[0] - v * d[1]), p[1] + r * (u * d[1] + v * d[0]), zz])
        const rs = [R(0.09, z + (o.raked ? -0.08 : 0.18)), R(0.14, z + 0.38), R(0.07, z + 0.8)]
        for (let q = 0; q < 2; q++) for (let e = 0; e < 3; e++) { const g = (e + 1) % 3, a0 = rs[q][e], b0 = rs[q][g]; poly(stone, [a0, b0, rs[q + 1][g], rs[q + 1][e]], [(a0[0] + b0[0]) / 2 - p[0], (a0[1] + b0[1]) / 2 - p[1], 0]) }
      }
    }
  }
  /** Two triangles for a quad that may be twisted, facing up (+1) or down. */
  function tri2(part: Part, a: V3, b: V3, c: V3, d: V3, up: number) { poly(part, [a, b, c], [0, 0, up]); poly(part, [a, c, d], [0, 0, up]) }

  // ===== the palace =====
  // the bow: window facets round 0 and 42 degrees
  const bowA = [11, 31, 53, 63.6]
  const bow: XY[] = bowA.map((d): XY => [AX + AR * Math.cos(rad(d)), AR * Math.sin(rad(d))])
  bow[3] = [XP, 4.2]
  const NOTCH: XY[] = [[X0, YP], [X0 - 0.12, 6.85], [17.6, 5.55], [17.25, YW]]
  const hallX = [7.06, 5.75, 3.75, 1.3]
  const quarter: XY[] = [...bow, [XP, YP], ...NOTCH, [TI + 0.2, YW], ...hallX.map((x) => el(x))]
  const ring = four(quarter)
  // walls edge by edge
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], F = face(a, b), mx = Math.abs(a[0] + b[0]) / 2, my = Math.abs(a[1] + b[1]) / 2, m = F.L / 2
    const inEnd = Math.min(Math.abs(a[0]), Math.abs(b[0])) > TI + 0.1, hall = Math.max(Math.abs(a[0]), Math.abs(b[0])) < 7.1 && my > 5.3
    const z0 = inEnd ? CEIL + 0.1 : DK - 0.1
    if (inEnd) poly(slate, [F.P(0, FLR - 0.1), F.P(F.L, FLR - 0.1), F.P(F.L, CEIL), F.P(0, CEIL)], F.N) // the arcades' back wall, in shade
    poly(render, [F.P(0, z0), F.P(F.L, z0), F.P(F.L, hall ? HW : EAV - 0.1), F.P(0, hall ? HW : EAV - 0.1)], F.N)
    const wing = (s: number) => {
      shutters(F, s, 1.2, DK, 8.75, false)
      if (detail) { K.archBand(trim, F, s, 1.36, 9.12, 0.14, 0.1, 5); K.disc(trim, F, s, 9.42, 0.33, 0.12, 8); boss(F, [[s - 0.15, 9.85], [s + 0.15, 9.85], [s + 0.2, 10.4], [s - 0.2, 10.4]], 0.24) }
      else K.archPane(trim, F, s, 1.2, 8.75, 9.4, 0.07, 4)
    }
    const pilaster = (s: number, w = 0.5) => { if (!detail && my < 7.9) { K.pane(trim, F, s, w, DK, EAV - 0.7, 0.08); return } pil(F, s, w, DK, EAV - 0.75); if (detail) { fbox(trim, F, s - w / 2 - 0.06, s + w / 2 + 0.06, EAV - 1.05, EAV - 0.75, 0, 0.21, 'k') } }
    const lowWin = (s: number, door = false) => { // the arcades' inner wall
      const h0 = door ? FLR : FLR + 0.8, w = door ? 1.3 : 1.1
      if (!detail) return // lost in the shade
      K.pane(glass, F, s, w, h0, 3.9, 0.14)
      fbox(stone, F, s - w / 2 - 0.18, s + w / 2 + 0.18, h0, 4.08, 0, 0.08, 'kb')
      if (!door) fbox(stone, F, s - w / 2 - 0.25, s + w / 2 + 0.25, h0 - 0.18, h0, 0, 0.18, 'k')
      fbox(trim, F, s - 0.04, s + 0.04, h0, 3.9, 0.14, 0.2, 'ktb'); for (const h of [0.6]) fbox(trim, F, s - w / 2, s + w / 2, h0 + (3.9 - h0) * h - 0.035, h0 + (3.9 - h0) * h + 0.035, 0.14, 0.19, 'klr')
    }
    const rev = (x: number) => (Math.abs(a[0]) < Math.abs(b[0]) ? x - Math.abs(a[0]) : Math.abs(a[0]) - x) // place by |x|
    if (Math.abs(my - YW) < 0.01) { // the wing's straight wall, in two pieces either side of the arcade's end wall
      for (const x of [8.35, 10.9, 13.45]) if (rev(x) > 0.7 && rev(x) < F.L - 0.7) wing(rev(x))
      if (mx > TI) wing(rev(16.1)); else for (const x of [7.35, 9.62, 12.18]) pilaster(rev(x))
      if (mx > TI) { pilaster(rev(17.02), 0.4); pilaster(rev(TI + 0.38), 0.4); lowWin(rev(16.2)) } else if (detail) pilaster(rev(TI - 0.12), 0.24)
    } else if (Math.abs(my - YP) < 0.01) {
      for (const g of [-1, 1]) { wing(m + g * 1.45); if (inEnd) lowWin(m + g * 1.45) }
      for (const s of [0.27, m, F.L - 0.27]) pilaster(s)
    } else if (mx > 17.6 && mx < 18.9 && F.L > 1.5) wing(m)
    else if (Math.abs(mx - XP) < 0.01) { wing(m); pilaster(0.27); pilaster(F.L - 0.27, 0.4); lowWin(m) }
    else if (mx > XP && F.L > 1.6) { wing(m); lowWin(m, mx > 30) }
    else if (mx > XP) pilaster(m, 0.45)
    // the hall
    else if (hall && F.L > 2.3 && mx < 0.1) { // the middle bay: door, hood, oval with its scrolled arch
      shutters(F, m, 1.7, DK, 8.75, true, trim)
      both((g) => { const s = m + g * 1.14; pil(F, s, 0.26, DK, 8.3, 0.12); if (detail) { fbox(trim, F, s - 0.17, s + 0.17, 8.3, 9.75, 0, 0.3, 'k'); knob(trim, F, s, 9.3, 0.55, 0.18, 0.42) } else fbox(trim, F, s - 0.17, s + 0.17, 8.3, 9.75, 0, 0.25, 'k') })
      const n = detail ? 8 : 4, hw = 1.75, R = 2.35, zc = 11.15 - R, a0 = Math.asin(hw / R), hd = 0.6
      const q = (k: number, o: number): XY => { const t = a0 - (2 * a0 * k) / n; return [m + (R + o) * Math.sin(t), zc + (R + o) * Math.cos(t)] }
      fbox(trim, F, m - hw, m + hw, 9.75, 9.98, 0, hd, 'k')
      if (detail) fpoly(trim, F, [[m - hw, 9.98], [m + hw, 9.98], ...Array.from({ length: n + 1 }, (_: unknown, k: number) => q(k, 0))], 0.12)
      for (let k = 0; k < n; k++) {
        const p0 = q(k, 0), p1 = q(k + 1, 0), r0 = q(k, 0.22), r1 = q(k + 1, 0.22)
        poly(trim, [F.P(...p0, hd), F.P(...p1, hd), F.P(...r1, hd), F.P(...r0, hd)], F.N)
        poly(trim, [F.P(...r0, 0), F.P(...r1, 0), F.P(...r1, hd), F.P(...r0, hd)], [0, 0, 1])
        poly(trim, [F.P(...p0, 0), F.P(...p1, 0), F.P(...p1, hd), F.P(...p0, hd)], [0, 0, -1])
      }
      for (const k of [0, n]) poly(trim, [F.P(...q(k, 0), 0), F.P(...q(k, 0), hd), F.P(...q(k, 0.22), hd), F.P(...q(k, 0.22), 0)], [(k ? -1 : 1) * F.t[0], (k ? -1 : 1) * F.t[1], 0])
      oval(F, m, 13.0, 0.62, 0.84, true)
      if (detail) {
        K.archBand(trim, F, m, 2.1, 13.35, 0.24, 0.24, 8); both((g) => { knob(trim, F, m + g * 1.2, 13.25, 0.34, 0.24, 0.24) })
        boss(F, [[m - 0.2, 14.3], [m + 0.2, 14.3], [m + 0.26, 14.95], [m - 0.26, 14.95]], 0.36)
        both((g) => limb(trim, F.P(m + g * 0.4, 11.72, 0.1), F.P(m + g * 1.2, 11.4, 0.1), 0.2, 0.12, 5)) // the reclining ornaments on the hood
      }
    } else if (hall && Math.abs(mx - 4.75) < 0.2) {
      shutters(F, m, 1.45, DK, 8.6, true)
      oval(F, m, 13.0, 0.55, 0.76)
      if (detail) { fbox(trim, F, m - 0.62, m + 0.62, 10.75, 11.45, 0, 0.1, 'k'); boss(F, [[m - 0.28, 9.45], [m + 0.28, 9.45], [m + 0.32, 10.0], [m - 0.32, 10.0]], 0.3); fbox(trim, F, m - 0.75, m + 0.75, 10.05, 10.2, 0, 0.16, 'k'); boss(F, [[m - 0.3, 14.1], [m + 0.3, 14.1], [m + 0.2, 14.7], [m - 0.2, 14.7]], 0.25) }
      else K.pane(trim, F, m, 1.2, 10.75, 11.45, 0.06)
    } else if (hall) { // paired giant pilasters on projecting blocks
      const wide = F.L > 2, off = wide ? 0.62 : 0.4, w = wide ? 0.72 : 0.56
      both((g) => {
        const s = m + g * off
        pil(F, s, w, 8.2, 14.15, 0.18)
        if (detail) pil(F, s, w * 0.8, DK, 7.15, 0.18)
        if (detail) { // Corinthian capital: a bell, two volutes and an abacus
          for (const [h0, h1, e, d] of [[14.15, 14.28, 0.04, 0.24], [14.28, 14.95, 0.0, 0.26], [14.95, 15.12, 0.1, 0.4]]) fbox(trim, F, s - w / 2 - e, s + w / 2 + e, h0, h1, 0, d, 'k')
          both((e) => knob(trim, F, s + e * w * 0.38, 14.8, 0.46, 0.17, 0.17)); boss({ ...F, P: (x: number, h: number, d = 0) => F.P(x, h, d + 0.26) }, [[s - 0.22, 14.35], [s + 0.22, 14.35], [s, 14.85]], 0.14)
        }
      })
      const bw = off + w / 2 + 0.08
      if (!detail) fbox(trim, F, m - bw + 0.05, m + bw - 0.05, 14.15, 15.1, 0, 0.3, 'k')
      fbox(trim, F, m - bw, m + bw, detail ? 7.15 : DK, 8.2, 0, 0.34, detail ? 'k' : 'kb')
      if (detail) fbox(trim, F, m - bw - 0.07, m + bw + 0.07, 7.98, 8.2, 0, 0.42, 'k')
    }
  })
  // cornices of the wings (the hall's drum hides their inner ends)
  const wingRing = four([...bow, [XP, YP], ...NOTCH, [6.2, YW]])
  const wr = wingRing
  const mould = (part: Part, r: XY[], o0: number, o1: number, z0: number, z1: number, o: { top?: boolean; bottom?: boolean; skipHall?: boolean } = {}) => {
    const P0 = offset(r, o0), P1 = offset(r, o1)
    r.forEach((a, i) => {
      const j = (i + 1) % r.length, b = r[j]
      if (o.skipHall && Math.max(Math.abs(a[0]), Math.abs(b[0])) < 6.3) return
      const out: V3 = [b[1] - a[1], a[0] - b[0], 0]
      poly(part, [[...P1[i], z0], [...P1[j], z0], [...P1[j], z1], [...P1[i], z1]] as V3[], out)
      if (o.bottom !== false) poly(part, [[...P0[i], z0], [...P0[j], z0], [...P1[j], z0], [...P1[i], z0]] as V3[], [0, 0, -1])
      if (o.top) poly(part, [[...P0[i], z1], [...P0[j], z1], [...P1[j], z1], [...P1[i], z1]] as V3[], [0, 0, 1])
    })
  }
  if (detail) { mould(trim, wr, -0.05, 0.1, EAV - 0.75, EAV - 0.45, { skipHall: true, top: true }); mould(trim, wr, -0.05, 0.24, EAV - 0.45, EAV - 0.22, { skipHall: true, top: true }) }
  mould(trim, wr, -0.05, 0.42, EAV - (detail ? 0.22 : 0.45), EAV, { skipHall: true })

  // ----- wing roofs: slate, a slight bell-cast, hips to a peak under the last chimney
  const ev = offset(wingRing, 0.5)
  const PX = 22.0
  const mid = (e: V3, r: V3): V3 => [(e[0] * 0.55 + r[0] * 0.45), (e[1] * 0.55 + r[1] * 0.45), e[2] + (r[2] - e[2]) * 0.36]
  wingRing.forEach((a, i) => {
    const j = (i + 1) % wingRing.length, b = wingRing[j]
    if (Math.max(Math.abs(a[0]), Math.abs(b[0])) < 6.3) return
    const z = EAV + 0.09, ea: V3 = [...ev[i], z], eb: V3 = [...ev[j], z], g = Math.sign(a[0] + b[0]), out: V3 = [b[1] - a[1], a[0] - b[0], Math.hypot(b[1] - a[1], a[0] - b[0]) * 1.5]
    const straight = Math.abs(Math.abs(a[1]) - YW) < 0.01 && Math.abs(Math.abs(b[1]) - YW) < 0.01
    const apex = (e: V3): V3 => (straight ? [e[0], 0, RDG] : [g * PX, 0, PK])
    const ra = straight ? apex(ea) : ([g * PX, 0, PK] as V3), rb = straight ? apex(eb) : ra, ma = mid(ea, ra), mb = mid(eb, rb)
    // at the wing's end the two slopes share one valley line
    const vx = (e: V3) => Math.abs(Math.abs(e[1]) - Math.abs(ev[wingRing.findIndex((p) => p[0] === 17.25 && p[1] === YW)][1])) < 1e-6
    const rr = (e: V3, r: V3, m: V3): [V3, V3] => (vx(e) && Math.abs(e[0]) > 10 ? [mid(e, [e[0], 0, RDG]), [e[0], 0, RDG]] : [m, r])
    const [m0, r0] = rr(ea, ra, ma), [m1, r1] = rr(eb, rb, mb)
    if (detail) { poly(slate, [ea, eb, m1], out); poly(slate, [ea, m1, m0], out); poly(slate, [m0, m1, r1], out); poly(slate, [m0, r1, r0], out) } else { poly(slate, [ea, eb, r1], out); if (r0 !== r1) poly(slate, [ea, r1, r0], out) }
    if (!straight && r0 !== r1) poly(slate, [r0, r1, [g * PX, 0, PK]], out)
    poly(slate, [ea, eb, [...ev[j], EAV - 0.02], [...ev[i], EAV - 0.02]] as V3[], [out[0], out[1], 0]) // the gutter's edge
    const pi = offset(wingRing, 0.36)[i], pj = offset(wingRing, 0.36)[j]
    poly(slate, [[...ev[i], EAV - 0.02], [...ev[j], EAV - 0.02], [...pj, EAV - 0.02], [...pi, EAV - 0.02]] as V3[], [0, 0, -1])
  })
  // chimneys: sandstone boxes under dark slabs
  both((g) => { for (const [x, top, w] of [[10.9, 16.55, 0.75], [16.5, 16.55, 0.75], [21.95, 17.1, 0.95]]) {
    box(stone, g * x - w, g * x + w, -0.55, 0.55, 14.4, top - 0.18, 'tb'); box(slate, g * x - w - 0.14, g * x + w + 0.14, -0.69, 0.69, top - 0.18, top)
  } })

  // ----- the hall over the wings
  const hx = [0, 1.3, 3.75, 5.75, 7.06, 7.35, ...(detail ? [9.0] : []), 9.72]
  const hq: XY[] = hx.slice(1).reverse().map((x) => el(x)), oq = four(hq)
  oq.forEach((a, i) => {
    const b = oq[(i + 1) % oq.length]
    if (Math.min(Math.abs(a[0]), Math.abs(b[0])) < 7.0) return
    const F = face(a, b), mx = Math.abs(a[0] + b[0]) / 2
    poly(render, [F.P(0, EAV - 0.5), F.P(F.L, EAV - 0.5), F.P(F.L, HW), F.P(0, HW)], F.N)
    if (mx > 8 && mx < 8.5) oval(F, F.L * 0.5, 13.7, 0.5, 0.7)
  })
  if (detail) { mould(trim, oq, -0.05, 0.12, HC0, HC0 + 0.3, { top: true }); mould(trim, oq, -0.05, 0.3, HC0 + 0.5, HC0 + 0.68, { top: true }); mould(trim, oq, -0.05, 0.12, HC0 + 0.3, HC0 + 0.5) }
  if (detail) { mould(trim, oq, -0.05, 0.62, HC0 + 0.68, HC - 0.1); mould(slate, oq, -0.05, 0.7, HC - 0.1, HC, { top: true }) } else mould(trim, oq, -0.05, 0.64, HC0 + 0.55, HC, { top: true })
  if (detail) oq.forEach((a, i) => { // dentils
    const F = face(a, oq[(i + 1) % oq.length]), n = Math.max(1, Math.round(F.L / 0.72))
    for (let k = 0; k < n; k++) { const s = (F.L * (k + 0.5)) / n; fbox(trim, F, s - 0.17, s + 0.17, HC0 + 0.32, HC0 + 0.5, 0.1, 0.27, 'kt') }
  })
  // parapet: alternating plain and rosette panels under a dark coping
  const oi = offset(oq, -0.4)
  oq.forEach((a, i) => {
    const j = (i + 1) % oq.length, b = oq[j], F = face(a, b)
    poly(render, [F.P(0, HC - 0.05), F.P(F.L, HC - 0.05), F.P(F.L, HP - 0.05), F.P(0, HP - 0.05)], F.N)
    poly(render, [[...oi[i], HC - 0.05], [...oi[j], HC - 0.05], [...oi[j], HP - 0.05], [...oi[i], HP - 0.05]] as V3[], [-F.o[0], -F.o[1], 0])
    if (F.L > 1.2) {
      const e = 0.16
      if (detail) { frame(trim, F, [[e + 0.1, HC + 0.36], [F.L - e - 0.1, HC + 0.36], [F.L - e - 0.1, HP - 0.32], [e + 0.1, HP - 0.32]], [[e, HC + 0.26], [F.L - e, HC + 0.26], [F.L - e, HP - 0.22], [e, HP - 0.22]], 0.1, true)
        const n = Math.round((F.L - 0.7) / 0.62), rows = Math.abs(a[0] + b[0]) / 2 < 0.1 || Math.abs(Math.abs(a[0] + b[0]) / 2 - 4.75) < 0.2 || Math.abs(a[0] + b[0]) / 2 > 8
        if (rows) for (let k = 0; k < n; k++) { const s = 0.35 + ((F.L - 0.7) * (k + 0.5)) / n, h = (HC + HP) / 2 + 0.02; boss(F, Array.from({ length: 6 }, (_: unknown, q: number): XY => [s + 0.23 * Math.cos((Math.PI * q) / 3), h + 0.23 * Math.sin((Math.PI * q) / 3)]), 0.12) }
      }
    }
  })
  { const o = offset(oq, 0.14), n = offset(oq, -0.5) // coping
    oq.forEach((_, i) => { const j = (i + 1) % oq.length, d = face(oq[i], oq[j]).N
      if (!detail) { poly(slate, [[...oi[i], HP - 0.05], [...oi[j], HP - 0.05], [...oq[j], HP - 0.05], [...oq[i], HP - 0.05]] as V3[], [0, 0, 1]); return }
      poly(trim, [[...o[i], HP - 0.05], [...o[j], HP - 0.05], [...o[j], HP + 0.1], [...o[i], HP + 0.1]] as V3[], d); poly(trim, [[...n[i], HP - 0.05], [...n[j], HP - 0.05], [...n[j], HP + 0.1], [...n[i], HP + 0.1]] as V3[], [-d[0], -d[1], 0])
      poly(slate, [[...n[i], HP + 0.1], [...n[j], HP + 0.1], [...o[j], HP + 0.1], [...o[i], HP + 0.1]] as V3[], [0, 0, 1])
      poly(trim, [[...oq[i], HP - 0.05], [...oq[j], HP - 0.05], [...o[j], HP - 0.05], [...o[i], HP - 0.05]] as V3[], [0, 0, -1]); poly(trim, [[...oi[i], HP - 0.05], [...oi[j], HP - 0.05], [...n[j], HP - 0.05], [...n[i], HP - 0.05]] as V3[], [0, 0, -1]) })
  }
  // the gutter walk behind it and the oval dome
  const ND = detail ? 32 : 16
  const ovalRing = (a: number, b: number, z: number): V3[] => Array.from({ length: ND }, (_: unknown, i: number): V3 => { const t = (2 * Math.PI * (i + 0.5)) / ND; return [a * Math.cos(t), b * Math.sin(t), z] })
  const DZ = 17.0, dome: [number, number][] = [[0, 1], [0.2, 0.955], [0.38, 0.88], [0.55, 0.775], [0.7, 0.655], [0.85, 0.52], [1, 0.405]]
  cap(slate, offset(oq, -0.35), [], DZ, true)
  const lev = detail ? dome : dome.filter((_, i) => i % 2 === 0)
  const dr = lev.map(([s, k]) => ovalRing(8.6 * k, 6.55 * k, DZ - 0.05 + (PLAT - DZ) * s))
  for (let k = 0; k < dr.length - 1; k++) for (let i = 0; i < ND; i++) { const j = (i + 1) % ND; poly(slate, [dr[k][i], dr[k][j], dr[k + 1][j], dr[k + 1][i]], [dr[k][i][0] + dr[k][j][0], (dr[k][i][1] + dr[k][j][1]) * 1.4, 6]) }
  const pr = (a: number, z: number) => ovalRing(a, a * 0.8, z)
  { const r0 = pr(3.6, PLAT - 0.12), r1 = pr(3.6, PLAT + 0.12) // the platform
    for (let i = 0; i < ND; i++) { const j = (i + 1) % ND; poly(slate, [r0[i], r0[j], r1[j], r1[i]], [r0[i][0], r0[i][1], 0]) }
    poly(slate, r1, [0, 0, 1]); poly(slate, r0, [0, 0, -1]) }
  // iron railing: two rails on posts, scrollwork as crossed bars
  { const z = PLAT + 0.12, RA = 3.45, m = detail ? 28 : 10, at = (i: number, h: number, a = RA): V3 => { const t = (2 * Math.PI * i) / m; return [a * Math.cos(t), a * 0.8 * Math.sin(t), z + h] }
    const strip = (h0: number, h1: number, e: number) => { for (let i = 0; i < m; i++) {
      const o: V3 = [at(i + 0.5, 0)[0], at(i + 0.5, 0)[1] * 1.5, 0]
      poly(slate, [at(i, h0, RA + e), at(i + 1, h0, RA + e), at(i + 1, h1, RA + e), at(i, h1, RA + e)], o); poly(slate, [at(i, h0, RA - e), at(i + 1, h0, RA - e), at(i + 1, h1, RA - e), at(i, h1, RA - e)], [-o[0], -o[1], 0])
      poly(slate, [at(i, h1, RA + e), at(i + 1, h1, RA + e), at(i + 1, h1, RA - e), at(i, h1, RA - e)], [0, 0, 1]); poly(slate, [at(i, h0, RA + e), at(i + 1, h0, RA + e), at(i + 1, h0, RA - e), at(i, h0, RA - e)], [0, 0, -1])
    } }
    strip(1.02, 1.14, 0.06); if (detail) { strip(0.12, 0.2, 0.04) }
    for (let i = 0; i < m; i += detail ? 2 : 5) limb(slate, at(i, -0.05), at(i, 1.05), 0.045, 0.045, 4)
    if (detail) for (let i = 0; i < m; i += 2) { limb(slate, at(i, 0.18), at(i + 2, 0.86), 0.028, 0.028, 4); limb(slate, at(i + 2, 0.18), at(i, 0.86), 0.028, 0.028, 4) }
    // the hatch and the vane
    if (detail) box(slate, -0.45, 0.45, -0.4, 0.4, z - 0.02, z + 0.95, 'b')
    limb(slate, [0, 0, z], [0, 0, z + 3.0], 0.06, 0.04, detail ? 6 : 4)
    box(trim, 0.03, 0.62, -0.035, 0.035, z + 2.6, z + 2.85) }
  // dormers on the two long sides, chimney blocks at the ends
  both((g) => {
    const F = faceAt([0, g * 6.42], [0, g], 1), z0 = DZ, w = 0.92, ZS = 18.95
    const n = detail ? 6 : 3, hd = (o: number, k: number): XY => [1 + (w + o) * Math.cos((Math.PI * k) / n), ZS + (0.62 + o) * Math.sin((Math.PI * k) / n)]
    const front: XY[] = [[1 - w, z0], [1 + w, z0], ...Array.from({ length: n + 1 }, (_: unknown, k: number) => hd(0, k))]
    poly(trim, front.map((p) => F.P(...p, 0)), F.N)
    both((e) => poly(render, [F.P(1 + e * w, z0, 0), F.P(1 + e * w, z0, -3.2), F.P(1 + e * w, ZS, -3.2), F.P(1 + e * w, ZS, 0)], [e * F.t[0], e * F.t[1], 0]))
    for (let k = 0; k < n; k++) { const p = hd(0.1, k), q = hd(0.1, k + 1), p0 = hd(0, k), q0 = hd(0, k + 1), a = (Math.PI * (k + 0.5)) / n, u: V3 = [Math.cos(a) * F.t[0], Math.cos(a) * F.t[1], Math.sin(a)]
      poly(slate, [F.P(...p, 0.12), F.P(...q, 0.12), F.P(...q, -3.2), F.P(...p, -3.2)], u)
      poly(slate, [F.P(...p, 0.12), F.P(...q, 0.12), F.P(...q0, 0.12), F.P(...p0, 0.12)], F.N); poly(slate, [F.P(...p0, 0.12), F.P(...q0, 0.12), F.P(...q0, -0.02), F.P(...p0, -0.02)], [-u[0], -u[1], -u[2]]) }
    both((e) => { const k = e > 0 ? 0 : n, p = hd(0.1, k), p0 = hd(0, k); poly(slate, [F.P(...p, 0.12), F.P(...p0, 0.12), F.P(...p0, -3.2), F.P(...p, -3.2)], [0, 0, -1]) })
    K.archPane(glass, F, 1, 1.1, 18.0, 18.55, 0.06, detail ? 6 : 3)
    if (detail) { fbox(trim, F, 0.96, 1.04, 18.0, 19.08, 0.06, 0.12, 'ktb'); for (const a of [0.55, Math.PI - 0.55]) { const c = Math.cos(a), s = Math.sin(a); poly(trim, [F.P(1 - 0.035 * s, 18.5 + 0.035 * c, 0.12), F.P(1 + 0.035 * s, 18.5 - 0.035 * c, 0.12), F.P(1 + 0.52 * c + 0.035 * s, 18.5 + 0.52 * s - 0.035 * c, 0.12), F.P(1 + 0.52 * c - 0.035 * s, 18.5 + 0.52 * s + 0.035 * c, 0.12)], F.N) } }
    box(render, g * 8.3 - 0.75, g * 8.3 + 0.75, -0.7, 0.7, DZ - 0.05, 18.35, 'tb'); box(slate, g * 8.3 - 0.88, g * 8.3 + 0.88, -0.83, 0.83, 18.35, 18.52)
  })
  if (detail) both((g) => { // the iron steps from the wings' ridges to the parapet
    const P = (x: number, y: number, z: number): V3 => [g * x, y, z]
    for (const y of [-0.55, 0.55]) {
      limb(slate, P(12.0, y, 15.1), P(9.7, y, 17.75), 0.07, 0.07, 4); limb(slate, P(12.0, y, 16.6), P(9.7, y, 18.9), 0.045, 0.045, 4)
      for (const f of [0, 0.5, 1]) limb(slate, P(12.0 - 2.3 * f, y, 15.0 + 2.65 * f), P(12.0 - 2.3 * f, y, 16.6 + 2.3 * f), 0.045, 0.045, 4)
    }
    for (let k = 5; k < 9; k++) { const x = 11.8 - 0.25 * k, z = 15.33 + 0.29 * k; box(slate, g * x - 0.14, g * x + 0.14, -0.55, 0.55, z - 0.05, z) }
  })

  // ===== the terrace =====
  // One stair's plan, first quadrant: inner and outer edge, and the height along them
  const In: XY[] = [[3.2, 11.75], [5.7, 12.75], [8.8, 13.75], [10.0, 14.4], [11.4, 15.65], [12.15, 17.05], [12.5, 18.6], [12.6, 20.2]]
  const Ou: XY[] = [[8.6, 8.7], [11.7, 10.2], [TI, TY], [16.0, 13.5], [16.95, 15.2], [17.4, 16.8], [17.6, 18.5], [17.7, 20.2]]
  const hz = (g: number) => [DK, 4.85, 3.9, 3.35, 3.35, 2.42, 1.45, g]
  const SUB = detail ? 2 : 1
  const curve = (P: XY[], flat: number[]) => (s: number): XY => {
    const i = Math.min(P.length - 2, Math.floor(s + 1e-9)), f = s - i, p1 = P[i], p2 = P[i + 1]
    if (flat.includes(i) || !detail) return [p1[0] + (p2[0] - p1[0]) * f, p1[1] + (p2[1] - p1[1]) * f]
    const p0 = P[Math.max(0, i - 1)], p3 = P[Math.min(P.length - 1, i + 2)]
    return [0, 1].map((k) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * f + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * f * f + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * f * f * f)) as XY
  }
  const I = curve(In, [0, 1, 3]), O = curve(Ou, [])
  const sList = (a: number, b: number) => Array.from({ length: (b - a) * SUB + 1 }, (_: unknown, k: number) => a + k / SUB)
  // the deck: the terrace's outline less the stairwells, round the palace
  const tA = [10.2, 21.3, 41.7]
  const tb: XY[] = [...tA.map((d): XY => [AX + TR * Math.cos(rad(d)), TR * Math.sin(rad(d))]), [TX, TB]]
  const outerO = sList(0, 2).map((s) => O(s)) // from the top step out to the front
  const deckQ: XY[] = [...tb, [TX, TY], ...[...outerO].reverse(), In[0], [1.9, 12.2]]
  const deck = four(deckQ)
  cap(stone, deck, [[...ring].reverse()], DK, true)

  /** An arcade wall from a to b (outside to the right of travel), its openings from the floor, wall thickness t inwards. */
  const TH = 0.75, AW = 2.6, SPR = 3.5
  const arcadeWall = (a: XY, b: XY, a2: XY, b2: XY, cs: number[]) => {
    const F = face(a, b), n = detail ? 8 : 3, L0 = 0
    const notch = (L: number, c: number[], z0: number): XY[] => [[0, z0], ...c.flatMap((s): XY[] => [[s - AW / 2, z0], ...archPts(s, AW, SPR, n).reverse(), [s + AW / 2, z0]]), [L, z0], [L, CEIL + 0.02], [0, CEIL + 0.02]]
    const dd = (p: XY[]) => p.filter((q, i) => { const r = p[(i + p.length - 1) % p.length]; return Math.hypot(q[0] - r[0], q[1] - r[1]) > 1e-6 })
    for (const t of triangulate(dd(notch(F.L, cs, L0)))) poly(render, t.map(([s, h]): V3 => F.P(s, h)), F.N)
    const G = face(b2, a2), off = (a2[0] - a[0]) * F.t[0] + (a2[1] - a[1]) * F.t[1]
    for (const t of triangulate(dd(notch(G.L, cs.map((s) => G.L - (s - off)).reverse(), FLR - 0.2)))) poly(render, t.map(([s, h]): V3 => G.P(s, h)), G.N)
    for (const s of cs) {
      const pts: XY[] = [[s + AW / 2, FLR - 0.2], ...archPts(s, AW, SPR, n), [s - AW / 2, FLR - 0.2]]
      for (let i = 0; i < pts.length - 1; i++) { const p = pts[i], q = pts[i + 1], mx = (p[0] + q[0]) / 2 - s, mz = i === 0 || i === pts.length - 2 ? 0 : (p[1] + q[1]) / 2 - SPR
        poly(render, [F.P(...p, 0), F.P(...q, 0), F.P(...q, -TH), F.P(...p, -TH)], [-mx * F.t[0], -mx * F.t[1], -mz]) }
      if (detail) { // keystone and the rusticated arch's edge
        K.archBand(render, F, s, AW, SPR, 0.3, 0.07, 8)
        fbox(render, F, s - 0.17, s + 0.17, SPR + AW / 2 - 0.02, CEIL, 0, 0.16, 'kt')
      }
    }
    if (detail) { // pier bases of dark sandstone
      const edges = [0, ...cs.flatMap((s) => [s - AW / 2, s + AW / 2]), F.L]
      for (let i = 0; i < edges.length; i += 2) { const e0 = edges[i] + (i === 0 ? 0 : 0), e1 = edges[i + 1]; if (e1 - e0 < 0.12) continue
        fbox(stone, F, e0, e1, 0, FLR + 0.5, 0, 0.1, 'kb') }
    }
  }
  both((g) => {
    // the wall's outside line, travelling counter-clockwise, and its inside line
    const line: XY[] = [[TI + 0.0, -TY], [TX, -TY], [TX, -TB], ...mir([...tb].slice(0, 3), 1, -1).reverse(), ...tb, [TX, TY], [TI, TY]].map(([x, y]): XY => [x, y])
    const L2: XY[] = g > 0 ? line : mir(line, -1, 1).reverse() // mirrored line reversed keeps the outside to the right
    const inner = L2.map((p, i): XY => { // mitred offset inwards
      const e = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
      const n0 = i > 0 ? e(L2[i - 1], p) : e(p, L2[i + 1]), n1 = i < L2.length - 1 ? e(p, L2[i + 1]) : n0, k = 1 + n0[0] * n1[0] + n0[1] * n1[1]
      return [p[0] - ((n0[0] + n1[0]) * TH) / k, p[1] - ((n0[1] + n1[1]) * TH) / k]
    })
    for (let i = 0; i < L2.length - 1; i++) {
      const a = L2[i], b = L2[i + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1])
      const long = l > 12, cs = long ? [17.75, 21.25, 24.75, 28.25].map((x) => Math.abs(x * g - a[0])).sort((p, q) => p - q) : l > 2.95 ? [l / 2] : []
      arcadeWall(a, b, inner[i], inner[i + 1], cs)
    }
    // gallery: end walls, ceiling, floor
    const xi = g * (TI + 0.2), gal: XY[] = [...inner.map((p): XY => (Math.abs(Math.abs(p[0]) - TI) < 0.01 ? [xi, p[1]] : p))]
    // walk the palace's wall back from the end of the gallery
    const ringEnd = (() => { const st = ring.findIndex((p) => Math.abs(p[0] - xi) < 1e-6 && p[1] * g < 0), out: XY[] = []; for (let k = 0; k < ring.length; k++) { const p = ring[(st + k) % ring.length]; out.push(p); if (k > 0 && Math.abs(p[0] - xi) < 1e-6) break } return out })()
    const area: XY[] = [...gal, ...[...ringEnd].reverse()]
    cap(slate, area, [], CEIL, false)
    cap(stone, area, [], FLR, true)
    for (const s of [-1, 1]) poly(slate, [[xi, s * YW, FLR - 0.2], [xi, s * (TY - TH), FLR - 0.2], [xi, s * (TY - TH), CEIL], [xi, s * YW, CEIL]], [g, 0, 0])
    // sills of the openings and two steps all round (High)
    const stepN = detail ? 2 : 1
    const outl = (d: number): XY[] => L2.map((p, i): XY => { const e = (a: XY, b: XY): XY => { const q = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / q, -(b[0] - a[0]) / q] }, n0 = i > 0 ? e(L2[i - 1], p) : e(p, L2[i + 1]), n1 = i < L2.length - 1 ? e(p, L2[i + 1]) : n0, k = 1 + n0[0] * n1[0] + n0[1] * n1[1]; return [p[0] + ((n0[0] + n1[0]) * d) / k, p[1] + ((n0[1] + n1[1]) * d) / k] })
    for (let k = 0; k < stepN; k++) {
      const zt = FLR - k * 0.18, A0 = k === 0 ? inner : outl(0.45 * k), A1 = outl(0.45 * (k + 1))
      for (let i = 0; i < L2.length - 1; i++) {
        const n: V3 = [L2[i + 1][1] - L2[i][1], L2[i][0] - L2[i + 1][0], 0]
        poly(stone, [[...A0[i], zt], [...A0[i + 1], zt], [...A1[i + 1], zt], [...A1[i], zt]] as V3[], [0, 0, 1])
        poly(stone, [[...A1[i], k === stepN - 1 ? 0 : zt - 0.18], [...A1[i + 1], k === stepN - 1 ? 0 : zt - 0.18], [...A1[i + 1], zt], [...A1[i], zt]] as V3[], n)
      }
      for (const i of [0, L2.length - 1]) poly(stone, [[...L2[i], 0], [...A1[i], 0], [...A1[i], zt], [...L2[i], zt]] as V3[], [-g, 0, 0])
    }
  })

  // the deck's edge: a sandstone cornice, then the balustrade
  { const o = offset(deck, 0.28), n = deck.length
    const isWell = (p: XY) => Math.abs(p[0]) < TI - 0.01 && Math.abs(p[0]) > 3.21
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = deck[i], b = deck[j]
      const F = face(a, b), well = isWell(a) || isWell(b)
      if (well && Math.min(Math.abs(a[0]), Math.abs(b[0])) < 3.3) continue // the top step
      if (well) { poly(render, [F.P(0, 3), F.P(F.L, 3), F.P(F.L, DK), F.P(0, DK)], F.N); continue } // the wall over the stair
      poly(stone, [[...o[i], CEIL + 0.12], [...o[j], CEIL + 0.12], [...o[j], DK], [...o[i], DK]] as V3[], F.N)
      poly(stone, [[...deck[i], CEIL], [...deck[j], CEIL], [...o[j], CEIL + 0.12], [...o[i], CEIL + 0.12]] as V3[], [F.N[0], F.N[1], -1])
      poly(stone, [[...a, DK], [...b, DK], [...o[j], DK], [...o[i], DK]] as V3[], [0, 0, 1])
      for (const [k, q] of [[i, a], [j, b]] as [number, XY][]) if (Math.abs(q[0]) > TI - 0.01 && Math.abs(q[0]) < TI + 0.01) poly(stone, [[...q, CEIL], [...o[k], CEIL + 0.12], [...o[k], DK], [...q, DK]] as V3[], [-Math.sign(q[0]), 0, 0])
    }
  }
  both((g) => { // round each end, from stairwell to stairwell
    const q: XY[] = [...outerO.map((p): XY => p), [TX, TY], ...[...tb].reverse()]
    const end = [...mir(q, 1, -1), ...[...q].reverse()].map(([x, y]): XY => [x * g, y])
    const sh = end.map((p): XY => [p[0] - Math.sign(p[0]) * (Math.abs(p[0]) > 16 ? 0.05 : 0), p[1] - Math.sign(p[1]) * (Math.abs(p[1]) > 12 ? 0.05 : 0)])
    const m = outerO.length
    balustrade(sh.map((p): V3 => [...p, DK]), { piers: [m - 1, m, m + 1, m + 1 + 6 + 1, m + 1 + 6 + 2, m + 1 + 6 + 3].filter((i) => i < sh.length - 1), every: 3.5 })
    balustrade(([[3.2, 11.75], [1.9, 12.15], [-1.9, 12.15], [-3.2, 11.75]] as XY[]).map(([x, y]): V3 => [x, y * g, DK]), { piers: [1, 2], every: 4.2 })
  })

  // ----- the stairs -----
  quad4((gx, gy) => {
    const g = gy > 0 ? GN : GS, hs = hz(g + 0.02), zAt = (s: number) => { const i = Math.min(6, Math.floor(s + 1e-9)); return hs[i] + (hs[i + 1] - hs[i]) * (s - i) }
    const M = (p: XY): XY => [p[0] * gx, p[1] * gy]
    // treads: equal risers; the landing falls out of the height profile
    const N = detail ? 30 : 6, ss: number[] = [0]
    for (let k = 1; k <= N; k++) { const z = DK - ((DK - g) * k) / N; let lo = 0, hi = 7; for (let q = 0; q < 40; q++) { const m = (lo + hi) / 2; if (zAt(m) > z) lo = m; else hi = m } ss.push(k === N ? 7 : (lo + hi) / 2) }
    for (let k = 0; k < N; k++) {
      const z1 = DK - ((DK - g) * k) / N, z0 = DK - ((DK - g) * (k + 1)) / N, a = M(I(ss[k])), b = M(O(ss[k])), c = M(O(ss[k + 1])), d = M(I(ss[k + 1]))
      const n: V3 = [(c[0] + d[0] - a[0] - b[0]) / 2, (c[1] + d[1] - a[1] - b[1]) / 2, 0]
      poly(stone, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]] as V3[], n) // riser below the level z1
      // the tread at z0, split at the curves' vertices
      const cut = [ss[k], ...sList(0, 7).filter((s) => s > ss[k] + 1e-3 && s < ss[k + 1] - 1e-3), ss[k + 1]]
      for (let q = 0; q < cut.length - 1; q++) poly(stone, [[...M(I(cut[q])), z0], [...M(O(cut[q])), z0], [...M(O(cut[q + 1])), z0], [...M(I(cut[q + 1])), z0]] as V3[], [0, 0, 1])
    }
    poly(stone, [[...M(I(7)), 0], [...M(O(7)), 0], [...M(O(7)), g], [...M(I(7)), g]] as V3[], [0, gy, 0])
    // the two walls: outside faces 0.22 m out of the tread's edge, top 0.12 over the steps' line
    const W = 0.22, lift = 0.14
    const wall = (C: (s: number) => XY, s0: number, side: number, arches: boolean) => {
      const L = sList(s0, 7), P = L.map(C)
      const nrm = P.map((p, i): XY => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(-(b[1] - a[1]) / l) * side, ((b[0] - a[0]) / l) * side] })
      const out = P.map((p, i): XY => [p[0] + nrm[i][0] * W, p[1] + nrm[i][1] * W]), inn = P.map((p, i): XY => [p[0] - nrm[i][0] * W, p[1] - nrm[i][1] * W])
      const top = L.map((s) => zAt(s) + lift), up = detail ? 0 : 0.93
      const pz = (i: number) => Math.min(g + 0.45, top[i] - 0.03) // the plinth never rises over the string
      for (let i = 0; i < L.length - 1; i++) {
        const s = Math.floor(L[i] + 1e-9), n: V3 = [(nrm[i][0] + nrm[i + 1][0]) * gx, (nrm[i][1] + nrm[i + 1][1]) * gy, 0], a = M(out[i]), b = M(out[i + 1])
        if (!(arches && (s === 0 || s === 1 || s === 3))) {
          poly(render, [[...a, 0], [...b, 0], [...b, top[i + 1] - 0.3], [...a, top[i] - 0.3]] as V3[], n)
          if (detail) poly(stone, [[...M(P[i].map((v, k) => v + nrm[i][k] * (W + 0.1)) as XY), 0], [...M(P[i + 1].map((v, k) => v + nrm[i + 1][k] * (W + 0.1)) as XY), 0], [...M(P[i + 1].map((v, k) => v + nrm[i + 1][k] * (W + 0.1)) as XY), pz(i + 1)], [...M(P[i].map((v, k) => v + nrm[i][k] * (W + 0.1)) as XY), pz(i)]] as V3[], n)
          if (detail) poly(stone, [[...a, pz(i)], [...b, pz(i + 1)], [...M(P[i + 1].map((v, k) => v + nrm[i + 1][k] * (W + 0.1)) as XY), pz(i + 1)], [...M(P[i].map((v, k) => v + nrm[i][k] * (W + 0.1)) as XY), pz(i)]] as V3[], [0, 0, 1])
        }
        // the string: a sandstone band under the balustrade
        const e = (k: number, d: number): XY => M([P[k][0] + nrm[k][0] * d, P[k][1] + nrm[k][1] * d])
        poly(stone, [[...e(i, W + 0.1), top[i] - 0.32], [...e(i + 1, W + 0.1), top[i + 1] - 0.32], [...e(i + 1, W + 0.1), top[i + 1] + up], [...e(i, W + 0.1), top[i] + up]] as V3[], n)
        tri2(stone, [...e(i, W + 0.1), top[i] + up], [...e(i + 1, W + 0.1), top[i + 1] + up], [...e(i + 1, -W), top[i + 1] + up], [...e(i, -W), top[i] + up], 1)
        tri2(stone, [...e(i, W + 0.1), top[i] - 0.32], [...e(i + 1, W + 0.1), top[i + 1] - 0.32], [...e(i + 1, W - 0.02), top[i + 1] - 0.32], [...e(i, W - 0.02), top[i] - 0.32], -1)
        poly(stone, [[...e(i, -W), Math.max(0, top[i] - 0.75)], [...e(i + 1, -W), Math.max(0, top[i + 1] - 0.75)], [...e(i + 1, -W), top[i + 1] + up], [...e(i, -W), top[i] + up]] as V3[], [-n[0], -n[1], 0])
      }
      const k = L.length - 1, z = top[k] + up, tip = M([P[k][0] + nrm[k][0] * (W + 0.1), P[k][1] + nrm[k][1] * (W + 0.1)])
      poly(stone, [[...tip, 0], [...M(inn[k]), 0], [...M(inn[k]), z], [...tip, z]] as V3[], [0, gy, 0])
      if (s0 > 0 || !detail) { const q = M([P[0][0] + nrm[0][0] * (W + 0.1), P[0][1] + nrm[0][1] * (W + 0.1)]); poly(stone, [[...q, 0], [...M(inn[0]), 0], [...M(inn[0]), top[0] + up], [...q, top[0] + up]] as V3[], [-gx, -gy, 0]) }
      // its balustrade, and a round newel at the foot
      const path = P.slice(0, -1).map((p, i): V3 => [...M(p), top[i] - 0.02])
      if (s0 === 0) path.shift()
      if (detail) balustrade(path, { every: 3.6, raked: true })
      const c = M(P[k]); lathe(stone, c[0], c[1] - gy * 0.1, detail ? [[0.52, 0], [0.52, g + 0.25], [0.42, g + 0.32], [0.42, g + 1.05], [0.52, g + 1.08], [0.52, g + 1.22], [0, g + 1.22]] : [[0.48, 0], [0.48, g + 1.2], [0, g + 1.2]], detail ? 8 : 4)
    }
    wall(I, 0, 1, true); wall(O, 2, -1, false)

    // the inner wall's flat facets with their openings
    const facet = (i: number, f: (F: Face, m: number, top: (s: number) => number) => void) => {
      const nn = (k: number): XY => { const P = sList(0, 7).map(I), q = k * SUB, a = P[Math.max(0, q - 1)], b = P[q + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [In[k][0] - ((b[1] - a[1]) / l) * W, In[k][1] + ((b[0] - a[0]) / l) * W] }
      const a = M(nn(i)), b = M(nn(i + 1)), fl = gx * gy < 0, F = fl ? face(a, b) : face(b, a), za = zAt(i) + lift - 0.3, zb = zAt(i + 1) + lift - 0.3
      f(F, F.L / 2, (s: number) => (fl ? za + ((zb - za) * s) / F.L : zb + ((za - zb) * s) / F.L))
    }
    const hole = (F: Face, m: number, top: (s: number) => number, w: number, sp: number, dep: number, niche: boolean, z0: number) => {
      const n = detail ? 8 : 4, R = archPts(m, w, sp, n)
      if (niche) { // a sill below it
        for (const t of triangulate([[0, 0], [F.L, 0], [F.L, top(F.L)], [0, top(0)]], [[[m - w / 2, z0], [m + w / 2, z0], ...R]])) poly(render, t.map(([s, h]): V3 => F.P(s, h)), F.N)
      } else for (const t of triangulate([[0, 0], [m - w / 2, 0], ...[...R].reverse(), [m + w / 2, 0], [F.L, 0], [F.L, top(F.L)], [0, top(0)]])) poly(render, t.map(([s, h]): V3 => F.P(s, h)), F.N)
      const zb = niche ? z0 : 0, pts: XY[] = [[m + w / 2, zb], ...R, [m - w / 2, zb]]
      for (let i = 0; i < pts.length - 1; i++) { const p = pts[i], q = pts[i + 1], mx = (p[0] + q[0]) / 2 - m, mz = i === 0 || i === pts.length - 2 ? 0 : (p[1] + q[1]) / 2 - sp; poly(niche ? render : slate, [F.P(...p, 0), F.P(...q, 0), F.P(...q, -dep), F.P(...p, -dep)], [-mx * F.t[0], -mx * F.t[1], -mz]) }
      poly(niche ? render : slate, [[m - w / 2, zb] as XY, [m + w / 2, zb] as XY, ...R].map((p) => F.P(p[0], p[1], -dep)), F.N)
      if (niche) poly(stone, [F.P(m - w / 2, z0, 0), F.P(m + w / 2, z0, 0), F.P(m + w / 2, z0, -dep), F.P(m - w / 2, z0, -dep)], [0, 0, 1])
      if (detail && !niche) { K.archBand(stone, F, m, w, sp, 0.2, 0.12, 8); both((e) => { const p = m + e * (w / 2 + 0.01), q = m + e * (w / 2 + 0.2); fbox(stone, F, Math.min(p, q), Math.max(p, q), 0, sp, 0, 0.12, 'kbt') }); boss(F, [[m - 0.24, sp + w / 2], [m + 0.24, sp + w / 2], [m + 0.3, sp + w / 2 + 0.42], [m - 0.3, sp + w / 2 + 0.42]], 0.3, stone) }
      if (detail) for (const [a, b] of [[0, m - w / 2 - 0.25], [m + w / 2 + 0.25, F.L]]) if (b - a > 0.1) fbox(stone, F, a, b, 0, g + 0.45, 0, 0.1, 'kb')
    }
    facet(1, (F, m, top) => { hole(F, m, top, 2.3, 2.15, 2.2, false, 0) })
    facet(3, (F, m, top) => hole(F, m, top, 1.1, 2.0, 1.1, false, 0))
    facet(0, (F, m, top) => { if (!detail) { poly(render, [F.P(0, 0), F.P(F.L, 0), F.P(F.L, top(F.L)), F.P(0, top(0))], F.N); return }
      const far = top(0) > top(F.L) ? 1 : -1, c = m - far * 0.55
      hole(F, c, top, 0.95, 2.75, 0.45, true, g + 0.5)
      if (detail) { fbox(stone, F, c - 0.6, c + 0.6, 3.35, 3.5, 0, 0.3, 'k'); lump(stone, ...F.P(c, 3.95, 0.15), 0.3, 0.3, 0.45); knob(stone, F, c - 0.36, 3.8, 0.34, 0.24, 0.36); knob(stone, F, c + 0.36, 3.85, 0.34, 0.24, 0.36)
        const e = c + far * 1.5; frame(trim, F, [[e - 0.42, 1.85], [e + 0.42, 1.85], [e + 0.42, 3.3], [e - 0.42, 3.3]], [[e - 0.5, 1.77], [e + 0.5, 1.77], [e + 0.5, 3.38], [e - 0.5, 3.38]], 0.07, true) } })
  })

  // ----- the passage through the middle -----
  both((g) => {
    const w = 3.0, sp = 3.1, n = detail ? 10 : 6, a: XY = [1.9 * g, 12.2 * g], b: XY = [-1.9 * g, 12.2 * g], F = face(a, b), m = F.L / 2, H = CEIL + 0.02
    for (const t of triangulate([[0, 0], [m - w / 2, 0], ...archPts(m, w, sp, n).reverse(), [m + w / 2, 0], [F.L, 0], [F.L, H], [0, H]])) poly(render, t.map(([s, h]): V3 => F.P(s, h)), F.N)
    if (detail) { K.archBand(stone, F, m, w, sp, 0.24, 0.14, 10); both((e) => { const p = m + e * (w / 2 + 0.01), q = m + e * (w / 2 + 0.24); fbox(stone, F, Math.min(p, q), Math.max(p, q), 0, sp, 0, 0.14, 'kbt') }); boss(F, [[m - 0.5, 4.62], [m + 0.5, 4.62], [m + 0.6, 5.05], [m - 0.6, 5.05]], 0.3, stone) }
    // the angled pieces to the stairs' walls
    both((e) => { const p: XY = [1.9 * e, 12.2 * g], q0 = I(1 / SUB), l = Math.hypot(q0[0] - 3.2, q0[1] - 11.75), q: XY = [(3.2 - ((q0[1] - 11.75) / l) * 0.22) * e, (11.75 + ((q0[0] - 3.2) / l) * 0.22) * g], G = e * g > 0 ? face(q, p) : face(p, q)
      poly(render, [G.P(0, 0), G.P(G.L, 0), G.P(G.L, H), G.P(0, H)], G.N)
      if (detail) fbox(trim, G, 0.12, G.L - 0.12, g > 0 ? 1.0 : 1.4, H - 0.05, 0, 0.12, 'kt') })
    // half the vault
    const A2 = archPts(0, w, sp, n), pts: XY[] = [[w / 2, 0], ...A2, [-w / 2, 0]]
    for (let i = 0; i < pts.length - 1; i++) { const p = pts[i], q = pts[i + 1], end = i === 0 || i === pts.length - 2, mz = end ? 0 : (p[1] + q[1]) / 2 - sp, mx = (p[0] + q[0]) / 2
      poly(slate, [[p[0], 0, p[1]], [q[0], 0, q[1]], [q[0], 12.2 * g, q[1]], [p[0], 12.2 * g, p[1]]], [-mx, 0, -mz]) }
  })
  return { render, trim, stone, slate, shutter, glass }
}

if (import.meta.main) {
  /** After dark only the arcades are lit, by lanterns under their ceiling. */
  const lit = (p: V3, n: V3) => {
    const x = Math.abs(p[0] + n[0] * 0.25), y = Math.abs(p[1] + n[1] * 0.25)
    if (p[2] < 0.94 || p[2] > CEIL + 0.01 || Math.abs(p[0]) < TI + 0.15) return 0
    const inside = (x < TX - 0.02 && y < TY - 0.02) || Math.hypot(x - AX, y) < TR * Math.cos(rad(10.2)) - 0.02
    return inside ? (n[2] > 0.5 ? 0.45 : 0.85) : 0
  }
  for (const detail of [false, true]) {
    const m = buildSolitude(detail)
    writeModel(`models/stuttgart-schloss-solitude${detail ? '.detail' : ''}.glb`, 'stuttgart-schloss-solitude', [
      { part: m.render, material: { ...finish('render-cream', 0xf6ecd4), floodlight: lit } },
      { part: m.trim, material: { ...finish('stucco-pale', 0xfaf2de), floodlight: lit } },
      { part: m.stone, material: { ...finish('sandstone-weathered', 0xb8ab92), floodlight: lit } },
      { part: m.slate, material: { ...finish('slate', 0x656c75), floodlight: (p: V3, n: V3) => (lit(p, n) ? 1 : 0) } },
      { part: m.shutter, material: finish('shutters', 0xb3c1cf) },
      { part: m.glass, material: { name: 'glass', color: 0x64798a, roughness: 0.35 } },
    ])
  }
}
