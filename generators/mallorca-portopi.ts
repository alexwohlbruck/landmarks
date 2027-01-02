/**
 * Far de Portopí (Torre de Senyals), Palma: the medieval signal tower at the mouth of Porto Pi, a lighthouse since 1617
 * and one of the oldest still at work. A square crenellated tower of the 13th to 15th century, a second square storey
 * whose corners are cut back to an octagon, a gallery, a small crenellated octagon and a silver lantern. The keepers'
 * house (now the lighthouse exhibition) is built against its south-west side, over a terrace wall on the quay.
 *
 * Shapes come from mallorca-bellver.ts: merge that first. The stone is the one of Bellver and Sant Carles.
 * Frame: +x is the tower's south-east face, +y its north-east face to the harbour; the origin is the tower's centre;
 * bearing 30. Heights are metres above the quay.
 *
 * SOURCES
 * - OSM way/218840678 (tower, height 38) and way/218840680 (house), ODbL. The tower is drawn about 6 m too far south-east.
 * - Spanish cadastre, INSPIRE building parts (Dirección General del Catastro): plan of tower, house and yard annex.
 *   http://www.catastro.hacienda.gob.es/webinspire/index.html
 * - SITIBSA topographic map 1:5000, 2010 flight (CC BY 4.0 SITIBSA): same place as the cadastre; outline of the terraces;
 *   retaining wall Z 8.08. https://ideib.caib.es/geoserveis/rest/services/public/GOIB_MTIB5m2010_Ma/MapServer
 * - PNOA aerial (CC BY 4.0 scne.es): roof of the house, annex. https://www.ign.es/wms-inspire/pnoa-ma
 * - Ports de Balears, https://farsdebalears.com/es/faro/faro-de-portopi : light 41 m above the sea, tower 38 m.
 * - Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *   "Torre de Senyales - Porto Pi - Palma de Mallorca.jpg", from the north: Javier Perez Montes, CC BY-SA 4.0
 *   "El faro (34120556466).jpg", from the east: candi, CC BY 2.0
 *   "Faro de Porto Pi.jpg", from the north-west: Aureliano, CC BY-SA 2.0
 *   "Torre de Porto Pi 2018.jpg", from the east: Olaf Meister, CC BY-SA 4.0
 *   "Torre de Senyals de Porto Pi - RI-5I-0004926 -.JPG", from the fort in the south: Beaudroit, CC BY-SA 4.0
 *   "Torre de Paraires i torre de Portopí.JPG", from the south: Chixoy, CC BY-SA 4.0
 *   "Torre de Senyals de Porto Pi (1).JPG", from the north: FlipperKing, CC BY-SA 4.0
 *   "Faro de Porto Pi Palma de Mallorca.jpg", at night (the tower dark, the lantern lit): Michele Kerstholt, CC BY-SA 4.0
 *
 * NUMBERS
 * - Published: light 41 m above the sea; the quay is 2.4 m up, so the lantern's middle is 38.6 here.
 * - Measured: plan of house and terraces (cadastre, survey), to about 0.5 m.
 * - Measured from photos: cameras of the north and east photos solved against that plan. With the scale left free the
 *   light comes out at 39.8, 3% off. Tower 7.1 m square (the 8.1 to 9.2 m of cadastre and survey are its overhanging
 *   parapet), stages, openings and merlons to 0.2 m; house to 0.5 m.
 * - Estimated: depth of parapets, pitch of roofs, thickness of walls, the annex and its stair (seen from one side).
 * - Left out: stays and aerials, lamps, the car shelters on the quay (separate structures), planting; in the low
 *   model also the two signal yards and masts, the gallery rail, window surrounds.
 *
 * DOUBTS: the ground floor of the house's road side and the yard behind the annex show in no photo.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { V, lathe, prism, quad, save, setBase, sheet, tri, type P2 } from './mallorca-bellver'

type B = { stone: Part; plaster: Part; tile: Part; silver: Part; dark: Part; glass: Part; light: Part; D: boolean }
type Hole = { s: number; z: number; w: number; h: number; arch?: boolean; deep?: number; frame?: boolean; fill?: Part }

const A = 3.55, T = 2.65 // half width of the tower and of its second stage, which is also the octagon's apothem
const Z_CORBEL = 18.6, Z_WALK = 21.15, Z_EAVE = 29.7, Z_BROACH = 30.75, Z_CORDON = 34.2, Z_GALLERY = 35
const Z_TOP = 37.4 // floor of the lantern
const K8 = Math.tan(Math.PI / 8)
const Z_YARD = 5.5, Z_TERRACE = 3.6

const norm = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
/** A plane through a and b, seen from outside with a on the left: s from the middle to the right, z, d outwards. */
export function plane(a: P2, b: P2) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), u: P2 = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], n: P2 = [u[1], -u[0]], m: P2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
  const at = (d: number) => (s: number, z: number) => V(m[0] + u[0] * s + n[0] * d, m[1] + u[1] * s + n[1] * d, z)
  return { l, u, n, m, at, N: [n[0], n[1], 0] as V3 }
}
export type Plane = ReturnType<typeof plane>
/** The faces round an outline between two depths; `inward` for the jambs of an opening. */
export function rim(p: Part, q: P2[], P: Plane, d0: number, d1: number, inward: boolean, open = false) {
  let ar = 0
  q.forEach((a, i) => { const b = q[(i + 1) % q.length]; ar += a[0] * b[1] - b[0] * a[1] })
  const k = (inward ? -1 : 1) * Math.sign(ar), F = P.at(d0), G = P.at(d1)
  for (let i = 0; i < q.length - (open ? 1 : 0); i++) {
    const a = q[i], b = q[(i + 1) % q.length], ns = (b[1] - a[1]) * k, nz = (a[0] - b[0]) * k
    quad(p, F(...a), F(...b), G(...b), G(...a), [P.u[0] * ns, P.u[1] * ns, nz])
  }
}
const shape = (o: Hole, D: boolean): P2[] => {
  const w = o.w / 2
  if (!o.arch) return [[o.s - w, o.z], [o.s + w, o.z], [o.s + w, o.z + o.h], [o.s - w, o.z + o.h]]
  const n = D ? 8 : 4, zs = o.z + o.h - w
  return [[o.s - w, o.z], [o.s + w, o.z], ...Array.from({ length: n + 1 }, (_, i): P2 => [o.s + w * Math.cos((Math.PI * i) / n), zs + w * Math.sin((Math.PI * i) / n)])]
}
/** A flat wall of any outline with real openings: jambs run back to a dark leaf; a frame stands a little proud. */
function wall(b: B, p: Part, P: Plane, outline: P2[], holes: Hole[], d = 0) {
  const use = holes.filter((o) => b.D || o.w > 0.3), cut = use.map((o) => shape(o, b.D))
  sheet(p, outline, cut, P.at(d), P.N)
  use.forEach((o, i) => {
    const q = cut[i], deep = o.deep ?? 0.32
    rim(p, q, P, d, d - deep, true); sheet(o.fill ?? b.dark, q, [], P.at(d - deep), P.N)
    if (!b.D || !o.frame) return
    const f = 0.17, door = o.h > 1.7, z0 = o.z - (door ? 0 : f)
    const ring: P2[] = [[o.s - o.w / 2 - f, z0], [o.s + o.w / 2 + f, z0], [o.s + o.w / 2 + f, o.z + o.h + f], [o.s - o.w / 2 - f, o.z + o.h + f]]
    // as four bars, so that a door's surround has no sill
    const bar = (x0: number, x1: number, y0: number, y1: number) => { const r: P2[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]; sheet(b.silver, r, [], P.at(d + 0.1), P.N); rim(b.silver, r, P, d + 0.1, d, false) }
    bar(ring[0][0], o.s - o.w / 2, z0, ring[2][1]); bar(o.s + o.w / 2, ring[1][0], z0, ring[2][1]); bar(o.s - o.w / 2, o.s + o.w / 2, o.z + o.h, ring[2][1])
    if (!door) bar(o.s - o.w / 2, o.s + o.w / 2, z0, o.z)
  })
}
const rectangle = (s: number, z0: number, z1: number): P2[] => [[-s, z0], [s, z0], [s, z1], [-s, z1]]

/** Regular ring of n sides, flat side towards +x, by apothem. */
const ngon = (n: number, r: number): P2[] => Array.from({ length: n }, (_, i) => { const t = ((i - 0.5) * 2 * Math.PI) / n, R = r / Math.cos(Math.PI / n); return [R * Math.cos(t), R * Math.sin(t)] })
/** The sides of a ring as planes, left to right from outside. */
const sides = (ring: P2[]) => ring.map((a, i) => plane(a, ring[(i + 1) % ring.length]))

/**
 * A crenellated gallery on corbels round a regular shaft: `n` sides, shaft apothem a, outer apothem o.
 * Corbels taper from the parapet's foot zt to a point at zb; pointed slots between them run up to za.
 */
function crown(b: B, n: number, a: number, o: number, t: number, zb: number, zt: number, za: number, zf: number, slots: number[], w: number, tops: (half: number) => [number, number, number][]) {
  const k = Math.tan(Math.PI / n), Lo = o * k, La = a * k, i0 = o - t, Li = i0 * k, seg = b.D ? 3 : 1
  const outer = sides(ngon(n, o)), inner = sides(ngon(n, i0))
  const st = tops(Lo), topline: P2[] = st.flatMap(([s0, s1, z]): P2[] => [[s0, z], [s1, z]])
  outer.forEach((P, i) => {
    const back = -(o - a), clamp = (s: number, L: number) => Math.max(-L, Math.min(L, s))
    const slot = (c: number): P2[] => { // left foot over the pointed head to the right foot
      const zs = zt + (za - zt) * 0.35, l: P2[] = []
      for (let j = 0; j <= seg; j++) { const f = j / seg; l.push([c - w + w * f ** 1.6, zs + (za - zs) * (seg > 1 ? Math.sin((f * Math.PI) / 2) ** 0.85 : f)]) }
      return [[c - w, zt], ...l, ...l.slice(0, -1).reverse().map(([s, z]): P2 => [2 * c - s, z]), [c + w, zt]]
    }
    const cuts = slots.map(slot)
    sheet(b.stone, [[-Lo, zt], ...cuts.flat(), [Lo, zt], ...[...topline].reverse()], [], P.at(0), P.N)
    for (const c of cuts) rim(b.stone, c, P, 0, back, true, true)
    // the shade at the back of each slot, narrowing between the corbels: a plate with its own edges
    for (const [j, c] of cuts.entries()) {
      const m = slots[j], g = w - 0.015, q: P2[] = [[m - w * 0.45, zb + (zt - zb) * 0.3], [m + w * 0.45, zb + (zt - zb) * 0.3], ...c.slice(1, -1).reverse().map(([x, z]): P2 => [m + ((x - m) * g) / w, z - 0.02])]
      sheet(b.dark, q, [], P.at(back + 0.07), P.N); rim(b.dark, q, P, back + 0.07, back, false)
    }
    // corbels: a front that leans in, and two cheeks
    const edge = [-Lo, ...slots.flatMap((c) => [c - w, c + w]), Lo]
    for (let j = 0; j < edge.length; j += 2) {
      const l = edge[j], r = edge[j + 1], first = j === 0, last = j === edge.length - 2, m = (l + r) / 2, F = P.at(0), G = P.at(back)
      const bl = first ? -La : last ? La - 0.16 : m - 0.08, br = last ? La : first ? -La + 0.16 : m + 0.08
      quad(b.stone, F(l, zt), F(r, zt), G(br, zb), G(bl, zb), [P.n[0], P.n[1], -0.6])
      if (!first) tri(b.stone, F(l, zt), G(l, zt), G(bl, zb), [-P.u[0], -P.u[1], 0])
      if (!last) tri(b.stone, F(r, zt), G(r, zt), G(br, zb), [P.u[0], P.u[1], 0])
    }
    // tops, steps and the inside of the parapet
    const Q = inner[i], U: V3 = [P.u[0], P.u[1], 0], X = P.at(0), Y = Q.at(0)
    st.forEach(([s0, s1, z], j) => {
      quad(b.stone, X(s0, z), X(s1, z), Y(clamp(s1, Li), z), Y(clamp(s0, Li), z), [0, 0, 1])
      const nx = st[j + 1]; if (!nx) return
      const up = nx[2] > z ? -1 : 1, e: V3 = [U[0] * up, U[1] * up, 0]
      quad(b.stone, X(s1, z), X(s1, nx[2]), Y(s1, nx[2]), Y(s1, z), e)
    })
    const inl = st.flatMap(([s0, s1, z]): P2[] => [[clamp(s0, Li), z], [clamp(s1, Li), z]])
    sheet(b.stone, [[-Li, zf], [Li, zf], ...inl.reverse()], [], Q.at(0), [-Q.n[0], -Q.n[1], 0])
  })
  sheet(b.stone, ngon(n, i0), [], (x, y) => V(x, y, zf), [0, 0, 1])
}
/** Stepped merlons: `mid` centres between two corner merlons; step heights from the top down. */
const stepped = (corner: number, mids: number[], half: number, step: number, zs: number[]) => (L: number): [number, number, number][] => {
  const out: [number, number, number][] = [], m = zs.length - 1
  const lows = [-L, ...mids, L], hw = lows.map((_, i) => (i === 0 || i === lows.length - 1 ? corner : half))
  lows.forEach((c, i) => {
    const l0 = Math.max(-L, c - hw[i]), l1 = Math.min(L, c + hw[i])
    if (i) for (let j = m - 1; j > 0; j--) out.push([l0 - step * j, l0 - step * (j - 1), zs[j]])
    out.push([l0, l1, zs[0]])
    if (i === lows.length - 1) return
    for (let j = 1; j < m; j++) out.push([l1 + step * (j - 1), l1 + step * j, zs[j]])
    const next = lows[i + 1] - hw[i + 1]
    out.push([l1 + step * (m - 1), next - step * (m - 1), zs[m]])
  })
  return out
}

function tower(b: B) {
  const D = b.D, S = b.stone
  // the square tower: openings as read off the photos, s from the middle to the right as seen from outside
  const slit = (s: number, z: number): Hole => ({ s, z, w: 0.2, h: 0.85, deep: 0.25 })
  const win = (s: number, z: number, w = 0.55, h = 0.9): Hole => ({ s, z, w, h })
  const E: P2 = [A, A], N: P2 = [-A, A], W: P2 = [-A, -A], SS: P2 = [A, -A]
  const faces: [P2, P2, Hole[]][] = [
    [E, N, [win(1.16, 17.75), slit(0, 17.4), win(1.14, 12.55), win(-1.02, 8.85, 0.65), win(1.1, 7.2, 0.5, 0.8), win(-1.14, 6.25, 0.65, 1.05), slit(-2, 2.35)]],
    [N, W, [slit(0, 17.25), win(1.42, 8.8, 0.7, 1), win(1.42, 5.6, 0.75, 2.15)]],
    [W, SS, []],
    [SS, E, [win(0.1, 16.35, 0.65, 1.05), win(0.3, 11.85, 0.65)]],
  ]
  for (const [p, q, h] of faces) { const P = plane(p, q); wall(b, S, P, rectangle(A, 0, Z_WALK), h) }
  // the battered foot on the two quay sides; it ends at the terrace wall and at the house
  const f = 1.4, zt = 2.1
  quad(S, V(A + f, A + f, 0), V(-A - f, A + f, 0), V(-A, A, zt), V(A, A, zt), [0, 1, 0.7])
  quad(S, V(A + f, A + f, 0), V(A + f, -A, 0), V(A, -A, zt), V(A, A, zt), [1, 0, 0.7])
  tri(S, V(A + f, -A, 0), V(A, -A, 0), V(A, -A, zt), [0, -1, 0])
  quad(S, V(-A - f, A + f, 0), V(-A - f, 1.2, 0), V(-A, 1.2, zt), V(-A, A, zt), [-1, 0, 0.7])
  crown(b, 4, A, 4.27, 0.5, Z_CORBEL, 19.9, 20.8, Z_WALK, [-2.89, -1.73, -0.58, 0.58, 1.73, 2.89], 0.33, stepped(1.2, [-1.2, 1.2], 0.42, 0.2, [22.6, 22.3, 22, 21.7, 21.45]))

  // the second stage runs flush into four sides of the octagon
  const h8 = T * K8, stage: Hole[][] = [
    [{ s: 0, z: 30.35, w: 0.6, h: 1 }, { s: 0, z: 21.3, w: 0.95, h: 1.95, arch: true, fill: b.silver, deep: 0.2 }], // +x, with the white shuttered door
    [win(0.05, 30.3, 0.55, 1)],
    [win(0, 30.3, 0.55, 1), win(0, 27, 0.5, 1), win(0, 21.3, 0.55, 1.85)],
    [win(0, 30.5, 0.55, 0.9), win(0, 27, 0.5, 0.9)],
  ]
  const Q = ngon(4, T), O = ngon(8, T)
  sides(Q).forEach((P, i) => wall(b, S, P, [[-T, Z_WALK], [T, Z_WALK], [T, Z_EAVE], [h8, Z_EAVE], [h8, Z_CORDON], [-h8, Z_CORDON], [-h8, Z_EAVE], [-T, Z_EAVE]], stage[i]))
  sides(O).forEach((P, i) => {
    if (i % 2 === 0) return
    const d = T / Math.SQRT2 + h8 / Math.SQRT2, sx = Math.sign(P.n[0]), sy = Math.sign(P.n[1]), m = (T + h8) / 2
    wall(b, S, P, rectangle(h8, Z_EAVE, Z_CORDON), [])
    const apex = V(m * sx, m * sy, Z_BROACH), c = V(T * sx, T * sy, Z_EAVE)
    tri(S, apex, V(T * sx, h8 * sy, Z_EAVE), c, [sx, 0, d]); tri(S, apex, V(h8 * sx, T * sy, Z_EAVE), c, [0, sy, d])
    if (D) lathe(S, [m * sx * 1.02, m * sy * 1.02], [[0.001, Z_BROACH - 0.15], [0.17, Z_BROACH], [0.12, Z_BROACH + 0.17], [0.001, Z_BROACH + 0.22]], 6)
  })
  // cordon and the solid parapet under the gallery
  const c = Z_CORDON, prof: P2[] = D ? [[0, c - 0.2], [0.17, c - 0.14], [0.24, c], [0.17, c + 0.14], [0.07, c + 0.2], [0.07, Z_GALLERY - 0.16], [0.13, Z_GALLERY - 0.16], [0.13, Z_GALLERY]] : [[0, c - 0.22], [0.24, c], [0.07, c + 0.22], [0.07, Z_GALLERY]]
  for (let j = 0; j < prof.length - 1; j++) {
    const lo = sides(ngon(8, T + prof[j][0])), hi = sides(ngon(8, T + prof[j + 1][0])), dz = prof[j + 1][1] - prof[j][1], dr = prof[j + 1][0] - prof[j][0]
    lo.forEach((P, i) => { const X = P.at(0), Y = hi[i].at(0), l = P.l / 2, r = hi[i].l / 2; quad(S, X(-l, prof[j][1]), X(l, prof[j][1]), Y(r, prof[j + 1][1]), Y(-r, prof[j + 1][1]), [P.n[0] * dz, P.n[1] * dz, -dr]) })
  }
  sheet(S, ngon(8, T + prof[prof.length - 1][0]), [], (x, y) => V(x, y, Z_GALLERY), [0, 0, 1])

  // the small octagon leans in, then flares to its own battlements
  const a0 = 1.82, a1 = 1.6, zn = 36.4, foot = sides(ngon(8, a0)), neck = sides(ngon(8, a1))
  foot.forEach((P, i) => {
    const X = P.at(0), Y = neck[i].at(0), l = P.l / 2, r = neck[i].l / 2, lean = (a1 - a0) / (zn - Z_GALLERY)
    const M = (s: number, z: number): V3 => { const p = X(s, z), d = lean * (z - Z_GALLERY); return [p[0] + P.n[0] * d, p[1] + P.n[1] * d, p[2]] }
    const door = i === 2, small = D && (i === 0 || i === 1), q: P2[] | null = door ? [[-0.33, Z_GALLERY + 0.03], [0.33, Z_GALLERY + 0.03], [0.33, 36.25], [-0.33, 36.25]] : small ? [[-0.13, 35.85], [0.13, 35.85], [0.13, 36.1], [-0.13, 36.1]] : null
    sheet(S, [[-l, Z_GALLERY], [l, Z_GALLERY], [r, zn], [-r, zn]], q ? [q] : [], M, [P.n[0], P.n[1], -lean])
    void Y
    if (!q) return
    const back = (s: number, z: number): V3 => { const p = M(s, z); return [p[0] - P.n[0] * 0.18, p[1] - P.n[1] * 0.18, p[2]] }
    q.forEach((e, j) => { const g = q[(j + 1) % 4], n: V3 = [[0, 0, 1], [-P.u[0], -P.u[1], 0], [0, 0, -1], [P.u[0], P.u[1], 0]][j] as V3; quad(S, M(...e), M(...g), back(...g), back(...e), n) })
    sheet(door ? b.silver : b.dark, q, [], back, P.N)
  })
  crown(b, 8, a1, 1.93, 0.26, zn, 36.95, 37.3, Z_TOP, D ? [-0.48, -0.16, 0.16, 0.48] : [], 0.095, stepped(0.17, [0], 0.17, 0.11, D ? [37.88, 37.76, 37.62] : [37.88, 37.62]))
  // the shaft behind the slots
  sides(ngon(8, a1)).forEach((P) => quad(S, P.at(0)(-P.l / 2, zn), P.at(0)(P.l / 2, zn), P.at(0)(P.l / 2, Z_TOP), P.at(0)(-P.l / 2, Z_TOP), P.N))
  lantern(b)
  if (!D) return

  // gallery: a stone ball on each corner, a rail between
  ngon(8, T - 0.02).forEach((p, i, r) => {
    const q = r[(i + 1) % 8]
    prism(S, square(p, 0.13), Z_GALLERY, Z_GALLERY + 0.22, { top: true })
    lathe(S, p, [[0.09, Z_GALLERY + 0.2], [0.17, Z_GALLERY + 0.36], [0.17, Z_GALLERY + 0.5], [0.09, Z_GALLERY + 0.64], [0.001, Z_GALLERY + 0.68]], 8)
    for (const z of [0.28, 0.5]) rod(b.dark, [p[0], p[1], Z_GALLERY + z], [q[0], q[1], Z_GALLERY + z], 0.025)
    for (const f of [0.33, 0.67]) { const m: P2 = [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]; rod(b.dark, [m[0], m[1], Z_GALLERY - 0.02], [m[0], m[1], Z_GALLERY + 0.52], 0.025) }
  })
  // two signal masts on the gallery and two yards from the windows below
  for (const [k, z] of [[-1, 40.4], [1, 39.8]] as const) {
    rod(b.dark, [2.3 * k, -0.3 * k, Z_GALLERY - 0.02], [2.5 * k, -0.35 * k, z], 0.06); lathe(b.dark, [2.5 * k, -0.35 * k], [[0.001, z - 0.02], [0.13, z], [0.13, z + 0.08], [0.001, z + 0.1]], 8)
    const y0 = 0, tip: V3 = [8.7 * k, y0, 31.75]
    rod(b.dark, [(T - 0.3) * k, y0, 30.95], [4.6 * k, y0, 31.3], 0.08); rod(b.dark, [3.9 * k, y0, 31.42], tip, 0.055)
    lathe(b.dark, [tip[0], tip[1]], [[0.001, 31.58], [0.14, 31.66], [0.14, 31.84], [0.001, 31.92]], 8)
  }
}
const square = (c: P2, r: number): P2[] => [[c[0] - r, c[1] - r], [c[0] + r, c[1] - r], [c[0] + r, c[1] + r], [c[0] - r, c[1] + r]]
/** A square bar between two points, closed at both ends. */
export function rod(p: Part, a: V3, e: V3, r: number) {
  const d: V3 = [e[0] - a[0], e[1] - a[1], e[2] - a[2]], l = Math.hypot(...d), t: V3 = [d[0] / l, d[1] / l, d[2] / l]
  const h = Math.hypot(t[0], t[1]), u: V3 = h > 0.1 ? [-t[1] / h, t[0] / h, 0] : [1, 0, 0], v: V3 = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]]
  const c = ([[1, 1], [-1, 1], [-1, -1], [1, -1]] as const).map(([i, j]): V3 => [u[0] * i * r + v[0] * j * r, u[1] * i * r + v[1] * j * r, u[2] * i * r + v[2] * j * r])
  const at = (o: V3, q: V3) => V(o[0] + q[0], o[1] + q[1], o[2] + q[2])
  c.forEach((q, i) => { const w = c[(i + 1) % 4]; quad(p, at(a, q), at(a, w), at(e, w), at(e, q), [q[0] + w[0], q[1] + w[1], q[2] + w[2]]) })
  quad(p, at(a, c[0]), at(a, c[1]), at(a, c[2]), at(a, c[3]), [-t[0], -t[1], -t[2]]); quad(p, at(e, c[0]), at(e, c[1]), at(e, c[2]), at(e, c[3]), t)
}
/** Silver drum, glazing with slanting bars, dome and vent; the lamp stands inside the glass. */
function lantern(b: B) {
  const D = b.D, n = D ? 24 : 12, O: P2 = [0, 0], M = b.silver, zg = 38.05, zr = 39.08
  lathe(M, O, [[1.02, Z_TOP], [1.02, zg - 0.08], [1.08, zg - 0.08], [1.08, zg], [0.9, zg]], n)
  sheet(M, Array.from({ length: n }, (_, i): P2 => [0.9 * Math.cos((i * 2 * Math.PI) / n), 0.9 * Math.sin((i * 2 * Math.PI) / n)]), [], (x, y) => V(x, y, zg), [0, 0, 1])
  lathe(b.glass, O, [[0.88, zg], [0.88, zr]], n)
  lathe(b.light, O, D ? [[0.001, zg + 0.12], [0.3, zg + 0.12], [0.42, zg + 0.36], [0.42, zg + 0.62], [0.3, zg + 0.86], [0.001, zg + 0.86]] : [[0.001, zg + 0.1], [0.42, zg + 0.1], [0.42, zg + 0.9], [0.001, zg + 0.9]], D ? 12 : 6)
  if (D) { // eight bars that lean to and fro
    const m = 8, P = (i: number, z: number): V3 => [1.01 * Math.cos((i * 2 * Math.PI) / m), 1.01 * Math.sin((i * 2 * Math.PI) / m), z]
    for (let i = 0; i < m; i++) rod(M, P(i, i % 2 ? zr + 0.03 : zg - 0.03), P(i + 1, i % 2 ? zg - 0.03 : zr + 0.03), 0.035)
    rod(M, [0, 0, zg - 0.02], [0, 0, zg + 0.14], 0.12)
  }
  const dome: P2[] = D ? Array.from({ length: 6 }, (_, i): P2 => [0.96 * Math.cos((i * Math.PI * 0.42) / 5), zr + 0.22 + 0.82 * Math.sin((i * Math.PI * 0.42) / 5)]) : [[0.96, zr + 0.22], [0.78, zr + 0.7], [0.3, zr + 1]]
  const e = dome[dome.length - 1]
  lathe(M, O, [[0.001, zr], [1.1, zr], [1.12, zr + 0.14], [0.96, zr + 0.22]], n); lathe(M, O, dome, n)
  lathe(M, O, [[e[0], e[1]], [0.33, e[1]], [0.33, 40.45], [0.36, 40.5], [0.22, 40.72], [0.001, 40.8]], D ? 16 : 8)
  if (!D) return
  rod(b.dark, [0, 0, 40.75], [0, 0, 42.4], 0.03) // vane with its cross of directions
  rod(b.dark, [-0.36, 0, 41.15], [0.36, 0, 41.15], 0.025); rod(b.dark, [0, -0.36, 41.15], [0, 0.36, 41.15], 0.025); rod(b.dark, [-0.05, 0, 41.6], [0.3, 0.1, 41.6], 0.05)
}

/** A sloping roof plate from its corners [x, y, z], with a soffit and closed edges. */
function plate(p: Part, q: V3[], t = 0.16) {
  const pts = q.map((v): P2 => [v[0], v[1]]), z = new Map(q.map((v) => [`${v[0]},${v[1]}`, v[2]])), h = (r: P2) => z.get(`${r[0]},${r[1]}`)!
  prism(p, pts, h, (r) => h(r) + t, { bottom: true })
}
/** Rows of round tiles on a slope given by its eave a-e and its ridge d-c (same order). */
function rows(p: Part, a: V3, e: V3, c: V3, d: V3, up: number) {
  const L = Math.hypot(e[0] - a[0], e[1] - a[1]), m = Math.round(L / 0.62), mix = (u: V3, v: V3, f: number): V3 => [u[0] + (v[0] - u[0]) * f, u[1] + (v[1] - u[1]) * f, u[2] + (v[2] - u[2]) * f]
  const ux: P2 = [(e[0] - a[0]) / L, (e[1] - a[1]) / L]
  for (let i = 0; i < m; i++) {
    const f = (i + 0.5) / m, w = 0.15 / L, X = (g: number, z: number) => { const q = mix(a, e, g); return V(q[0], q[1], q[2] + up + z) }, Y = (g: number, z: number) => { const q = mix(d, c, g); return V(q[0], q[1], q[2] + up + z) }
    quad(p, X(f - w, -0.02), X(f, 0.1), Y(f, 0.1), Y(f - w, -0.02), [-ux[0], -ux[1], 1]); quad(p, X(f + w, -0.02), X(f, 0.1), Y(f, 0.1), Y(f + w, -0.02), [ux[0], ux[1], 1])
    const o: V3 = [a[0] - d[0], a[1] - d[1], 0]
    tri(p, X(f - w, -0.02), X(f, 0.1), X(f + w, -0.02), o); tri(p, Y(f - w, -0.02), Y(f, 0.1), Y(f + w, -0.02), [-o[0], -o[1], 0])
  }
}

function house(b: B) {
  const D = b.D, C = b.plaster, H = 3.95, y1 = -9.6
  const win = (s: number, z: number, w = 0.75, h = 1): Hole => ({ s, z, w, h, frame: true, deep: 0.22 }), door = (s: number, z: number, w = 0.95, h = 2.1): Hole => ({ s, z, w, h, frame: true, deep: 0.3 })
  const face = (a: P2, e: P2, z0: number, z1: number, holes: Hole[], gable?: [number, number]) => { const P = plane(a, e), l = P.l / 2; wall(b, C, P, gable ? [[-l, z0], [l, z0], [l, z1], [gable[0] - l, gable[1]], [-l, z1]] : rectangle(l, z0, z1), holes.map((h) => ({ ...h, s: h.s - l }))) }
  // the lower link next to the tower
  const zl = 10.25, zm = 11.2, zr = 12.55
  face([-H, -A], [-H, y1], 0, zl, [win(1.5, 8.7), win(5.0, 8.7), win(1.5, 6.1, 0.75, 1.05), win(5, 6.1, 0.75, 1.05)])
  face([H, y1], [H, -A], 0, zl, [win(1.35, 8.2), win(5, 8.2), win(1.35, 5.4), win(5, 5.4), { s: 4.85, z: 2.3, w: 0.7, h: 0.8 }])
  for (const x of [-H, H]) { const s = Math.sign(x); quad(C, V(x, -A, 0), V(A * s, -A, 0), V(A * s, -A, zl), V(x, -A, zl), [0, 1, 0]) }
  const o = 0.3, ridge = 11.15
  for (const s of [-1, 1]) {
    const q: V3[] = [[(H + o) * s, y1, zl - 0.07], [(H + o) * s, -A + 0.02, zl - 0.07], [0, -A + 0.02, ridge], [0, y1, ridge]]
    plate(b.tile, q); if (D) rows(b.tile, q[0], q[1], q[2], q[3], 0.16)
  }
  // the main block: a trapezoid with a gable at each end
  const W1: P2 = [-H, y1], E0: P2 = [H, y1], E1: P2 = [12.5, -12.8], S1: P2 = [17.4, -24.2], S0: P2 = [4.4, -19.5], W0: P2 = [-H, -19.3], R0: P2 = [-H, -14.45], R1: P2 = [14.95, -18.5]
  const gl = Math.hypot(S1[0] - E1[0], S1[1] - E1[1])
  face(W1, W0, 0, zm, [win(2.1, 8.6), door(6.1, 8.2, 0.75), { s: 2.75, z: Z_YARD + 0.05, w: 1.7, h: 1.75, deep: 0.6 }], [R0[1] * -1 + y1, zr])
  face(S1, E1, 0, zm, [win(3.6, 8.7, 1.1), win(gl - 1.55, 8.7, 1.1), win(3.9, 6.0, 0.5, 0.6), door(gl - 1.5, Z_TERRACE + 0.25, 1.1, 2.2)], [gl / 2, zr])
  const ne = Math.hypot(E1[0] - E0[0], E1[1] - E0[1])
  face(E1, E0, 0, zm, [win(2.2, 8.6), win(5.2, 8.6), win(2.2, 5.3, 0.75, 1.15), door(5.2, Z_TERRACE + 0.2, 0.85, 2.3)])
  face(S0, S1, 0, zm, [win(2.6, 8.7), win(5.6, 8.7), win(8.5, 8.7), win(11.2, 8.7, 1.15)])
  face(W0, S0, 0, zm, [win(4.4, 8.7)])
  face(E0, W1, zl - 0.3, zm, []) // above the link's roof
  void ne
  const lift = zm - 0.09, out = (p: P2, x: number, y: number): V3 => [p[0] + x, p[1] + y, lift]
  const g0: V3 = [-H - o, R0[1], zr - 0.02], g1: V3 = [R1[0] + 0.28, R1[1] - 0.06, zr - 0.02], mid = (f: number): V3 => [g0[0] + (g1[0] - g0[0]) * f, g0[1] + (g1[1] - g0[1]) * f, zr - 0.02]
  const c0 = mid(0.42), n0 = out(W1, -o, 0.35), n1 = out(E0, 0.1, 0.35), n2 = out(E1, 0.4, 0.2), s0 = out(W0, -o, -0.35), s1 = out(S0, 0, -0.35), s2 = out(S1, 0.2, -0.47)
  plate(b.tile, [n1, n0, g0]); plate(b.tile, [n1, g0, c0]); plate(b.tile, [n2, n1, c0]); plate(b.tile, [n2, c0, g1])
  plate(b.tile, [s0, s1, g0]); plate(b.tile, [s1, c0, g0]); plate(b.tile, [s1, s2, c0]); plate(b.tile, [s2, g1, c0])
  if (D) {
    rows(b.tile, n1, n0, g0, c0, 0.16); rows(b.tile, n2, n1, c0, g1, 0.16); rows(b.tile, s0, s1, c0, g0, 0.16); rows(b.tile, s1, s2, g1, c0, 0.16)
    prism(C, square([11.6, -18.1], 0.33), 11.8, 13.5); prism(b.stone, square([11.6, -18.1], 0.45), 13.5, 13.62, { bottom: true })
  }

  // terrace to the quay on the south-east side, over a wall
  const t: P2[] = [[H, -7.3], [12, -11], [14.2, -12.9], [15.4, -16.6], [21.6, -21.6], [17.4, -24.2]], zt = Z_TERRACE
  for (let i = 0; i < 5; i++) {
    const P = plane(t[i + 1], t[i]), l = P.l / 2, holes: Hole[] = i === 3 ? [{ s: 0.45, z: 2.6, w: 1.1, h: 0.6, deep: 0.5 }, { s: 2.5, z: 2.6, w: 2.2, h: 0.6, deep: 0.5 }] : []
    wall(b, C, P, rectangle(l, 0, zt), holes)
  }
  sheet(b.stone, [t[0], E0, E1, S1, t[4], t[3], t[2], t[1]], [], (x, y) => V(x, y, zt), [0, 0, 1])
  prism(C, square([18.1, -23.5], 0.32), zt, zt + 1.9)
  if (D) for (let i = 0; i < 4; i++) {
    const n = norm(t[i + 1], t[i]), a: P2 = [t[i][0] - n[0] * 0.15, t[i][1] - n[1] * 0.15], e: P2 = [t[i + 1][0] - n[0] * 0.15, t[i + 1][1] - n[1] * 0.15], l = Math.hypot(e[0] - a[0], e[1] - a[1]), m = Math.max(2, Math.round(l / 0.6))
    for (const z of [0.15, 1]) rod(b.dark, [a[0], a[1], zt + z], [e[0], e[1], zt + z], 0.03)
    for (let j = 0; j <= m; j++) { const f = 0.03 + (0.94 * j) / m, x = a[0] + (e[0] - a[0]) * f, y = a[1] + (e[1] - a[1]) * f; rod(b.dark, [x, y, zt - 0.02], [x, y, zt + 1], 0.022) }
  }

  // the wall on the quay in the north-west, with the store behind it; its roof is the yard
  const q0: P2 = [-A, 1.4], q1: P2 = [-16.6, -4.3], P = plane(q0, q1), l = P.l / 2, zy = Z_YARD
  wall(b, b.stone, P, rectangle(l, 0, 5.98), [{ s: -l + 4.1, z: 2.35, w: 1.7, h: 1.4, deep: 0.3 }, { s: -l + 10.7, z: 1.6, w: 1.65, h: 1.95, deep: 0.35 }])
  const in0: P2 = [q0[0], q0[1] - 0.5], in1: P2 = [q1[0] - P.n[0] * 0.45, q1[1] - P.n[1] * 0.45]
  prism(b.stone, [q0, in0, in1, q1], zy - 0.1, 5.98, { skip: (p) => p === q1 })
  prism(b.stone, [in0, in1, [-15.7, -9.4], [-H, y1], [-H, -A], [-A, -A]], 0, zy, { skip: (p, e) => p === in0 || e === in0 || (p[1] === y1 && e[1] === -A) || (p[1] === -A && e[1] === -A) })
  quad(b.stone, V(...q1, 0), V(...in1, 0), V(...in1, 5.98), V(...q1, 5.98), [-1, -0.4, 0])

  // yard annex with a roof terrace, and the stair to it
  const an: P2[] = [[-H, -19.3], [-H, -14.75], [-13.3, -15.65], [-12.6, -20.4]], za = 8
  const Pn = plane(an[1], an[2]), dn = Pn.l / 2
  wall(b, C, Pn, rectangle(dn, 0, za), [{ s: 3.1, z: zy + 0.05, w: 0.9, h: 1.3, frame: true }])
  prism(C, an, 0, za, { skip: (p) => p === an[1] })
  const bal = [an[1], an[2], an[3], an[0]]
  for (let i = 0; i < 3; i++) { // balustrade: posts, rail and crosses between
    const a = bal[i], e = bal[i + 1], R = plane(a, e), hl = R.l / 2 - (i === 0 ? 0.8 : 0), cS = i === 0 ? 0.8 : 0, n = R.n
    const bar = (s0: number, s1: number, z0: number, z1: number, th: number) => { const k = (s: number, d: number): P2 => [R.m[0] + R.u[0] * s - n[0] * d, R.m[1] + R.u[1] * s - n[1] * d]; prism(b.stone, [k(s0, 0.05), k(s1, 0.05), k(s1, 0.05 + th), k(s0, 0.05 + th)], z0, z1, { bottom: true }) }
    if (!D) { bar(cS - hl, cS + hl, za - 0.02, za + 1, 0.2); continue }
    bar(cS - hl, cS + hl, za + 0.86, za + 1, 0.24); bar(cS - hl, cS + hl, za - 0.02, za + 0.12, 0.24)
    const m = Math.max(2, Math.round((2 * hl) / 1.3))
    for (let j = 0; j <= m; j++) { const s = cS - hl + 0.1 + ((2 * hl - 0.2) * j) / m; bar(s - 0.1, s + 0.1, za + 0.1, za + 0.88, 0.2)
      if (j < m) { const w = (2 * hl - 0.2) / m, k = (x: number, z: number): V3 => [R.m[0] + R.u[0] * x - n[0] * 0.15, R.m[1] + R.u[1] * x - n[1] * 0.15, z]; rod(b.stone, k(s, za + 0.1), k(s + w, za + 0.88), 0.05); rod(b.stone, k(s, za + 0.88), k(s + w, za + 0.1), 0.05) } }
  }
  const steps = D ? 13 : 1, st = (f: number, d: number): P2 => { const s = -dn + 0.9 + 4.6 * f; return [Pn.m[0] + Pn.u[0] * s + Pn.n[0] * d, Pn.m[1] + Pn.u[1] * s + Pn.n[1] * d] }
  const flight: P2[] = [st(0, 0), st(0, 1.05), st(1, 1.05), st(1, 0)]
  if (!D) prism(b.stone, flight, 0, (p) => (p === flight[0] || p === flight[1] ? za : zy), { skip: (p) => p === flight[3] })
  else for (let i = 0; i < steps; i++) {
    const f0 = i / steps, f1 = (i + 1) / steps, z = za - ((za - zy) * i) / steps, zn = i === steps - 1 ? 0 : z - (za - zy) / steps, r: P2[] = [st(f0, 0), st(f0, 1.05), st(f1, 1.05), st(f1, 0)]
    quad(b.stone, V(...r[0], z), V(...r[1], z), V(...r[2], z), V(...r[3], z), [0, 0, 1]); quad(b.stone, V(...r[2], z), V(...r[3], z), V(...r[3], zn), V(...r[2], zn), [Pn.u[0], Pn.u[1], 0])
    quad(b.stone, V(...r[1], 0), V(...r[2], 0), V(...r[2], z), V(...r[1], z), Pn.N)
    if (!i) quad(b.stone, V(...r[0], 0), V(...r[1], 0), V(...r[1], z), V(...r[0], z), [-Pn.u[0], -Pn.u[1], 0])
  }
  if (D) { const r = (f: number, z: number): V3 => { const p = st(f, 0.98); return [p[0], p[1], z] }; rod(b.dark, r(0, za + 0.9), r(1, zy + 0.95), 0.03); for (let i = 0; i <= 8; i++) rod(b.dark, r(0.01 + i * 0.122, zy + (za - zy) * (1 - i * 0.122) - 0.15), r(0.01 + i * 0.122, zy + 0.03 + (za + 0.87 - zy) + (i * 0.122) * (0.05 - (za - zy))), 0.02) }
}

export const LAMP = finish('neon-floodlight', 0xfff3d8)
function build(detail: boolean) {
  setBase(0)
  const pale = new Part() // render and silver paint share one pale colour, to stay within six materials
  const b: B = { stone: new Part(), plaster: pale, tile: new Part(), silver: pale, dark: new Part(), glass: new Part(), light: new Part(), D: detail }
  tower(b); house(b)
  return [
    { part: b.stone, material: finish('mallorca-mares', 0xe3c59c) }, { part: b.plaster, material: finish('mallorca-render', 0xeaded0) }, { part: b.tile, material: finish('mallorca-tile', 0xcaa27c) },
    { part: b.dark, material: finish('dark-shutter', 0x565350) }, { part: b.light, material: LAMP },
    { part: b.glass, material: { name: 'glass', color: 0x86a6b6, roughness: 0.2, opacity: 0.45, doubleSided: true } },
  ] as { part: Part; material: MaterialSpec }[]
}
if (import.meta.main) await save('mallorca-portopi', 'Far de Portopí', build)
