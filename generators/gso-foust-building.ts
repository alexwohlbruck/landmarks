/**
 * Julius I. Foust Building (the Main Building until 1908), University of North
 * Carolina at Greensboro. Epps & Hackett, 1891-92, end wings 1895. Original
 * procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-foust-building.ts
 *
 * Writes the low and the detail model. Frame: x east along the front, y north,
 * metres; y = 0 is the main ridge (bearing -7.7). z = 0 in this file is the
 * floor of the entrance porch; the model is written from Z0, the lowest ground
 * under it. The drive at the foot of the steps is 1.9 m below the porch floor.
 *
 * PLAN: OSM way/339633152 and NC OneMap orthophotos of three flights, which
 *   show every roof plane. OSM sets the west end 1.5 m further south than the
 *   east; the orthophotos show the two ends alike, so the model is symmetrical.
 * HEIGHTS (no lidar covers Greensboro; the National Register form 80002838 is
 *   not digitised): camera fit of four pictures solved together with the
 *   orthophotos' plan, residuals mostly under 5 px, +/- 0.3 over the porch
 *   floor: eaves 9.3, tower eaves 10.1 and 14.0, tower peaks 17.5, main ridge
 *   17.5, end wings' ridge 14.4, front gable 19.3. So the gable stands 21 m
 *   over the drive.
 * REAR: no photo shows it. Its roofs, gables and chimneys come from the
 *   orthophotos, heights by carrying the front's roof slopes round (+/- 0.5).
 *   ESTIMATED: the windows of the rear and the two ends repeat the front's
 *   rhythm; no rear door is drawn, though paths lead to one.
 * LEFT OUT: window air conditioners, downpipes, the plaque, the camera, roof
 *   vents, cellar windows behind the hedges, STATE NORMAL SCHOOL on the panel
 *   over the loggia (1890s picture; blank now), the hedges, steps' handrails in
 *   the low model.
 * LETTERING beyond STYLE.md's "Famous signs", at the user's wish: JULIUS I.
 *   FOUST BUILDING on the west tower, 0.2 m high, detail model only.
 * COLOUR: brick, granite and sage paint from the sunlit photo of 2007-10.
 * METAL: none; gutters and roofs are painted or slate.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Rhpotter, CC BY-SA 3.0: Current_home_of_the_College_of_Arts_%26_Sciences,_UNC-Greensboro.JPG
 *   Upstateherd, CC BY-SA 4.0 (2015): Julius_I._Foust_Building.jpg
 *   James Roberts, CC BY-SA 3.0: UNCG%27s_first_building_1892_-_panoramio.jpg
 *   State Library of North Carolina, public domain (1890s, the end wings):
 *     State_Normal_School,_Greensboro,_NC_(6812177393).jpg
 *   Library of Congress, public domain (1909, the east wing):
 *     State_Normal_School,_-2,_Greensboro,_N.C_LCCN2007662511.tif
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * Architects: https://ncarchitects.lib.ncsu.edu/people/P000012
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { bar } from './gso-fields-house'
import { poly } from './gso-hillside'
import { band, pierced, reveal, round, square } from './gso-market-street-church'
import { facing, rect } from './gso-preyer-courthouse'
import { plate, turned } from './gso-woolworth'
import { Pen, strokes, type Pt } from './lettering'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

const Z0 = -3
const EAVE = 9.34, RIDGE = 17.54
/** Half sizes of the main block, the end wings and the rear wing. */
const MX = 19.4, MY = 7.9, WX = 34.7, WY = 4.87, RX = 8.85, RY = 17.2
/** Overhang of the eaves. */
const OV = 0.6
/** Towers: centre, half width, and half the front facet; the entrance bay between them. */
const C = 6.32, A = 2.4, H = 1.2, YC = -8.92, YB = YC - H, BAY = C - A
const LOW = 10.07, HIGH = 13.96, PEAK = 17.46
/** Spacing of the loggia's piers. */
const PIER = 1.48

function build(detail: boolean) {
  const base = {
    brick: finish('red-brick', 0xb46553), stone: finish('rough-granite', 0xdccdb8), roof: finish('slate', 0x87919a),
    sage: finish('sage-paint', 0x7c8873), window: { ...PALETTE.window, color: 0x62727f }, dark: finish('belfry-shade', 0x4a4a4c),
  }
  const k = new Kit(detail ? { ...base, gutter: finish('pale-gutter', 0xc9cfcd), deep: finish('moulded-brick', 0xa0594a), panel: finish('copper-panel', 0xc2673f), oak: finish('oak-door', 0x9c7450), glass: { ...PALETTE.glass, color: 0x9fb4bd }, letters: finish('steel-letters', 0xe2e0da) } : base, 'brick', detail)
  const spare = ['gutter', 'deep', 'panel', 'oak', 'glass', 'letters']
  if (!detail) Object.assign(k.parts, { gutter: k.parts.stone, deep: k.parts.brick, panel: k.parts.brick, oak: k.parts.sage, glass: k.parts.sage, letters: k.parts.stone })
  const P = k.parts, up: V3 = [0, 0, 1]
  const roof = (...q: V3[]) => poly(P.roof, q, up)
  const n = detail ? 8 : 4

  // ---- Openings
  /** A window with a round (or flat) head, its paint, keystone or lintel, and sill. */
  const win = (w: Wall, s: number, h: number, z0: number, z1: number, arched: boolean, leaves = 1) => {
    const out = (g: number) => (arched ? round(s, h - g, z0 + g, z1 - g, n) : square(s, h - g, z0 + g, z1 - g))
    if (!detail) { plate(P.window, w, out(0), 0.04); if (arched) plate(P.stone, w, [[s - 0.13, z1], [s + 0.13, z1], [s + 0.2, z1 + 0.42], [s - 0.2, z1 + 0.42]], 0.07); return }
    band(P.sage, w, out(0.09), out(0), 0.05, 0, true)
    plate(P.window, w, out(0.09), 0.015)
    const spring = arched ? z1 - h : z1 - (z1 - z0) * 0.24
    if (leaves === 2) w.rect('sage', s - 0.06, s + 0.06, z0 + 0.09, spring, 0.05)
    if (arched || leaves === 2) w.rect('sage', s - h + 0.09, s + h - 0.09, spring - 0.05, spring + 0.05, 0.045)
    w.rect('sage', s - h + 0.09, s + h - 0.09, (z0 + spring) / 2 - 0.03, (z0 + spring) / 2 + 0.03, 0.035)
    if (!arched) return
    const ring = (r: number) => round(s, r, spring, spring + r, n).slice(2)
    band(P.deep, w, ring(h + 0.02), ring(h + 0.3), 0.03, 0.03, 'line')
    plate(P.stone, w, [[s - 0.11, z1 + 0.01], [s + 0.11, z1 + 0.01], [s + 0.17, z1 + 0.4], [s - 0.17, z1 + 0.4]], 0.09, 0)
  }
  /** A stone slab on a wall: a flat strip in the low model. */
  const slab = (w: Wall, a: number, b: number, z0: number, z1: number, d: number) => { if (detail) w.block('stone', a, b, z0, z1, 0, d, true); else w.rect('stone', a, b, z0, z1, d / 2) }
  /** A stone course along a wall, broken at the windows. */
  const course = (w: Wall, s0: number, s1: number, z0: number, z1: number, gaps: [number, number][] = [], d = 0.08) => {
    let at = s0
    for (const [s, h] of [...gaps, null].map((g) => g ?? [s1, 0])) { if (s - h - at > 0.02) slab(w, at, s - h, z0, z1, d); at = s + h }
  }
  /** Upper and lower windows at the same places: s and half width, joined by their courses. */
  const bays = (w: Wall, s0: number, s1: number, at: number[]) => {
    const h = 0.44
    for (const s of at) { win(w, s, h, 4.78, 7.7, true); win(w, s, h, 0.25, 2.45, false) }
    course(w, s0, s1, 6.93, 7.13, at.map((s) => [s, h]), 0.05)
    // Windows that stand in pairs share one lintel and one sill.
    for (let i = 0; i < at.length; i++) {
      const pair = i + 1 < at.length && at[i + 1] - at[i] < 1.7, a = at[i] - h - 0.16, b = at[pair ? i + 1 : i] + h + 0.16
      slab(w, a, b, 2.45, 2.85, 0.08)
      for (const z of [0.12, 4.65]) slab(w, a, b, z, z + 0.13, 0.1)
      if (pair) i++
    }
  }
  /** Painted frieze, soffit and gutter round a block, up to the eaves. */
  const eaves = (r: XY[], z: number, o = OV) => {
    k.course(r, detail ? [[0, z - 0.95], [0.05, z - 0.93], [0.05, z - 0.82], [0.1, z - 0.8], [0.1, z - 0.7]] : [[0, z - 0.72], [0.05, z - 0.7]], 'brick')
    k.course(r, detail ? [[0.1, z - 0.7], [0.14, z - 0.68], [0.14, z - 0.36], [o - 0.06, z - 0.17]] : [[0.05, z - 0.7], [0.12, z - 0.34], [o - 0.06, z - 0.17]], 'sage')
    k.course(r, [[o - 0.06, z - 0.17], [o, z - 0.14], [o, z]], 'gutter')
  }
  const finial = (x: number, y: number, z: number, h = 0.75) => turned(P.dark, [x, y], detail ? [[0.2, z - 0.2], [0.08, z + h * 0.35], [0.13, z + h * 0.5], [0.05, z + h * 0.62], [0.1, z + h * 0.78], [0.02, z + h]] : [[0.17, z - 0.2], [0.06, z + h]], detail ? 6 : 4)

  // ---- Main block and end wings
  const south = facing(k, 's', MY), north = facing(k, 'n', MY)
  const FRONT = [10.69, 13.31, 14.81, 17.49], WING = [23.36, 24.9, 29.25, 30.78]
  for (const e of [-1, 1]) {
    const [a, b] = e < 0 ? [-MX, -C - A] : [C + A, MX], here = FRONT.map((s) => s * e).sort((p, q) => p - q)
    south.rect('brick', a, b, Z0, EAVE - 0.7); bays(south, a, b, here)
    north.rect('brick', e < 0 ? -MX : RX, e < 0 ? -RX : MX, Z0, EAVE - 0.7); bays(north, e < 0 ? -MX : RX, e < 0 ? -RX : MX, here)
    const w0 = WING.map((s) => s * e).sort((p, q) => p - q)
    for (const side of ['s', 'n'] as const) { const w = facing(k, side, WY), [p, q] = e < 0 ? [-WX, -MX] : [MX, WX]; w.rect('brick', p, q, Z0, EAVE - 0.7); bays(w, p, q, w0) }
    // Ends of the main block beside the wing, and of the wing itself.
    const side = facing(k, e < 0 ? 'w' : 'e', MX), end = facing(k, e < 0 ? 'w' : 'e', WX)
    for (const [p, q] of [[-MY, -WY], [WY, MY]]) side.rect('brick', p, q, Z0, EAVE - 0.7)
    end.rect('brick', -WY, WY, Z0, EAVE - 0.7); bays(end, -WY, WY, [-2.6, 2.6])
    // Wing roof: a hip with a small gable in its end, running into the main hip.
    const wing = rect(Math.min(e * MX, e * WX), Math.max(e * MX, e * WX), -WY, WY)
    eaves(wing, EAVE)
    const x = e * (WX + OV), y = WY + OV, r = 14.38, t = e * 30.3, m = e * 14.6
    for (const f of [-1, 1]) roof([x, f * y, EAVE], [t, 0, r], [m, 0, r], [e * 20, f * y, EAVE])
    roof([x, -y, EAVE], [x, y, EAVE], [t, 0, r])
    gablet([x, 0], [e, 0], 2.97, 12.09, 2.75)
    if (detail) finial(t, 0, r, 0.4)
  }
  /** A small gable standing on an eave: foot, outward direction, half width, ridge height and length. */
  function gablet([x, y]: XY, [dx, dy]: XY, half: number, top: number, run: number) {
    const o = 0.12, p = (s: number, d: number, z: number): V3 => [x + dx * d - dy * s, y + dy * d + dx * s, z]
    poly(P.brick, [p(-half, 0, EAVE), p(half, 0, EAVE), p(0, 0, top)], [dx, dy, 0])
    for (const f of [-1, 1]) {
      roof(p(f * half, o, EAVE), p(0, o, top), p(0, -run, top), p(f * half, 0, EAVE))
      poly(P.sage, [p(f * half, o, EAVE), p(0, o, top), p(0, o, top - 0.42), p(f * (half - 0.42), o, EAVE)], [dx, dy, 0])
      poly(P.sage, [p(f * (half - 0.42), o, EAVE), p(0, o, top - 0.42), p(0, 0, top - 0.42), p(f * (half - 0.42), 0, EAVE)], up.map((v) => -v) as V3)
    }
  }
  const main = rect(-MX, MX, -MY, MY)
  eaves(main, EAVE)
  for (const f of [-1, 1]) roof([-20, f * 8.5, EAVE], [20, f * 8.5, EAVE], [11.4, 0, RIDGE], [-11.4, 0, RIDGE])
  for (const e of [-1, 1]) { roof([e * 20, -8.5, EAVE], [e * 20, 8.5, EAVE], [e * 11.4, 0, RIDGE]); finial(e * 11.4, 0, RIDGE, 0.55) }

  // ---- Rear wing: a steeper hip cut by a gable at its top, with a small gable on each side
  {
    const g = 19.32, y1 = RY + OV, x1 = RX + OV, cut = 11, half = 2.8, zc = g - (half * (g - EAVE)) / x1
    for (const e of [-1, 1]) {
      const w = facing(k, e < 0 ? 'w' : 'e', RX)
      // A west wall counts southward.
      const [p, q] = e < 0 ? [-RY, -MY] : [MY, RY]
      w.rect('brick', p, q, Z0, EAVE - 0.7); bays(w, p, q, e < 0 ? [-13.35, -11.85] : [11.85, 13.35])
      roof([e * x1, 0, EAVE], [e * x1, y1, EAVE], [e * half, cut, zc], [0, cut, g], [0, 0, g])
      // In front of the main ridge only the top of the roof shows, over the front gable.
      roof([e * 2.6, -1.6, 16.56], [e * 2.6, 0, 16.56], [0, 0, g], [0, -1.6, g])
      poly(P.sage, [[e * 2.6, -1.6, 16.56], [0, -1.6, g], [0, -1.6, g - 0.34], [e * 2.28, -1.6, 16.56]], [0, -1, 0])
      poly(P.sage, [[e * 2.5, -1.6, 16.52], [0, -1.6, g - 0.1], [0, -1.25, g - 0.1], [e * 2.5, -1.25, 16.52]], [0, 0, -1])
      gablet([e * x1, 12.6], [e, 0], 3.15, 12.68, 3.2)
    }
    const w = facing(k, 'n', RY)
    w.rect('brick', -RX, RX, Z0, EAVE - 0.7); bays(w, -RX, RX, [-5.75, -4.25, 4.25, 5.75])
    eaves(rect(-RX, RX, 0, RY), EAVE)
    roof([-x1, y1, EAVE], [x1, y1, EAVE], [half, cut, zc], [-half, cut, zc])
    poly(P.sage, [[-half, cut, zc], [half, cut, zc], [0, cut, g]], [0, 1, 0])
    gablet([0, y1], [0, 1], 3.5, 12.95, 3.55)
    finial(0, -1.55, g, 0.65)
  }
  // Wall gables on the rear, either side of the wing.
  for (const e of [-1, 1]) {
    const x = e * 12, w = facing(k, 'n', MY + 0.1), h = 2.4, o = 2.66, y = MY + 0.4
    plate(P.brick, w, [[-x - h, EAVE - 0.8], [-x + h, EAVE - 0.8], [-x + h, 11.6], [-x, 13.9], [-x - h, 11.6]], 0)
    for (const f of [-1, 1]) {
      poly(P.brick, [[x + f * h, MY + 0.1, 8.6], [x + f * h, MY + 0.1, 11.6], [x + f * h, 5.9, 11.6], [x + f * h, 5.9, 8.6]], [f, 0, 0])
      roof([x + f * o, y, 11.6], [x + f * o, 6.1, 11.6], [x, 3.55, 14.08], [x, y, 14.08])
      poly(P.sage, [[x + f * o, y, 11.6], [x, y, 14.08], [x, y, 13.74], [x + f * (o - 0.36), y, 11.6]], [0, 1, 0])
      poly(P.sage, [[x + f * o, y, 11.55], [x, y, 14.03], [x, MY, 14.03], [x + f * o, MY, 11.55]], [0, 0, -1])
    }
  }

  // ---- Front gable over the skylight
  {
    const w = facing(k, 's', 1.3)
    plate(P.sage, w, [[-2.5, 16.4], [2.5, 16.4], [2.5, 16.66], [0, 19.2], [-2.5, 16.66]], 0)
    pierced(P.dark, w, round(0, 0.52, 16.78, 18.05, n), [], 0.04)
    if (detail) { for (let i = 0; i < 4; i++) w.rect('deep', -0.48, 0.48, 16.86 + i * 0.22, 16.96 + i * 0.22, 0.06); for (const e of [-1, 1]) w.rect('deep', e * 0.82 - 0.2, e * 0.82 + 0.2, 16.78, 17.4, 0.04) }
    const z = (y: number) => RIDGE + (y * (RIDGE - LOW)) / 10.54 + 0.2, q: V3[] = [[-1.75, -3.15, z(-3.15)], [1.75, -3.15, z(-3.15)], [1.75, -1.3, z(-1.3)], [-1.75, -1.3, z(-1.3)]]
    poly(P.glass, q, up)
    facing(k, 's', 3.15).rect('sage', -1.75, 1.75, z(-3.15) - 0.3, z(-3.15))
    for (const e of [-1, 1]) poly(P.sage, [[e * 1.75, -3.15, z(-3.15) - 0.3], [e * 1.75, -3.15, z(-3.15)], [e * 1.75, -1.3, z(-1.3)], [e * 1.75, -1.3, z(-1.3) - 0.3]], [e, 0, 0])
    if (detail) for (let i = 0; i <= 6; i++) { const x = -1.7 + i * (3.4 / 6); bar(P.sage, [x, -3.15, z(-3.15) + 0.03], [x, -1.3, z(-1.3) + 0.03], 0.035) }
  }

  // ---- Towers
  const path: XY[] = [[-C - A, -6], [-C - A, YB], [-C - H, YC - A], [-C + H, YC - A], [-BAY, YB], [BAY, YB], [C - H, YC - A], [C + H, YC - A], [C + A, YB], [C + A, -6]]
  eaves(path, LOW, 0.42)
  roof([-BAY - 0.1, YB - 0.42, LOW], [BAY + 0.1, YB - 0.42, LOW], [BAY + 0.1, 0, RIDGE + 0.02], [-BAY - 0.1, 0, RIDGE + 0.02])
  for (const e of [-1, 1]) {
    const c = e * C
    const pts: XY[] = [[c - A, -3.9], [c - A, YB], [c - H, YC - A], [c + H, YC - A], [c + A, YB], [c + A, -3.9]]
    const walls = pts.slice(0, 5).map((p, i) => k.wall(p, pts[i + 1]))
    // Skirt of roof from the lower eaves to the belfry.
    const skirt = k.inset(pts, -0.42)
    for (let i = 0; i < 5; i++) roof([...skirt[i], LOW], [...skirt[i + 1], LOW], [...pts[i + 1], 10.5], [...pts[i], 10.5])
    walls.forEach((w, i) => {
      const mid = w.L / 2, frontal = i === 2, side = i === 0 || i === 4, outer = i === (e < 0 ? 0 : 4)
      const near = i === 0 ? w.L - 0.85 : 0.85
      // Lower storeys, for the facets that stand free.
      if (i > 0 && i < 4) {
        w.rect('brick', 0, w.L, Z0, LOW - 0.7)
        const h = frontal ? 0.75 : 0.29, top = frontal ? 7.8 : 7.45
        win(w, mid, h, 4.78, top, true, frontal ? 2 : 1); win(w, mid, h, 0.28, 2.56, false, frontal ? 2 : 1)
        course(w, 0, w.L, 6.85, 7.06, [[mid, h]]); course(w, 0, w.L, 4.6, 4.78); course(w, 0, w.L, 2.56, 2.86); course(w, 0, w.L, 0.1, 0.28)
      } else if (outer) {
        const [a, b] = i === 0 ? [w.L + YB + MY, w.L] : [0, -YB - MY]
        w.rect('brick', a, b, Z0, LOW - 0.7)
        course(w, a, b, 6.85, 7.06); course(w, a, b, 4.6, 4.78); course(w, a, b, 2.56, 2.86); course(w, a, b, 0.1, 0.28)
      }
      // Belfry: a pair of openings in front, single ones beside.
      const at = frontal ? [mid - 0.42, mid + 0.42] : [side ? near : mid], r = 0.25, holes = at.map((s) => round(s, r, 10.72, 12.42, n))
      const face = square(mid, mid, 10.2, HIGH - 0.7)
      if (detail) {
        pierced(P.brick, w, face, holes); for (const q of holes) { reveal(P.brick, w, q, -0.4); pierced(P.dark, w, q, [], -0.4) }
        for (const s of at) for (const a of [30, 90, 150]) { const t = (a * Math.PI) / 180, u: Pt = [Math.cos(t), Math.sin(t)], v: Pt = [-u[1], u[0]], q = (l: number, m: number): Pt => [s + u[0] * l + v[0] * m, 12.17 + u[1] * l + v[1] * m]; plate(P.stone, w, [q(0.26, -0.08), q(0.56, -0.13), q(0.56, 0.13), q(0.26, 0.08)], 0.06, 0) }
      } else { pierced(P.brick, w, face, []); for (const q of holes) pierced(P.dark, w, q, [], 0.04) }
      course(w, 0, w.L, 10.45, 10.7); course(w, 0, w.L, 12.0, 12.17, at.map((s) => [s, r]), 0.06)
    })
    // Back wall of the belfry, under the roof.
    eaves(pts, HIGH, 0.56)
    const o = k.inset(pts, -0.56), v = (i: number): V3 => [...o[i], HIGH], peak: V3 = [c, YC, PEAK], end: V3 = [c, -0.08, PEAK]
    for (const i of [1, 2, 3]) roof(v(i), v(i + 1), peak)
    roof(v(1), peak, end, [o[1][0], -3.7, HIGH]); roof(v(4), peak, end, [o[4][0], -3.7, HIGH])
    finial(c, YC, PEAK, 0.8)
  }

  // ---- Entrance bay: porch of three arches, loggia of five
  const B = facing(k, 's', -YB)
  const arch = (s: number, r: number, spring: number) => Array.from({ length: 2 * n + 1 }, (_, i): Pt => { const a = Math.PI - (i * Math.PI) / (2 * n); return [s + r * Math.cos(a), spring + r * Math.sin(a)] })
  const doors: [number, number, number][] = [[-2.59, 0.66, 1.57], [0, 0.98, 1.55], [2.59, 0.66, 1.57]]
  /** The outline of the granite arches: the highest of three rings at each place. */
  const crest = (() => {
    const at = (s: number) => Math.max(...doors.map(([c, r, z]) => { const R = r + 0.67; return Math.abs(s - c) < R ? z + Math.sqrt(R * R - (s - c) ** 2) : 1.6 }))
    const m = detail ? 36 : 18
    return Array.from({ length: m + 1 }, (_, i): Pt => { const s = -BAY + (2 * BAY * i) / m; return [s, at(s)] })
  })()
  const foot: Pt[] = [[-BAY, 0], ...doors.flatMap(([c, r, z]): Pt[] => [[c - r, 0], ...arch(c, r, z), [c + r, 0]]), [BAY, 0]]
  plate(P.stone, B, [...foot, ...[...crest].reverse()], 0.14, -0.5)
  plate(P.brick, B, [...crest, [BAY, 3.6], [-BAY, 3.6]], 0)
  const porch = B.out(-2.3), hall = B.out(-1.9)
  porch.rect('deep', -BAY, BAY, 0, 3.2); hall.rect('deep', -BAY, BAY, 4.7, 8.4)
  for (const [z0, z1, d] of [[0, 3.2, 2.3], [4.7, 8.4, 1.9]]) for (const e of [-1, 1]) B.cross('brick', BAY * e, z0, z1, -d, 0, e < 0)
  B.level('stone', -BAY, BAY, 0, -2.3, 0.45); B.level('deep', -BAY, BAY, 3.2, -2.3, 0, false); B.level('stone', -BAY, BAY, 4.86, -1.9, 0); B.level('deep', -BAY, BAY, 8.36, -1.9, 0, false)
  for (const s of [-2.59, 2.59]) win(porch, s, 0.52, 0.5, 2.35, false)
  porch.rect('oak', -0.85, 0.85, 0, 2.05, 0.04); porch.rect('window', -0.85, 0.85, 2.12, 2.6, 0.04)
  if (detail) for (const e of [-1, 1]) { porch.rect('window', e * 0.42 - 0.27, e * 0.42 + 0.27, 1.0, 1.85, 0.06); porch.rect('deep', e * 0.42 - 0.27, e * 0.42 + 0.27, 0.2, 0.75, 0.05) }
  for (const i of [-2, -1, 0, 1, 2]) win(hall, i * PIER, 0.46, 4.9, 7.0, false)
  // Imposts and pier feet of the porch.
  for (const [a, b] of [[-BAY, -3.25], [-1.93, -0.98], [0.98, 1.93], [3.25, BAY]]) {
    const o = 0.09, l = a === -BAY ? a : a - o, r = b === BAY ? b : b + o
    B.block('stone', l, r, 1.06, 1.27, -0.3, 0.26, true)
    if (detail) B.block('stone', l, r, 0, 0.3, -0.3, 0.24)
  }
  if (detail) {
    // Joints between the voussoirs, and the chequered brick above them.
    for (const [c, r, z] of doors) for (let i = 1; i < 10; i++) { const a = (i * Math.PI) / 10, u = Math.cos(a), v = Math.sin(a), t = 0.022; plate(P.deep, B, [[c + u * (r + 0.04) - v * t, z + v * (r + 0.04) + u * t], [c + u * (r + 0.6) - v * t, z + v * (r + 0.6) + u * t], [c + u * (r + 0.6) + v * t, z + v * (r + 0.6) - u * t], [c + u * (r + 0.04) + v * t, z + v * (r + 0.04) - u * t]], 0.15) }
    const over = (s: number) => { const i = ((s + BAY) / (2 * BAY)) * (crest.length - 1), a = Math.max(0, Math.min(crest.length - 2, Math.floor(i))); return crest[a][1] + (crest[a + 1][1] - crest[a][1]) * (i - a) }
    for (let row = 0; row < 7; row++) for (let i = 0; i < 24; i++) { const s = -3.75 + i * 0.326 + (row % 2) * 0.163, z = 3.38 - row * 0.17; if (s < 3.8 && z > Math.max(over(s - 0.07), over(s + 0.07)) + 0.03) B.rect('stone', s - 0.07, s + 0.07, z, z + 0.13, 0.03) }
  }
  B.block('stone', -BAY, BAY, 3.55, 3.75, 0, 0.14, true)
  B.rect('brick', -BAY, BAY, 3.75, 4.7)
  B.block('stone', -BAY, BAY, 4.7, 4.88, 0, 0.14, true)
  for (let i = 0; i < 6; i++) {
    const c = (i - 2.5) * PIER, h = 0.16, col = B.out(0.04)
    B.block('stone', c - h, c + h, 3.75, 4.7, 0, 0.1)
    col.block('stone', c - h, c + h, 4.88, 6.94, -0.34, 0); col.behind('stone', c - h, c + h, 4.88, 6.94, -0.34)
    col.block('stone', c - h - 0.08, c + h + 0.08, 6.94, 7.15, -0.4, 0.07, true); col.behind('stone', c - h - 0.08, c + h + 0.08, 6.94, 7.15, -0.4)
    if (detail) plate(P.stone, B, [[c - 0.2, 7.15], [c + 0.2, 7.15], [c + 0.13, 7.34], [c, 7.52], [c - 0.13, 7.34]], 0.07, 0)
    if (i === 5) break
    B.block('stone', c + h, c + PIER - h, 5.22, 5.39, -0.24, 0.04, true); B.behind('stone', c + h, c + PIER - h, 5.22, 5.39, -0.24)
    if (detail) for (const t of [0.26, 0.5, 0.74]) { const s = c + PIER * t; B.block('stone', s - 0.06, s + 0.06, 4.88, 5.22, -0.18, -0.02); B.behind('stone', s - 0.06, s + 0.06, 4.88, 5.22, -0.18) }
    else B.rect('stone', c + h, c + PIER - h, 4.88, 5.05, -0.05)
  }
  {
    const r = 0.56, foot: Pt[] = [[-BAY, 7.15]]
    for (let i = -2; i <= 2; i++) foot.push([i * PIER - r, 7.15], ...arch(i * PIER, r, 7.16), [i * PIER + r, 7.15])
    plate(P.brick, B, [...foot, [BAY, 7.15], [BAY, LOW - 0.7], [-BAY, LOW - 0.7]], 0, -0.35)
    for (let i = -2; i <= 2; i++) {
      const c = i * PIER, q = (h: number) => arch(c, h, 7.16).reverse()
      if (detail) band(P.deep, B, q(r + 0.01), q(r + 0.16), 0.03, 0.03, 'line')
      plate(P.stone, B, [[c - 0.11, 7.72], [c + 0.11, 7.72], [c + 0.18, 8.06], [c - 0.18, 8.06]], 0.08, 0)
    }
  }
  B.block('stone', -BAY, BAY, 8.34, 8.52, 0, 0.1, true)
  B.rect('panel', -3.3, 3.3, 8.56, 9.08, 0.03)
  if (detail) { B.block('dark', -3.36, 3.36, 9.06, 9.13, 0, 0.1, true); for (const e of [-1, 1]) B.rect('deep', e * 3.36 - 0.06, e * 3.36 + 0.06, 8.54, 9.06, 0.05) }

  // ---- Steps down to the drive between two brick piers
  {
    const m = detail ? 8 : 4, h = 5.0, d0 = 0.45, drop = 1.9, run = 2.4
    // The top landing passes in front of the towers' inner facets.
    for (let i = 0; i < m; i++) {
      const z = (-drop * i) / m, low = i === m - 1 ? Z0 : (-drop * (i + 1)) / m, d = d0 + (run * i) / (m - 1)
      B.rect('stone', -h, h, low, z, d)
      if (i === m - 1) continue
      const next = d0 + (run * (i + 1)) / (m - 1)
      B.level('stone', -h, h, low, d, next)
      if (next > 2.6) for (const e of [-1, 1]) B.cross('stone', h * e, Z0, low, Math.max(d, 2.6), next, e > 0)
    }
    for (const e of [-1, 1]) {
      B.level('stone', Math.min(BAY * e, h * e), Math.max(BAY * e, h * e), 0, 0, d0)
      const [a, b] = e < 0 ? [-6.15, -h] : [h, 6.15]
      B.block('brick', a, b, Z0, -0.45, 0, 2.6); B.block('stone', a - 0.06, b + 0.06, -0.45, -0.25, 0, 2.66, true)
      if (detail) {
        const t: V3 = [e * 0.98, YB - 0.55, 0.92], f: V3 = [e * 0.98, YB - 2.75, -0.86]
        bar(P.dark, t, f, 0.035)
        for (const q of [0, 0.5, 1]) { const x = e * 0.98, y = t[1] + (f[1] - t[1]) * q, z = t[2] + (f[2] - t[2]) * q; k.ring(rect(x - 0.03, x + 0.03, y - 0.03, y + 0.03)).forEach((w) => w.rect('dark', 0, w.L, z - 1.1, z)) }
      }
    }
  }

  // ---- The twin turrets of the dormer
  for (const e of [-1, 1]) {
    const x = e * 1.24, y = -8.57, oct = (a: number): XY[] => { const h = a * 0.4142; return [[a, -h], [a, h], [h, a], [-h, a], [-a, h], [-a, -h], [-h, -a], [h, -a]].map(([p, q]): XY => [x + p, y + q]) }
    const at = (r: XY[], z: number) => r.map(([p, q]): V3 => [p, q, z])
    const body = oct(0.75)
    P.roof.loft([at(oct(0.8), 10.5), at(oct(0.76), 11.32)])
    k.course(body, [[0, 11.3], [0.07, 11.32], [0.07, 11.42], [0, 11.44]], 'gutter')
    k.ring(body).forEach((w, i) => { w.rect('sage', 0, w.L, 11.4, 12.4); if (i >= 5 || i === 4 || i === 0) { w.rect('window', w.L / 2 - 0.17, w.L / 2 + 0.17, 11.55, 12.25, 0.03) } })
    const o = at(oct(0.98), 12.42)
    k.course(body, [[0, 12.3], [0.23, 12.42]], 'sage')
    o.forEach((p, i) => roof(p, o[(i + 1) % 8], [x, y, 14.37]))
    finial(x, y, 14.37, 0.55)
  }
  { const w = facing(k, 's', 9.0); w.rect('roof', -0.55, 0.55, 10.5, 11.35); w.rect('gutter', -0.5, 0.5, 11.3, 12.4, 0.02); w.rect('roof', -0.4, 0.4, 11.42, 12.28, 0.05); w.rect('sage', -0.55, 0.55, 12.36, 12.52, 0.12); w.level('roof', -0.6, 0.6, 12.52, -2.6, 0.12); w.level('sage', -0.6, 0.6, 12.36, 0, 0.12, false) }

  // ---- Chimneys
  for (const [x, y, z0, top, a, b] of [[8.65, -7.0, 10, 17.75, 0.48, 0.38], [34.0, 0.15, 11.5, 14.95, 0.32, 0.36], [18.9, 0.1, 13.5, 16.65, 0.42, 0.4], [20.9, 4.45, 9.8, 14.3, 0.4, 0.32], [8.35, 12.55, 10, 15.2, 0.42, 0.36]])
    for (const e of [-1, 1]) stack(e * x, y, z0, top, a, b)
  stack(0.1, 17.0, 10.5, 15.6, 0.75, 0.4)
  function stack(x: number, y: number, z0: number, top: number, a: number, b: number) {
    const r = rect(x - a, x + a, y - b, y + b)
    k.ring(r).forEach((w) => w.rect('brick', 0, w.L, z0, top - (detail ? 0.75 : 0.3)))
    k.course(r, detail ? [[0, top - 0.75], [0.08, top - 0.68], [0.08, top - 0.55], [0.02, top - 0.52], [0.02, top - 0.22], [0.09, top - 0.18], [0.09, top]] : [[0, top - 0.3], [0.08, top - 0.25], [0.08, top]])
    k.lid(k.inset(r, detail ? -0.09 : -0.08), top, 'stone')
  }

  // ---- JULIUS I. FOUST / BUILDING on the west tower
  if (detail) {
    const w = facing(k, 's', A - YC)
    const write = (text: string, mid: number, z: number, h: number, width: number) => {
      const pen = new Pen(), adv = 0.92; let at = 0
      for (const c of text) { if (c === ' ') { at += 0.55; continue } const q = new Pen(), l = glyph(q, c); pen.add(q, at); at += l + adv - 0.55 }
      const all = at - (adv - 0.55), f = width / all
      strokes(P.letters, pen.paths, { width: 0.17, depth: 0, flat: true, place: (u, v) => w.p(mid - width / 2 + u * f, z + v * h, 0.05) })
    }
    write('JULIUS I. FOUST', -C, 4.0, 0.2, 2.2); write('BUILDING', -C, 3.67, 0.2, 1.25)
  }

  for (const p of new Set(Object.values(P))) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= Z0
  return { k, spare }
}

/** The sign's plain Roman capitals in a unit height; returns the width. */
function glyph(q: Pen, c: string): number {
  const W = 0.6
  switch (c) {
    case 'J': q.moveTo([0.35, 1]).lineTo([0.35, 0.25]).quadTo([0.33, 0], [0, 0.02], 3); return 0.35
    case 'U': q.moveTo([0, 1]).lineTo([0, 0.3]).quadTo([0, 0], [W / 2, 0], 3).quadTo([W, 0], [W, 0.3], 3).lineTo([W, 1]); return W
    case 'L': q.moveTo([0, 1]).lineTo([0, 0]).lineTo([0.45, 0]); return 0.45
    case 'I': q.moveTo([0, 0]).lineTo([0, 1]); return 0
    case 'S': q.moveTo([0.46, 0.82]).quadTo([0.4, 1], [0.24, 1], 2).quadTo([0.02, 1], [0.02, 0.76], 2).quadTo([0.02, 0.58], [0.25, 0.51], 2).quadTo([0.5, 0.44], [0.5, 0.24], 2).quadTo([0.5, 0], [0.25, 0], 2).quadTo([0.06, 0], [0, 0.2], 2); return 0.5
    case 'F': q.moveTo([0.45, 1]).lineTo([0, 1]).lineTo([0, 0]); q.moveTo([0, 0.52]).lineTo([0.36, 0.52]); return 0.45
    case 'O': q.circle([0.38, 0.5], 0.38, 0.5, 12); return 0.76
    case 'T': q.moveTo([0, 1]).lineTo([0.56, 1]); q.moveTo([0.28, 1]).lineTo([0.28, 0]); return 0.56
    case 'B': q.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.24, 1]).quadTo([0.44, 1], [0.44, 0.77], 2).quadTo([0.44, 0.54], [0.24, 0.54], 2).lineTo([0, 0.54]); q.moveTo([0.24, 0.54]).quadTo([0.5, 0.54], [0.5, 0.27], 2).quadTo([0.5, 0], [0.24, 0], 2).lineTo([0, 0]); return 0.5
    case 'D': q.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.25, 1]).quadTo([0.64, 1], [0.64, 0.5], 3).quadTo([0.64, 0], [0.25, 0], 3).lineTo([0, 0]); return 0.64
    case 'N': q.moveTo([0, 0]).lineTo([0, 1]).lineTo([W, 0]).lineTo([W, 1]); return W
    case 'G': q.moveTo([0.66, 0.82]).quadTo([0.56, 1], [0.38, 1], 2).quadTo([0, 1], [0, 0.5], 3).quadTo([0, 0], [0.38, 0], 3).quadTo([0.68, 0], [0.68, 0.2], 2).lineTo([0.68, 0.44]).lineTo([0.44, 0.44]); return 0.68
    case '.': q.moveTo([0, 0.02]).lineTo([0, 0.14]); return 0.05
    default: throw new Error(`no letter ${c}`)
  }
}

if (import.meta.main) {
  const id = 'gso-foust-building'
  for (const d of [false, true]) {
    const { k, spare } = build(d)
    if (!d) for (const m of spare) delete k.parts[m]
    await k.write(id, `${id}${d ? '.detail' : ''}.glb`, 0, 0)
  }
}
