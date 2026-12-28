/**
 * Latham-Baker House, 412 Fisher Park Circle, Greensboro, North Carolina: a Prairie style
 * house of 1913 in rock-faced granite under green tile, by Wells L. Brewer. Original
 * procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-latham-baker-house.ts
 *
 * Writes the low and the detail model. Frame: bearing 339, x out of the front (east-north-east),
 * y along it to the north, metres about the centre of the bounding box of OSM way/876636824;
 * z is read above 235.63 m and the model's y = 0 is z = BASE.
 *
 * PLAN: the OSM outline is right to about a metre. Roof edges, hips and ridges come from NC
 *   OneMap orthophotos (2010, 2012-15, 2016-19, latest), which agree within a metre.
 * HEIGHTS: no lidar covers the town and none are published. Three photos (L0 L2 L4) were
 *   solved together on 14 shared corners, residuals mostly under 5 px, and every window,
 *   pier and sill triangulated from them within 0.1 to 0.3 m. Above the lawn at the
 *   terrace (z 0.9): upper eaves 7.6, main eaves 7.4, ridge 9.9, porch eaves 4.5, chimneys
 *   11.7. Heights above the ground are good to about 0.5 m.
 * FACTS (National Register nomination, 1982, GF0040.pdf): random-coursed rock-faced
 *   granite with a smooth belt course between the storeys; long granite sills and window
 *   boxes; low hipped roof of green terra cotta tile; dormers; entrance with sidelights and
 *   transom of leaded glass on a tiled terrace; the south wing added about 1916 over a
 *   porte cochere, with a bay on brackets in its south wall. The stonemason was Andrew
 *   Leopold Schlosser. It also reports a family story that Frank Lloyd Wright drew the
 *   plans; it names Brewer as architect.
 * UNSEEN: the south and west sides and the north end past the corner; west walls are blank.
 *   The bay on the south wall is there because the nomination describes it. The porte
 *   cochere is not drawn: the front wall is closed there in 2019 and no photo shows the back.
 *   Trees hide most of the wing's front: its lower windows are the few seen in L4, the
 *   row above them is regular guesswork.
 * FROM THE AERIALS ONLY: the six dormers, the flat deck in the main roof, the two chimneys of
 *   the wing, the west part and the red tiles of the terrace; their heights are estimates.
 * ESTIMATED: wall lines under the eaves at the back, chimney depths.
 * LEFT OUT: the pattern of the stones and leaded glass, the gutters' brackets, planting,
 *   the garden walls and the carriage house, which stands apart.
 * NIGHT: the windows and the porch lantern glow; no photo shows the house after dark.
 * METAL: none.
 *
 * PHOTOS (evidence): Warren LeMay, CC0 (11 Oct 2019), commons.wikimedia.org/wiki/File:
 *   Latham-Baker_House,_Fisher_Park,_Greensboro,_NC_(...).jpg: 48987482903 (L1), 48988040706 (L2),
 *   48988041451 (L3), 48988237497 (L4); Rhpotter, CC BY-SA 3.0: Latham-Baker_House_(Greensboro,_North_Carolina)_1.jpg (L0,
 *   the only sunlit one: the colours are from it). Aerials: NC OneMap, free and unrestricted use.
 */
import { Kit, type XY } from './dur-hill-building'
import { pitched, poly, type RoofSpec } from './gso-hillside'
import type { V3 } from './mesh'
import { finish } from './palette'

const BASE = -0.6
const box = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

function build(D: boolean) {
  const base = {
    granite: finish('rock-faced-granite', 0xb9b7b1), smooth: finish('smooth-granite', 0xd6d3cb), tile: finish('green-tile', 0x86a398),
    eave: finish('grey-eave', 0x75787a), window: { name: 'window', color: 0x5d6b73, roughness: 0.35 }, tiles: finish('terrace-tile', 0xb08070),
  }
  const k = new Kit(D ? { ...base, soffit: finish('pale-soffit', 0xa3a39c), frame: finish('white-frame', 0xe4e2da), iron: finish('iron', 0x565b5e), lantern: finish('neon-lantern', 0xe8e0c8) } : base, 'granite', D)
  if (!D) Object.assign(k.parts, { frame: k.parts.smooth, iron: k.parts.eave, lantern: k.parts.eave, soffit: k.parts.eave })
  const P = k.parts, W = (a: XY, b: XY) => k.wall(a, b)
  type Wl = ReturnType<typeof W>
  /** Granite walls with the smooth belt between the storeys. */
  const body = (r: XY[], z1: number, z0 = BASE, belt = 5.2) => k.ring(r).forEach((w) => { w.rect('granite', 0, w.L, z0, z1); if (belt) { if (D) w.block('smooth', 0, w.L, belt, belt + 0.2, 0, 0.05, true); else w.rect('smooth', 0, w.L, belt, belt + 0.22, 0.03) } })
  /** A window in its smooth surround: lintel, long sill, frame, and a sash or transom bar. */
  const win = (w: Wl, a: number, b: number, z0: number, z1: number, rail = (z0 + z1) / 2, cols = 1) => {
    w.rect('smooth', a - 0.22, b + 0.22, z1 + 0.06, z1 + 0.32, 0.03)
    if (D) { w.block('smooth', a - 0.28, b + 0.28, z0 - 0.26, z0 - 0.06, 0, 0.12, true); w.block('frame', a - 0.09, b + 0.09, z0 - 0.07, z1 + 0.07, 0, 0.05) } else w.rect('smooth', a - 0.2, b + 0.2, z0 - 0.24, z0, 0.03)
    w.rect('window', a, b, z0, z1, 0.065)
    if (D) { w.rect('frame', a, b, rail - 0.03, rail + 0.03, 0.08); for (let i = 1; i < cols; i++) { const s = a + ((b - a) * i) / cols; w.rect('frame', s - 0.03, s + 0.03, z0, z1, 0.08) } }
  }
  const roof = (r: XY[], z: number, ridge: number, along: 'x' | 'y', hip: [number, number]) => {
    const [[x0, y0], , [x1, y1]] = r, t = 0.26
    const w = along === 'y' ? W([0, 0], [0, 1]) : W([0, 0], [1, 0]), [s, d, m]: [[number, number], [number, number], number] = along === 'y' ? [[y0, y1], [x1, x0], (x0 + x1) / 2] : [[x0, x1], [-y0, -y1], -(y0 + y1) / 2]
    const spec: RoofSpec = { s, d, z: [z, z], ridge: [m, ridge], hip, t }
    pitched(k, w, spec, 'tile', 'eave', 'soffit')
    // Rolls of tile along the hips and the ridge.
    if (!D) return
    const a = w.p(s[0] + hip[0], ridge, m), b = w.p(s[1] - hip[1], ridge, m), lines: [V3, V3][] = [[a, b]]
    for (const e of [0, 1]) { if (hip[0]) lines.push([w.p(s[0], z, d[e]), a]); if (hip[1]) lines.push([w.p(s[1], z, d[e]), b]) }
    for (const [p, q] of lines) roll(p, q)
  }
  const roll = (p: V3, q: V3, r = 0.09) => {
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, n = [(-(q[1] - p[1]) / l) * r, ((q[0] - p[0]) / l) * r]
    const at = (c: V3, e: number, u: number): V3 => [c[0] + n[0] * e, c[1] + n[1] * e, c[2] + u]
    for (const e of [-1, 1]) poly(P.tile, [at(p, e * 1.6, -0.02), at(q, e * 1.6, -0.02), at(q, 0, 0.13), at(p, 0, 0.13)], [0, 0, 1])
  }

  /** A hipped dormer facing out of `w`, on a roof rising `m` in one behind it. */
  const dormer = (w: Wl, z: number, m: number) => {
    const h = 0.75, e = z + h, L = w.L, b = -h / m, rr = 0.5, back = -(h + rr) / m
    w.rect('smooth', 0, L, z, e); if (D) w.rect('window', 0.25, L - 0.25, z + 0.15, e - 0.12, 0.03); if (D) for (const q of [1 / 3, 2 / 3]) w.rect('frame', 0.25 + (L - 0.5) * q - 0.03, 0.25 + (L - 0.5) * q + 0.03, z + 0.15, e - 0.12, 0.05)
    for (const s of [0, L]) poly(P.smooth, [w.p(s, z), w.p(s, e), w.p(s, e, b)], [w.u[0] * (s ? 1 : -1), w.u[1] * (s ? 1 : -1), 0])
    const f = 0.3, a0 = w.p(-f, e, f), a1 = w.p(L + f, e, f), c0 = w.p(-f, e, b), c1 = w.p(L + f, e, b), r0 = w.p(L / 2, e + rr, -0.9), r1 = w.p(L / 2, e + rr, back)
    poly(P.tile, [a0, a1, r0], [0, 0, 1]); poly(P.tile, [a0, r0, r1, c0], [0, 0, 1]); poly(P.tile, [a1, r0, r1, c1], [0, 0, 1])
    w.rect('eave', -f, L + f, e - 0.14, e, f); for (const s of [-f, L + f]) w.cross('eave', s, e - 0.14, e, b, f, s > 0); w.level('soffit', -f, L + f, e - 0.14, b, f, false)
  }
  /** A square pipe along a line of points. */
  const pipe = (pts: V3[], q = 0.05) => {
    for (let i = 0; i < pts.length - 1; i++) { const [a, b] = [pts[i], pts[i + 1]], v = Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]) < 0.01, ring = ([x, y, z]: V3): V3[] => v ? [[x - q, y - q, z], [x + q, y - q, z], [x + q, y + q, z], [x - q, y + q, z]] : [[x, y - q, z - q], [x, y + q, z - q], [x, y + q, z + q], [x, y - q, z + q]]; P.iron.loft(b[2] > a[2] ? [ring(a), ring(b)] : [ring(b), ring(a)]) }
  }

  // ---- Main block, two storeys, deeper than the front shows.
  const MZ = 8.27, main = box(-6.2, 8.5, 1.5, 16.8), mw = k.ring(main), F = mw[1]
  body(main, MZ)
  {
    // A hipped roof cut off by a flat deck, which only the aerials show.
    const o = box(-7.6, 9.5, -0.2, 18.4), i = box(-2.4, 4, 6, 12.2), O = o.map(([x, y]): V3 => [x, y, MZ]), I = i.map(([x, y]): V3 => [x, y, 10.25])
    for (let n = 0; n < 4; n++) {
      const m = (n + 1) % 4; poly(P.tile, [O[n], O[m], I[m], I[n]], [0, 0, 1]); W(o[n], o[m]).rect('eave', 0, W(o[n], o[m]).L, MZ - 0.26, MZ)
      if (D) { roll(O[n], I[n]); roll(I[n], I[m]) }
    }
    poly(P.soffit, O.map(([x, y, z]): V3 => [x, y, z - 0.26]), [0, 0, -1]); k.lid(i, 10.2, D ? 'soffit' : 'smooth')
  }
  // Front, s = y - 1.5: a broad window on each floor either side of the porch.
  for (const [a, b] of [[0.95, 2.95], [12.55, 14.4]]) { win(F, a, b, 5.8, 7.12); win(F, a - 0.02, b + 0.05, 2.12, 3.72, 3.2) }
  // Window boxes under them on carved stones.
  for (const [a, b] of [[0.8, 3.1], [12.4, 14.6]]) F.block('smooth', a, b, 1.78, 2.05, 0, D ? 0.35 : 0.2, true)
  win(mw[2], 2.2, 3.6, 5.8, 7.12); win(mw[2], 2.2, 3.6, 2.12, 3.72, 3.2)

  // ---- The entrance bay steps forward twice under its own higher roof.
  const mid = box(8.5, 9.25, 4.75, 13.8), bay = box(9.25, 11, 6.45, 12.1)
  body(mid, 8.45); body(bay, 8.45)
  roof(box(4, 13, 4.65, 13.85), 8.49, 10.66, 'y', [4.4, 4.4])
  const mf = W([9.25, 4.75], [9.25, 13.8]), bf = W([11, 6.45], [11, 12.1])
  for (const s of [0.62, 7.85]) { win(mf, s, s + 0.6, 6.5, 7.5, 7); win(mf, s, s + 0.6, 2.95, 3.9, 3.4) }
  for (const s of [0.95, 3.85]) win(bf, s, s + 0.88, 6.4, 7.72)
  for (const w of [W([9.25, 6.45], [11, 6.45]), W([11, 12.1], [9.25, 12.1])]) { win(w, 0.5, 1.2, 6.2, 7.6); win(w, 0.5, 1.2, 2.6, 4.1) }
  if (D) {
    // Rain pipes that slant back under the wide eaves.
    pipe([[12.75, 9.45, 8.22], [11.06, 8.85, 7.2], [11.06, 8.85, 6.2]]); pipe([[9.32, 4.62, 8.0], [9.32, 4.62, 1.95]]); pipe([[9.32, 13.93, 8.0], [9.32, 13.93, 1.95]])
  }
  // Door with sidelights under a transom of three lights.
  {
    const a = 0.95, b = 4.8, z = 1.95; bf.rect('frame', a - 0.12, b + 0.12, z, 4.65, 0.04)
    for (const [p, q] of [[a, a + 1.05], [a + 1.25, b - 1.25], [b - 1.05, b]]) { bf.rect('window', p, q, 4.02, 4.5, 0.06); bf.rect('window', p, q, p === a + 1.25 ? 2.05 : 2.4, 3.86, 0.06) }
    if (D) { const m = (a + b) / 2; bf.rect('frame', m - 0.06, m + 0.06, z, 3.86, 0.08); for (const s of [a + 0.5, b - 0.55]) bf.rect('frame', s, s + 0.06, 2.4, 3.86, 0.08) }
  }

  // ---- Porch: a wide hipped roof on two stone piers over the terrace.
  const PZ = 5.37, DECK = 1.93
  {
    const pr = box(9.25, 16.6, 4.95, 13.5), top = 6.25, x1 = 11, y0 = 4.95, y1 = 13.5
    const o = pr.map(([x, y]): V3 => [x, y, PZ]), a: V3 = [x1, y0 + 2.3, top], b: V3 = [x1, y1 - 2.3, top], lo = (p: V3): V3 => [p[0], p[1], p[2] - 0.28]
    poly(P.tile, [o[1], o[2], b, a], [0, 0, 1]); poly(P.tile, [o[0], o[1], a, [9.25, y0 + 2.3, top]], [0, 0, 1]); poly(P.tile, [o[2], o[3], [9.25, y1 - 2.3, top], b], [0, 0, 1])
    for (const [p, q, n] of [[o[0], o[1], [0, -1, 0]], [o[1], o[2], [1, 0, 0]], [o[2], o[3], [0, 1, 0]]] as [V3, V3, V3][]) poly(P.eave, [lo(p), lo(q), q, p], n)
    poly(P.soffit, o.map(lo), [0, 0, -1]); if (D) { roll(o[1], a); roll(o[2], b) }
    for (const y of [6.75, 11.75]) {
      const half = 0.36, x = 14.82, sq = (e: number) => box(x - half - e, x + half + e, y - half - e, y + half + e)
      k.box(sq(0.14), DECK, 3.4, 'granite'); k.box(sq(0.24), 3.4, 3.62, 'smooth', 'smooth', true); k.box(sq(0), 3.62, 5.09, 'granite')
      if (D) k.box(sq(0.06), 4.93, 5.09, 'smooth', 'smooth', true)
    }
    if (D) {
      // Hanging lantern.
      const [x, y] = [13.6, 9.17]; k.box(box(x - 0.02, x + 0.02, y - 0.02, y + 0.02), 4.35, 5.09, 'iron'); k.box(box(x - 0.13, x + 0.13, y - 0.13, y + 0.13), 3.97, 4.3, 'lantern', 'iron', true); k.box(box(x - 0.17, x + 0.17, y - 0.17, y + 0.17), 4.3, 4.37, 'iron', 'iron', true)
    }
  }
  // Terrace wall with its smooth coping, higher blocks at the piers, an iron rail between.
  {
    const r = box(8.5, 15.9, 2.0, 16.2); k.ring(r).slice(0, 3).forEach((w) => w.rect('granite', 0, w.L, BASE, DECK - 0.18)); k.box(box(8.5, 16.05, 1.85, 16.35), DECK - 0.18, DECK, 'smooth', 'tiles', true)
    for (const y of [6.75, 11.75]) { const e = y < 9 ? 1 : -1, b = box(14.3, 16.1, Math.min(y - e * 0.55, y + e * 0.65), Math.max(y - e * 0.55, y + e * 0.65)); k.box(b, DECK, 2.72, 'granite'); k.box(k.inset(b, -0.08), 2.72, 2.92, 'smooth', 'smooth', true) }
    if (D) { const w = W([15.9, 7.4], [15.9, 11.1]); for (const z of [2.05, 2.68]) w.block('iron', 0, w.L, z, z + 0.05, -0.03, 0.03, true); for (let i = 0; i <= 12; i++) { const s = (w.L * i) / 12; w.rect('iron', s - 0.02, s + 0.02, 2.05, 2.7, 0); w.behind('iron', s - 0.02, s + 0.02, 2.05, 2.7, 0) } }
  }

  // ---- South wing of about 1916. Its front is closed to the ground in the photos, so the
  // porte cochere that ran under its end is not drawn.
  {
    const S0 = -14.8, r = box(-6.4, 2.4, S0, 1.5), WZ = 7.95, w = W([2.4, S0], [2.4, 1.5]), s = (y: number) => y - S0
    k.ring(r).forEach((v, i) => { if (i === 2) return; v.rect('granite', 0, v.L, BASE, WZ); if (D) v.block('smooth', 0, v.L, 4.75, 4.95, 0, 0.05, true); else v.rect('smooth', 0, v.L, 4.75, 4.97, 0.03) })
    roof(box(-8, 4, -16.4, 6), WZ, 10.2, 'y', [5.9, 0])
    // Bay window on brackets, on the south wall.
    const c = -2, b: XY[] = [[c - 1.7, S0], [c - 1.05, S0 - 0.75], [c + 1.05, S0 - 0.75], [c + 1.7, S0]]; for (let i = 0; i < 3; i++) { const v = W(b[i], b[i + 1]); v.rect('granite', 0, v.L, 4.9, WZ - 0.2); win(v, 0.27, v.L - 0.27, 5.6, 7) }
    poly(P.granite, b.map(([x, y]): V3 => [x, y, 4.9]), [0, 0, -1])
    if (D) for (const x of [c - 1, c + 0.7]) k.box(box(x, x + 0.3, S0 - 0.6, S0), 4.4, 4.9, 'smooth', 'smooth', true)
    // Front windows: those seen below the trees, and a regular row above.
    win(w, s(-13.7), s(-12.3), 0.25, 2.2, 1.7, 2); win(w, s(-9.3), s(-7.5), 0.6, 2.55, 2.05, 3); win(w, s(-4), s(-2.1), 0.95, 2.75, 1.85, 2)
    for (const [a, q] of [[-13.4, -11.9], [-9.2, -7.7], [-4, -2.4]]) win(w, s(a), s(q), 5.4, 6.95, 6.2)
    const m = 0.375; for (const y of [-2.2, -8.3]) dormer(W([2.6, y - 1], [2.6, y + 1]), WZ + 1.4 * m, m)
    dormer(W([-6.6, -5], [-6.6, -7]), WZ + 1.4 * m, m); dormer(W([-3, -14.8], [-1, -14.8]), WZ + 1.6 * m, m)
  }

  // ---- West part behind the main block, lower and plain.
  body(box(-12.2, -6.2, 5.8, 16.2), 7.9, BASE, 5.2); roof(box(-13.6, -2, 4.4, 17.6), 7.9, 10.1, 'x', [6.2, 0])
  // Dormers on the main roof's south and north slopes, and four chimneys.
  dormer(W([2.3, 1.8], [4.3, 1.8]), MZ + 2 * 0.32, 0.32); dormer(W([4.3, 16.4], [2.3, 16.4]), MZ + 2 * 0.32, 0.32)
  for (const [x, y, z] of [[3.1, 6.1, 12.1], [2.4, 12.5, 12.1], [-4.4, -0.4, 11.4], [-6, -12.2, 10.6]]) { const b = box(x - 0.5, x + 0.5, y - 0.38, y + 0.38); k.box(b, 8.2, z, 'granite'); k.box(k.inset(b, -0.09), z, z + 0.2, 'smooth', 'smooth', true); if (D) k.box(box(x - 0.17, x + 0.17, y - 0.17, y + 0.17), z + 0.2, z + 0.55, 'tiles') }
  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= BASE
  return k
}

if (import.meta.main) for (const d of [false, true]) await build(d).write('gso-latham-baker-house', `gso-latham-baker-house${d ? '.detail' : ''}.glb`, 0, 0)
