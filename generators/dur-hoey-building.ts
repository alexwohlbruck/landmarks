/**
 * James E. Shepard Administration Building (the Clyde R. Hoey Administration
 * Building until 2019), North Carolina Central University, Durham, North
 * Carolina (1929) — original procedural geometry, CC0-1.0, no textures.
 * bun generators/dur-hoey-building.ts writes both levels.
 *
 * Frame: x, y, z up, metres, turned to bearing 0.2; the front looks to -x, at
 * the circle. Heights in the code are above the ground at the front, G above
 * the lowest ground (map terrain, z13), which is behind it. `elevation` is 0.
 *
 * What makes it read as itself: a long three-storey block of dark red brick
 * over a limestone ground storey, limestone quoins and lintels, five parts in
 * its length (3 bays, 3, the entrance, 3, 3), a gabled centre with a tall
 * round-headed window, medallion and swags, and a slate roof hipped round a
 * long flat white deck.
 *
 * Name: the trustees took Hoey's name off on 27 February 2019 and gave it
 * James E. Shepard's (https://x.com/NCCU/status/1100876502160293888; also
 *    https://www.wunc.org/race-demographics/2019-04-25/nccu-removes-name-of-segregationist-from-building).
 * OSM still says "Hoey Administration"; the id keeps the older name.
 *
 * Evidence
 *  - OpenStreetMap (ODbL): way/50265720, plan and position. Its western step
 *    is drawn 2 m too far north; the aerials and the photo show it central.
 *  - NC OneMap orthophotos, 2010 to the latest ("NC OneMap terms: free and
 *    unrestricted use"), https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer:
 *    roof, deck, gables on both long sides, vents, stoops. The 2010 and 2017
 *    ones lean far enough to show the whole west front.
 *  - Photos by RDUpedia, CC BY-SA 3.0, Wikimedia Commons:
 *     https://commons.wikimedia.org/wiki/File:NCCU_James_E._Shepard_statue.JPG (the front, near)
 *     https://commons.wikimedia.org/wiki/File:North_Carolina_Central_University_campus_entranc.JPG (the whole front)
 *     https://commons.wikimedia.org/wiki/File:NCCU_Bowl.JPG (far off: the south end's corner bay, quoins and hip)
 *  - National Register nomination DH0372, item 4 (Claudia Roberts Brown, 1984),
 *    https://files.nc.gov/ncdcr/nr/DH0372.pdf: three storeys on a basement that
 *    is a full storey at the back, Flemish bond brick, the stone ground storey,
 *    segmental windows, keystones, the doorway's Tuscan columns, pediment,
 *    parapet and urns, a three-part window in each storey of the blind arch.
 *  - Atwood and Nash, architects: the nomination and https://ncarchitects.lib.ncsu.edu/people/P000236
 *
 * Heights: read off the photo at the scale of the plan (11.3 m across the
 * centre, 27.6 m between the end parts), camera 35 m out: string course 4.35,
 * eaves 12.7, gable and deck 15.9, to about 0.3 m, most of it from the ground
 * line, which shrubs hide. Checks: the deck's end falls 19.2 m from the middle
 * in both the photo and the aerials, and the storeys come out at 3.7 m.
 * Estimated: the back, in no open photo, takes the front's bays under the gable
 * the aerials show, without a doorway; its basement is plain stone. The ends
 * take three bays, of which only the south one's outer bay by the front is in a
 * photo; the stoop there is in the aerials, its door is not. Vents' heights.
 *
 * Nothing here is bare metal: window frames are painted or anodised brown and
 * the gutter is green copper. No name sign shows in any open photo.
 * Left out: the Shepard statue in front (a separate work), planters, shrubs,
 * signs, brick bond. Night: windows, the door glass and the two stoop lanterns
 * glow; no night photo was found.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE, windowVariant } from './palette'
import { type XY } from './chi-aon-center'
import { georgian } from './dur-baldwin-auditorium'
import type { Wall } from './dur-allen-building'
import type { Pt } from './lettering'

/** The campus's variegated red brick, its limestone and its slate. */
export const NCCU = { brick: finish('nccu-brick', 0xa3604f), stone: finish('nccu-limestone', 0xd8ccb6), slate: finish('nccu-slate', 0x7c8894), frame: finish('bronze-frame', 0x5c5249), deck: finish('white-roof', 0xe6e6e2), copper: finish('green-copper', 0x9dbcb0), joint: finish('stone-joint', 0xb5a88f) }

const G = 1.9
const E = 8.1, R = 7.7, C = 8.7, YE = 24.1, YJ = 13.8, YC = 5.65 // half widths of the ends, the links and the centre; half lengths
const EAVE = 12.7, TOP = 15.9, DX = 2.85, DY = 19.2, OUT = 0.5

async function build(D: boolean) {
  const k = georgian(D, G), { brick, marble: stone, win, quad, poly, box, bar, up, at, sides, off, mould, cornice } = k
  const slate = k.slate, deck = k.flat, frame = k.warm, copper = new Part(), joint = new Part(), panel = new Part(), lamp = new Part()
  const plan: XY[] = [[-E, -YE], [E, -YE], [E, -YJ], [R, -YJ], [R, -YC], [C, -YC], [C, YC], [R, YC], [R, YJ], [E, YJ], [E, YE], [-E, YE], [-E, YJ], [-R, YJ], [-R, YC], [-C, YC], [-C, -YC], [-R, -YC], [-R, -YJ], [-E, -YJ]]
  const face = sides(plan), front = [11, 13, 15, 17, 19], back = [1, 3, 5, 7, 9]
  const S0 = 3.97, S1 = 4.33, FR = 11.87

  // ---- walls: stone to the string course, brick over it
  for (const w of face) { quad(stone, w, 0, w.L, -G, S0); quad(brick, w, 0, w.L, S1, FR) }
  mould(stone, plan, D ? [[0, S0], [0.07, S0], [0.07, S1], [0, S1]] : [[0, S0], [0.05, S0], [0.05, S1], [0, S1]])
  mould(stone, plan, [[0.04, FR], [0.04, 12.3]], [5, 15]); if (D) mould(stone, plan, [[0, FR], [0.04, FR]], [5, 15])
  cornice(plan, 12.1, 12.6, OUT, [5, 15])

  // ---- openings
  const seg = (s: number, hw: number, z0: number, zs: number, za: number): Pt[] => { const h = za - zs, r = (hw * hw + h * h) / (2 * h), n = D ? 6 : 2, t = Math.asin(hw / r); return [[s - hw, z0], [s + hw, z0], ...Array.from({ length: n + 1 }, (_, i): Pt => { const a = t - (2 * t * i) / n; return [s + r * Math.sin(a), za - r + r * Math.cos(a)] })] }
  /** A sash: brown frame, glass, meeting rail and a few glazing bars. */
  const glaze = (w: Wall, s: number, hw: number, z0: number, z1: number, o = 0) => {
    if (!D) { quad(win, w, s - hw, s + hw, z0, z1, o + 0.05); return }
    quad(frame, w, s - hw, s + hw, z0, z1, o + 0.03); quad(win, w, s - hw + 0.13, s + hw - 0.13, z0 + 0.1, z1 - 0.1, o + 0.05)
    quad(frame, w, s - hw + 0.13, s + hw - 0.13, (z0 + z1) / 2 + 0.05, (z0 + z1) / 2 + 0.15, o + 0.07)
    for (const d of [-1, 1]) quad(frame, w, s + (d * hw) / 3 - 0.02, s + (d * hw) / 3 + 0.02, z0 + 0.1, z1 - 0.1, o + 0.06)
  }
  /** An upper window under its splayed limestone lintel with a keystone. */
  const upper = (w: Wall, s: number, hw: number, z0: number, z1: number) => {
    glaze(w, s, hw, z0, z1); const a = hw + (D ? 0.02 : 0)
    poly(stone, w, [[s - a, z1], [s + a, z1], [s + a + 0.17, z1 + 0.31], [s - a - 0.17, z1 + 0.31]], D ? 0.06 : 0.04)
    if (!D) return
    poly(stone, w, [[s - 0.1, z1], [s + 0.1, z1], [s + 0.14, z1 + 0.4], [s - 0.14, z1 + 0.4]], 0.09)
    box(stone, w, s - hw - 0.08, s + hw + 0.08, z0 - 0.13, z0, 0.1, { bottom: true })
  }
  const low = (w: Wall, s: number, hw = 0.74) => {
    if (!D) { poly(win, w, seg(s, hw, 1.35, 3.08, 3.31), 0.05); return }
    poly(frame, w, seg(s, hw, 1.35, 3.08, 3.31), 0.03); quad(win, w, s - hw + 0.13, s + hw - 0.13, 1.46, 3.02, 0.05); quad(frame, w, s - hw + 0.13, s + hw - 0.13, 2.2, 2.3, 0.07)
    for (const d of [-1, 1]) quad(frame, w, s + (d * hw) / 3 - 0.02, s + (d * hw) / 3 + 0.02, 1.46, 3.02, 0.06)
    // the joints of its fan of voussoirs
    for (const [a, b] of [[-0.62, -1.18], [-0.38, -0.62], [-0.14, -0.2], [0.14, 0.2], [0.38, 0.62], [0.62, 1.18]]) bar(w, [s + a * hw * 1.35, 3.31 - 0.22 * a * a], [s + b, Math.abs(b) > 1 ? 3.62 : 3.95], 0.035, 0.03, joint)
  }
  const bay = (w: Wall, s: number, hw = 0.74) => { low(w, s, hw); upper(w, s, hw, 5.2, 7.47); upper(w, s, hw, 8.95, 11.2) }
  /** The sunk joints of the stone storey, broken at the openings. */
  const joints = (w: Wall, holes: [number, number][], door?: [number, number]) => {
    if (!D) return
    for (let z = 0.5; z < 3.5; z += 0.43) {
      const cut = (z > 1.2 ? [...holes, ...(door ? [door] : [])] : door ? [door] : []).sort((p, q) => p[0] - q[0]); let a = 0
      for (const [p, q] of [...cut, [w.L, w.L]]) { quad(joint, w, a, p, z - 0.018, z + 0.018, 0.02); a = q }
    }
  }
  for (const i of [...front, ...back]) if (i !== 5 && i !== 15) { const w = face[i], c = w.L / 2; for (const d of [-2.77, 0, 2.77]) bay(w, c + d); joints(w, [-2.77, 0, 2.77].map((d) => [c + d - 0.76, c + d + 0.76])) }
  for (const i of [0, 10]) { const w = face[i], c = w.L / 2; for (const d of [-5.8, 5.8]) bay(w, c + d); upper(w, c, 0.74, 5.2, 7.47); upper(w, c, 0.74, 8.95, 11.2); if (i === 10) low(w, c); joints(w, (i === 0 ? [-5.8, 5.8] : [-5.8, 0, 5.8]).map((d) => [c + d - 0.76, c + d + 0.76]), i === 0 ? [c - 1.15, c + 1.15] : undefined) }

  // ---- quoins
  const quoin = (w: Wall, s: number, d: 1 | -1, wd: number, step = 0.22) => {
    if (!D) { quad(stone, w, Math.min(s, s + d * wd), Math.max(s, s + d * wd), S1, FR, 0.04); return }
    const n = 18, h = (FR - S1) / n
    quad(joint, w, Math.min(s, s + d * (wd - step)), Math.max(s, s + d * (wd - step)), S1, FR, 0.02)
    for (let j = 0; j < n; j++) { const e = wd - (j % 2 ? step : 0); quad(stone, w, Math.min(s, s + d * e), Math.max(s, s + d * e), S1 + h * j + 0.02, S1 + h * (j + 1) - 0.02, 0.05) }
  }
  for (const i of [0, 1, 9, 10, 11, 19]) { quoin(face[i], 0, 1, 0.95); quoin(face[i], face[i].L, -1, 0.95) }
  for (const i of [5, 15]) { quoin(face[i], 0, 1, 0.93, 0); quoin(face[i], face[i].L, -1, 0.93, 0) }
  for (const i of [2, 4, 6, 8, 12, 14, 16, 18]) quad(stone, face[i], 0, face[i].L, S1, FR, 0.02)

  // ---- the gabled centre, back and front
  for (const i of [5, 15]) {
    const w = face[i], m = w.L / 2, H = YC + OUT, sl = (TOP - EAVE) / H, isFront = i === 15
    // brick up into the gable
    poly(brick, w, [[0, FR], [w.L, FR], [w.L, 12.45], [m, 12.45 + sl * YC], [0, 12.45]], 0)
    for (const d of [-1, 1]) {
      const P = (y: number, z: number, o: number) => w.P(m + d * y, z, o), f4 = (p: Part, a: V3, b: V3, c: V3, e: V3) => (d > 0 ? p.quad(a, b, c, e) : p.quad(b, a, e, c))
      // the raking cornice: two fascias close up, one from afar, and its soffit
      const T = 0.62, zz = (y: number) => TOP - sl * y
      if (D) {
        f4(stone, P(0, zz(0) - 0.3, OUT), P(H, zz(H) - 0.3, OUT), P(H, zz(H), OUT), P(0, zz(0), OUT))
        f4(stone, P(0, zz(0) - 0.3, 0.22), P(H, zz(H) - 0.3, 0.22), P(H, zz(H) - 0.3, OUT), P(0, zz(0) - 0.3, OUT))
        f4(stone, P(0, zz(0) - T, 0.22), P(H - 0.4, zz(H - 0.4) - T, 0.22), P(H - 0.4, zz(H - 0.4) - 0.3, 0.22), P(0, zz(0) - 0.3, 0.22))
        f4(stone, P(0, zz(0) - T, 0), P(H - 0.4, zz(H - 0.4) - T, 0), P(H - 0.4, zz(H - 0.4) - T, 0.22), P(0, zz(0) - T, 0.22))
      } else {
        f4(stone, P(0, zz(0) - T, OUT), P(H, zz(H) - T, OUT), P(H, zz(H), OUT), P(0, zz(0), OUT)); f4(stone, P(0, zz(0) - T, 0), P(H, zz(H) - T, 0), P(H, zz(H) - T, OUT), P(0, zz(0) - T, OUT))
      }
      // the eaves' cornice returned across each corner pier
      const a = m + d * (YC - 1.35), b = m + d * H; box(stone, w, Math.min(a, b), Math.max(a, b), 12.08, 12.5, OUT - 0.04, { bottom: true, from: -(C - R) })
      if (D) box(stone, w, Math.min(m + d * (YC - 1.05), m + d * (YC + 0.1)), Math.max(m + d * (YC - 1.05), m + d * (YC + 0.1)), FR, 12.08, 0.14, { bottom: true })
      else quad(stone, w, Math.min(m + d * (YC - 0.93), m + d * YC), Math.max(m + d * (YC - 0.93), m + d * YC), FR, 12.08, 0.04)
      // its side windows and roundels
      const s = m + d * 3.02
      if (D) { glaze(w, s, 0.6, 1.37, 3.1) } else quad(win, w, s - 0.6, s + 0.6, 1.37, 3.1, 0.05)
      upper(w, s, 0.6, 5.2, 7.52); upper(w, s, 0.6, 9.05, 11.33)
      const n = D ? 14 : 8; poly(stone, w, Array.from({ length: n }, (_, j): Pt => [s + 0.39 * Math.cos((j * 2 * Math.PI) / n), 12.35 + 0.39 * Math.sin((j * 2 * Math.PI) / n)]), 0.05)
      // the gable's roof, back to the deck
      const x = Math.sign(isFront ? -1 : 1), o = isFront ? -d : d
      up(slate, [x * (C + OUT), 0, TOP], [x * (C + OUT), o * H, EAVE], [x * (R + OUT), o * H, EAVE], [x * DX, 0, TOP])
    }
    // the tall round-headed window: three lights in each storey, the arch over the upper one
    const n = D ? 12 : 6, r0 = 1.26, zs = 11.38, semi = (r: number): Pt[] => Array.from({ length: n + 1 }, (_, j) => [m + r * Math.cos((Math.PI * j) / n), zs + r * Math.sin((Math.PI * j) / n)])
    const ou = semi(1.54), inn = semi(r0), base = D ? frame : win
    for (let j = 0; j < n; j++) stone.quad(w.P(...ou[j], 0.08), w.P(...ou[j + 1], 0.08), w.P(...inn[j + 1], 0.08), w.P(...inn[j], 0.08))
    if (D) for (let j = 0; j < n; j++) stone.quad(w.P(...ou[j + 1], 0.08), w.P(...ou[j], 0.08), w.P(...ou[j], 0), w.P(...ou[j + 1], 0))
    poly(base, w, [[m - r0, 9.05], [m + r0, 9.05], ...semi(r0)], D ? 0.03 : 0.05)
    quad(D ? panel : frame, w, m - r0, m + r0, 7.6, 9.05, 0.05); quad(base, w, m - r0, m + r0, 5.2, 7.6, D ? 0.03 : 0.05)
    if (D) {
      for (const [c, h] of [[-0.93, 0.24], [0, 0.55], [0.93, 0.24]]) { quad(win, w, m + c - h, m + c + h, 5.32, 7.45, 0.05); quad(win, w, m + c - h, m + c + h, 9.17, zs - 0.08, 0.05); quad(frame, w, m + c - h, m + c + h, 6.45, 6.55, 0.07); quad(frame, w, m + c - h, m + c + h, 10.15, 10.25, 0.07) }
      poly(win, w, semi(r0 - 0.12).map(([s, z]): Pt => [s, z + 0.04]), 0.05)
      // the fanlight: bars between an inner arc and the frame
      const F = (q: number, t: number): Pt => [m + q * Math.cos(t), zs + 0.04 + q * Math.sin(t)]
      for (const a of [30, 60, 90, 120, 150]) { const t = (a * Math.PI) / 180; bar(w, F(0.72, t), F(1.14, t), 0.05, 0.07, frame) }
      for (let j = 0; j < 8; j++) bar(w, F(0.72, (j * Math.PI) / 8), F(0.72, ((j + 1) * Math.PI) / 8), 0.08, 0.075, frame)
      // the lower window's own entablature and segmental pediment, all in brown
      box(frame, w, m - 1.2, m + 1.2, 7.5, 7.72, 0.16, { bottom: true }); const pd = seg(m, 0.95, 7.72, 7.74, 8.15)
      poly(frame, w, pd, 0.14); for (let j = 2; j + 1 < pd.length; j++) frame.quad(w.P(...pd[j + 1], 0.14), w.P(...pd[j], 0.14), w.P(...pd[j], 0.05), w.P(...pd[j + 1], 0.05))
      for (const d of [-1, 1]) box(stone, w, m + d * 1.42 - 0.17, m + d * 1.42 + 0.17, zs - 0.12, zs, 0.12, { bottom: true })
      box(stone, w, m - r0 - 0.08, m + r0 + 0.08, 9.0, 9.1, 0.1, { bottom: true })
    }
    // medallion and swags
    const cz = 14.22, el = (rx: number, rz: number, q: number): Pt[] => Array.from({ length: q }, (_, j) => [m + rx * Math.cos((j * 2 * Math.PI) / q), cz + rz * Math.sin((j * 2 * Math.PI) / q)])
    poly(stone, w, el(0.48, 0.62, D ? 18 : 8), D ? 0.12 : 0.05)
    for (const d of [-1, 1]) {
      const c: Pt[] = D ? [[0.42, 14.6], [0.62, 13.95], [0.95, 13.42], [1.35, 13.22], [1.7, 13.35], [1.92, 13.66]] : [[0.4, 14.3], [1.15, 13.25], [1.92, 13.6]]
      for (let j = 0; j + 1 < c.length; j++) bar(w, [m + d * c[j][0], c[j][1]], [m + d * c[j + 1][0], c[j + 1][1]], D ? 0.17 : 0.24, 0.06, stone)
      quad(stone, w, m + d * 1.92 - 0.11, m + d * 1.92 + 0.11, 12.78, 13.68, 0.07)
    }
    joints(w, isFront ? [[m - 3.64, m - 2.4], [m + 2.4, m + 3.64]] : [[m - 3.64, m - 2.4], [m - 0.62, m + 0.62], [m + 2.4, m + 3.64]], isFront ? [m - 1.85, m + 1.85] : undefined)
    if (!isFront) { if (D) glaze(w, m, 0.6, 1.37, 3.1); else quad(win, w, m - 0.6, m + 0.6, 1.37, 3.1, 0.05); continue }
    // ---- the doorway: Tuscan columns, entablature, pediment, parapet and urns, on a low stoop
    box(stone, w, m - 1.95, m + 1.95, -G, 0.3, 1.5); if (D) box(stone, w, m - 1.5, m + 1.5, -G, 0.15, 1.85, { from: 1.5 })
    const st = 0.3
    box(stone, w, m - 1.42, m + 1.42, st, 3.72, 0.12, { top: null }); quad(frame, w, m - 0.8, m + 0.8, st, 3.6, 0.14)
    quad(win, w, m - 0.7, m + 0.7, 2.85, 3.5, 0.16); for (const d of [-1, 1]) quad(win, w, m + d * 0.37 - 0.29, m + d * 0.37 + 0.29, st + 0.35, 2.68, 0.16)
    if (D) for (const d of [-1, 1]) for (const z of [1.2, 1.75, 2.25]) quad(frame, w, m + d * 0.37 - 0.29, m + d * 0.37 + 0.29, z - 0.025, z + 0.025, 0.18)
    for (const d of [-1, 1]) {
      const [cx, cy] = w.xy(m + d * 1.17, 0.42), q = D ? 12 : 6, rr: XY[] = D ? [[0.27, st], [0.27, st + 0.12], [0.22, st + 0.2], [0.2, 1.8], [0.17, 3.45], [0.25, 3.58], [0.25, 3.72]] : [[0.21, st], [0.18, 3.72]]
      for (let j = 0; j < q; j++) for (let e = 0; e + 1 < rr.length; e++) { const a = (j * 2 * Math.PI) / q, b = ((j + 1) * 2 * Math.PI) / q, V = (r: number, t: number, z: number): V3 => at([cx + r * Math.cos(t), cy + r * Math.sin(t)], z); stone.quad(V(rr[e][0], a, rr[e][1]), V(rr[e][0], b, rr[e][1]), V(rr[e + 1][0], b, rr[e + 1][1]), V(rr[e + 1][0], a, rr[e + 1][1])) }
    }
    box(stone, w, m - 1.48, m + 1.48, 3.72, 4.2, 0.68, { bottom: true, top: null }); box(stone, w, m - 1.8, m + 1.8, 4.2, 4.4, 0.95, { bottom: true })
    if (D) for (let j = 0; j < 14; j++) { const s = m - 1.4 + (2.8 * (j + 0.5)) / 14; box(stone, w, s - 0.05, s + 0.05, 4.08, 4.2, 0.78, { from: 0.68, top: null, bottom: true }) }
    stone.tri(w.P(m - 1.8, 4.4, 0.95), w.P(m + 1.8, 4.4, 0.95), w.P(m, 5.1, 0.95))
    stone.quad(w.P(m + 1.8, 4.4, 0.95), w.P(m + 1.8, 4.4, 0), w.P(m, 5.1, 0), w.P(m, 5.1, 0.95)); stone.quad(w.P(m - 1.8, 4.4, 0), w.P(m - 1.8, 4.4, 0.95), w.P(m, 5.1, 0.95), w.P(m, 5.1, 0))
    if (D) {
      joint.tri(w.P(m - 1.35, 4.46, 0.97), w.P(m + 1.35, 4.46, 0.97), w.P(m, 4.97, 0.97)) // the tympanum's shadow
      box(stone, w, m - 1.6, m + 1.6, 4.4, 5.18, 0.3)
      const round = (p: Part, s: number, o: number, pr: XY[], q: number) => { const [cx, cy] = w.xy(s, o); for (let j = 0; j < q; j++) for (let e = 0; e + 1 < pr.length; e++) { const a = (j * 2 * Math.PI) / q, b = ((j + 1) * 2 * Math.PI) / q, V = (r: number, t: number, z: number): V3 => at([cx + r * Math.cos(t), cy + r * Math.sin(t)], z), A = V(pr[e][0], a, pr[e][1]), B = V(pr[e][0], b, pr[e][1]), F = V(pr[e + 1][0], b, pr[e + 1][1]), H2 = V(pr[e + 1][0], a, pr[e + 1][1]); if (pr[e][0] < 0.001) p.tri(A, F, H2); else if (pr[e + 1][0] < 0.001) p.tri(A, B, F); else p.quad(A, B, F, H2) } }
      for (const d of [-1, 1]) {
        round(stone, m + d * 1.42, 0.2, [[0.1, 5.18], [0.06, 5.27], [0.15, 5.45], [0.13, 5.6], [0.05, 5.68], [0.07, 5.76], [0, 5.86]], 8)
        // the lantern: its post runs up through the globe, which the map draws only at night
        round(frame, m + d * 2.05, 1.2, [[0.12, -G], [0.12, 0.2], [0.05, 0.35], [0.045, 2.15], [0.12, 2.2], [0.05, 2.28], [0.04, 2.6], [0, 2.7]], 6)
        round(lamp, m + d * 2.05, 1.2, [[0, 2.18], [0.19, 2.28], [0.23, 2.42], [0.19, 2.57], [0, 2.66]], 8)
      }
    }
  }
  // ---- the south stoop and its door
  { const w = face[0], m = w.L / 2; box(stone, w, m - 1.4, m + 1.4, -G, 0.3, 1.6); if (D) for (let j = 1; j < 3; j++) box(stone, w, m - 1.1, m + 1.1, -G, 0.3 - j * 0.3, 1.6 + j * 0.35, { from: 1.6 + (j - 1) * 0.35 }); quad(stone, w, m - 1.15, m + 1.15, 0.3, 3.5, 0.06); quad(frame, w, m - 0.85, m + 0.85, 0.3, 3.2, 0.09); quad(win, w, m - 0.7, m + 0.7, 2.6, 3.08, 0.12); for (const d of [-1, 1]) quad(win, w, m + d * 0.39 - 0.28, m + d * 0.39 + 0.28, 0.75, 2.4, 0.12) }

  // ---- the roof: slate slopes to a flat white deck, gutters of green copper
  const e = E + OUT, r = R + OUT, yj = YJ - OUT, ye = YE + OUT, yc = YC + OUT
  mould(D ? copper : stone, plan, D ? [[OUT, 12.6], [OUT + 0.04, 12.6], [OUT + 0.04, EAVE + 0.02], [OUT - 0.12, EAVE + 0.02], [OUT - 0.12, EAVE - 0.05]] : [[OUT, 12.6], [OUT, EAVE]], [5, 15])
  for (const x of [-1, 1]) for (const y of [-1, 1]) {
    up(slate, [x * e, y * ye, EAVE], [x * e, y * yj, EAVE], [x * DX, y * DY, TOP])
    up(slate, [x * r, y * yj, EAVE], [x * r, y * yc, EAVE], [x * DX, 0, TOP], [x * DX, y * DY, TOP])
    up(slate, [x * e, y * yj, EAVE], [x * r, y * yj, EAVE], [x * DX, y * DY, TOP])
  }
  for (const y of [-1, 1]) up(slate, [-e, y * ye, EAVE], [e, y * ye, EAVE], [DX, y * DY, TOP], [-DX, y * DY, TOP])
  up(deck, [-DX, -DY, TOP], [DX, -DY, TOP], [DX, DY, TOP], [-DX, DY, TOP])
  const cube = (p: Part, x: number, y: number, h: number, z0: number, z1: number) => k.mass([[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]], z0, z1, p, p)
  for (const y of [-9.9, 13]) cube(brick, 1.35, y, 0.85, TOP - 0.1, TOP + 0.75)
  if (D) { cube(deck, 5, 14.4, 0.42, 13.6, 15.1); cube(deck, 5, -13.2, 0.42, 13.6, 15.1) }

  const mats = [{ part: brick, material: NCCU.brick }, { part: stone, material: NCCU.stone }, { part: win, material: { ...windowVariant(2, 0x8796a1), name: PALETTE.window.name } }, { part: slate, material: NCCU.slate }, { part: deck, material: NCCU.deck }, { part: frame, material: NCCU.frame }, { part: copper, material: NCCU.copper }, { part: joint, material: NCCU.joint }, { part: panel, material: finish('bronze-panel', 0x83715f) }, { part: lamp, material: finish('neon-lantern', 0xf3e6c4) }]
  await save('dur-hoey-building', 'James E. Shepard Administration Building', mats, D)
}

type Mats = Parameters<typeof writeGlb>[1]
/** Writes one level, within its budget (a detail model may have twelve materials). */
export async function save(id: string, name: string, mats: Mats, D: boolean) {
  const used = mats.filter((m) => m.part.triangles > 0), n = used.reduce((s, m) => s + m.part.triangles, 0), glb = writeGlb(name, used, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor' })
  if (n > (D ? 40000 : 5000) || glb.length > (D ? 1.5e6 : 250e3) || used.length > (D ? 12 : 6)) throw new Error(`${id}: over budget: ${n} triangles, ${glb.length} bytes, ${used.length} materials`)
  await Bun.write(new URL(`../models/${id}${D ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  console.log(id, D ? 'detail' : 'low', n, 'triangles', glb.length, 'bytes', used.map((m) => `${m.material.name}:${m.part.triangles}`).join(' '))
}

if (import.meta.main) { await build(false); await build(true) }
