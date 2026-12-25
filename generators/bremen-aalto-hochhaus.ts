/**
 * Aalto-Hochhaus, Berliner Freiheit 9, Neue Vahr, Bremen: a block of 189 small
 * flats on 21 storeys over a ground floor, by Alvar Aalto for the housing
 * company Neue Heimat. Designed in 1958, begun in September 1959, the shell
 * finished at the end of 1961 and the last works in 1962; listed in 1995
 * (German Wikipedia, "Aalto-Hochhaus"). Frames and balconies follow the newest
 * photo (2021).
 *
 * Identity: the fan. Nine flats a floor widen from the closed east side to a
 * slightly wavy white west front, each with one opening that holds a window
 * and a loggia; the front runs on past the body at both ends in thin blank
 * tips. The east side is grey cladding with small windows, a stair block with
 * a grid of cover strips and a stack of open access balconies, and a roof
 * storey under a tray-shaped roof.
 *
 * Frame: x right, y forward, z up, metres, turned by the placement's bearing
 * of 332.6 degrees, so that the long east wall runs along y. z 0 is the lowest
 * map terrain under the plan; the ground is level within 0.4 m.
 *
 * Sources
 *  - OSM way/162130229 (height 65, 22 levels). (c) OpenStreetMap contributors,
 *    ODbL.
 *  - LoD2 building model (2026) and DOP20 orthophoto 2023, Landesamt
 *    GeoInformation Bremen, CC BY 4.0.
 *    https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *    https://geodienste.bremen.de/wms_dop20_2023
 *  - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...):
 *    AaltoVahr-01.jpg (Jürgen Howaldt, CC BY-SA 2.0 de, 1 March 2007: west
 *    front and arcade); AaltoVahr-02.jpg (same, from the south, camera solved);
 *    BremenVahr-Hanna-Harder-Haus.jpg (Jürgen Howaldt, CC BY-SA 3.0 de, May
 *    2011, from the east, camera solved); Aalto 4 seiten.png (VReporter, CC
 *    BY-SA 4.0, 12 April 2021: all four sides); Aalto Hochhaus.JPG (bukk, CC
 *    BY-SA 3.0, 17 Feb 2007: which side each loggia lies on; its colours have
 *    a blue cast and were not used).
 *
 * Published: 65 m, 22 storeys, 189 flats. Measured: plan, parapet 62.4, roof
 * 64.9 to 66.5, lift head 67.2 (LoD2); storey height 2.73, sills, heads, skirt
 * 3.76 and every window column of the south, east and landing walls (from the
 * two solved photos, within about 0.1 m); masts 76.4 and 74.2. Counted: 9 bays,
 * 21 rows; the loggia lies on the north side in the five northern bays and on
 * the south side in the four southern ones.
 * Estimated: share of loggia and window in each opening (west photo), depth of
 * the loggias 1.5, of the arcade 2.4, body and glazing of the roof storey on
 * the west and north, white plant box 2.1 m high, posts of the low flat roof
 * in the south-east (its outline and 3.5 m height are measured, OSM lacks it).
 * Simplified: shop fronts behind the arcade; the low model draws 11 rows for
 * the 21 storeys. Left out: the board joints of the cladding, the rails of the
 * cleaning gondola on the parapet, curtains, the satellite dish of 2007-2011
 * (not on the aerial of 2023) and the free-standing arches in the garden.
 * The plan follows LoD2 and the aerial; the OSM outline lies 0.8 m further
 * south. Night: no open night photo; only the windows and loggias glow.
 *
 * Copyright: Alvar Aalto died in 1976, so the building is protected until the
 * end of 2046. This is a simplified rendering of its outside, which stands
 * permanently on a public place (section 59 UrhG). CC0 covers only our
 * modelling.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish, windowVariant } from './palette'
import { face, makeKit, poly, rect, save, triangulate, type Face, type XY } from './bremen-baumwollboerse'

// ===== Plan ===================================================================
const BEARING = 332.6, C: XY = [2.0, -1.9] // the frame's origin, metres east and north of 8.89326, 53.08189
const co = Math.cos((BEARING * Math.PI) / 180), si = Math.sin((BEARING * Math.PI) / 180)
/** Metres east and north to the frame. */
const m = (e: number, n: number): XY => [(e - C[0]) * co - (n - C[1]) * si, (e - C[0]) * si + (n - C[1]) * co]
/** Joints of the nine west bays, from the north tip to the south tip. */
const J: XY[] = [m(-8.0, 22.2), m(-9.1, 15.5), m(-9.55, 9.1), m(-9.2, 3.0), m(-7.9, -2.2), m(-5.6, -6.7), m(-4.2, -11.9), m(-2.2, -17.8), m(1.6, -22.6), m(6.5, -26.3)]
/** The narrow side, on from the south tip and back to the north tip. */
const Q: XY[] = [m(6.6, -22.1), m(10.1, -21.8), m(9.7, -11.9), m(14.2, -9.7), m(-0.5, 18.6), m(-4.1, 16.8)]
const RING: XY[] = [...J, ...Q]

const STOREYS = 21, PITCH = 2.728 // storeys of flats over the ground floor
const SKIRT = 3.76, SILL = 5.2, OPENING = 1.44, TOP = 62.4, FLOOR = 61.6

/** The ring moved in by its own distance on every edge. */
function inset(ring: XY[], d: number[]): XY[] {
  const E = ring.map((a: XY, i: number) => { const F = face(a, ring[(i + 1) % ring.length]); return { p: [a[0] - F.o[0] * d[i], a[1] - F.o[1] * d[i]] as XY, t: F.t } })
  return E.map((e: { p: XY; t: XY }, i: number): XY => {
    const f = E[(i + E.length - 1) % E.length], det = f.t[0] * e.t[1] - f.t[1] * e.t[0]
    if (Math.abs(det) < 1e-6) return e.p
    const u = ((e.p[0] - f.p[0]) * e.t[1] - (e.p[1] - f.p[1]) * e.t[0]) / det
    return [f.p[0] + f.t[0] * u, f.p[1] + f.t[1] * u]
  })
}

type Row = [number, number]
type Col = { a: number; b: number; rows: Row[]; panes?: number }

function build(detail: boolean) {
  // The low model draws the 21 storeys as 11 broader rows of the same rhythm:
  // single storeys break up into dots at map size.
  const N = detail ? STOREYS : 11, V = detail ? 1 : 1.84, OPEN = OPENING * V
  const P = detail ? PITCH : (PITCH * (STOREYS - 1) + OPENING - OPEN) / (N - 1)
  const sill = (k: number) => SILL + P * k
  const white = new Part(), siding = new Part(), win = new Part(), deep = new Part(), frame = new Part(), roof = new Part()
  const { flat, fbox, limb } = makeKit(detail, white, win, roof)
  const q = (part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d: number) => poly(part, [F.P(s0, h0, d), F.P(s1, h0, d), F.P(s1, h1, d), F.P(s0, h1, d)], F.N)
  const plane = (part: Part, pts: XY[], z: number, up: number) => { for (const t of triangulate(pts)) poly(part, t.map(([x, y]: XY): V3 => [x, y, z]), [0, 0, up]) }
  const wallOf = (part: Part, a: XY, b: XY, z0: number, z1: number) => { const F = face(a, b); q(part, F, 0, F.L, z0, z1, 0) }
  function prism(part: Part, pts: XY[], z0: number, z1: number, caps = 'tb') {
    pts.forEach((p: XY, i: number) => wallOf(part, p, pts[(i + 1) % pts.length], z0, z1))
    if (caps.includes('t')) plane(part, pts, z1, 1)
    if (caps.includes('b')) plane(part, pts, z0, -1)
  }

  // ===== the fan: nine bays of loggia and living-room window ======================
  const DW = 0.24, DL = 1.5 // depth of the window and of the loggia
  const TIP = 0.66, PIER = 0.28
  // share of the opening that is loggia, bay by bay from the north (from the west photo)
  const LOG = [0.52, 0.4, 0.42, 0.47, 0.47, 0.5, 0.5, 0.46, 0.64]
  for (let i = 0; i < 9; i++) {
    const F = face(J[i], J[i + 1]), a = i === 0 ? TIP : PIER, b = F.L - (i === 8 ? TIP : PIER)
    const north = i < 5 // the loggia lies on the north side of its bay up to the kink, then on the south
    const sp = north ? a + (b - a) * LOG[i] : b - (b - a) * LOG[i]
    // at the two tips the end wall of the loggia runs parallel to the blank wall behind it
    const ea = i === 0 ? DL / Math.tan(Math.PI / 4) : 0, eb = i === 8 ? DL / Math.tan((54.3 * Math.PI) / 180) : 0
    const [l0, l1] = north ? [a, sp] : [sp, b], [w0, w1] = north ? [sp, b] : [a, sp]
    const zb = sill(0), zt = sill(N - 1) + OPEN
    q(white, F, 0, a, SKIRT, TOP, 0); q(white, F, b, F.L, SKIRT, TOP, 0)
    const back: XY[] = [[l0 + ea, zb], [l1 - eb, zb], [l1 - eb, zt], [l0 + ea, zt]]
    flat(deep, F, back, -DL); flat(win, F, rect(w0, w1, zb, zt), -DW)
    // cheeks: loggia end, partition, window jamb
    const cheek = (part: Part, s: number, e: number, d0: number, d1: number, to: number) => poly(part, [F.P(s, zb, d0), F.P(s + e, zb, d1), F.P(s + e, zt, d1), F.P(s, zt, d0)], [F.t[0] * to, F.t[1] * to, 0])
    if (north) { cheek(siding, a, ea, 0, -DL, 1); cheek(frame, sp, 0, -DW, -DL, -1); cheek(white, b, 0, 0, -DW, -1) }
    else { cheek(siding, b, -eb, 0, -DL, -1); cheek(frame, sp, 0, -DW, -DL, 1); cheek(white, a, 0, 0, -DW, 1) }
    for (let k = 0; k <= N; k++) {
      const z0 = k === 0 ? SKIRT : sill(k - 1) + OPEN, z1 = k === N ? TOP : sill(k)
      q(white, F, a, b, z0, z1, 0)
      const slab = (z: number, up: number) => {
        poly(up > 0 ? white : siding, [F.P(l0, z, 0), F.P(l1, z, 0), F.P(l1 - eb, z, -DL), F.P(l0 + ea, z, -DL)], [0, 0, up])
        poly(white, [F.P(w0, z, 0), F.P(w1, z, 0), F.P(w1, z, -DW), F.P(w0, z, -DW)], [0, 0, up])
      }
      if (k > 0) slab(z0, -1)
      if (k < N) slab(z1, 1)
    }
    if (!detail) continue
    // dark window frames; the uprights run on behind the bands
    for (const s of [w0 + 0.05, (w0 + w1) / 2, w1 - 0.05]) fbox(frame, F, s - 0.05, s + 0.05, zb, zt, -DW, -DW + 0.09, 'ktb')
    for (const s of [l0 + ea + 0.05, l0 + ea + (l1 - eb - l0 - ea) * 0.42, l1 - eb - 0.05]) fbox(frame, F, s - 0.05, s + 0.05, zb, zt, -DL, -DL + 0.09, 'ktb')
    for (let k = 0; k < N; k++) {
      const z = sill(k)
      fbox(frame, F, w0 + 0.1, w1 - 0.1, z, z + 0.09, -DW, -DW + 0.08, 'klrb'); fbox(frame, F, w0 + 0.1, w1 - 0.1, z + OPEN - 0.09, z + OPEN, -DW, -DW + 0.08, 'klrt')
      fbox(frame, F, l0 + 0.04, l1 - 0.04, z + 0.13, z + 0.19, -0.2, -0.12, 'lr') // low rail on the loggia parapet
    }
    // the pipe that runs down through the loggias
    const pr = north ? l0 + ea * 0.35 + 0.42 : l1 - eb * 0.35 - 0.42
    limb(white, F.P(pr, zb - 0.1, -0.42), F.P(pr, zt + 0.1, -0.42), 0.045, 0.045, 5)
  }

  // ===== cladded walls with punched windows ========================================
  /** A wall cut into upright strips, one per window column. */
  function strips(part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, cols: Col[], dep = 0.16) {
    let s = s0
    if (!detail) q(part, F, s0, s1, z0, z1, 0)
    for (const c of cols) {
      if (detail && c.a - s > 1e-6) q(part, F, s, c.a, z0, z1, 0)
      s = c.b
      let z = z0
      for (const [h0, h1] of c.rows) {
        if (!detail) { q(win, F, c.a, c.b, h0, h1, 0.06); continue }
        q(part, F, c.a, c.b, z, h0, 0); z = h1
        q(win, F, c.a, c.b, h0, h1, -dep)
        poly(part, [F.P(c.a, h0, 0), F.P(c.a, h1, 0), F.P(c.a, h1, -dep), F.P(c.a, h0, -dep)], [F.t[0], F.t[1], 0])
        poly(part, [F.P(c.b, h0, 0), F.P(c.b, h1, 0), F.P(c.b, h1, -dep), F.P(c.b, h0, -dep)], [-F.t[0], -F.t[1], 0])
        poly(part, [F.P(c.a, h0, 0), F.P(c.b, h0, 0), F.P(c.b, h0, -dep), F.P(c.a, h0, -dep)], [0, 0, 1])
        poly(part, [F.P(c.a, h1, 0), F.P(c.b, h1, 0), F.P(c.b, h1, -dep), F.P(c.a, h1, -dep)], [0, 0, -1])
        const f = 0.08, d0 = -dep, d1 = -dep + 0.1
        fbox(frame, F, c.a, c.a + f, h0, h1, d0, d1, 'kltb'); fbox(frame, F, c.b - f, c.b, h0, h1, d0, d1, 'krtb')
        fbox(frame, F, c.a + f, c.b - f, h0, h0 + f, d0, d1, 'klrb'); fbox(frame, F, c.a + f, c.b - f, h1 - f, h1, d0, d1, 'klrt')
        const n = c.panes ?? 1
        for (let i = 1; i < n; i++) { const x = c.a + ((c.b - c.a) * i) / n; fbox(frame, F, x - 0.035, x + 0.035, h0 + f, h1 - f, d0, d1, 'ktb') }
      }
      if (detail) q(part, F, c.a, c.b, z, z1, 0)
    }
    if (detail && s1 - s > 1e-6) q(part, F, s, s1, z0, z1, 0)
  }
  const each = (lo: number, hi: number, k0 = 0): Row[] => Array.from({ length: N - k0 }, (_: unknown, k: number): Row => [sill(k + k0) + lo * V, sill(k + k0) + hi * V])
  // the two blank walls behind the tips and the blank north end
  const finS = face(J[9], Q[0]), south = face(Q[0], Q[1]), left = face(Q[1], Q[2]), step = face(Q[2], Q[3]), main = face(Q[3], Q[4]), end = face(Q[4], Q[5]), finN = face(Q[5], J[0])
  for (const F of [finS, end, finN]) q(siding, F, 0, F.L, SKIRT, TOP, 0)
  // the L-shaped bedroom windows: a large pane with a small vent beside its head
  strips(siding, south, 0, south.L, SKIRT, TOP, [{ a: 0.6, b: 1.83, rows: each(0.03, 1.23) }, { a: 1.83, b: 2.3, rows: each(0.6, 1.23) }])
  strips(siding, left, 0, left.L, SKIRT, TOP, [{ a: 4.77, b: 5.56, rows: each(0.02, 1.24) }, { a: 6.67, b: 7.48, rows: each(0.46, 1.24) }, { a: 8.53, b: 9.33, rows: each(0.44, 1.2) }])
  // the glazed landing between the two wings of the plan, white bands and two wide panes
  {
    const F = step, a = 0.6, b = F.L - 0.6, d = 0.3
    q(white, F, 0, a, SKIRT, TOP, 0); q(white, F, b, F.L, SKIRT, TOP, 0)
    q(win, F, a, b, sill(0), sill(N - 1) + OPEN, -d)
    for (const [s, k] of [[a, 1], [b, -1]] as XY[]) poly(white, [F.P(s, sill(0), 0), F.P(s, TOP - 1, 0), F.P(s, TOP - 1, -d), F.P(s, sill(0), -d)], [F.t[0] * k, F.t[1] * k, 0])
    for (let k = 0; k <= N; k++) fbox(white, F, a, b, k === 0 ? SKIRT : sill(k - 1) + OPEN, k === N ? TOP : sill(k), -d, 0, 'klr' + (k === 0 ? 'b' : '') + (k === N ? 't' : ''))
    if (detail) for (const s of [a + 0.05, (a + b) / 2, b - 0.05]) fbox(frame, F, s - 0.05, s + 0.05, sill(0), sill(N - 1) + OPEN, -d, -d + 0.1, 'ktb')
  }
  // ----- the long east wall: kitchens' strip windows, stairs, access balconies, flats
  const G0 = 17.45, G1 = 21.85
  const half: Row[] = Array.from({ length: N }, (_: unknown, k: number): Row => [sill(k) + 0.99 * V, sill(k) + 1.8 * V])
  strips(siding, main, 0, G0, SKIRT, TOP, [
    { a: 0.55, b: 2.65, rows: each(0.03, 0.93, 1), panes: 4 }, { a: 3.25, b: 5.3, rows: each(0.03, 0.93, 1), panes: 4 }, { a: 5.96, b: 8.06, rows: each(0.03, 0.93, 1), panes: 4 },
    { a: 9.42, b: 10.16, rows: each(0.02, 0.88) }, { a: 12.95, b: 13.7, rows: half },
  ])
  strips(siding, main, G1, main.L, SKIRT, TOP, [
    { a: 24.36, b: 25.12, rows: each(0.44, 1.17) }, { a: 26.46, b: 27.18, rows: each(0.02, 1.18) },
    { a: 28.5, b: 29.6, rows: each(0.02, 1.2) }, { a: 29.6, b: 30.2, rows: each(0.56, 1.2) },
  ])
  {
    const F = main, d = 1.7, lo = 0.26 * V, hi = 1.46 * V, st = G0 + 0.85, z9 = sill(N - 1) + hi
    q(frame, F, G0, G1, sill(0), z9, -d) // red-brown doors in the shade
    for (const [s, k] of [[G0, 1], [G1, -1]] as XY[]) poly(white, [F.P(s, sill(0), 0), F.P(s, z9, 0), F.P(s, z9, -d), F.P(s, sill(0), -d)], [F.t[0] * k, F.t[1] * k, 0])
    for (let k = 0; k <= N; k++) {
      const z0 = k === 0 ? SKIRT : sill(k - 1) + hi, z1 = k === N ? TOP : sill(k) + lo
      if (k === N) { q(siding, F, G0, G1, z0, z1, 0); poly(frame, [F.P(G0, z0, 0), F.P(G1, z0, 0), F.P(G1, z0, -d), F.P(G0, z0, -d)], [0, 0, -1]); continue }
      // parapet: a short piece in the wall plane, the rest a quarter metre out
      fbox(white, F, G0, st, z0, z1, -d, 0, 'klrb'); fbox(white, F, st, G1, z0, z1, -d, 0.25, 'kb')
      const under = k === 0 ? white : frame // the galleries lie in deep shade
      if (k > 0) poly(under, [F.P(G0, z0, 0), F.P(st, z0, 0), F.P(st, z0, -d), F.P(G0, z0, -d)], [0, 0, -1])
      poly(under, [F.P(st, z0, k === 0 ? 0 : -d), F.P(G1, z0, k === 0 ? 0 : -d), F.P(G1, z0, 0.25), F.P(st, z0, 0.25)], [0, 0, -1])
    }
    if (detail) for (const s of [G0 + 0.12, G0 + 0.36, G0 + 0.6]) fbox(white, F, s - 0.03, s + 0.03, sill(0), z9, -0.12, -0.06, 'tb')
  }
  // the facing panels of the stair block, drawn as a wide grid of cover strips
  if (detail) {
    for (let k = 0; k <= N; k++) for (const h of [-0.12, 0.98, 1.88]) {
      const z = sill(k) + h
      if (z < SKIRT + 0.1 || z > TOP - 0.1) continue
      if (h !== 0.98) { fbox(roof, main, 0.05, G0 - 0.05, z, z + 0.06, 0, 0.06, 'klr'); continue }
      if (k === N) continue
      fbox(roof, main, 0.05, 12.85, z, z + 0.06, 0, 0.06, 'klr'); fbox(roof, main, 13.8, G0 - 0.05, z, z + 0.06, 0, 0.06, 'klr')
    }
    for (const s of [0.05, 2.95, 5.63, 8.75, 11.5, 14.6, 16.0]) fbox(roof, main, s, s + 0.06, SKIRT + 0.05, TOP - 0.05, 0, 0.08, 'ktb')
  }

  // ===== ground floor ==============================================================
  const G = 0 // the ground is level within 0.3 m
  const DG = 2.4
  const inner = inset(RING, [...Array.from({ length: 9 }, () => DG), 0.6, 0.5, 0.15, 1.6, 0.15, 0.15, 0.5])
  // underside of the flats: a ring of quads from the outline to the shop fronts
  RING.forEach((a: XY, i: number) => {
    const j = (i + 1) % RING.length, b = RING[j]
    poly(white, [[a[0], a[1], SKIRT], [b[0], b[1], SKIRT], [inner[j][0], inner[j][1], SKIRT], [inner[i][0], inner[i][1], SKIRT]], [0, 0, -1])
  })
  const FILL = ['frame', 'win', 'win', 'win', 'win', 'frame', 'win', 'solid', 'win']
  for (let i = 0; i < 9; i++) {
    const F = face(inner[i], inner[i + 1])
    if (FILL[i] === 'solid') { q(siding, F, 0, F.L, G, SKIRT, 0); continue }
    q(white, F, 0, F.L, G, 0.9, 0); q(FILL[i] === 'win' ? win : frame, F, 0, F.L, 0.9, SKIRT, 0)
    if (detail && FILL[i] === 'win') for (let j = 1; j < 4; j++) fbox(frame, F, (F.L * j) / 4 - 0.06, (F.L * j) / 4 + 0.06, 0.9, SKIRT, 0, 0.08, 'ktb')
    if (detail && FILL[i] === 'win') fbox(frame, F, 0.2, F.L - 0.2, 3.0, 3.1, 0, 0.1, 'klr')
  }
  // cross walls under the joints of the bays
  for (let i = 1; i < 9; i++) {
    const A = face(J[i - 1], J[i]), B = face(J[i], J[i + 1]), l = Math.hypot(A.o[0] + B.o[0], A.o[1] + B.o[1])
    const o: XY = [(A.o[0] + B.o[0]) / l, (A.o[1] + B.o[1]) / l], t: XY = [-o[1], o[0]], w = 0.22
    const at = (s: number, d: number): XY => [J[i][0] + t[0] * s + o[0] * d, J[i][1] + t[1] * s + o[1] * d]
    // front corners lie on the two wall planes above
    const F = face(at(-w, -0.06), at(w, -0.06))
    fbox(white, F, 0, 2 * w, G, SKIRT, -DG, 0, 'ktb')
  }
  // solid wedges under the two tips
  const along = (a: XY, b: XY, d: number): XY => { const F = face(a, b); return [a[0] + F.t[0] * d, a[1] + F.t[1] * d] }
  prism(white, [along(J[9], J[8], 0.75), J[9], along(J[9], Q[0], 0.95)], G, SKIRT, '')
  prism(white, [along(J[0], Q[5], 0.95), J[0], along(J[0], J[1], 0.75)], G, SKIRT, '')
  // shop front under the south wall, plain rendered base in the east
  const gf = (k: number) => face(inner[k], inner[(k + 1) % inner.length])
  q(siding, gf(9), 0, gf(9).L, G, SKIRT, 0)
  { const F = gf(10); q(win, F, 0, F.L, 0.5, SKIRT, 0); q(siding, F, 0, F.L, G, 0.5, 0); for (const s of detail ? [0.1, F.L * 0.36, F.L * 0.66, F.L - 0.1] : []) fbox(frame, F, s - 0.07, s + 0.07, G, SKIRT, 0, 0.1, 'ktb') }
  q(siding, gf(11), 0, gf(11).L, G, SKIRT, 0)
  { const F = gf(12); q(siding, F, 0, F.L, G, SKIRT, 0); fbox(frame, F, F.L * 0.3, F.L * 0.75, G, 2.5, 0, 0.08, 'kb') }
  {
    const F = gf(13), o = 0.15 // along the main wall, s as above
    q(siding, F, 0, F.L, G, SKIRT, 0)
    const s = (v: number) => v + (main.P(0, 0)[0] - F.P(0, 0)[0]) * F.t[0] + (main.P(0, 0)[1] - F.P(0, 0)[1]) * F.t[1]
    // barred gate of the main entrance under the balconies
    fbox(frame, F, s(G0), s(G1), G, SKIRT, 0, 0.09, 'ktb')
    if (detail) for (let i = 0; i <= 14; i++) { const x = s(G0) + 0.08 + ((G1 - G0 - 0.16) * i) / 14; fbox(roof, F, x - 0.03, x + 0.03, G, SKIRT, 0.09, o, 'ktb') }
    for (const [a, b, z0, z1, p] of [[10.0, 10.9, 1.2, 2.7, 0], [26.4, 27.4, 2.3, 3.5, 0], [28.9, 30.0, 2.3, 3.5, 0], [26.3, 27.6, 0, 1.9, 1]] as number[][]) {
      if (p) fbox(roof, F, s(a), s(b), z0, z1, 0, 0.07, 'kb')
      else { q(win, F, s(a), s(b), z0, z1, 0.06); if (detail) { fbox(frame, F, s(a) - 0.09, s(a), z0 - 0.09, z1 + 0.09, 0, 0.13, 'k'); fbox(frame, F, s(b), s(b) + 0.09, z0 - 0.09, z1 + 0.09, 0, 0.13, 'k'); fbox(frame, F, s(a), s(b), z0 - 0.09, z0, 0, 0.13, 'klr'); fbox(frame, F, s(a), s(b), z1, z1 + 0.09, 0, 0.13, 'klr') } }
    }
  }
  q(siding, gf(14), 0, gf(14).L, G, SKIRT, 0); q(siding, gf(15), 0, gf(15).L, G, SKIRT, 0)
  // the ramp with its white parapet in the two northern bays
  for (let i = 0; i < 2; i++) {
    const F = face(J[i], J[i + 1]), z = (s: number) => 2.55 - 0.9 * i - (s / F.L) * 0.9
    const a = i === 0 ? 0.85 : 0.24, b = F.L - 0.24, o = [-0.75, -0.95], h = 0.5
    // the ramp's side wall under it, down to the ground
    for (const [d, k] of [[o[0] - 0.03, 1], [o[1] + 0.03, -1]]) poly(frame, [F.P(a, G, d), F.P(b, G, d), F.P(b, z(b), d), F.P(a, z(a), d)], [F.N[0] * k, F.N[1] * k, 0])
    for (const [x, k] of [[a, -1], [b, 1]] as XY[]) poly(frame, [F.P(x, G, o[0] - 0.03), F.P(x, G, o[1] + 0.03), F.P(x, z(x), o[1] + 0.03), F.P(x, z(x), o[0] - 0.03)], [F.t[0] * k, F.t[1] * k, 0])
    poly(white, [F.P(a, z(a), o[0]), F.P(b, z(b), o[0]), F.P(b, z(b) + h, o[0]), F.P(a, z(a) + h, o[0])], F.N)
    poly(white, [F.P(a, z(a), o[1]), F.P(b, z(b), o[1]), F.P(b, z(b) + h, o[1]), F.P(a, z(a) + h, o[1])], [-F.N[0], -F.N[1], 0])
    poly(white, [F.P(a, z(a) + h, o[0]), F.P(b, z(b) + h, o[0]), F.P(b, z(b) + h, o[1]), F.P(a, z(a) + h, o[1])], [0, 0, 1])
    poly(white, [F.P(a, z(a), o[0]), F.P(b, z(b), o[0]), F.P(b, z(b), o[1]), F.P(a, z(a), o[1])], [0, 0, -1])
    for (const [x, k] of [[a, -1], [b, 1]] as XY[]) poly(white, [F.P(x, z(x), o[0]), F.P(x, z(x), o[1]), F.P(x, z(x) + h, o[1]), F.P(x, z(x) + h, o[0])], [F.t[0] * k, F.t[1] * k, 0])
  }
  // the low flat roof beside the south-east foot
  {
    const r: XY[] = [m(9.95, -12.4), m(12.6, -19.0), m(19.0, -14.7), m(15.9, -9.2)]
    const c: XY = [(r[0][0] + r[2][0]) / 2, (r[0][1] + r[2][1]) / 2]
    prism(roof, r, 3.1, 3.48)
    for (const p of r) { const x = p[0] + (c[0] - p[0]) * 0.14, y = p[1] + (c[1] - p[1]) * 0.14, h = 0.13; prism(siding, [[x - h, y - h], [x + h, y - h], [x + h, y + h], [x - h, y + h]], G, 3.1, '') }
  }

  // ===== roof ======================================================================
  const ins = inset(RING, RING.map(() => 0.45))
  RING.forEach((a: XY, i: number) => {
    const j = (i + 1) % RING.length, b = RING[j], F = face(ins[j], ins[i])
    poly(roof, [[a[0], a[1], TOP], [b[0], b[1], TOP], [ins[j][0], ins[j][1], TOP], [ins[i][0], ins[i][1], TOP]], [0, 0, 1])
    q(white, F, 0, F.L, FLOOR, TOP, 0)
  })
  plane(siding, ins, FLOOR, 1)
  // the roof storey, flush with the east wall, under a roof that flares out like a tray
  const at = (s: number, d: number): XY => { const p = main.P(s, 0, d); return [p[0], p[1]] }
  const b0 = 9.7, b1 = 21.2, bd = -6.5, WS = 64.3, WN = 63.2, WZ = [WS, WN, WN, WS]
  const body: XY[] = [at(b0, 0), at(b1, 0), at(b1, bd), at(b0, bd)]
  poly(siding, [main.P(b0, TOP), main.P(b1, TOP), main.P(b1, WN), main.P(b0, WS)], main.N)
  for (let i = 1; i < 4; i++) {
    const F = face(body[i], body[(i + 1) % 4])
    const za = WZ[i], ze = WZ[(i + 1) % 4], hd = (x: number) => za + ((ze - za) * x) / F.L - 0.12
    poly(siding, [F.P(0, FLOOR), F.P(F.L, FLOOR), F.P(F.L, ze), F.P(0, za)], F.N)
    const pane = (x0: number, x1: number) => poly(win, [F.P(x0, FLOOR + 0.5, 0.06), F.P(x1, FLOOR + 0.5, 0.06), F.P(x1, hd(x1), 0.06), F.P(x0, hd(x0), 0.06)], F.N)
    const n = Math.round(F.L / 2.2)
    for (let j = 0; j < n; j++) if (detail) pane((F.L * j) / n + 0.12, (F.L * (j + 1)) / n - 0.12)
    if (!detail) pane(0.3, F.L - 0.3)
  }
  const eave: XY[] = [at(5.9, 0.1), at(23.9, 0.1), at(23.9, -6.4), at(22.1, -8.05), at(5.9, -8.05)]
  const rim: XY[] = [at(7.2, -2.1), at(21.85, -2.1), at(21.85, -5.7), at(21.6, -6.1), at(7.2, -6.1)]
  const Z1 = 64.75, Z2 = 64.95, Z3 = 66.5, Z4 = 65.5
  const bod5: XY[] = [body[0], body[1], body[2], body[2], body[3]]
  for (let i = 0; i < 5; i++) {
    const j = (i + 1) % 5, F = face(eave[i], eave[j]), p = (v: XY, z: number): V3 => [v[0], v[1], z], out = (up: number): V3 => [F.o[0], F.o[1], up]
    q(roof, F, 0, F.L, Z1, Z2, 0)
    poly(roof, [p(eave[i], Z2), p(eave[j], Z2), p(rim[j], Z3), p(rim[i], Z3)], out(2))
    poly(white, [p(rim[j], Z4), p(rim[i], Z4), p(rim[i], Z3), p(rim[j], Z3)], [-F.o[0], -F.o[1], 0])
    if (i === 2) { poly(siding, [p(eave[2], Z1), p(eave[3], Z1), p(body[2], WN)], out(-2)); continue }
    poly(siding, [p(eave[i], Z1), p(eave[j], Z1), p(bod5[j], j === 0 || j === 4 ? WS : WN), p(bod5[i], i === 0 || i === 4 ? WS : WN)].filter((v: V3, n: number, l: V3[]) => n === 0 || Math.hypot(v[0] - l[n - 1][0], v[1] - l[n - 1][1]) > 0.02), i === 0 ? out(-0.4) : out(-2))
  }
  plane(siding, rim, Z4, 1)
  // lift head in the tray, the white plant box and the masts
  prism(white, [at(7.5, -5.8), at(7.5, -3.4), at(8.8, -3.4), at(8.8, -4.4), at(12.3, -4.4), at(12.3, -5.8)], Z4, 67.2, 't')
  prism(white, [m(-1.0, 6.3), m(-3.3, 7.4), m(-4.7, 4.6), m(-2.4, 3.5)], FLOOR, 63.7, 't')
  const mast = (e: number, n: number, z: number, r: number, z0 = Z4) => { const [x, y] = m(e, n); limb(roof, [x, y, z0 - 0.1], [x, y, z], r, r * 0.8, detail ? 6 : 4) }
  mast(6.7, -4.1, 76.4, detail ? 0.16 : 0.24)
  if (detail) { mast(5.1, -1.0, 74.2, 0.09); mast(1.4, 5.5, 74.2, 0.09); for (const z of [71.4, 73.6]) { const [x, y] = m(6.7, -4.1); limb(roof, [x - 0.9, y, z], [x + 0.9, y, z], 0.05, 0.05, 4) } }

  const S = (part: Part, material: MaterialSpec) => ({ part, material })
  return [
    S(white, finish('white-panel', 0xeeede8)), S(siding, finish('grey-cladding', 0xbabebd)), S(win, { name: 'window', color: 0x5f7585, roughness: 0.35 }),
    S(deep, windowVariant(2, 0x3f464b)), S(frame, finish('brown-frame', 0x574a45)), S(roof, finish('roof-metal', 0x8f989e)),
  ]
}
if (import.meta.main) await save('bremen-aalto-hochhaus', build)
