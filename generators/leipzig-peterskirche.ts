/**
 * Peterskirche, Leipzig: a Gothic Revival hall church of 1882-1885 by August
 * Hartel and Constantin Lipsius, with the city's tallest church tower at its
 * north-east corner, a twin-turreted west front and an octagonal baptistery.
 *
 * Frame: x east along the nave, y north, z up, metres. Origin at 12.3758352,
 * 51.3306720; bearing 7.6. Height 0 is 116.0 m a.s.l., the lowest ground (west);
 * it rises to about 1.1 at the tower and walls run down to 0. No lift.
 *
 * Sources
 * - GeoSN (Landesamt fuer Geobasisinformation Sachsen), dl-de/by-2-0,
 *   https://www.geodaten.sachsen.de/: LoD2 (plan, eaves), DOM1 and DGM1, DOP20.
 * - OpenStreetMap contributors, ODbL 1.0, way 40860490 and its parts (the map's
 *   outline is about 2.5 m longer than the survey; the survey was used).
 * - Photos and plates on Wikimedia Commons (the title after
 *   https://commons.wikimedia.org/wiki/File:):
 *   Église Saint Pierre - Leipzig (DED5) - 2025-11-25 - 1.jpg - Chabe01, CC BY-SA 4.0: overall
 *   Église Saint Pierre - Leipzig (DED5) - 2025-11-25 - 3.jpg - Chabe01, CC BY-SA 4.0: north-east
 *   Église Saint Pierre - Leipzig (DED5) - 2025-11-25 - 4.jpg - Chabe01, CC BY-SA 4.0: north portal of the tower
 *   Église Saint Pierre - Leipzig (DED5) - 2025-11-25 - 6.jpg - Chabe01, CC BY-SA 4.0: north-west
 *   Église Saint Pierre - Leipzig (DED5) - 2025-11-25 - 8.jpg - Chabe01, CC BY-SA 4.0: west front
 *   Église Saint Pierre - Leipzig (DED5) - 2025-11-25 - 10.jpg - Chabe01, CC BY-SA 4.0: west side
 *   Église Saint Pierre - Leipzig (DED5) - 2025-11-25 - 14.jpg - Chabe01, CC BY-SA 4.0: south-west
 *   Église Saint Pierre - Leipzig (DED5) - 2025-11-25 - 15.jpg - Chabe01, CC BY-SA 4.0: south side
 *   Église Saint Pierre - Leipzig (DED5) - 2025-11-25 - 18.jpg - Chabe01, CC BY-SA 4.0: south portal
 *   Église Saint Pierre - Leipzig (DED5) - 2025-11-25 - 20.jpg - Chabe01, CC BY-SA 4.0: baptistery from the west
 *   Église Saint Pierre - Leipzig (DED5) - 2025-11-25 - 22.jpg - Chabe01, CC BY-SA 4.0: chapels
 *   Église Saint Pierre - Leipzig (DED5) - 2025-11-25 - 23.jpg - Chabe01, CC BY-SA 4.0: south-east
 *   Église Saint Pierre - Leipzig (DED5) - 2025-11-28 - 3.jpg - Chabe01, CC BY-SA 4.0: west front
 *   Leipzig (Rathausturm, Neues Rathaus) 26 ies.jpg - Frank Vincentz, CC BY-SA 3.0: from the town hall tower, north above
 *   Leipzig (Rathausturm, Neues Rathaus) 36 ies.jpg - Frank Vincentz, CC BY-SA 3.0: from the town hall tower: roofs
 *   Moderne Kirchenbauten (1900) - 0098.jpg - August Hartel, Engelbert Seibertz, Public domain: plate of 1900
 *   Moderne Kirchenbauten (1900) - 0104.jpg - August Hartel, Engelbert Seibertz, Public domain: plate of 1900
 *   Peterskirche Leipzig - Chorpartie.jpg - Meisenbach, Public domain: choir, 1889
 *   Leipzig - Peterskirche.jpg - Fred Romero, CC BY 2.0: overall
 *   Leipzig Peterskirche.jpg - Joeb07, CC BY 3.0: daylight: stone and roof colours
 *   Leipzig Peterskirche2.jpg - Joeb07, CC BY 3.0: daylight
 *   Peterskirche Leipzig am Abend.jpg - DerHHO, CC BY-SA 3.0: dusk: no floodlight, the clock is lit
 *
 * Published: tower 88.5 m (German Wikipedia, "Peterskirche (Leipzig)"; the LoD2
 * has the same, the surface model's highest cell 87.5), dates, architects.
 * Measured: plan, eaves, ridges and ground from GeoSN; tower storeys, gables,
 * balustrades, windows and roses off photos with cameras fitted to the survey.
 * Estimated: depths of reveals and mouldings, the north-east faces of the low
 * block between tower and choir, the tops of the chapels' rear sides.
 * Invented: nothing of substance; figures are massed human outlines only.
 * Colours: dark weathered sandstone with warmer wall faces, the pale stone of
 * the spire renewed in 2005-2009, slate, green copper, all from daylight photos.
 * No gold: the figure on the west gable looks golden in photos and is warm
 * sandstone here (six materials are in use). Doors and recesses share the slate
 * colour (six materials at most).
 * Simplified or left out: tracery below the main figure, ashlar joints, small
 * statues' attributes, downpipes, loose railings, the scene of the war memorial of
 * 1937 (one figure on its block on the west steps).
 * Doubt: the black patches of the real stone are averaged to one brown.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { closeUp, roomFor } from './close-backs'
import { tri, quad, walls, arc, ngon, pointed, rect, roundel, fill, plate, reveal, sink, whole, plain, bar, ribbon, archLine, strip, gableCoping, moulding, cornice, coneRoof, sq, ball, roofSlab, buttress, gableBack, pane, cullHidden, type XY, type Contour, type Facet } from './leipzig-thomaskirche'

// ---- small ornament, shaded round so that its corners are shared
const unit = (x: number, y: number, z: number): V3 => { const l = Math.hypot(x, y, z) || 1; return [x / l, y / l, z / l] }
/** An eight-sided bud, `r` wide and `h` high about z. */
const bud = (p: Part, x: number, y: number, z: number, r: number, h: number) => {
  const q: V3[] = [[x + r, y, z], [x, y + r, z], [x - r, y, z], [x, y - r, z]], n: V3[] = [[1, 0, 0], [0, 1, 0], [-1, 0, 0], [0, -1, 0]], t: V3 = [x, y, z + h / 2], b: V3 = [x, y, z - h / 2]
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; tri(p, q[i], q[j], t, [n[i], n[j], [0, 0, 1]]); tri(p, q[j], q[i], b, [n[j], n[i], [0, 0, -1]]) }
}
/** A crocket: a leaf of size `r` on an edge at `at`, standing out along `out` and bent upwards, its foot sunk in the edge. */
const hook = (p: Part, at: V3, out: V3, r: number) => {
  const h = Math.hypot(out[0], out[1]), t: V3 = h > 0.05 ? [-out[1] / h, out[0] / h, 0] : [1, 0, 0], u: V3 = [out[1] * t[2] - out[2] * t[1], out[2] * t[0] - out[0] * t[2], out[0] * t[1] - out[1] * t[0]], w = Math.sign(u[2]) || 1
  const P = (a: number, b: number, c: number): V3 => [0, 1, 2].map((i) => at[i] + (t[i] * a + u[i] * b + out[i] * c) * r) as V3, N = (a: number, b: number): V3 => unit(...([0, 1, 2].map((i) => t[i] * a + u[i] * b + out[i] * 0.4) as V3))
  const q = [P(-0.75, 0.7 * w, -0.8), P(0, -1.1 * w, -0.8), P(0.75, 0.7 * w, -0.8)], n = [N(-1, 0.4 * w), N(0, -w), N(1, 0.4 * w)], tip = P(0, 0.7 * w, 1.3)
  for (let i = 0; i < 3; i++) { const j = (i + 1) % 3; if (w > 0) tri(p, q[i], q[j], tip, [n[i], n[j], out]); else tri(p, q[j], q[i], tip, [n[j], n[i], out]) }
}
/** The flower on a gable or pinnacle: a stem and two buds, `h` high in all. */
const finial = (p: Part, x: number, y: number, z: number, h: number, w: number) => { bud(p, x, y, z + h * 0.45, w * 0.2, h * 1.1); bud(p, x, y, z + h * 0.52, w / 2, h * 0.34) }
/** Crockets along both rakes of a gable on a facet, apex `top` over `c`, foot `half` out at z0; and a finial `fin` high. */
const crockets = (p: Part, f: Facet, c: number, half: number, z0: number, top: number, n: number, r: number, d: number, fin = 0) => {
  for (let i = 0; i < n; i++) for (const k of [-1, 1]) { const t = (i + 0.6) / n, l = Math.hypot(half, top - z0), q = f.at(c + k * half * (1 - t), z0 + (top - z0) * t, d), o = f.at((k * (top - z0)) / l, half / l, 0), a = f.at(0, 0, 0); hook(p, q, [o[0] - a[0], o[1] - a[1], o[2] - a[2]], r * 1.15) }
  if (fin) { const q = f.at(c, 0, d); finial(p, q[0], q[1], top, fin, fin * 0.55) }
}

const YW = 13.15 // aisle walls
const TX = 16.35, TY = 17.5 // north tower
const BAYS = [-18.5, -10.55, -2.6, 5.35]

export function build(hi: boolean) {
  const st = new Part(), wm = new Part(), pa = new Part(), sl = new Part(), gl = new Part(), cu = new Part()
  const S = (a: number, b: number) => (hi ? a : b)
  const cap = { wall: st, cap: st }

  // ---- small tools
  const face = (x: number, y: number, deg: number, w: number): Facet => { const a = (deg * Math.PI) / 180, nx = Math.cos(a), ny = Math.sin(a); return walls([[x + (ny * w) / 2, y - (nx * w) / 2], [x - (ny * w) / 2, y + (nx * w) / 2]])[0] }
  /** The same wall seen from behind, `t` further in. */
  const behind = (f: Facet, t: number): Facet => ({ ...f, at: (s, z, d) => f.at(f.w - s, z, -t - d), l: () => 0, r: () => f.w, n: (s) => f.n(s).map((v) => -v) as V3 })
  const flip = (f: Facet, c: Contour): Contour => c.map(([s, z]): XY => [f.w - s, z]).reverse()
  const up = (p: Part, ...v: V3[]) => {
    const u = [0, 1].map((k) => v[1][k] - v[0][k]), w = [0, 1].map((k) => v[2][k] - v[0][k]), q = u[0] * w[1] - u[1] * w[0] >= 0 ? v : [...v].reverse()
    for (let i = 1; i < q.length - 1; i++) tri(p, q[0], q[i], q[i + 1])
  }
  const off = (pts: XY[], d: number, z: number, closed = true): V3[] => { const F = walls(pts, closed), v = F.map((f): V3 => f.at(f.l(d), z, d)); if (!closed) { const f = F[F.length - 1]; v.push(f.at(f.r(d), z, d)) } return v }
  const ring = (c: number, z: number, r: number, n: number, a0 = 0): XY[] => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + ((i % n) / n) * 2 * Math.PI; return [c + r * Math.cos(a), z + r * Math.sin(a)] })
  /** Any flat shape on a facet as a free slab between two depths, closed all round. */
  const slab = (p: Part, f: Facet, c: Contour, d0: number, d1: number) => { plate(p, f, c, [], d1); plate(p, behind(f, -d0), flip(f, c), [], 0); reveal(p, f, c, d0, c, d1) }
  const box = (p: Part, pts: XY[], z0: number, z1: number) => { const q = (z: number) => pts.map(([x, y]): V3 => [x, y, z]); p.loft([q(z0), q(z1)]); up(p, ...q(z1)) }
  /** A slim shaft with a small capital on a facet: two faces that meet in an edge, so it is closed against what it stands on. */
  const shaft = (p: Part, f: Facet, s: number, d: number, z0: number, z1: number, r: number, lid = true) => {
    const h = r * 1.9, q = (k: number, z: number) => [f.at(s - k, z, d - 0.02), f.at(s, z, d + k), f.at(s + k, z, d - 0.02)], a = q(r, z0), b = q(r, z1 - h), c = q(r * 1.7, z1)
    for (const i of [0, 1]) { quad(p, a[i], a[i + 1], b[i + 1], b[i]); quad(p, b[i], b[i + 1], c[i + 1], c[i]) }
    if (lid) tri(p, c[0], c[1], c[2])
  }
  /** A moulded rib along a line: two sloping faces that meet in its middle. Tracery, glazing bars, ironwork. */
  const rib = (p: Part, f: Facet, pts: XY[], w: number, d0: number, d1: number) => {
    const n = pts.length, closed = Math.hypot(pts[0][0] - pts[n - 1][0], pts[0][1] - pts[n - 1][1]) < 1e-6, L: XY[] = [], Q: XY[] = []
    pts.forEach((c, i) => {
      const a = i ? pts[i - 1] : closed ? pts[n - 2] : null, b = i < n - 1 ? pts[i + 1] : closed ? pts[1] : null, U = (x: XY, y: XY) => { const l = Math.hypot(y[0] - x[0], y[1] - x[1]); return [(y[0] - x[0]) / l, (y[1] - x[1]) / l] }
      const u = a ? U(a, c) : U(c, b!), v = b ? U(c, b) : u, m = [u[0] + v[0], u[1] + v[1]], l = Math.hypot(...m) || 1, k = (w / 2) / Math.max(0.5, l / 2); L.push([c[0] - (m[1] / l) * k, c[1] + (m[0] / l) * k]); Q.push([c[0] + (m[1] / l) * k, c[1] - (m[0] / l) * k])
    })
    const o = f.at(0, 0, 0), e = (x: number, z: number, d: number): V3 => { const v = f.at(x, z, d); return unit(v[0] - o[0], v[1] - o[1], v[2] - o[2]) }, H = d1 - d0
    const nq = pts.map((c, i) => e((Q[i][0] - c[0]) * H * 2 / w, (Q[i][1] - c[1]) * H * 2 / w, w / 2)), nl = pts.map((c, i) => e((L[i][0] - c[0]) * H * 2 / w, (L[i][1] - c[1]) * H * 2 / w, w / 2)), bent = n > 4
    for (let i = 0; i < n - 1; i++) {
      const j = i + 1, q0 = f.at(...Q[i], d0), q1 = f.at(...Q[j], d0), m0 = f.at(...pts[i], d1), m1 = f.at(...pts[j], d1), l0 = f.at(...L[i], d0), l1 = f.at(...L[j], d0)
      if (!bent) { quad(p, q0, q1, m1, m0); quad(p, m0, m1, l1, l0); continue }
      tri(p, q0, q1, m1, [nq[i], nq[j], nq[j]]); tri(p, q0, m1, m0, [nq[i], nq[j], nq[i]]); tri(p, m0, m1, l1, [nl[i], nl[j], nl[j]]); tri(p, m0, l1, l0, [nl[i], nl[j], nl[i]])
    }
  }
  /** A pierced balustrade, closed on all sides: two rails and posts (`i`) or crossed bars (`x`). */
  const rail = (p: Part, f: Facet, s0: number, s1: number, z0: number, z1: number, d: number, n: number, kind: 'i' | 'x', t = 0.2, h = 0.18) => {
    const B = (a: number, b: number, z: number, y: number, e: number) => { quad(p, f.at(a, z, d + e), f.at(b, z, d + e), f.at(b, y, d + e), f.at(a, y, d + e)); quad(p, f.at(b, z, d - t - e), f.at(a, z, d - t - e), f.at(a, y, d - t - e), f.at(b, y, d - t - e)) }, T = (a: number, b: number, z: number, e: number) => quad(p, f.at(a, z, d + e), f.at(b, z, d + e), f.at(b, z, d - t - e), f.at(a, z, d - t - e))
    B(s0, s1, z0, z0 + h, 0); T(s0, s1, z0 + h, 0); B(s0, s1, z1 - h, z1, 0.05); T(s0, s1, z1, 0.05); quad(p, f.at(s0, z1 - h, d - t - 0.05), f.at(s1, z1 - h, d - t - 0.05), f.at(s1, z1 - h, d + 0.05), f.at(s0, z1 - h, d + 0.05))
    for (const [s, k] of [[s0, 0], [s1, 1]]) { for (const [a, b, e] of [[z0, z0 + h, 0], [z1 - h, z1, 0.05]]) { const q = [f.at(s, a, d + e), f.at(s, a, d - t - e), f.at(s, b, d - t - e), f.at(s, b, d + e)]; if (k) quad(p, q[0], q[1], q[2], q[3]); else quad(p, q[3], q[2], q[1], q[0]) } }
    const w = (s1 - s0) / n, bar4 = (a: XY, b: XY, r: number, i: number) => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]), m = [(-(b[1] - a[1]) / l) * r, ((b[0] - a[0]) / l) * r], d0 = d - t + 0.03 + i * 0.015, d1 = d - 0.03 - i * 0.015, A = [f.at(a[0] - m[0], a[1] - m[1], d1), f.at(a[0] - m[0], a[1] - m[1], d0), f.at(a[0] + m[0], a[1] + m[1], d0), f.at(a[0] + m[0], a[1] + m[1], d1)], C = [f.at(b[0] - m[0], b[1] - m[1], d1), f.at(b[0] - m[0], b[1] - m[1], d0), f.at(b[0] + m[0], b[1] + m[1], d0), f.at(b[0] + m[0], b[1] + m[1], d1)]; const o = f.at(0, 0, 0), e = (x: number, z: number, y: number): V3 => { const v = f.at(x, z, y); return unit(v[0] - o[0], v[1] - o[1], v[2] - o[2]) }, N = [e(-m[0], -m[1], r), e(-m[0], -m[1], -r), e(m[0], m[1], -r), e(m[0], m[1], r)]; for (let q = 0; q < 4; q++) { const j = (q + 1) % 4; tri(p, A[j], A[q], C[q], [N[j], N[q], N[q]]); tri(p, A[j], C[q], C[j], [N[j], N[q], N[j]]) } }
    for (let i = 0; i < n; i++) { const a = s0 + i * w, b = a + w; if (kind === 'x') { bar4([a, z0 + h], [b, z1 - h], 0.065, 0); bar4([b, z0 + h], [a, z1 - h], 0.065, 1) } else if (i) bar4([a, z0 + h], [a, z1 - h], 0.085, 0) }
  }
  const string = (p: Part, f: Facet, z: number, o: number, h: number, d = 0) => { if (!hi) { if (o < 0.17) return; quad(p, f.at(0, z, d), f.at(f.w, z, d), f.at(f.w, z + h, d + 0.15), f.at(0, z + h, d + 0.15)); up(p, f.at(0, z + h, d + 0.15), f.at(f.w, z + h, d + 0.15), f.at(f.w, z + h * 1.2, d), f.at(0, z + h * 1.2, d)); return } const c: [number, number][] = [[d, z], [d + o, z + h * 0.5], [d, z + h * 1.3]]; for (let i = 0; i < 2; i++) quad(p, f.at(0, c[i][1], c[i][0]), f.at(f.w, c[i][1], c[i][0]), f.at(f.w, c[i + 1][1], c[i + 1][0]), f.at(0, c[i + 1][1], c[i + 1][0])); const e = (s: number) => c.map(([k, y]) => f.at(s, y, k)), l = e(0), r = e(f.w); tri(p, l[0], l[1], l[2]); tri(p, r[0], r[2], r[1]) }
  /** A stack of eight-sided rings [radius, z], shaded round: small turrets and collars. */
  const stack = (p: Part, x: number, y: number, prof: XY[], cap = true, n = 8) => {
    const P = (k: number, i: number): V3 => { const a = ((i + 0.5) / n) * 2 * Math.PI, r = prof[k][0] / Math.cos(Math.PI / n); return [x + r * Math.cos(a), y + r * Math.sin(a), prof[k][1]] }, N = (i: number): V3 => { const a = ((i + 0.5) / n) * 2 * Math.PI; return [Math.cos(a), Math.sin(a), 0] }
    for (let k = 0; k < prof.length - 1; k++) for (let i = 0; i < n; i++) { const a = N(i), b = N(i + 1); tri(p, P(k, i), P(k, i + 1), P(k + 1, i + 1), [a, b, b]); tri(p, P(k, i), P(k + 1, i + 1), P(k + 1, i), [a, b, a]) }
    if (cap) up(p, ...Array.from({ length: n }, (_, i) => P(prof.length - 1, i)))
  }
  /** A gable's coping; the low model gets its front and top only. */
  const copings = (p: Part, f: Facet, c: number, half: number, z0: number, top: number, h: number, d: number) => {
    if (hi) { gableCoping(p, f, c, half, z0, top, h, d); return }
    const v = h * Math.hypot(1, (top - z0) / half); for (const k of [-1, 1]) { const q = [f.at(c + k * half, z0 - v, 0), f.at(c, top - v, 0), f.at(c, top, d), f.at(c + k * half, z0, d), f.at(c, top, -0.1), f.at(c + k * half, z0, -0.1)]; if (k > 0) { quad(p, q[0], q[3], q[2], q[1]); quad(p, q[3], q[5], q[4], q[2]) } else { quad(p, q[0], q[1], q[2], q[3]); quad(p, q[3], q[2], q[4], q[5]) } }
  }
  /** A standing robed figure `h` high, looking along `deg`; `wings` for the angels. */
  const figure = (p: Part, x: number, y: number, z: number, h: number, deg: number, wings = false, lift = 0) => {
    const n = S(5, 4), a = (deg * Math.PI) / 180, cx = Math.cos(a), sx = Math.sin(a)
    const P = (fw: number, sd: number, k: number): V3 => [x + (fw * cx - sd * sx) * h, y + (fw * sx + sd * cx) * h, z + k * h]
    const prof: [number, number, number][] = hi ? [[0, 0.16, 0.13], [0.42, 0.12, 0.1], [0.62, 0.135, 0.095], [0.77, 0.15, 0.08], [0.82, 0.1, 0.06], [0.845, 0.045, 0.045], [0.93, 0.062, 0.068], [0.985, 0.035, 0.04]] : [[0, 0.16, 0.13], [0.77, 0.15, 0.09], [1, 0.05, 0.05]]
    const V = (i: number, j: number): V3 => { const [k, w, d] = prof[i], b = ((j + 0.5) / n) * 2 * Math.PI; return P(Math.cos(b) * d, Math.sin(b) * w, k) }, M = (j: number): V3 => { const b = ((j + 0.5) / n) * 2 * Math.PI, c = Math.cos(b), e = Math.sin(b); return [c * cx - e * sx, c * sx + e * cx, 0] }
    for (let i = 0; i < prof.length - 1; i++) for (let j = 0; j < n; j++) { const a0 = V(i, j), a1 = V(i, j + 1), b0 = V(i + 1, j), b1 = V(i + 1, j + 1), m0 = M(j), m1 = M(j + 1); tri(p, a0, a1, b1, [m0, m1, m1]); tri(p, a0, b1, b0, [m0, m1, m0]) }
    const t = prof[prof.length - 1]; up(p, ...Array.from({ length: n }, (_, i): V3 => { const b = ((i + 0.5) / n) * 2 * Math.PI; return P(Math.cos(b) * t[2], Math.sin(b) * t[1], t[0]) }))
    if (!hi) return
    const limb = (A: V3, B: V3, r: number) => { const q = (c: V3, e: number): V3[] => [[0, -e, -e], [0, e, -e], [0, e, e], [0, -e, e]].map(([u, v, w]) => P(c[0] + u, c[1] + v, c[2] + w)); const a0 = q(A, r), b0 = q(B, r * 0.7); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(p, a0[i], a0[j], b0[j], b0[i]) } quad(p, b0[0], b0[1], b0[2], b0[3]) }
    for (const k of [-1, 1]) { if (lift && k === lift) limb([0.08, k * 0.12, 0.58], [0.17, k * 0.17, 0.88], 0.028); else limb([0.02, k * 0.14, 0.68], [0.15, k * 0.02, 0.6 + k * 0.02], 0.034) }
    if (wings) for (const k of [-1, 1]) { const w = [[-0.05, 0.03, 0.72], [-0.1, 0.2, 0.9], [-0.12, 0.22, 0.6], [-0.1, 0.1, 0.28]].map(([a1, b1, c1]) => P(a1, k * b1, c1)), v = w.map((q, i) => P([-0.11, -0.14, -0.15, -0.13][i], k * [0.02, 0.2, 0.22, 0.09][i], [0.7, 0.89, 0.6, 0.28][i])); const Q = (a1: V3, b1: V3, c1: V3, d1: V3) => (k > 0 ? quad(p, a1, b1, c1, d1) : quad(p, d1, c1, b1, a1)); Q(w[3], w[2], w[1], w[0]); Q(v[0], v[1], v[2], v[3]); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; Q(w[i], w[j], v[j], v[i]) } }
  }
  /** A church pinnacle; the low model gets a plain spike. */
  const pin = (x: number, y: number, z0: number, zs: number, top: number, a: number, n = 2, turn = 0) => {
    const q = (r: number, z: number) => sq(0, 0, r).map(([u, v]): V3 => [x + u * Math.cos(turn) - v * Math.sin(turn), y + u * Math.sin(turn) + v * Math.cos(turn), z]), fin = Math.min(1.4, (top - zs) * 0.3), zt = top - fin
    if (!hi) { const e = q(a * 1.1, z0 === 9.5 ? zs : z0); for (let i = 0; i < 4; i++) tri(st, e[i], e[(i + 1) % 4], [x, y, top]); if (z0 === 9.5) quad(st, e[3], e[2], e[1], e[0]); return }
    st.loft([q(a, z0), q(a * 1.15, zs), q(0.07, zt + 0.15)])
    for (let k = 0; k < n; k++) { const t = (k + 0.5) / n, z = zs + a * 1.6 + (zt - zs - a * 1.6) * t, r = a * 1.1 * (1 - (z - zs) / (zt - zs)) + 0.07; for (const [u, v] of q(r, z)) { const l = Math.hypot(u - x, v - y); hook(st, [u, v, z], [(u - x) / l, (v - y) / l, 0], a * 0.42) } }
    bud(st, x, y, zt + fin * 0.5, a * 0.66, fin)
  }
  /** An eight-sided stone spire with crockets on its ribs, a collar and a flower. */
  const needle = (p: Part, x: number, y: number, prof: XY[], rows: number, r: number, fin: number, ribs = 8) => {
    const e = prof[prof.length - 1], z0 = prof[0][1], z1 = e[1]
    stack(p, x, y, hi ? prof : [prof[0], prof[prof.length - 1]], hi, S(8, 6))
    if (!hi) { bud(p, x, y, z1 + fin * 0.2, fin * 0.2, fin * 1.5); return }
    const at = (z: number) => { let i = 0; while (i < prof.length - 2 && prof[i + 1][1] < z) i++; const [a, b] = [prof[i], prof[i + 1]]; return a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) }
    for (let k = 0; k < rows; k++) { const z = z0 + ((k + 0.7) / rows) * (z1 - z0), q = ngon(x, y, at(z), 8); q.forEach(([a, b], i) => { if (ribs === 4 && (i + k) % 2) return; const l = Math.hypot(a - x, b - y); hook(p, [a, b, z], [(a - x) / l, (b - y) / l, 0], r * (1.1 - 0.35 * (k / rows))) }) }
    finial(p, x, y, z1, fin, fin * 0.55)
  }
  /** Small blind arches in a row: sunk fields, warm backs. Returns the holes. */
  const row = (p: Part, f: Facet, s0: number, s1: number, n: number, z0: number, zs: number, rise: number, d: number, depth: number, k = 0.72): Contour[] => !hi ? [] : Array.from({ length: n }, (_, i) => { const w = (s1 - s0) / n; return sink(p, f, pointed(s0 + w * (i + 0.5), w * k, z0, zs, rise, 1), d, depth, [], p) })

  /** The church's great window: a splayed warm reveal, two lights and a six-lobed rose over them. */
  const great = (f: Facet, c: number, z0: number, d = 0, zs = 17.0, aw = 3.3): Contour => {
    const h = 1.1, rise = 1.55
    if (!hi) return pane(gl, f, pointed(c, 2.5, z0, zs, 1.7, 1), d)
    const D = d - 0.75, a = pointed(c, aw, z0 - 0.55, zs, 2.25, 3), b = pointed(c, 2 * h, z0, zs, rise, 3)
    reveal(wm, f, a, d, b, D); fill(gl, f, b, D)
    rib(wm, f, [[c, z0], [c, zs - 1.35]], 0.15, D - 0.01, D + 0.2)
    for (const k of [-1, 1]) rib(wm, f, archLine(c + k * h / 2, h / 2, zs - 1.35, 0.72, 2), 0.13, D - 0.01, D + 0.18)
    rib(wm, f, ring(c, zs + 0.28, 0.93, 8), 0.15, D - 0.01, D + 0.2)
    for (let z = z0 + 2.2; z < zs - 2; z += 2.9) rib(sl, f, [[c - h, z], [c + h, z]], 0.08, D - 0.01, D + 0.06)
    return a
  }
  /** A lancet: a warm frame and deep glass. */
  const lancet = (f: Facet, c: number, w: number, z0: number, zs: number, rise: number, d = 0, frame = 0.28, depth = 0.4): Contour => {
    if (!hi) return pane(gl, f, pointed(c, w + 0.25, z0, zs, rise, 1), d)
    const a = pointed(c, w + 2 * frame, z0 - frame * 0.7, zs, rise * (1 + (1.7 * frame) / w), 2), b = pointed(c, w, z0, zs, rise, 2)
    reveal(wm, f, a, d, b, d - depth); fill(gl, f, b, d - depth); return a
  }
  /** Rows of lancets side by side with little columns between: chapels, baptistery. */
  const arcade = (f: Facet, c: number, n: number, pitch: number, w: number, z0: number, zs: number, rise: number, d = 0): Contour[] => {
    if (!hi) return [pane(gl, f, rect(c - (n * pitch) / 2 + 0.12, c + (n * pitch) / 2 - 0.12, z0, zs + rise * 0.6), d)]
    const o = Array.from({ length: n }, (_, i) => lancet(f, c + (i - (n - 1) / 2) * pitch, w, z0, zs, rise, d, Math.min(0.13, (pitch - w) / 2 - 0.03), 0.42))
    for (let i = 1; i < n; i++) { const s = c + (i - n / 2) * pitch; shaft(wm, f, s, d, z0 - 0.1, zs, 0.1) }
    return o
  }
  /** A rose: stepped round reveal and lobed glass. */
  const rose = (f: Facet, c: number, z: number, r0: number, r: number, foils: number, d = 0): Contour => {
    const a = roundel(c, z, r0, 12)
    if (!hi) return pane(gl, f, roundel(c, z, r * 1.15, 6), d)
    const n = foils * 3, L = Array.from({ length: n }, (_, i): XY => { const q = Math.PI / 2 + (i / n) * 2 * Math.PI, e = i % 3 ? r : r * 0.78; return [c + e * Math.cos(q), z + e * Math.sin(q)] }), m = roundel(c, z, r + 0.05, 12)
    reveal(wm, f, a, d, m, d - 0.4); plate(wm, f, m, [L], d - 0.4); reveal(wm, f, L, d - 0.4, L, d - 0.52); plate(gl, f, L, [], d - 0.52)
    return a
  }
  /** Circles about a circle in a deep round or given frame: the west window and the tower's roses. */
  const wheel = (f: Facet, c: number, z: number, r: number, hub: number, petal: number, D: number, seg = 8) => {
    rib(wm, f, ring(c, z, hub + 0.07, 14), 0.16, D - 0.01, D + 0.24)
    for (let i = 0; i < 8; i++) { const q = Math.PI / 2 + (i / 8) * 2 * Math.PI, x = c + r * Math.cos(q), y = z + r * Math.sin(q); rib(wm, f, ring(x, y, petal + 0.06, seg), 0.16, D - 0.01, D + 0.2) }
    for (const a of [0, 1]) rib(sl, f, a ? [[c, z - hub], [c, z + hub]] : [[c - hub, z], [c + hub, z]], 0.07, D - 0.01, D + 0.06 + a * 0.01)
  }
  /** A gabled portal whose front stands at depth d: orders, tympanum, door. */
  const gate = (f: Facet, d: number, c: number, w: number, z0: number, zs: number, rise: number, door: [number, number], orders = 3, step = 0.3, inset = 0.24, eye = 0.5): Contour => {
    const A = (i: number) => pointed(c, w - 2 * inset * i, z0, zs, rise * (1 - (2 * inset * i) / w), 3)
    if (!hi) { pane(sl, f, pointed(c, w * 0.72, z0 + 0.02, zs, rise * 0.75, 1), d); return [] }
    let e = d; for (let i = 0; i < orders; i++) { const a = A(i), b = A(i + 1); reveal(wm, f, a, e, a, e - step, false); e -= step; plate(wm, f, a, [b], e); for (const k of [-1, 1]) { shaft(wm, f, c + k * (w / 2 - inset * (i + 0.5) + 0.02), e + 0.11, z0 + 0.35, zs, 0.1) } }
    const b = A(orders), g = e - 0.25; reveal(wm, f, b, e, b, g, false)
    const dd = rect(c - door[0] / 2, c + door[0] / 2, z0 + 0.07, z0 + door[1]), y = roundel(c, zs + rise * 0.34, eye, 12)
    reveal(wm, f, dd, g, dd, g - 0.25); fill(sl, f, dd, g - 0.25); reveal(wm, f, y, g, y, g - 0.2); fill(gl, f, y, g - 0.2)
    rib(wm, f, [[c, dd[0][1]], [c, dd[2][1]]], 0.07, g - 0.26, g - 0.17)
    for (const k of [-1, 1]) for (const h of [0.2, 0.5, 0.8]) rib(st, f, [[c + k * 0.12, z0 + door[1] * h], [c + k * (door[0] / 2 - 0.08), z0 + door[1] * h]], 0.09, g - 0.26, g - 0.19)
    plate(wm, f, b, [dd, y], g); return A(0)
  }
  /** A cross gable roof behind a facet: ridge at the middle, `half` to each eaves line, running from depth d1 back to d0. */
  const ridgeRoof = (p: Part, f: Facet, c: number, half: number, ze: number, zr: number, d0: number, d1: number, d00 = d0) => { up(p, f.at(c - half, ze, d1), f.at(c, zr, d1), f.at(c, zr, d0), f.at(c - half, ze, d00)); up(p, f.at(c + half, ze, d1), f.at(c, zr, d1), f.at(c, zr, d0), f.at(c + half, ze, d00)) }
  const trefoil = (p: Part, f: Facet, c: number, z: number, r: number, d: number): Contour => !hi ? [] : sink(p === st ? wm : st, f, Array.from({ length: 15 }, (_, i): XY => { const a = Math.PI / 2 + Math.floor(i / 5) * 2.0944, b = a + ((i % 5) - 2) * 0.9; return [c + r * (0.48 * Math.cos(a) + 0.52 * Math.cos(b)), z + r * (0.48 * Math.sin(a) + 0.52 * Math.sin(b))] }), d, 0.16, [], st)

  // ======================================================================
  // North tower
  // ======================================================================
  {
    const H = 4.2, lowSt: [number, number][] = [[2.45, 0], [2.45, 1.6], [2.28, 1.8], [2.28, 3.1], [2.05, 3.8], [2.05, 9.9], [1.5, 11.8], [1.5, 17.2], [1.2, 18.1], [1.2, 24.2]]
    const upSt: [number, number][] = [[1.05, 24], [1.05, 30.9], [0.8, 32.5], [0.8, 35.6], [0.5, 37.1], [0.5, 43.7]]
    for (const deg of [0, 90, 180, 270]) {
      const a = (deg * Math.PI) / 180, f = face(TX + H * Math.cos(a), TY + H * Math.sin(a), deg, 2 * H), c = H, south = deg === 270, zb = south ? 15 : 0
      const holes: Contour[] = []
      if (!south) {
        // portal block between the buttresses
        const g = face(TX + (H + 1.72) * Math.cos(a), TY + (H + 1.72) * Math.sin(a), deg, 5.0), m = 2.5
        const arch = gate(g, 0, m, 4.3, 1.8, 5.0, 3.3, [1.9, 3.0], 2, 0.5, 0.42, 0.62)
        plate(wm, g, [[0, 0], [5, 0], [5, 7.0], [m, 11.5], [0, 7.0]], arch.length ? [arch, trefoil(wm, g, m, 9.45, 0.55, 0)].filter((h) => h.length) : [])
        copings(st, g, m, 2.5, 7.0, 11.6, 0.24, 0.12); if (hi) crockets(st, g, m, 2.5, 7.0, 11.6, 6, 0.26, 0.05, 1.5); else { const q = g.at(m, 0, -0.1); bud(st, q[0], q[1], 12.2, 0.35, 1.6) }
        ridgeRoof(sl, g, m, 2.5, 6.95, 11.45, -1.72, 0)
        // steps
        const ground = deg === 90 ? 0.9 : 1.1, n = Math.round((1.8 - ground) / 0.17) - 1
        for (let i = 0; i < (hi ? n : 1); i++) { const o = 0.42 + i * 0.37, hw = 2.35 + i * 0.3, q = [g.at(m - hw, 0, -1.6), g.at(m - hw, 0, o), g.at(m + hw, 0, o), g.at(m + hw, 0, -1.6)].map((v): XY => [v[0], v[1]]); box(pa, q, 0, 1.8 - i * 0.17 ) }
        // five blind arches, the rose, the small gallery
        holes.push(...row(wm, f, c - 2.45, c + 2.45, 5, 12.5, 14.4, 0.7, 0, 0.35, 0.8))
        if (hi) for (let i = 1; i < 5; i++) { shaft(wm, f, c - 2.45 + i * 0.98, 0.02, 12.5, 14.45, 0.1) }
        if (hi) {
          const r0 = roundel(c, 18.3, 2.55, 18), r1 = roundel(c, 18.3, 2.02, 18)
          reveal(wm, f, r0, 0, r1, -0.6); plate(gl, f, r1, [], -0.6); wheel(f, c, 18.3, 1.42, 0.74, 0.46, -0.6, 6); holes.push(r0)
        } else pane(gl, f, roundel(c, 18.3, 2.15, 7), 0)
        holes.push(...row(st, f, c - 2.45, c + 2.45, 6, 21.9, 22.75, 0.35, 0, 0.4))
        string(st, f, 12.1, 0.14, 0.25); string(st, f, 15.5, 0.14, 0.25); string(st, f, 21.4, 0.16, 0.3); string(st, f, 23.2, 0.16, 0.3)
      }
      // the two-light window
      if (hi) {
        const o = pointed(c, 3.9, 26.1, 29.45, 2.85, 4), i = pointed(c, 2.9, 26.3, 29.45, 2.15, 4), D = -0.75
        reveal(wm, f, o, 0, i, D)
        const L = [-0.62, 0.62].map((k) => pointed(c + k, 0.95, 26.4, 29.45, 0.85, 2)), eye = roundel(c, 31.0, 0.42, 8)
        plate(wm, f, i, [...L, eye], D); for (const h of [...L, eye]) { reveal(wm, f, h, D, h, D - 0.25); plate(gl, f, h, [], D - 0.25) }
        for (const k of [-1.78, 1.78, 0]) { shaft(wm, f, c + k, k ? -0.2 - (1.9 - Math.abs(k)) : D + 0.06, 26.35, 29.5, 0.1) }
        holes.push(o)
      } else pane(gl, f, pointed(c, 2.8, 26.2, 29.45, 2.2, 1), 0)
      // belfry: two louvred openings in a sunk field with small arches above
      if (hi) {
        const field = rect(c - 1.75, c + 1.75, 34.1, 43.45), D = -0.32, L = [-0.64, 0.64].map((k) => pointed(c + k, 0.88, 35.6, 41.05, 0.75, 2))
        reveal(st, f, field, 0, field, D); plate(st, f, field, L, D)
        for (const h of L) { reveal(wm, f, h, D, h, D - 0.6); fill(sl, f, h, D - 0.6) }
        for (const k of [-0.64, 0.64]) for (let z = 35.75; z < 41.2; z += 0.9) { const s0 = c + k - 0.44, s1 = c + k + 0.44, q = (s: number, e: number, t: number) => f.at(s, z + e, D - t); quad(sl, q(s0, 0, 0.08), q(s1, 0, 0.08), q(s1, 0.44, 0.5), q(s0, 0.44, 0.5)); quad(st, q(s1, 0, 0.08), q(s0, 0, 0.08), q(s0, 0.34, 0.5), q(s1, 0.34, 0.5)) }
        shaft(wm, f, c, D, 35.5, 41.1, 0.14)
        quad(st, f.at(c - 1.75, 34.1, 0.06), f.at(c + 1.75, 34.1, 0.06), f.at(c + 1.75, 35.5, D), f.at(c - 1.75, 35.5, D)); holes.push(field)
      } else for (const k of [-0.64, 0.64]) fill(sl, f, pointed(c + k, 0.95, 35.4, 41.05, 0.8, 1), 0.06)
      string(st, f, 33.75, 0.14, 0.28); if (!south) { string(st, f, 24.5, 0.18, 0.3); quad(st, f.at(c - 2.2, 24.85, 0.14), f.at(c + 2.2, 24.85, 0.14), f.at(c + 1.9, 26.1, 0.0), f.at(c - 1.9, 26.1, 0.0)) }
      plate(st, f, rect(0, 2 * H, zb, 44), holes.filter((h) => h.length))
      // corner buttresses, two to a corner
      for (const k of [-1, 1]) {
        const lo = hi ? lowSt : ([[2.3, 0], [2.05, 9.9], [1.2, 18.1], [1.2, 24.2]] as [number, number][]), t = lo[lo.length - 1]
        buttress(cap, f, c + k * 3.5, 1.95, south ? [[1.5, 0], [1.5, 17.2], [1.2, 18.1], [1.2, 24.2]] : lo)
        const w = 0.975, q = [f.at(c + k * 3.5 - w, 24.2, t[0]), f.at(c + k * 3.5 + w, 24.2, t[0]), f.at(c + k * 3.5 + w, 24.2, -0.1), f.at(c + k * 3.5 - w, 24.2, -0.1)], top = f.at(c + k * 3.5, 26.9, 0.75)
        if (hi) for (let i = 0; i < 4; i++) tri(st, q[i], q[(i + 1) % 4], top)
        else quad(st, q[0], q[1], f.at(c + k * 3.5 + w, 24.9, 0), f.at(c + k * 3.5 - w, 24.9, 0))
        buttress(cap, f, c + k * 3.75, 1.45, hi ? upSt : [[1.0, 24], [0.5, 37], [0.5, 43.7]])
      }
      // gallery
      const g = face(TX + 4.75 * Math.cos(a), TY + 4.75 * Math.sin(a), deg, 9.5)
      if (hi) rail(pa, g, 1.9, 7.6, 44.15, 45.2, -0.05, 11, 'i'); else { strip(pa, g, 1.5, 8, 44.1, 45.1, 0); strip(pa, behind(g, 0.6), 1.5, 8, 44.1, 45.1, 0); quad(pa, g.at(1.5, 45.1, 0), g.at(8, 45.1, 0), g.at(8, 45.1, -0.6), g.at(1.5, 45.1, -0.6)) }
      // clock gable on the drum
      const k = face(TX + 3.95 * Math.cos(a), TY + 3.95 * Math.sin(a), deg, 3.3), m = 1.65, G: Contour = [[0, 44], [3.3, 44], [3.3, 49.7], [m, 53.4], [0, 49.7]]
      if (hi) { const w = rect(m - 0.45, m + 0.45, 45.9, 46.5); plate(st, k, G, [sink(st, k, w, 0, 0.25, [], sl)]) } else plate(st, k, G)
      gableBack(st, k, m, m, 49.6, 53.3, 0.6); for (const s of [0, 3.3]) { const q = [k.at(s, 44, 0), k.at(s, 44, -0.6), k.at(s, 49.7, -0.6), k.at(s, 49.7, 0)]; if (s) quad(st, q[0], q[1], q[2], q[3]); else quad(st, q[3], q[2], q[1], q[0]) }
      copings(wm, k, m, m, 49.7, 53.45, 0.2, 0.14); if (hi) crockets(st, k, m, m, 49.9, 53.45, 4, 0.24, 0.02, 2.3); else { const q = k.at(m, 0, -0.2); bud(st, q[0], q[1], 54.5, 0.4, 2.6) }
      const dial = roundel(m, 48.2, 1.16, S(16, 6)); plate(pa, k, dial, [], 0.16); reveal(pa, k, dial, 0, dial, 0.16)
      if (hi) { rib(wm, k, ring(m, 48.2, 1.24, 14), 0.18, -0.01, 0.2); for (let i = 0; i < 12; i++) { const q = (i / 12) * 2 * Math.PI; rib(sl, k, [[m + 0.78 * Math.cos(q), 48.2 + 0.78 * Math.sin(q)], [m + 1.05 * Math.cos(q), 48.2 + 1.05 * Math.sin(q)]], i % 3 ? 0.09 : 0.14, 0.15, 0.225) } }
      if (hi) ribbon(sl, k, [[m - 0.2, 47.95], [m + 0.42, 48.72]], 0.12, 0.15, 0.24); if (hi) ribbon(sl, k, [[m + 0.2, 48.28], [m - 0.85, 47.85]], 0.1, 0.15, 0.3)
    }
    moulding(st, sq(TX, TY, 4.7), true, hi ? [[-0.1, 43.5], [0.12, 43.6], [0.16, 43.85], [0.34, 44.0], [0.34, 44.15], [-0.1, 44.2]] : [[-0.1, 43.5], [0.3, 44], [0, 44.15]])
    up(st, ...sq(TX, TY, 4.75).map(([x, y]): V3 => [x, y, 44.12]))
    // gargoyles
    for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { const p = TX + x * 4.5, q = TY + y * 4.5, u = Math.SQRT1_2; if (hi) for (let i = 0; i < 4; i++) { const R = (t: number, r: number): V3[] => [[-r, -r], [r, -r], [r, r], [-r, r]].map(([a, b]) => [p + x * u * t - y * u * a, q + y * u * t + x * u * a, 43.8 + b + 0.08 * t]); const a0 = R(0, 0.26), b0 = R(1.9, 0.14), j = (i + 1) % 4, e = x * y > 0; if (e) quad(st, a0[i], a0[j], b0[j], b0[i]); else quad(st, a0[j], a0[i], b0[i], b0[j]); if (!i) { if (e) quad(st, b0[0], b0[1], b0[2], b0[3]); else quad(st, b0[3], b0[2], b0[1], b0[0]) } } }
    // the octagon under the spire, and the corner tabernacles
    const drum = ngon(TX, TY, 3.72, 8); for (const f of walls(drum, true)) plain(st, f, 44, 51.6)
    for (const [x, y] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const p = TX + x * 3.82, q = TY + y * 3.82, O = (r: number, z: number) => ngon(p, q, r, 8).map(([a, b]): V3 => [a, b, z])
      stack(pa, p, q, [[0.95, 43.9], [0.95, 45.2]], false); up(pa, ...O(0.95, 45.2))
      if (hi) for (const [a, b] of ngon(p, q, 0.72, 8)) pa.loft([[0.1, 45.2], [0.1, 47.4]].map(([r, z]) => sq(a, b, r).map(([u, v]): V3 => [u, v, z]))); else pa.loft([ngon(p, q, 0.5, 4).map(([a, b]): V3 => [a, b, 45.2]), ngon(p, q, 0.5, 4).map(([a, b]): V3 => [a, b, 47.4])])
      if (hi) { stack(st, p, q, [[0.3, 45.2], [0.3, 47.4]], false); const u = O(0.95, 47.4); up(st, ...u); for (let i = 1; i < 7; i++) tri(st, u[0], u[i + 1], u[i]) }
      stack(st, p, q, hi ? [[0.95, 47.4], [0.98, 48.6], [0.8, 48.9]] : [[0.9, 47.35], [0.95, 48.9]], false); if (!hi) { const u = O(0.9, 47.35), v = O(0.95, 48.9); up(st, ...v); for (let i = 1; i < 7; i++) tri(st, u[0], u[i + 1], u[i]) }
      needle(st, p, q, [[0.8, 48.9], [0.16, 56.5]], 6, 0.24, 1.7, 4)
    }
    // the spire: pale renewed stone, old dark blocks with crockets on the ribs
    const prof: XY[] = [[3.72, 51.5], [2.62, 62.5], [1.87, 70.8], [1.3, 76.5], [0.82, 80.5], [0.62, 82.3]], R = (k: XY) => ngon(TX, TY, k[0], 8).map(([a, b]): V3 => [a, b, k[1]])
    const at = (z: number) => { let i = 0; while (i < prof.length - 2 && prof[i + 1][1] < z) i++; const [a, b] = [prof[i], prof[i + 1]]; return a[0] + ((b[0] - a[0]) * (z - a[1])) / (b[1] - a[1]) }
    pa.loft(prof.slice(0, 4).map(R)); st.loft(prof.slice(3).map(R))
    moulding(st, ngon(TX, TY, 3.72, 8), true, [[0, 51.2], [0.16, 51.4], [0, 51.75]])
    for (let k = 0; k < (hi ? 15 : 3); k++) {
      const z = hi ? 80.5 - 1.96 * k : 76 - 8.5 * k, lo = z - S(1.0, 4), a = ngon(TX, TY, at(lo), 8), b = ngon(TX, TY, at(z), 8), F = walls(a, true), G = walls(b, true)
      for (let i = 0; i < 8; i++) {
        const j = (i + 7) % 8, [x, y] = b[i], l = Math.hypot(x - TX, y - TY), o: V3 = [(x - TX) / l, (y - TY) / l, 0], w = Math.min(0.34, at(z) * 0.27) + 0.02, e = 0.14
        if (z < 77.2 || !hi) { // the dark block: two faces round the rib, dying into the spire at the top
          const A = [F[j].at(F[j].w - w, lo, 0), F[i].at(F[i].l(e), lo, e), F[i].at(w, lo, 0)], B = [G[j].at(G[j].w - w * 0.8, z, 0), G[i].at(G[i].l(0.1), z, 0.1), G[i].at(w * 0.8, z, 0)], am: V3 = [a[i][0], a[i][1], lo]
          quad(st, A[0], A[1], B[1], B[0]); quad(st, A[1], A[2], B[2], B[1]); if (hi) { tri(st, A[1], A[0], am); tri(st, A[2], A[1], am); const bm: V3 = [x, y, z]; tri(st, B[0], B[1], bm); tri(st, B[1], B[2], bm) }
        }
        if (hi) hook(st, [x, y, z - 0.12], o, 0.36 - 0.006 * (14 - k))
      }
    }
    if (hi) walls(ngon(TX, TY, 1, 8), true).forEach((_, i) => { // louvred hatches
      const z = i % 2 ? 58.0 : 65.7, a = (i * Math.PI) / 4, tilt = (at(z) - at(z + 1.5)) / 1.5, r = at(z), P = (s: number, h: number, d: number): V3 => { const q = r - tilt * h + d; return [TX + q * Math.cos(a) - s * Math.sin(a), TY + q * Math.sin(a) + s * Math.cos(a), z + h] }
      const v = (d: number, w: number, h0: number, h1: number) => [P(-w, h0, d), P(w, h0, d), P(w, h1, d), P(-w, h1, d)], A = v(0.16, 0.34, 0, 1.45), B = v(0, 0.34, 0, 1.45), C = v(0.16, 0.24, 0.1, 1.35), E = v(0.06, 0.24, 0.1, 1.35)
      for (let q = 0; q < 4; q++) { const j = (q + 1) % 4; quad(st, A[q], A[j], C[j], C[q]); quad(st, B[q], B[j], A[j], A[q]); quad(st, C[q], C[j], E[j], E[q]) } quad(sl, E[0], E[1], E[2], E[3])
    })
    const O = (r: number, z: number) => ngon(TX, TY, r, 8).map(([a, b]): V3 => [a, b, z])
    stack(st, TX, TY, hi ? [[0.62, 82.2], [0.96, 82.55], [0.96, 82.85], [0.45, 83.3], [0.36, 84.5], [0.62, 85.0], [0.3, 85.5], [0.26, 86.3], [0.42, 86.7], [0.2, 87.1], [0.16, 87.5]] : [[0.62, 82.2], [0.9, 82.7], [0.4, 83.3], [0.16, 87.5]], false); up(st, ...O(0.16, 87.5))
    bud(st, TX, TY, 85.15, 1.15, 1.0); bud(st, TX, TY, 86.7, 0.78, 0.75)
    bud(pa, TX, TY, 87.9, 0.36, 1.2)
    // stair turret on the south-east corner
    const sx = TX + 5.55, sy = TY - 5.0, T = (r: number, z: number) => ngon(sx, sy, r, 8).map(([a, b]): V3 => [a, b, z])
    stack(st, sx, sy, hi ? [[1.5, 0], [1.5, 12.4], [1.3, 13.2], [1.3, 24.2], [1.42, 24.4], [1.42, 24.7]] : [[1.5, 0], [1.35, 24.7]], false); coneRoof(st, T(1.42, 24.7), [sx, sy, 29], { closed: true }); if (hi) { finial(st, sx, sy, 28.8, 0.9, 0.5); moulding(st, ngon(sx, sy, 1.3, 8), true, [[0, 21.5], [0.14, 21.6], [0, 21.95]]) }
  }

  // ======================================================================
  // West front
  // ======================================================================
  const XF = -30.35
  {
    const f = face(XF, 0, 180, 8.8), c = 4.4, holes: Contour[] = []
    const A = (w: number, k: number) => pointed(c, w, 9, 17.2, k, 6)
    if (hi) {
      // the great window and the five lights under it stand in one deep arch
      const o = A(8.5, 5.05), m = A(7.6, 4.5), D = -1.0; reveal(wm, f, o, 0, o, -0.3); plate(wm, f, o, [m], -0.3)
      const b = A(6.6, 3.9); reveal(wm, f, m, -0.3, b, D); const L = Array.from({ length: 5 }, (_, i) => pointed(c + (i - 2) * 1.22, 0.82, 11.9, 13.75, 0.62, 3))
      const head: Contour = [[c - 3.25, 15.8], [c + 3.25, 15.8], ...pointed(c, 6.5, 9, 17.2, 3.85, 7).slice(2)]
      plate(wm, f, b, [...L, head], D); for (const h of L) { reveal(wm, f, h, D, h, D - 0.3); fill(gl, f, h, D - 0.3) } reveal(wm, f, head, D, head, D - 0.3); fill(gl, f, head, D - 0.3)
      for (let i = 0; i <= 5; i++) { shaft(wm, f, c + (i - 2.5) * 1.22, D + 0.1, 11.8, 13.75, 0.11) }
      wheel(f, c, 18.3, 1.86, 1.04, 0.64, D - 0.3); for (const k of [-1, 1]) { rib(wm, f, ring(c + k * 2.58, 16.48, 0.62, 10), 0.13, D - 0.31, D - 0.1) }
      rib(wm, f, ring(c, 18.3, 2.62, 20), 0.12, D - 0.31, D - 0.12)
      bar(st, f, [c - 3.3, 15.2], [c + 3.3, 15.2], 0.3, D, D + 0.25)
      for (let i = 0; i < 17; i++) { const t = archLine(c, 4.02, 17.2, 4.76, 8)[i], q = f.at(t[0], t[1], -0.2); bud(wm, q[0], q[1], q[2], 0.2, 0.34) } // the leaves in the hollow
      holes.push(o)
      // seven prophets in niches
      for (let i = 0; i < 7; i++) {
        const s = c + (i - 3) * 1.17, h = pointed(s, 0.82, 24.75, 27.9, 0.55, 3); reveal(wm, f, h, 0, h, -0.55); fill(st, f, h, -0.55); holes.push(h)
        const q = f.at(s, 0, -0.12); figure(st, q[0], q[1], 25.25, 2.35, 180); st.loft([sq(q[0], q[1], 0.12).map(([a, b]): V3 => [a, b, 24.45]), sq(q[0], q[1], 0.36).map(([a, b]): V3 => [a, b, 25.0]), sq(q[0], q[1], 0.36).map(([a, b]): V3 => [a, b, 25.28])]); up(st, ...sq(q[0], q[1], 0.36).map(([a, b]): V3 => [a, b, 25.27]))
      }
      for (let i = 0; i < 8; i++) { shaft(wm, f, c + (i - 3.5) * 1.17, 0.06, 24.8, 27.6, 0.12, true) }
      holes.push(trefoil(st, f, c - 3.15, 22.7, 0.72, 0), trefoil(st, f, c + 3.15, 22.7, 0.72, 0))
      // rose in the gable
      const r0 = roundel(c, 30.85, 1.95, 24), r1 = roundel(c, 30.75, 1.38, 24, 6), rm = roundel(c, 30.8, 1.6, 24); reveal(wm, f, r0, 0, rm, -0.35); plate(wm, f, rm, [r1], -0.35); reveal(wm, f, r1, -0.35, r1, -0.6); plate(gl, f, r1, [], -0.6); rib(wm, f, ring(c, 30.75, 0.68, 12), 0.1, -0.61, -0.4); holes.push(r0)
      for (let i = 0; i < 6; i++) { const q = Math.PI / 2 + ((i + 0.5) / 6) * 2 * Math.PI; rib(wm, f, [[c + 0.7 * Math.cos(q), 30.75 + 0.7 * Math.sin(q)], [c + 1.04 * Math.cos(q), 30.75 + 1.04 * Math.sin(q)]], 0.09, -0.61, -0.4) }
    } else {
      pane(wm, f, A(8, 4.8), 0, 0.1); fill(gl, f, [[c - 3.25, 15.8], [c + 3.25, 15.8], ...pointed(c, 6.5, 9, 17.2, 3.85, 3).slice(2)], 0.16); fill(gl, f, rect(c - 2.9, c + 2.9, 11.9, 14.2), 0.16)
      pane(gl, f, roundel(c, 30.75, 1.35, 8), 0); for (let i = 0; i < 7; i++) fill(sl, f, rect(c + (i - 3) * 1.17 - 0.38, c + (i - 3) * 1.17 + 0.38, 24.8, 28.1), 0.05)
    }
    if (hi) { const a = gate(f, 0.05, c, 4.4, 1.35, 4.6, 3.3, [1.9, 2.95], 3, 0.3, 0.3, 0.55); holes.push(a); up(pa, [XF, -2.2, 1.35], [XF + 1.6, -2.2, 1.35], [XF + 1.6, 2.2, 1.35], [XF, 2.2, 1.35]); plate(pa, f, rect(c - 3.62, c + 3.62, 1.35, 9.4), [a], 0.05) }
    string(st, f, 24.1, 0.18, 0.35)
    plate(st, f, [[-0.25, 0], [9.05, 0], [9.05, 29], [8.8, 29], [8.8, 30.25], [c, 36.1], [0, 30.25], [0, 29], [-0.25, 29]], holes.filter((h) => h.length))
    copings(st, f, c, 4.4, 30.35, 36.25, 0.34, 0.3); gableBack(st, f, c, 4.4, 30.35, 36.25, 0.7); quad(st, f.at(8.8, 29.6, -0.7), f.at(0, 29.6, -0.7), f.at(0, 30.35, -0.7), f.at(8.8, 30.35, -0.7)); if (hi) crockets(st, f, c, 4.4, 30.35, 36.25, 6, 0.38, 0.1)
    box(st, sq(XF + 0.1, 0, 0.34), 35.5, 37.45); figure(wm, XF + 0.1, 0, 37.45, 2.2, 180, true, 1)
    // the chimney behind the gable
    box(st, [[-28.9, -2.6], [-27.9, -2.6], [-27.9, -0.9], [-28.9, -0.9]], 31, 35.4); if (hi) moulding(st, [[-28.9, -2.6], [-27.9, -2.6], [-27.9, -0.9], [-28.9, -0.9]], true, cornice(35.1, 0.15, 0.3))

    // the two stair turrets
    for (const k of [-1, 1]) {
      const cy = k * 6.85, cx = -27.9, h = 2.5, Q = sq(cx, cy, h), F = walls(Q, true) // south, east, north, west
      F.forEach((g, i) => {
        const front = i === 3, outer = i === (k > 0 ? 2 : 0), m = h
        if (!front && !outer) { plain(st, g, i === 1 ? 20 : 24, 29.3); if (hi && i === 1) for (const s of [0.52, 2 * h - 0.52]) strip(st, g, s - 0.5, s + 0.5, 24.6, 29.3, 0.12); return }
        const H: Contour[] = []
        // belfry pair
        for (const e of [-0.62, 0.62]) H.push(lancet(g, m + e, 0.72, 25.1, 27.35, 0.65, 0, 0.16, 0.5))
        if (hi) for (const e of [-1.2, 0, 1.2]) { shaft(wm, g, m + e, 0.05, 24.95, 27.35, 0.12) }
        if (hi) { H.push(sink(st, g, rect(m - 0.33, m + 0.33, 23.2, 24.0), 0, 0.3, [], sl)); H.push(...row(wm, g, m - 1.35, m + 1.35, 4, 21.65, 22.2, 0.32, 0, 0.5)); for (const e of [-0.675, 0, 0.675]) { shaft(wm, g, m + e, -0.05, 21.65, 22.25, 0.05) } }
        H.push(lancet(g, m, 0.62, 16.2, 18.4, 0.55, 0, 0.4, 0.45), lancet(g, m, 0.62, 8.4, 14.1, 0.55, 0, 0.24, 0.45))
        if (front) H.push(hi ? sink(st, g, rect(m - 0.33, m + 0.33, 4.9, 6.7), 0, 0.3, [], gl) : [])
        plate(st, g, rect(0, 2 * h, 0, 29.3), H.filter((x) => x.length))
        for (const z of [24.3, 22.7, 20.95, 15.3, 7.0, 3.9]) if (hi || z === 22.7 || z === 15.3) string(st, g, z, 0.16, 0.3)
        if (hi) strip(wm, g, m - 1.35, m + 1.35, 20.15, 20.55, 0.1)
        for (const e of [-1, 1]) {
          if (hi) strip(st, g, m + e * 1.98 - 0.52, m + e * 1.98 + 0.52, 15.6, 29.3, 0.17)
          const s = m + e * 1.9; buttress(cap, g, s, 1.15, hi ? [[1.25, 0], [1.25, 2.0], [1.08, 2.2], [1.08, 3.9], [0.95, 4.5], [0.95, 9.5], [0.72, 10.6], [0.72, 15.6]] : [[1.1, 0], [0.75, 10.6], [0.75, 15.6]])
          const q = [g.at(s - 0.62, 15.6, 0.8), g.at(s + 0.62, 15.6, 0.8), g.at(s + 0.62, 15.6, 0.1), g.at(s - 0.62, 15.6, 0.1)], t = g.at(s, 18.7, 0.2); for (let j = 0; j < (hi ? 4 : 2); j++) tri(st, q[j], q[(j + 1) % 4], t); if (hi) quad(st, q[3], q[2], q[1], q[0]); tri(st, q[3], q[0], t)
          if (hi) bud(st, t[0], t[1], t[2], 0.2, 0.6)
        }
      })
      moulding(st, Q, true, hi ? [[0, 28.9], [0.2, 29.0], [0.42, 29.35], [0.42, 29.6], [0, 29.75]] : [[0, 28.9], [0.4, 29.4], [0, 29.7]]); up(st, ...sq(cx, cy, 2.55).map(([x, y]): V3 => [x, y, 29.7]))
      needle(st, cx, cy, [[2.1, 29.6], [1.28, 35.8], [0.9, 38.5], [0.33, 43.0]], 11, 0.34, 0.01, 4)
      const T = (r: number, z: number) => ngon(cx, cy, r, 8).map(([a, b]): V3 => [a, b, z]); stack(st, cx, cy, hi ? [[0.33, 42.9], [0.52, 43.2], [0.52, 43.55], [0.26, 43.8], [0.2, 45.2]] : [[0.33, 42.9], [0.5, 43.4]], false); up(st, ...(hi ? T(0.2, 45.2) : T(0.5, 43.4)))
      if (hi) { bud(st, cx, cy, 44.15, 0.62, 0.85); bud(st, cx, cy, 44.95, 0.42, 1.3) } else bud(st, cx, cy, 44.5, 0.6, 2.2)
      for (const [x, y] of sq(cx, cy, 2.0)) pin(x, y, 29.5, 31.0, 35.4, 0.48, 2)
      if (hi) for (const i of [0, 1, 2, 3]) { const g = F[i], G: Contour = [[h - 1.05, 29.7], [h + 1.05, 29.7], [h, 32.0]]; plate(st, g, G, [], 0); gableBack(st, g, h, 1.05, 29.7, 32.0, 0.35); copings(st, g, h, 1.05, 29.75, 32.05, 0.14, 0.1); const q = g.at(h, 0, -0.1); finial(st, q[0], q[1], 31.9, 1.4, 0.6) }
    }

    // ---- porch with two gabled arches on its slanting sides
    const P: XY[] = [[XF, 4.15], [-33.25, 4.15], [-36.8, 0], [-33.25, -4.15], [XF, -4.15]], G = walls(P), z0 = 1.35, top = 10.35
    G.forEach((g, i) => {
      if (i === 0 || i === 3) { plain(st, g, 0, top); plain(pa, behind(g, 0.55), z0, 9.6); return }
      const m = g.w / 2, h = pointed(m, 3.7, z0, 5.3, 3.2, S(6, 2)), w0 = 0.55
      if (hi) { const h1 = pointed(m, 3.3, z0, 5.3, 2.85, 6); reveal(wm, g, h, 0, h, -0.16, false); plate(wm, g, h, [h1], -0.16); reveal(wm, g, h1, -0.16, h1, -w0, false); const b = behind(g, w0), a0 = w0 * 0.6; plate(pa, b, rect(a0, g.w - a0, z0, 9.6), [flip(g, h1)]) }
      else { reveal(wm, g, h, 0, h, -0.6, false) }
      plate(wm, g, rect(0, g.w, 0, top), [h], 0)
      // gable over the arch, standing out a little
      const hh = h.slice(2)
      if (hi) { const over: XY[] = []; [...hh].reverse().forEach((b, i, r) => { const a = r[i - 1]; if (a && (a[1] < 7.2) !== (b[1] < 7.2)) over.push([a[0] + ((b[0] - a[0]) * (7.2 - a[1])) / (b[1] - a[1]), 7.2]); if (b[1] >= 7.2) over.push(b) }); for (let i = 1; i < over.length; i++) { const a = over[i], b = over[i - 1]; quad(wm, g.at(b[0], b[1], 0.38), g.at(b[0], b[1], 0), g.at(a[0], a[1], 0), g.at(a[0], a[1], 0.38)) }
        const arch: Contour = [[m - 2.3, 7.2], ...over, [m + 2.3, 7.2], [m, 12.0]]; plate(wm, g, arch, [trefoil(wm, g, m, 9.55, 0.6, 0.38)], 0.38); const e = Math.max(...arch.slice(1, -2).map((q) => Math.abs(q[0] - m))); for (const k of [-1, 1]) { const a = k < 0 ? m - 2.3 : m + e, b = k < 0 ? m - e : m + 2.3; quad(wm, g.at(a, 7.2, 0), g.at(b, 7.2, 0), g.at(b, 7.2, 0.38), g.at(a, 7.2, 0.38)) } } else { /* the coping alone */ }
      copings(st, g, m, 2.3, 7.2, 12.1, 0.24, S(0.5, 0.32)); gableBack(wm, g, m, 0.783, 10.4, 12.05, 0.3); if (hi) { crockets(st, g, m, 2.3, 7.2, 12.1, 6, 0.28, 0.3); const q = g.at(m, 0, 0.2); finial(st, q[0], q[1], 11.9, 1.5, 0.8) } else { fill(wm, g, [[m - 1.36, 9.1], [m + 1.36, 9.1], [m, 12.0]], 0.2) }
      if (hi) rail(st, g, 0.5, g.w - 0.5, 10.5, 11.75, 0.1, 6, 'x'); else { strip(st, g, 0.3, g.w - 0.3, 10.5, 11.6, 0.1); strip(st, behind(g, 0.1), 0.3, g.w - 0.3, 10.5, 11.6, 0); up(st, g.at(0.3, 11.6, 0.1), g.at(g.w - 0.3, 11.6, 0.1), g.at(g.w - 0.3, 11.6, -0.1), g.at(0.3, 11.6, -0.1)) }
    })
    if (hi) for (const i of [0, 3]) rail(st, G[i], 0.1, 2.6, 10.5, 11.75, 0.1, 3, 'x')
    moulding(st, P, false, hi ? [[0, 9.75], [0.14, 9.85], [0.18, 10.2], [0.34, 10.35], [0.34, 10.5], [0, 10.55]] : [[0, 9.9], [0.3, 10.3], [0, 10.5]]); up(sl, ...P.map(([x, y]): V3 => [x, y, 10.5]))
    const inner: XY[] = [[XF, 3.6], [-33.0, 3.6], [-36.0, 0], [-33.0, -3.6], [XF, -3.6]]; if (hi) { const c0: V3 = [-32.6, 0, 9.55]; for (let i = 0; i < 4; i++) { const a = inner[i], b = inner[i + 1]; tri(pa, [b[0], b[1], 8.9], [a[0], a[1], 8.9], c0) } tri(pa, [XF, 3.6, 8.9], [XF, -3.6, 8.9], c0) }
    up(pa, ...P.map(([x, y]): V3 => [x, y, z0]))
    if (!hi) gate(face(XF, 0, 180, 7.2), 0, 3.6, 3.2, z0, 4.6, 2.4, [1.9, 2.95])
    if (!hi) { // a plain ceiling, and the inside of the two arched walls
      const c: V3[] = P.map(([x, y]) => [x, y, 8.9]); for (let i = 1; i < 4; i++) { const t = [c[0], c[i], c[i + 1]], up0 = (t[1][0] - t[0][0]) * (t[2][1] - t[0][1]) - (t[1][1] - t[0][1]) * (t[2][0] - t[0][0]) > 0; if (up0) tri(pa, t[0], t[2], t[1]); else tri(pa, t[0], t[1], t[2]) }
      for (const g of [G[1], G[2]]) plate(pa, behind(g, 0.6), rect(0.36, g.w - 0.36, z0, 8.95), [flip(g, pointed(g.w / 2, 3.7, z0, 5.3, 3.2, 2))])
    }
    if (!hi) box(wm, [[-36.2, -0.66], [-35.5, -0.5], [-35.5, 0.5], [-36.2, 0.66]], z0, 7.3)
    // its piers
    for (const k of [-1, 1]) { const g = G[k > 0 ? 0 : 3], s = k > 0 ? 2.45 : 0.45; buttress(cap, g, s, 0.9, [[1.05, 0], [1.05, 2.6], [0.9, 3.2], [0.9, 6.6], [0.15, 8.2], [0, 10.2]]); pin(-33.05, k * 3.95, 10.3, 11.6, 13.9, 0.36, 2) }
    if (hi) for (const k of [-1, 1]) { const g = face(-33.25, k * 4.0, 180, 0.9); buttress(cap, g, 0.45, 0.7, [[0.95, 0], [0.95, 2.6], [0.8, 3.2], [0.8, 6.4], [0.1, 7.6]]) }
    st.loft([[0.5, 0], [0.5, 3.1], [0.4, 3.6], [0.4, 7.0], [0.22, 8.0], [0.22, 9.8]].map(([a, z]) => sq(-37.2 + (a < 0.3 ? 0.3 : 0), 0, a).map(([x, y]): V3 => [x, y, z]))); pin(-36.75, 0, 9.8, 11.3, 13.1, 0.36, 2)
    // seven steps round it, and the war memorial of 1937 on their point
    for (let i = 0; i < S(8, 3); i++) { const j = hi ? i : i * 3, q = -38.0 - 0.46 * j, e = 5.0, x1 = q + (e * 3.55) / 4.15, z = z0 - 0.165 * j; const w = i ? (hi ? 0.46 : 1.38) : 0
      for (const y of [-e, e]) {
        const a: V3[] = [[x1, y, 0], [q, 0, 0], [q, 0, z], [x1, y, z]], b: V3[] = [[x1, y, 0], [x1, y, z], [i ? x1 + w : -32.4, y, z], [i ? x1 + w : -32.4, y, 0]]; if (y > 0) { quad(pa, a[0], a[1], a[2], a[3]); quad(pa, b[0], b[1], b[2], b[3]) } else { quad(pa, a[3], a[2], a[1], a[0]); quad(pa, b[3], b[2], b[1], b[0]) }
        if (i) up(pa, [x1, y, z], [q, 0, z], [q + w, 0, z], [x1 + w, y, z])
      }
      if (!i) up(pa, [-32.4, -e, z], [-32.4, e, z], [x1, e, z], [q, 0, z], [x1, -e, z]) }
    box(pa, sq(-39.6, 0, 0.62), 0, 1.45); box(pa, sq(-39.6, 0, 0.42), 1.4, 2.0); figure(pa, -39.6, 0, 2.0, 2.0, 180); if (hi) box(pa, [[-40.15, -0.3], [-39.7, -0.3], [-39.7, 0.3], [-40.15, 0.3]], 1.9, 2.75)
  }

  // ======================================================================
  // Nave: main roof, aisles with four gabled bays a side
  // ======================================================================
  {
    const RZ = 34.6, k = 1.13, zv = 22.95, yv = (RZ - zv) / k
    for (const n of [-1, 1]) {
      // between the turrets the roof ends at their flanks, over the aisles at the valleys of the gables
      const x0 = -22.6, y1 = 9.25, z1 = RZ - k * y1; up(sl, [XF + 0.5, 0, RZ], [x0, 0, RZ], [x0, n * y1, z1], [XF + 0.5, n * y1, z1]); up(sl, [x0, 0, RZ], [9.4, 0, RZ], [9.4, n * yv, zv], [x0, n * yv, zv]); up(sl, [9.4, 0, RZ], [13.2, 0, RZ], [13.2, n * y1, z1], [9.4, n * y1, z1])
      const t: V3[] = [[x0, n * y1, 22.8], [x0, n * y1, z1], [x0, n * (yv + 0.05), 22.8]]; if (n > 0) tri(wm, t[0], t[1], t[2]); else tri(wm, t[0], t[2], t[1])
      const e = t.map(([, y, z]): V3 => [9.4, y, z]); if (n > 0) tri(wm, e[0], e[2], e[1]); else tri(wm, e[0], e[1], e[2])
      if (n > 0) quad(wm, [9.12, 10.2, 22.97], [9.12, 12.68, 22.97], [9.12, 12.68, 23.3], [9.12, 10.2, 23.3])
      up(cu, [-25.45, n * 4.4, RZ - k * 4.4 + 0.07], [-24.9, n * 4.4, RZ - k * 4.4 + 0.07], [-24.9, n * y1, z1 + 0.07], [-25.45, n * y1, z1 + 0.07])
    }
    if (hi) for (const n of [-1, 1]) for (let x = -25; x < 12; x += 9) { /* roof hatches */ const y = n * 3.2, z = RZ - k * 3.2; up(cu, [x, y - 0.35 * n, z + 0.5], [x + 0.9, y - 0.35 * n, z + 0.5], [x + 0.9, y + 0.55 * n, z - 0.52], [x, y + 0.55 * n, z - 0.52]) }
    if (hi) moulding(cu, [[-24, 0.0], [12.6, 0.0]], false, [[0.14, RZ - 0.12], [0.02, RZ + 0.1], [-0.02, RZ + 0.1], [-0.14, RZ - 0.12]])
    for (const north of [false, true]) {
      const X0 = -22.6, X1 = 9.4, f = north ? walls([[X1, YW], [X0, YW]])[0] : walls([[X0, -YW], [X1, -YW]])[0], X = (x: number) => (north ? X1 - x : x - X0), sg = north ? 1 : -1
      for (const gx of BAYS) {
        const c = X(gx), first = gx === BAYS[0], ends = [X(first ? X0 : gx - 3.975), X(gx === BAYS[3] ? X1 : gx + 3.975)], holes: Contour[] = []
        for (const e of [-1.9, 1.9]) {
          holes.push(great(f, c + e, 8.15))
          if (!first) { if (hi) { const a = pointed(c + e, 2.3, 4.15, 5.0, 1.45, 2); reveal(wm, f, a, 0, a, -0.25); const o = roundel(c + e, 5.15, 0.8, 10); plate(wm, f, a, [o], -0.25); reveal(wm, f, o, -0.25, o, -0.45); fill(gl, f, o, -0.45); holes.push(a) } }
        }
        plate(wm, f, rect(Math.min(...ends), Math.max(...ends), 0, 21.1), holes.filter((h) => h.length))
        for (const e of [-1.9, 1.9]) if (hi) quad(st, f.at(c + e - 1.6, 6.95, 0.16), f.at(c + e + 1.6, 6.95, 0.16), f.at(c + e + 1.65, 7.65, 0), f.at(c + e - 1.65, 7.65, 0))
        // the gable behind its balustrade
        const d = -0.45, H: Contour[] = []
        if (hi) { H.push(...row(wm, f, c - 2.3, c + 2.3, 5, 22.55, 24.2, 0.5, d, 0.25, 0.78)); H.push(rose(f, c, 26.6, 1.28, 0.9, 6, d)) } else pane(gl, f, roundel(c, 26.6, 0.95, 5), d)
        plate(wm, f, [[c - 3.97, 21], [c + 3.97, 21], [c + 3.97, 23.0], [c, 29.9], [c - 3.97, 23.0]], H.filter((h) => h.length), d)
        const g: Facet = { ...f, at: (s, z, e) => f.at(s, z, e + d) }
        copings(st, g, c, 3.97, 23.1, 30.0, 0.26, 0.14); if (hi) gableBack(st, g, c, 3.97, 23.1, 30.0, 0.65)
        if (hi) crockets(st, g, c, 3.97, 23.1, 30.0, 5, 0.28, 0.02, 1.9); else { const q = f.at(c, 0, d - 0.1); bud(st, q[0], q[1], 30.9, 0.4, 2) }
        const zr = S(29.3, 29.9), dr = -(YW - (RZ - zr) / k), de = -(YW - yv); ridgeRoof(sl, f, c, 3.975, zv, zr, dr, d - S(0.3, 0), de)
        for (const e of [-1, 1]) up(cu, f.at(c, zr - 0.02, dr + 0.45), f.at(c + e * 3.95, zv, de + 0.4), f.at(c + e * 3.975, zv, de), f.at(c + e * 0.45, zr - 0.02, dr)) // green flashings in the valleys
        // the small buttress between a bay's two windows
        if (!first) buttress(cap, f, c, 1.0, hi ? [[1.05, 0], [1.05, 3.7], [0.9, 4.2], [0.9, 13.4], [0.5, 14.3], [0.5, 17.7]] : [[1.0, 0], [0.5, 17.7]]); else buttress(cap, f, c, 0.95, [[0.6, 8], [0.5, 17.7]])
        const q = [f.at(c - 0.55, 17.7, 0.6), f.at(c + 0.55, 17.7, 0.6), f.at(c + 0.55, 17.7, 0), f.at(c - 0.55, 17.7, 0)], t = f.at(c, 20.0, 0.12); tri(st, q[0], q[1], t); tri(st, q[1], q[2], t); tri(st, q[3], q[0], t); if (hi) bud(st, t[0], t[1], t[2], 0.15, 0.5)
      }
      for (const [z, o, h, d] of [[6.55, 0.16, 0.35, 0], [3.5, 0.2, 0.5, 0], [20.75, 0.26, 0.4, 0]] as const) if (hi || z > 6) string(st, f, z, o, h, d)
      quad(st, f.at(0, 21.1, 0), f.at(f.w, 21.1, 0), f.at(f.w, 21.1, -0.5), f.at(0, 21.1, -0.5))
      if (hi) { plain(wm, f, 0, 1.5, 0.12); quad(wm, f.at(0, 1.5, 0.12), f.at(f.w, 1.5, 0.12), f.at(f.w, 1.65, 0), f.at(0, 1.65, 0)) }
      if (hi) for (const gx of BAYS) rail(wm, f, X(gx) - 3.45, X(gx) + 3.45, 21.1, 22.35, 0.05, 5, 'i'); else { plain(wm, f, 21, 22.3, 0.05); quad(wm, f.at(0, 22.3, 0.05), f.at(f.w, 22.3, 0.05), f.at(f.w, 22.3, -0.4), f.at(0, 22.3, -0.4)) }
      // great buttresses between the bays, each with its pinnacle
      for (const bx of [X0 + 0.95, -14.52, -6.58, 1.38, X1 - 0.95]) {
        const s = X(bx); if (north && bx > 8) continue
        buttress(cap, f, s, 1.7, hi ? [[1.95, 0], [1.95, 3.7], [1.72, 4.3], [1.72, 11.5], [1.3, 12.7], [1.3, 18.2], [0.35, 19.9], [0.35, 20.8], [0, 21.3]] : [[1.85, 0], [1.3, 18.2], [0.3, 20.5]])
        const q = [f.at(s - 0.9, 18.2, 1.42), f.at(s + 0.9, 18.2, 1.42), f.at(s + 0.9, 18.2, 0), f.at(s - 0.9, 18.2, 0)], t = f.at(s, 21.3, 0.45); tri(st, q[0], q[1], t); tri(st, q[1], q[2], t); tri(st, q[3], q[0], t); if (hi) { quad(st, q[3], q[2], q[1], q[0]); bud(st, t[0], t[1], t[2], 0.2, 0.6) }
        const e = f.at(s, 0, -0.1); pin(e[0], e[1], 21, 23.2, 26.6, 0.42, 2)
      }
      // west end of the aisle: one great window, a round one and a small door
      const w = face(X0, sg * (9.25 + YW) / 2, 180, YW - 9.25), m = north ? 2.36 : w.w - 2.36, hs: Contour[] = [great(w, m, 8.15, 0, 17.0, 3.0)]
      if (hi) { const a = pointed(m, 2.3, 4.15, 5.0, 1.45, 2); reveal(wm, w, a, 0, a, -0.25); const o = roundel(m, 5.15, 0.8, 10); plate(wm, w, a, [o], -0.25); reveal(wm, w, o, -0.25, o, -0.45); fill(gl, w, o, -0.45); hs.push(a, sink(wm, w, rect(m - 0.5, m + 0.5, 0.9, 3.0), 0, 0.25, [], sl)) }
      plate(wm, w, rect(0, w.w, 0, 22.9), hs.filter((h) => h.length)); string(st, w, 20.75, 0.22, 0.4); if (hi) { string(st, w, 6.55, 0.16, 0.35); string(st, w, 3.5, 0.2, 0.45); rail(wm, w, 0.1, w.w - 0.1, 21.1, 22.35, 0.2, 6, 'i') }
      buttress(cap, w, north ? 0.47 : w.w - 0.47, 0.78, hi ? [[1.9, 0], [1.9, 3.7], [1.7, 4.3], [1.7, 11.5], [1.2, 12.7], [1.2, 18.2], [0, 20]] : [[1.9, 0], [1.2, 18.2], [0, 20]])
      plain(wm, north ? walls([[X0, 9.3], [-25.6, 9.3]])[0] : walls([[-25.6, -9.3], [X0, -9.3]])[0], 0, 24.25)
      // the narrow piece at the east end
      const u = north ? walls([[13.26, 9.2], [X1, 9.2]])[0] : walls([[X1, -9.2], [13.26, -9.2]])[0]; plain(wm, u, 0, 24.2); string(st, u, 23.6, 0.25, 0.4)
      const e = face(X1, sg * (9.2 + YW) / 2, 0, YW - 9.2); plain(wm, e, 0, 22.95); string(st, e, 20.75, 0.22, 0.4)
      pin(12.8, sg * 8.6, 23, 24.6, 27.6, 0.42, 2)
      { const a = north ? 9.2 : -13.15, b = a + 3.95; for (const [u, v] of [[8.6, 9.46], [-22.59, -22.35]]) { const e = u > 0 ? 0.05 : 0, p = north ? a : a + e, q = north ? b - e : b; box(wm, [[u, p], [v, p], [v, q], [u, q]], 21, 23) } }
    }
    // the east gable over the choir, with its slender turret
    const e = face(13.25, 0, 0, 18.4); plate(st, e, [[0, 8], [18.4, 8], [18.4, 24.6], [9.2, 35.4], [0, 24.6]]); copings(st, e, 9.2, 9.2, 24.8, 35.55, 0.3, 0.16); gableBack(st, e, 9.2, 9.2, 24.8, 35.55, 0.5); for (const k of [0, 18.4]) { const q = [e.at(k, 23.9, -0.5), e.at(k, 24.8, -0.5), e.at(9.2, 35.5, -0.5), e.at(9.2, 34.5, -0.5)]; if (k) quad(st, q[0], q[3], q[2], q[1]); else quad(st, q[0], q[1], q[2], q[3]); const b = [e.at(k, 24.16, 0), e.at(k, 24.16, -0.5), e.at(k, 24.8, -0.5), e.at(k, 24.8, 0)]; if (k) quad(st, b[0], b[1], b[2], b[3]); else quad(st, b[3], b[2], b[1], b[0]) }
    const T = (r: number, z: number) => ngon(13.0, 0, r, 8).map(([a, b]): V3 => [a, b, z]); stack(st, 13.0, 0, [[0.62, 34.2], [0.62, 36.0], [0.8, 36.2], [0.8, 36.5], [0.5, 36.6], [0.5, 37.4]], false); needle(st, 13.0, 0, [[0.5, 37.4], [0.13, 40.7]], 5, 0.2, 1.2, 4)
  }

  // ======================================================================
  // Side portals in the western bay
  // ======================================================================
  for (const north of [false, true]) {
    const sg = north ? 1 : -1, f = north ? walls([[-13.9, 17.25], [-23.1, 17.25]])[0] : walls([[-23.1, -17.25], [-13.9, -17.25]])[0], m = f.w / 2, z0 = north ? 1.35 : 1.5, H: Contour[] = []
    for (const e of [-1.82, 1.82]) { const c = m + e; H.push(gate(f, 0, c, 3.2, z0, 4.95, 2.1, [1.45, 2.85], 2, 0.38, 0.28, 0.48)); if (hi) H.push(trefoil(wm, f, c, 7.95, 0.42, 0)) }
    plate(wm, f, [[0, 0], [f.w, 0], [f.w, 6.6], [m + 3.64, 6.6], [m + 1.82, 9.7], [m, 6.6], [m - 1.82, 9.7], [m - 3.64, 6.6], [0, 6.6]], H.filter((h) => h.length))
    for (const e of [-1.82, 1.82]) { const c = m + e; copings(st, f, c, 1.82, 6.65, 9.75, 0.2, 0.14); gableBack(st, f, c, 1.55, 7.1, 9.75, 0.3); ridgeRoof(sl, f, c, 1.82, 6.55, 9.55, -4.1, -0.02); if (hi) crockets(st, f, c, 1.82, 6.65, 9.75, 3, 0.24, -0.04, 1.3) }
    for (const x of [0, 1]) { const s = x ? f.w : 0, g = face(x === (north ? 0 : 1) ? -13.9 : -23.1, sg * 15.2, x === (north ? 0 : 1) ? 0 : 180, 4.1); plain(wm, g, 0, 6.6); const a = m + (x ? 1 : -1) * 3.5; up(sl, f.at(s, 6.6, 0), f.at(a, 6.6, 0), f.at(a, 6.6, -4.1), f.at(s, 6.6, -4.1)); if (hi) string(st, g, 6.2, 0.15, 0.3)
      if (hi) buttress(cap, g, x ? 0.55 : g.w - 0.55, 1.0, hi ? [[1.0, 0], [1.0, 3.0], [0.8, 3.6], [0.8, 5.3], [0, 6.5]] : [[0.9, 0], [0, 6.5]])
      const b = m + (x ? 1 : -1) * 4.1; buttress(cap, f, b, 0.9, hi ? [[1.0, 0], [1.0, 3.0], [0.8, 3.6], [0.8, 6.6], [0.55, 6.9], [0.55, 7.6]] : [[0.9, 0], [0.8, 6.6], [0.5, 7.5]]); const q = f.at(b, 0, 0.1); st.loft((hi ? [[0.43, 6.5], [0.43, 7.9], [0.3, 8.6], [0.3, 9.2], [0.4, 9.35], [0.4, 9.5]] : [[0.43, 6.5], [0.35, 9.5]]).map(([r, z]) => sq(q[0], q[1], r).map(([x0, y0]): V3 => [x0, y0, z]))); up(st, ...sq(q[0], q[1], 0.4).map(([x0, y0]): V3 => [x0, y0, 9.5]))
      if (hi) figure(pa, q[0], q[1], 9.5, 1.0, sg * 90, true) }
    if (hi) { const q = f.at(m, 0, 0.3); st.loft([0.1, 0.34, 0.34].map((r, i) => sq(q[0], q[1], r).map(([x0, y0]): V3 => [x0, y0, [6.3, 7.1, 7.5][i]]))); { const b = sq(q[0], q[1], 0.1).map(([x0, y0]): V3 => [x0, y0, 6.3]); quad(st, b[3], b[2], b[1], b[0]) } up(st, ...sq(q[0], q[1], 0.34).map(([x0, y0]): V3 => [x0, y0, 7.5])); figure(pa, q[0], q[1], 7.5, 1.85, sg * 90, true) }
    const n = 6, g0 = north ? 0.45 : 0.55; for (let i = 0; i < S(n, 1); i++) { const j = hi ? i : 2, o = 0.25 + j * 0.34, z = z0 - ((z0 - g0) * j) / n, hw = 3.5 + j * 0.12, q = [f.at(m - hw, 0, -1.3), f.at(m - hw, 0, o), f.at(m + hw, 0, o), f.at(m + hw, 0, -1.3)].map((v): XY => [v[0], v[1]]); box(pa, q, 0, z) }
  }

  // ======================================================================
  // Choir, gallery with flying buttresses, ring of chapels
  // ======================================================================
  {
    const P: XY[] = [[13.2, -5.5], [22.9, -5.5], [26.15, -2.55], [26.15, 2.55], [22.9, 5.5], [13.2, 5.5]], F = walls(P), zg = 10.2
    F.forEach((f, i) => {
      const cs = i === 0 || i === 4 ? [f.w * 0.27, f.w * 0.74].slice(0, i === 4 ? 1 : 2) : [f.w / 2]
      plate(wm, f, whole(f, zg - 1, 21.15), cs.map((c) => great(f, c, 12.6)).filter((h) => h.length)); string(st, f, 20.5, 0.28, 0.4)
      if (hi) { rail(pa, f, 0.35, f.w - 0.35, 21.0, 22.15, 0.14, i === 0 || i === 4 ? 7 : 3, 'x') } else { plain(pa, f, 20.9, 22.1, 0.1); quad(pa, f.at(f.l(0), 22.1, 0.1), f.at(f.r(0), 22.1, 0.1), f.at(f.r(0), 21.4, -0.5), f.at(f.l(0), 21.4, -0.5)) }
    })
    const e = off(P, 0.1, 21.1, false), top: V3 = [22.2, 0, 31.0], g: V3 = [13.2, 0, 31.0]; for (let i = 0; i < 5; i++) { if (i === 0) up(sl, e[0], e[1], top, g); else if (i === 4) up(sl, e[4], e[5], g, top); else up(sl, e[i], e[i + 1], top) }
    for (let i = 1; i < 5; i++) { const a = e[i], d = [a[0] - top[0], a[1] - top[1]], l = Math.hypot(d[0], d[1]), n = [-d[1] / l * 0.16, d[0] / l * 0.16], lift = 0.1; up(cu, [a[0] + n[0], a[1] + n[1], a[2] - 0.14], [a[0], a[1], a[2] + lift + 0.08], [top[0], top[1], top[2] + 0.1], [top[0] + n[0] * 0.5, top[1] + n[1] * 0.5, top[2] - 0.1]); up(cu, [a[0] - n[0], a[1] - n[1], a[2] - 0.14], [a[0], a[1], a[2] + lift + 0.08], [top[0], top[1], top[2] + 0.1], [top[0] - n[0] * 0.5, top[1] - n[1] * 0.5, top[2] - 0.1]) }
    { const x = 22.2; cu.loft([sq(x, 0, 0.13).map(([a, b]): V3 => [a, b, 30.8]), sq(x, 0, 0.05).map(([a, b]): V3 => [a, b, 34.6])]); if (hi) { bud(cu, x, 0, 32.2, 0.24, 0.5); const c = face(x, 0, 0, 2); ribbon(cu, c, [[0.45, 33.7], [1.55, 33.7]], 0.1, -0.05, 0.05, true) } }
    // wall buttresses and pinnacles at the corners, flyers over to the piers
    const K: [XY, XY, boolean][] = [[P[1], [24.9, -9.3], true], [P[2], [29.3, -4.1], true], [P[3], [29.3, 4.1], true], [P[4], [24.9, 9.3], true], [[17.9, -5.5], [17.9, -9.3], true]]
    for (const [a, b] of K) {
      const d = [b[0] - a[0], b[1] - a[1]], l = Math.hypot(d[0], d[1]), t = Math.atan2(d[1], d[0]), u: XY = [d[0] / l, d[1] / l]
      const f = walls([a, b])[0], w = 0.36, seg = S(5, 2), low: XY[] = Array.from({ length: seg + 1 }, (_, i) => { const q = (i / seg) * (Math.PI / 2); return [0.2 + (l - 0.6) * Math.sin(q), 12.4 + 4.6 * Math.cos(q)] })
      slab(st, f, [...low, [l, 12.4], [l, 14.2], [0.2, 19.2]], -w, w)
      pin(a[0] + u[0] * 0.15, a[1] + u[1] * 0.15, 9.5, 22.9, 26.2, 0.45, 2, t)
      const q = (r: number, z: number) => sq(0, 0, r).map(([x, y]): V3 => [b[0] + x * u[0] - y * u[1], b[1] + x * u[1] + y * u[0], z]); st.loft(hi ? [q(0.62, 0), q(0.62, 11.8), q(0.5, 12.3), q(0.5, 13.5), q(0.62, 13.6), q(0.34, 14.3), q(0.34, 15.3), q(0.46, 15.4), q(0.46, 15.6)] : [q(0.6, 7), q(0.6, 13.6), q(0.4, 15.6)]); up(st, ...q(0.46, 15.6))
      if (hi) walls(q(0.52, 0).map((v): XY => [v[0], v[1]]), true).forEach((g) => { const m = g.w / 2; tri(st, g.at(m - 0.45, 13.6, 0.1), g.at(m + 0.45, 13.6, 0.1), g.at(m, 14.9, 0.02)); tri(st, g.at(m + 0.45, 13.6, 0.1), g.at(m, 14.0, -0.3), g.at(m, 14.9, 0.02)); tri(st, g.at(m, 14.0, -0.3), g.at(m - 0.45, 13.6, 0.1), g.at(m, 14.9, 0.02)) })
      // a seated beast in green copper
      const B = (fw: number, z: number, r: number, s = r) => [[-r, -s], [r, -s], [r, s], [-r, s]].map(([x, y]): V3 => { const X = fw + x; return [b[0] + X * u[0] - y * u[1], b[1] + X * u[1] + y * u[0], z] })
      if (hi) { cu.loft([B(-0.05, 15.6, 0.34, 0.24), B(-0.1, 15.95, 0.3, 0.22), B(0.05, 16.5, 0.2, 0.17), B(0.14, 16.8, 0.12, 0.11), B(0.2, 16.95, 0.2, 0.12), B(0.2, 17.15, 0.17, 0.1)]); up(cu, ...B(0.2, 17.15, 0.17, 0.1)); cu.loft([B(0.28, 15.6, 0.07, 0.18), B(0.18, 16.35, 0.07, 0.15)]); for (const s of [-0.09, 0.09]) { const h0 = B(0.1, 17.1, 0.05); bud(cu, h0[0][0] + s * -u[1], h0[0][1] + s * u[0], 17.22, 0.05, 0.3) } } else cu.loft([B(0, 15.6, 0.3, 0.22), B(0.1, 17.1, 0.14, 0.12)])
    }
    // gallery: its roof is a flat walk behind a pierced balustrade
    const Q: XY[] = [[13.2, -9.4], [24.9, -9.4], [29.35, -4.15], [29.35, 4.15], [24.9, 9.4], [19, 9.4]], W = walls(Q); up(sl, ...[...Q, [13.2, 9.4]].map(([x, y]): V3 => [x, y, zg]))
    W.forEach((f, i) => { plain(st, f, 8.8, zg); if (hi) rail(pa, f, 0.5, f.w - 0.5, zg, 11.15, 0, Math.round(f.w / 1.8), 'x'); else { plain(pa, f, zg, 11.05); quad(pa, f.at(0, 11.05, 0), f.at(f.w, 11.05, 0), f.at(f.w, zg, -0.6), f.at(0, zg, -0.6)) } })
    const O: XY[] = [[13.2, -13.35], [26.6, -13.35], [33.6, -5.6], [33.6, 5.6], [26.6, 13.35], [20.5, 13.35]], qi = Q.map(([x, y]): V3 => [x, y, 9.9]), qo = O.map(([x, y]): V3 => [x, y, 7.6]); for (let i = 0; i < 5; i++) up(sl, qo[i], qo[i + 1], qi[i + 1], qi[i])
    quad(wm, [13.2, -9.2, 0], [13.2, -13.35, 0], [13.2, -13.35, 7.65], [13.2, -9.2, 10.06]) // the ring's west end, behind the baptistery
    walls(O).forEach((f, i) => { const hs = i === 0 ? [lancet(f, f.w - 1.35, 0.72, 3.5, 4.9, 0.55)] : []; plate(wm, f, whole(f, 0, 7.6), hs.filter((h) => h.length)); string(st, f, 7.05, 0.2, 0.35) })

    // chapels: three round ones, with slate cones
    const C: [number, number, number][] = [[30.4, -9.1, 8], [34.2, 0, 8], [30.4, 9.0, 8]], R = 5.3
    C.forEach(([cx, cy], ci) => {
      const axis = ci === 0 ? -90 : ci === 1 ? 0 : 90, on = (a: number) => { const d = Math.abs(((a - axis + 540) % 360) - 180); return d < (ci === 1 ? 120 : 140) }, lit = (a: number) => { const d = Math.abs(((a - axis + 540) % 360) - 180); return d < 100 }
      const pts: XY[] = Array.from({ length: 8 }, (_, i) => [22.5 + i * 45 - 14.5, 22.5 + i * 45 + 14.5]).flat().map((a) => [cx + R * Math.cos((a * Math.PI) / 180), cy + R * Math.sin((a * Math.PI) / 180)])
      walls(pts, true).forEach((f, i) => {
        const a = 22.5 + (i >> 1) * 45 + (i % 2 ? 22.5 : 0)
        if (!on(a)) return
        if (i % 2) { plain(wm, f, 0, 7); if (hi) buttress({ wall: wm, cap: st }, f, f.w / 2, 1.0, hi ? [[0.95, 0], [0.95, 3.0], [0.66, 3.9], [0.66, 5.3], [0, 6.6]] : [[0.95, 0], [0.66, 4], [0, 6.5]]); return }
        plate(wm, f, rect(0, f.w, 0, 7), (lit(a) ? arcade(f, f.w / 2, 3, 0.85, 0.56, 3.6, 5.0, 0.42) : []).filter((h) => h.length))
        if (hi) { string(st, f, 2.95, 0.13, 0.35); plain(wm, f, 0, 1.35, 0.1); quad(wm, f.at(0, 1.35, 0.1), f.at(f.w, 1.35, 0.1), f.at(f.w, 1.5, 0), f.at(0, 1.5, 0)) }
      })
      const n = S(14, 9), o = (r: number, z: number) => arc(cx, cy, r, 0, 360 - 360 / n, n - 1).map(([x, y]): V3 => [x, y, z])
      const ee = arc(cx, cy, 5.28, 0, 360 - 360 / n, n - 1); if (hi) moulding(wm, ee, true, [[0, 6.55], [0.22, 6.75], [0.22, 7.02]], true); moulding(cu, ee, true, hi ? [[0.1, 7.0], [0.5, 7.0], [0.5, 7.2]] : [[0, 6.9], [0.5, 7.2]], true, (i) => hi || ci !== 1 || i < 3 || i > 6)
      coneRoof(sl, o(5.28 + 0.5 / Math.cos(Math.PI / n), 7.2), [cx, cy, 10.9], { round: true, closed: true }); if (hi) ball(cu, cx, cy, 10.75, 11.75, 0.3, 8); else bud(cu, cx, cy, 11.4, 0.3, 1.4)
    })
    // the small entrance porches between them
    for (const k of [-1, 1]) {
      const cx = 36.9, cy = k * 6.15, T = ngon(cx, cy, 2.15, 8)
      walls(T, true).forEach((f, i) => { const a = i * 45; const door = a === k * 45 || a === (k * 45 + 360) % 360
        const y = door ? pointed(f.w / 2, 1.15, 1.15, 3.1, 0.7, 3) : []; plate(wm, f, rect(0, f.w, 0, 4.5), [hi && door ? sink(wm, f, y, 0, 0.35, [], sl) : hi ? lancet(f, f.w / 2, 0.5, 3.0, 3.6, 0.35, 0, 0.14, 0.3) : []].filter((h) => h.length)); if (!hi && door) fill(sl, f, y, 0.06) })
      if (hi) moulding(wm, T, true, cornice(4.2, 0.2, 0.3)); const e = off(T, 0.35, 4.55); coneRoof(cu, e, [cx, cy, 5.75], { closed: true, floor: true })
    }
    // the low block between tower and choir
    box(st, [[9.5, 5.4], [21, 5.4], [21, 13.3], [9.5, 13.3]], 0, 17.6); roofSlab(sl, [[9.38, 5.4, 18.6], [21.2, 5.4, 18.6], [21.2, 13.45, 17.8], [9.38, 13.45, 17.8]], 0.3)
  }

  // ======================================================================
  // Baptistery: an octagon over a low ring with three gabled arms
  // ======================================================================
  {
    const cx = 16.43, cy = -18.15, r = 5.74, T = ngon(cx, cy, r, 8)
    walls(T, true).forEach((f, i) => {
      const m = f.w / 2, back = i === 2, z0 = 6
      const H = back ? [] : [rose(f, m, 11.7, 1.5, 1.18, 6)]
      plate(wm, f, rect(0, f.w, z0, 14.2), H.filter((h) => h.length)); string(st, f, 9.55, 0.18, 0.4)
      if (hi) { strip(st, f, m - 1.7, m + 1.7, 13.78, 14.0, 0.1); for (let j = 0; j < 6; j++) { const t = m + (j - 2.5) * 0.56, q = [f.at(t - 0.24, 13.8, 0), f.at(t + 0.24, 13.8, 0), f.at(t + 0.24, 13.8, 0.09), f.at(t - 0.24, 13.8, 0.09)], k = f.at(t, 13.42, 0); tri(st, q[3], k, q[2]); tri(st, q[0], k, q[3]); tri(st, k, q[1], q[2]) } for (const s of [0.68, f.w - 0.68]) { shaft(wm, f, s, 0.08, 10.1, 13.2, 0.1) } }
    })
    moulding(st, T, true, hi ? [[0, 14.0], [0.2, 14.15], [0.28, 14.4], [0.42, 14.5], [0.42, 14.68], [0, 14.75]] : [[0, 14], [0.4, 14.5], [0, 14.75]])
    coneRoof(sl, off(T, S(0.42, 0.39), S(14.66, 14.51)), [cx, cy, 20.9], { closed: true })
    const N = (q: number, z: number) => ngon(cx, cy, q, 8).map(([a, b]): V3 => [a, b, z]); stack(pa, cx, cy, [[0.8, 19.2], [0.62, 20.3], [0.62, 20.6], [0.4, 20.8], [0.4, 21.4]], false); needle(pa, cx, cy, [[0.44, 21.4], [0.1, 25.3]], 7, 0.16, 1.2, 4)
    // the low ring
    const Q: XY[] = [[8.0, -13.0], [8.0, -26.4], [24.55, -26.4], [24.55, -13.0]], F = walls(Q), ze = 6.1
    F.forEach((f, i) => {
      // pairs of windows left and right of the arm in the middle
      const mid = i === 1 ? f.w / 2 : i === 0 ? 5.1 : f.w - 5.1, cs = i === 1 ? [2.95, f.w - 2.95] : i === 0 ? [f.w - 2.9] : [2.9]
      plate(wm, f, rect(0, f.w, 0, ze), cs.flatMap((c) => arcade(f, c, 3, 0.95, 0.6, 3.55, 4.8, 0.45)).filter((h) => h.length)); string(st, f, 2.95, 0.16, 0.4)
      if (hi) { plain(wm, f, 0, 1.4, 0.1); quad(wm, f.at(0, 1.4, 0.1), f.at(f.w, 1.4, 0.1), f.at(f.w, 1.55, 0), f.at(0, 1.55, 0)) }
      // the arm
      const a = f.at(mid, 0, 0), deg = [180, 270, 0][i], u = (deg * Math.PI) / 180, g = face(a[0] + 1.35 * Math.cos(u), a[1] + 1.35 * Math.sin(u), deg, 4.7), m = 2.35, HH: Contour[] = []
      if (i === 1) HH.push(gate(g, 0, m, 3.3, 1.35, 4.2, 1.95, [1.8, 2.75], 2, 0.3, 0.3, 0.42)); else HH.push(...arcade(g, m, 2, 1.0, 0.62, 3.55, 4.9, 0.45))
      if (hi) HH.push(trefoil(wm, g, m, 7.3, 0.42, 0)); else if (i !== 1) fill(st, behind(g, 0.1), [[0, ze], [g.w, ze], [m, 9]], 0)
      plate(wm, g, [[0, 0], [4.7, 0], [4.7, 6.1], [m, 9.0], [0, 6.1]], HH.filter((h) => h.length)); copings(st, g, m, 2.35, 6.2, 9.05, 0.2, 0.14); if (hi) gableBack(st, g, m, 2.35, 6.2, 9.05, 0.3); if (hi) crockets(st, g, m, 2.35, 6.2, 9.05, 3, 0.24, 0.04, 1.1); if (i !== 1) string(st, g, 2.95, 0.16, 0.4)
      for (const s of [0, 4.7]) { const q = [g.at(s, 0, 0), g.at(s, 0, -1.36), g.at(s, 6.1, -1.36), g.at(s, 6.1, 0)]; if (s) quad(wm, q[0], q[1], q[2], q[3]); else quad(wm, q[3], q[2], q[1], q[0]) }
      ridgeRoof(sl, g, m, 2.36, 6.09, 8.8, -4.6, -0.2)
      for (const s of [0.42, 4.28]) { buttress({ wall: wm, cap: st }, g, s, 0.95, hi ? [[0.85, 0], [0.85, 2.9], [0.6, 3.6], [0.6, 5.3], [0, 6.1]] : [[0.8, 0], [0.6, 5.3], [0, 6.1]]); const q = g.at(s, 0, -0.1); pin(q[0], q[1], 5.8, 7.2, 9.3, 0.3, 2) }
      if (i === 1) for (let j = 0; j < S(4, 2); j++) { const t = hi ? j : j * 2, o = 0.3 + t * 0.34, z = 1.35 - t * 0.19, hw = 1.75 + t * 0.1, v = [g.at(m - hw, 0, -1.3), g.at(m - hw, 0, o), g.at(m + hw, 0, o), g.at(m + hw, 0, -1.3)].map((q): XY => [q[0], q[1]]); box(pa, v, 0, z) }
      for (const s of i === 0 ? [f.w - 0.58] : i === 1 ? [0.58, f.w - 0.58] : [0.58]) if (hi) buttress({ wall: wm, cap: st }, f, s, 0.95, [[0.75, 0], [0.75, 2.9], [0.5, 3.6], [0.5, 4.6], [0, 5.5]])
    })
    moulding(st, Q, false, hi ? [[0, 5.8], [0.16, 5.95], [0.34, 6.05], [0.34, 6.2]] : [[0, 5.8], [0.3, 6.2]])
    const e = [[8.0 - 0.34, -26.74], [24.89, -26.74], [24.89, -9.4], [7.66, -9.4]].map(([x, y]): V3 => [x, y, 6.2]); coneRoof(sl, e, [cx, cy, 13.9], { closed: true })
    // stair turret in the corner by the nave, with its door
    const t = ngon(6.9, -14.6, 1.3, 8); walls(t, true).forEach((f, i) => plate(wm, f, rect(0, f.w, 0, 9.0), hi && (i === 5 || i === 7) ? [sink(wm, f, rect(0.28, 0.8, 7.0, 8.3), 0, 0.2, [], gl)] : []))
    if (hi) moulding(wm, t, true, [[0, 6.3], [0.14, 6.45], [0, 6.75]]); coneRoof(sl, off(t, 0.28, 9.0), [6.9, -14.6, 10.9], { closed: true, floor: true }); if (hi) finial(st, 6.9, -14.6, 10.75, 0.6, 0.35)
    { const g = face(6.5, -15.6, 180, 1.4); plain(wm, g, 0, 3.6); void g; const h = face(6.5 - 0.02, -15.6, 180, 1.4); fill(sl, h, rect(0.25, 1.15, 0.7, 2.8), 0.06) }
  }

  return [
    { part: st, material: finish('sandstone-weathered', 0x584d40) },
    { part: wm, material: finish('sandstone', 0x8c7a5e) },
    { part: pa, material: finish('sandstone-pale', 0xc4bba6) },
    { part: sl, material: finish('slate-roof', 0x46474a) },
    { part: gl, material: { ...PALETTE.window, color: 0x40464c } },
    { part: cu, material: finish('copper-patina', 0x7fa695) },
  ]
}

if (import.meta.main) {
  const only = process.env.ONLY, draft = !!process.env.DRAFT // DRAFT=1 skips the two slow last steps, ONLY=low|detail writes one file
  for (const [hi, file, maxTris, maxBytes] of [[false, 'leipzig-peterskirche.glb', 6400, 239.5e3], [true, 'leipzig-peterskirche.detail.glb', 37500, 1.45e6]] as const) {
    if (only && (only === 'low') === hi) continue
    const parts = build(hi), n = () => parts.reduce((a, p) => a + p.part.triangles, 0), t = n(), full = parts.map(({ part }) => [part.pos, part.nrm, part.uv])
    if (!draft) cullHidden(parts, hi ? 0.09 : 0.25)
    // what went may be small only: glass and large walls stay, or the shell would open where two blocks meet
    parts.forEach(({ part }, k) => {
      const [pos, nrm, uv] = full[k], kept = part.pos, P: number[] = [], N: number[] = [], U: number[] = []; let c = 0
      for (let i = 0; i < pos.length; i += 9) {
        const stays = c < kept.length && pos.slice(i, i + 9).every((v, q) => v === kept[c + q]); if (stays) c += 9
        const e = [0, 1, 2].map((q) => pos[i + 3 + q] - pos[i + q]), g = [0, 1, 2].map((q) => pos[i + 6 + q] - pos[i + q])
        if (!stays && k !== 4 && Math.hypot(e[1] * g[2] - e[2] * g[1], e[2] * g[0] - e[0] * g[2], e[0] * g[1] - e[1] * g[0]) / 2 < 1.2) continue
        P.push(...pos.slice(i, i + 9)); N.push(...nrm.slice(i, i + 9)); U.push(...uv.slice((i / 9) * 6, (i / 9) * 6 + 6))
      }
      part.pos = P; part.nrm = N; part.uv = U
    })
    const gone = t - n()
    const size = () => writeGlb('Peterskirche Leipzig', parts), t0 = n(), b0 = size().length
    if (!draft) closeUp(parts, roomFor(t0, maxTris, b0, maxBytes))
    const glb = size(); await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(file, n(), 'triangles (', t, 'drawn,', gone, 'hidden ones out )', (glb.length / 1000).toFixed(0), 'kB', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
  }
}
