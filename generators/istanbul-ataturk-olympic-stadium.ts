/**
 * Atatürk Olympic Stadium, Başakşehir, Istanbul (2002): original procedural
 * geometry, CC0-1.0.
 * bun generators/istanbul-ataturk-olympic-stadium.ts
 * Writes the low model and its detail model, both from build().
 *
 * State shown: 2026. Outside from photos of June and July 2026; seats from
 *  photos of May 2022 and August 2024 (plain grey, no pattern, no lettering
 *  seen before or after the works for the 2023 Champions League final).
 *
 * Frame: x east, y north, z up, metres; bearing 0; origin at the centroid of
 *  the OSM outline (way/121462312), 28.765662, 41.074474. The pitch runs
 *  14.4 degrees east of north; the code works across (u) and along (v) it.
 *  y = 0 is the FIELD, which lies about 12.5 m below the terrace. The map's
 *  terrain (Mapterhorn z12) shows the dig: about 80 m in the bowl and 90 m
 *  outside, with only a ridge of 98 m under the west stand. So elevation is
 *  0 and no field is drawn. Walls run down to y = 0; what lies below the
 *  terrace is mostly in the ground. At the terrace's rim the drawn ground
 *  lies at about 7 to 11 m, so the terrace shows a wall of 2 to 5 m; in the
 *  dig the coarse terrain covers the lowest rows, most in the west (about 7
 *  m at the front row).
 *
 * Evidence (all open):
 *  - Plan: OpenStreetMap contributors, ODbL 1.0. relation/1661301 (outer
 *    way/121462312, inner way/121462313, the seats' front edge), the roofs
 *    way/35875788 and way/35875800, and way/121462316: the long white
 *    building, 430 m with its two tapering wings, that the west stand
 *    stands on.
 *  - Photos, Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *    "Istanbul Ataturk Olympic Stadium.JPG" (Bjørn Christian Tørrissen, CC
 *    BY-SA 3.0, 2009): from the air, east. "Ataturk Olympic Stadyumu
 *    İstanbul 30.07.2026 02.jpg" and "04.jpg" (Wiki leylek, CC BY 4.0):
 *    from the air, west. "Atatürk Olympic Stadium view from east 2026.jpg"
 *    (Zach1055, CC BY-SA 4.0). "AtatürkOlympicStadium (1).jpg" (CeeGee, CC
 *    BY-SA 4.0, 2020): east front. "Trabzonspor vs Altay, 15.05.2022,
 *    Istanbul.jpg" (Myrat, CC BY-SA 4.0): the east stand from the west one.
 *    "Atatürk Olimpiyat Stadyumu'14 1.JPG" to "7.JPG" (Ultraslansi, CC BY-SA
 *    3.0). "Emir Yaşar 20240803.jpg" and "Serkan Emrecan Terzi
 *    20240803.jpg" (Beşiktaş JK, CC BY 2.0): seats in 2024.
 *  - Heights, over the field: no published ones were found. They are
 *    measured with three solved cameras: the 2009 view on terrace corners
 *    and kiosks in OSM (2 px mean error), the 2022 view on the pitch's
 *    105 x 68 m lines (5 px at most), the 2026 west view (4 px at most).
 *    Margin about 1 to 2 m; terrace against field 11 to 14 m. Terrace 12.5;
 *    east tier 17.6 to 38.3, roof edge over the seats 48.4 in the middle
 *    falling in a wave to 32, back edge 44 to 30.4; west tier 14.9 to 44.8,
 *    roof front edge 65.3 to 51.2, back edge about 55, underside down to
 *    49.4 (two cameras agree); masts 84; west building 25.6.
 *  - Counted: 18 raking piers in the east, two masts with stays, 17 gates
 *    in the east tier (15 drawn).
 *  No commercial imagery, no 3D tiles.
 *
 * The dark screens on steel frames that close the open north and south ends
 *  stand in the photos of May 2022, June 2026 and July 2026, not in those of
 *  2009 and 2020. Their line is fitted to three of these photos and kept
 *  outside the terrace's twelve concrete blocks in OSM; line and height (12
 *  to 23 m over the terrace) are good to a few metres only.
 *
 * Invented or simplified: rows in broad steps; frames and cores behind the
 *  west tier (seen only from far off); the places of the stays on the roof
 *  within a few metres; the west stairs as one flight each. Left out:
 *  free-standing floodlight towers, the concrete blocks on the terrace,
 *  advertising, the pitch. No board or name lettering is seen on the
 *  building in the photos of 2022 and later.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, FLOODLIGHT } from './palette'

const ID = 'istanbul-ataturk-olympic-stadium', ANCHOR: [number, number] = [41.074474, 28.765662], BEARING = 0
/** The pitch runs 14.4 degrees east of north. Everything below is built in (u, v): u across it, v along it, then turned. */
const TURN = (14.4 * Math.PI) / 180, CT = Math.cos(TURN), ST = Math.sin(TURN)
const T = 12.5 // the terrace over the field
const CU = 1.7 // the bowl's middle, u
const TAU = 2 * Math.PI

type P2 = [number, number]
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const sub = (a: V3, b: V3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
const mul = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const crs = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const unit = (a: V3): V3 => mul(a, 1 / (Math.sqrt(dot(a, a)) || 1))
const mix = (a: V3, b: V3, t: number): V3 => add(a, mul(sub(b, a), t))
/** From (u, v, z) to the map frame. */
const turn = (p: V3): V3 => [p[0] * CT + p[1] * ST, -p[0] * ST + p[1] * CT, p[2]]

/** Linear reading of a table [x, y], ... at x. */
function at(tab: P2[], x: number) {
  if (x <= tab[0][0]) return tab[0][1]
  for (let i = 1; i < tab.length; i++) if (x <= tab[i][0]) { const [a, b] = [tab[i - 1], tab[i]]; return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]) }
  return tab[tab.length - 1][1]
}
/** The same table as a smooth curve, even in x. */
function curve(tab: P2[]) {
  const pts = [...tab.slice(1).map(([x, y]): P2 => [-x, y]).reverse(), ...tab], n = pts.length
  const s = pts.map((_, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]; return (b[1] - a[1]) / (b[0] - a[0]) })
  return (x: number) => {
    let i = 1
    while (i < n - 1 && x > pts[i][0]) i++
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], h = x1 - x0, t = Math.max(0, Math.min(1, (x - x0) / h)), t2 = t * t, t3 = t2 * t
    return y0 * (2 * t3 - 3 * t2 + 1) + h * s[i - 1] * (t3 - 2 * t2 + t) + y1 * (3 * t2 - 2 * t3) + h * s[i] * (t3 - t2)
  }
}

function tri(p: Part, a: V3, b: V3, c: V3, n: V3, nn?: [V3, V3, V3]) {
  const g = crs(sub(b, a), sub(c, a))
  if (dot(g, g) < 1e-8) return
  const f = dot(g, n) >= 0
  const N = nn && (f ? nn : [nn[0], nn[2], nn[1]]).map(turn)
  if (f) p.tri(turn(a), turn(b), turn(c), undefined, undefined, undefined, N); else p.tri(turn(a), turn(c), turn(b), undefined, undefined, undefined, N)
}
function quad(p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) { tri(p, a, b, c, n); tri(p, a, c, d, n) }

/** Triangles of a simple polygon, by cutting ears. */
function ears(q: P2[]): [number, number, number][] {
  const cr = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  let area = 0
  q.forEach((a, i) => { const b = q[(i + 1) % q.length]; area += a[0] * b[1] - b[0] * a[1] })
  const s = Math.sign(area), id = q.map((_, i) => i), out: [number, number, number][] = []
  for (let guard = 0; id.length > 3 && guard < 5000; guard++) {
    const n = id.length
    let cut = false
    for (let i = 0; i < n && !cut; i++) {
      const [a, b, c] = [id[(i + n - 1) % n], id[i], id[(i + 1) % n]]
      if (s * cr(q[a], q[b], q[c]) <= 1e-9) continue
      if (id.some((k) => k !== a && k !== b && k !== c && s * cr(q[a], q[b], q[k]) >= -1e-9 && s * cr(q[b], q[c], q[k]) >= -1e-9 && s * cr(q[c], q[a], q[k]) >= -1e-9)) continue
      out.push([a, b, c]); id.splice(i, 1); cut = true
    }
    if (!cut) id.splice(0, 1) // only collinear points are left
  }
  if (id.length === 3) out.push([id[0], id[1], id[2]])
  return out
}

/** A closed skin over a run of sections, each the same loop of points. Smooth along the run, sharp across it. */
function loft(mat: (face: number, cell: number) => Part, secs: V3[][], wrap = false, cap?: Part) {
  const n = secs.length, K = secs[0].length, cells = wrap ? n : n - 1
  const Nl = secs.map((s) => { let a: V3 = [0, 0, 0]; for (let k = 1; k + 1 < K; k++) a = add(a, crs(sub(s[k], s[0]), sub(s[k + 1], s[0]))); return unit(a) })
  for (let k = 0; k < K; k++) {
    const l = (k + 1) % K
    const cn = Array.from({ length: cells }, (_, i) => {
      const a = secs[i], b = secs[(i + 1) % n], e = add(sub(a[l], a[k]), sub(b[l], b[k]))
      const g = unit(add(crs(sub(b[l], a[k]), sub(b[k], a[l])), [0, 0, 0]))
      return dot(g, crs(e, add(Nl[i], Nl[(i + 1) % n]))) < 0 ? mul(g, -1) : g
    })
    const vn = (i: number) => { const p = wrap || i > 0 ? cn[(i - 1 + cells) % cells] : cn[i], q = wrap || i < cells ? cn[i % cells] : p; return dot(p, q) > 0.7 ? unit(add(p, q)) : null }
    for (let i = 0; i < cells; i++) {
      const a = secs[i], b = secs[(i + 1) % n], na = vn(i) ?? cn[i], nb = vn(i + 1) ?? cn[i], m = mat(k, i)
      tri(m, a[k], a[l], b[l], cn[i], [na, na, nb]); tri(m, a[k], b[l], b[k], cn[i], [na, nb, nb])
    }
  }
  if (!wrap && cap) for (const [i, j] of [[0, 1], [n - 1, n - 2]]) {
    const s = secs[i], c = (q: V3[]) => mul(q.reduce(add), 1 / K), out = sub(c(s), c(secs[j]))
    const far = s.reduce((x, y) => (Math.hypot(y[0] - s[0][0], y[1] - s[0][1]) > Math.hypot(x[0] - s[0][0], x[1] - s[0][1]) ? y : x)), e = unit([far[0] - s[0][0], far[1] - s[0][1], 0])
    for (const [a, b, d] of ears(s.map((q): P2 => [dot(sub(q, s[0]), e), q[2]]))) tri(cap, s[a], s[b], s[d], out)
  }
}
/** A solid box: centre c on the plan, unit directions t and n, half sizes, from height z0 to z1. */
function box(p: Part, c: P2, t: P2, ht: number, hn: number, z0: number, z1: number, bottom = true) {
  const n: P2 = [t[1], -t[0]], q = (a: number, b: number, z: number): V3 => [c[0] + t[0] * a + n[0] * b, c[1] + t[1] * a + n[1] * b, z]
  const s: P2[] = [[-ht, -hn], [ht, -hn], [ht, hn], [-ht, hn]], N: V3[] = [[-n[0], -n[1], 0], [t[0], t[1], 0], [n[0], n[1], 0], [-t[0], -t[1], 0]]
  for (let i = 0; i < 4; i++) { const a = s[i], b = s[(i + 1) % 4]; quad(p, q(...a, z0), q(...b, z0), q(...b, z1), q(...a, z1), N[i]) }
  quad(p, q(...s[0], z1), q(...s[1], z1), q(...s[2], z1), q(...s[3], z1), [0, 0, 1])
  if (bottom) quad(p, q(...s[0], z0), q(...s[1], z0), q(...s[2], z0), q(...s[3], z0), [0, 0, -1])
}
/** An upright plate w thick: a convex outline (distance along e from o, height). */
function plate(p: Part, o: P2, e: P2, pts: P2[], w: number) {
  const t: V3 = [-e[1], e[0], 0], q = (a: P2, s: number): V3 => add([o[0] + e[0] * a[0], o[1] + e[1] * a[0], a[1]], mul(t, (s * w) / 2))
  const c: P2 = [pts.reduce((x, y) => x + y[0], 0) / pts.length, pts.reduce((x, y) => x + y[1], 0) / pts.length]
  for (let i = 0; i < pts.length; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length], m: P2 = [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2 - c[1]], g: P2 = [b[1] - a[1], a[0] - b[0]], s = g[0] * m[0] + g[1] * m[1] < 0 ? -1 : 1
    quad(p, q(a, -1), q(b, -1), q(b, 1), q(a, 1), [e[0] * g[0] * s, e[1] * g[0] * s, g[1] * s])
    if (i > 0 && i + 1 < pts.length) for (const k of [-1, 1]) tri(p, q(pts[0], k), q(a, k), q(b, k), mul(t, k))
  }
}
/** A round bar through the given (point, radius) stations, closed at both ends. */
function bar(p: Part, st: [V3, number][], sides: number) {
  const d = unit(sub(st[st.length - 1][0], st[0][0])), x = unit(Math.abs(d[2]) > 0.9 ? crs(d, [1, 0, 0]) : crs(d, [0, 0, 1])), y = crs(d, x)
  loft(() => p, st.map(([c, r]) => Array.from({ length: sides }, (_, k) => add(c, add(mul(x, r * Math.cos((k / sides) * TAU)), mul(y, r * Math.sin((k / sides) * TAU)))))), false)
  for (const [c, r, s] of [[...st[0], -1], [...st[st.length - 1], 1]] as [V3, number, number][]) {
    const q = Array.from({ length: sides }, (_, k) => add(c, add(mul(x, r * Math.cos((k / sides) * TAU)), mul(y, r * Math.sin((k / sides) * TAU)))))
    for (let k = 1; k + 1 < sides; k++) tri(p, q[0], q[k], q[k + 1], mul(d, s))
  }
}

// --- Plan of the bowl.
const oval = (a: number, b: number, e: number) => (f: number) => Math.pow(Math.pow(Math.abs(Math.cos(f) / a), e) + Math.pow(Math.abs(Math.sin(f) / b), e), -1 / e)
const rIn = oval(65.9, 93.7, 2.8), rOut = oval(106, 132.3, 2.5)
/** The terrace's round edge (OSM way/121462312), seen from the bowl's middle. */
const rRim = (f: number) => { const c = Math.cos(f); return -CU * c + Math.sqrt(134.4 ** 2 - CU * CU * (1 - c * c)) }
const onBowl = (f: number, r: number, z: number): V3 => [CU + r * Math.cos(f), r * Math.sin(f), z]

// --- The upper tiers and roofs, as tables over |v|; east first. Read off the solved photos, see the header.
const ePier = [7.35, 22.1, 37, 52.4, 68.9, 83.2, 95.5, 106.2, 114.2] // v of the piers' heads, both sides of the middle
const eBackU = curve([[0, 122.5], [22, 121.5], [37, 119], [52.5, 114.8], [69, 107.3], [83, 98.3], [95.5, 88], [106, 77.5], [115, 67]])
const eBackZ = curve([[0, 38.3], [22, 37.4], [37, 35.9], [52.5, 34], [69, 31.8], [83, 29.5], [95.5, 27.3], [106, 25.7], [115, 24.6]])
const eLipU = curve([[0, 85.3], [25, 84.2], [47, 81], [63, 76.7], [80, 70.5], [103, 59.5]])
const wBackU = curve([[0, -122], [40, -121], [62, -118.3], [80, -112.5], [92, -105], [100, -95.5], [106, -81], [110.5, -58]])
const wBackZ = curve([[0, 44.8], [40, 43.4], [62, 41.5], [80, 38.8], [92, 36], [100, 32.6], [106, 28.6], [110.5, 24.3]])
const wLipU = curve([[0, -79.4], [21, -78.6], [47, -76], [63, -71], [80, -60.5], [97, -47.7]])

type Tier = { lip: (s: number) => P2; back: (s: number) => P2; z0: number; zb: (s: number) => number; under: number }
/** Sections run from s = -1 (south end) to 1 (north end). */
const EAST: Tier = { lip: (s) => [eLipU(103 * s), 103 * s], back: (s) => [eBackU(115 * s), 115 * s], z0: 17.6, zb: (s) => eBackZ(115 * s), under: 4.2 }
/** The west back line turns the corner, so it runs on its own length. */
const wArc = (() => {
  const v: number[] = [], L: number[] = [0]
  for (let i = 0; i <= 400; i++) { v.push((110.5 * i) / 400); if (i) L.push(L[i - 1] + Math.hypot(v[i] - v[i - 1], wBackU(v[i]) - wBackU(v[i - 1]))) }
  return (s: number) => { const x = Math.abs(s) * L[400]; let i = 1; while (i < 400 && L[i] < x) i++; return Math.sign(s) * (v[i - 1] + ((v[i] - v[i - 1]) * (x - L[i - 1])) / (L[i] - L[i - 1])) }
})()
const wLipV = (s: number) => 97 * Math.sign(s) * Math.min(1, 1.12 * Math.abs(s) - 0.12 * s * s)
const WEST: Tier = { lip: (s) => [wLipU(wLipV(s)), wLipV(s)], back: (s) => [wBackU(wArc(s)), wArc(s)], z0: 14.9, zb: (s) => wBackZ(wArc(s)), under: 3.4 }

const eInV = (s: number) => 101.5 * s, eOutV = (s: number) => 121.7 * s
const eInU = curve([[0, 86], [41, 86], [52.7, 84.4], [63.7, 81.8], [73, 78], [81, 73.5], [88, 68.2], [96, 60.5], [101.5, 54]])
const eInZ = curve([[0, 48.4], [20, 47], [35, 45], [51, 42.3], [67, 39], [82, 35.8], [95, 33.2], [101.5, 32]])
const eOutU = curve([[0, 135.3], [15, 134.4], [31.8, 131.3], [47.5, 127], [60.5, 121.5], [73, 114.5], [83, 107.5], [93, 99.5], [101.5, 91.3], [110, 81.8], [115.5, 74.8], [121.7, 65.5]])
const eOutZ = curve([[0, 44], [18, 43.3], [30, 42.2], [50, 39.5], [74, 36], [88, 33.7], [100, 32.3], [121.7, 30.4]])
const wInU = curve([[0, -74.3], [20, -73.5], [45, -70.5], [62, -67], [82, -60.8], [100, -56], [115, -52.3], [128, -48], [139.5, -40]])
const wInZ = curve([[0, 65.3], [20, 65.1], [45, 64.5], [63, 63.3], [83, 61.8], [100, 59.4], [113, 56.8], [128, 53.2], [139.5, 51.2]])
const wOutU = curve([[0, -146.2], [26, -143.6], [50, -137.3], [62, -132.5], [73, -126.5], [82, -121], [92, -114.8], [100, -108.8], [108, -101.5], [114, -94.5], [120, -85.5], [126, -75], [131, -64.5], [136, -52], [139.5, -43]])
const wOutZ = curve([[0, 54.7], [60, 54.9], [95, 55.1], [113, 54], [128, 52.2], [139.5, 51]])

export function build(D: boolean) {
  const conc = new Part(), seat = new Part(), white = new Part(), roof = new Part(), win = new Part(), lamp = new Part(), dark = new Part()

  // --- The lower tier, a closed ring let into the ground, and the terrace round it.
  const nf = D ? 96 : 48, n1 = D ? 15 : 4
  const rows = (d0: number, z0: number, d1: number, z1: number, n: number): P2[] => {
    const o: P2[] = [[d0, z0]]
    for (let i = 0; i < n; i++) {
      const d = d0 + ((d1 - d0) * (i + 1)) / n, z = z0 + ((z1 - z0) * i) / n, h = (z1 - z0) / n
      if (D) o.push([d, z + 0.72 * h], [d, z + h]); else o.push([d - (d1 - d0) / n, z + h], [d, z + h])
    }
    return o
  }
  const Z1 = 1.1
  const bowl = Array.from({ length: nf }, (_, i) => {
    const f = (i / nf) * TAU, a = rIn(f), b = rOut(f), c = Math.max(b + 1, rRim(f))
    return [onBowl(f, a, 0), ...rows(a, Z1, b, T, n1).map(([r, z]) => onBowl(f, r, z)), onBowl(f, c, T), onBowl(f, c, 0)]
  })
  // faces: 0 front wall, then two a step, then terrace, rim, underside
  const step = (k: number, n: number) => k >= 1 && k <= 2 * n
  loft((k) => (step(k, n1) && (!D || k % 2 === 1) ? seat : conc), bowl, true)

  // --- The two upper tiers.
  const nT = D ? 36 : 24, nU = D ? 17 : 4
  const tier = (q: Tier) => {
    const S = Array.from({ length: nT + 1 }, (_, i) => -1 + (2 * i) / nT)
    loft((k) => (step(k, nU) && (!D || k % 2 === 1) ? seat : conc), S.map((s) => {
      const a = q.lip(s), b = q.back(s), W = Math.hypot(b[0] - a[0], b[1] - a[1]), zb = q.zb(s)
      const P = ([d, z]: P2): V3 => [a[0] + ((b[0] - a[0]) * d) / W, a[1] + ((b[1] - a[1]) * d) / W, z]
      return [[0, q.z0 - 1.7] as P2, ...rows(0, q.z0, W - 1.2, zb, nU), [W - 1.2, zb + 1] as P2, [W, zb + 1] as P2, [W, zb - q.under] as P2].map(P)
    }), false, conc)
  }
  tier(EAST); tier(WEST)
  /** Direction, width and heights of a tier at s. */
  const cut = (q: Tier, s: number) => {
    const a = q.lip(s), b = q.back(s), W = Math.hypot(b[0] - a[0], b[1] - a[1]), e: P2 = [(b[0] - a[0]) / W, (b[1] - a[1]) / W], zb = q.zb(s)
    return { a, b, W, e, zb, z: (d: number) => q.z0 + ((zb - q.z0) * d) / (W - 1.2), low: (d: number) => q.z0 - 1.7 + ((zb - q.under - q.z0 + 1.7) * d) / W }
  }
  /** The s at which a tier's back line passes v. */
  const sAt = (q: Tier, v: number) => { let lo = -1, hi = 1; for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2; if (q.back(m)[1] < v) lo = m; else hi = m } return (lo + hi) / 2 }

  // --- The roofs, closed all round: a thin edge over the seats, deepest over the back row.
  const nR = D ? 64 : 40
  type Edge = { p: V3; q: V3; k: number } // edge over the seats, back edge, thickness factor
  const ER = (s: number): Edge => ({ p: [eInU(eInV(s)), eInV(s), eInZ(eInV(s))], q: [eOutU(eOutV(s)), eOutV(s), eOutZ(eOutV(s))], k: 1 - 0.5 * Math.abs(s) })
  const WR = (s: number): Edge => { const v = 139.5 * Math.sin((s * Math.PI) / 2) * 0.35 + 139.5 * s * 0.65; return { p: [wInU(v), v, wInZ(v)], q: [wOutU(v), v, wOutZ(v)], k: 1 - 0.72 * Math.pow(Math.abs(v / 139.5), 2.2) } }
  const skin = (e: Edge, front: number, back: number, belly: P2[], hump: number): V3[] => {
    const d = (z: number): V3 => [0, 0, z], o = unit([e.p[0] - e.q[0], e.p[1] - e.q[1], 0])
    const L: V3[] = [e.p]
    if (D) L.push(add(mix(e.p, e.q, 0.33), d(hump * 0.8 * e.k)), add(mix(e.p, e.q, 0.67), d(hump * e.k)))
    else L.push(add(mix(e.p, e.q, 0.5), d(hump * e.k)))
    L.push(e.q)
    if (D) L.push(add(e.q, add(mul(o, -0.5 * e.k), d(-back * 0.5 * e.k))))
    L.push(add(e.q, d(-back * e.k)), ...belly.map(([t, z]) => add(mix(e.p, e.q, t), d(-z))), add(e.p, d(-front * e.k)))
    if (D) L.push(add(e.p, add(mul(o, 0.7 * e.k), d(-front * 0.5 * e.k))))
    return L
  }
  /** How far the west roof's underside hangs below the line between its edges: a deep wing, lowest near the front. */
  const wDrop = (v: number): P2[] => { const k = 1 - 0.9 * Math.pow(Math.abs(v / 139.5), 4); return [[0.72, 8.1 * k], [0.2, 13.6 * k]] }
  const RS = Array.from({ length: nR + 1 }, (_, i) => -1 + (2 * i) / nR)
  const top = D ? 3 : 2 // the faces of the upper side
  loft((k) => (k < top ? roof : white), RS.map((s) => skin(ER(s), 1.4, 1.5, [[0.74, 3.4 * ER(s).k]], 0.9)), false, white)
  loft((k) => (k < top ? roof : white), RS.map((s) => skin(WR(s), 4.6, 2.8, wDrop(WR(s).p[1]), 0.6)), false, white)
  /** Height of the west roof's upper side. */
  const wTop = (u: number, v: number) => { const t = (u - wInU(v)) / (wOutU(v) - wInU(v)); return wInZ(v) + (wOutZ(v) - wInZ(v)) * t }

  // --- East: eighteen raking piers, their white heads and the glass fence between them.
  const eBelly = (s: number) => { const e = ER(s); return mix(e.p, e.q, 0.74)[2] - 3.4 * e.k }
  for (const side of [-1, 1]) for (const v of ePier) {
    const s = sAt(EAST, side * v), c = cut(EAST, s), W = c.W, h = c.zb
    const inn = Math.max(5, 0.62 * W)
    plate(conc, c.a, c.e, [[W + 1.8, T - 0.5], [W + 4.2, h - 0.6], [W - 0.6, h - 0.6], [inn, c.low(inn) + 0.4], [W - 4.5, T - 0.5]], 1.0)
    plate(white, c.a, c.e, [[W + 1.4, h - 1.0], [W + 4.0, h - 1.0], [W + 3.2, eBelly(s) + 0.9], [W + 1.0, eBelly(s) + 0.9]], 0.8)
    if (D) { // the strut from the pier head in to the roof
      const z = c.z(W - 5)
      plate(white, c.a, c.e, [[W - 5.4, z - 0.4], [W - 4.9, z - 0.4], [W - 1.2, eBelly(s) + 0.7], [W - 1.8, eBelly(s) + 0.7]], 0.4)
    }
  }
  /** A thin closed fence along a tier's back wall. */
  const fence = (q: Tier, lo: number, hi: number, part: Part, h: number, n: number) => loft(() => part, Array.from({ length: n + 1 }, (_, i) => {
    const s = lo + ((hi - lo) * i) / n, c = cut(q, s), P = (d: number, z: number): V3 => [c.a[0] + c.e[0] * d, c.a[1] + c.e[1] * d, z]
    return [P(c.W - 0.75, c.zb + 0.8), P(c.W - 0.45, c.zb + 0.8), P(c.W - 0.45, c.zb + h), P(c.W - 0.75, c.zb + h)]
  }), false, part)
  fence(EAST, -0.985, 0.985, win, 2.1, nT)

  // --- West: the long white building under the stand, with wings that taper off to the ground (way/121462316).
  const top3 = 25.6, DECK = 24.4
  const prism = (part: Part, plan: P2[], z: (p: P2) => number, foot = 0.4) => { // upright walls on a convex plan, a sloping top
    const m: P2 = [plan.reduce((a, b) => a + b[0], 0) / plan.length, plan.reduce((a, b) => a + b[1], 0) / plan.length]
    plan.forEach((a, i) => {
      const b = plan[(i + 1) % plan.length], g: V3 = [b[1] - a[1], a[0] - b[0], 0], s = g[0] * ((a[0] + b[0]) / 2 - m[0]) + g[1] * ((a[1] + b[1]) / 2 - m[1]) < 0 ? -1 : 1
      quad(part, [...a, foot], [...b, foot], [...b, z(b)], [...a, z(a)], mul(g, s))
      if (i > 0 && i + 1 < plan.length) { tri(part, [...plan[0], z(plan[0])], [...a, z(a)], [...b, z(b)], [0, 0, 1]); tri(part, [...plan[0], foot], [...a, foot], [...b, foot], [0, 0, -1]) }
    })
  }
  const ends: [number, number, number, number][] = [[1, 217, -124.3, -108.7], [-1, 221.6, -119.6, -103.6]]
  prism(conc, [[-121.8, -90], [-122.4, 90], [-93.5, 90], [-93.5, -90]], () => DECK, 0.2)
  for (const [s, vE, uo, ui] of ends) {
    const uw = s > 0 ? -127 : -126.2, z = (p: P2) => (Math.abs(p[1]) < 113 ? top3 : top3 + ((T + 0.9 - top3) * (Math.abs(p[1]) - 112)) / (vE - 112))
    const uAt = (v: number) => -122 + ((uo + 122) * (Math.abs(v) - 112)) / (vE - 112)
    prism(white, [[uw, s * 84], [uw, s * 112], [-95.5, s * 112], [-95.5, s * 84]], () => top3)
    const uiA = s > 0 ? -107.6 : -105
    prism(white, [[-122, s * 111.4], [uo, s * vE], [ui, s * vE], [uiA, s * 111.4]], (p) => (Math.abs(p[1]) < 113 ? top3 - 0.2 : T + 0.9))
    // window bands in both long sides of the wing
    for (let row = 0; row < 3; row++) {
      const z0 = T + 2.4 + row * 3.1, z1 = z0 + 1.3
      for (let v = 114; v < vE; v += D ? 7.6 : 200) {
        const w = D ? 5.8 : ((top3 - z1 - 0.9) / (top3 - T - 0.9)) * (vE - 112) - 2.5
        if (z([0, v + w]) < z1 + 0.5) break
        const vm = v + w / 2, tt = (vm - 112) / (vE - 112)
        const dW: P2 = [(uo + 122) / (vE - 111.4), s], lW = Math.hypot(...dW), dE: P2 = [(ui - uiA) / (vE - 111.4), s], lE = Math.hypot(...dE)
        box(win, [uAt(vm), s * vm], [dW[0] / lW, dW[1] / lW], w / 2, 0.16, z0, z1)
        box(win, [uiA + (ui - uiA) * tt, s * vm], [dE[0] / lE, dE[1] / lE], w / 2, 0.16, z0, z1)
        if (!D) break
      }
    }
    if (D) for (let row = 0; row < 3; row++) for (const k of [0, 1, 2]) box(win, [uw, s * (89 + k * 9)], [0, 1], 3, 0.16, T + 2.4 + row * 3.1, T + 3.7 + row * 3.1)
  }
  // Three storeys of glass behind white bands, and the two broad stairs up to the concourse.
  const stairs: P2[] = [[-39, -27], [24, 36]], bays: P2[] = [[-83, -39.4], [-26.6, 23.6], [36.4, 83]]
  for (const [a, b] of bays) {
    const m: P2 = [-122.2, (a + b) / 2], h = (b - a) / 2
    for (let r = 0; r < 3; r++) {
      box(win, m, [0, 1], h - 0.1, 0.7, T + 0.5 + r * 3.95, T + 3.0 + r * 3.95)
      box(white, m, [0, 1], h, D ? 2.4 : 1.8, T + 3.0 + r * 3.95, T + 4.45 + r * 3.95 + (r === 2 ? 0.6 : 0))
    }
    if (D) for (let v = a + 3.6; v < b - 2; v += 7.1) box(white, [-124.1, v], [0, 1], 0.22, 0.3, 0.6, T + 11.4)
  }
  for (const [a, b] of stairs) {
    const u0 = -121, u1 = -146, n = D ? 14 : 1, m = (a + b) / 2, S: V3[][] = [a, b].map((v) => {
      const L: V3[] = [[u0, v, 0], [u0, v, DECK + 0.05]]
      if (!D) L.push([-124.5, v, DECK + 0.05], [u1, v, T + 0.1])
      else { L.push([-124.5, v, DECK + 0.05]); for (let i = 1; i <= n; i++) { const u = -124.5 + ((u1 + 124.5) * i) / n, z = DECK + ((T + 0.1 - DECK) * i) / n; L.push([-124.5 + ((u1 + 124.5) * (i - 1)) / n, v, z], [u, v, z]) } }
      L.push([u1, v, 0]); return L
    })
    loft(() => conc, S, false, conc)
    if (D) for (const v of [a + 0.08, m, b - 0.08]) for (const q of [[[122, DECK - 0.3], [124.4, DECK - 0.3], [124.4, DECK + 1.1], [122, DECK + 1.1]], [[124.4, DECK - 0.3], [145.8, T - 0.2], [145.8, T + 1.1], [124.4, DECK + 1.1]]] as P2[][]) plate(white, [0, v], [-1, 0], q, v === m ? 0.16 : 0.36)
  }
  // The frames that carry the west tier over that deck, the cores between them, and the posts under the roof's back.
  const wBelly = (u: number, v: number) => {
    const t = (u - wInU(v)) / (wOutU(v) - wInU(v)), k = 1 - 0.72 * Math.pow(Math.abs(v / 139.5), 2.2), [b, a] = wDrop(v)
    return wTop(u, v) - at([[0, 4.6 * k], a, b, [1, 2.8 * k]], t)
  }
  for (const v of [7.1, 21.4, 35.7, 50, 64.3, 78.6]) for (const side of [-1, 1]) {
    const s = sAt(WEST, side * v), c = cut(WEST, s), W = c.W, d0 = 0.52 * W
    plate(conc, c.a, c.e, [[W - 4.4, DECK - 0.3], [W + 0.6, c.zb - 1.2], [W - 1.4, c.zb - 1.2], [d0, c.low(d0) + 0.4], [d0 + 1, DECK - 0.3]], D ? 1.1 : 1.4)
    if (D || v === 64.3) { const b = c.b; box(white, [b[0] + 0.6, b[1]], [0, 1], 0.45, 0.45, c.zb + 0.5, wBelly(b[0], b[1]) + 0.6) }
  }
  for (const v of D ? [-71.4, -57, -42.8, -14.3, 0, 14.3, 42.8, 57, 71.4] : [-50, 0, 50]) {
    const s = sAt(WEST, v), c = cut(WEST, s), d = 0.68 * c.W
    box(D ? win : conc, [c.a[0] + c.e[0] * d, c.a[1] + c.e[1] * d], [-c.e[1], c.e[0]], D ? 3.6 : 9, 2.6, DECK - 0.3, c.low(d) + 0.6)
  }
  // Under the west lip: the glazed boxes, and the balcony in front of them.
  {
    const n = D ? 18 : 8, sec = (d0: number, d1: number, z0: number, z1: number, lo: number, hi: number) => Array.from({ length: n + 1 }, (_, i): V3[] => {
      const c = cut(WEST, lo + ((hi - lo) * i) / n), P = (d: number, z: number): V3 => [c.a[0] + c.e[0] * d, c.a[1] + c.e[1] * d, z]
      return [P(d0, z0), P(d1, z0), P(d1, z1), P(d0, z1)]
    })
    loft(() => win, sec(6, 8, D ? 8.3 : 4, 15.2, -0.6, 0.6), false, win)
    if (D) loft(() => conc, sec(5.8, 8.2, 4, 8.6, -0.605, 0.605), false, conc) // its plinth on the rows
    loft(() => conc, sec(1.2, 6.6, 9.4, 11.1, -0.42, 0.42), false, conc)
  }

  // --- The masts through the west roof, with four stays each.
  for (const s of [-1, 1]) {
    const m: P2 = [-82, s * 99], q = (z: number): V3 => [...m, z]
    bar(white, D ? [[q(T - 0.5), 1.95], [q(74), 1.9], [q(76), 1.55], [q(80.4), 1.45]] : [[q(T - 0.5), 1.95], [q(75), 1.85], [q(84), 1.3]], D ? 16 : 10)
    if (D) { bar(white, [[q(80.3), 2.1], [q(81.2), 2.1]], 12); bar(white, [[q(81.1), 1.3], [q(84), 1.0]], 12); bar(white, [[q(83.9), 0.16], [q(87.5), 0.1]], 6) }
    for (const [u, v] of [[-107, 74], [-65, 78], [-63, 119], [-93, 112]]) {
      const e: V3 = [u, s * v, wTop(u, s * v) + 0.1], b = q(79)
      bar(white, [[b, 0.24], [e, 0.24]], D ? 6 : 4)
      if (D) bar(white, [[mix(e, b, 0.1), 0.5], [mix(e, b, -0.01), 0.55]], 8) // its anchor on the roof
    }
  }

  // --- The dark screens that close the open ends, on the terrace (2022 to 2026). They pass outside its concrete blocks.
  for (const [side, zE, zF, zW] of [[1, 35.5, 35, 26], [-1, 26.5, 27, 24]]) {
    const L: V3[] = [[108, 146, zE], [82, 141, zE], [76, 158, zF], [-53, 156.9, zW], [-61.5, 150, zW], [-57.5, 137, zW]]
    const nrm = (a: V3, b: V3): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, (a[0] - b[0]) / l] } // to the outside
    loft(() => dark, L.map(([u, v, z], k): V3[] => {
      const a = nrm(L[Math.max(0, k - 1)], L[Math.max(1, k)]), b = nrm(L[Math.min(4, k)], L[Math.min(5, k + 1)]), m = 0.6 / (1 + a[0] * b[0] + a[1] * b[1])
      const o: P2 = [u + (a[0] + b[0]) * m, v + (a[1] + b[1]) * m]
      return [[u, side * v, 0], [o[0], side * o[1], 0], [o[0], side * o[1], z], [u, side * v, z]]
    }), false, dark)
    if (D) for (let k = 0; k < 5; k++) { // the steel frames behind them, on the bowl's side
      const a = L[k], b = L[k + 1], l = Math.hypot(b[0] - a[0], b[1] - a[1]), n = nrm(a, b), c = Math.max(1, Math.round(l / 12))
      if (k === 1 || k === 3) continue // short corner pieces
      for (let i = 0; i < c; i++) {
        const q = mix(a, b, (i + 0.5) / c), o: P2 = [q[0], side * q[1]], e: P2 = [-n[0], -side * n[1]], z = q[2]
        plate(dark, o, e, [[-0.1, z - 0.6], [2.6, z - 0.6], [2.6, z - 1.1], [-0.1, z - 1.1]], 0.3)
        plate(dark, o, e, [[2.3, z - 0.8], [2.75, z - 0.8], [4.4, T - 0.4], [3.95, T - 0.4]], 0.35)
        for (let h = T + 3.6; h < z - 3; h += 4.2) { const d = 2.5 + (1.65 * (z - h)) / (z - T); plate(dark, o, e, [[-0.1, h], [d, h], [d, h - 0.4], [-0.1, h - 0.4]], 0.28) }
      }
    }
  }

  if (D) detail()

  function detail() {
    // Aisles of the lower tier: slabs over the steps.
    for (let i = 0; i < 48; i++) {
      const f = ((i + 0.5) / 48) * TAU, a = rIn(f), b = rOut(f), e: P2 = [Math.cos(f), Math.sin(f)], h = (T - Z1) / n1
      plate(conc, [CU, 0], e, [[a + 0.12, Z1 - 0.3], [a + 0.12, Z1 + 0.16], [b - 0.1, T + 0.12], [b - 0.1, T - h]], 1.5)
    }
    // Upper tiers: aisles, and the gates in the bays between the piers.
    const gates = (q: Tier, vs: number[], d0: number, len: number) => vs.forEach((v) => {
      const s = sAt(q, v), c = cut(q, s), t: P2 = [-c.e[1], c.e[0]], P = (d: number, x: number): P2 => [c.a[0] + c.e[0] * d + t[0] * x, c.a[1] + c.e[1] * d + t[1] * x]
      const D0 = d0 * c.W, m = D0 + len / 2, z0 = c.z(D0) - 0.6, z1 = c.z(D0) + 2.9
      for (const x of [-2.05, 2.05]) box(conc, P(m, x), t, 0.35, len / 2, z0, z1)
      box(conc, P(m, 0), t, 1.8, len / 2 - 0.08, z1 - 0.7, z1 - 0.06)
      box(win, P(m + 0.6, 0), t, 1.92, len / 2 - 0.9, z0 + 0.1, z1 - 0.6)
    })
    const aisles = (q: Tier, vs: number[], from: number) => vs.forEach((v) => {
      const c = cut(q, sAt(q, v)), E = c.W - 1.3, h = (c.zb - q.z0) / nU, a = from * c.W + 0.1
      plate(conc, c.a, c.e, [[a, c.z(a) - 0.4], [a, c.z(a) + 0.16], [E, c.z(E) + 0.14], [E, c.z(E) - h]], 1.4)
    })
    const eMid = [0, ...[14.7, 29.6, 44.7, 60.7, 76, 89.4, 100.8].flatMap((v) => [v, -v])], wUp = [0, ...[14.3, 28.6, 42.9, 57.2, 71.5, 84].flatMap((v) => [v, -v])], wLow = [10.5, 33.5, 53.5, 88].flatMap((v) => [v, -v])
    gates(EAST, eMid, 0.27, 5); aisles(EAST, eMid, 0.42)
    aisles(EAST, ePier.slice(0, 8).flatMap((v) => [v, -v]), 0.03)
    gates(WEST, wUp, 0.6, 5); gates(WEST, wLow.slice(0, 6), 0.13, 4.4)
    aisles(WEST, [21.4, 35.7, 50, 64.3, 78.6, 92, 102].flatMap((v) => [v, -v]), 0.03); aisles(WEST, wUp, 0.75)
    // The guests' box in the middle of the west tier.
    {
      const c = cut(WEST, 0), z = (d: number) => c.z(d), u = (d: number) => c.a[0] - d
      for (const x of [-16.5, 16.5]) plate(conc, [c.a[0], x], [-1, 0], [[9.4, z(9.4) - 0.5], [9.4, z(9.4) + 1.3], [18.6, z(18.6) + 1.3], [18.6, z(18.6) - 0.5]], 0.5)
      box(conc, [u(9.6), 0], [0, 1], 16.6, 0.3, z(9.6) - 0.6, z(9.6) + 1.25)
      box(win, [u(18.4), 0], [0, 1], 16.4, 0.5, z(18.4) - 1.5, z(18.4) + 1.6)
    }
    // The two entrances in the lower west tier.
    for (const v of [-61, 61]) {
      const f = Math.atan2(v, -84 - CU), e: P2 = [Math.cos(f), Math.sin(f)], t: P2 = [-e[1], e[0]], r0 = rIn(f) + 13, z = Z1 + ((T - Z1) * 13) / (rOut(f) - rIn(f))
      const P = (d: number, x: number): P2 => [CU + e[0] * (r0 + d) + t[0] * x, e[1] * (r0 + d) + t[1] * x]
      for (const x of [-2.2, 2.2]) box(conc, P(3, x), t, 0.35, 3, z - 0.6, z + 2.7)
      box(conc, P(3, 0), t, 1.95, 2.92, z + 2.0, z + 2.64); box(win, P(3.6, 0), t, 2.06, 2.1, z - 0.5, z + 2.1)
    }
    // Posts of the fences behind the back rows.
    for (const [q, lo, hi, n] of [[EAST, -0.97, 0.97, 72]] as [Tier, number, number, number][]) for (let i = 0; i <= n; i++) {
      const c = cut(q, lo + ((hi - lo) * i) / n)
      box(roof, [c.a[0] + c.e[0] * (c.W - 0.6), c.a[1] + c.e[1] * (c.W - 0.6)], [-c.e[1], c.e[0]], 0.1, 0.27, c.zb + 0.8, c.zb + 2.2)
    }
    // Joints across the roofs' upper sides, as low ribs.
    for (const [E, h] of [[ER, 0.9], [WR, 0.6]] as [(s: number) => Edge, number][]) for (let i = -7; i <= 7; i++) {
      const e = E(i / 8), L = Math.hypot(e.q[0] - e.p[0], e.q[1] - e.p[1]), z = (t: number) => e.p[2] + (e.q[2] - e.p[2]) * t + e.k * h * (t < 0.33 ? (0.8 * t) / 0.33 : t < 0.67 ? 0.8 + (0.2 * (t - 0.33)) / 0.34 : (1 - t) / 0.33)
      for (const [a, b] of [[0.02, 0.33], [0.33, 0.67], [0.67, 0.98]]) plate(white, [e.p[0], e.p[1]], [(e.q[0] - e.p[0]) / L, (e.q[1] - e.p[1]) / L], [[a * L, z(a) - 0.25], [a * L, z(a) + 0.2], [b * L, z(b) + 0.2], [b * L, z(b) - 0.25]], 0.4)
    }
    // Pairs of struts from the pier heads up along the roof.
    for (const g of [-1, 1]) for (const v of ePier) for (const h of [-1, 1]) {
      const c = cut(EAST, sAt(EAST, g * v)), V = g * v + h * 5.2
      if (Math.abs(V) > 113) continue
      const k = sAt(EAST, V), d = cut(EAST, k), z = eBelly(k)
      bar(roof, [[[c.a[0] + c.e[0] * (c.W + 1.6), c.a[1] + c.e[1] * (c.W + 1.6), c.zb + 0.6], 0.2], [[d.a[0] + d.e[0] * (d.W + 1), d.a[1] + d.e[1] * (d.W + 1), z + 0.5], 0.2]], 5)
    }
    // Ribs under the seats of the east tier, seen from the terrace: one ring beam half way up.
    for (const [q, lo, hi] of [[EAST, -0.97, 0.97], [WEST, -0.62, 0.62]] as [Tier, number, number][]) loft(() => conc, Array.from({ length: 33 }, (_, i) => {
      const c = cut(q, lo + ((hi - lo) * i) / 32), d = 0.8 * c.W, P = (x: number, z: number): V3 => [c.a[0] + c.e[0] * x, c.a[1] + c.e[1] * x, z]
      return [P(d, c.low(d) - 1.1), P(d + 0.7, c.low(d) - 1.1), P(d + 0.7, c.low(d + 0.7) + 0.4), P(d, c.low(d) + 0.4)]
    }), false, conc)
    // Floodlights: rows along both roof edges.
    for (let i = 0; i < 40; i++) {
      const s = -0.8 + (1.6 * (i + 0.5)) / 40, e = ER(s), g = ER(s + 0.01), t = unit(sub(g.p, e.p)), tt = Math.hypot(t[0], t[1])
      box(lamp, [e.p[0] + 0.9, e.p[1]], [t[0] / tt, t[1] / tt], 0.8, 0.35, e.p[2] - 0.2, e.p[2] + 0.75)
    }
    for (const [a, b] of [[-88, -62], [-24, 24], [62, 88]]) for (let v = a; v < b; v += 3.2) {
      const U = (x: number) => wInU(x) + 0.15 * (wOutU(x) - wInU(x)), du = (U(v + 1) - U(v - 1)) / 2, l = Math.hypot(du, 1), z = wBelly(U(v), v)
      box(lamp, [U(v), v], [du / l, 1 / l], 1.25, 0.45, z - 0.9, z + 0.6)
    }
    // Joints of the undersides, one to a bay, as low ribs.
    for (const v of ePier) for (const g of [-1, 1]) {
      const e = ER(((g * v) / 121.7) * 1.07), A = add(e.p, [0, 0, -1.4 * e.k]), B = add(mix(e.p, e.q, 0.74), [0, 0, -3.4 * e.k]), L = Math.hypot(B[0] - A[0], B[1] - A[1])
      plate(roof, [A[0], A[1]], [(B[0] - A[0]) / L, (B[1] - A[1]) / L], [[1, A[2] + (B[2] - A[2]) / L + 0.3], [L - 0.5, B[2] + 0.3], [L - 0.5, B[2] - 0.25], [1, A[2] + (B[2] - A[2]) / L - 0.25]], 0.35)
    }
    for (let v = -114; v <= 114; v += 12) {
      const q = (t: number): P2 => { const u = wInU(v) + t * (wOutU(v) - wInU(v)); return [-u, wBelly(u, v)] }
      for (const [a, b] of [[0.03, 0.2], [0.2, 0.72], [0.72, 0.97]]) { const [x, y] = [q(a), q(b)]; plate(roof, [0, v], [-1, 0], [[x[0], x[1] + 0.4], [y[0], y[1] + 0.4], [y[0], y[1] - 0.25], [x[0], x[1] - 0.25]], 0.35) }
    }
    // Stairs from the terrace up under the east tier, one to a bay.
    for (const v of [0, ...[14.7, 29.6, 44.7, 60.7, 76, 89.4, 100.8].flatMap((x) => [x, -x])]) {
      const c = cut(EAST, sAt(EAST, v)), d0 = c.W - 2, len = Math.min(17, 0.5 * c.W), n = 10, h = 0.62 * len
      const S = [-2.26, 2.26].map((x): V3[] => {
        const P = (d: number, z: number): V3 => [c.a[0] + c.e[0] * d - c.e[1] * x, c.a[1] + c.e[1] * d + c.e[0] * x, z], L = [P(d0, T - 0.3)]
        for (let i = 0; i < n; i++) L.push(P(d0 - (len * i) / n, T + (h * (i + 1)) / n), P(d0 - (len * (i + 1)) / n, T + (h * (i + 1)) / n))
        L.push(P(d0 - len, T + h - 1.3), P(d0 - 1.6, T - 0.3)); return L
      })
      loft(() => conc, S, false, conc)
      for (const x of [-2.2, 2.2]) plate(conc, [c.a[0] - c.e[1] * x, c.a[1] + c.e[0] * x], c.e, [[d0 + 0.1, T - 0.3], [d0 + 0.1, T + 1.3], [d0 - len, T + h + 1.1], [d0 - len, T + h - 1.35], [d0 - 1.6, T - 0.3]], 0.3)
    }
  }

  return [
    { part: conc, material: finish('concrete', 0xccc7bd) },
    { part: seat, material: finish('seats-grey', 0xa3abb3) },
    { part: white, material: finish('white-steel', 0xf0f0ec) },
    { part: roof, material: finish('roof-grey', 0xb4bbc1) },
    { part: win, material: { name: 'window', color: 0x46535f, roughness: 0.4 } },
    { part: lamp, material: FLOODLIGHT },
    { part: dark, material: finish('screens', 0x3a4358) },
  ] as { part: Part; material: MaterialSpec }[]
}

if (import.meta.main) {
  for (const [detail, file, maxTris, maxBytes] of [[false, `${ID}.glb`, 6000, 250_000], [true, `${ID}.detail.glb`, 40000, 1_500_000]] as const) {
    const parts = build(detail), tris = parts.reduce((n, { part }) => n + part.triangles, 0)
    const glb = writeGlb('Atatürk Olympic Stadium', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', anchor: ANCHOR, bearing: BEARING, elevation: 0, height: 84 })
    console.log(`${file}: ${tris} triangles, ${glb.length} bytes`, parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
    if (process.env.TRY !== '1' && (tris > maxTris || glb.length > maxBytes)) throw new Error(`${file}: over budget`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
  }
}
