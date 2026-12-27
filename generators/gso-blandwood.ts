/**
 * Blandwood Mansion, 447 West Washington Street, Greensboro, North Carolina.
 * A farmhouse of 1795, enlarged in 1822, which Alexander Jackson Davis of New
 * York turned into an Italian villa for Governor John Motley Morehead in 1844.
 * National Historic Landmark. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-blandwood.ts
 *
 * Writes the low and the detail model. Frame: x along the front, y north to
 * the front (bearing 1.8), metres about the middle of OSM way/326037851
 * (36.0697407, -79.7958547). Heights in this file are above 250.43 m on the
 * map's terrain; the model is written from Z0, the ground at the west pavilion.
 *
 * PLAN: OSM's outline of the house is its ROOF (18.5 m square); the walls stand
 *   0.94 m inside it, 55 ft (16.76 m) wide as the landmark nomination says. The
 *   outline leaves out the pavilions, which are ways of their own
 *   (way/326037852 east, way/326037854 west), and the arcades, which OSM does
 *   not have. All are one connected building and in this model. The orthophotos
 *   of 2010 to the latest agree with the roof plan.
 * HEIGHTS (no lidar covers Greensboro): camera fit of six photos solved
 *   together (N, NNE, NE twice, E, NW; most residuals under 3 px), +/- 0.2:
 *   eaves 6.96 above the front lawn, tower eaves 10.1, arcades 4.3, arches 3.1.
 *   The nomination's figures agree: roof 32 ft (used for the main apex), arcades
 *   15 ft, arches 10 ft, bays 10 ft wide and 5 ft deep, upper tower windows
 *   6 ft. Its 38 ft tower gives 11.6 m to the top; the slope seen from the east
 *   gives about 11.1: 11.3 here.
 * COUNTED in photos: pairs of windows each side of the tower, three lights a
 *   side at its top, three arches in each arcade, chimneys as on the aerials.
 * MIRRORED: the west flank follows the photographed east flank (the nomination
 *   calls the two "virtually identical"); the west arcade was seen.
 * NOT SEEN, from the nomination's text: the rear, with seven bays, a porch over
 *   the middle five between two small rooms, doors in bays two and six, and the
 *   recessed side entrances behind the arcades. The number and form of the
 *   porch posts, and the sizes of rear windows, are estimates. Walls no photo
 *   shows stay plain: both pavilions' south ends and inner long sides, and the
 *   west pavilion's outer side (its chimneys are on the aerials, their height
 *   taken from the east pavilion's).
 * GROUND: the arches run down to the model's base, so the ground closes them at
 *   its own height; the low kerb under four of them in the photos is left out.
 *   The rear porch floor (3.12) follows the terrain, as no photo shows it.
 * LEFT OUT: the octagonal Carriage House (a separate building), the garden wall
 *   and gate behind the east arcade, a modern stair at the back, downpipes,
 *   glazing bars, the banner on the tower in 2019, the horse trough, plaques.
 *
 * COLOUR: stucco from the sunlit east and south sides in September 2019; roof
 *   red-brown standing seam (terne-coated steel, painted) in photos and
 *   aerials; the rear half of the east pavilion has grey slate. METAL: none,
 *   the roof is painted.
 * NIGHT: uplights on the front and tower, warm soffits, a lantern in the porch
 *   and lamp posts, from the night photo.
 *
 * PHOTOS (evidence):
 *   Warren LeMay, CC0, 2 Sep 2019, https://commons.wikimedia.org/wiki/
 *     File:Blandwood_Mansion,_Greensboro,_NC_(...).jpg: 48993270131 (N),
 *     48993274701 (NNE), 48992735178 (NE), 48993470932 (NE, east arcade),
 *     48993474887 (E), 48993468262 (NW, west arcade), 48993472762 (NE)
 *   Upstateherd, CC BY-SA 4.0, 2015, .../File:Blandwood.jpg
 *   hbherman, CC BY-SA 3.0, night, .../File:Blandwood_-_1.jpg
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * Facts: NHL nomination, https://npgallery.nps.gov/GetAsset/a9282de3-992d-4bea-86b7-29fd41388203
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { band, pierced, reveal, round, skin, square } from './gso-market-street-church'
import { facing, rect } from './gso-preyer-courthouse'
import { turned } from './gso-woolworth'
import type { Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

const Z0 = 1.42
/** Middle, half width of the walls, front, rear of the second floor, rear of the porch. */
const XC = -0.25, W = 8.38, YN = 7.89, YR = -9.1, YP = -11.9
const EAVE = 9.02, OUT = 0.94, APEX: V3 = [XC, -0.65, 11.8]
/** Tower: half width, front, back, eaves. */
const T = 2.3, TN = 11.91, TS = 7.32, TE = 12.18, TO = 1.02
const PLINTH = 2.74, DECK = 2.37
const BAY = 4.21

type Hole = { at: Pt[]; depth?: number; m?: string }

/** Uplights along the front and the tower: brightest low down, and the soffits they reach. */
const lit = (p: V3, n: V3) => {
  const z = p[2] + Z0
  if (Math.abs(p[0] - XC) > W + 1.2 || p[1] < TS - 0.1) return 0
  if (n[1] > 0.7 || (Math.abs(n[0]) > 0.7 && Math.abs(p[0] - XC) < T + 0.2)) return Math.max(0.25, 0.85 - 0.05 * (z - Z0))
  return n[2] < -0.7 && z > 6 && (z > 10 || p[1] > YN - 0.1) ? 0.7 : 0
}

function build(detail: boolean) {
  const base = {
    stucco: { ...finish('cream-stucco', 0xe8dcb2), floodlight: lit }, white: { ...finish('white-trim', 0xf1efe6), floodlight: lit },
    window: { ...PALETTE.window, color: 0x5c7079 }, roof: finish('red-metal-roof', 0xb5776a), slate: finish('grey-slate', 0x8b959c), dark: finish('dark-doors', 0x4a4544),
  }
  const k = new Kit(detail ? { ...base, granite: finish('granite-steps', 0xb9b7ad), iron: finish('black-iron', 0x4a4f57), agave: finish('foliage-agave', 0x7f9378), lantern: finish('neon-lantern', 0xf0d9a4, 0.6) } : base, 'stucco', detail)
  if (!detail) Object.assign(k.parts, { granite: k.parts.slate })
  const P = k.parts, at = (r: XY[], z: number) => r.map(([x, y]): V3 => [x, y, z])
  /** Openings set back in the detail model, flush panels in the low one. */
  const open = (w: Wall, ring: Pt[], holes: Hole[], m = 'stucco') => {
    pierced(P[m], w, ring, detail ? holes.map((h) => h.at) : [])
    for (const h of holes) { const d = detail ? -(h.depth ?? 0.13) : 0.04; if (detail) reveal(P[m], w, h.at, d); pierced(P[h.m ?? 'window'], w, h.at, [], d) }
  }
  /** White lintel, sill and posts of a window whose lights are `n` abreast. */
  const trim = (w: Wall, s: number, h: number, z0: number, z1: number, n: number, d = 0) => {
    if (!detail) { w.rect('white', s - h - 0.12, s + h + 0.12, z0 - 0.16, z0, d + 0.05); w.rect('white', s - h - 0.12, s + h + 0.12, z1, z1 + 0.16, d + 0.05); if (n > 1) for (let i = 1; i < n; i++) { const c = s - h + (2 * h * i) / n; w.rect('white', c - 0.08, c + 0.08, z0, z1, d + 0.07) }; return }
    w.block('white', s - h - 0.18, s + h + 0.18, z1, z1 + 0.14, d, d + 0.07, true); w.block('white', s - h - 0.18, s + h + 0.18, z0 - 0.13, z0, d, d + 0.1, true)
    for (const e of [-1, 1]) w.rect('white', s + e * (h - 0.035) - 0.035, s + e * (h - 0.035) + 0.035, z0, z1, d - 0.09)
    for (let i = 1; i < n; i++) { const c = s - h + (2 * h * i) / n; w.block('white', c - 0.075, c + 0.075, z0, z1, d - 0.13, d - 0.03) }
  }
  /** Stucco foot of a wall. */
  const foot = (w: Wall, a: number, b: number, top = PLINTH) => { if (detail) w.block('stucco', a, b, Z0, top, 0, 0.1) }
  /** A low hipped roof with boxed eaves over walls that end `out` inside it. */
  const hip = (r: XY[], z: number, top: V3, out: number) => {
    r.forEach((a, i) => { const b = r[(i + 1) % r.length]; P.roof.tri([...a, z], [...b, z], top) })
    k.ring(r).forEach((w) => w.rect('roof', 0, w.L, z - 0.13, z))
    const i = at(k.inset(r, out), z - 0.13), o = at(r, z - 0.13)
    // The long sides break just behind the front, where the uplights end.
    const cut = (a: V3, y: number): V3 => [a[0], y, a[2]]
    r.forEach((_, j) => {
      const n = (j + 1) % r.length, side = Math.abs(o[j][1] - o[n][1]) > 10, c = YN - 0.3
      if (!side) { P.white.quad(i[j], i[n], o[n], o[j]); return }
      const [p, q] = [cut(i[j], c), cut(o[j], c)]; P.white.quad(i[j], p, q, o[j]); P.white.quad(p, i[n], o[n], q)
    })
  }
  const brackets = (w: Wall, a: number, b: number, n: number, z: number, out: number) => { if (detail) for (let i = 0; i < n; i++) { const s = a + ((b - a) * (i + 0.5)) / n; w.block('white', s - 0.055, s + 0.055, z - 0.36, z - 0.13, 0, out, true) } }

  // ---- Front: a pair of windows above another, each side of the tower
  const n = facing(k, 'n', YN)
  for (const e of [-1, 1]) {
    const c = -(XC + e * 5.2), [a, b] = [-(XC + e * W), -(XC + e * T)].sort((p, q) => p - q)
    open(n, [[a, Z0], [b, Z0], [b, EAVE], [a, EAVE]], [{ at: square(c, 0.69, 3.05, 5.27) }, { at: square(c, 0.69, 7.24, 8.48) }])
    trim(n, c, 0.69, 7.24, 8.48, 2); trim(n, c, 0.69, 3.05, 5.27, 2)
    foot(n, a, b); if (detail) n.rect('white', c - 0.8, c + 0.8, PLINTH, 2.93, 0.05)
    brackets(n, a, b, 6, EAVE, 0.78)
  }

  // ---- Tower: an open porch behind three arches, a room, and the prospect room
  const arch = (s: number, h = 1.1, z0 = DECK, z1 = 6.03) => round(s, h, z0, z1, detail ? 12 : 6)
  const cy = (TN + YN) / 2, tn = facing(k, 'n', TN), te = facing(k, 'e', XC + T), tw = facing(k, 'w', -(XC - T))
  for (const [w, c, a, b] of [[tn, -XC, -XC - T, -XC + T], [te, 9.75, YN, TN], [tw, -9.75, -TN, -YN]] as [Wall, number, number, number][]) {
    const front = w === tn, mid = front ? c : (c > 0 ? 1 : -1) * ((TN + TS) / 2), o = arch(c), t = 0.45
    pierced(P.stucco, w, [[a, Z0], [b, Z0], [b, 8.5], [a, 8.5]], [o, ...(detail ? [square(mid, 0.68, 7.2, 8.42)] : [])]); reveal(P.stucco, w, o, -t)
    if (detail) reveal(P.stucco, w, square(mid, 0.68, 7.2, 8.42), -0.13)
    pierced(P.window, w, square(mid, 0.68, 7.2, 8.42), [], detail ? -0.13 : 0.04); trim(w, mid, 0.68, 7.2, 8.42, 2)
    // Inside of the porch wall, seen through the other arches.
    const [ia, ib] = front ? [a + t, b - t] : w === te ? [a, b - t] : [a + t, b], inner = k.wall(w.p(ib, 0, -t).slice(0, 2) as XY, w.p(ia, 0, -t).slice(0, 2) as XY), flip = (q: Pt[]) => q.map(([s, z]): Pt => [ib - s, z]).reverse()
    pierced(P.stucco, inner, [[0, DECK], [inner.L, DECK], [inner.L, 6.4], [0, 6.4]], [flip(o)])
    if (detail) { band(P.stucco, w, o, arch(c, 1.42, DECK, 6.35), 0.04, 0); foot(w, a, c - 1.1); foot(w, c + 1.1, b); w.block('stucco', c - 1.1, c + 1.1, Z0, DECK, 0, 0.1) }
  }
  const back = facing(k, 'n', YN)
  back.rect('stucco', -XC - T, -XC + T, DECK, 6.4); k.lid(rect(XC - T, XC + T, YN, TN), DECK, 'granite'); P.white.cap(at(rect(XC - T, XC + T, YN, TN), 6.4), false)
  back.rect('dark', -XC - 0.95, -XC + 0.95, DECK, 5.65, 0.05); if (detail) for (const s of [-0.42, 0.42]) back.rect('window', -XC + s - 0.27, -XC + s + 0.27, 3.3, 5.3, 0.07)
  const shaft = rect(XC - T, XC + T, TS, TN)
  k.course(shaft, detail ? [[0.0, 8.45], [0.05, 8.5], [0.05, 9.86], [0.12, 9.9], [0.12, 10.02], [0.03, 10.04]] : [[0.06, 8.5], [0.06, 9.95], [0.12, 9.95], [0.12, 10.05], [0, 10.05]])
  k.ring(shaft).forEach((w) => {
    const m = w.L / 2
    open(w, [[0, 10.0], [w.L, 10.0], [w.L, TE], [0, TE]], [{ at: square(m, 1.17, 10.17, 11.68) }]); trim(w, m, 1.17, 10.17, 11.68, 3)
    brackets(w, 0, w.L, 6, TE, 0.85)
  })
  hip(k.inset(shaft, -TO), TE, [XC, (TS + TN) / 2, 13.35], TO)

  // ---- Steps between two blocks with lions
  for (const e of [-1, 1]) k.box(rect(...([XC + e * 1.3, XC + e * 2.25].sort((a, b) => a - b) as [number, number]), TN, 13.3), Z0, 2.5, 'granite')
  for (let i = 0; i < (detail ? 4 : 2); i++) { const g = detail ? i : i * 2 + 1; tn.block('granite', -XC - 1.3, -XC + 1.3, Z0, DECK - 0.02 - g * 0.17, 0, 0.45 + g * 0.33) }

  // ---- Flanks: bay window, side entrance under the arcade, chimney of the old house
  for (const e of [-1, 1]) {
    const X = e > 0 ? XC + W : -(XC - W), w = facing(k, e > 0 ? 'e' : 'w', X), s = (y: number) => e * y
    const [a, b] = [s(YR), s(YN)].sort((p, q) => p - q), [r0, r1] = [s(-2.6), s(1.45)].sort((p, q) => p - q)
    const door = square((r0 + r1) / 2, (r1 - r0) / 2, 2.6, 5.75), up: [number, number, number, number, number][] = [[BAY, 0.69, 7.24, 8.48, 2], [-1.25, 0.72, 6.75, 8.6, 1], [-4.5, 0.4, 7.15, 8.5, 1], [-8.15, 0.4, 7.15, 8.5, 1], [-4.2, 0.45, 3.6, 5.3, 1], [-8.2, 0.45, 3.6, 5.3, 1]]
    open(w, [[a, Z0], [b, Z0], [b, EAVE], [a, EAVE]], [...up.map(([y, h, z0, z1]): Hole => ({ at: square(s(y), h, z0, z1) })), ...(detail ? [{ at: door, depth: 1.4, m: 'stucco' }] : [])])
    if (detail) { w.rect('dark', s(-0.6) - 0.5, s(-0.6) + 0.5, 2.6, 4.8, -1.36); w.rect('window', s(-1.95) - 0.35, s(-1.95) + 0.35, 3.3, 5.0, -1.36) } else pierced(P.dark, w, door, [], 0.03)
    for (const [y, h, z0, z1, m] of up) trim(w, s(y), h, z0, z1, m)
    const seg = [s(1.45), s(YN)].sort((p, q) => p - q); foot(w, seg[0], seg[1])
    brackets(w, a, b, 16, EAVE, 0.78)
    // Bay window: three faces of tall lights under a small red roof.
    const c = s(BAY), out = [[c - 1.6, 0], [c - 0.82, 1.5], [c + 0.82, 1.5], [c + 1.6, 0]] as [number, number][], xy = (q: [number, number][]) => q.map(([p, d]) => w.p(p, 0, d).slice(0, 2) as XY)
    const ring = xy(out), grow = (o: number) => xy(out.map(([p, d], i) => [p + (i < 2 ? -0.75 : 0.75) * o, d ? d + o : 0]))
    const loft = (m: string, steps: [number, number][]) => { for (let i = 0; i + 1 < steps.length; i++) { const [p, q] = [at(grow(steps[i][0]), steps[i][1]), at(grow(steps[i + 1][0]), steps[i + 1][1])]; for (let j = 0; j < 3; j++) P[m].quad(p[j], p[j + 1], q[j + 1], q[j]) } }
    loft('stucco', [[0.1, Z0], [0.1, PLINTH], [0, PLINTH]])
    for (let j = 0; j < 3; j++) {
      const f = k.wall(ring[j], ring[j + 1]), g = 0.13, half = (f.L - 3 * g) / 2
      const lights = [0, 1].map((i) => { const p = g + i * (half + g); return [[p, 3.12], [p + half, 3.12], [p + half, 5.55], [p, 5.55]] as Pt[] })
      if (detail) { pierced(P.white, f, square(f.L / 2, f.L / 2, PLINTH, 6.1), lights); for (const l of lights) { reveal(P.white, f, l, -0.1); pierced(P.window, f, l, [], -0.1) } } else { f.rect('white', 0, f.L, PLINTH, 6.1); for (const l of lights) pierced(P.window, f, l, [], 0.04) }
    }
    loft('white', [[0, 6.05], [0.28, 6.12], [0.28, 6.27]])
    { const p = at(grow(0.28), 6.27), q = [c - 0.9, c + 0.9].map((o) => w.p(o, 6.62, 0)); P.roof.tri(p[0], p[1], q[0]); P.roof.quad(p[1], p[2], q[1], q[0]); P.roof.tri(p[2], p[3], q[1]) }
    // Chimney of 1795 outside the wall, wider at its foot.
    w.block('stucco', s(-6.3) - 0.95, s(-6.3) + 0.95, Z0, 6.2, 0, 0.7)
    { const [p, q] = [0.95, 0.65].map((h, i) => [[s(-6.3) - h, 0], [s(-6.3) - h, 0.7], [s(-6.3) + h, 0.7], [s(-6.3) + h, 0]].map(([o, d]) => w.p(o, i ? 6.8 : 6.2, d))); for (let j = 0; j < 3; j++) P.stucco.quad(p[j], p[j + 1], q[j + 1], q[j]) }
    k.box(e > 0 ? rect(X - 0.1, X + 0.7, -6.95, -5.65) : rect(-X - 0.7, -X + 0.1, -6.95, -5.65), 6.75, 12.0, 'stucco')
  }
  hip(rect(XC - W - OUT, XC + W + OUT, YR - OUT, YN + OUT), EAVE, APEX, OUT)

  // ---- Rear: seven bays over a porch between two small rooms (from the nomination)
  {
    const w = facing(k, 's', -YR), xs = [-3, -2, -1, 0, 1, 2, 3].map((i) => XC + i * 2.3), room = 1.9, top = (y: number) => 5.95 + ((y - YR) * 0.85) / 3.1
    open(w, [[XC - W, Z0], [XC + W, Z0], [XC + W, EAVE], [XC - W, EAVE]], [...xs.map((x): Hole => ({ at: square(x, 0.42, 7.1, 8.5) })), ...xs.slice(1, 6).map((x, i): Hole => (i % 4 ? { at: square(x, 0.45, 3.6, 5.3) } : { at: square(x, 0.5, 3.14, 5.2), m: 'dark' }))])
    for (const x of xs) trim(w, x, 0.42, 7.1, 8.5, 1); if (detail) for (const x of xs.slice(2, 5)) trim(w, x, 0.45, 3.6, 5.3, 1)
    brackets(w, XC - W, XC + W, 16, EAVE, 0.78)
    for (const e of [-1, 1]) {
      const r = rect(...([XC + e * (W - room), XC + e * W].sort((a, b) => a - b) as [number, number]), YP, YR)
      k.ring(r).forEach((q, j) => { if (j === 2) return; const z = j ? (j === 1 ? [top(YP), top(YR)] : [top(YR), top(YP)]) : [top(YP), top(YP)]; open(q, [[0, Z0], [q.L, Z0], [q.L, z[1]], [0, z[0]]], j ? [] : [{ at: square(room / 2, 0.42, 3.6, 4.8) }]); if (!j) trim(q, room / 2, 0.42, 3.6, 4.8, 1) })
    }
    k.box(rect(XC - W + room, XC + W - room, YP, YR), Z0, 3.12, 'granite')
    const s = facing(k, 's', -YP); s.block('white', XC - W, XC + W, 4.95, top(YP) - 0.12, -0.2, 0.02, true)
    for (let i = 1; i < 5; i++) { const x = XC - W + room + (i * 2 * (W - room)) / 5; k.box(rect(x - 0.1, x + 0.1, YP, YP + 0.2), 3.12, 5, 'white') }
    const x0 = XC - W - 0.22, x1 = XC + W + 0.22, y = YP - 0.25, z = top(y)
    P.roof.quad([x0, y, z], [x1, y, z], [x1, YR, top(YR)], [x0, YR, top(YR)]); P.white.quad([x0, YR, top(YR) - 0.1], [x1, YR, top(YR) - 0.1], [x1, y, z - 0.1], [x0, y, z - 0.1])
    k.wall([x0, y], [x1, y]).rect('roof', 0, x1 - x0, z - 0.1, z)
    P.roof.quad([x1, y, z - 0.1], [x1, YR, top(YR) - 0.1], [x1, YR, top(YR)], [x1, y, z]); P.roof.quad([x0, YR, top(YR) - 0.1], [x0, y, z - 0.1], [x0, y, z], [x0, YR, top(YR)])
  }

  // ---- Chimneys: two with three openings under a stepped cap, one plain behind
  for (const e of [-1, 1]) {
    const x = XC + e * 5.05, y = 0.6, r = rect(x - 0.85, x + 0.85, y - 0.32, y + 0.32)
    for (const w of k.ring(r)) if (w.L > 1) {
      const m = w.L / 2, holes = [-0.48, 0, 0.48].map((o) => square(m + o, 0.16, 11.95, 12.35))
      pierced(P.stucco, w, [[0, 9.8], [w.L, 9.8], [w.L, 12.6], [w.L - 0.3, 12.62], [w.L - 0.3, 12.85], [m + 0.3, 12.85], [m + 0.3, 13.07], [m - 0.3, 13.07], [m - 0.3, 12.85], [0.3, 12.85], [0.3, 12.62], [0, 12.6]], detail ? holes : [])
      if (detail) for (const h of holes) { reveal(P.dark, w, h, -0.31); pierced(P.dark, w, h, [], -0.31) } else for (const h of holes) pierced(P.dark, w, h, [], 0.03)
    } else w.rect('stucco', 0, w.L, 9.8, 12.6)
    for (const [h, z] of [[0.85, 12.6], [0.55, 12.85], [0.3, 13.07]]) { k.lid(rect(x - h, x + h, y - 0.32, y + 0.32), z, 'stucco'); if (h < 0.8) for (const g of [-1, 1]) facing(k, g > 0 ? 'e' : 'w', g * x + h).rect('stucco', g > 0 ? y - 0.32 : -y - 0.32, g > 0 ? y + 0.32 : -y + 0.32, z - 0.25, z) }
  }
  k.box(rect(-2.05, -1.35, -6.45, -5.75), 9.6, 12.2, 'stucco')

  // ---- Arcades and pavilions
  const seg = (s: number, z0: number): Pt[] => { const h = 1.14, m = detail ? 8 : 5; return [[s - h, z0], [s + h, z0], ...Array.from({ length: m + 1 }, (_, i): Pt => { const t = 1 - (2 * i) / m; return [s + h * t, 5.16 + 0.37 * (1 - t * t)] })] }
  for (const e of [-1, 1]) {
    const y = e > 0 ? 0.97 : 1.7, t = 0.45, x0 = XC + e * W, x1 = e > 0 ? 19.05 : -19.35, [a, b] = [x0, x1].sort((p, q) => p - q), g = Z0 + 0.02
    const cs = [10.35, 13.86, 17.32].map((o) => XC + e * o), TOP = 6.5
    const f = facing(k, 'n', y), r = facing(k, 's', -(y - t))
    pierced(P.stucco, f, [[-b, Z0], [-a, Z0], [-a, TOP], [-b, TOP]], cs.map((c) => seg(-c, g))); pierced(P.stucco, r, [[a, Z0], [b, Z0], [b, TOP], [a, TOP]], cs.map((c) => seg(c, g)))
    for (const c of cs) reveal(P.stucco, f, seg(-c, g), -t)
    // Red capping on a moulding.
    f.block('stucco', -b, -a, 6.34, TOP, 0, 0.12, true); r.block('stucco', a, b, 6.34, TOP, 0, 0.12, true)
    { const m = y - t / 2, o = t / 2 + 0.2; P.roof.quad([b, y + 0.2, TOP], [a, y + 0.2, TOP], [a, m, TOP + 0.17], [b, m, TOP + 0.17]); P.roof.quad([a, m - o, TOP], [b, m - o, TOP], [b, m, TOP + 0.17], [a, m, TOP + 0.17]) }
    if (detail) for (const o of [8.7, 12.1, 15.6, 19.05]) { const c = -(XC + e * o), p = Math.max(c - 0.25, -b), q = Math.min(c + 0.25, -a); f.block('stucco', p, q, Z0, 5.8, 0, 0.09); f.block('stucco', p - 0.04, q + 0.04, 5.8, 5.98, 0, 0.14, true) }

    // Pavilion: two storeys under a gable to the front.
    const cx = e > 0 ? 21.24 : -21.55, h = 2.24, yn = e > 0 ? 2.61 : 3.2, ys = e > 0 ? -9.66 : -6.7, ze = 7.15, zr = 8.97, rise = (zr - ze) / h, plan = rect(cx - h, cx + h, ys, yn)
    k.ring(plan).forEach((w, j) => {
      const m = w.L / 2
      if (j % 2) { const lights = e > 0 && j === 1 ? [-7.18, -2.28].map((v): Hole => ({ at: square(v - ys, 0.38, 3.65, 4.87) })) : []; open(w, [[0, Z0], [w.L, Z0], [w.L, ze], [0, ze]], lights); for (const v of lights) trim(w, (v.at[0][0] + v.at[1][0]) / 2, 0.38, 3.65, 4.87, 1) }
      else { const lights: Hole[] = j === 2 ? [{ at: square(m, 0.36, 3.68, 5.05) }, { at: square(m, 0.36, 6.27, 7.38) }] : []; open(w, [[0, Z0], [w.L, Z0], [w.L, ze], [m, zr], [0, ze]], lights); if (lights.length) { trim(w, m, 0.36, 3.68, 5.05, 1); trim(w, m, 0.36, 6.27, 7.38, 1) } }
    })
    const o = 0.14, ye = [ys - 0.1, ...(e > 0 ? [-3.7] : []), yn + 0.1], up = 0.1
    for (let i = 0; i + 1 < ye.length; i++) for (const q of [-1, 1]) {
      const m = e > 0 && !i ? 'slate' : 'roof', lo: [number, number] = [cx + q * (h + o), ze - o * rise + up], A: V3 = [...[lo[0], ye[i]], lo[1]] as V3, B: V3 = [lo[0], ye[i + 1], lo[1]], C: V3 = [cx, ye[i + 1], zr + up], D: V3 = [cx, ye[i], zr + up]
      if (q > 0) P[m].quad(A, B, C, D); else P[m].quad(B, A, D, C)
      const down = (v: V3): V3 => [v[0], v[1], v[2] - 0.17]
      if (q > 0) { P.white.quad(down(A), down(B), B, A); P.white.quad(down(B), down(A), [cx + h, ye[i], ze - 0.05], [cx + h, ye[i + 1], ze - 0.05]) } else { P.white.quad(down(B), down(A), A, B); P.white.quad(down(A), down(B), [cx - h, ye[i + 1], ze - 0.05], [cx - h, ye[i], ze - 0.05]) }
    }
    for (const [v, d] of [[yn, 'n'], [-ys, 's']] as [number, 'n' | 's'][]) { const w = facing(k, d, v, 0), c = d === 'n' ? -cx : cx, l = h + o, zl = ze - o * rise + up; for (const g of [-1, 1]) { const q: Pt[] = [[c + g * l, zl], [c, zr + up], [c, zr + up - 0.15], [c + g * l, zl - 0.17]]; pierced(P.white, w, g > 0 ? q : [...q].reverse(), [], 0.1); const u = [q[3], q[2]]; if (g > 0) u.reverse(); P.white.quad(w.p(...u[0], 0), w.p(...u[1], 0), w.p(...u[1], 0.1), w.p(...u[0], 0.1)) } }
    // Outside chimneys, and one through the slate.
    const stacks = e > 0 ? [-0.47] : [0.3, -5.2]
    for (const v of stacks) { const w = facing(k, e > 0 ? 'e' : 'w', Math.abs(cx) + h), c = e * v, wide = e > 0 ? 0.92 : 0.55; if (e > 0) { w.block('stucco', c - wide, c + wide, Z0, 6.0, 0, 0.75); const [p, q] = [wide, 0.55].map((z, i) => [[c - z, 0], [c - z, 0.75], [c + z, 0.75], [c + z, 0]].map(([s, d]) => w.p(s, i ? 6.35 : 6.0, d))); for (let j = 0; j < 3; j++) P.stucco.quad(p[j], p[j + 1], q[j + 1], q[j]) } const lo = e > 0 ? 6.3 : Z0; k.box(rect(...([cx + e * (h - 0.15), cx + e * (h + 0.75)].sort((a, b) => a - b) as [number, number]), v - 0.55, v + 0.55), lo, 9.1, 'stucco') }
    if (e > 0) k.box(rect(20.7, 21.95, -9.75, -8.6), 6.9, 10.0, 'stucco')
  }

  if (detail) {
    // ---- Lions, urns with agaves, lamps
    for (const e of [-1, 1]) {
      const x = XC + e * 1.78, y = 12.75
      k.box(rect(x - 0.24, x + 0.24, y - 0.42, y + 0.42), 2.5, 2.58, 'granite')
      skin(P.granite, at(rect(x - 0.19, x + 0.19, y - 0.38, y + 0.16), 2.58), at(rect(x - 0.13, x + 0.13, y - 0.02, y + 0.16), 3.0)); k.lid(rect(x - 0.13, x + 0.13, y - 0.02, y + 0.16), 3.0, 'granite')
      turned(P.granite, [x, y + 0.13], [[0.12, 2.85], [0.2, 2.98], [0.19, 3.15], [0.09, 3.27]], 6)
      for (const g of [-0.11, 0.11]) k.box(rect(x + g - 0.05, x + g + 0.05, y + 0.14, y + 0.36), 2.58, 2.86, 'granite')
      const [ux, uy] = [XC + e * 5.24, 9.67]
      k.box(rect(ux - 0.42, ux + 0.42, uy - 0.42, uy + 0.42), Z0, 2.0, 'stucco'); skin(P.stucco, at(rect(ux - 0.32, ux + 0.32, uy - 0.32, uy + 0.32), 2.0), at(rect(ux - 0.22, ux + 0.22, uy - 0.22, uy + 0.22), 2.75)); k.lid(rect(ux - 0.22, ux + 0.22, uy - 0.22, uy + 0.22), 2.75, 'stucco')
      turned(P.stucco, [ux, uy], [[0.13, 2.75], [0.1, 2.9], [0.29, 3.12], [0.31, 3.35], [0.38, 3.45], [0.3, 3.45]], 8)
      for (let i = 0; i < 7; i++) { const t = (i * 2 * Math.PI) / 7, l = [0.42, 0.3][i % 2], c = Math.cos(t), d = Math.sin(t), A: V3 = [ux - d * 0.07, uy + c * 0.07, 3.42], B: V3 = [ux + d * 0.07, uy - c * 0.07, 3.42], C: V3 = [ux + c * l, uy + d * l, 4.05 + (i % 2) * 0.15]; P.agave.tri(A, B, C); P.agave.tri(B, A, C) }
      const lx = e > 0 ? 3.28 : -3.78, ly = 14.0
      turned(P.iron, [lx, ly], [[0.16, Z0], [0.14, 2.2], [0.05, 2.35], [0.045, 3.85], [0.12, 3.9]], 6); lantern([lx, ly], 3.9)
    }
    const c: XY = [XC, 9.9]; turned(P.iron, c, [[0.02, 5.75], [0.02, 6.4]], 4, false); lantern(c, 5.05)
  }
  /** A tapered lantern: a lit body in an iron cap that carries its post through. */
  function lantern([x, y]: XY, z: number) {
    turned(P.lantern, [x, y], [[0.12, z], [0.21, z + 0.45]], 4, false); P.iron.cap(at(rect(x - 0.1, x + 0.1, y - 0.1, y + 0.1), z), false)
    turned(P.iron, [x, y], [[0.25, z + 0.45], [0.24, z + 0.5], [0.09, z + 0.65], [0.03, z + 0.78]], 4); P.iron.cap(at(rect(x - 0.17, x + 0.17, y - 0.17, y + 0.17), z + 0.45), false)
  }

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= Z0
  return k
}

if (import.meta.main) {
  const id = 'gso-blandwood'
  for (const d of [false, true]) {
    const k = build(d)
    if (!d) delete k.parts.granite
    await k.write(id, `${id}${d ? '.detail' : ''}.glb`, 0, 0)
  }
}
