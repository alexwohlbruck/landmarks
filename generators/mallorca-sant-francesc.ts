/**
 * Basílica de Sant Francesc, Palma: a buttressed Gothic nave behind a huge plain west front with a
 * baroque portal, a deep round window and a gallery under the gable; bell tower with a small dome on
 * the south side; two-storey Gothic cloister against it.
 *
 * Frame: +x along the nave to the apse, +y the street (north-west) side, -y the cloister; the west
 * front faces -x; bearing -40.7. Helpers and stone colours come from mallorca-llotja.ts.
 *
 * WHERE IT ENDS. The cloister galleries lean on the church's south wall, so church and cloister are one
 * model although OSM draws two outlines (way/962195378, way/962195377). The school (way/962195376) and
 * the house at the apse (way/962195379) are other buildings and are left out, so the cloister's outer
 * walls toward the school are plain.
 *
 * SOURCES
 * - OSM ways above (ODbL): outlines. Cadastre building parts (Direccion General del Catastro,
 *   http://ovc.catastro.meh.es/INSPIRE/wfsBU.aspx): chapels, tower, cloister wings and their storeys.
 * - SITIBSA topographic map 1:5000, 2010 flight (CC BY 4.0 SITIBSA): roof Z 49.07, square Z 17.9.
 *   https://ideib.caib.es/geoserveis/rest/services/public/GOIB_MTIB5m2010_Ma/MapServer
 * - PNOA aerial (CC BY 4.0 scne.es): roofs, buttresses, apse. https://www.ign.es/wms-inspire/pnoa-ma
 * - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *   "139 Església de Sant Francesc (Palma).jpg", "154 Plaça de Sant Francesc, amb l'església i el
 *   col·legi, antic convent (Palma).jpg", "155 Església de Sant Francesc (Palma), rosassa i timpà.jpg",
 *   "128 ..." and "159 Església de Sant Francesc (Palma), absis.jpg", "121 Campanar de Sant Francesc, des
 *   del carrer de la Campana (Palma).jpg": Enric, CC BY-SA 4.0
 *   "Real Convento de San Francisco (Palma de Mallorca). Portada.jpg": José Luis Filpo Cabana, CC BY-SA 3.0
 *   "Sant Francesc desde les Avingudes.jpg": Chixoy, CC BY-SA 3.0 (the whole south side, from a roof)
 *   "Vista del campanario desde el claustro.jpg": Helna Biestro, CC BY-SA 4.0
 *   "Franziskanerkloster Palma 2019-10-30 4.jpg", "Franziskanerkloster Palma 2 2019-10-30.jpg": Z thomas, CC BY-SA 4.0
 *   "Palma Sant Francesc Cloister's.jpg": Claudiakinloch, CC BY-SA 4.0
 *   "Majorque Palma Sant Francesco Cloitre - panoramio (1).jpg", "(4).jpg": rene boulay, CC BY-SA 3.0
 *   "SantBonaventura-campanar.jpg", "Neu2012 (15).jpg": Joan Gené, CC BY-SA 4.0
 *   "Mallorca (22021177124).jpg": Sergei Gussev, CC BY 2.0
 * - Names of the makers: Catalan Wikipedia, articles Francesc Herrera (upper part of the portal, begun by
 *   Jaume Blanquer Florit) and Convent de Sant Francesc (rose glass: Pere Comas).
 *
 * NUMBERS (above the square, which is drawn 0.9 m over y = 0 to meet the map's terrain)
 * - Measured (survey, cadastre, aerial): plan; gable and tower heights checked against the survey top (31.1 m).
 * - Measured from photos, by solving cameras against the plan (they agree within about 6 %): cornice 25.5,
 *   gallery 26.7-28.4, gable 32, round window centre 18.65 and radius 4.1, portal arch crown 11.9, tall
 *   windows 15.4-24.5, chapel windows 9.6-12.6, tower cornice 39.3, ball 48.8, cloister sill 1.0,
 *   column tops 3.5, eaves 7.75. Arches are drawn with their measured rise and width.
 * - Estimated: north chapels and domed chapel (one oblique photo), bays of the plain west gallery,
 *   place of the well.
 *
 * DOUBTS
 * - No photo shows the south gallery; its and the east gallery's details repeat the north one.
 * - No photo shows the upper north nave wall: it has buttresses but no windows.
 * - The scaffold at the apse, the trees and the statue in the square are left out.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { MARES, MARES_WARM, ROBE, ROBE_LOW, bar, block, course, face, figure, flat, gon, pane, pierced, rect, reveal, write, type Face, type UZ } from './mallorca-llotja'

const LIFT = 0.9 // the square in front, above y = 0
type P2 = [number, number]

function build(detail: boolean) {
  const stone = new Part(), warm = new Part(), tile = new Part(), glass = new Part(), dark = new Part(), shade = new Part()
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
  const pier = (p: Part, F: Face, u0: number, u1: number, prof: UZ[], back = 0) => { // `back` sinks the sides into a corner
    course(p, F, u0, u1, prof)
    for (let i = 0; i + 1 < prof.length; i++) {
      const [d0, z0] = prof[i], [d1, z1] = prof[i + 1]
      if (z1 - z0 < 1e-6) continue
      p.quad(F(u0, z0, -back), F(u0, z0, d0), F(u0, z1, d1), F(u0, z1, -back)); p.quad(F(u1, z0, d0), F(u1, z0, -back), F(u1, z1, -back), F(u1, z1, d1))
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
  /** Barrel tiles along an eave, a to b with the outside on the right: a row of small round ends. */
  const tiles = (a: V3, b: V3, slope: number, step = 1.8) => {
    if (!detail) return
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = Math.round(L / step), u: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: P2 = [u[1], -u[0]]
    for (let i = 0; i < n; i++) {
      const c = ((i + 0.5) * L) / n, r = step * 0.3, P = (s: number, h: number, d: number): V3 => [a[0] + u[0] * (c + s) + o[0] * d, a[1] + u[1] * (c + s) + o[1] * d, a[2] + h - 0.03 - Math.min(0, d) * slope]
      const f = [P(-r, 0, 0.08), P(r, 0, 0.08), P(0, 0.15, 0.08)], g = [P(-r, 0, -0.9), P(r, 0, -0.9), P(0, 0, -0.9)]
      flat(tile, f)
      for (const k of [1, 2]) tile.quad(f[(k + 1) % 3], f[k], g[k], g[(k + 1) % 3])
    }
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
  const post = (p: Part, x: number, y: number, prof: UZ[], n: number) => { p.loft(prof.map(([r, z]) => gon(x, y, r, z, n))); if (detail) p.cap(gon(x, y, ...prof[prof.length - 1], n), true) }
  /** A rounded lump of carving on a wall: half widths a (along), c (up), b (out). */
  const lump = (p: Part, F: Face, u: number, z: number, d: number, a: number, c: number, b: number) => {
    const n = 5, R = [0, 1].map((k) => circle(u, z, k ? a * 0.55 : a, n, 0, k ? c * 0.55 : c).map(([x, y]) => F(x, y, k ? d + b : d)))
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; p.quad(R[0][i], R[0][j], R[1][j], R[1][i]) }
    flat(p, R[1])
  }
  /** Mouldings round a rectangular tower: outline [out, z]. */
  const belt = (p: Part, x0: number, x1: number, y0: number, y1: number, prof: UZ[]) => p.loft(prof.map(([d, z]) => [[x0 - d, y0 - d, z], [x1 + d, y0 - d, z], [x1 + d, y1 + d, z], [x0 - d, y1 + d, z]] as V3[]))

  /** A tall Gothic window cut through its wall panel: lights under pointed heads, two foiled eyes and one on top. */
  const gothic = (F: Face, u0: number, u1: number, z0: number, z1: number, uc: number, hw: number, foot: number, spring: number, rise: number, lights = 3, deep = 0.4) => {
    const n = detail ? 4 : 2, o = open(uc, hw, foot, spring, rise, n)
    pierced(stone, F, u0, u1, z0, z1, o, 0); reveal(stone, F, o, 0, -deep); pane(glass, F, o, -deep)
    if (!detail) { if (lights > 1) for (const s of [-1, 1]) bar(stone, F, [[uc + (s * hw) / 3, foot], [uc + (s * hw) / 3, spring + rise * 0.55]], 0.14, -deep, -deep + 0.12, false, false); return }
    const a = -deep, b = -deep + 0.16, w = hw * 0.1
    if (lights === 1) return
    const s = hw / lights
    for (let i = 1; i < lights; i++) bar(stone, F, [[uc - hw + 2 * s * i, foot], [uc - hw + 2 * s * i, spring]], w, a, b)
    for (let i = 0; i < lights; i++) bar(stone, F, arc(uc - hw + s * (2 * i + 1), s, spring - s * 0.2, s * 1.15, 2), w * 0.9, a, b)
    for (const q of [-1, 1]) bar(stone, F, circle(uc + q * s * 1.05, spring + rise * 0.42, s * 0.8, 6, Math.PI / 2), w * 0.9, a, b, true)
    bar(stone, F, circle(uc, spring + rise * 0.72, s * 0.62, 5, Math.PI / 2), w * 0.9, a, b, true)
  }

  // ---- the main lines
  const YC = 1.25, YS = -7.8, YN = 10.3, CX = 39.5, HALF = 9.05, EAVE = 28.3, RIDGE = 32
  const CHS = -10.1, CHN = 14.5, CHAP = 13.7, LEDGE = 14.4, STR = 26.5
  const S = face([0, -1], -YS), N = face([0, 1], YN) // u = x on the south side, -x on the north
  const XB = [-13.5, -7, -0.5, 5.9, 12.3, 18.9, 25.5, 32, 38.6]

  /** The band of square attic openings under the eave: one dark strip set back, piers standing in front of it. */
  const attic = (F: Face, u0: number, u1: number, holes: number[], hw = 0.48) => {
    const z0 = 26.8, z1 = 27.65
    if (detail) course(stone, F, u0, u1, [[0, STR - 0.1], [0.14, STR], [0.14, STR + 0.1], [0, STR + 0.18]]); else rect(stone, F, u0, u1, STR - 0.1, STR + 0.18, 0)
    rect(stone, F, u0, u1, STR + 0.18, z0, 0); rect(stone, F, u0, u1, z1, EAVE, 0)
    rect(dark, F, u0, u1, z0, z1, -0.35)
    stone.quad(F(u0, z0, 0), F(u1, z0, 0), F(u1, z0, -0.35), F(u0, z0, -0.35)); stone.quad(F(u0, z1, -0.35), F(u1, z1, -0.35), F(u1, z1, 0), F(u0, z1, 0))
    const e = [u0, ...holes.flatMap((h) => [h - hw, h + hw]), u1]
    for (let i = 0; i < e.length; i += 2) block(stone, F, e[i], e[i + 1], z0, z1, -0.35, 0, 'btu' + (i === 0 ? 'l' : i === e.length - 2 ? 'r' : ''))
  }
  const BUTT = (fine: boolean): UZ[] => fine ? [[2.15, LEDGE - 0.7], [2.15, 24.35], [2.4, 24.5], [2.4, 24.78], [1.75, 25.1], [1.25, 25.7], [1, 26.5], [0.9, 27.75], [0.9, 28.05], [0, 28.2]] : [[2.15, LEDGE - 0.7], [2.15, 24.6], [1.1, 25.9], [0.9, 28.1], [0, 28.15]]
  const finial = (F: Face, u: number, d: number, fine = true) => {
    const c = F(u, 0, d)
    if (detail && fine) { post(stone, c[0], c[1], [[0.24, 27.95], [0.11, 28.6], [0.24, 28.85], [0.02, 29.2]], 5) }
    else if (detail) post(stone, c[0], c[1], [[0.26, 27.95], [0.02, 29.2]], 4)
  }
  const gargoyle = (F: Face, u: number, z: number, d: number) => {
    if (detail) block(stone, F, u - 0.16, u + 0.16, z - 0.36, z, d - 0.1, d + 0.75, 'b')
  }

  // ---- nave: south wall with its tall windows, north wall, buttresses
  const X0 = -19.5
  const bays = (F: Face, sgn: number) => {
    const ed = [X0, ...XB], ord = sgn > 0 ? ed.map((x) => x) : ed.map((x) => -x).reverse()
    const holes: number[] = []
    for (let i = 0; i + 1 < ord.length; i++) {
      const a = ord[i], b = ord[i + 1], x = (sgn * (a + b)) / 2, m = (a + b) / 2, k = ed.findIndex((e, j) => x > e && x < (ed[j + 1] ?? 99))
      const south = sgn > 0
      if (south && ![0, 5].includes(k)) gothic(F, a, b, LEDGE - 0.7, STR - 0.1, m, 0.93, 15.4, 22.5, 1.95)
      else if (south && k === 0) { // no window beside the front tower: a blind arch with a small round light
        const o = circle(-16.2, 20.9, 0.62, 8, TAU / 8)
        holed(stone, F, a, b, LEDGE - 0.7, STR - 0.1, -16.2, 20.9, 0.62, 8, 0, 1.6)
        for (let j = 0; j < 8; j++) { const p = o[j], q = o[(j + 1) % 8]; stone.quad(F(q[0], q[1], 0), F(q[0], q[1], -0.4), F(p[0], p[1], -0.4), F(p[0], p[1], 0)) }
        plate(glass, F, o, -0.4)
        if (detail) bar(stone, F, open(-16.2, 0.95, 16.5, 22.3, 1.8, 4), 0.14, 0, 0.1)
      } else rect(stone, F, a, b, LEDGE - 0.7, STR - 0.1, 0)
      holes.push(...(k === 5 && south ? [m + 2.1] : [m - 1.05, m + 1.05]))
    }
    if (!detail && sgn < 0) rect(stone, F, ord[0], ord[ord.length - 1], STR - 0.1, EAVE, 0); else attic(F, ord[0], ord[ord.length - 1], holes)
    for (const x of XB) {
      if (sgn > 0 && x === 18.9) continue // the bell tower stands here
      const u = sgn * x
      pier(stone, F, u - 0.8, u + 0.8, sgn > 0 || detail ? BUTT(detail && sgn > 0) : [[2.15, LEDGE - 0.7], [2.15, 24.8], [0.9, 28.1], [0, 28.15]]); if (detail || sgn > 0) finial(F, u, 0.62, sgn > 0); if (sgn > 0) gargoyle(F, u, 24.35, 2.15)
    }
  }
  /** A wall panel with a round hole, cut through a square of half side h around it. */
  function holed(p: Part, F: Face, u0: number, u1: number, z0: number, z1: number, uc: number, zc: number, r: number, n: number, d: number, h: number) {
    const c = circle(uc, zc, r, n, TAU / 8), s = circle(0, 0, 1, n, TAU / 8).map(([x, y]) => { const k = h / Math.max(Math.abs(x), Math.abs(y)); return [uc + x * k, zc + y * k] as UZ })
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; p.quad(F(c[i][0], c[i][1], d), F(s[i][0], s[i][1], d), F(s[j][0], s[j][1], d), F(c[j][0], c[j][1], d)) }
    rect(p, F, u0, uc - h, z0, z1, d); rect(p, F, uc + h, u1, z0, z1, d)
    rect(p, F, uc - h, uc + h, z0, zc - h, d); rect(p, F, uc - h, uc + h, zc + h, z1, d)
  }
  bays(S, 1); bays(N, -1)
  rect(stone, S, 38.6, CX, LEDGE - 0.7, EAVE, 0); rect(stone, N, -CX, -38.6, LEDGE - 0.7, EAVE, 0)

  // ---- side chapels: a lower wall in front of the nave with small three-light windows
  const C = face([0, -1], -CHS), CN = face([0, 1], CHN)
  const wx = [-16.8, -10.6, -4.3, 2.1, 8.4]
  const cz: UZ[] = [[0, CHAP - 0.25], [0.12, CHAP - 0.15], [0.12, CHAP], [-(YS - CHS), LEDGE]]
  rect(stone, C, X0, 40.3, 0, 7.2, 0)
  wx.forEach((x, i) => gothic(C, i ? (wx[i - 1] + x) / 2 : X0, i < 4 ? (x + wx[i + 1]) / 2 : 11.6, 7.2, CHAP - 0.25, x, 0.97, 9.6, 11.35, 1.2))
  { // the deep opening beside the tower
    const o = open(13.6, 1, 8.6, 10.6, 1, detail ? 4 : 2); pierced(stone, C, 11.6, 16.2, 7.2, CHAP - 0.25, o, 0); reveal(stone, C, o, 0, -1); pane(dark, C, o, -1)
  }
  rect(stone, C, 16.2, 40.3, 7.2, CHAP - 0.25, 0)
  course(stone, C, X0, 40.3, cz, false)
  rect(stone, CN, -40.3, 19.6, 0, CHAP - 0.25, 0)
  course(stone, CN, -40.3, 19.6, [[0, CHAP - 0.25], [0.12, CHAP - 0.15], [0.12, CHAP], [-(CHN - YN), LEDGE]])
  wall(stone, [40.3, CHS], [40.3, YS], 0, CHAP, LEDGE); wall(stone, [40.3, YN], [40.3, CHN], 0, LEDGE, CHAP)

  // ---- apse: five sides of a decagon
  const A = (k: number): P2 => [Math.cos((k * Math.PI) / 5), Math.sin((k * Math.PI) / 5)]
  const AP = HALF * Math.cos(Math.PI / 10), hs = HALF * Math.sin(Math.PI / 10)
  for (const k of [-2, -1, 0, 1, 2]) {
    const F = face(A(k), AP, CX, YC)
    gothic(F, -hs, hs, 7, STR - 0.1, 0, 0.98, 14.7, 22.1, 2.05)
    attic(F, -hs, hs, [-0.95, 0.95])
    // the passage between the buttresses, on a flat arch
    rect(shade, F, -2.75, 2.75, 7, 11.2, 0.06)
    const w = 2.75, o: UZ[] = [[-2.3, 7], ...Array.from({ length: (detail ? 6 : 2) + 1 }, (_, i) => { const n = detail ? 6 : 2, R = (2.3 ** 2 + 0.85 ** 2) / 1.7, e = Math.asin(2.3 / R), t = -e + (2 * e * i) / n; return [R * Math.sin(t), 9.95 + 0.85 - R + R * Math.cos(t)] as UZ }), [2.3, 7]]
    const G = (u: number, z: number, d: number) => F(u, z, d + 2.2)
    pierced(stone, G, -w, w, 7, 11.35, o, 0); reveal(stone, G, o, 0, -1.4, false)
    stone.quad(F(-w, 11.35, 2.2), F(w, 11.35, 2.2), F(w, 11.35, 0), F(-w, 11.35, 0))
    if (detail) course(stone, G, -w, w, [[0, 11.05], [0.14, 11.15], [0.14, 11.35], [0, 11.36]])
  }
  for (const k of [-1.5, -0.5, 0.5, 1.5]) {
    const F = face([Math.cos((k * Math.PI) / 5), Math.sin((k * Math.PI) / 5)], HALF - 0.05, CX, YC)
    pier(stone, F, -0.65, 0.65, detail ? [[3, 0], [3, 11.8], [3.12, 11.85], [3.12, 12], [2.72, 12.45], [2.72, 17.1], [2.84, 17.15], [2.84, 17.3], [2.4, 17.75], [2.4, 23.2], [2.6, 23.35], [2.6, 23.6], [1.8, 24.1], [1.3, 24.9], [1, 26], [0.9, 28.05], [0, 28.2]] : [[3, 0], [3, 11.9], [2.6, 12.5], [2.4, 23.6], [1.1, 25.2], [0.9, 28.1], [0, 28.15]], 0.4)
    finial(F, 0, 0.62); gargoyle(F, 0, 23.2, 2.4)
  }
  // chapels round the apse: a square one behind the altar, two five-sided and two flat ones with an oval light
  const TOP = 7.7
  const chapel = (k: number, plan: P2[]) => { // plan in (outward, along)
    const n = A(k), P = plan.map(([r, t]) => [CX + n[0] * r - n[1] * t, YC + n[1] * r + n[0] * t] as P2)
    mass(stone, P, 0, TOP, stone, [])
    if (detail) P.forEach((a, i) => { const b = P[(i + 1) % P.length]; if (i === P.length - 1) return; const L = Math.hypot(b[0] - a[0], b[1] - a[1]), F = face([(b[1] - a[1]) / L, -(b[0] - a[0]) / L], 0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); block(stone, F, -L / 2, L / 2, TOP - 0.16, TOP + 0.02, 0, 0.12, 'b') })
    return P
  }
  chapel(0, [[8, -2.15], [13.9, -2.15], [13.9, 2.15], [8, 2.15]])
  { const F = face([1, 0], 13.9, CX, YC); if (detail) { bar(stone, F, [[-1.2, 5.2], [-0.5, 5.2], [-0.5, 6.1], [-1.2, 6.1]], 0.16, 0, 0.17, true) } rect(dark, F, -1.2, -0.5, 5.2, 6.1, 0.08); if (detail) for (const u of [-1.2, 1.2]) block(stone, F, u - 0.12, u + 0.12, 6.7, 6.95, 0, 0.5) }
  for (const k of [-1, 1]) {
    chapel(k, [[8, -2.9], [11.8, -2.9], [13.7, -1.35], [13.7, 1.35], [11.8, 2.9], [8, 2.9]])
    const lancet = (F: Face, hw: number) => { const o = open(0, hw, 2.7, 5.2, hw * 1.35, detail ? 3 : 2); if (detail) bar(stone, F, o, 0.2, 0, 0.17); pane(glass, F, o, 0.07); if (detail) bar(stone, F, [[0, 2.7], [0, 5.2 + hw * 1.1]], 0.1, 0.07, 0.15) }
    lancet(face(A(k), 13.7, CX, YC), 0.85)
    for (const s of [-1, 1]) { // the slanting sides
      const n = A(k), dr = 1.55 / 2.45, dt = (s * 1.9) / 2.45, nn: P2 = [n[0] * dr - n[1] * dt, n[1] * dr + n[0] * dt], r = 12.75, t = s * 2.125
      lancet(face(nn, 0, CX + n[0] * r - n[1] * t, YC + n[1] * r + n[0] * t), 0.6)
    }
  }
  for (const [k, r] of [[-2, 11.9], [2, 13.9]] as P2[]) {
    chapel(k, [[8, -2.9], [r, -2.9], [r, 2.7], [8, 2.7]])
    const F = face(A(k), r, CX, YC), o = circle(0, 4.9, 0.5, 10, 0, 0.78)
    if (detail) bar(stone, F, o, 0.28, 0, 0.17, true)
    plate(glass, F, o, 0.07)
  }
  // the low tiled building along the street behind the chapels
  const YARD: P2[] = [[52.8, 13.5], [51, 13.8], [51.2, 10.5], [52.7, 4], [54, -1.8], [54.7, -2.5], [56.3, -0.4]]
  { const top = [3, 3.66, 3.66, 3.66, 3.66, 3.44, 3]; YARD.forEach((a, i) => { const j = (i + 1) % 7; wall(stone, a, YARD[j], 0, top[i], top[j]) }) }
  roof([[[53, 13.7, 3.2], [50.8, 14, 3.9], [51, 10.5, 3.9], [52.5, 4, 3.9], [53.8, -1.9, 3.9], [54.6, -2.85, 3.7], [56.5, -0.4, 3.2]]], 0.25)
  tiles([56.5, -0.4, 3.2], [53, 13.7, 3.2], 0.3)

  // ---- the great roof
  const ap: V3[] = [-2.5, -1.5, -0.5, 0.5, 1.5, 2.5].map((k) => [CX + (HALF + 0.55) * Math.cos((k * Math.PI) / 5), YC + (HALF + 0.55) * Math.sin((k * Math.PI) / 5), EAVE - 0.05])
  const TIP: V3 = [CX, YC, RIDGE], RW: V3 = [-22.25, YC, RIDGE], e0: V3 = [-19.4, ap[0][1], EAVE - 0.05], e1: V3 = [-19.4, ap[5][1], EAVE - 0.05]
  const g0: V3 = [-22.25, YC - 7.75, RIDGE - 7.75 * (3.75 / 9.6)], g1: V3 = [-22.25, YC + 7.75, g0[2]], h0: V3 = [-19.4, g0[1], g0[2]], h1: V3 = [-19.4, g1[1], g0[2]]
  roof([[g0, h0, e0, ap[0], TIP, RW], [RW, TIP, ap[5], e1, h1, g1], ...[0, 1, 2, 3, 4].map((i) => [ap[i], ap[i + 1], TIP])], 0.28)
  tiles(e0, ap[0], 0.39); tiles(ap[5], e1, 0.39); for (let i = 0; i < 5; i++) tiles(ap[i], ap[i + 1], 0.43)
  if (detail) { // ridge and hips
    for (const [a, b] of [[RW, TIP], ...ap.slice(0, 6).map((p) => [p, TIP])] as [V3, V3][]) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]), s: P2 = [(-(b[1] - a[1]) / L) * 0.2, ((b[0] - a[0]) / L) * 0.2], up = (p: V3, m: number, h: number): V3 => [p[0] + s[0] * m, p[1] + s[1] * m, p[2] + h]; tile.quad(up(a, -1, -0.06), up(b, -1, -0.06), up(b, 0, 0.14), up(a, 0, 0.14)); tile.quad(up(a, 0, 0.14), up(b, 0, 0.14), up(b, 1, -0.06), up(a, 1, -0.06)) }
  }

  // ---- north annexes: the domed chapel with its tiled roof and lantern, two low blocks
  const QA: P2[] = [[-8, 14.5], [2.5, 14.5], [2.5, 21.6], [-8, 22.3]], QM: V3 = [-3.2, 18, 17.6]
  mass(stone, QA, 0, 14.55, null)
  { const ov: V3[] = [[-8.45, 14.4, 14.75], [2.95, 14.4, 14.75], [2.95, 22, 14.75], [-8.45, 22.8, 14.75]]; roof([[ov[0], ov[1], QM], [ov[1], ov[2], QM], [ov[2], ov[3], QM], [ov[3], ov[0], QM]], 0.22); tiles(ov[3], ov[0], 0.5); tiles(ov[2], ov[3], 0.5) }
  stone.loft([gon(QM[0], QM[1], 1.35, 15.6), gon(QM[0], QM[1], 1.35, 18.5)])
  { const a = gon(QM[0], QM[1], 1.7, 18.4), t: V3 = [QM[0], QM[1], 19.7]; roof(a.map((p, i) => [p, a[(i + 1) % 8], t]), 0.14)
    for (let i = 0; i < 8; i += 2) { const F = face([Math.cos((i * TAU) / 8), Math.sin((i * TAU) / 8)], 1.35, QM[0], QM[1]); if (detail) { bar(stone, F, [[-0.28, 17.5], [0.28, 17.5], [0.28, 18.15], [-0.28, 18.15]], 0.12, 0, 0.16, true); rect(glass, F, -0.28, 0.28, 17.5, 18.15, 0.07) } } }
  mass(stone, [[2.5, 14.4], [18.5, 14.4], [18.5, 19.8], [2.5, 21.6]], 0, 11, stone, [0, 3])
  mass(stone, [[18.5, 14.4], [26, 14.4], [26, 18.8], [18.5, 19.8]], 0, 7.4, null, [0, 3])
  roof([[[18.5, 14.5, 8.8], [18.5, 20.1, 7.3], [26.3, 19.1, 7.3], [26.3, 14.5, 8.8]].reverse() as V3[]], 0.2)

  // ---- bell tower
  const T = { x0: 16.1, x1: 19.9, y0: -10.3, y1: -5.9 }, tx = 18, ty = -8.1
  belt(stone, T.x0, T.x1, T.y0, T.y1, [[0, 0], ...[14, 18, 22, 25.8, 29.5].flatMap((z) => detail ? [[0, z - 0.12], [0.13, z], [0.13, z + 0.12], [0, z + 0.24]] as UZ[] : z > 29 ? [[0, z + 0.24]] as UZ[] : [])])
  const tw: [Face, number][] = [[face([0, -1], -T.y0, tx, 0), 1.9], [face([1, 0], T.x1, 0, ty), 2.2], [face([0, 1], T.y1, tx, 0), 1.9], [face([-1, 0], -T.x0, 0, ty), 2.2]]
  for (const [F, h] of tw) {
    const o: UZ[] = open(0, 0.62, 33.9, 35.75, 0.62, detail ? 4 : 1)
    rect(stone, F, -h, h, 29.74, 33.5, 0)
    pierced(stone, F, -h, h, 33.5, 37, o, 0); reveal(stone, F, o, 0, -0.5)
    if (detail) { // the niche is walled up but for a small square light; a little balcony stands before it
      const q: UZ[] = [[-0.3, 34.3], [-0.3, 35.3], [0.3, 35.3], [0.3, 34.3]], B = (u: number, z: number, d: number) => F(u, z, d - 0.5)
      pierced(stone, B, -0.62, 0.62, 33.9, 35.75, q, 0); reveal(stone, B, q, 0, -0.3); pane(dark, B, q, -0.3); pane(stone, B, [[-0.62, 35.75], ...arc(0, 0.62, 35.75, 0.62, 4).slice(1, -1), [0.62, 35.75]], 0)
      course(stone, F, -h, h, [[0, 33.38], [0.13, 33.5], [0.13, 33.62], [0, 33.74]])
      stone.loft([[0.1, 32.7, 0.1], [0.55, 33.35, 0.42], [0.75, 33.6, 0.55], [0.75, 33.75, 0.55]].map(([w, z, d]) => [F(-w, z, 0), F(-w * 0.75, z, d), F(w * 0.75, z, d), F(w, z, 0)] as V3[]))
      flat(stone, [F(-0.75, 33.75, 0), F(-0.56, 33.75, 0.55), F(0.56, 33.75, 0.55), F(0.75, 33.75, 0)])
      block(stone, F, -0.6, 0.6, 34.4, 34.5, 0.42, 0.55, ''); for (const u of [-0.5, -0.17, 0.17, 0.5]) block(stone, F, u - 0.06, u + 0.06, 33.75, 34.4, 0.43, 0.54, 'tu')
      for (const s of [-0.7, 0.7]) { const c = circle(s, 37.95, 0.2, 6); plate(dark, F, c, 0.03); bar(stone, F, c, 0.12, 0, 0.11, true) }
    } else pane(dark, F, o, -0.5)
  }
  belt(stone, T.x0, T.x1, T.y0, T.y1, detail ? [[0, 36.98], [0.15, 37.1], [0.15, 37.25], [0, 37.4], [0, 38.35], [0.12, 38.5], [0.3, 38.95], [0.72, 39.1], [0.72, 39.25]] : [[0, 36.98], [0, 38.35], [0.72, 39.05], [0.72, 39.25]])
  stone.cap([[T.x0 - 0.72, T.y0 - 0.72, 39.25], [T.x1 + 0.72, T.y0 - 0.72, 39.25], [T.x1 + 0.72, T.y1 + 0.72, 39.25], [T.x0 - 0.72, T.y1 + 0.72, 39.25]], true)
  // iron railing
  for (const [F, h] of tw) {
    const w = h + 0.6, d = 0.6
    if (detail) {
      block(dark, F, -w, w, 40.3, 40.4, d - 0.05, d + 0.05, ''); block(dark, F, -w, w, 39.4, 39.46, d - 0.04, d + 0.04, '')
      const n = Math.round(w * 2.6); for (let i = 0; i <= n; i++) { const u = -w + (2 * w * i) / n; block(dark, F, u - 0.035, u + 0.035, 39.25, i === 0 ? 40.55 : 40.3, d - 0.035, d + 0.035, 'tu') }
    } else { block(dark, F, -w, w, 40.25, 40.4, d - 0.06, d + 0.06, 'u'); for (const u of [w]) block(dark, F, u - 0.06, u + 0.06, 39.25, 40.25, d - 0.06, d + 0.06, 'tub') }
  }
  // octagon and dome
  const R8 = 2.22, k8 = R8 * Math.tan(Math.PI / 8)
  for (let i = 0; i < 8; i++) {
    const F = face([Math.cos((i * TAU) / 8), Math.sin((i * TAU) / 8)], R8, tx, ty)
    if (i % 2 && !detail) { rect(stone, F, -k8, k8, 39.25, 42.7, 0); continue }
    const o = open(0, 0.5, 40.6, 41.55, 0.5, detail ? 3 : 1), dp = i % 2 ? 0.14 : 0.45 // the slanting sides are blind
    pierced(stone, F, -k8, k8, 39.25, 42.7, o, 0); reveal(stone, F, o, 0, -dp); pane(i % 2 ? stone : dark, F, o, -dp)
  }
  const dome: UZ[] = detail ? [[2.22, 42.6], [2.36, 42.7], [2.36, 42.82], [2.22, 42.86], [2.14, 43.5], [1.92, 44.2], [1.55, 44.85], [1.1, 45.35], [1.26, 45.42], [1.26, 45.54], [0.95, 45.66], [0.9, 46.3], [0.62, 46.85], [0.38, 47.3], [0.36, 47.55], [0.52, 47.62], [0.5, 47.74], [0.26, 47.95], [0.12, 48.3]] : [[2.22, 42.6], [2.32, 42.75], [2.05, 43.95], [1.1, 45.45], [0.9, 46.3], [0.3, 47.4], [0.1, 48.7]]
  stone.loft(dome.map(([r, z]) => gon(tx, ty, r, z)))
  if (detail) stone.loft([[0.05, 48.2], [0.24, 48.4], [0.24, 48.6], [0.03, 48.8]].map(([r, z]) => gon(tx, ty, r, z, 6)))
  if (detail) for (let i = 0; i < 8; i += 2) { const F = face([Math.cos((i * TAU) / 8), Math.sin((i * TAU) / 8)], 0.93, tx, ty); const c = circle(0, 46, 0.14, 6); plate(dark, F, c, 0.03); bar(stone, F, c, 0.08, 0, 0.1, true) }

  // ---- west front
  const F = face([-1, 0], 22.3, 0, 2.35), UC = 1.07, UP = 1.25, TOPW = 25.5 // u runs from north to south
  const X1 = -22.3, BK = -19.5
  // lower wall with the portal's niche
  const np = detail ? 7 : 3, po = open(UP, 2.7, 0.4, 9.2, 2.7, np)
  pierced(stone, F, -12.35, 12.35, 0, 13.4, po, 0)
  holed(stone, F, -12.35, 12.35, 13.4, TOPW, UC, 18.65, 3.65, detail ? 24 : 16, 0, 5)
  wall(stone, [X1, -10], [BK, -10], 0, 31); wall(stone, [BK, 14.7], [X1, 14.7], 0, TOPW); wall(stone, [BK, YN], [BK, 14.7], 0, TOPW); wall(stone, [BK, -10], [BK, YS], 13, 31)
  // cornice under the gallery, returned on both ends
  belt(stone, X1, BK, -10, 14.7, detail ? [[0, 25.12], [0.12, 25.2], [0.3, 25.4], [0.3, 25.55], [0, 25.62]] : [[0, 25.1], [0.3, 25.4], [0.3, 25.55], [0, 25.62]])
  stone.cap([[X1, 12.7, 25.6], [BK, 12.7, 25.6], [BK, 14.7, 25.6], [X1, 14.7, 25.6]], true)
  { // the short balustrade on the north corner
    const seg = (G: Face, a: number, b: number, m: number) => { block(stone, G, a, b, 26.45, 26.65, -0.35, 0, 'l'); block(stone, G, b - 0.35, b, 25.6, 26.45, -0.35, 0, 't'); block(stone, G, a, a + 0.35, 25.6, 26.45, -0.35, 0, 't'); for (let i = 0; i < m; i++) { const u = a + 0.35 + ((i + 0.5) * (b - a - 0.7)) / m; block(stone, G, u - 0.09, u + 0.09, 25.6, 26.45, -0.27, -0.08, 'tu') } }
    seg(F, -12.35, -10.4, detail ? 5 : 1); seg(face([0, 1], 14.7), 19.5, 22.3, detail ? 7 : 1)
  }
  // gallery and gable
  const zr = (u: number) => RIDGE - 0.03 - Math.abs(u - UC) * 0.385, P7 = [-3, -2, -1, 0, 1, 2, 3].map((k) => UC + 2.12 * k), GL = -7.25, GR = 8.9
  rect(stone, face([1, 0], X1 + 0.12, 0, 0), 8.2, 9.6, 27.9, 28.9, 0)
  P7.forEach((u, i) => {
    const o = open(u, 0.525, detail ? 25.95 : 26.6, 27.83, 0.525, detail ? 4 : 2)
    pierced(stone, F, i ? u - 1.06 : GL, i < 6 ? u + 1.06 : GR, 25.55, 28.9, o, 0); reveal(stone, F, o, 0, -0.55); pane(dark, F, o, -0.55)
    if (u === UC && detail) block(stone, F, u - 0.52, u + 0.52, 25.95, 26.62, -0.4, -0.05, 'blr')
    else if (detail) for (const s of [-0.34, 0, 0.34]) { const c = F(u + s, 0, -0.17); post(stone, c[0], c[1], [[0.07, 25.95], [0.13, 26.2], [0.07, 26.55]], 4) }
    if (detail) { block(stone, F, u - 0.6, u + 0.6, 26.55, 26.72, -0.32, 0.12, ''); if (u === UC) lump(stone, F, u, 26.25, -0.05, 0.36, 0.28, 0.12) }
  })
  if (detail) for (let i = -1; i < 7; i++) { const a = i < 0 ? GL : P7[i] + 0.53, b = i < 6 ? P7[i + 1] - 0.53 : GR; block(stone, F, a, b, 27.62, 27.78, 0, 0.1) }
  flat(stone, [F(GL, 28.9, 0), F(GR, 28.9, 0), F(GR, zr(GR), 0), F(UC, zr(UC), 0), F(GL, zr(GL), 0)])
  bar(stone, F, [[GL - 0.12, zr(GL) - 0.03], [UC, zr(UC) + 0.05], [GR + 0.12, zr(GR) - 0.03]], 0.28, -0.4, 0.2)
  for (const [[a, za], [b, zb]] of [[[GL - 0.12, zr(GL) - 0.03], [UC, zr(UC) + 0.05]], [[UC, zr(UC) + 0.05], [GR + 0.12, zr(GR) - 0.03]]]) stone.quad(F(b, zb - 0.6, -0.4), F(a, za - 0.6, -0.4), F(a, za + 0.15, -0.4), F(b, zb + 0.15, -0.4)) // the coping's back
  { // the sundial
    const c = circle(UC, 29.95, 0.95, detail ? 16 : 8, Math.PI / 8); if (detail) { plate(warm, F, c, 0.07); bar(stone, F, c, 0.2, 0, 0.17, true); for (let i = 0; i <= 6; i++) { const t = Math.PI + (i * Math.PI) / 6; bar(stone, F, [[UC + 0.15 * Math.cos(t), 30.2 + 0.15 * Math.sin(t)], [UC + 0.75 * Math.cos(t), 30.2 + 0.75 * Math.sin(t)]], 0.05, 0.07, 0.13) } }
    else { plate(warm, F, c, 0.1); c.forEach((a, i) => { const b = c[(i + 1) % 8]; warm.quad(F(a[0], a[1], 0), F(b[0], b[1], 0), F(b[0], b[1], 0.1), F(a[0], a[1], 0.1)) }) }
  }
  // the two towers with their saints
  for (const [y0, y1, uo] of [[9.6, 12.75, -8.5], [-10, -6.55, 10.55]]) {
    const u0 = 2.35 - y1, u1 = 2.35 - y0, o = open(uo, 0.5, detail ? 25.95 : 26.6, 27.83, 0.5, detail ? 4 : 2)
    pierced(stone, F, u0, u1, 25.55, 30.7, o, 0); reveal(stone, F, o, 0, -0.55); pane(dark, F, o, -0.55); if (detail) block(stone, F, uo - 0.5, uo + 0.5, 25.95, 26.62, -0.4, -0.05, 'blr')
    if (y0 > 0) { wall(stone, [BK, y1], [X1, y1], 25.5, 30.7); wall(stone, [BK, y0], [BK, y1], 25.5, 30.7) } else wall(stone, [BK, YS], [BK, y1], 27.5, 30.7)
    wall(stone, [X1, y0], [BK, y0], y0 > 0 ? 25.5 : 30.6, 30.7); if (y0 < 0) wall(stone, [BK, y1], [X1, y1], 28, 30.7)
    if (detail) { belt(stone, X1, BK, y0, y1, [[0, 27.6], [0.1, 27.65], [0.1, 27.78], [0, 27.82]]); block(stone, F, uo - 0.6, uo + 0.6, 26.55, 26.72, -0.32, 0.12, ''); lump(stone, F, uo, 26.25, -0.05, 0.34, 0.28, 0.12) }
    belt(stone, X1, BK, y0, y1, detail ? [[0, 30.5], [0.12, 30.6], [0.12, 30.95], [0.2, 31.05], [0.42, 31.4], [0.42, 31.6]] : [[0, 30.55], [0.12, 30.95], [0.42, 31.4], [0.42, 31.6]])
    const cx = (X1 + BK) / 2, cy = (y0 + y1) / 2, rr: V3[] = [[X1 - 0.42, y0 - 0.42, 31.6], [BK + 0.42, y0 - 0.42, 31.6], [BK + 0.42, y1 + 0.42, 31.6], [X1 - 0.42, y1 + 0.42, 31.6]]
    for (let i = 0; i < 4; i++) tile.tri(rr[i], rr[(i + 1) % 4], [cx, cy, 32.05])
    const sx = X1 + 0.75, q = gon(sx, cy, 0.42, 32.15, 4); stone.loft([gon(sx, cy, 0.42, 31.6, 4), q]); stone.cap(q, true)
    figure(warm, [sx, cy, 32.15], [-1, 0], 2.25, detail ? 8 : 4, detail ? ROBE : ROBE_LOW)
  }
  { // small square light on the cloister side of the south tower
    const G = face([0, -1], 10); if (detail) { bar(stone, G, [[-21.25, 26.75], [-20.6, 26.75], [-20.6, 27.45], [-21.25, 27.45]], 0.14, 0, 0.16, true); rect(dark, G, -21.25, -20.6, 26.75, 27.45, 0.07) }
  }

  // ---- the rose
  const ZR = 18.65, nr = detail ? 24 : 16, cone = (p: Part, r0: number, d0: number, r1: number, d1: number, n = nr) => {
    const a = circle(UC, ZR, r0, n, TAU / 8), b = circle(UC, ZR, r1, n, TAU / 8)
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; p.quad(F(a[i][0], a[i][1], d0), F(a[j][0], a[j][1], d0), F(b[j][0], b[j][1], d1), F(b[i][0], b[i][1], d1)) }
  }
  if (detail) { cone(warm, 4.12, 0, 4.0, 0.2); cone(warm, 4.0, 0.2, 3.75, 0.24); cone(warm, 3.75, 0.24, 3.5, 0); cone(warm, 3.65, 0, 3.3, -0.25); cone(warm, 3.3, -0.25, 2.55, -0.85); cone(warm, 2.55, -0.85, 1.72, -0.95) }
  else { cone(warm, 4.12, 0, 3.85, 0.24); cone(warm, 3.85, 0.24, 3.4, -0.1); cone(warm, 3.4, -0.1, 2.5, -0.85); cone(warm, 2.5, -0.85, 1.72, -0.95) }
  plate(glass, F, circle(UC, ZR, 1.72, nr, TAU / 8), -1.15); cone(warm, 1.72, -0.95, 1.7, -1.15)
  const D = (u: number, z: number, d: number) => F(u, z, d - 1.15)
  if (detail) {
    for (let i = 0; i < 32; i++) { const t = (i * TAU) / 32, G: Face = (u, z, d) => { const c = Math.cos(t), s = Math.sin(t); return F(UC + c * z - s * u, ZR + s * z + c * u, d) }; const p0 = G(0.08, 4.32, 0.2), q = [G(-0.24, 4.05, 0.02), G(0.24, 4.05, 0.02), G(0.24, 4.05, 0.26), G(-0.24, 4.05, 0.26)]; for (let j = 0; j < 4; j++) warm.tri(p0, q[j], q[(j + 1) % 4]) }
    for (let i = 0; i < 24; i++) { // carved panels in the splay
      const t = ((i + 0.5) * TAU) / 24, c = Math.cos(t), s = Math.sin(t), P = (r: number, w: number, h: number): V3 => { const k = (3.3 - r) / 0.75; return F(UC + c * r - s * w, ZR + s * r + c * w, -0.25 - 0.6 * k + h) }
      const q = [P(3.2, -0.12, 0.13), P(3.2, 0.12, 0.13), P(2.68, 0.1, 0.13), P(2.68, -0.1, 0.13)], g = [P(3.25, -0.19, -0.02), P(3.25, 0.19, -0.02), P(2.63, 0.15, -0.02), P(2.63, -0.15, -0.02)]
      warm.quad(q[0], q[1], q[2], q[3]); for (let j = 0; j < 4; j++) { const k = (j + 1) % 4; warm.quad(g[k], q[k], q[j], g[j]) }
    }
    const M = (u: number, z: number, d: number) => F(u, z, d - 0.95)
    for (let i = 0; i < 8; i++) { // discs and cartouches in the blind band
      const t = (i * TAU) / 8, u = UC + 2.12 * Math.cos(t), z = ZR + 2.12 * Math.sin(t); bar(warm, M, circle(u, z, 0.32, 6, t), 0.1, 0, 0.13, true)
    }
    bar(warm, D, circle(UC, ZR, 1.6, 16), 0.16, 0, 0.24, true); bar(warm, D, circle(UC, ZR, 0.78, 10), 0.14, 0, 0.2, true)
    for (let i = 0; i < 8; i++) { const t = (i * TAU) / 8, r = i % 2 ? 0.26 : 0.36; bar(warm, D, circle(UC + 1.18 * Math.cos(t), ZR + 1.18 * Math.sin(t), r, i % 2 ? 5 : 8, t), 0.11, 0, 0.18, true); const e = t + TAU / 16; bar(warm, D, [[UC + 0.18 * Math.cos(e), ZR + 0.18 * Math.sin(e)], [UC + 0.75 * Math.cos(e), ZR + 0.75 * Math.sin(e)]], 0.12, 0, 0.16) }
    lump(warm, D, UC, ZR, 0, 0.24, 0.24, 0.2)
  } else { bar(warm, D, circle(UC, ZR, 0.85, 8), 0.24, 0, 0.12, true, false); for (let i = 0; i < 8; i++) { const t = (i * TAU) / 8; bar(warm, D, [[UC + 0.9 * Math.cos(t), ZR + 0.9 * Math.sin(t)], [UC + 1.7 * Math.cos(t), ZR + 1.7 * Math.sin(t)]], 0.2, 0, 0.12, false, false) } }
  // the eagle on top
  if (detail) { block(warm, F, UC - 0.22, UC + 0.22, 22.65, 23, 0, 0.4); figure(warm, F(UC, 23, 0.2), [-1, 0], 0.95, 6, [[0, 0.16, 0.13], [0.3, 0.26, 0.17], [0.65, 0.24, 0.16], [0.82, 0.1, 0.1]]) }
  else pier(warm, F, UC - 0.2, UC + 0.2, [[0.3, 22.6], [0.3, 23.5], [0.02, 23.9]])

  // ---- the portal
  const BACK = -1.5
  reveal(warm, F, po, 0, BACK, false)
  { // back wall with the door, slanting sides with a saint in a niche, the ledge above them, the relief
    const B: Face = (u, z, d) => F(u, z, d + BACK), dr: UZ[] = [[UP - 1.64, 0.4], [UP - 1.64, 5.5], [UP - 1.2, 5.5], [UP - 1.2, 6.04], [UP + 1.2, 6.04], [UP + 1.2, 5.5], [UP + 1.64, 5.5], [UP + 1.64, 0.4]]
    const half = (o: UZ[]) => { rect(warm, B, UP - 1.9, o[0][0], 0.4, 6.6, 0); rect(warm, B, o[7][0], UP + 1.9, 0.4, 6.6, 0); rect(warm, B, o[0][0], o[2][0], 5.5, 6.6, 0); rect(warm, B, o[2][0], o[4][0], 6.04, 6.6, 0); rect(warm, B, o[4][0], o[7][0], 5.5, 6.6, 0) }
    half(dr); reveal(warm, B, dr, 0, -0.3, false); rect(dark, B, UP - 1.64, UP + 1.64, 0.4, 6.04, -0.3)
    if (detail) { bar(dark, B, [[UP, 0.4], [UP, 6]], 0.09, -0.3, -0.2); for (const s of [-1, 1]) for (const [a, b] of [[0.7, 2.4], [2.7, 5.2]]) bar(dark, B, [[UP + s * 0.2, a], [UP + s * 1.45, a], [UP + s * 1.45, b], [UP + s * 0.2, b]], 0.09, -0.3, -0.22, true) }
    for (const s of [-1, 1]) {
      const f = F(UP + s * 2.7, 0, 0), b = F(UP + s * 1.75, 0, BACK), A0: P2 = s < 0 ? [f[0], f[1]] : [b[0], b[1]], A1: P2 = s < 0 ? [b[0], b[1]] : [f[0], f[1]]
      const L = Math.hypot(A1[0] - A0[0], A1[1] - A0[1]), n: P2 = [(A1[1] - A0[1]) / L, -(A1[0] - A0[0]) / L], J = face(n, 0, (A0[0] + A1[0]) / 2, (A0[1] + A1[1]) / 2)
      if (detail) {
        const o = open(0, 0.48, 2.2, 4.6, 0.48, 4); pierced(warm, J, -L / 2, L / 2, 0.4, 6.6, o, 0); reveal(warm, J, o, 0, -0.35); pane(warm, J, o, -0.35)
        bar(warm, J, arc(0, 0.62, 4.6, 0.62, 4), 0.14, 0, 0.12); block(warm, J, -0.5, 0.5, 1.75, 2.2, 0, 0.3, 'b'); figure(warm, J(0, 2.2, 0.02), n, 2.1, 6, ROBE)
      } else rect(warm, J, -L / 2, L / 2, 0.4, 6.6, 0)
    }
    // the ledge over the door, curving inward
    const lg: UZ[] = [[UP - 2.7, 0.35], [UP - 1.9, -0.75], [UP - 0.8, -1.1], [UP + 0.8, -1.1], [UP + 1.9, -0.75], [UP + 2.7, 0.35]]
    for (let i = 0; i < 5; i++) { const a = lg[i], b = lg[i + 1], q = (p: UZ, z: number, o: number): V3 => F(p[0], z, p[1] + o); warm.quad(q(a, 6.5, 0), q(b, 6.5, 0), q(b, 7.15, 0), q(a, 7.15, 0)); if (detail) { warm.quad(q(a, 7.15, 0), q(b, 7.15, 0), q(b, 7.25, 0.2), q(a, 7.25, 0.2)); warm.quad(q(a, 7.25, 0.2), q(b, 7.25, 0.2), q(b, 7.43, 0.2), q(a, 7.43, 0.2)) } else warm.quad(q(a, 7.15, 0), q(b, 7.15, 0), q(b, 7.43, 0.2), q(a, 7.43, 0.2)) }
    flat(warm, lg.map(([u, d]) => F(u, 7.43, d + 0.2)).concat([F(UP + 2.7, 7.43, BACK), F(UP - 2.7, 7.43, BACK)])); flat(warm, [F(UP - 2.7, 6.5, BACK), F(UP + 2.7, 6.5, BACK), ...lg.slice().reverse().map(([u, d]) => F(u, 6.5, d))])
    const up = open(UP, 2.7, 7.4, 9.2, 2.7, np); pane(warm, B, up, 0)
    const ry = detail ? 13 : 5 // rays round the Virgin
    for (let i = 0; i < ry; i++) { const t = (Math.PI * (i + 0.5)) / ry, c = Math.cos(t), s = Math.sin(t), r0 = detail ? 0.9 : 0.8, r1 = 2.6, P = (r: number, w: number, d: number) => B(UP + c * r - s * w, 9.2 + s * r + c * w, d), a = P(r0, 0, 0.12), k = P(r1, 0, 0.4), l = P(r1, 0.24, 0), m = P(r1, -0.24, 0); warm.tri(a, k, l); warm.tri(a, m, k); warm.tri(m, l, k) }
    figure(warm, B(UP, 7.45, 0.55), [-1, 0], 2.7, detail ? 10 : 5, detail ? [[0, 0.24, 0.16], [0.25, 0.2, 0.16], [0.5, 0.19, 0.12], [0.7, 0.16, 0.11], [0.85, 0.06, 0.05]] : ROBE_LOW)
    for (const s of [-1, 1]) if (detail) { figure(warm, B(UP + s * 1.35, 7.45, 0.5), [-1, 0], 1.75, 6, ROBE); { lump(warm, B, UP + s * 0.75, 8.1, 0, 0.35, 0.5, 0.5); lump(warm, B, UP + s * 2.15, 8, 0, 0.3, 0.55, 0.45); lump(warm, B, UP + s * 1, 10.1, 0, 0.35, 0.26, 0.4) } }
  }
  for (const s of [-1, 1]) {
    const U = (a: number, b: number): P2 => s < 0 ? [UP - b, UP - a] : [UP + a, UP + b]
    const box = (a: number, b: number, z0: number, z1: number, d: number, o = 'b') => { const [p, q] = U(a, b); block(warm, F, p, q, z0, z1, 0, d, o) }
    if (detail) box(2.7, 3.95, 2.08, 9.65, 0.1, 'btu'); box(2.7, 4.35, 0, 2.08, 1.1); if (detail) { box(2.62, 4.45, 1.9, 2.1, 1.22); box(2.62, 4.45, 0, 0.35, 1.22) }
    // twisted column
    const c = F(UP + s * 3.3, 0, 0.6)
    if (detail) {
      const m = 7, rg = Array.from({ length: m + 1 }, (_, i) => { const t = i / m, g = gon(c[0], c[1], 0.27, 2.45 + 3.45 * t, 6); return g.map((p, j) => { const a = ((j + 0.5) * TAU) / 6 + t * 2.4 * s, r = j % 2 ? 0.34 : 0.25; return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), p[2]] as V3 }) })
      warm.loft(rg); post(warm, c[0], c[1], [[0.42, 2.08], [0.42, 2.25], [0.3, 2.46]], 8); post(warm, c[0], c[1], [[0.28, 5.85], [0.34, 6.05], [0.32, 6.2], [0.48, 6.5]], 8)
      pier(warm, F, UP + s * 4.12 - 0.26, UP + s * 4.12 + 0.26, [[0.22, 2.08], [0.22, 9.7], [0, 10.4]])
      ;[[4.2, 2.65, 0.42, 0.5], [4.05, 3.6, 0.24, 0.5], [4.2, 4.7, 0.34, 0.6], [4.05, 5.75, 0.26, 0.45], [4.35, 6.85, 0.42, 0.42], [4.15, 7.75, 0.3, 0.5], [4.2, 8.8, 0.34, 0.55]].forEach(([a, z, b, c]) => lump(warm, F, UP + s * a, z, 0, b, c, 0.4))
    } else { post(warm, c[0], c[1], [[0.32, 2.08], [0.3, 6]], 5); post(warm, c[0], c[1], [[0.3, 6], [0.5, 6.5]], 5); pier(warm, F, UP + s * 4.05 - 0.3, UP + s * 4.05 + 0.3, [[0.3, 2.08], [0.3, 9.6], [0, 10.2]]) }
    box(2.72, 3.95, 6.5, 7.2, 1.05, 'b'); box(2.62, 4.05, 7.2, 7.43, 1.2, 'b')
    figure(warm, F(UP + s * 3.3, 7.43, 0.65), [-1, 0], 2.25, detail ? 8 : 4, detail ? ROBE : ROBE_LOW)
    box(2.72, 3.95, 9.65, 10, 0.95, 'b')
    if (detail) { figure(warm, F(UP + s * 3.2, 10, 0.5), [-1, 0], 1.35, 6, ROBE); figure(warm, F(UP + s * 2.5, 7.43, 0.05), [-1, 0], 1.9, 6, ROBE) } 
  }
  { // the round hood with its putti and scalloped edge
    const a = arc(UP, 2.84, 9.2, 2.84, np), b = arc(UP, 3.55, 9.7, 2.8, np)
    if (detail) { bar(warm, F, a, 0.34, -0.1, 0.34); bar(warm, F, b, 0.3, 0, 0.5); const m = arc(UP, 3.2, 9.6, 2.78, 9); m.slice(2, -2).forEach(([u, z], i) => { if (i % 2 === 0) lump(warm, F, u, z, 0.2, 0.26, 0.26, 0.32) }) }
    else bar(warm, F, arc(UP, 3.2, 9.5, 2.75, np), 0.9, -0.05, 0.4)
    lump(warm, F, UP, 12.35, 0.3, 0.35, 0.4, 0.35)
    // Saint George on horseback over the dragon
    block(warm, F, UP - 1.05, UP + 1.05, 12.6, 12.85, 0, 0.95, 'b')
    const H = (u: number, z: number, d: number) => F(UP + u, z, d)
    const body = (pts: [number, number, number, number][], w: number) => { const r = pts.map(([u, z, h, d]) => Array.from({ length: detail ? 6 : 4 }, (_, i) => { const t = (i * TAU) / (detail ? 6 : 4), n = pts.indexOf(pts.find((p) => p[0] === u && p[1] === z)!), q = pts[Math.min(n + 1, pts.length - 1)], o = pts[Math.max(n - 1, 0)], l = Math.hypot(q[0] - o[0], q[1] - o[1]) || 1; return H(u - ((q[1] - o[1]) / l) * h * Math.cos(t), z + ((q[0] - o[0]) / l) * h * Math.cos(t), d + w * (h / pts[1][2]) * Math.sin(t)) })); warm.loft(r); warm.cap(r[0], false); warm.cap(r[r.length - 1], true) }
    body([[-0.85, 13.75, 0.2, 0.5], [-0.6, 13.85, 0.32, 0.5], [0, 13.85, 0.3, 0.5], [0.45, 14.05, 0.32, 0.5], [0.72, 14.5, 0.2, 0.5], [0.85, 14.8, 0.15, 0.5], [1.15, 14.6, 0.1, 0.5]].filter((_, i) => detail || ![1, 2, 4].includes(i)) as [number, number, number, number][], 0.27)
    if (detail) { for (const [p, q, r] of [[[-0.7, 13.7], [-0.8, 13.3], [-0.65, 12.85]], [[-0.5, 13.65], [-0.45, 13.3], [-0.55, 12.85]], [[0.45, 13.9], [0.8, 13.7], [0.75, 13.35]], [[0.5, 14], [0.95, 13.95], [1, 13.6]]] as [UZ, UZ, UZ][]) rod(warm, [H(p[0], p[1], 0.5), H(q[0], q[1], 0.5), H(r[0], r[1], 0.5)], 0.15); body([[-0.7, 12.95, 0.1, 0.55], [0, 13.05, 0.22, 0.55], [0.7, 13.1, 0.2, 0.55], [1, 13.35, 0.08, 0.55]], 0.25); rod(warm, [H(-0.25, 15.9, 0.55), H(0.75, 13.2, 0.55)], 0.06) }
    else block(warm, F, UP - 0.7, UP + 0.6, 12.85, 13.6, 0.35, 0.65, 'ut')
    figure(warm, H(-0.05, 14.05, 0.5), [-1, 0], 1.6, detail ? 8 : 4, detail ? ROBE : ROBE_LOW)
  }
  // steps, and the oval tablet beside the door
  block(stone, F, UP - 4.6, UP + 4.6, -LIFT, 0.2, 0, 1.75, 'b'); block(stone, F, UP - 3, UP + 3, 0.2, 0.4, -2, 1.4, 'bu')
  { const o = circle(6.65, 4.55, 0.42, detail ? 12 : 6, Math.PI / 6, 0.75); if (detail) { bar(warm, F, o, 0.24, 0, 0.18, true); lump(warm, F, 6.65, 5.6, 0, 0.35, 0.25, 0.2) } plate(stone, F, o, 0.09); o.forEach((a, i) => { const b = o[(i + 1) % o.length]; stone.quad(F(a[0], a[1], 0), F(b[0], b[1], 0), F(b[0], b[1], 0.09), F(a[0], a[1], 0.09)) }) }

  // ---- the house between the front and the school: two Renaissance windows
  const HS: P2[] = [[-28.2, -9.1], [-25.5, -17.4], [-22.3, -16.4], [-22.3, -9.9]]
  mass(stone, HS, 0, 9.5, stone, [1, 2]); for (const i of [1, 2]) { wall(shade, HS[i], HS[(i + 1) % 4], 0, 6.2); wall(stone, HS[i], HS[(i + 1) % 4], 6.2, 9.5) }
  const HF: [P2, P2, number][] = [[HS[0], HS[1], 0.3], [HS[3], HS[0], 0]]
  for (const [a, b, off] of HF) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), G = face([(b[1] - a[1]) / L, -(b[0] - a[0]) / L], 0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
    const o: UZ[] = [[off - 0.62, 5.2], [off - 0.62, 7.3], [off + 0.62, 7.3], [off + 0.62, 5.2]]
    if (detail) { bar(stone, G, o, 0.26, 0, 0.17, true); bar(stone, G, [[off, 5.2], [off, 7.3]], 0.14, 0.05, 0.14); bar(stone, G, [[off - 0.6, 6.6], [off + 0.6, 6.6]], 0.14, 0.05, 0.14); block(stone, G, off - 1.05, off + 1.05, 7.75, 7.95, 0, 0.36); block(stone, G, off - 1, off + 1, 4.8, 5, 0, 0.32); course(stone, G, -L / 2, L / 2, [[0, 9.2], [0.16, 9.3], [0.16, 9.5], [0, 9.51]], true) }
    pane(glass, G, o, 0.06)
  }

  // ---- cloister: four galleries round the garden, two storeys high but for the west one
  const G: P2[] = [[-8.1, -51], [20.9, -41.5], [12, -14.2], [-20, -14.3]] // garden corners: SW, SE, NE, NW
  const O: P2[] = [[-11.6, -57.2], [28.1, -44.4], [17.2, CHS - 0.1], [-22.3, CHS - 0.1]]
  const gallery = (a: P2, b: P2, oa: P2, ob: P2, n: number) => { // a to b along the garden, the garden on the right
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), H = face([(b[1] - a[1]) / L, -(b[0] - a[0]) / L], 0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
    const m = detail ? n : Math.round(n / 3), w = L / m, h = L / 2, t = 0.34
    course(stone, H, -h, h, detail ? [[0, 0], [0, 0.88], [0.08, 0.92], [0.08, 1], [-t, 1], [-t, 0]] : [[0, 0], [0, 1], [-t, 1], [-t, 0]])
    for (let i = 0; i < m; i++) {
      const u0 = -h + i * w, u = u0 + w / 2
      // the lobed arch
      const k = w / 2 - 0.08, o: UZ[] = detail ? [[-1, 3.5], [-1, 3.5], [-0.66, 3.7], [-0.66, 3.95], [-0.28, 4.06], [0, 4.4]].map(([x, z]) => [u + x * k, z] as UZ) : [[u - k, 3.5], [u - k, 3.5], [u, 4.4]]
      const full = [...o, ...o.slice(0, -1).reverse().map(([x, z]) => [2 * u - x, z] as UZ)]
      pierced(stone, H, u0, u0 + w, 3.5, 4.55, full, 0); if (detail) reveal(stone, H, full, 0, -0.24, false)
      const f = H(u0, 0, -0.12)
      if (i === 0) block(stone, H, -h, -h + 0.22, 1, 4.55, -t, 0, 'btu'); else if (detail) { post(stone, f[0], f[1], [[0.16, 1], [0.085, 1.25], [0.08, 3.18], [0.17, 3.5]], 4) } else post(stone, f[0], f[1], [[0.15, 1], [0.16, 3.6]], 3)
    }
    block(stone, H, h - 0.22, h, 1, 4.55, -t, 0, 'btu')
    stone.quad(H(h, 4.42, -0.24), H(-h, 4.42, -0.24), H(-h, 6.05, -0.24), H(h, 6.05, -0.24)) // the inside of the front wall
    course(stone, H, -h, h, detail ? [[0, 4.55], [0.1, 4.62], [0.1, 4.72], [0, 4.76], [0, 5.92], [0.08, 5.97], [0.08, 6.07], [-0.24, 6.07]] : [[0, 4.55], [0, 6.07], [-0.24, 6.07]])
    // upper columns
    const q = Math.round(L / (detail ? 2 : 6))
    for (let i = 0; i <= q; i++) { const f = H(-h + (L * i) / q, 0, -0.12); if (i === 0 || i === q) { const c = H(-h + (i ? L - 0.2 : 0.2), 0, -0.12); post(stone, c[0], c[1], [[0.18, 6.05], [0.18, 7.6]], 4) } else post(stone, f[0], f[1], detail ? [[0.18, 6.05], [0.11, 6.25], [0.1, 7.2], [0.2, 7.5]] : [[0.15, 6.05], [0.16, 7.5]], detail ? 4 : 3) }
    block(stone, H, -h, h, 7.5, 7.66, -0.3, 0.06, 'b')
    // back wall and the upper floor
    wall(shade, oa, ob, 0, 8.84); wall(stone, ob, oa, 0, 8.84)
    flat(stone, [[a[0], a[1], 6], [b[0], b[1], 6], [ob[0], ob[1], 6], [oa[0], oa[1], 6]]); flat(shade, [[oa[0], oa[1], 4.7], [ob[0], ob[1], 4.7], [b[0], b[1], 4.7], [a[0], a[1], 4.7]])
    return H
  }
  const sh = (a: P2, o: P2, d: number): P2 => { const l = Math.hypot(a[0] - o[0], a[1] - o[1]); return [a[0] + ((a[0] - o[0]) / l) * d, a[1] + ((a[1] - o[1]) / l) * d] }
  // seen from the garden the walls run clockwise: north from east to west, east from south to north, south from west to east
  gallery(G[1], G[0], O[1], O[0], 25); gallery(G[2], G[1], O[2], O[1], 24); gallery(G[3], G[2], O[3], O[2], 27)
  const ev = (i: number, z: number): V3 => { const p = i === 0 ? [-12.93, -52.1] as P2 : i === 3 ? [G[3][0], G[3][1] - 0.55] as P2 : sh(G[i], O[i], 0.75); return [p[0], p[1], z] }, up = (i: number): V3 => [O[i][0], O[i][1], 9.05]
  const E = [0, 1, 2, 3].map((i) => ev(i, 7.75))
  roof([[E[1], E[0], up(0), up(1)], [E[2], E[1], up(1), up(2)], [[-22.3, E[3][1], 7.75], E[2], up(2), up(3)] as V3[]], 0.2)
  tiles(E[1], E[0], 0.25); tiles(E[2], E[1], 0.25); tiles([-22.3, E[3][1], 7.75], E[2], 0.3)
  wall(stone, [-22.3, -10.1], [-22.3, -14.3], 0, 8.84, 7.7); wall(stone, [-22.3, -14.3], G[3], 0, 7.6) // the closed ends toward the west gallery
  wall(stone, [-13.1, -52.65], O[0], 0, 7.7, 8.84); wall(shade, O[0], [-13.1, -52.65], 0, 8.84, 7.7); wall(shade, [-22.2, -14.3], [-22.2, -10.1], 0, 7.7, 8.84); wall(stone, G[0], [-13.1, -52.65], 0, 7.6)
  { // west gallery: plain pointed arches under one lean-to roof
    const a = G[3], b = G[0], L = Math.hypot(b[0] - a[0], b[1] - a[1]), H = face([(a[1] - b[1]) / L, (b[0] - a[0]) / L], 0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2), h = L / 2, n = detail ? 20 : 8, w = L / n
    course(stone, H, -h, h, [[0, 0], [0, 1], [-0.34, 1], [-0.34, 0]])
    for (let i = 0; i < n; i++) {
      const u0 = -h + i * w, u = u0 + w / 2, o = (detail ? open(u, w / 2 - 0.12, 3.1, 3.1, 1.15, 3) : [[u - w / 2 + 0.15, 3.1], [u - w / 2 + 0.15, 3.1], [u, 4.3], [u + w / 2 - 0.15, 3.1], [u + w / 2 - 0.15, 3.1]] as UZ[])
      pierced(stone, H, u0, u0 + w, 3.1, 4.75, o, 0); if (detail) reveal(stone, H, o, 0, -0.3, false)
      const f = H(u0, 0, -0.15); if (i) post(stone, f[0], f[1], detail ? [[0.2, 1], [0.12, 1.3], [0.11, 2.8], [0.22, 3.1]] : [[0.18, 1], [0.18, 3.1]], detail ? 5 : 3)
    }
    stone.quad(H(h, 4.2, -0.3), H(-h, 4.2, -0.3), H(-h, 4.75, -0.3), H(h, 4.75, -0.3))
    const o0: P2 = [-25.6, -16.4], o1: P2 = [-12.75, -53.1]
    wall(stone, o0, o1, 0, 6.12); wall(shade, o1, o0, 0, 6.12)
    const e0 = H(-h - 0, 4.7, 0.5), e1 = H(h, 4.7, 0.5), lo = H(-h, 0, 0)[1] > H(h, 0, 0)[1]
    const nn = lo ? e0 : e1, ss = lo ? e1 : e0
    roof([[nn, [-25.9, -14.3, 6.3], [o0[0], o0[1], 6.3], [o1[0], o1[1], 6.3], ss].reverse() as V3[]], 0.18)
    tiles(ss, nn, 0.27)
  }
  if (detail) { // the well with its iron arch
    const x = 4.4, y = -35.5; stone.loft([gon(x, y, 0.9, 0), gon(x, y, 0.9, 0.85), gon(x, y, 1, 0.9), gon(x, y, 1, 1.02), gon(x, y, 0.62, 1.02), gon(x, y, 0.62, 0.7)]); dark.cap(gon(x, y, 0.62, 0.7), true)
    for (let i = 0; i < 4; i++) { const t = (i * TAU) / 4 + 0.5, P = (r: number, z: number): V3 => [x + r * Math.cos(t), y + r * Math.sin(t), z]; rod(dark, [P(1.15, 0), P(1.15, 2.6), P(0.85, 3), P(0.3, 3.3), P(0.05, 3.8)], 0.07) }
  }
  const parts = { stone, warm, tile, glass, dark, shade }
  for (const p of Object.values(parts)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] = p.pos[i] > 1e-6 ? p.pos[i] + LIFT : Math.max(0, p.pos[i] + LIFT) * (p.pos[i] < 0 ? 1 : 0)
  return parts
}

/** Lamps in the square wash the front from below; the rest stays dim. */
const lit = (p: V3, n: V3) => {
  if (p[0] > -20.5 || n[2] > 0.7) return 0
  return Math.max(0.12, 0.95 - p[2] / 38) // a straight fade with height, so the big wall shows no seams
}

if (import.meta.main) {
  const close = !process.argv.includes('--fast')
  for (const detail of [false, true]) {
    const p = build(detail)
    write('mallorca-sant-francesc', `mallorca-sant-francesc${detail ? '.detail' : ''}.glb`, [
      { part: p.stone, material: { ...MARES, floodlight: lit } }, { part: p.warm, material: { ...MARES_WARM, floodlight: lit } },
      { part: p.tile, material: finish('tile', 0xc0a288) }, { part: p.glass, material: PALETTE.window },
      { part: p.dark, material: finish('dark-green', 0x3f4c46) }, { part: p.shade, material: finish('shade', 0x96866f) },
    ], detail ? 38000 : 8000, detail ? 1498000 : 249500, close)
  }
}
