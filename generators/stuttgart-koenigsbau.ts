/**
 * Königsbau, Stuttgart (Christian Friedrich Leins and Johann Michael Knapp,
 * 1856-60; rebuilt after the war): the long colonnade on Schlossplatz.
 *
 *   bun generators/stuttgart-koenigsbau.ts
 *     -> models/stuttgart-koenigsbau.glb and .detail.glb
 *
 * Frame: anchor 9.178399, 48.779074 (centre of the building), bearing 301.
 * -y is the front to Schlossplatz (compass 121), +x the north end, -x the south
 * end to the Kunstmuseum, +y the rear to the mall. y = 0 (z here) lies at about
 * 246.4 m a.s.l., 0.3 m under the lowest map terrain in the footprint; the
 * walk's floor is FL = 2.72 higher, clear of the ground the map draws under it
 * (up to 2.5 at the south end; the survey has the walk at 2.0 to 2.6). The street
 * climbs to the south, so the steps run out under the ground there, as they do on
 * site, and the floors at the south end and its rear corner lie higher (3.15, 3.35).
 *
 * The front: 8 + 10 + 8 Ionic columns, and two porticoes each of two round
 * Corinthian columns between two square piers: 34 supports, as counted.
 *
 * Sources
 * - OSM (ODbL): way/9414673 (it maps the upper storeys only, not the colonnade).
 * - DOM1, DGM1, LoD2, DOP20: LGL-BW (2026), www.lgl-bw.de, Datenlizenz
 *   Deutschland - Namensnennung - Version 2.0, https://opengeodata.lgl-bw.de:
 *   plan of colonnade, porticoes and corner bays; all cornice and roof heights.
 * - Photos, all commons.wikimedia.org/wiki/File:...
 *   "20190225 Stuttgart, Königsbaupassagen.jpg", Zinnmann, CC BY-SA 3.0 (whole front from above)
 *   "Königsbau Stuttgart, 2024.jpg", Szczecinolog, CC BY-SA 4.0 (whole front, column and window axes)
 *   "Königsbau Stuttgart, 2024 (18417).jpg", Szczecinolog, CC BY-SA 4.0 (centre)
 *   "Der Königsbau - panoramio.jpg", Красимир Косев, CC BY 3.0 (north part of the colonnade)
 *   "Koenigsbau STR.jpg", Cornuta, CC BY-SA 3.0 de (from the south)
 *   "Koenigsbau Stuttgart 20060901.jpg", Rosenzweig, CC BY-SA 3.0 (front)
 *   "Königsbau - Schlossplatz - Stuttgart - Germany 2017.jpg", José Luiz, CC BY-SA 4.0 (south end)
 *   "Königsbau - Stuttgart - Germany 2017 (2).jpg", José Luiz, CC BY-SA 4.0 (front)
 *   "Königsbau - Stuttgart - Germany 2017.jpg", José Luiz, CC BY-SA 4.0 (front)
 *   "Königsbau Stuttgart (1).JPG", Avi1111 (dr. Avishai Teicher), CC BY-SA 4.0 (front)
 *   "Königsbau Stuttgart (2).JPG", Avi1111 (dr. Avishai Teicher), CC BY-SA 4.0 (front)
 *   "Saturn, Stilwerk und Kunstmuseum - panoramio.jpg", qwesy qwesy, CC BY 3.0 (upper rear wall)
 *   "Giant Christmas tree - Christmas at Königsbau 2022-12-31.jpg", Almanta, CC BY-SA 4.0 (night)
 *
 * Measured: plan, cornices, eaves, ridges (lidar, LoD2). Scaled from photos on
 * those heights: columns, windows, pilasters, attics, pediments, wall behind the
 * columns. Estimated: floor level, number of steps, depths of mouldings, depth of
 * the two ways into the mall (closed by a glazed wall 3.2 m in).
 * Inferred: the north end mirrors the south end, which is the one photographed;
 * its floor follows the lower street, so its columns stand on pedestals. The rear
 * windows below the attic and those of the outer blocks' rear are partly guessed;
 * the wall behind the corner bays' columns is plain because no photo shows it.
 * Left out: the mall (way/125911893) and its low retail strip (way/962996322),
 * drawn by the map; shop signs, awnings, blinds, parasols, column wraps.
 * Night: the wall behind the columns and the porticoes are floodlit, the attics and
 * the windows are dark (night photo); the lit shops are not shown.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { face, makeKit, poly, writeModel, type Face, type XY } from './stuttgart-grabkapelle'
import { sweep, wallOpen, type Opening } from './stuttgart-opernhaus'

const FL = 2.72 // floor of the colonnade walk
const FP = 3.15, FR = 3.35 // bases of the end porticoes' and of the corner bays' columns
const ZC = 12.35, CE = 12.95, ZG = 13.85, ZE = 14.55 // capitals' top, ceiling, roof over the walk, cornice top
const YW = -10.1, YB = 9.8, XE = 55.3 // front, rear and end walls
const YC = -14.2, YF = -14.7 // colonnade: column axis, face of the entablature
const PX = 23.1, PW = 5.95, PY = -16.05 // front porticoes: centre, half width, face
const ZP = 13.8, ZQ = 16.25 // their capitals' top, horizontal cornice
const QX = 60.3, QY = -0.3, QW = 5.75 // end porticoes: face, centre, half width
const XC = 28.6 // half length of the raised centre
const A1 = 17.5, R1 = 18.65, A2 = 21.1, R2 = 22.55 // eaves and ridges: outer blocks, centre
const BC = 3.18, BO = 3.3 // bay widths: centre, outer sections
type Set = { stone: Part; shade: Part; roof: Part; win: Part; frame: Part; dark: Part }

export function buildKoenigsbau(detail: boolean): Set {
  const K = makeKit(detail)
  const { fbox, box, lathe } = K
  const S: Set = { stone: new Part(), shade: new Part(), roof: new Part(), win: new Part(), frame: new Part(), dark: new Part() }
  const { stone, shade, roof, win, frame, dark } = S
  const flat = (p: Part, x0: number, x1: number, y0: number, y1: number, z: number, up = true) => poly(p, [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], [0, 0, up ? 1 : -1])
  let last = 0
  const mark = (label: string) => {
    const n = Object.values(S).reduce((s: number, p: Part) => s + p.triangles, 0)
    if (process.argv.includes('--profile')) console.log(`${detail ? 'D' : 'L'} ${label}: ${n - last}`)
    last = n
  }

  /** An unfluted Ionic column, volutes towards the front given by `turn` (0: -y/+y, 1: -x/+x). */
  const ionic = (x: number, y: number, z0: number, turn = 0) => {
    const r = 0.53
    if (!detail) {
      box(stone, x - 0.72, x + 0.72, y - 0.72, y + 0.72, z0, z0 + 0.4, 'b')
      lathe(stone, x, y, [[r, z0 + 0.4], [r * 0.88, ZC - 0.6]], 6)
      const a = turn ? 0.55 : 0.78, b = turn ? 0.78 : 0.55
      box(stone, x - a, x + a, y - b, y + b, ZC - 0.6, ZC)
      return
    }
    const zc = ZC - 0.78
    box(stone, x - 0.76, x + 0.76, y - 0.76, y + 0.76, z0, z0 + 0.32, 'b')
    lathe(stone, x, y, [[0.7, z0 + 0.32], [0.68, z0 + 0.5], [0.57, z0 + 0.56], [0.62, z0 + 0.7], [r, z0 + 0.78], [r * 0.87, zc - 0.1], [r * 0.95, zc - 0.06], [r * 0.87, zc], [r * 1.1, zc + 0.26]], 12)
    const u = 0.72, v = 0.5
    if (turn) box(stone, x - v, x + v, y - u, y + u, zc + 0.12, zc + 0.56)
    else box(stone, x - u, x + u, y - v, y + v, zc + 0.12, zc + 0.56)
    const Fs = turn ? [face([x + v, y - u], [x + v, y + u]), face([x - v, y + u], [x - v, y - u])] : [face([x - u, y - v], [x + u, y - v]), face([x + u, y + v], [x - u, y + v])]
    for (const F of Fs) for (const s of [0.26, F.L - 0.26]) {
      K.disc(stone, F, s, zc + 0.3, 0.25, 0.06, 8)
      K.disc(stone, F, s, zc + 0.3, 0.12, 0.12, 4)
    }
    box(stone, x - 0.68, x + 0.68, y - 0.68, y + 0.68, zc + 0.56, ZC)
  }
  /** Leaves round a Corinthian capital: tongues that lean out of the bell. */
  const leaf = (x: number, y: number, ang: number, r: number, z0: number, h: number, w: number) => {
    const c = Math.cos(ang), s = Math.sin(ang), at = (q: number, t: number, z: number): V3 => [x + q * c - t * s, y + q * s + t * c, z]
    const o: V3 = [c, s, 0.1]
    poly(stone, [at(r, -w, z0), at(r, w, z0), at(r + 0.1, w, z0 + h * 0.75), at(r + 0.1, -w, z0 + h * 0.75)], o)
    poly(stone, [at(r + 0.1, -w, z0 + h * 0.75), at(r + 0.1, w, z0 + h * 0.75), at(r + 0.24, 0, z0 + h)], [c, s, -0.4])
    poly(stone, [at(r + 0.1, -w, z0 + h * 0.75), at(r + 0.1, w, z0 + h * 0.75), at(r + 0.24, 0, z0 + h)], [-c, -s, 0.4])
    for (const g of [-1, 1]) poly(stone, [at(r, g * w, z0), at(r + 0.1, g * w, z0 + h * 0.75), at(r - 0.12, g * w, z0 + h * 0.75)], [-s * g, c * g, 0])
  }
  /** A round Corinthian column of the porticoes. */
  const corinthian = (x: number, y: number, z0: number) => {
    const r = 0.57, zc = ZP - 1.35
    if (!detail) {
      box(stone, x - 0.78, x + 0.78, y - 0.78, y + 0.78, z0, z0 + 0.4, 'b')
      lathe(stone, x, y, [[r, z0 + 0.4], [r * 0.88, zc], [0.82, ZP - 0.2]], 6)
      box(stone, x - 0.78, x + 0.78, y - 0.78, y + 0.78, ZP - 0.2, ZP)
      return
    }
    box(stone, x - 0.82, x + 0.82, y - 0.82, y + 0.82, z0, z0 + 0.32, 'b')
    lathe(stone, x, y, [[0.75, z0 + 0.32], [0.73, z0 + 0.5], [0.61, z0 + 0.56], [0.66, z0 + 0.7], [r, z0 + 0.78], [r * 0.87, zc - 0.1], [r * 1.0, zc - 0.05], [r * 0.87, zc], [0.52, zc + 0.6], [0.72, ZP - 0.2]], 12)
    for (let i = 0; i < 8; i++) { leaf(x, y, (Math.PI * i) / 4, 0.5, zc, 0.55, 0.17); leaf(x, y, (Math.PI * (i + 0.5)) / 4, 0.53, zc + 0.42, 0.6, 0.15) }
    box(stone, x - 0.8, x + 0.8, y - 0.8, y + 0.8, ZP - 0.2, ZP)
  }
  /** A square pier with a leafy capital, x0..x1 by y0..y1. */
  const pier = (x0: number, x1: number, y0: number, y1: number, z0: number) => {
    const zc = ZP - 1.35
    box(stone, x0, x1, y0, y1, z0, zc, 'bt')
    box(stone, x0 - 0.12, x1 + 0.12, y0 - 0.12, y1 + 0.05, z0, z0 + (detail ? 0.45 : 0.5), 'b')
    if (!detail) { box(stone, x0 - 0.16, x1 + 0.16, y0 - 0.16, y1, zc, ZP); return }
    box(stone, x0 - 0.06, x1 + 0.06, y0 - 0.06, y1, z0 + 0.45, z0 + 0.7, 'b')
    box(stone, x0 - 0.06, x1 + 0.06, y0 - 0.06, y1, zc - 0.1, zc)
    box(stone, x0 + 0.05, x1 - 0.05, y0 + 0.05, y1 - 0.05, zc, ZP - 0.2, 'bt')
    box(stone, x0 - 0.2, x1 + 0.2, y0 - 0.2, y1, ZP - 0.2, ZP)
    const m = (x0 + x1) / 2, n = (y0 + y1) / 2, h = (x1 - x0) / 2 - 0.05, k = (y1 - y0) / 2 - 0.05
    for (const t of [-0.36, 0, 0.36]) {
      leaf(m + t, n - k, -Math.PI / 2, 0, zc, 0.55, 0.15); leaf(m - h, n + t, Math.PI, 0, zc, 0.55, 0.15); leaf(m + h, n + t, 0, 0, zc, 0.55, 0.15)
    }
    for (const t of [-0.45, -0.17, 0.17, 0.45]) { leaf(m + t, n - k, -Math.PI / 2, 0.02, zc + 0.42, 0.65, 0.12); leaf(m - h, n + t, Math.PI, 0.02, zc + 0.42, 0.65, 0.12); leaf(m + h, n + t, 0, 0.02, zc + 0.42, 0.65, 0.12) }
  }
  /** A pediment over the entablature face F (whole length): recessed field, raking cornice, roof back to depth -back. */
  const gable = (F: Face, ez: number, eave: number, ap: number, out: number, back: number) => {
    const m = F.L / 2, HW = m + out, sl = (ap - eave) / HW, th = 0.42, sx = HW - (eave - th < ez ? (ez + th - eave) / sl : 0)
    poly(stone, [F.P(0, ez, 0), F.P(F.L, ez, 0), F.P(m, ap - 0.35, 0)], F.N)
    for (const g of [-1, 1]) {
      const T: V3 = [F.t[0] * g, F.t[1] * g, 0], P = (s: number, z: number, d: number) => F.P(m + g * s, z, d)
      poly(stone, [P(HW, ez, out), P(HW, eave, out), P(0, ap, out), P(0, ap - th, out), P(sx, ez, out)], F.N)
      poly(stone, [P(sx, ez, 0), P(sx, ez, out), P(0, ap - th, out), P(0, ap - th, 0)], [-T[0], -T[1], -3])
      if (detail) { // an inner fillet below the raking cornice
        const q = 0.24, d = 0.14, s2 = sx - q / sl
        poly(stone, [P(sx, ez, d), P(0, ap - th, d), P(0, ap - th - q, d), P(s2, ez, d)], F.N)
        poly(stone, [P(s2, ez, 0), P(s2, ez, d), P(0, ap - th - q, d), P(0, ap - th - q, 0)], [-T[0], -T[1], -3])
      }
      poly(stone, [P(HW, ez, out), P(HW, eave, out), P(HW, eave, -back), P(HW, ez, -back)], T)
      poly(roof, [P(HW, eave, out), P(0, ap, out), P(0, ap, -back), P(HW, eave, -back)], [T[0] * sl, T[1] * sl, 1])
    }
  }
  const dentils = (F: Face, z: number, d: number, s0: number, s1: number) => {
    if (!detail) return
    const n = Math.round((s1 - s0) / 0.56)
    for (let i = 0; i < n; i++) { const s = s0 + ((i + 0.25) * (s1 - s0)) / n; fbox(stone, F, s, s + 0.25, z, z + 0.18, d, d + 0.18, 'kt') }
  }
  /** Horizontal joints of the ashlar: courses standing proud of the wall. */
  const courses = (F: Face, s0: number, s1: number, z0: number, z1: number, n: number) => {
    if (!detail) return
    const h = (z1 - z0) / n
    for (let i = 0; i < n; i++) fbox(stone, F, s0, s1, z0 + i * h + 0.04, z0 + (i + 1) * h - 0.04, 0, 0.08, 'k')
  }
  const cap = (F: Face, s0: number, s1: number, d: number) => { // a pilaster's moulded head
    if (detail) { fbox(stone, F, s0 - 0.05, s1 + 0.05, ZC - 0.75, ZC - 0.62, 0, d + 0.05, 'k'); fbox(stone, F, s0 - 0.07, s1 + 0.07, ZC - 0.32, ZC - 0.16, 0, d + 0.07, 'k'); fbox(stone, F, s0 - 0.13, s1 + 0.13, ZC - 0.16, ZC, 0, d + 0.13, 'k') }
    else fbox(stone, F, s0 - 0.1, s1 + 0.1, ZC - 0.4, ZC, 0, d + 0.1, 'k')
  }

  /** The openings of one bay behind the columns: window, shop window, fanlights, shopfront. */
  const bay = (s: number, w = 1.55, W = 2.2): Opening[] => detail
    ? [{ s, w, h0: 9.25, h1: 12.25, nx: 1, ny: 1 }, { s, w: W, h0: 5.85, h1: 8.1, nx: 1, ny: 1 }, { s, w: W, h0: 4.95, h1: 5.6, nx: 3, ny: 1 }, { s, w: W, h0: FL + 0.02, h1: 4.7, nx: 2, ny: 1, fill: dark }]
    : [{ s, w, h0: 9.25, h1: 12.25 }, { s, w: W, h0: 5.1, h1: 8.1 }, { s, w: W, h0: FL + 0.05, h1: 4.7, fill: dark }]
  const bayTrim = (F: Face, s: number, w = 1.55, W = 2.2) => {
    if (!detail) return
    fbox(frame, F, s - w / 2, s + w / 2, 9.95, 10.07, -0.25, -0.12, 'klr')
    for (const g of [-1, 1]) fbox(frame, F, s + g * W * 0.27 - 0.05, s + g * W * 0.27 + 0.05, 5.95, 8.0, -0.25, -0.12, 'ktb')
    fbox(frame, F, s - W / 2, s - W * 0.27, 6.7, 6.8, -0.25, -0.13, 'klr'); fbox(frame, F, s + W * 0.27, s + W / 2, 6.7, 6.8, -0.25, -0.13, 'klr')
    K.pane(frame, F, s, W, 5.6, 5.85, 0.06); K.pane(frame, F, s, W, 4.7, 4.95, 0.06)
    fbox(shade, F, s - w / 2 - 0.25, s + w / 2 + 0.25, 9.02, 9.2, 0, 0.2, 'k')
    for (const g of [-1, 1]) fbox(shade, F, s + g * (w / 2 + 0.08) - 0.09, s + g * (w / 2 + 0.08) + 0.09, 8.72, 9.02, 0, 0.15, 'kt')
  }
  /** Wide three-light window in an attic wall. */
  const three = (s: number, w: number, h0: number, h1: number): Opening => ({ s, w, h0, h1, nx: 3, ny: 1, dep: 0.2, frame })
  const threeTrim = (F: Face, s: number, w: number, h0: number, h1: number) => {
    if (!detail) return
    fbox(frame, F, s - w / 2, s + w / 2, h0 + (h1 - h0) * 0.26, h0 + (h1 - h0) * 0.26 + 0.09, -0.2, -0.09, 'klr')
    fbox(stone, F, s - w / 2 - 0.12, s + w / 2 + 0.12, h1 + 0.03, h1 + 0.17, 0, 0.1, 'k')
    for (const g of [-1, 1]) fbox(stone, F, s + g * (w / 2 + 0.07) - 0.06, s + g * (w / 2 + 0.07) + 0.06, h0, h1 + 0.03, 0, 0.1, 'ktb')
  }

  // ===== One half (x > 0); the other is its mirror image ===============================
  const ENT: [number, number][] = detail
    ? [[-1.0, CE], [-1.0, ZC], [0, ZC], [0, 12.75], [0.07, 12.75], [0.07, 13.12], [0.17, 13.18], [0.17, 13.3], [0.02, 13.32], [0.02, 13.98], [0.2, 14.05], [0.2, 14.2], [0.7, 14.27], [0.7, 14.42], [0.8, ZE], [-0.9, ZE], [-0.9, ZG]]
    : [[-1.0, CE], [-1.0, ZC], [0.05, ZC], [0.05, 14.05], [0.75, 14.25], [0.8, ZE], [-0.9, ZE], [-0.9, ZG]]
  sweep(stone, [[0, YF], [PX - PW, YF]], ENT)
  sweep(stone, [[PX + PW, YF], [55.45, YF], [55.45, QY - QW], [QX, QY - QW], [QX, QY + QW], [55.45, QY + QW], [55.45, 14.05], [48.2, 14.05]], ENT, { caps: 'end' })
  if (detail) { dentils(face([0, YF], [PX - PW, YF]), 14.02, 0.2, 0, PX - PW - 0.1); dentils(face([PX + PW, YF], [55.45, YF]), 14.02, 0.2, 0.1, 55.45 - PX - PW); dentils(face([QX, QY - QW], [QX, QY + QW]), 14.02, 0.2, 0, 2 * QW) }
  flat(stone, 0, PX - PW, YF + 0.9, YW, ZG); flat(roof, PX + PW, 54.55, YF + 0.9, YW, ZG); flat(roof, 48.2, 54.55, YB, 13.15, ZG)
  flat(shade, 0, PX - PW, YF + 1, YW, CE, false); flat(shade, PX + PW, 54.45, YF + 1, YW, CE, false); flat(shade, 48.2, 54.45, YB, 13.05, CE, false)
  flat(shade, XE, QX - 1, QY - QW + 1, QY + QW - 1, CE, false)
  // columns along the front: 5 of the ten in the centre, 8 in the outer section, 2 + 2 piers in the portico
  const cols: number[] = [...[1, 3, 5, 7, 9].map((k: number) => (k * BC) / 2), ...[0, 1, 2, 3, 4, 5, 6, 7].map((k: number) => 31.75 + k * BO)]
  for (const x of cols) ionic(x, YC, FL)
  for (const g of [-1, 1]) {
    corinthian(PX + g * 1.785, -15.45, FL)
    pier(PX + g * 5.32 - 0.58, PX + g * 5.32 + 0.58, -16.02, -14.86, FL)
    const x0 = PX + g * 5.35 - 0.55, x1 = x0 + 1.1
    box(stone, x0, x1, -14.86, -13.7, FL, ZC, 'bt')
    if (detail) { box(stone, x0 - 0.1, x1 + 0.1, -14.8, -13.6, ZC - 0.3, ZC); box(stone, x0 - 0.08, x1 + 0.08, -14.8, -13.62, FL, FL + 0.45, 'b') }
    box(shade, g > 0 ? PX + PW - 1.0 : PX - PW + 0.07, g > 0 ? PX + PW - 0.07 : PX - PW + 1.0, -14.78, YW, ZC + 0.06, 14.3, 't')
  }
  if (detail) for (const x of cols) if (x < 52) box(shade, x - 0.3, x + 0.3, YF + 1, YW, CE - 0.35, CE, 't') // ceiling beams
  mark('colonnade')

  // --- the wall behind the columns
  {
    const F = face([0, YW], [XE, YW])
    const cb = [1, 2, 3, 4, 5].map((k: number) => k * BC), ob = [0, 1, 2, 3, 4, 5, 6, 7].map((k: number) => 30.1 + k * BO)
    wallOpen(detail, shade, F, BC / 2, PX - PW, 0, CE, cb.flatMap((s: number) => bay(s)), win, frame)
    wallOpen(detail, shade, F, PX + PW - 0.15, XE, 0, CE, ob.flatMap((s: number) => bay(s)), win, frame)
    for (const s of [...cb, ...ob]) bayTrim(F, s)
    for (const x of cols.slice(0, -1)) {
      fbox(shade, F, x - 0.42, x + 0.42, FL, CE - (detail ? 0.35 : 0), 0, 0.36, 'kbt')
      if (detail) { fbox(shade, F, x - 0.5, x + 0.5, FL, FL + 0.5, 0, 0.44, 'kb'); fbox(shade, F, x - 0.5, x + 0.5, ZC - 0.3, ZC, 0, 0.44, 'k') }
    }
    // the portico's wall: three large windows over the open way into the arcade
    const a = PX - PW, b = PX + PW, e0 = PX - 4.7, e1 = PX + 4.7, zt = 8.0, dep = 3.2
    wallOpen(detail, shade, F, a, b - 0.15, zt, 14.3, [-3.57, 0, 3.57].map((d: number): Opening => ({ s: PX + d, w: 2.9, h0: 9.3, h1: 13.5, nx: 1, ny: 1 })), win, frame)
    wallOpen(detail, shade, F, a, e0, 0, zt, [], win, frame); wallOpen(detail, shade, F, e1, b, 0, zt, [], win, frame)
    if (detail) for (const d of [-3.57, 0, 3.57]) { fbox(frame, F, PX + d - 1.45, PX + d + 1.45, 10.0, 10.14, -0.25, -0.12, 'klr'); fbox(frame, F, PX + d - 1.45, PX + d + 1.45, 12.5, 12.64, -0.25, -0.12, 'klr') }
    fbox(shade, F, a + 1.1, b - 1.1, 8.3, 8.6, 0, 0.16, 'k'); if (detail) fbox(shade, F, a + 1.1, b - 1.1, 9.0, 9.2, 0, 0.22, 'k')
    poly(shade, [F.P(e0, FL, 0), F.P(e0, FL, -dep), F.P(e0, zt, -dep), F.P(e0, zt, 0)], [1, 0, 0]); poly(shade, [F.P(e1, FL, 0), F.P(e1, FL, -dep), F.P(e1, zt, -dep), F.P(e1, zt, 0)], [-1, 0, 0])
    flat(shade, e0, e1, YW, YW + dep, zt, false); flat(stone, e0, e1, YW, YW + dep, FL)
    poly(dark, [F.P(e0, FL, -dep), F.P(e1, FL, -dep), F.P(e1, zt, -dep), F.P(e0, zt, -dep)], F.N)
    if (detail) { for (const d of [-2.8, -1, 1, 2.8]) fbox(frame, F, PX + d - 0.05, PX + d + 0.05, FL, zt, -dep, -dep + 0.12, 'kbt'); fbox(frame, F, e0, e1, 4.9, 5.05, -dep, -dep + 0.14, 'klr') }
    flat(shade, a + 1, b - 1, PY + 1.15, YW, 14.3, false)
  }
  mark('wall behind')

  // --- front portico: entablature and pediment
  {
    const PE: [number, number][] = detail
      ? [[-1.15, 14.3], [-1.15, ZP], [0, ZP], [0, 14.15], [0.07, 14.15], [0.07, 14.5], [0.17, 14.56], [0.17, 14.68], [0.02, 14.7], [0.02, 15.62], [0.2, 15.68], [0.2, 15.9], [0.68, 15.97], [0.68, 16.12], [0.76, ZQ], [-0.1, ZQ]]
      : [[-1.15, 14.3], [-1.15, ZP], [0.05, ZP], [0.05, 15.7], [0.7, 15.92], [0.76, ZQ], [-0.1, ZQ]]
    sweep(stone, [[PX - PW, YW], [PX - PW, PY], [PX + PW, PY], [PX + PW, YW]], PE)
    const F = face([PX - PW, PY], [PX + PW, PY])
    gable(F, ZQ, 16.45, 18.5, 0.76, YW - PY)
    dentils(F, 15.72, 0.2, 0, F.L); for (const x of [[PX - PW, YW, PY], [PX + PW, PY, YW]]) dentils(face([x[0], x[1]], [x[0], x[2]]), 15.72, 0.2, 0, YW - PY)
  }
  mark('front portico')

  // --- the raised centre: upper storey between pilasters, blank ends between broad piers
  {
    const F = face([0, YW], [XC, YW]), up = [1, 2, 3, 4, 5].map((k: number) => k * BC)
    const ops = up.flatMap((s: number, i: number): Opening[] => [i < 4 ? { s, w: 1.95, h0: 14.3, h1: 15.1, nx: 2, ny: 1, dep: 0.2 } : { s: s - 0.1, w: 0.8, h0: 14.3, h1: 15.75, nx: 1, ny: 1, dep: 0.2 }])
    wallOpen(detail, stone, F, BC / 2, PX - PW, CE, 16.3, ops, win, frame); wallOpen(detail, stone, F, PX - PW, XC, 14.3, 16.3, [], win, frame)
    wallOpen(detail, stone, F, BC / 2, XC, 16.3, A2, up.map((s: number) => three(s, 2.35, 16.6, 19.1)), win, frame)
    for (const s of up) threeTrim(F, s, 2.35, 16.6, 19.1)
    for (const s of [0, 1, 2, 3, 4].map((k: number) => (k + 0.5) * BC)) {
      fbox(stone, F, s - 0.3, s + 0.3, 16.45, 20.1, 0, 0.3, 'kt'); fbox(stone, F, s - 0.38, s + 0.38, 20.1, 20.4, 0, 0.42, 'k')
      if (detail) { fbox(stone, F, s - 0.32, s + 0.32, 20.4, 20.75, 0, 0.28, 'ktb'); fbox(stone, F, s - 0.38, s + 0.38, 19.75, 19.87, 0, 0.36, 'k') }
    }
    for (const [s0, s1] of [[17.3, 18.4], [27.5, XC + 0.02]]) {
      fbox(stone, F, s0, s1, ZG, A2 + 0.12, 0, 0.36, 'kb')
      fbox(stone, F, s0 - 0.08, s1 + 0.08, 20.1, 20.4, 0, 0.48, 'k'); fbox(stone, F, s0 - 0.08, s1 + 0.08, 20.75, A2 + 0.16, 0, 0.5, 'k')
    }
    fbox(stone, F, 0, 17.3, 16.25, 16.45, 0, 0.12, 'klr')
    // side wall over the outer block, rear wall
    const R = face([XC, YW], [XC, YB]); poly(stone, [R.P(0, ZG, 0), R.P(R.L, ZG, 0), R.P(R.L, A2, 0), R.P(0, A2, 0)], R.N)
    fbox(stone, R, 0, 1.1, 17, A2 + 0.12, 0, 0.14, 'kb'); fbox(stone, R, R.L - 1.1, R.L, 17, A2 + 0.12, 0, 0.14, 'kb')
    const B = face([XC, YB], [0, YB]), w = [1, 2, 3, 4, 5].map((k: number) => B.L - k * BC), e = [PX - 3.2, PX, PX + 3.2].map((x: number) => B.L - x)
    const rows = (s: number, wd: number): Opening[] => [{ s, w: wd, h0: 9.6, h1: 11.7, nx: 1, ny: 1 }, { s, w: wd, h0: 12.9, h1: 15.6, nx: 1, ny: 1 }, { s, w: wd, h0: 17.0, h1: 19.7, nx: 1, ny: 1 }]
    wallOpen(detail, stone, B, 0, B.L - 17.75, 0, A2, e.flatMap((s: number) => rows(s, 1.7)), win, frame)
    wallOpen(detail, detail ? frame : stone, B, B.L - 17.75, B.L - BC / 2, 0, A2, w.flatMap((s: number) => rows(s, 1.15)), win, frame)
    for (const [s0, s1] of [[0, 1.0], [B.L - 18.3, B.L - 17.2]]) fbox(stone, B, s0, s1, 8, A2 + 0.05, 0, 0.35, 'kb')
    if (detail) {
      for (const k of [0, 1, 2, 3, 4]) { const s = B.L - (k + 0.5) * BC; fbox(stone, B, s - 0.14, s + 0.14, 9, 20.2, 0, 0.16, 'kbt') }
      for (const z of [12.0, 16.0, 20.2]) fbox(stone, B, B.L - 17.2, B.L, z, z + 0.4, 0, 0.12, 'klr')
    }
  }
  mark('centre')

  // --- the outer block: attic over the colonnade, end wall with the portico, rear
  {
    const F = face([XC, YW], [XE, YW]), at = [0, 1, 2, 3, 4, 5, 6].map((k: number) => 30.1 + k * BO - XC)
    wallOpen(detail, stone, F, PX + PW - 0.15 - XC, F.L, CE + 0.03, A1, at.map((s: number) => three(s, 2.35, 14.2, 16.0)), win, frame); poly(stone, [F.P(0, 14.3, 0), F.P(PX + PW - 0.15 - XC, 14.3, 0), F.P(PX + PW - 0.15 - XC, A1, 0), F.P(0, A1, 0)], F.N)
    for (const s of at) threeTrim(F, s, 2.35, 14.2, 16.0)
    fbox(stone, F, 0.5, F.L - 1.3, 16.35, 16.5, 0, 0.1, 'k')
    fbox(stone, F, F.L - 1.1, F.L + 0.12, ZG, A1 + 0.05, 0, 0.16, 'kb')
    if (detail) { fbox(stone, F, F.L - 4.0, F.L - 1.5, 14.3, 16.2, 0, 0.08, 'k'); fbox(dark, F, F.L - 3.9, F.L - 2.9, ZG, 14.12, 0, 0.12, 'kb') }
    const E = face([XE, YW], [XE, YB]), c = QY - YW, p0 = c - 5.55, p1 = c + 5.55
    const pb = [-3.47, 0, 3.47].map((d: number) => c + d)
    wallOpen(detail, shade, E, p0, p1, 0, CE, pb.flatMap((s: number) => bay(s, 2.3, 2.3)), win, frame)
    for (const s of pb) bayTrim(E, s, 2.3, 2.3)
    for (const d of [-1.73, 1.73]) fbox(shade, E, c + d - 0.45, c + d + 0.45, 0, CE, 0, 0.3, 'kbt')
    wallOpen(detail, stone, E, 0, p0, 0, A1, [], win, frame); wallOpen(detail, stone, E, p1, E.L, 0, A1, [], win, frame)
    poly(stone, [E.P(p0, CE, 0), E.P(p1, CE, 0), E.P(p1, A1, 0), E.P(p0, A1, 0)], E.N)
    for (const [s0, s1] of [[-0.15, 1.2], [p0 - 0.3, p0 + 0.8], [p1 - 0.8, p1 + 0.3], [E.L - 1.2, E.L + 0.15]]) { fbox(stone, E, s0, s1, 0, ZC, 0, 0.26, 'kbt'); cap(E, s0, s1, 0.26) }
    courses(E, 1.25, p0 - 0.35, 2.9, ZC - 0.1, 11); courses(E, p1 + 0.35, E.L - 1.25, 2.9, ZC - 0.1, 11)
    fbox(stone, F, F.L - 0.92, F.L + 0.15, 0, ZC, 0, 0.18, 'kbt'); cap(F, F.L - 0.92, F.L + 0.15, 0.18)
    for (const [s0, s1] of [[0, 1.15], [E.L - 1.15, E.L]]) fbox(stone, E, s0, s1, ZG, A1 + 0.05, 0, 0.12, 'kb')
    // end portico
    for (const d of [-5.2, -1.73, 1.73, 5.2]) ionic(QX - 0.5, QY + d, FP, 1)
    gable(face([QX, QY - QW], [QX, QY + QW]), ZE, 14.75, 16.2, 0.8, QX - XE)
    // rear: plain wall behind the two columns of the corner bay, windows further in (inferred)
    const B = face([XE, YB], [XC, YB]), n = [0, 1, 2, 3, 4].map((k: number) => B.L - 2.2 - k * BO)
    wallOpen(detail, stone, B, 0, B.L, 0, A1, n.flatMap((s: number): Opening[] => [{ s, w: 1.7, h0: 9.7, h1: 12.2, nx: 1, ny: 1 }, { s, w: 1.7, h0: 13.7, h1: 16.0, nx: 1, ny: 1 }]), win, frame)
    fbox(stone, B, 6.6, 7.6, 8, A1, 0, 0.3, 'kb')
    for (const x of [50.4, 54.9]) ionic(x, 13.5, FR)
    box(stone, 47.6, 48.2, YB, 14.0, 0, CE, 'b')
    flat(roof, 0, 47.6, YB, 13.7, 9.15); poly(stone, [[0, 13.7, 0], [47.6, 13.7, 0], [47.6, 13.7, 9.15], [0, 13.7, 9.15]], [0, 1, 0]) // low link to the arcade behind
    poly(stone, [[48.2, YB, ZC], [48.2, 13.2, ZC], [48.2, 13.2, ZG], [48.2, YB, ZG]], [-1, 0, 0]) // the corner bay's inner end
    // the raised lift house beside the centre
    box(roof, XC, 35.5, 1.2, 8.6, 17.4, 18.95, 'bw')
  }
  mark('outer block')

  // --- steps and floors
  {
    const n = detail ? 10 : 4, zb = 0.72, q: [number, number][] = [[2.4, 0]]
    for (let i = 0; i < n; i++) { const o = 2.4 * (1 - i / n), z = zb + ((FL - zb) * i) / n; q.push([o, z], [o - 2.4 / n, z]) }
    q.push([0, FL])
    sweep(stone, [[0, -14.95], [PX - 6.2, -14.95], [PX - 6.2, -16.4], [PX + 6.2, -16.4], [PX + 6.2, -14.95], [56.0, -14.95], [56.0, YW]], q, { caps: 'end' })
    poly(stone, [[XE - 0.2, YW, 0], [56.0, YW, 0], [56.0, YW, FL], [XE - 0.2, YW, FL]], [0, 1, 0]) // the walk's end, then the flight's stepped end
    for (const [o, z] of q.filter((_: [number, number], i: number) => i % 2 === 1 && i < 2 * n)) poly(stone, [[56 + o - 2.4 / n, YW, 0], [56 + o, YW, 0], [56 + o, YW, z], [56 + o - 2.4 / n, YW, z]], [0, 1, 0])
    flat(stone, 0, PX - 6.2, -14.95, YW, FL); flat(stone, PX - 6.2, PX + 6.2, -16.4, YW, FL); flat(stone, PX + 6.2, 56.0, -14.95, YW, FL)
  }
  mark('steps')

  // ===== Mirror ========================================================================
  for (const p of Object.values(S)) {
    const src = Float64Array.from(p.pos as unknown as number[])
    for (let i = 0; i < src.length; i += 9) {
      const v = (k: number): V3 => [-src[i + k * 3], -src[i + k * 3 + 2], src[i + k * 3 + 1]]
      p.tri(v(0), v(2), v(1))
    }
  }
  mark('mirror')

  // ===== What lies on the axis or differs between the ends =============================
  {
    const h = BC / 2, F = face([-h, YW], [h, YW]), B = face([h, YB], [-h, YB])
    wallOpen(detail, shade, F, 0, BC, 0, CE, bay(h), win, frame); bayTrim(F, h)
    wallOpen(detail, stone, F, 0, BC, CE, 16.3, [{ s: h, w: 1.95, h0: 14.3, h1: 15.1, nx: 2, ny: 1, dep: 0.2 }], win, frame)
    wallOpen(detail, stone, F, 0, BC, 16.3, A2, [three(h, 2.35, 16.6, 19.1)], win, frame); threeTrim(F, h, 2.35, 16.6, 19.1)
    wallOpen(detail, detail ? frame : stone, B, 0, BC, 0, A2, [[9.6, 11.7], [12.9, 15.6], [17.0, 19.7]].map((z: number[]): Opening => ({ s: h, w: 1.15, h0: z[0], h1: z[1], nx: 1, ny: 1 })), win, frame)
    const C: XY[] = [[-XC, YW], [XC, YW], [XC, YB], [-XC, YB]], rm = (YW + YB) / 2
    K.band(stone, C, 0, 0.32, 20.75, A2); if (detail) K.band(stone, C, 0, 0.16, 20.15, 20.35)
    const hip = (x0: number, x1: number, r0: number, r1: number, e: number, r: number, o: number) => {
      const y0 = YW - o, y1 = YB + o
      poly(roof, [[x0, y0, e], [x1, y0, e], [r1, rm, r], [r0, rm, r]], [0, -0.1, 1]); poly(roof, [[x0, y1, e], [x1, y1, e], [r1, rm, r], [r0, rm, r]], [0, 0.1, 1])
      if (r0 > x0) poly(roof, [[x0, y0, e], [x0, y1, e], [r0, rm, r]], [-0.1, 0, 1])
      if (r1 < x1) poly(roof, [[x1, y0, e], [x1, y1, e], [r1, rm, r]], [0.1, 0, 1])
      if (detail) for (let x = Math.max(x0, r0) + 1; x < Math.min(x1, r1); x += 2.6) for (const g of [-1, 1]) { // standing seams
        const yo = g < 0 ? y0 : y1, a: V3 = [x, yo, e], b: V3 = [x, rm, r], w = 0.05, u = 0.09
        for (const k of [-1, 1]) poly(roof, [[a[0] + k * w, a[1], a[2]], [b[0] + k * w, b[1], b[2]], [b[0], b[1], b[2] + u], [a[0], a[1], a[2] + u]], [k, 0, 0.3])
      }
    }
    hip(-XC - 0.32, XC + 0.32, -22.7, 22.7, A2, R2, 0.32)
    for (const g of [-1, 1]) {
      const O: XY[] = g > 0 ? [[XC, YW], [XE, YW], [XE, YB], [XC, YB]] : [[-XE, YW], [-XC, YW], [-XC, YB], [-XE, YB]]
      for (const [o1, z0, z1] of detail ? [[0.3, 17.2, A1], [0.12, 16.95, 17.08]] : [[0.3, 17.2, A1]]) K.band(stone, O, 0, o1, z0, z1)
      if (g > 0) hip(XC, XE + 0.3, XC, 48.6, A1, R1, 0.3); else hip(-XE - 0.3, -XC, -48.6, -XC, A1, R1, 0.3)
      // the floors of the end portico and the corner bay follow the street: higher on the south
      const G = g > 0 ? 1.3 : FP, H = g > 0 ? 1.8 : FR, X = (a: number, b: number): [number, number] => (g > 0 ? [a, b] : [-b, -a])
      box(stone, ...X(XE, 61.0), QY - 6.3, QY + 6.3, 0, G, 'b'); box(stone, ...X(48.2, 56.0), YB, 14.5, 0, H, 'b')
      if (g > 0) { for (const d of [-5.2, -1.73, 1.73, 5.2]) box(stone, QX - 1.28, QX + 0.28, QY + d - 0.78, QY + d + 0.78, G, FP, 'b'); for (const x of [50.4, 54.9]) box(stone, x - 0.78, x + 0.78, 12.72, 14.28, H, FR, 'b') }
    }
    // skylight, vents and hatches on the roofs (orthophoto)
    const rz = (y: number) => R2 - ((R2 - A2) * Math.abs(y - rm)) / 10.2
    box(dark, 0.4, 7.4, -3.8, 1.1, rz(-3.8) - 0.1, R2 + 0.12, 'b')
    for (const [x, y, w, l, u] of [[-20.6, 7.4, 2.8, 1.2, 0.45], [12.2, 7.2, 1.1, 0.4, 0.4], [18.0, 3.2, 0.7, 0.8, 0.6], [-15.3, 3.3, 0.7, 0.8, 0.6]]) if (detail || w > 1) box(dark, x - w, x + w, y - l, y + l, rz(y) - 0.4, rz(y) + u, 'b')
  }
  mark('axis, roofs, ends')
  return S
}

if (import.meta.main) {
  const STONE = finish('koenigsbau-sandstone', 0xd8c8a2)
  const SHADE = finish('koenigsbau-shaded-wall', 0xa58e6b)
  const ROOF = finish('koenigsbau-roof', 0x74777b)
  const FRAME = finish('koenigsbau-frames', 0xe9e0c8)
  const WIN = finish('koenigsbau-glass', 0x5d7d9a, 0.3) // no glow: the windows stay dark in the night photo
  const DARK = finish('koenigsbau-shopfront', 0x4a4644)
  // night photo: the wall behind the columns and the porticoes are lit, the attics are not
  const lit = (p: V3, n: V3) => (p[1] < YW - 0.6 && p[2] < 18.6 && Math.abs(Math.abs(p[0]) - PX) < 7 && n[2] < 0.6 ? 0.8 : 0)
  for (const detail of [false, true]) {
    const m = buildKoenigsbau(detail)
    writeModel(`models/stuttgart-koenigsbau${detail ? '.detail' : ''}.glb`, 'stuttgart-koenigsbau', [
      { part: m.stone, material: { ...STONE, floodlight: lit } }, { part: m.shade, material: { ...SHADE, floodlight: (p: V3) => (p[1] < 0 && Math.abs(p[0]) < 55.2 ? 1 : 0) } },
      { part: m.roof, material: ROOF }, { part: m.win, material: WIN }, { part: m.frame, material: FRAME }, { part: m.dark, material: DARK },
    ])
  }
}
