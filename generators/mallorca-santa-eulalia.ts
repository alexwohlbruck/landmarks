/**
 * Església de Santa Eulàlia, Palma: a long Gothic parish church, its side walls plain under a pierced
 * balustrade and a row of buttress walls with crocketed pinnacles, and the neo-Gothic west front of the
 * 1890s: deep portal between two square blocks, rose window, tower turning from square to octagon, open
 * stone spire.
 *
 * Frame: +x along the nave to the apse, +y the north-west side (Carrer de Santa Eulàlia), -y the narrow
 * lane (Carrer del Sant Crist); the west front faces -x; bearing -64. The anchor is the middle of the
 * church. Helpers and stone colour come from mallorca-llotja.ts.
 *
 * SOURCES
 * - OSM way/173776533 (ODbL): outline. Cadastre building parts (Direccion General del Catastro,
 *   http://ovc.catastro.meh.es/INSPIRE/wfsBU.aspx).
 * - SITIBSA topographic map 1:5000, 2010 flight (CC BY 4.0 SITIBSA): square Z 18.9.
 *   https://ideib.caib.es/geoserveis/rest/services/public/GOIB_MTIB5m2010_Ma/MapServer
 * - PNOA aerial (CC BY 4.0 scne.es): roof, terraces, place of every buttress wall. https://www.ign.es/wms-inspire/pnoa-ma
 * - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *   "Palma Església de Santa Eulàlia fachada 2019.jpg": Adrian Tync, CC BY-SA 4.0, and
 *   "Palma, Santa Eulàlia, 2013-08 CN-01.jpg": kaʁstn Disk/Cat, CC BY-SA 3.0 de (the two solved together
 *   for the heights); "... CN-02.jpg", "... CN-03.jpg", "... CN-04.jpg": the same author and license
 *   "150 Església de Santa Eulàlia (Palma).jpg", "094 Església de Santa Eulàlia (Palma), detall de la
 *   façana.jpg", "146 Pinacle de l'església de Santa Eulàlia, des del c. Campana (Palma).jpg", "148 Església
 *   de Santa Eulàlia (Palma), portal de llevant, c. Sant Crist.jpg", "309 Església de Santa Eulàlia (Palma),
 *   detall de la façana de ponent.jpg": Enric, CC BY-SA 4.0
 *   "Cort, Palma, Illes Balears, Spain - panoramio (9).jpg", "(13).jpg", "(14).jpg", "(61).jpg": Foto Fitti,
 *   CC BY-SA 3.0 (14: the whole street side; 13: the apse side)
 *   "Campanar de Santa Eulàlia.jpg": Chixoy, CC BY-SA 4.0. "Kirche in Palma 2019-10-28.jpg": Z thomas, CC BY-SA 4.0
 *   "Església de Santa Eulària de Palma - panoramio.jpg": Николай Максимович, CC BY 3.0
 *   "Santa Eulàlia (Mallorca).jpg": Vicenç Salvador Torres Guerola, CC BY-SA 3.0
 *   "Iglesia de Santa Eulalia -RI-51-0000407-.JPG": Beaudroit, CC BY-SA 4.0
 *   "Iglesia de Santa Eulalia. Portada lateral.jpg", "Portada de la Iglesia de Santa Eulalia, Palma de
 *   Mallorca.jpg": José Luis Filpo Cabana, CC BY 3.0
 *   "Palma. Església de Santa Eulàlia. Finestral del col·legi dels sabaters.jpg": Joan Gené, CC0
 * - Architect of the west front, Joan Sureda i Veri (1893): named only by a travel guide,
 *   https://www.nomads-travel-guide.com/places/esglesia-de-santa-eulalia-church-of-santa-eulalia-palma-de-mallorca
 *
 * NUMBERS (above the square, which is drawn LIFT over y = 0 to meet the map's terrain)
 * - Measured (outline, survey, aerial): plan, bays, terraces.
 * - Measured from photos (two cameras solved together, about 0.3 m apart): string 5.8, block cornice
 *   13.4-14.8, portal hood 11.2, rose centre 19.1 and radius 3.15, belfry windows 24-28, octagon 32.9-43.9,
 *   spire tip 55.7. Every arch has its measured width and rise.
 * - Measured from one photo: street side windows, porch and arcade.
 * - Estimated: nave eaves 22.5 and ridge 24 (one distant photo), buttress walls 22 and their pinnacles 23.6
 *   (two photos that differ by about 2 m).
 *
 * DOUBTS
 * - Only the porch of the lane side is on a photo; the wall beside it is left plain.
 * - Which apse chapels have windows: one photo shows the north corner, the other windows are assumed.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { MARES, ROBE, ROBE_LOW, bar, block, course, face, figure, flat, gon, pane, pierced, rect, reveal, ring, write, type Face, type UZ } from './mallorca-llotja'

const LIFT = 1.3 // the square in front, above y = 0
type P2 = [number, number]

function build(detail: boolean) {
  const stone = new Part(), tile = new Part(), glass = new Part(), dark = new Part(), oak = new Part()
  const TAU = Math.PI * 2

  // ---- helpers
  /** An arch of two true circle arcs (or one half circle when rise = hw), springing to springing, 2n segments. */
  const arc = (uc: number, hw: number, spring: number, rise: number, n: number): UZ[] => {
    const R = (hw * hw + rise * rise) / (2 * hw), e = Math.asin(Math.min(1, rise / R)), left: UZ[] = []
    for (let i = 0; i <= n; i++) { const t = (e * i) / n; left.push([uc - hw + R - R * Math.cos(t), spring + R * Math.sin(t)]) }
    return [...left, ...left.slice(0, -1).reverse().map(([u, z]) => [2 * uc - u, z] as UZ)]
  }
  const open = (uc: number, hw: number, foot: number, spring: number, rise: number, n: number): UZ[] => [[uc - hw, foot], ...arc(uc, hw, spring, rise, n), [uc + hw, foot]]
  const circle = (u: number, z: number, r: number, n: number, a0 = 0, rz = r): UZ[] => Array.from({ length: n }, (_, i) => [u + r * Math.cos(a0 + (i * TAU) / n), z + rz * Math.sin(a0 + (i * TAU) / n)] as UZ)
  const plate = (p: Part, F: Face, o: UZ[], d: number) => flat(p, o.map(([u, z]) => F(u, z, d)))
  /** A pier standing on a wall: its outline [depth, z] from the foot up, swept between u0 and u1, with closed sides. */
  const pier = (p: Part, F: Face, u0: number, u1: number, prof: UZ[]) => {
    course(p, F, u0, u1, prof)
    for (let i = 0; i + 1 < prof.length; i++) {
      const [d0, z0] = prof[i], [d1, z1] = prof[i + 1]
      if (z1 - z0 < 1e-6) continue
      p.quad(F(u0, z0, 0), F(u0, z0, d0), F(u0, z1, d1), F(u0, z1, 0)); p.quad(F(u1, z0, d0), F(u1, z0, 0), F(u1, z1, 0), F(u1, z1, d1))
    }
  }
  const wall = (p: Part, a: P2, b: P2, z0: number, za: number, zb = za) => p.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], zb], [a[0], a[1], za])
  const mass = (p: Part, plan: P2[], z0: number, z1: number, top: Part | null, skip: number[] = []) => {
    plan.forEach((a, i) => { if (!skip.includes(i)) wall(p, a, plan[(i + 1) % plan.length], z0, z1) })
    if (top) top.cap(plan.map(([x, y]) => [x, y, z1] as V3), true)
  }
  /** Tiled roof faces (counter-clockwise from above) as one closed slab of thickness t. */
  const roof = (faces: V3[][], t: number) => {
    const key = (v: V3) => v.map((x) => Math.round(x * 100)).join(), edges = new Map<string, [V3, V3]>(), low = (v: V3): V3 => [v[0], v[1], v[2] - t]
    faces = faces.map((f) => { const a = f[0], c = f.slice(1, -1).reduce((q, b, i) => q + (b[0] - a[0]) * (f[i + 2][1] - a[1]) - (b[1] - a[1]) * (f[i + 2][0] - a[0]), 0); return c < 0 ? [...f].reverse() : f })
    for (const f of faces) {
      flat(tile, f); flat(stone, [...f].reverse().map(low))
      f.forEach((a, i) => { const b = f[(i + 1) % f.length], r = key(b) + '|' + key(a); if (edges.has(r)) edges.delete(r); else edges.set(key(a) + '|' + key(b), [a, b]) })
    }
    for (const [a, b] of edges.values()) tile.quad(low(a), low(b), b, a)
  }
  /** A bar of square section along a path in the air. */
  const rod = (p: Part, path: V3[], w: number) => {
    for (let i = 0; i + 1 < path.length; i++) {
      const a = path[i], b = path[i + 1], d = a.map((v, k) => b[k] - v), L = Math.hypot(...d), t = d.map((v) => v / L), h = Math.hypot(t[0], t[1])
      const x = h > 0.01 ? [-t[1] / h, t[0] / h, 0] : [1, 0, 0], y = [t[1] * x[2] - t[2] * x[1], t[2] * x[0] - t[0] * x[2], t[0] * x[1] - t[1] * x[0]]
      const q = (c: V3): V3[] => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([m, n]) => c.map((v, k) => v + (m * x[k] + n * y[k]) * w * 0.5) as V3)
      p.loft([q(a), q(b)]); p.cap(q(a), false); p.cap(q(b), true)
    }
  }
  /** A turned stone post: rings [radius, z]. */
  const post = (p: Part, x: number, y: number, prof: UZ[], n: number) => p.loft(prof.map(([r, z]) => gon(x, y, r, z, n)))
  /** Mouldings round a rectangular tower: outline [out, z]. */
  const belt = (p: Part, x0: number, x1: number, y0: number, y1: number, prof: UZ[]) => p.loft(prof.map(([d, z]) => [[x0 - d, y0 - d, z], [x1 + d, y0 - d, z], [x1 + d, y1 + d, z], [x0 - d, y1 + d, z]] as V3[]))


  // ---- pinnacles, crockets, balustrades: the church repeats them everywhere
  /** A small leaf of carving: a four-sided spike standing on a slope, pointing along `out`. */
  const leaf = (on: V3, out: V3, w: number, h: number) => {
    const at: V3 = [on[0] - out[0] * w * 0.5, on[1] - out[1] * w * 0.5, on[2] - out[2] * w * 0.5] // rooted in the stone
    const t: V3 = [at[0] + out[0] * h, at[1] + out[1] * h, at[2] + out[2] * h + w * 0.5], c: V3 = [out[0] * h * 0.3 + at[0], out[1] * h * 0.3 + at[1], out[2] * h * 0.3 + at[2]]
    const q: V3[] = [[at[0] - out[1] * w, at[1] + out[0] * w, at[2] + w * 0.5], [at[0] + out[1] * w, at[1] - out[0] * w, at[2] + w * 0.5], [at[0], at[1], at[2] - w]]
    for (let i = 0; i < 3; i++) { const a = q[i], b = q[(i + 1) % 3], n = cr(a, b, t), d = [0, 1, 2].reduce((x, k) => x + n[k] * ((a[k] + b[k] + t[k]) / 3 - c[k]), 0); d > 0 ? stone.tri(a, b, t) : stone.tri(b, a, t) }
  }
  const cr = (a: V3, b: V3, c: V3): V3 => { const u = b.map((v, i) => v - a[i]), w = c.map((v, i) => v - a[i]); return [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]] }
  /** A square pinnacle turned by `rot`: shaft from z0, four gables from zg, a crocketed spire to `tip` with a cross. */
  const pinnacle = (cx: number, cy: number, h: number, z0: number, zg: number, tip: number, o: { rot?: number; steep?: number; back?: boolean } = {}) => {
    const rot = o.rot ?? 0, c = Math.cos(rot), s = Math.sin(rot), P = (x: number, y: number, z: number): V3 => [cx + c * x - s * y, cy + s * x + c * y, z], sq = (r: number, z: number) => [P(-r, -r, z), P(r, -r, z), P(r, r, z), P(-r, r, z)]
    const small = h < 0.5, x = detail ? 0.55 * h + 0.25 : 0, za = zg + h * (o.steep ?? 2.2), end = tip - x * 1.5, rz = (z: number) => h + (0.06 - h) * ((z - zg) / (end - zg))
    stone.loft([...(z0 < zg ? [sq(h, z0)] : []), sq(h, zg), sq(detail ? 0.06 : 0.03, end)])
    for (let i = 0; i < 4; i++) { // gables on the four sides
      const t = rot + (i * Math.PI) / 2, G = face([Math.cos(t), Math.sin(t)], h, cx, cy), A = G(0, za, 0.03), B = G(0, za, rz(za) - h), L = G(-h, zg, 0.03), R = G(h, zg, 0.03)
      stone.tri(L, R, A); stone.tri(R, B, A); stone.tri(B, L, A)
      if (!detail || (o.back && i === 2)) continue // the gable inside the buttress wall stays bare
      if (!small) { for (const q of [-1, 1]) for (const k of [0.15, 0.42, 0.7]) { const p = G(q * h * (1 - k), zg + (za - zg) * k, 0), o = G(q * h * (1 - k) + q, 0, 0); leaf(p, [(o[0] - p[0]) * 0.8, (o[1] - p[1]) * 0.8, 0.45], h * 0.13, h * 0.24) } leaf(G(0, za - 0.05, -0.02), [0.001, 0, 1], h * 0.16, h * 0.55) }
      const e = rot + ((i + 0.5) * Math.PI) / 2, out: V3 = [Math.cos(e), Math.sin(e), 0.35]
      for (const k of small ? [0.35, 0.65] : [0.3, 0.46, 0.62, 0.78, 0.93]) { const z = zg + (end - zg) * k, r = rz(z) * Math.SQRT2; leaf([cx + Math.cos(e) * r, cy + Math.sin(e) * r, z], out, h * 0.13, h * 0.24) }
    }
    if (detail) { const w = x * 0.16; if (small) stone.loft([sq(0.06, end), sq(x * 0.32, end + x * 0.6), sq(0.02, tip)]); else { stone.loft([sq(w, end - 0.05), sq(w * 0.8, tip)]); stone.cap(sq(w * 0.8, tip), true); const m = tip - x * 0.62, d = [0, 1, 2, 3].map((k) => { const t = (k * Math.PI) / 2; return P(x * 0.45 * Math.cos(t), x * 0.45 * Math.sin(t), m) }); d.forEach((a, k) => { const b = d[(k + 1) % 4]; stone.tri(a, b, P(0, 0, m + x * 0.3)); stone.tri(b, a, P(0, 0, m - x * 0.35)) }) } }
  }
  function box(p: Part, P: (x: number, y: number, z: number) => V3, a: number, b: number, z0: number, z1: number) {
    const q = (z: number) => [P(-a, -b, z), P(a, -b, z), P(a, b, z), P(-a, b, z)]; p.loft([q(z0), q(z1)]); p.cap(q(z1), true); p.cap(q(z0), false)
  }
  /** A small coat of arms. */
  const shield = (F: Face, u: number, z: number, w: number) => {
    const o: UZ[] = [[u, z - w * 1.6], [u + w, z - w * 0.4], [u + w, z + w], [u - w, z + w], [u - w, z - w * 0.4]]
    plate(stone, F, o, 0.08); o.forEach((a, i) => { const b = o[(i + 1) % 5]; stone.quad(F(a[0], a[1], 0), F(b[0], b[1], 0), F(b[0], b[1], 0.08), F(a[0], a[1], 0.08)) })
  }
  /** A beast leaning out over the string course. */
  const gargoyle = (F: Face, u: number, z: number, d: number, l = 1.1) => {
    if (!detail) return
    const R = [[-0.15, 0.16, 0.2, 0], [0.75, 0.15, 0.18, 0.1], [1, 0.08, 0.1, 0.06]].map(([t, w, h, r]) => [F(u - w, z - h + r, d + l * t), F(u + w, z - h + r, d + l * t), F(u + w, z + h + r, d + l * t), F(u - w, z + h + r, d + l * t)] as V3[])
    for (let k = 0; k < 2; k++) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; stone.quad(R[k][i], R[k][j], R[k + 1][j], R[k + 1][i]) }
    flat(stone, R[2])
  }
  /** Corbel table, cornice and pierced balustrade along a wall top; `z` is the cornice's lower edge, `ends` cap the rail. */
  const crown = (F: Face, u0: number, u1: number, z = 13.35, posts: number[] = [], ends = detail) => {
    const L = u1 - u0
    course(stone, F, u0, u1, detail ? [[0, z], [0.32, z + 0.06], [0.42, z + 0.16], [0.42, z + 0.28], [0, z + 0.45]] : [[0, z - 0.25], [0.42, z + 0.1], [0.42, z + 0.28], [0, z + 0.45]], ends)
    if (detail) { const n = Math.max(1, Math.round(L / 0.95)); for (let i = 0; i < n; i++) { const u = u0 + ((i + 0.5) * L) / n, a = [F(u - 0.05, z - 0.42, 0), F(u + 0.05, z - 0.42, 0), F(u + 0.17, z + 0.02, 0), F(u - 0.17, z + 0.02, 0)], b = [F(u - 0.17, z + 0.07, 0.28), F(u + 0.17, z + 0.07, 0.28)]; stone.quad(a[0], a[1], b[1], b[0]); stone.tri(a[1], a[2], b[1]); stone.tri(a[3], a[0], b[0]) } }
    const zb = z + 0.45, zt = zb + 1
    block(stone, F, u0, u1, zt - 0.17, zt, -0.18, 0.1, ''); block(stone, F, u0, u1, zb - 0.02, zb + 0.1, -0.18, 0.05, 'u')
    const e = [u0, ...(detail ? posts : []), u1], w = 0.22
    e.forEach((u, i) => { const a = i === 0 ? u : i === e.length - 1 ? u - 2 * w : u - w; block(stone, F, a, a + 2 * w, zb, zt - 0.17, -0.18, 0.05, 'tu') })
    for (let i = 0; i + 1 < e.length; i++) {
      const a = e[i] + (i ? w : 2 * w), b = e[i + 1] - (i + 2 < e.length ? w : 2 * w), n = Math.max(1, Math.round((b - a) / (detail ? 1.45 : 4.6)))
      for (let k = 0; k < n; k++) { // saltire crosses
        const l = a + ((b - a) * k) / n, r = a + ((b - a) * (k + 1)) / n, y0 = zb + 0.08, y1 = zt - 0.15, t = detail ? 0.06 : 0.1
        for (const [p, q] of [[y0, y1], [y1, y0]]) { // each bar: front and back, upper and lower edge in detail
          const d0 = detail && p < q ? -0.1 : -0.053, d1 = detail && p < q ? 0 : -0.047
          stone.quad(F(l, p - t, d1), F(r, q - t, d1), F(r, q + t, d1), F(l, p + t, d1)); stone.quad(F(r, q - t, d0), F(l, p - t, d0), F(l, p + t, d0), F(r, q + t, d0))
          if (detail && p < q) { stone.quad(F(l, p + t, d1), F(r, q + t, d1), F(r, q + t, d0), F(l, p + t, d0)); stone.quad(F(l, p - t, d0), F(r, q - t, d0), F(r, q - t, d1), F(l, p - t, d1)) }
        }
      }
    }
  }
  /** The mullions and foils of a two-light window, `wide` over hw, in front of the pane at depth a. */
  const lights = (F: Face, uc: number, hw: number, foot: number, spring: number, rise: number, a: number, transom = 0) => {
    const w = Math.max(0.1, hw * 0.16), b = a + 0.16, s = hw / 2
    bar(stone, F, [[uc, foot], [uc, spring + (detail ? 0 : rise * 0.35)]], w, a, b, false, detail)
    if (transom) bar(stone, F, [[uc - hw, transom], [uc + hw, transom]], w, a, b + 0.03, false, detail)
    if (!detail) return
    for (const q of [-1, 1]) bar(stone, F, arc(uc + q * s, s, spring - s * 0.25, s * 1.3, 2), w * 0.8, a, b)
    bar(stone, F, circle(uc, spring + rise * 0.5, s * 0.72, 6, Math.PI / 2), w * 0.8, a, b, true)
  }
  /** A two-light window cut through its wall panel. */
  const window2 = (F: Face, u0: number, u1: number, z0: number, z1: number, uc: number, hw: number, foot: number, spring: number, rise: number, o: { transom?: number; blind?: boolean; deep?: number } = {}) => {
    const n = detail ? 4 : 2, q = open(uc, hw, foot, spring, rise, n), D = o.deep ?? 0.5, big = open(uc, hw + 0.2, foot - 0.25, spring, rise + 0.28, n)
    const F2 = detail ? big : q
    pierced(stone, F, u0, u1, z0, z1, F2, 0)
    if (detail) { // splayed jambs
      for (let i = 0; i < big.length; i++) { const j = (i + 1) % big.length; stone.quad(F(big[i][0], big[i][1], 0), F(q[i][0], q[i][1], -D), F(q[j][0], q[j][1], -D), F(big[j][0], big[j][1], 0)) }
    } else reveal(stone, F, q, 0, -D)
    pane(o.blind ? stone : glass, F, q, -D); lights(F, uc, hw, foot, spring, rise, -D, o.transom)
  }
  /** A round window with a quatrefoil light in a splayed ring, set on a wall panel. */
  const oculus = (F: Face, u0: number, u1: number, z0: number, z1: number, uc: number, zc: number, blind = false, R = 0.85, r = 0.42) => {
    if (!detail) { rect(stone, F, u0, u1, z0, z1, 0); plate(stone, F, circle(uc, zc, R, 6), 0.05); if (!blind) plate(glass, F, circle(uc, zc, r, 6), 0.12); return }
    const n = 12, h = Math.min(uc - u0, u1 - uc, zc - z0, z1 - zc, R * 1.4) * 0.999
    holed(stone, F, u0, u1, z0, z1, uc, zc, R, n, 0, h)
    const a = circle(uc, zc, R, n, TAU / 8), b = circle(uc, zc, r, n, TAU / 8)
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; stone.quad(F(a[i][0], a[i][1], 0), F(a[j][0], a[j][1], 0), F(b[j][0], b[j][1], -0.4), F(b[i][0], b[i][1], -0.4)) }
    plate(blind ? stone : glass, F, b, -0.4)
    if (!blind) for (let i = 0; i < 4; i++) { const t = TAU / 8 + (i * TAU) / 4; bar(stone, F, [[uc + r * Math.cos(t), zc + r * Math.sin(t)], [uc + r * 0.42 * Math.cos(t), zc + r * 0.42 * Math.sin(t)]], 0.14, -0.4, -0.25) }
    bar(stone, F, circle(uc, zc, R + 0.08, n, TAU / 8), 0.14, 0, 0.07, true)
  }
  /** A wall panel with a round hole, cut through a square of half side h around it. */
  function holed(p: Part, F: Face, u0: number, u1: number, z0: number, z1: number, uc: number, zc: number, r: number, n: number, d: number, h: number) {
    const c = circle(uc, zc, r, n, TAU / 8), s = circle(0, 0, 1, n, TAU / 8).map(([x, y]) => { const k = h / Math.max(Math.abs(x), Math.abs(y)); return [uc + x * k, zc + y * k] as UZ })
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; p.quad(F(c[i][0], c[i][1], d), F(s[i][0], s[i][1], d), F(s[j][0], s[j][1], d), F(c[j][0], c[j][1], d)) }
    rect(p, F, u0, uc - h, z0, z1, d); rect(p, F, uc + h, u1, z0, z1, d); rect(p, F, uc - h, uc + h, z0, zc - h, d); rect(p, F, uc - h, uc + h, zc + h, z1, d)
  }
  /** A stepped, splayed Gothic portal: orders from [half width, rise, depth] outside to inside; returns the inner outline. */
  const splay = (F: Face, uc: number, foot: number, spring: number, od: [number, number, number][], n: number) => {
    const O = od.map(([h, r]) => open(uc, h, foot, spring, r, n))
    for (let k = 0; k + 1 < od.length; k++) { const a = O[k], b = O[k + 1], d0 = od[k][2], d1 = od[k + 1][2]; for (let i = 0; i + 1 < a.length; i++) stone.quad(F(a[i][0], a[i][1], d0), F(b[i][0], b[i][1], d1), F(b[i + 1][0], b[i + 1][1], d1), F(a[i + 1][0], a[i + 1][1], d0)) }
    return O[O.length - 1]
  }
  /** The straight jambs of a door set back behind its arch, and the floor in front of it. */
  const jambs = (F: Face, uc: number, hw: number, z0: number, z1: number, d0: number, d1: number) => {
    stone.quad(F(uc - hw, z0, d0), F(uc - hw, z0, d1), F(uc - hw, z1, d1), F(uc - hw, z1, d0)); stone.quad(F(uc + hw, z0, d1), F(uc + hw, z0, d0), F(uc + hw, z1, d0), F(uc + hw, z1, d1))
  }
  const string = (F: Face, u0: number, u1: number, z: number) => { if (detail) course(stone, F, u0, u1, [[0, z - 0.12], [0.16, z - 0.04], [0.16, z + 0.06], [0, z + 0.26]], true) }

  // ---- the two blocks beside the portal
  const XF = -37.5, XP = -33.7, XT = -32, XG = -28.8, TER = 13.8
  const W = face([-1, 0], -XF), wn: [number, number, number][] = [[-12.9, -3.7, -8.3], [4.4, 13.2, 8.8]] // u from north to south = -y
  for (const [u0, u1, uc] of wn) {
    const N = u0 < 0
    // front: plinth, door, round light, tall window
    rect(stone, W, u0, u1, 5.8, 5.81, 0)
    window2(W, u0, u1, 5.8, TER, uc, 0.58, 6.05, 11.55, 0.92, { transom: 10.1 })
    oculus(W, u0, u1, 3.55, 5.8, uc, 4.68)
    const dz = N ? 0 : 0.5, door = open(uc, N ? 0.52 : 0.5, dz, N ? 1.6 : 2.1, N ? 0.8 : 1.2, detail ? 4 : 2)
    pierced(stone, W, u0, u1, -LIFT, 3.55, door, 0); reveal(stone, W, door, 0, -0.4, false); pane(dark, W, door, -0.4)
    if (detail) {
      const a = open(uc, 1.05, N ? 1.5 : 2, N ? 1.6 : 2.1, N ? 1.65 : 1.35, 5); bar(stone, W, a, 0.26, 0, 0.16)
      if (!N) bar(stone, W, [[uc - 0.5, 2.1], [uc + 0.5, 2.1]], 0.16, -0.4, -0.2)
      for (const s of [-2.7, 2.7]) { block(dark, W, uc + s - 0.07, uc + s + 0.07, 1.55, 2.35, 0, 0.065, 'b'); }
      for (const [a0, a1] of [[u0, uc - 0.75], [uc + 0.75, u1]]) course(stone, W, a0, a1, [[0, -LIFT], [0.12, -LIFT], [0.12, 1.3], [0, 1.45]], true)
    }
    string(W, u0, u1, 5.8); crown(W, u0 - 0.42, u1 + 0.42, 13.35, [uc], true)
    for (const y of [-u1 - 0.42, -u0]) rect(stone, face([1, 0], XF), y, y + 0.42, 13.35, TER, 0) // back of the cornice ends
    // outer side, two bays deep; the south side is only drawn plain, no photo shows it
    const S = face([0, N ? 1 : -1], N ? 12.9 : 13.2), k = N ? -1 : 1, U = (x: number) => k * x, a = Math.min(U(XF), U(XG)), b = Math.max(U(XF), U(XG)), m = (a + b) / 2
    if (N) for (const [x, p, q] of [[-35.4, a, m], [-31.6, m, b]].map(([x]) => (U(x) < m ? [U(x), a, m] : [U(x), m, b]))) { window2(S, p, q, 5.8, TER, x, 0.5, 6.05, 11.4, 0.85, { transom: 10.1 }); oculus(S, p, q, 3.55, 5.8, x, 4.68) }
    else rect(stone, S, a, b, 3.55, TER, 0)
    rect(stone, S, a, b, -LIFT, 3.55, 0); string(S, a, b, 5.8); crown(S, a, b, 13.35)
    // side toward the steps
    const I = face([0, N ? -1 : 1], N ? -3.7 : -4.4), j = N ? 1 : -1, p = Math.min(j * XF, j * XP), q = Math.max(j * XF, j * XP), x = j * -35.6
    window2(I, p, q, 5.8, TER, x, 0.42, 6.05, 11.4, 0.75, { transom: 10.1 }); rect(stone, I, p, q, -LIFT, 5.8, 0); string(I, p, q, 5.8); crown(I, p, q, 13.35)
    if (detail) { const r = open(x + j * 0.9, 0.42, 1.6, 3.3, 0.6, 3); bar(stone, I, r, 0.14, 0, 0.14); pane(dark, I, r, 0.06) }
    gargoyle(face([-Math.SQRT1_2, Math.SQRT1_2 * (N ? 1 : -1)], 0, XF, -(N ? u0 : u1)), 0, 13.35, 0.2); gargoyle(face([-Math.SQRT1_2, Math.SQRT1_2 * (N ? -1 : 1)], 0, XF, -(N ? u1 : u0)), 0, 13.35, 0.2)
    // flat roof
    const y0 = N ? 3.7 : -13.2, y1 = N ? 12.9 : -4.4
    stone.cap([[XF, y0, TER], [XG, y0, TER], [XG, y1, TER], [XF, y1, TER]], true)
    // gable screen with leaves along its slope, up to the tower
    const g0 = 10.9, g1 = 4.9, zg0 = 17.5, zg1 = 22.6, s = N ? 1 : -1, G = face([-1, 0], -XG), H = face([1, 0], XG + 0.9)
    const o: UZ[] = N ? [[-12.2, 13.6], [-g1, 13.6], [-g1, zg1], [-g0, zg0], [-12.2, 16.4]] : [[g1, 13.6], [12.2, 13.6], [12.2, 16.4], [g0, zg0], [g1, zg1]]
    plate(stone, G, o, 0); plate(stone, H, o.map(([u, z]) => [-u, z] as UZ).reverse(), 0)
    const cp = (d: number, u: number, z: number) => G(u, z, d), A = [s * -g1, zg1], B = [s * -12.2, 16.4]
    for (const [d0, d1] of [[0.15, -1.05]]) { const t = 0.28, f = [cp(d0, B[0], B[1]), cp(d0, A[0], A[1]), cp(d0, A[0], A[1] + t), cp(d0, B[0], B[1] + t)], e = [cp(d1, B[0], B[1]), cp(d1, A[0], A[1]), cp(d1, A[0], A[1] + t), cp(d1, B[0], B[1] + t)]; if (N) { stone.quad(f[0], f[1], f[2], f[3]); stone.quad(e[1], e[0], e[3], e[2]); stone.quad(f[3], f[2], e[2], e[3]); stone.quad(f[1], f[0], e[0], e[1]) } else { stone.quad(f[1], f[0], f[3], f[2]); stone.quad(e[0], e[1], e[2], e[3]); stone.quad(f[2], f[3], e[3], e[2]); stone.quad(f[0], f[1], e[1], e[0]) } }
    if (detail) { for (let i = 1; i < 13; i++) { const t = i / 13, c = cp(-0.4, B[0] + (A[0] - B[0]) * t, B[1] + (A[1] - B[1]) * t + 0.26); leaf(c, [0, s * 0.45, 0.9], 0.17, 0.32) } const w = open(s * -8.1, 0.4, 15, 16.4, 0.6, 3); bar(stone, G, w, 0.14, 0, 0.14); pane(glass, G, w, 0.06) }
    pinnacle(XG + 0.3, s * 12.4, 1.05, 13.6, 19.9, 27, { steep: 2.7 })
    if (N || detail) pinnacle(-24.4, s * 6.9, 0.42, 13.6, 22.4, 25.4) // small turret on the nave's west corner
    if (detail) for (const z of [14.6, 17.3]) for (const F of [face([-1, 0], 1.05, XG + 0.3, s * 12.4), face([0, s], 1.05, XG + 0.3, s * 12.4)]) course(stone, F, -1.15, 1.15, [[0, z - 0.1], [0.12, z], [0.12, z + 0.08], [0, z + 0.26]], true)
    gargoyle(face([0, s], 13.45, XG + 0.3, 0), 0, 16.9, 0)
    if (detail) for (const F of [face([-1, 0], 1.05, XG + 0.3, s * 12.4), face([0, s], 1.05, XG + 0.3, s * 12.4)]) shield(F, 0, 19.7, 0.28)
  }

  // ---- steps and the west portal
  for (let i = 0, n = detail ? 8 : 3; i < n; i++) { const x = XF + 0.1 + ((XP - XF - 0.6) * i) / (n - 1) * 0.92, z0 = (1.6 * i) / n, z1 = (1.6 * (i + 1)) / n; stone.quad([x, 3.7, i ? z0 : -LIFT], [x, -4.4, i ? z0 : -LIFT], [x, -4.4, z1], [x, 3.7, z1]); const x2 = i < n - 1 ? XF + 0.1 + ((XP - XF - 0.6) * (i + 1)) / (n - 1) * 0.92 : XP + 2.1; stone.quad([x, 3.7, z1], [x, -4.4, z1], [x2, -4.4, z1], [x2, 3.7, z1]) }
  const PF = face([-1, 0], -XP), UP = 0.35, IMP = 6.2
  {
    const n = detail ? 7 : 3, od: [number, number, number][] = detail ? [[2.95, 4.45, 0], [2.72, 4.15, -0.12], [2.72, 4.15, -0.4], [2.42, 3.75, -0.55], [2.42, 3.75, -0.85], [2.08, 3.25, -1], [2.08, 3.25, -1.3], [1.72, 2.72, -1.45], [1.72, 2.72, -1.65]] : [[2.95, 4.45, 0], [2.4, 3.7, -0.7], [1.72, 2.72, -1.65]]
    pierced(stone, PF, -3.7, 4.4, 1.6, 14, open(UP, od[0][0], 1.6, IMP, od[0][1], n), 0)
    const inn = splay(PF, UP, 1.6, IMP, od, n), D = -1.65
    pane(stone, PF, [[UP - 1.72, IMP], ...inn.slice(1, -1), [UP + 1.72, IMP]], D); block(stone, PF, UP - 1.72, UP + 1.72, IMP - 0.25, IMP, D - 0.35, D + 0.12, 'blr')
    rect(dark, PF, UP - 1.72, UP + 1.72, 1.6, IMP - 0.25, D - 0.35); block(stone, PF, UP - 0.22, UP + 0.22, 1.6, IMP - 0.25, D - 0.35, D + 0.2, 'btu')
    jambs(PF, UP, 1.72, 1.6, IMP, D, D - 0.35)
    figure(stone, PF(UP, IMP + 0.05, D + 0.22), [-1, 0], 1.75, detail ? 10 : 4, detail ? ROBE : ROBE_LOW)
    // hood with leaves, running up into the frieze
    const h = arc(UP, 3.6, IMP, 5, n); bar(stone, PF, h, detail ? 0.3 : 0.45, 0, detail ? 0.3 : 0.2, false, detail)
    if (detail) {
      bar(stone, PF, arc(UP, 3.15, IMP, 4.65, n), 0.14, 0, 0.16)
      for (let i = 2; i < h.length - 2; i++) if (i !== n) { const [u, z] = h[i], c = Math.sign(u - UP), p = PF(u + c * 0.12, z + 0.08, 0.15), k = (i < n ? n - i : i - n) / n; leaf(p, [0, -c * 0.9 * k, 0.5 + 0.5 * (1 - k)], 0.18, 0.36) }
      block(stone, PF, UP - 0.12, UP + 0.12, 11.1, 12.5, 0, 0.35); block(stone, PF, UP - 0.32, UP + 0.32, 11.8, 12.1, 0, 0.42)
      for (const s of [-1, 1]) { block(stone, PF, UP + s * 3.32 - 0.36, UP + s * 3.32 + 0.36, IMP - 0.32, IMP - 0.02, 0, 0.22, 'b'); for (const u of [3.35]) block(stone, PF, UP + s * u - 0.16, UP + s * u + 0.16, 1.6, IMP - 0.32, 0, 0.18, 'btu') } // capitals and carved strips
      for (const [w, d] of [[2.72, -0.26], [2.42, -0.7], [2.08, -1.15]]) for (const s of [-1, 1]) { const c = PF(UP + s * (w + 0.02), 0, d); post(stone, c[0], c[1], [[0.16, 1.6], [0.1, 1.95], [0.09, 5.8], [0.2, IMP]], 4) }
      block(stone, PF, UP - 0.36, UP + 0.36, IMP + 1.95, IMP + 2.25, D, D + 0.5, 'b')
    }
    // frieze of blind arches, corbels, and the little arcade in front of the rose
    course(stone, PF, -3.7, 4.4, [[0, 12.35], [0.35, 12.55], [0.35, 12.8], [0.1, 12.9]])
    if (detail) for (let i = 0; i <= 14; i++) { const u = -3.55 + (i * 7.8) / 14; bar(stone, PF, [[u, Math.abs(u - UP) < 2.9 ? 11.05 : 8.9], [u, 11.9]], 0.09, 0, 0.12); if (i < 14) bar(stone, PF, arc(u + 0.279, 0.26, 11.85, 0.34, 1), 0.1, 0, 0.12); block(stone, PF, u + 0.17, u + 0.39, 12.1, 12.36, 0, 0.24, 'b') }
    block(stone, PF, -3.7, 4.4, 13.85, 14.07, -0.15, 0.2, ''); { const m = detail ? 15 : 6; for (let i = 0; i < m; i++) { const u = -3.7 + (8.1 * (i + 0.5)) / m; block(stone, PF, u - 0.06, u + 0.06, 12.9, 13.85, 0, 0.15, 'btu'); if (detail) bar(stone, PF, arc(u + 0.27, 0.22, 13.5, 0.24, 1), 0.08, 0, 0.12) } }
    stone.quad(PF(-3.7, 14.07, 0), PF(4.4, 14.07, 0), PF(4.4, 14.07, -1.8), PF(-3.7, 14.07, -1.8))
  }

  // the terrace and low walls between the portal and the tower
  for (const [a, b] of [[-4.4, -3.3], [3.3, 3.7]]) stone.cap([[XP, a, TER], [XG, a, TER], [XG, b, TER], [XP, b, TER]], true)
  rect(stone, face([0, -1], 4.4), XP, XT, 13.6, 14.07, 0); rect(stone, face([0, 1], 3.7), -XT, -XP, 13.6, 14.07, 0)

  // ---- tower: square stage with the rose
  const T = face([-1, 0], -XT), HT = 3.5, TX = XT + HT, ZR = 19.1, RO = 3.15, nr = detail ? 24 : 16
  holed(stone, T, -HT, HT, 13.6, 23.7, 0, ZR, RO, nr, 0, 3.4)
  { // the splayed ring, the glass and the wheel of sixteen lights
    const cone = (r0: number, d0: number, r1: number, d1: number) => { const a = circle(0, ZR, r0, nr, TAU / 8), b = circle(0, ZR, r1, nr, TAU / 8); for (let i = 0; i < nr; i++) { const j = (i + 1) % nr; stone.quad(T(a[i][0], a[i][1], d0), T(a[j][0], a[j][1], d0), T(b[j][0], b[j][1], d1), T(b[i][0], b[i][1], d1)) } }
    if (detail) { cone(3.32, 0, 3.26, 0.14); cone(3.26, 0.14, RO, 0.14); cone(RO, 0.14, 3.05, -0.1); cone(3.05, -0.1, 2.72, -0.6) } else cone(RO, 0, 2.72, -0.6)
    const D = (u: number, z: number, d: number) => T(u, z, d - 0.8), pt = (r: number, t: number): UZ => [r * Math.cos(t), ZR + r * Math.sin(t)]
    cone(2.72, -0.6, 2.72, -0.8); plate(glass, T, circle(0, ZR, 2.74, nr, TAU / 8), -0.8)
    const m = detail ? 16 : 8
    for (let i = 0; i < m; i++) {
      const t = (i * TAU) / m, e = TAU / m / 2
      bar(stone, D, [pt(0.4, t), pt(detail ? 1.55 : 2.7, t)], detail ? 0.09 : 0.16, 0, detail ? 0.2 : 0.12, false, detail)
      if (detail) { bar(stone, D, [pt(1.55, t), pt(1.95, t + e), pt(1.55, t + 2 * e)], 0.09, 0, 0.18); bar(stone, D, [pt(1.95, t + e), pt(2.7, t + e)], 0.09, 0, 0.18); bar(stone, D, circle(...pt(2.22, t), 0.3, 4, t), 0.08, 0, 0.17, true) }
    }
    bar(stone, D, circle(0, ZR, 0.36, detail ? 8 : 6), 0.16, 0, 0.24, true, detail); if (!detail) bar(stone, D, circle(0, ZR, 1.6, 8), 0.16, 0, 0.12, true, false)
  }
  // sides and back of the square stage, then the broaches into the octagon
  const oct = (a: number, z: number): V3[] => gon(TX, 0, a, z), R0 = HT, ZB = 28
  for (const n of [[0, 1], [0, -1], [1, 0]] as P2[]) rect(stone, face(n, HT, TX, 0), -HT, HT, n[0] ? 22 : 13.6, 23.7, 0)
  for (const n of [[-1, 0], [0, 1], [0, -1], [1, 0]] as P2[]) {
    const F = face(n, HT, TX, 0)
    if (n[0] >= 0) { rect(stone, F, -HT, HT, 23.7, ZB, 0); continue } // the belfry's twin window, seen on the front only
    const lw = 0.55, us = [-0.72, 0.9]
    us.forEach((u, i) => {
      const o = open(u, lw, 24.05, 27, 0.98, detail ? 4 : 2); pierced(stone, F, i ? 0.09 : -HT, i ? HT : 0.09, 23.7, ZB, o, 0); reveal(stone, F, o, 0, -0.5); pane(dark, F, o, -0.5)
      if (detail) { for (let k = 0; k < 7; k++) block(stone, F, u - lw, u + lw, 24.25 + k * 0.38, 24.32 + k * 0.38, -0.45, -0.2, 'blr'); for (const s of [-1, 1]) bar(stone, F, [[u + s * lw, 27], [u + s * 0.2, 27.25], [u, 27.85]], 0.1, -0.5, -0.15); }
      const h = arc(u, 0.86, 27.2, 1.35, detail ? 4 : 2).filter(([x]) => (i ? x >= 0.1 : x <= 0.08)); bar(stone, F, i ? [[0.09, 28.15], ...h] : [...h, [0.09, 28.15]], 0.16, 0, detail ? 0.18 : 0.1, false, detail)
    })
  }
  const sq = (h: number, c: number, z: number): V3[] => [[TX + h, c, z], [TX + c, h, z], [TX - c, h, z], [TX - h, c, z], [TX - h, -c, z], [TX - c, -h, z], [TX + c, -h, z], [TX + h, -c, z]]
  stone.loft([sq(R0, R0 - 0.02, ZB), sq(R0, R0 * Math.tan(Math.PI / 8), 31.65)])
  const ring8 = (prof: UZ[]) => stone.loft(prof.map(([a, z]) => oct(a, z)))
  ring8(detail ? [[3.5, 31.65], [3.72, 31.8], [3.72, 32.55], [3.95, 32.7], [3.95, 32.88], [3.5, 33.05], [2.5, 33.05]] : [[3.5, 31.65], [3.9, 32.6], [3.9, 32.88], [3.5, 33.05], [2.5, 33.05]])
  if (detail) for (let i = 0; i < 8; i++) { const G = face([Math.cos((i * TAU) / 8), Math.sin((i * TAU) / 8)], 3.72, TX, 0), w = 1.5; bar(stone, G, Array.from({ length: 9 }, (_, k) => [-w + (2 * w * k) / 8, k % 2 ? 32.38 : 31.98] as UZ), 0.14, 0, 0.1) } // the leaf frieze as one winding stem
  for (const [n, z] of [[[-1, 0], 23.7], [[0, 1], 23.7], [[0, -1], 23.7]] as [P2, number][]) string(face(n, HT, TX, 0), -HT, HT, z)
  // corner piers with weathered steps, and their pinnacles
  for (const [x, back] of [[XT + 0.75, 0], [TX + HT - 0.75, 1]]) for (const s of [-1, 1]) {
    const y = s * 4.25, B: UZ[] = back ? [[0.75, 13.6], [0.75, 29.6]] : detail ? [[0.95, 13.6], [0.95, 17.5], [1.02, 17.6], [0.89, 17.8], [0.89, 20.7], [0.97, 20.8], [0.84, 21], [0.84, 23.7], [0.92, 23.8], [0.79, 24], [0.79, 27.1], [0.87, 27.2], [0.75, 27.4], [0.75, 29.6]] : [[0.95, 13.6], [0.95, 17.6], [0.85, 17.9], [0.85, 23.7], [0.75, 24], [0.75, 29.6]]
    stone.loft(B.map(([h, z]) => [[x - h, y - h, z], [x + h, y - h, z], [x + h, y + h, z], [x - h, y + h, z]] as V3[]))
    pinnacle(x, y, 0.75, 29.6, 29.6, 36.4, { steep: 3.6 })
    if (detail) shield(face([-1, 0], 0.75, x, y), 0, 29.35, 0.22)
  }

  // ---- octagon with eight tall louvred windows between buttresses, and the spire
  const RA = 2.55, hs = RA * Math.tan(Math.PI / 8)
  for (let i = 0; i < 8; i++) {
    const t = (i * TAU) / 8, F = face([Math.cos(t), Math.sin(t)], RA, TX, 0), o = open(0, 0.56, 34.3, 40.95, 0.95, detail ? 4 : 2)
    pierced(stone, F, -hs, hs, 33, 43.4, o, 0); reveal(stone, F, o, 0, -0.4); pane(dark, F, o, -0.4)
    if (detail) {
      bar(stone, F, [[0, 34.3], [0, 40.85]], 0.11, -0.4, -0.12); for (let k = 0; k < 7; k++) block(stone, F, -0.56, 0.56, 34.6 + k * 0.6, 34.68 + k * 0.6, -0.38, -0.2, 'blr')
      bar(stone, F, [[-0.56, 38.9], [-0.28, 39.45], [0, 38.9], [0.28, 39.45], [0.56, 38.9]], 0.1, -0.4, -0.15); bar(stone, F, circle(0, 41.2, 0.49, 6), 0.09, -0.4, -0.15, true)
      bar(stone, F, arc(0, 0.72, 41, 1.2, 3), 0.12, 0, 0.12); block(stone, F, -0.6, 0.6, 33.95, 34.2, 0, 0.16, 'b')
    } else bar(stone, F, [[0, 34.3], [0, 41.2]], 0.14, -0.4, -0.3, false, false)
    // buttress on the corner
    const v = t + TAU / 16, V = face([Math.cos(v), Math.sin(v)], RA / Math.cos(TAU / 16) - 0.16, TX, 0)
    pier(stone, V, -0.36, 0.36, detail ? [[0.98, 33], [0.98, 34], [0.82, 34.25], [0.82, 37.9], [0.9, 37.95], [0.62, 38.6], [0.62, 41.6], [0.4, 42.2], [0.4, 43.4]] : [[0.95, 33], [0.95, 34], [0.8, 34.3], [0.8, 37.9], [0.5, 38.8], [0.45, 43.4]])
    if (detail) { // a gablet halfway up, a beast at the cornice, a pinnacle over it
      const a = V(-0.4, 37.6, 0.98), b = V(0.4, 37.6, 0.98), c = V(0, 38.9, 0.95), d = V(0, 38.9, 0.5), e = V(-0.4, 37.6, 0.6), f = V(0.4, 37.6, 0.6); stone.tri(a, b, c); stone.tri(b, f, c); stone.tri(f, d, c); stone.tri(e, a, c); stone.tri(d, e, c)
      gargoyle(V, 0, 43.3, 0.3, 1.25)
    }
    if (!detail) stone.loft([gon(TX + Math.cos(v) * 2.62, Math.sin(v) * 2.62, 0.33, 43.4, 4), gon(TX + Math.cos(v) * 2.62, Math.sin(v) * 2.62, 0.02, 48.2, 4)])
    else pinnacle(TX + Math.cos(v) * 2.62, Math.sin(v) * 2.62, 0.33, 43.4, 45, 48.2, { rot: v, steep: 2.4 })
  }
  ring8([[2.55, 43.35], [2.85, 43.55], [2.85, 43.8], [2.05, 44]])
  stone.loft([gon(TX, 0, 2.05, 44), gon(TX, 0, 0.2, 53.6)])
  for (let i = 0; i < 8; i++) { // leaves up the ridges
    const v = ((i + 0.5) * TAU) / 8, m = detail ? 11 : 0
    for (let k = 0; k < m; k++) { const f = (k + 0.7) / (m + 0.3), r = (2.05 - 1.85 * f) / Math.cos(TAU / 16); leaf([TX + r * Math.cos(v), r * Math.sin(v), 44 + 9.6 * f], [Math.cos(v), Math.sin(v), 0.45], 0.17 - 0.06 * f, 0.34 - 0.1 * f) }
  }
  { const P = (x: number, y: number, z: number): V3 => [TX + x, y, z]
    if (detail) { stone.loft([gon(TX, 0, 0.2, 53.6), gon(TX, 0, 0.42, 53.95), gon(TX, 0, 0.16, 54.2)]); box(stone, P, 0.15, 0.15, 54.1, 55.7); box(stone, P, 0.5, 0.15, 54.65, 54.95); box(stone, P, 0.15, 0.5, 54.65, 54.95); rod(dark, [[TX, 0, 55.7], [TX, 0, 57]], 0.06) } else stone.loft([gon(TX, 0, 0.2, 53.6, 4), gon(TX, 0, 0.45, 54.6, 4), gon(TX, 0, 0.03, 55.7, 4)]) }

  // ---- nave, set back behind the aisles, with its apse
  const NW = 6, X0 = -25.1, XA = 21, EAVE = 22.5, RIDGE = 24
  rect(stone, face([0, -1], NW), X0, XA, 13.6, EAVE, 0); rect(stone, face([0, 1], NW), -XA, -X0, 13.6, EAVE, 0)
  const av = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((k) => [XA + NW * Math.cos((k * Math.PI) / 5), NW * Math.sin((k * Math.PI) / 5)] as P2)
  for (let i = 0; i < 5; i++) wall(stone, av[i], av[i + 1], 13.6, EAVE)
  { const e = av.map(([x, y]) => [XA + (x - XA) * 1.05, y * 1.05, EAVE] as V3), tip: V3 = [XA, 0, RIDGE], w: V3 = [X0 - 0.4, 0, RIDGE], a: V3 = [X0 - 0.4, -NW * 1.05, EAVE], b: V3 = [X0 - 0.4, NW * 1.05, EAVE]
    roof([[a, e[0], tip, w], [w, tip, e[5], b], ...[0, 1, 2, 3, 4].map((i) => [e[i], e[i + 1], tip])], 0.25) }
  rect(stone, face([-1, 0], -X0), -NW, NW, 13.6, EAVE, 0)

  // ---- aisles and side chapels under one terrace: outer walls, buttress walls and pinnacles
  const PX = [-19.3, -12.2, -5, 2.2, 9.3, 16.4, 20.8], YO = 13.5, XE = 22.5
  const Nn = face([0, 1], YO), Ss = face([0, -1], YO)
  const lowEnd = (F: Face, u0: number, u1: number, lo = -LIFT) => rect(stone, F, u0, u1, lo, 4.9, 0)
  for (const [a, b] of [[-YO, -12.9], [13.2, YO]]) rect(stone, face([-1, 0], -XG), a, b, -LIFT, TER, 0) // where the blocks stand back a little
  { // west side: windows in the bays, a porch under a blind round window, an arcade along the foot
    const ed = [XG, ...PX.slice(0, 6), XE], w: [number, number, number][] = []
    for (let i = 0; i + 1 < ed.length; i++) w.push([ed[i], ed[i + 1], i === 0 ? -22.8 : (ed[i] + ed[i + 1]) / 2])
    w.forEach(([a, b, x], i) => {
      const u0 = -b, u1 = -a, u = -x
      if (i === 4) { // porch
        const o = open(u, 2.15, 1.3, 5.2, 2.95, detail ? 6 : 3), D = -1.5
        pierced(stone, Nn, u0, u1, -LIFT, 8.9, o, 0); reveal(stone, Nn, o, 0, D)
        if (detail) { bar(stone, Nn, o, 0.2, 0, 0.12); for (const s of [-1, 1]) block(stone, Nn, u + s * 2.15 - 0.2, u + s * 2.15 + 0.2, 5, 5.3, 0, 0.2, 'b') }
        const B: Face = (p, z, d) => Nn(p, z, d + D), n = detail ? 6 : 3, inn = open(u, 2, 1.3, 4.2, 2.1, n)
        pierced(stone, B, u - 2.15, u + 2.15, 1.3, 8.3, inn, 0)
        const last = splay(B, u, 1.3, 4.2, detail ? [[2, 2.1, 0], [1.72, 1.85, -0.12], [1.72, 1.85, -0.35], [1.4, 1.55, -0.47], [1.4, 1.55, -0.7], [1.05, 1.18, -0.8], [1.05, 1.18, -0.95]] : [[2, 2.1, 0], [1.05, 1.18, -0.95]], n)
        pane(dark, B, [[u - 1.05, 4.2], ...last.slice(1, -1), [u + 1.05, 4.2]], -0.95); block(stone, B, u - 1.05, u + 1.05, 4.05, 4.2, -1.15, -0.88, 'blr'); jambs(B, u, 1.05, 1.3, 4.2, -0.95, -1.15); stone.quad(Nn(u - 2.15, 1.3, 0), Nn(u + 2.15, 1.3, 0), Nn(u + 2.15, 1.3, D - 1.15), Nn(u - 2.15, 1.3, D - 1.15)); rect(oak, B, u - 1.05, u + 1.05, 1.3, 4.05, -1.15)
        if (detail) { for (let k = 1; k < 6; k++) bar(oak, B, [[u - 1.05 + k * 0.35, 1.35], [u - 1.05 + k * 0.35, 4]], 0.08, -1.15, -1.07, false); for (let k = 0; k < 8; k++) bar(oak, B, [[u - 1, 1.3 + k * 0.38], [u + 1, 1.3 + k * 0.38]], 0.08, -1.15, -1.07, false); for (const s of [-1, 1]) block(stone, B, u + s * 1.92 - 0.2, u + s * 1.92 + 0.2, 4, 4.24, -0.12, 0.1, 'b') }
        oculus(Nn, u0, u1, 8.9, TER, u, 10.95, true, 1.45, 1.25)
        for (const s of [-1, 1]) if (s < 0) string(Nn, u0, u - 2.4, 4.9); else string(Nn, u + 2.4, u1, 4.9)
        return
      }
      window2(Nn, u0, u1, 4.9, TER, u, 0.72, 6.3, 11.3, 0.85, { blind: i === 3 })
      string(Nn, u0, u1, 4.9)
      if (detail && (i === 2 || i === 3 || i === 1)) { // round-headed blind arcade, three to a bay, over a band of blind tracery
        const w3 = (u1 - u0) / 3
        rect(stone, Nn, u0, u1, -LIFT, 1.65, 0); if (detail) course(stone, Nn, u0, u1, [[0, 1.45], [0.12, 1.55], [0.12, 1.66], [0, 1.68]])
        for (let k = 0; k < 3; k++) {
          const c = u0 + (k + 0.5) * w3, o = open(c, 0.86, 1.65, 3.75, 0.86, detail ? 4 : 2); pierced(stone, Nn, u0 + k * w3, u0 + (k + 1) * w3, 1.65, 4.9, o, 0); reveal(stone, Nn, o, 0, -0.22); pane(stone, Nn, o, -0.22)
          if (detail) { block(stone, Nn, c - 0.86, c + 0.86, 3.05, 3.2, -0.22, -0.06, 'blr'); for (const q of [-0.43, 0, 0.43]) bar(stone, Nn, [[c + q, 1.65], [c + q, 3.05]], 0.09, -0.22, -0.1); for (const q of [-0.43, 0.43]) bar(stone, Nn, arc(c + q, 0.4, 2.45, 0.5, 1), 0.08, -0.22, -0.12) }
        }
      } else lowEnd(Nn, u0, u1)
    })
    crown(Nn, -XE, -XG, 13.35, PX.slice(0, 6).map((x) => -x).reverse())
  }
  { // east side, on a narrow lane: only its porch is shown by a photo
    const x = 5.75, o = open(x, 2.15, 0.3, 5.2, 2.7, detail ? 6 : 3), D = -1.5, n = detail ? 6 : 3
    rect(stone, Ss, XG, x - 2.6, -LIFT, TER, 0); rect(stone, Ss, x + 2.6, XE, -LIFT, TER, 0); pierced(stone, Ss, x - 2.6, x + 2.6, -LIFT, TER, o, 0); reveal(stone, Ss, o, 0, D)
    if (detail) bar(stone, Ss, o, 0.2, 0, 0.12)
    const B: Face = (p, z, d) => Ss(p, z, d + D); pierced(stone, B, x - 2.15, x + 2.15, 0.3, 8, open(x, 2, 0.3, 4.2, 2.35, n), 0)
    const last = splay(B, x, 0.3, 4.2, detail ? [[2, 2.35, 0], [1.6, 1.95, -0.2], [1.6, 1.95, -0.5], [1.05, 1.32, -0.75], [1.05, 1.32, -0.95]] : [[2, 2.35, 0], [1.05, 1.32, -0.95]], n)
    pane(dark, B, [[x - 1.05, 4.2], ...last.slice(1, -1), [x + 1.05, 4.2]], -0.95); block(stone, B, x - 1.05, x + 1.05, 4, 4.2, -1.15, -0.88, 'blr'); jambs(B, x, 1.05, 0.3, 4.2, -0.95, -1.15); stone.quad(Ss(x - 2.15, 0.3, 0), Ss(x + 2.15, 0.3, 0), Ss(x + 2.15, 0.3, D - 1.15), Ss(x - 2.15, 0.3, D - 1.15)); rect(dark, B, x - 1.05, x + 1.05, 0.3, 4, -1.15)
    if (detail) for (let k = 0; k < 4; k++) block(stone, B, x - 2.1, x + 2.1, 0.3 + k * 0.3, 0.6 + k * 0.3, -0.95, 1.2 - k * 0.4, 'blr')
    string(Ss, XG, x - 2.4, 4.9); string(Ss, x + 2.4, XE, 4.9)
    crown(Ss, XG, XE, 13.35, PX.slice(0, 6))
  }
  // the terrace and the ring of apse chapels
  const RING: P2[] = [[XE, -YO], [29.3, -12.5], [33.4, -12], [36.4, -7.6], [37.2, -0.6], [37.2, 4.1], [34.9, 9.5], [32.2, 11.8], [XE, YO]]
  stone.cap([[XG, -YO, TER], [XE, -YO, TER], ...RING.slice(1, -1).map(([x, y]) => [x, y, TER] as V3), [XE, YO, TER], [XG, YO, TER]], true)
  for (let i = 0; i + 1 < RING.length; i++) {
    const a = RING[i], b = RING[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), F = face([(b[1] - a[1]) / L, -(b[0] - a[0]) / L], 0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2), h = L / 2
    if ([3, 5, 7].includes(i)) window2(F, -h, h, 4.9, TER, 0, 0.8, 6.3, 11.2, 0.95); else rect(stone, F, -h, h, 4.9, TER, 0)
    if (detail && i === 6) for (const z of [7.2, 9.9]) { block(dark, F, -0.06, 0.06, z, z + 1.1, 0, 0.065, 'b'); block(dark, F, -0.2, 0.2, z + 0.8, z + 0.9, 0, 0.065, 'b') }
    rect(stone, F, -h, h, -LIFT, 4.9, 0); string(F, -h, h, 4.9); crown(F, -h, h, 13.35); if (i) gargoyle(face([a[0] - XA, a[1]].map((v) => v / Math.hypot(a[0] - XA, a[1])) as P2, 0, a[0], a[1]), 0, 13.3, 0.1)
  }
  /** A buttress wall over the aisles from the nave out to its pinnacle. */
  const flyer = (n: P2, r0: number, r1: number, cx: number, cy: number) => {
    const r1p = r1; r1 -= 0.7; const F = (s: number) => face([-n[1] * s, n[0] * s] as P2, 0.62, cx, cy), P = (r: number, w: number, z: number): V3 => [cx + n[0] * r - n[1] * w, cy + n[1] * r + n[0] * w, z], zt = 22
    for (const s of [-1, 1]) { const G = F(s), q = (r: number) => (s > 0 ? -r : r) ; rect(stone, G, Math.min(q(r0), q(r1)), Math.max(q(r0), q(r1)), 13.6, zt, 0) }
    const c = 0.62; stone.quad(P(r0, -c, zt), P(r1, -c, zt), P(r1, 0, zt + 0.4), P(r0, 0, zt + 0.4)); stone.quad(P(r0, 0, zt + 0.4), P(r1, 0, zt + 0.4), P(r1, c, zt), P(r0, c, zt))
    flat(stone, [P(r1, -c, 19), P(r1, c, 19), P(r1, c, zt), P(r1, 0, zt + 0.4), P(r1, -c, zt)])
    const E = face(n, r1p, cx, cy)
    if (detail) { for (const z of [15.7, 18.7]) for (const s of z < 17 ? [0] : [-1, 0, 1]) course(stone, s ? face([-n[1] * s, n[0] * s], 0.72, cx + n[0] * r1, cy + n[1] * r1) : E, -0.8, 0.8, [[0, z - 0.1], [0.1, z], [0.1, z + 0.06], [0, z + 0.22]], true); gargoyle(E, 0, 19.3, 0) }
    pinnacle(cx + n[0] * r1, cy + n[1] * r1, 0.72, 13.6, 19.7, 23.6, { rot: Math.atan2(n[1], n[0]), back: true })
  }
  for (const s of [-1, 1]) for (const x of PX) flyer([0, s], NW, 12.75, x, 0)
  for (const [t, r] of [[62, 13.2], [22, 14.8], [-16, 14.8], [-54, 13.6]]) { const a = (t * Math.PI) / 180; flyer([Math.cos(a), Math.sin(a)], 5.6, r, XA, 0) }

  const parts = { stone, tile, glass, dark, oak }
  for (const p of Object.values(parts)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = Math.max(0, p.pos[i] + LIFT)
  return parts
}

/** Lamps on the square wash the west front, brightest round the portal; the spire catches less, the rest stays dim. */
const lit = (p: V3, n: V3) => {
  if (p[0] > -24 || n[2] > 0.7) return 0
  return p[0] < -31 ? Math.max(0.25, 1 - Math.max(0, p[2] - 12) / 45) : 0.3
}

if (import.meta.main) {
  const close = !process.argv.includes('--fast')
  for (const detail of [false, true]) {
    const p = build(detail)
    write('mallorca-santa-eulalia', `mallorca-santa-eulalia${detail ? '.detail' : ''}.glb`, [
      { part: p.stone, material: { ...MARES, floodlight: lit } }, { part: p.tile, material: finish('tile', 0xc0a288) }, { part: p.glass, material: PALETTE.window },
      { part: p.dark, material: finish('iron-grey', 0x474d53) }, { part: p.oak, material: finish('oak', 0x84573c) },
    ], detail ? 38000 : 8000, detail ? 1498000 : 249500, close)
  }
}
