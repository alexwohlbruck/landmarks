/**
 * Roy Thomson Hall, Toronto (1982, Arthur Erickson). Original procedural
 * geometry, CC0-1.0.
 * bun generators/tor-roy-thomson-hall.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * lowest ground. Bearing 0 (the hall is round). Anchor = centroid of OSM
 * way/141694015: -79.386369, 43.646629. Elevation 0.
 *
 * Identity (from the photos below):
 *  1. A round hall wrapped in a sloping skirt of glass, a truncated cone
 *     whose sides round over into a flat top: blue-grey and mirror-like by
 *     day, glowing at night.                          (sookie, nodora, kua)
 *  2. The bold diagonal net of pale mullions over the whole skirt, in big
 *     diamonds.                                       (sookie, nodora, kua)
 *  3. The pale band of the entrance canopy round its foot, over the
 *     glazed lobby, on a podium whose roof is the street level.  (sookie, kua)
 *
 * Plan: the skirt's foot is OSM's hall part way/169777693 (a circle 35 m in
 * radius about (-0.7, -0.5)); the podium is the outline way/141694015
 * (with part way/888791530, one level).
 * Heights: City of Toronto 3D Massing 2025 (lidar-derived) gives the top
 * tier 43.5 m across at 27.1 m average (28.6 max), rings of 52 m at 26.7
 * and 71 m at 21.3: the skirt rises from the podium to a flat top 21.5 m
 * in radius at 28 m. The profile between is drawn from sookie and nodora
 * (straight low down, rounding over near the top).
 * Ground: Mapterhorn shows the hall in its sunken garden (about 0.5 m)
 * with Simcoe and King Streets 3-4 m higher: the podium's roof, the street
 * level, is drawn at 3.8 m, the lobby 3.4 m tall on it, the canopy band
 * 1 m over that, so the skirt starts 8.2 m up.
 * Estimated: the net's spacing (28 diamonds round, about two and a half
 * tall, from sookie and nodora, drawn a little coarser than the real one so
 * it reads), the canopy's depth, the lobby's height.
 * Left out: the courtyard's glass canopies, the box office pavilion, the
 * sculptures.
 *
 * Night: the skirt is `window` (it glows, kua); the lobby `window-2`.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  sookie  "Roy thomson hall.jpg", sookie, CC BY 2.0 (by day, from the
 *          west across the park)
 *          https://commons.wikimedia.org/wiki/File:Roy_thomson_hall.jpg
 *  nodora  "Roy Thomson Hall (245786749).jpeg", Beej Nodora, CC BY-SA 3.0
 *          (by day, from the north over the courtyard)
 *          https://commons.wikimedia.org/wiki/File:Roy_Thomson_Hall_(245786749).jpeg
 *  kua     "Roy Thomson Hall Toronto.jpg", Benson Kua, CC BY-SA 2.0 (at
 *          night, from the north-west)
 *          https://commons.wikimedia.org/wiki/File:Roy_Thomson_Hall_Toronto.jpg
 * Massing: City of Toronto, 3D Massing 2025,
 * https://open.toronto.ca/dataset/3d-massing/ (Open Government Licence –
 * Toronto). No commercial imagery.
 *
 * Doubts: the skirt's profile between the measured tiers; the podium is
 * drawn solid to the outline, though parts of it are open terraces.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { capPoly, ccw, prism, save, type XY } from './atl-flatiron-building'

const skirt = new Part(), lobby = new Part(), net = new Part(), roof = new Part(), podium = new Part()

const C: XY = [-0.7, -0.5]
const N = 48 // facets round
const STREET = 3.8, LOBBY = 3.4, CANOPY = 1.0, TOP = 28
const FOOT = STREET + LOBBY + CANOPY
// The skirt's profile, [radius, z], from its foot on the canopy to the rim of the flat top.
const PROF: [number, number][] = [[35, FOOT], [33.2, 12.0], [29.4, 16.5], [26.2, 21.6], [23.6, 25.4], [21.5, TOP]]

const ring = (r: number, z: number): V3[] => Array.from({ length: N }, (_, i) => {
  const a = (i / N) * 2 * Math.PI
  return [C[0] + r * Math.cos(a), C[1] + r * Math.sin(a), z] as V3
})

// ── The podium (its roof is the street level) and the lobby under the canopy ──
const OUT: XY[] = ccw([[-24.8, -45.9], [-8.9, -41.0], [9.7, -35.3], [46.6, -24.0], [36.5, 8.5], [24.8, 45.9], [23.1, 45.4], [-41.0, 25.7], [-46.6, 24.0]])
prism(podium, OUT, 0, STREET, podium, 0.3)
// The lobby: a glazed wall on the podium's roof under the canopy.
lobby.loft([ring(34.2, STREET), ring(34.2, STREET + LOBBY)])
// The canopy band: a pale ring 1 m deep standing out from the skirt's foot.
{
  const lo = ring(36.6, STREET + LOBBY), hi = ring(36.6, FOOT), inner = ring(34.2, STREET + LOBBY)
  net.loft([lo, hi])
  for (let i = 0; i < N; i++) { const j = (i + 1) % N; net.quad(inner[i], inner[j], lo[j], lo[i]) } // soffit
  const top = ring(36.6, FOOT), rin = ring(34.9, FOOT)
  for (let i = 0; i < N; i++) { const j = (i + 1) % N; net.quad(rin[i], top[i], top[j], rin[j]) }
}

// ── The skirt and its flat top ──
const rings = PROF.map(([r, z]) => ring(r, z))
skirt.loft(rings)
capPoly(roof, rings[rings.length - 1].map(([x, y]): XY => [x, y]), TOP, true)
// the pale rim round the top
{
  const a = ring(21.5, TOP), b = ring(21.5, TOP + 0.6), c = ring(20.6, TOP + 0.6)
  net.loft([a, b])
  for (let i = 0; i < N; i++) { const j = (i + 1) % N; net.quad(c[i], b[i], b[j], c[j]) }
}

// ── The diagonal net: two families of helices over the skirt, as bold flat bars ──
/** A point on the skirt at turn fraction u and profile parameter v (0 foot … 1 rim), pushed `out` along the normal. */
function onSkirt(u: number, v: number, out: number): { p: V3; t: V3; n: V3 } {
  const s = v * (PROF.length - 1), k = Math.min(PROF.length - 2, Math.floor(s)), f = s - k
  const r = PROF[k][0] + (PROF[k + 1][0] - PROF[k][0]) * f, z = PROF[k][1] + (PROF[k + 1][1] - PROF[k][1]) * f
  const dr = PROF[k + 1][0] - PROF[k][0], dz = PROF[k + 1][1] - PROF[k][1], l = Math.hypot(dr, dz)
  const a = u * 2 * Math.PI, ca = Math.cos(a), sa = Math.sin(a)
  // outward normal of the cone: (dz, -dr) in (radial, up), normalised
  const n: V3 = [(ca * dz) / l, (sa * dz) / l, -dr / l]
  // the facets lie inside the circle: keep the bars at the facets' inradius (they stand 0.35 m off)
  const rin = r * Math.cos(Math.PI / N)
  const p: V3 = [C[0] + rin * ca + n[0] * out, C[1] + rin * sa + n[1] * out, z + n[2] * out]
  return { p, t: [-sa, ca, 0], n }
}
const LINES = 28, TURN = 1 / LINES * 2.6 / 2 // each bar climbs the skirt while turning 1.3 diamonds' width
const STEPS = 10, W = 0.42
for (const dir of [1, -1]) for (let k = 0; k < LINES; k++) {
  const pts = Array.from({ length: STEPS + 1 }, (_, i) => {
    const v = 0.02 + (0.96 * i) / STEPS
    return onSkirt(k / LINES + dir * TURN * v * 2, v, 0.35)
  })
  for (let i = 0; i < STEPS; i++) {
    const A = pts[i], B = pts[i + 1]
    const d: V3 = [B.p[0] - A.p[0], B.p[1] - A.p[1], B.p[2] - A.p[2]]
    // the bar's width runs across it, in the surface: n × d
    const side = (q: typeof A): V3 => { const c: V3 = [q.n[1] * d[2] - q.n[2] * d[1], q.n[2] * d[0] - q.n[0] * d[2], q.n[0] * d[1] - q.n[1] * d[0]]; const l = Math.hypot(...c); return [(c[0] / l) * W, (c[1] / l) * W, (c[2] / l) * W] }
    const sa = side(A), sb = side(B)
    const a0: V3 = [A.p[0] - sa[0], A.p[1] - sa[1], A.p[2] - sa[2]], a1: V3 = [A.p[0] + sa[0], A.p[1] + sa[1], A.p[2] + sa[2]]
    const b0: V3 = [B.p[0] - sb[0], B.p[1] - sb[1], B.p[2] - sb[2]], b1: V3 = [B.p[0] + sb[0], B.p[1] + sb[1], B.p[2] + sb[2]]
    // wind it to face out
    const g = [(a1[1] - a0[1]) * (b0[2] - a0[2]) - (a1[2] - a0[2]) * (b0[1] - a0[1]), (a1[2] - a0[2]) * (b0[0] - a0[0]) - (a1[0] - a0[0]) * (b0[2] - a0[2]), (a1[0] - a0[0]) * (b0[1] - a0[1]) - (a1[1] - a0[1]) * (b0[0] - a0[0])]
    if (g[0] * A.n[0] + g[1] * A.n[1] + g[2] * A.n[2] > 0) net.quad(a0, a1, b1, b0)
    else net.quad(a1, a0, b0, b1)
  }
}

await save('tor-roy-thomson-hall', 'Roy Thomson Hall', [
  { part: skirt, material: { ...PALETTE.window, color: 0x8fa5ba, roughness: 0.3 } }, // blue-grey reflective glass (sookie)
  { part: lobby, material: windowVariant(2, 0x64798a) },
  { part: net, material: finish("rth-mullion", 0xdfe4e8) }, // pale silver mullions and canopy (sookie)
  { part: roof, material: PALETTE.roof },
  { part: podium, material: PALETTE.stone },
], { height: TOP + 0.6, anchor: [43.646629, -79.386369], bearing: 0 }, 5000)
