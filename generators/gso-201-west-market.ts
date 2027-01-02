/**
 * 201 West Market Street, Greensboro, North Carolina: a four-storey modernist bank, for years
 * BB&T's, now offices of Guilford County. A concrete box with deep windows stands out over a
 * ribbon of glass, a pale balcony band and a tall arcade whose corners have no pier.
 * Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-201-west-market.ts
 *
 * Writes the low and the detail model. Frame: bearing 93.74, x along the entrance front to the
 * south, y into the building (east), metres from the middle of that front; z is read above
 * the pavement there and the model's y = 0 is z = BASE.
 *
 * PLAN: one 10 ft (3.048 m) module M: the top box is 14 x 12 M, the arcade 12 x 10 M, one M in.
 *   That is within 0.2 m of the OSM outline (way/325370732) and fits the photos.
 * HEIGHTS: none are published and there is no lidar. Three photos were solved together on that
 *   grid (40 points, mostly within 4 px): arcade 7.1, balcony band to 8.85, ribbon glass to
 *   10.54, windows 12.23 to 14.73, parapet 17.17, penthouse 20.0, each good to about 0.25 m. The
 *   glass doors come out 2.4 m high, which is right for doors.
 * ROOF: plan of the penthouse, its two open wells and the plant from NC OneMap orthophotos; its
 *   height is from one photo, the plant's heights are estimates.
 * SIGN: GUILFORD COUNTY with the county's seal on the entrance canopy, lettered as in the 2019
 *   photos; the county still met in the building in February 2026 (its meeting packets). It goes
 *   beyond STYLE.md, "Famous signs": the owner wants real signs lettered. The seal is a plain
 *   white disc: its drawing is too small to trace. The BB&T signs in the photos are left out:
 *   the bank has since been renamed.
 * UNSEEN: the south and east fronts are drawn like the two that are photographed. The aerials
 *   show only that the box overhangs them. The north canopy is seen edge on: no sign is known.
 * LEFT OUT: the garage ramp on the south, the bank's signs, paper notices, street furniture.
 * ARCHITECT: no source names one, nor a date.
 * NIGHT: the windows and the soffit lights glow; no photo shows the building after dark.
 * METAL: none; the bronze-coloured aluminium is matte in every photo.
 *
 * PHOTOS (evidence), all by Warren LeMay, CC0, 2 September 2019, commons.wikimedia.org/wiki/File:
 *   BB&T_Building,_Greensboro,_NC_(48992706943).jpg, ..._(48993445097).jpg, ..._(48993445872).jpg.
 * AERIALS: NC OneMap, free and unrestricted use (latest, 2016-19, 2012-15).
 */
import { Kit, Wall, type XY } from './dur-hill-building'
import { Pen, strokes } from './lettering'
import type { V3 } from './mesh'
import { finish } from './palette'

const M = 3.048, BASE = -1.2
const BOX = 10.54, TOP = 17.17, ARC = 7.1, BAND = 8.85, SILL = 12.23, HEAD = 14.73
/** Half a pier, the arches' radius and springing, and how far the glass stands behind. */
const P2 = 0.17, R = M / 2 - P2, SPRING = 5.5, DEEP = 0.4
const box = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]

/** The sign's bold roman capitals, height 1, as thick and thin strokes; G and C stand a little taller. */
function sign(text: string, n: number) {
  const thick = new Pen(), thin = new Pen()
  type Draw = (k: Pen, t: Pen) => void
  const ser = (t: Pen, s: number, v: number, r = 0.15) => t.moveTo([s - r, v]).lineTo([s + r, v])
  const c = (k: Pen, t: Pen) => { t.moveTo([0.72, 0.76]).quadTo([0.6, 1.03], [0.42, 1.02], n >> 1); k.moveTo([0.42, 1]).cubicTo([0.02, 0.94], [0.02, 0.08], [0.42, 0.02], n); t.moveTo([0.42, 0]).quadTo([0.62, 0], [0.72, 0.18], n >> 1) }
  const g: Record<string, [number, Draw]> = {
    G: [0.92, (k, t) => { c(k, t); k.moveTo([0.7, 0.05]).lineTo([0.7, 0.42]); ser(t, 0.7, 0.42) }],
    C: [0.84, c],
    U: [0.88, (k, t) => { ser(t, 0.16, 0.97); k.moveTo([0.16, 0.98]).lineTo([0.16, 0.28]).quadTo([0.18, 0.04], [0.42, 0.03], n >> 1); t.moveTo([0.42, 0.03]).quadTo([0.68, 0.04], [0.7, 0.3], n >> 1).lineTo([0.7, 0.97]); ser(t, 0.7, 0.97, 0.12) }],
    I: [0.4, (k, t) => { k.moveTo([0.18, 0]).lineTo([0.18, 1]); ser(t, 0.18, 0.03); ser(t, 0.18, 0.97) }],
    L: [0.68, (k, t) => { k.moveTo([0.18, 0]).lineTo([0.18, 1]); ser(t, 0.18, 0.97); t.moveTo([0.03, 0.03]).lineTo([0.58, 0.03]).lineTo([0.6, 0.26]) }],
    F: [0.66, (k, t) => { k.moveTo([0.18, 0]).lineTo([0.18, 1]); ser(t, 0.18, 0.03); t.moveTo([0.03, 0.97]).lineTo([0.56, 0.97]).lineTo([0.58, 0.76]); t.moveTo([0.18, 0.52]).lineTo([0.44, 0.52]) }],
    O: [0.94, (k, t) => { k.moveTo([0.42, 0.98]).cubicTo([0, 0.9], [0, 0.1], [0.42, 0.02], n); k.moveTo([0.46, 0.02]).cubicTo([0.88, 0.1], [0.88, 0.9], [0.46, 0.98], n); t.moveTo([0.38, 0.98]).lineTo([0.5, 0.98]); t.moveTo([0.38, 0.02]).lineTo([0.5, 0.02]) }],
    R: [0.86, (k, t) => { k.moveTo([0.18, 0]).lineTo([0.18, 1]); ser(t, 0.18, 0.03); t.moveTo([0.03, 0.97]).lineTo([0.4, 0.97]); k.moveTo([0.4, 0.95]).cubicTo([0.66, 0.9], [0.66, 0.58], [0.4, 0.52], n >> 1); t.moveTo([0.42, 0.51]).lineTo([0.18, 0.51]); k.moveTo([0.38, 0.5]).lineTo([0.74, 0.03]) }],
    D: [0.9, (k, t) => { k.moveTo([0.18, 0]).lineTo([0.18, 1]); t.moveTo([0.03, 0.97]).lineTo([0.38, 0.97]); k.moveTo([0.38, 0.95]).cubicTo([0.86, 0.86], [0.86, 0.14], [0.38, 0.05], n); t.moveTo([0.38, 0.03]).lineTo([0.03, 0.03]) }],
    N: [0.94, (k, t) => { t.moveTo([0.18, 0]).lineTo([0.18, 0.97]); ser(t, 0.18, 0.03, 0.13); k.moveTo([0.12, 0.97]).lineTo([0.74, 0.04]); t.moveTo([0.74, 0]).lineTo([0.74, 0.97]); ser(t, 0.74, 0.97, 0.13) }],
    T: [0.76, (k, t) => { k.moveTo([0.36, 0]).lineTo([0.36, 0.97]); ser(t, 0.36, 0.03); t.moveTo([0.03, 0.74]).lineTo([0.05, 0.97]).lineTo([0.67, 0.97]).lineTo([0.69, 0.74]) }],
    Y: [0.82, (k, t) => { k.moveTo([0.1, 0.97]).lineTo([0.4, 0.46]).lineTo([0.4, 0]); ser(t, 0.12, 0.97, 0.13); t.moveTo([0.4, 0.46]).lineTo([0.68, 0.97]); ser(t, 0.68, 0.97, 0.11); ser(t, 0.4, 0.03) }],
    ' ': [0.4, () => {}],
  }
  let u = 0
  for (const ch of text) { const [adv, draw] = g[ch], a = new Pen(), b = new Pen(); draw(a, b); thick.add(a, u); thin.add(b, u); u += adv + 0.06 }
  return { thick: thick.paths, thin: thin.paths, width: u - 0.06 }
}

function build(D: boolean) {
  const base = {
    concrete: finish('exposed-aggregate', 0xd3cec3), cream: finish('cream-concrete', 0xeae3d5), window: { name: 'window', color: 0x5b6469, roughness: 0.35 },
    bronze: finish('dark-bronze', 0x62615f), roof: finish('gravel-roof', 0xcdc6b8), white: finish('white-cladding', 0xe9e8e3),
  }
  const k = new Kit(D ? { ...base, joint: finish('panel-joint', 0xb9b4a9), canopy: finish('canopy-metal', 0x4a4b4d), entrance: { name: 'entrance', color: 0x6b7274, roughness: 0.4 }, plant: finish('roof-plant', 0xb4b8b8), lamp: finish('lamp-soffit', 0xb9b2a4) } : base, 'concrete', D)
  if (!D) Object.assign(k.parts, { joint: k.parts.concrete, canopy: k.parts.bronze, entrance: k.parts.window, plant: k.parts.roof })
  const quad = (m: string, q: V3[]) => k.parts[m].quad(q[0], q[1], q[2], q[3])
  /** A flat ring facing down between two plan rings. */
  const soffit = (m: string, o: XY[], i: XY[], z: number) => o.forEach((p, n) => { const j = (n + 1) % 4, v = ([x, y]: XY): V3 => [x, y, z]; quad(m, [v(o[j]), v(p), v(i[n]), v(i[j])]) })
  const outer = box(-7 * M, 7 * M, 0, 12 * M), arcade = k.inset(outer, M), fascia = k.inset(outer, 1.19), ribbon = k.inset(outer, 1.4), glass = k.inset(arcade, DEEP)

  // ---- Top box: windows in pairs to a module, set back between fins over a sloping sill.
  const back = 0.55, cut = 0.2
  for (const w of k.ring(outer)) {
    w.rect('concrete', 0, w.L, BOX, SILL); w.rect('concrete', 0, w.L, HEAD, TOP - 0.15)
    w.rect('concrete', 0, cut, SILL, HEAD); w.rect('concrete', w.L - cut, w.L, SILL, HEAD)
    const a = cut + 0.47, b = w.L - a
    w.rect('window', a, b, SILL + 0.6, HEAD, -back)
    quad('concrete', [w.p(cut, SILL), w.p(w.L - cut, SILL), w.p(b, SILL + 0.6, -back), w.p(a, SILL + 0.6, -back)])
    quad('concrete', [w.p(cut, SILL), w.p(a, SILL + 0.6, -back), w.p(a, HEAD, -back), w.p(cut, HEAD)])
    quad('concrete', [w.p(b, SILL + 0.6, -back), w.p(w.L - cut, SILL), w.p(w.L - cut, HEAD), w.p(b, HEAD, -back)])
    quad('concrete', [w.p(a, HEAD, -back), w.p(b, HEAD, -back), w.p(w.L - cut, HEAD), w.p(cut, HEAD)])
    const n = Math.round(w.L / M)
    for (let i = 1; i < 2 * n; i++) {
      const s = (i * M) / 2, t = i % 2 ? 0.055 : 0.1
      w.rect('concrete', s - t, s + t, SILL, HEAD); w.cross('concrete', s - t, SILL, HEAD, -back, 0, false); w.cross('concrete', s + t, SILL, HEAD, -back, 0, true)
    }
    if (!D) continue
    w.rect('bronze', a, b, HEAD - 0.16, HEAD, -back + 0.02); w.rect('bronze', a, b, SILL + 0.6, SILL + 0.68, -back + 0.02)
    // Grooves along the panels, and the joints between them.
    for (const z of [11.8, 15.19]) w.rect('joint', 0, w.L, z - 0.03, z + 0.03, 0.01)
    for (let i = 1; i < n; i++) { w.rect('joint', i * M - 0.025, i * M + 0.025, BOX, SILL, 0.01); w.rect('joint', i * M - 0.025, i * M + 0.025, HEAD, TOP - 0.15, 0.01) }
  }
  k.roof(outer, TOP, 16.45, 0.35)
  soffit('cream', outer, ribbon, BOX)

  // ---- Ribbon of glass behind the balcony band.
  for (const w of k.ring(ribbon)) {
    w.rect('window', 0, w.L, BAND, BOX)
    if (!D) continue
    w.rect('bronze', 0, w.L, BOX - 0.12, BOX, 0.02)
    for (let i = 0; i <= Math.round((w.L + 2.8) / M) * 2; i++) { const s = (i * M) / 2 - 1.4; if (s > 0.1 && s < w.L - 0.1) w.rect('bronze', s - 0.045, s + 0.045, BAND, BOX - 0.12, 0.02) }
  }
  k.parts.cream.loft([fascia, fascia, k.inset(fascia, 0.08), ribbon].map((r, i) => r.map(([x, y]): V3 => [x, y, [ARC, BAND - 0.08, BAND, BAND][i]])))
  soffit('cream', fascia, glass, ARC)
  if (D) for (const w of k.ring(fascia)) for (const z of [7.37, 8.58]) w.rect('joint', 0, w.L, z - 0.025, z + 0.025, 0.01)

  // ---- Arcade: thin piers under round arches, half an arch on each side of the open corners.
  const nq = D ? 7 : 4, arc = Array.from({ length: nq + 1 }, (_, i): XY => { const t = (i / nq) * (Math.PI / 2); return [R * Math.cos(t), SPRING + R * Math.sin(t)] })
  for (const w of k.ring(arcade)) {
    const n = Math.round(w.L / M)
    for (let i = 0; i < n; i++) {
      const c = (i + 0.5) * M
      w.rect('cream', c - P2, c + P2, BASE, SPRING)
      w.cross('cream', c - P2, BASE, SPRING, -DEEP, 0, false); w.cross('cream', c + P2, BASE, SPRING, -DEEP, 0, true)
      w.rect('cream', c - P2, c + P2, SPRING, ARC)
      for (const e of [-1, 1]) {
        const at = (q: XY): XY => [c + e * (M / 2 - q[0]), q[1]]
        for (let j = 0; j < nq; j++) {
          const p = at(arc[j]), q = at(arc[j + 1]), face = [w.p(p[0], p[1]), w.p(q[0], q[1]), w.p(q[0], ARC), w.p(p[0], ARC)], under = [w.p(p[0], p[1]), w.p(p[0], p[1], -DEEP), w.p(q[0], q[1], -DEEP), w.p(q[0], q[1])]
          quad('cream', e > 0 ? face : face.reverse()); quad('cream', e > 0 ? under : under.reverse())
        }
      }
    }
  }
  for (const w of k.ring(glass)) {
    w.rect('window', 0, w.L, 0.22, SPRING + R + 0.06)
    if (D) { const n = Math.round((w.L + 2 * DEEP) / M); for (let i = 1; i < n; i++) w.rect('bronze', i * M - DEEP - 0.035, i * M - DEEP + 0.035, 0.22, 3.3, 0.02) }
  }
  // Metal panels at the first floor and along the foot of the glass.
  k.course(glass, [[0, 3.3], [0.14, 3.3], [0.14, 4.07], [0, 4.07]], 'bronze'); k.course(glass, [[0, BASE], [0.08, BASE], [0.08, 0.22], [0, 0.22]], 'bronze')

  // ---- Entrance canopies across three arches, on the front and on the north side.
  const west = new Wall(k, arcade[0], arcade[1]), north = new Wall(k, arcade[3], arcade[0])
  const on = (x: number) => x + 6 * M
  const canopy = (w: Wall, a: number, b: number) => { w.block('canopy', a, b, 3.28, 4.06, -DEEP, 0.8, true) }
  canopy(west, on(-7.45), on(1.35))
  if (D) for (const x of [-4.5, -1.55]) west.rect('joint', on(x) - 0.015, on(x) + 0.015, 3.28, 4.06, 0.805)
  canopy(north, north.L - 6.5 * M + 0.17, north.L - 3.5 * M - 0.17)
  {
    const { thick, thin, width } = sign('GUILFORD COUNTY', D ? 6 : 3), h = 0.37, f = 4.42 / width
    const place = (u: number, v: number, t: number): V3 => west.p(on(-4.86) + u * f, 3.48 + v * h, 0.81 + t)
    for (const [p, width] of [[thick, 0.2], [thin, 0.1]] as const) strokes(k.parts.white, p, { lines: [width / 2 - 0.02, 1.02 - width / 2], width, depth: D ? 0.05 : 0.02, place, flat: !D })
    const n = D ? 20 : 10, c = on(-5.25), disc = Array.from({ length: n }, (_, i): V3 => west.p(c + 0.26 * Math.cos((2 * Math.PI * i) / n), 3.67 + 0.27 * Math.sin((2 * Math.PI * i) / n), 0.84))
    for (let i = 1; i < n - 1; i++) k.parts.white.tri(disc[0], disc[i], disc[i + 1])
  }
  // Double doors under the front canopy and to the right of it.
  for (const c of [-M, 3 * M]) {
    const g = west.out(-DEEP), s = on(c), d = 0.09
    g.rect('entrance', s - 1.05, s + 1.05, 0, 2.2, d)
    if (D) { g.rect('canopy', s - 1.2, s + 1.2, 2.2, 2.45, d + 0.02); for (const e of [-1.12, 0, 1.12]) g.rect('canopy', s + e - 0.06, s + e + 0.06, 0, 2.2, d + 0.02) }
  }
  // Round lights in the upper soffit.
  if (D) for (const w of k.ring(outer)) for (let s = M / 2; s < w.L; s += M) w.level('lamp', s - 0.12, s + 0.12, BOX - 0.02, -0.82, -0.58, false)

  // ---- Penthouse: two roofed blocks behind a white ribbed screen, which also walls in two open wells.
  {
    const z = 16.45, t = 20, y0 = 4.2, S = -14.2, N = 13.2
    k.box(box(-8.5, 2.5, y0, 23.5), z, t, 'white', 'roof'); k.box(box(5.2, N, y0, 24.8), z, t, 'white', 'roof')
    const thinWall = (a: XY, b: XY) => { const w = new Wall(k, a, b); w.rect('white', 0, w.L, z, t); w.behind('white', 0, w.L, z, t, -0.15); w.level('white', 0, w.L, t, -0.15, 0); return w }
    const front = thinWall([S, y0], [N, y0]), side = thinWall([S, 17.3], [S, y0]); thinWall([-8.5, 17.3], [S, 17.3])
    if (D) for (const w of [front, side]) { for (let s = 0.4; s < w.L; s += 0.8) w.rect('joint', s - 0.06, s + 0.06, TOP - 0.3, t - 0.18, 0.02); w.block('bronze', 0, w.L, t - 0.16, t + 0.04, 0, 0.08, true) }
    for (const [r, h] of [[box(-13.5, -11.2, 18.3, 23.1), 2.1], [box(7.4, 10.9, 25.8, 31.5), 2.1], [box(13.2, 17.3, 16.8, 17.7), 0.8]] as [XY[], number][]) k.box(r, z, z + h, 'plant')
    if (D) for (let i = 0; i < 4; i++) k.box(box(17.4, 19.5, 13.2 + 2.45 * i, 14.7 + 2.45 * i), z, z + 1.4, 'plant'); else k.box(box(17.4, 19.5, 13.2, 22.1), z, z + 1.2, 'plant')
  }
  for (const p of new Set(Object.values(k.parts))) for (let i = 0; i < p.pos.length; i += 3) { p.pos[i + 1] -= BASE; p.pos[i + 2] += 6 * M }
  return k
}

if (import.meta.main) for (const d of [false, true]) await build(d).write('gso-201-west-market', `gso-201-west-market${d ? '.detail' : ''}.glb`, 0, 0)
