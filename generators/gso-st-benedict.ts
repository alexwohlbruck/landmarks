/**
 * St. Benedict's Catholic Church, 109 West Smith Street at North Elm Street,
 * Greensboro, North Carolina. Opened 30 October 1899 as a wooden church;
 * faced with brick in 1918. No source names its architect. Original
 * procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-st-benedict.ts
 *
 * Writes the low and the detail model. Frame: x to the street front (east,
 * bearing 3), y north, metres about 36.07851, -79.79005. Heights in this file
 * are above 245.1 m on the map's terrain; the model is written from Z0, the
 * lowest ground, at the north-east corner of the terrace.
 *
 * PLAN: OSM outline way/414236906 for the position; roofs, both towers, the
 *   transept gables, the terrace and the chancel (outside the outline) from
 *   NC OneMap aerials of four years, which lie 1.2 m north of OSM here.
 * HEIGHTS: camera fit of the one whole photo, tied to that plan and to the
 *   map's ground at three points; the two faces of the tall tower agree to
 *   5 cm. Above the ground at that tower: parapet 12.2, front gable 13.4,
 *   transept gable 11.4, eaves 6.5, each +/- 0.6. Two checks: the shadows of
 *   the tower and the transept gable in the 2012-15 aerial have the same ratio
 *   (0.88), and the double door comes out 1.4 x 2.1 m.
 * SEEN: the east front, the tall tower's east and north sides and the north
 *   side, in one photo; the doors in two more.
 * FROM THE AERIALS ONLY: the lower south-east tower (its corner shows in the
 *   photo, which gives its height), the south transept, chimney, roof vents,
 *   the chancel with its height from its shadow, the blue-grey west gable.
 * MIRRORED: the terrace and its stair, south of the middle; the south transept
 *   window, whose arch shows faintly in the aerial.
 * NOT SEEN, left plain: the rest of the south side, the south-east tower's
 *   openings (its stair must lead to a door) and the chancel walls.
 * LEFT OUT: street signs, wires, the areaway fence, the ramp south of the
 *   church, and the small print on the signboards.
 * SIGN: the parish's name board on the terrace is lettered in traced capitals,
 *   a second board like it stands under the front window.
 * COLOUR: the photo is taken at dusk against the light, so its brick (tower
 *   #4d474c, front #4f4249) is pulled up to daylight with the door photos; the
 *   front is the redder, darker brick in all of them.
 * METAL: none.
 *
 * PHOTOS (evidence), from https://commons.wikimedia.org/wiki/File:...:
 *   St._Benedict's_Catholic_Church,_Greensboro,_NC_(48988232502).jpg, Warren
 *     LeMay, CC0 (11 Oct 2019)
 *   Door_of_St._Benedict's,_Greensboro.jpg, Willthacheerleader18, CC BY-SA 4.0
 *   Greensboro_Church.jpg, Indy beetle, CC BY-SA 4.0 (both 24 Jan 2015)
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * Facts: https://catholicnewsherald.com/news/150-news/parishes/12887-st-benedict-celebrates-125-years-of-faith,
 *   https://greensborodailyphoto.com/2026/05/17/st-benedict-catholic-church/
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { band, pierced, pointed, reveal, square } from './gso-market-street-church'
import { rect } from './gso-preyer-courthouse'
import { east, north, roman, south, west } from './gso-temple-emanuel'
import { plate, turned } from './gso-woolworth'
import { strokes, type Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

const Z0 = 1.0
/** Nave: ridge line, wall lines, front and back. */
const YR = 1.45, NY = 7.42, SY = -4.5, FX = 6.1, BX = -16.9, RIDGE = 14.2, PITCH = 1.03, OUT = 0.43
const roofZ = (y: number) => RIDGE - PITCH * Math.abs(y - YR)
/** Transepts: middle, half width, gable plane out from the ridge line. */
const TX = -9.75, TH = 4.45, TD = 6.4, TR = 12.2, TP = 0.88
/** Tall tower and low tower. */
const T = { x0: 1.28, x1: 5.58, y0: 4.75, y1: 9.08 }, L = { x0: 1.25, x1: 5.0, y0: -6.15, y1: -2.65, z: 11.5 }

function build(detail: boolean) {
  const base = {
    brick: finish('brown-brick', 0x9c776b), front: finish('red-brick', 0x8d6460), white: finish('white-wood', 0xe9ebec),
    roof: finish('dark-shingles', 0x6c6e75), window: { ...PALETTE.window, color: 0x7590a6 }, stone: finish('grey-stone', 0xb6bcc1),
  }
  const k = new Kit(detail ? { ...base, dark: finish('dark-iron', 0x44474d), oak: finish('oak-doors', 0x8f5f3c), stained: { ...PALETTE.window, name: 'window-2', color: 0x4f86a3 }, siding: finish('blue-siding', 0x8b9dac), lantern: finish('neon-lantern', 0xe9d9b0, 0.6) } : base, 'brick', detail)
  if (!detail) Object.assign(k.parts, { dark: k.parts.roof, oak: k.parts.roof, stained: k.parts.window, siding: k.parts.stone, lantern: k.parts.white })
  const P = k.parts, V = (x: number, y: number, z: number): V3 => [x, y, z], n = detail ? 5 : 3, at = (r: XY[], z: number) => r.map(([x, y]) => V(x, y, z))
  /** Glass in an opening: set back in the detail model, a flush panel in the low one. */
  const glaze = (w: Wall, m: string, q: Pt[], g = 'window', d = 0.22) => { if (detail) { reveal(P[m], w, q, -d, 0); pierced(P[g], w, q, [], -d) } else pierced(P[g], w, q, [], 0.03); return q }
  const wall = (w: Wall, m: string, q: Pt[], holes: Pt[][] = []) => pierced(P[m], w, q, detail ? holes : [])
  /** A buttress in stages: [half-open box growing out by p, up to z], each closed by a sloping stone cap. */
  const pier = (box: (p: number) => XY[], stages: [number, number, number][], m = 'brick') => {
    let z = Z0
    stages.forEach(([p, z1, z2], i) => { const next = stages[i + 1]?.[0] ?? 0; P[m].loft([at(box(p), z), at(box(p), z1)]); if (detail) P.stone.loft([at(box(p + 0.05), z1 - 0.04), at(box(p + 0.05), z1 + 0.04), at(box(next), z2)]); else P.stone.loft([at(box(p), z1), at(box(next), z2)]); if (!stages[i + 1]) k.lid(box(next), z2, 'stone'); z = z2 })
  }
  const TALL: [number, number, number][] = [[0.7, 5.62, 6.1], [0.34, 8.56, 8.86], [0.18, 10.1, 10.4]], MID: [number, number, number][] = [[0.6, 5.7, 6.2], [0.3, 8.4, 8.75]]

  // ---- Nave, its roof and the west gable
  {
    const w = north(k, NY), bays = [-3.4, -15.5].map((x) => { const q = pointed(-x, 0.5, 3.8, 6.6, 0.85, n); w.block('stone', -x - 0.62, -x + 0.62, 3.5, 3.8, 0, 0.1, detail); return glaze(w, 'brick', q) })
    wall(w, 'brick', square((-T.x0 - BX) / 2, (T.x0 - BX) / 2, Z0, 8.1), bays)
    if (detail) for (const q of bays) band(P.front, w, q, pointed((q[0][0] + q[1][0]) / 2, 0.68, 3.8, 6.86, 1.03, n), 0.02)
    south(k, SY).rect('brick', BX, L.x0, Z0, 8.1)
    const cut = [T.x0, L.x0], lim = [T.y0, L.y1]
    for (const e of [0, 1]) {
      const y = e ? SY - OUT : NY + OUT
      // Behind the towers the roof stops at their inner walls.
      for (const [x0, x1, a] of [[BX, cut[e], y], [cut[e], FX, lim[e]]]) { const r = [V(x0, YR, RIDGE), V(x1, YR, RIDGE), V(x1, a, roofZ(a)), V(x0, a, roofZ(a))]; if (e) r.reverse(); P.roof.quad(r[0], r[1], r[2], r[3]) }
      // Gutter and soffit.
      const g = e ? south(k, SY) : north(k, NY), z = roofZ(y); for (const [a, b] of [[BX, TX - TH], [TX + TH, cut[e]]]) g.block('dark', Math.min(g.u[0] * a, g.u[0] * b), Math.max(g.u[0] * a, g.u[0] * b), z - 0.22, z - 0.01, 0, OUT, true)
    }
    west(k, BX).rect('brick', -NY, -SY, Z0, 7.7); plate(P.siding, west(k, BX), [[-NY - OUT, 7.62], [-SY + OUT, 7.62], [-YR, RIDGE - 0.02]], 0)
    pier((p) => rect(BX, BX + 0.6, NY - 0.2, NY + p), [[0.45, 5.6, 6.0]]); pier((p) => rect(BX, BX + 0.6, SY - p, SY + 0.2), [[0.45, 5.6, 6.0]])
    // Chancel: five sides under a hipped roof.
    const a: XY[] = [[BX, 6.0], [-20.1, 4.1], [-20.1, -1.4], [BX, -3.2]], o = k.inset([...a], 0).map(([x, y]): XY => [x === BX ? x : x - 0.35, y + (y > YR ? 0.25 : -0.25)]), top = V(BX, 1.4, 9.3)
    for (let i = 0; i < 3; i++) { k.wall(a[i], a[i + 1]).rect('brick', 0, Math.hypot(a[i][0] - a[i + 1][0], a[i][1] - a[i + 1][1]), Z0, 6.9); P.roof.tri(V(...o[i], 6.85), V(...o[i + 1], 6.85), top); P.roof.quad(V(...a[i], 6.8), V(...a[i + 1], 6.8), V(...o[i + 1], 6.85), V(...o[i], 6.85)); P.roof.quad(V(...o[i], 6.85), V(...o[i + 1], 6.85), V(...a[i + 1], 6.8), V(...a[i], 6.8)) }
    // Chimney and the little triangular roof vents.
    k.box(rect(-2.4, -1.7, -4.5, -3.8), 7, 11.4, 'brick'); k.box(rect(-2.48, -1.62, -4.58, -3.72), 11.4, 11.65, 'stone', 'stone', true)
    if (detail) for (const x of [0, -3.8, -15]) for (const e of [-1, 1]) {
      const y = YR + e * 3.6, z = roofZ(y), p = V(x - 0.65, y, z), q = V(x + 0.65, y, z), t = V(x, y, z + 0.6), b = V(x, YR + e * 3.0, roofZ(YR + 3.0))
      if (e > 0) { P.dark.tri(q, p, t); P.roof.tri(q, t, b); P.roof.tri(t, p, b) } else { P.dark.tri(p, q, t); P.roof.tri(t, q, b); P.roof.tri(p, t, b) }
    }
  }

  // ---- Transepts
  for (const e of [1, -1]) {
    const y = YR + e * TD, w = e > 0 ? north(k, y) : south(k, y), c = w.u[0] * TX, z = (d: number) => TR - TP * d
    const win = pointed(c, 1.32, 3.72, 7.35, 1.65, detail ? 7 : 4), eye: Pt[] = Array.from({ length: detail ? 16 : 8 }, (_, i) => { const a = ((i + 0.5) * 2 * Math.PI) / (detail ? 16 : 8); return [c + 0.55 * Math.cos(a), 8.42 + 0.55 * Math.sin(a)] })
    const holes = [glaze(w, 'brick', win), glaze(w, 'brick', eye)]
    wall(w, 'brick', [[c - TH, Z0], [c + TH, Z0], [c + TH, z(TH)], [c, TR], [c - TH, z(TH)]], holes)
    for (const x of [c - TH, c + TH]) { const a = w.p(x, 0), q: XY = [a[0], y - e * (y - (e > 0 ? NY : SY)) * e]; const s = (x > c) === (e > 0) ? k.wall([a[0], y], q) : k.wall([a[0], y], q); const f = (x > c) ? s : k.wall(q, [a[0], y]); f.rect('brick', 0, f.L, Z0, z(TH)) }
    w.block('stone', c - 1.5, c + 1.5, 3.42, 3.72, 0, 0.12, detail)
    // Tracery: three lights whose heads cross.
    const line = (a: Pt[], t: number, d: number, m = 'dark') => strokes(P[m], [a], { figure: true, width: t, depth: 0, flat: true, place: (u, v) => w.p(u, v, d) })
    const d = detail ? -0.16 : 0.05, g = 0.44
    for (const s of [-1, 1]) { line([[c + s * g, 3.72], [c + s * g, 5.6]], 0.09, d); if (detail) { line([[c + s * g, 5.6], [c + s * 0.3, 6.25], [c - s * 0.05, 6.85], [c - s * 0.3, 7.08]], 0.07, d); line([[c + s * g, 5.6], [c + s * 0.6, 6.2], [c + s * 0.86, 6.52]], 0.07, d) } }
    line([[c - 1.32, 4.45], [c + 1.32, 4.45]], 0.09, d)
    if (detail) {
      const arch = pointed(c, 1.62, 3.72, 7.75, 1.95, 7), hood = pointed(c, 2.0, 3.72, 9.6, 2.35, 8)
      band(P.front, w, win, arch, 0.03); band(P.front, w, hood, pointed(c, 2.18, 3.72, 9.83, 2.53, 8), 0.06, 0)
      // Raised brickwork in the gable.
      for (const q of [[[-1.35, 10.1], [-0.45, 10.35], [-0.25, 10.0], [0.25, 10.0], [0.45, 10.35], [1.35, 10.1]], [[-0.25, 10.35], [-0.25, 11.2]], [[0.25, 10.35], [0.25, 11.2]]] as Pt[][]) line(q.map(([a, b]): Pt => [c + a, b]), 0.09, 0.02, 'front')
    }
    // Copings up to a stone block at the point, and corner buttresses.
    for (const s of [-1, 1]) plate(P.stone, w, [[c + s * (TH + 0.1), z(TH) + 0.05], [c, TR + 0.25], [c, TR - 0.02], [c + s * (TH + 0.1), z(TH) - 0.24]], 0.12, -0.3, true)
    k.box(rect(TX - 0.36, TX + 0.36, y - 0.36, y + 0.36), TR - 0.1, TR + 0.55, 'stone')
    for (const x of [TX - TH, TX + TH]) pier((p) => (e > 0 ? rect(x - 0.33, x + 0.33, NY - 0.1, y + p) : rect(x - 0.33, x + 0.33, y - p, SY + 0.1)), [[0.5, 5.45, 5.9], [0.12, 7.7, 8.15]])
    // Roof, dying into the nave's.
    const r = V(TX, YR + e * ((RIDGE - TR) / PITCH), TR), o = V(TX, y, TR)
    for (const s of [-1, 1]) { const a = V(TX + s * TH, y, z(TH)), b = V(TX + s * TH, YR + e * ((RIDGE - z(TH)) / PITCH), z(TH)), q = [o, r, b, a]; if (s * e > 0) q.reverse(); P.roof.quad(q[3], q[2], q[1], q[0]) }
  }

  // ---- Street front between the towers
  {
    const w = east(k, FX), c = YR, big = pointed(c, 1.3, 6.35, 10.0, 1.4, detail ? 7 : 4), low = square(c, 1.32, 4.0, 5.68)
    const holes = [glaze(w, 'front', big), glaze(w, 'front', low)]
    wall(w, 'front', [[L.y1, Z0], [T.y0, Z0], [T.y0, roofZ(T.y0)], [YR, RIDGE], [L.y1, roofZ(L.y1)]], holes)
    k.wall([L.x1, L.y1], [FX, L.y1]).rect('front', 0, FX - L.x1, Z0, roofZ(L.y1)); k.wall([FX, T.y0], [T.x1, T.y0]).rect('front', 0, FX - T.x1, Z0, roofZ(T.y0))
    const d = detail ? -0.17 : 0.05, t = detail ? 0.035 : 0.05
    for (const s of [-0.43, 0.43]) { w.rect('dark', c + s - t, c + s + t, 6.35, 9.62, d); w.rect('dark', c + s - t, c + s + t, 4.0, 5.68, d) }
    for (const z of [7.3, 8.2, 8.95]) w.rect('dark', c - (z > 8.8 ? 1.24 : 1.3), c + (z > 8.8 ? 1.24 : 1.3), z - t, z + t, d)
    w.block('dark', c - 1.4, c + 1.4, 6.22, 6.35, 0, 0.08, detail); w.block('white', c - 1.4, c + 1.4, 3.88, 4.0, 0, 0.1, detail)
    if (detail) band(P.brick, w, pointed(c, 1.62, 5.95, 10.35, 1.75, 7), pointed(c, 1.95, 5.95, 10.72, 2.1, 7), 0.1, 0)
    // White louvre, brick panels, and the cross on the point.
    w.rect('white', c - 0.3, c + 0.3, 11.65, 13.0, 0.05); if (detail) for (let i = 0; i < 8; i++) w.rect('dark', c - 0.22, c + 0.22, 11.74 + i * 0.155, 11.81 + i * 0.155, 0.07)
    if (detail) for (const s of [-1, 1]) strokes(P.brick, [[[s * 0.5, 11.45], [s * 2.2, 11.45], [s * 0.5, 13.05], [s * 0.5, 11.45]], [[s * 0.6, 11.55], [s * 1.25, 12.3]]], { figure: true, width: 0.08, depth: 0, flat: true, place: (u, v) => w.p(c + u, v, 0.02) })
    for (const [a, z] of [[L.y1, roofZ(L.y1)], [T.y0, roofZ(T.y0)]] as Pt[]) plate(P.roof, w, [[a, z + 0.05], [c, RIDGE + 0.28], [c, RIDGE], [a, z - 0.24]], 0.14, -0.35, true)
    k.box(rect(FX - 0.35, FX + 0.25, c - 0.3, c + 0.3), RIDGE + 0.05, RIDGE + 0.5, 'white'); k.box(rect(FX - 0.12, FX + 0.02, c - 0.08, c + 0.08), RIDGE + 0.5, RIDGE + 1.6, 'white'); k.box(rect(FX - 0.12, FX + 0.02, c - 0.34, c + 0.34), RIDGE + 1.1, RIDGE + 1.25, 'white', 'white', true)
    pier((p) => rect(FX - 0.3, FX + p, 4.2, 4.85), [[0.45, 5.6, 6.05], [0.22, 8.5, 8.85]], 'front'); pier((p) => rect(FX - 0.3, FX + p, -2.75, -2.1), [[0.45, 5.6, 6.05], [0.22, 8.5, 8.85]], 'front')
  }

  // ---- Towers
  const crown = (w: Wall, m: string, top: number, raised: boolean, holes: Pt[][] = []) => {
    const c = w.L / 2, up: Pt[] = raised ? [[c + 1.16, top], [c + 1.16, top + 0.34], [c + 0.3, top + 0.56], [c - 0.3, top + 0.56], [c - 1.16, top + 0.34], [c - 1.16, top]] : []
    const line: Pt[] = [[w.L, top], ...up, [0, top]]
    wall(w, m, [[0, Z0], [w.L, Z0], ...line], holes)
    line.forEach((a, i) => { const b = line[i + 1]; if (!b) return; if (Math.abs(a[0] - b[0]) > 0.01) plate(P.roof, w, [[a[0] + (i ? 0 : 0.06), a[1]], [b[0] - (i === line.length - 2 ? 0.06 : 0), b[1]], [b[0] - (i === line.length - 2 ? 0.06 : 0), b[1] + 0.14], [a[0] + (i ? 0 : 0.06), a[1] + 0.14]], 0.07, -0.34, true) })
    plate(P[m], w, [[0, top - 0.7], [w.L, top - 0.7], ...line], -0.3, -0.3, true)
    for (const s of raised ? [c - 1.16, c + 1.16] : []) w.cross(m, s, top, top + 0.34, -0.3, 0, s > c)
  }
  {
    const r = rect(T.x0, T.x1, T.y0, T.y1), ws = k.ring(r), top = 13.15
    ws.forEach((w, i) => {
      const seen = i === 1 || i === 2, c = w.L / 2, holes: Pt[][] = []
      if (seen) {
        const m = c - 0.06
        for (const s of [m - 0.62, m + 0.62]) {
          const q = pointed(s, 0.34, 7.05, 11.0, 0.5, n); holes.push(q)
          if (detail) { reveal(P.brick, w, q, -0.1, 0); pierced(P.white, w, q, [], -0.1); for (let j = 0; j < 14; j++) { const z = 7.2 + j * 0.235; w.rect('dark', s - 0.25, s + 0.25, z, z + 0.11, -0.07) } band(P.front, w, q, pointed(s, 0.5, 7.05, 11.24, 0.66, n), 0.02) }
          else { pierced(P.white, w, q, [], 0.03); w.rect('roof', s - 0.2, s + 0.2, 7.2, 10.3, 0.05) }
        }
        // Tall white cross above.
        w.block('white', m - 0.1, m + 0.1, 10.88, 13.2, 0, 0.05); for (const e of [-1, 1]) w.block('white', m + (e < 0 ? -0.74 : 0.1), m + (e < 0 ? -0.1 : 0.74), 12.36, 12.56, 0, 0.05)
        if (detail) { w.rect('front', 0.3, w.L - 0.3, 6.6, 6.76, 0.03); }
      }
      if (i === 1) {
        // Main door: oak leaves with stained lights under a stained fanlight, in a stepped brick arch.
        const s = 6.83 - T.y0, F = 3.0, arch = pointed(s, 0.72, F, 6.12, 0.85, 6), fan = pointed(s, 0.66, 5.2, 6.05, 0.8, 6); holes.push(arch)
        if (detail) {
          const d = -0.3; reveal(P.front, w, arch, d, 0); pierced(P.oak, w, arch, [], d); pierced(P.stained, w, fan, [], d + 0.02)
          for (const e of [-1, 1]) { const q = pointed(s + e * 0.34, 0.2, 3.95, 5.0, 0.35, 4); pierced(P.stained, w, q, [], d + 0.02) }
          w.rect('dark', s - 0.012, s + 0.012, F, 5.14, d + 0.02)
          turned0(w, s, 5.6, 0.27, d)
          band(P.front, w, arch, pointed(s, 1.12, F, 6.56, 1.25, 6), 0.05, 0)
          const [lx, ly] = w.p(s + 1.35, 0, 0.3); turned(P.lantern, [lx, ly], [[0.09, 4.95], [0.13, 5.3]], 6, false); turned(P.dark, [lx, ly], [[0.02, 4.8], [0.1, 4.95]], 6, false); turned(P.dark, [lx, ly], [[0.17, 5.3], [0.03, 5.5]], 6); w.block('dark', s + 1.32, s + 1.38, 5.34, 5.42, 0, 0.3)
        } else { pierced(P.oak, w, pointed(s, 0.72, F, 5.2, 0.05, 1), [], 0.03); pierced(P.window, w, fan, [], 0.05) }
      }
      if (i === 2) {
        const q = square(T.x1 - 3.87, 0.37, 3.9, 5.45); holes.push(glaze(w, 'brick', q)); w.block('stone', T.x1 - 4.35, T.x1 - 3.4, 3.62, 3.9, 0, 0.12, detail)
        const b = square(T.x1 - 3.68, 0.45, 1.15, 2.42); holes.push(glaze(w, 'brick', b, 'dark', 0.4))
        if (detail) { w.rect('front', 0.3, w.L, 3.0, 3.2, 0.03); w.rect('front', 0.3, w.L, 5.75, 5.9, 0.03) }
      }
      crown(w, 'brick', top, true, holes)
    })
    k.lid(k.inset(r, 0.3), 12.5, 'white')
    pier((p) => rect(T.x1 - 0.72, T.x1 + p, T.y1 - 0.72, T.y1 + p), TALL)
    pier((p) => rect(T.x0 - 0.02, T.x0 + 0.68, T.y1 - 0.2, T.y1 + p), TALL)
    pier((p) => rect(T.x1 - 0.2, T.x1 + p, T.y0 + 0.02, T.y0 + 0.6), TALL)
  }
  function turned0(w: Wall, s: number, z: number, r: number, d: number) {
    // White roundel of the Madonna and Child over the door, its figures a raised mass.
    const disc = (f: number, m = 14): Pt[] => Array.from({ length: m }, (_, i) => [s + f * r * Math.cos((i * 2 * Math.PI) / m), z + f * r * Math.sin((i * 2 * Math.PI) / m)])
    pierced(P.white, w, disc(1), [], d + 0.05); pierced(P.stone, w, [[s - 0.13, z - 0.2], [s + 0.15, z - 0.2], [s + 0.13, z + 0.06], [s + 0.02, z + 0.2], [s - 0.07, z + 0.18]], [], d + 0.07)
  }
  {
    const r = rect(L.x0, L.x1, L.y0, L.y1)
    for (const w of k.ring(r)) crown(w, 'front', L.z, false)
    k.lid(k.inset(r, 0.3), 10.9, 'white')
    for (const y of [L.y0, L.y1 - 0.66]) pier((p) => rect(L.x1 - 0.2, L.x1 + p, y, y + 0.66), MID, 'front')
    for (const x of [L.x0, L.x1 - 0.66]) pier((p) => rect(x, x + 0.66, L.y0 - p, L.y0 + 0.2), MID, 'front')
  }

  // ---- Terrace along the street, a stair falling to the middle from either end
  {
    const F = 3.0, X = 8.65, W = 0.28, M = 1.4
    for (const e of [1, -1]) {
      const y = (v: number) => (e > 0 ? v : 2 * M - v), end = e > 0 ? 8.8 : 8.6, R = (x0: number, x1: number, a: number, b: number) => rect(x0, x1, Math.min(y(a), y(b)), Math.max(y(a), y(b)))
      // Floor, parapets with grey caps, stepped down beside the stair.
      k.box(R(5, X - W, 5.4, end - W), Z0, F, 'front', 'front')
      k.box(R(X - W, X, 5.35, end), Z0, F + 0.16, 'front', 'stone'); k.box(R(5.6, X - W, end - W, end), Z0, F + 0.16, 'front', 'stone')
      const cap = (q: XY[], z: number) => { if (detail) k.box(k.inset(q, -0.04), z, z + 0.16, 'stone', 'stone', true) }
      cap(R(X - W, X, 5.35, end), F + 0.16); cap(R(5.9, X - W, end - W, end), F + 0.16)
      for (const [a, b, z] of [[4.5, 5.35, 2.85], [3.7, 4.5, 2.4], [2.85, 3.7, 2.05]]) { k.box(R(X - W, X, a, b), Z0, z, 'front', 'stone'); cap(R(X - W, X, a, b), z) }
      const m = detail ? 9 : 5, lo = 1.35
      for (let i = 0; i < m; i++) { const a = 2.85 + ((5.4 - 2.85) * i) / m, b = 2.85 + ((5.4 - 2.85) * (i + 1)) / m, z = lo + ((F - lo) * (i + 1)) / (m + 1), q = R(FX, X - W, a, b); k.lid(q, z, 'front'); const f = e > 0 ? south(k, y(a)) : north(k, y(a)), s = [f.u[0] * FX, f.u[0] * (X - W)].sort((p, r) => p - r); f.rect('front', s[0], s[1], Z0, z) }
      { const f = e > 0 ? south(k, y(5.4)) : north(k, y(5.4)), s = [f.u[0] * FX, f.u[0] * (X - W)].sort((p, r) => p - r); f.rect('front', s[0], s[1], F - 0.2, F) }
      if (detail) {
        // Black railing on the caps.
        const z0 = F + 0.32, z1 = F + 1.2, run = (q: XY[], along: 'x' | 'y') => { k.box(q, z1 - 0.05, z1, 'dark', 'dark', true); const [a, b] = along === 'y' ? [q[0][1], q[2][1]] : [q[0][0], q[2][0]], c = Math.round((b - a) / 0.42); for (let i = 0; i <= c; i++) { const v = a + ((b - a) * i) / c, [p, u]: XY = along === 'y' ? [q[0][0] + 0.02, v] : [v, q[0][1] + 0.02]; k.ring(rect(p - 0.012, p + 0.012, u - 0.012, u + 0.012)).forEach((w) => w.rect('dark', 0, w.L, z0, z1 - 0.05)) } }
        run(R(X - 0.16, X - 0.12, 5.4, end - 0.12), 'y'); run(R(6.4, X - 0.12, end - 0.16, end - 0.12), 'x')
      }
    }
    // The two name boards.
    const board = (w: Wall, a: number, b: number, z0: number, z1: number) => {
      w.block('dark', a - 0.05, b + 0.05, z0 - 0.05, z1 + 0.05, 0, 0.05, detail); w.rect('white', a, b, z0, z1, 0.08)
      if (!detail) return
      w.block('white', a, b, z0, z1, 0.05, 0.08); const L0 = b - a, H = z1 - z0
      roman(P.dark, w, 'SAINT', a + 0.4 * L0, a + 0.62 * L0, z1 - 0.17 * H, 0.08 * H, 0.09); roman(P.dark, w, 'BENEDICT', a + 0.1 * L0, a + 0.92 * L0, z1 - 0.42 * H, 0.18 * H, 0.09); roman(P.dark, w, 'CATHOLIC CHURCH', a + 0.09 * L0, a + 0.92 * L0, z1 - 0.56 * H, 0.09 * H, 0.09)
      w.rect('dark', a + 0.1 * L0, a + 0.9 * L0, z1 - 0.62 * H, z1 - 0.61 * H, 0.09)
    }
    board(north(k, 8.8), -8.35, -6.55, 1.84, 2.98); board(east(k, FX), YR - 0.95, YR + 0.85, 2.7, 3.8)
  }

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= Z0
  return k
}

if (import.meta.main) {
  const id = 'gso-st-benedict'
  for (const d of [false, true]) {
    const k = build(d)
    if (!d) for (const m of ['dark', 'oak', 'stained', 'siding', 'lantern']) delete k.parts[m]
    await k.write(id, `${id}${d ? '.detail' : ''}.glb`, 0, 0)
  }
}
