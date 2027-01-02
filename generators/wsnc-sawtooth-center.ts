/**
 * Sawtooth Center, Winston-Salem: the 1911 Shamrock (Hanes) knitting mill,
 * now the Sawtooth School for Visual Art, with the Milton Rhodes Center for
 * the Arts joined to it. Procedural, CC0-1.0.
 * bun generators/wsnc-sawtooth-center.ts writes models/wsnc-sawtooth-center.glb
 * and models/wsnc-sawtooth-center.detail.glb (same frame and materials).
 *
 * Identity: OSM way/221848511 "Sawtooth Center", one outline round the mill,
 * the arts centre's lobby and its north and south-west blocks. They join above
 * ground (the lobby backs onto the mill, two links cross the alley), so they
 * are one model. Wikidata Q21016176 (Shamrock Mills), National Register
 * 78001951, listed 1978: built 1911, extended 1925, one storey over a daylight
 * basement (https://en.wikipedia.org/wiki/Shamrock_Mills). way/601147676 is
 * the entrance canopy, way/601147675 the open steel pergola at the
 * north-west corner.
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 352.3 (the OSM
 * outline's sides). The lidar sits about 1.2 m south of the outline and the
 * aerial; plan positions follow the outline and the aerial.
 * Ground: rises about 5 m from Spruce Street (west) to Marshall Street (east).
 * y = 0 is the lowest ground; the walls run down to it. Elevation 0.
 *
 * Measured: USGS lidar USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (2017); L(h)
 * turns metres above that grid's lowest ground (275.89 m) into model heights.
 * Nine teeth, ridges 14.8 to 15.4, gutters about 12.5 (13.4 on the northern
 * two); lobby roof 14.9 at its ridge, west screen 16.4; north block 11.8,
 * parapet 12.9; south-west block 10.4 and 9.4, parapets 11.3 and 10.4; canopy
 * 10.2 falling to 8.9; blue portal 14.4. The teeth's plan is from the aerial.
 * Mill windows, vents, basement lights and downspouts are measured on p3,
 * scaled to those heights (about 0.1 m); the south front's bays on p2.
 *
 * Photos (evidence):
 *  p1 "Sawtooth School for Visual Art, Winston-Salem, 2025-03-01-1.jpg", Cbaile19, CC0
 *     https://commons.wikimedia.org/wiki/File:Sawtooth_School_for_Visual_Art,_Winston-Salem,_2025-03-01-1.jpg
 *  p2 "Sawtooth School for Visual Art, Winston-Salem, 2025-03-01-2.jpg", Cbaile19, CC0
 *     https://commons.wikimedia.org/wiki/File:Sawtooth_School_for_Visual_Art,_Winston-Salem,_2025-03-01-2.jpg
 *     — from the south-east: Third Street and Marshall Street fronts.
 *  p3 "Sawtooth School for Visual Art, Winston-Salem, 2025-03-01-3.jpg", Cbaile19, CC0
 *     https://commons.wikimedia.org/wiki/File:Sawtooth_School_for_Visual_Art,_Winston-Salem,_2025-03-01-3.jpg
 *     — one tooth square on.
 *  p4 "Sawtooth School for Visual Art, Winston-Salem, 2025-03-01-4.jpg", Cbaile19, CC0
 *     https://commons.wikimedia.org/wiki/File:Sawtooth_School_for_Visual_Art,_Winston-Salem,_2025-03-01-4.jpg
 *     — looking south: the painted teeth, the blade sign, the grey pilastered lobby wall.
 *  p5 "SHAMROCK MILLS, FORSYTH COUNTY, NC.jpg", Jerrye & Roy Klotz, MD, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:SHAMROCK_MILLS,_FORSYTH_COUNTY,_NC.jpg
 *     — from the north-east: the glazed north lights.
 *  p6 "Milton Rhodes Center for the Arts, Winston-Salem, NC (49030994391).jpg", Warren LeMay, CC0
 *     https://commons.wikimedia.org/wiki/File:Milton_Rhodes_Center_for_the_Arts,_Winston-Salem,_NC_(49030994391).jpg
 *     — from the south-west: blue portal, tilted canopy, glass front, green siding, poster.
 * Aerial: NC OneMap orthoimagery (terms: free and unrestricted use),
 * services.nconemap.gov Orthoimagery_Latest: teeth, roofs, plant, pergola.
 *
 * Estimated or doubtful: no photo shows the north block, the round bay, the
 * south-west block's south half or the mill's alley side; they are plain, in
 * the colour the aerial shows at their edges. The lobby's Marshall Street
 * pilasters are seen only at their south end and repeated from there. The two
 * northern teeth's openings are read from p4 and p5 at a slant.
 * Left out: the sign's and the front's lettering, glazing bars beyond the
 * windows' cross, the poster's print, ramps, railings and planting. The
 * northern teeth are painted a pinker red than the mill; one brick is used.
 * The ridges' flashings are white in the photos and drawn grey, so that the
 * white slopes part from each other in a flat light.
 */
import { Part } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, type Face, arc, capRing, extrudeShape, flatShape, onFace, prism, rect } from './sea-tacoma-union-station'
import { box, quadO } from './nash-tennessee-state-capitol'
import { emit, parapet, rectS } from './wsnc-wait-chapel'
import { block } from './wsnc-forsyth-courthouse'

// ================================================================ kit (shared with wsnc-millennium-center)

/** An opening: centre, width, sill, springing and the rise of its head (0 flat, w / 2 a semicircle). */
export type Op = { s: number; w: number; z0: number; zs: number; rise: number }
/** The head of an opening from its left springing to its right. */
export function head(o: Op, n: number, g = 0): XY[] {
  const e = o.w / 2 - g, r0 = Math.max(0, o.rise - (o.rise >= o.w / 2 - 1e-6 ? g : 0))
  if (r0 < 0.01) return [[o.s - e, o.zs - g], [o.s + e, o.zs - g]]
  const R = (e * e + r0 * r0) / (2 * r0), a = (Math.asin(Math.min(1, e / R)) * 180) / Math.PI, d = r0 > e - 1e-6 ? 90 : a
  const lift = o.rise >= o.w / 2 - 1e-6 ? 0 : -g
  return arc(o.s, o.zs + r0 - R + lift, R, 90 + d, 90 - d, n)
}
/** Its whole outline, drawn in by g on every side. */
export const outline = (o: Op, n: number, g = 0): XY[] => [...head(o, n, g).reverse(), [o.s - o.w / 2 + g, o.z0 + g], [o.s + o.w / 2 - g, o.z0 + g]]

/** A wall from s0 to s1 and z0 up to a straight top edge, cut round its openings, with their reveals and glass. */
export function cutWall(p: Part, f: Face, s0: number, s1: number, z0: number, top: (s: number) => number, ops: Op[], rev: number, glass: Part | null, n = 8) {
  const cols = new Map<string, Op[]>()
  for (const o of ops) { const k = `${o.s.toFixed(3)}/${o.w.toFixed(3)}`; cols.set(k, [...(cols.get(k) ?? []), o]) }
  let s = s0
  for (const c of [...cols.values()].sort((a, b) => a[0].s - b[0].s)) {
    const a = c[0].s - c[0].w / 2, b = c[0].s + c[0].w / 2
    if (a > s + 1e-3) flatShape(p, f, [[s, z0], [a, z0], [a, top(a)], [s, top(s)]], 0)
    let low: XY[] = [[a, z0], [b, z0]]
    for (const o of c.sort((u, v) => u.z0 - v.z0)) {
      if (o.z0 > z0 + 1e-3) flatShape(p, f, [...low, [b, o.z0], [a, o.z0]], 0)
      low = head(o, n)
    }
    flatShape(p, f, [...low, [b, top(b)], [a, top(a)]], 0)
    s = b
  }
  if (s1 > s + 1e-3) flatShape(p, f, [[s, z0], [s1, z0], [s1, top(s1)], [s, top(s)]], 0)
  for (const o of ops) {
    const r = [...outline(o, n)].reverse() // clockwise seen from outside, so the sides face into the opening
    r.forEach((u, i) => { const v = r[(i + 1) % r.length]; if (Math.hypot(u[0] - v[0], u[1] - v[1]) > 1e-4) p.quad(onFace(f, u[0], u[1], -rev), onFace(f, v[0], v[1], -rev), onFace(f, v[0], v[1]), onFace(f, u[0], u[1])) })
    if (glass) flatShape(glass, f, outline(o, n), -rev)
  }
}
/** A frame just inside an opening: the ring between its outline and one drawn in by g. */
export function frame(p: Part, f: Face, o: Op, g: number, d: number, n = 8) {
  const a = outline(o, n), b = outline(o, n, g)
  a.forEach((u, i) => { const j = (i + 1) % a.length; flatShape(p, f, [u, a[j], b[j], b[i]], d) })
}

// ================================================================ the Sawtooth Center
const L = (h: number) => h - 2.6
const XW = -1.7, XE = 26.2
const Y = [-53.6, -46.5, -39.4, -32.5, -25.5, -19.5, -13.1, -4.1, 1.9, 8.1] // the teeth's south ends, and the lobby wall
const LEAN = 0.42

function build(D: boolean) {
  const brick = new Part(), white = new Part(), win = new Part(), teal = new Part(), grey = new Part(), blue = new Part()
  const Ef: Face = { o: [XE, 0, 0], n: [1, 0] }, Sf: Face = { o: [0, Y[0], 0], n: [0, -1] }

  /** A white timber window in the brick: frame, mullion, transom and, close up, its small panes. */
  const sash = (f: Face, o: Op, transom: number | null, panes: [number, number]) => {
    if (!D) { flatShape(white, f, outline(o, 4), 0.03); flatShape(win, f, outline(o, 4, 0.16), 0.07); return }
    const d = -0.13
    frame(white, f, o, 0.1, d)
    const crown = (s: number) => { const e = o.w / 2, R = (e * e + o.rise * o.rise) / (2 * o.rise); return o.zs + o.rise - R + Math.sqrt(R * R - (s - o.s) ** 2) - 0.02 }
    const bar = (s: number, w: number, q = d) => flatShape(white, f, [[s - w / 2, o.z0 + 0.02], [s + w / 2, o.z0 + 0.02], [s + w / 2, crown(s + w / 2)], [s - w / 2, crown(s - w / 2)]], q)
    if (transom !== null) { bar(o.s, 0.13, d + 0.01); flatShape(white, f, rectS(o.s, o.w - 0.1, transom - 0.08, transom + 0.08), d + 0.02) }
    for (let k = 1; k < panes[0]; k++) if (transom === null || k !== panes[0] / 2) bar(o.s - o.w / 2 + (o.w * k) / panes[0], 0.04, d - 0.02)
    for (let k = 1; k < panes[1]; k++) { const z = o.z0 + ((o.zs + o.rise - o.z0) * k) / panes[1]; flatShape(white, f, rectS(o.s, o.w - 0.1, z - 0.02, z + 0.02), d - 0.01) }
  }
  const sill = (f: Face, o: Op, p = brick) => D && block(p, f, o.s - o.w / 2 - 0.08, o.s + o.w / 2 + 0.08, o.z0 - 0.16, o.z0, 0, 0.09)
  /** The brick relieving arch over a segmental head. */
  const hood = (f: Face, o: Op) => {
    if (!D) return
    const n = 6, a = head(o, n), b = head({ ...o, w: o.w + 0.35, zs: o.zs + 0.2, rise: o.rise + 0.12 }, n)
    extrudeShape(brick, f, [...a, ...b.reverse()], 0, 0.05)
  }

  // ------------------------------------------------------------ the mill: Marshall Street, tooth by tooth
  const big = (s: number, g = 0): Op => ({ s, w: 2.0, z0: L(9.56 + g), zs: L(11.7 + g), rise: 0.23 })
  const cellar = (s: number, z0 = 7.75): Op => ({ s, w: 2.0, z0: L(z0), zs: L(8.13), rise: 0.17 })
  for (let k = 0; k < 9; k++) {
    const a = Y[k], b = Y[k + 1], T = b - a, up = k > 6
    const zg = L(up ? 13.3 : 12.5), zr = L(k === 8 ? 15.4 : k === 6 ? 15.15 : 15.0), yr = b - LEAN
    const at = [0.268, 0.77].map((t) => a + T * t).filter((_, i) => k > 0 || i === 1)
    const slopeTop = (s: number) => (s <= yr ? zg + ((zr - zg) * (s - a)) / (yr - a) : zr - ((zr - zg) * (s - yr)) / LEAN)
    // wall up to the gutter, then the sloping gable with its little vent window
    const vent: Op = { s: a + T * 0.77, w: 1.27, z0: L(12.92), zs: L(13.77), rise: 0.12 }
    if (!up) {
      const ws = at.map((s) => big(s)), cs = at.map((s) => cellar(s))
      cutWall(brick, Ef, a, b, 0, () => zg, D ? [...ws, ...cs] : [], 0.2, win, 6)
      for (const o of ws) { sash(Ef, o, L(10.95), [6, 5]); sill(Ef, o); hood(Ef, o) }
      for (const o of cs) { if (!D) flatShape(win, Ef, outline(o, 4), 0.05); hood(Ef, o) }
      cutWall(brick, Ef, a, yr, zg, slopeTop, D ? [vent] : [], 0.2, win, 6)
      sash(Ef, vent, null, [4, 2]); sill(Ef, vent); hood(Ef, vent)
    } else {
      // the painted northern teeth: broad square openings, a door in the last with its steps
      const o: Op = { s: a + T * 0.52, w: 3.3, z0: L(k === 8 ? 9.0 : 8.4), zs: L(11.4), rise: 0 }
      const door: Op = { s: a + 0.95, w: 1.1, z0: L(8.1), zs: L(11.0), rise: 0 }, os = k === 8 ? [o, door] : [o]
      cutWall(brick, Ef, a, b, 0, () => zg, D ? os : [], 0.35, win, 1)
      cutWall(brick, Ef, a, yr, zg, slopeTop, [], 0.2, null)
      if (!D) for (const q of os) flatShape(win, Ef, outline(q, 1), 0.05)
      else for (let j = 1; j < 5; j++) flatShape(grey, Ef, rectS(o.s - o.w / 2 + (o.w * j) / 5, 0.09, o.z0, o.zs), -0.28)
      block(brick, Ef, o.s - 1.95, o.s + 1.95, L(11.4), L(11.75), 0, 0.1)
      if (k === 8) for (let j = 0; j < 3; j++) block(brick, Ef, door.s - 0.75, door.s + 0.75, 0, L(8.1 - j * 0.2), j ? 0.5 + (j - 1) * 0.35 : 0, 0.5 + j * 0.35)
    }
    flatShape(white, Ef, [[yr, zg], [b, zg], [yr, zr]], 0) // the north light's cheek
    if (k === 7) quadO(brick, [XW, a, L(12.5)], [XE, a, L(12.5)], [XE, a, zg], [XW, a, zg], [0, -1, 0]) // the step up to the northern teeth's higher gutter
    // alley side: plain brick, seen only from above
    const Wf: Face = { o: [XW, 0, 0], n: [-1, 0] }
    flatShape(brick, Wf, [[-a, 0], [-a, zg], [-yr, zr], [-b, zg], [-b, 0]], 0)
    // roof: a white slab running up to the ridge, and the glazed north light falling back from it
    const o = 0.3, t = 0.22, e = k === 0 ? 0.35 : 0
    const m = (zr - zg) / (yr - a), za = zg - m * e, sec: XY[] = [[a - e, za], [yr + 0.1, zr], [yr + 0.1, zr + t], [a - e, za + t]]
    extrudeShape(white, { o: [XE + o, 0, 0], n: [1, 0] }, sec, -(XE - XW + 2 * o), 0)
    flatShape(white, { o: [XW - o, 0, 0], n: [-1, 0] }, sec.map(([s, z]) => [-s, z] as XY), 0)
    { // the ridge's flashing, in grey so that each tooth ends in a line from the south too
      const y0 = yr - 0.3, z0 = zr + t - m * 0.4 + 0.03, z1 = zr + t + 0.03
      quadO(grey, [XW - o, y0, z0], [XE + o, y0, z0], [XE + o, yr + 0.1, z1], [XW - o, yr + 0.1, z1], [0, -m, 1])
      quadO(grey, [XW - o, y0, z0 - 0.03], [XE + o, y0, z0 - 0.03], [XE + o, y0, z0], [XW - o, y0, z0], [0, -1, 0])
    }
    const N = (q: number, h: number, out: number): [number, number, number] => [q, yr + (LEAN * (zr - h)) / (zr - zg) + out, h]
    quadO(white, N(XW, zg, 0), N(XE, zg, 0), N(XE, zr, 0), N(XW, zr, 0), [0, 1, 0.2])
    const lights = D ? 22 : 7, w = (XE - XW - 0.8) / lights, hz = zg + 0.42, hy = zr - 0.12, gap = D ? 0.09 : 0.2
    for (let j = 0; j < lights; j++) {
      const p = XW + 0.4 + w * j + gap, q = XW + 0.4 + w * (j + 1) - gap
      quadO(win, N(p, hz, 0.05), N(q, hz, 0.05), N(q, hy, 0.05), N(p, hy, 0.05), [0, 1, 0.2])
    }
    // valley gutter's box and downspout between the teeth
    for (const s of k === 0 ? [a + 0.12] : [a]) {
      block(white, Ef, s - 0.24, s + 0.24, zg - 0.38, zg + 0.08, 0, 0.42)
      if (D) { block(white, Ef, s - 0.08, s + 0.08, L(9.15), zg - 0.38, 0.03, 0.2); block(grey, Ef, s - 0.1, s + 0.1, 0, L(9.15), 0.02, 0.22) }
    }
  }
  // Third Street: six tall windows over the basement's lights and its door
  {
    const xs = [5.1, 8.4, 11.75, 15.1, 18.5, 22].map((s) => XE - s), zs = [7.65, 7.5, 6.95, 7.3, 7.2, 7.1]
    const ws = xs.map((s) => ({ ...big(s), w: 1.9 })), cs = xs.map((s, i): Op => ({ s, w: 1.9, z0: L(zs[i]), zs: L(8.15), rise: 0.2 }))
    const slit: Op = { s: XE - 24.7, w: 1.0, z0: L(7.0), zs: L(8.5), rise: 0 }
    cutWall(brick, Sf, XW, XE, 0, () => L(12.5), D ? [...ws, ...cs, slit] : [], 0.2, win, 6)
    for (const o of ws) { sash(Sf, o, L(10.95), [6, 5]); sill(Sf, o); hood(Sf, o) }
    for (const o of [...cs, slit]) {
      if (!D) flatShape(win, Sf, outline(o, 4), 0.05)
      else if (o.rise) { hood(Sf, o); flatShape(grey, Sf, rectS(o.s, 0.14, o.z0, o.zs + 0.15), -0.15); if (o.z0 !== L(6.95)) sill(Sf, o, white) }
    }
    block(white, Sf, XW - 0.3, XE + 0.3, L(12.28), L(12.46), 0, 0.42) // eaves gutter
    if (D) for (const s of [XW + 0.2]) block(white, Sf, s - 0.08, s + 0.08, L(8.6), L(12.3), 0.03, 0.2)
  }
  // the school's blade sign: a white panel with dark saw teeth
  box(white, XE, 5.9, XE + 2.2, 6.15, L(11.95), L(13.45))
  if (D) for (const [y, n] of [[5.9, -1], [6.15, 1]] as const) for (const q of [0.55, 1.3]) {
    const f: Face = { o: [XE, y, 0], n: [0, n] }
    flatShape(win, f, [[n < 0 ? q : -q, L(12.85)], [n < 0 ? q + 0.7 : -q - 0.7, L(13.25)], [n < 0 ? q + 0.1 : -q - 0.1, L(13.1)]], 0.03)
  }

  // ------------------------------------------------------------ the arts centre's lobby block
  /** A flat-roofed block with a parapet: walls, coping back, roof. */
  const flat = (wall: Part, r: XY[], roofZ: number, par: number, t = 0.35, roof: Part = grey) => { prism(wall, null, r, 0, roofZ); parapet(wall, r, roofZ, par, t); capRing(roof, r, roofZ + 0.01) }
  const X0 = -4.5, Y0 = 8.1, Y1 = 38.9
  prism(grey, null, rect(X0, Y0, XE, Y1), 0, L(14.4))
  for (const [q, n] of [[Y0, -1], [Y1, 1]] as const) flatShape(grey, { o: [0, q, 0], n: [0, n] }, [[n < 0 ? X0 : -X0, L(14.4)], [n < 0 ? XE : -XE, L(14.4)], [n < 0 ? 12 : -12, L(14.95)]], 0)
  quadO(grey, [X0, Y0, L(14.4)], [12, Y0, L(14.95)], [12, Y1, L(14.95)], [X0, Y1, L(14.4)], [0, 0, 1])
  quadO(grey, [12, Y0, L(14.95)], [XE, Y0, L(14.4)], [XE, Y1, L(14.4)], [12, Y1, L(14.95)], [0, 0, 1])
  { // Marshall Street: grey pilasters over a concrete base
    for (let k = 0; k < 7; k++) { const s = Y0 + 0.75 + (k * (Y1 - Y0 - 1.5)) / 6; block(grey, Ef, s - 0.55, s + 0.55, L(9.0), L(14.2), 0, 0.28) }
    block(grey, Ef, Y0, Y1, 0, L(9.0), 0, 0.4)
    block(white, Ef, Y0, Y1, L(14.15), L(14.5), 0, 0.34, true)
  }
  // west front: a screen of green siding over a curtain wall
  const Wl: Face = { o: [X0, 0, 0], n: [-1, 0] } // s runs south
  box(teal, X0 - 0.35, Y0 - 0.3, X0 + 0.05, Y1 + 0.35, L(14.5), L(16.35)); box(teal, X0, Y1, 1.0, Y1 + 0.35, L(11), L(16.35)); box(teal, X0, Y0 - 0.3, -1.7, Y0 + 0.05, L(12), L(16.35))
  const g0 = -34.6, g1 = -13
  flatShape(win, Wl, [[g0, L(5.4)], [g1, L(5.4)], [g1, L(14.5)], [g0, L(14.5)]], 0.05)
  flatShape(teal, Wl, [[-Y1, L(12.2)], [g0, L(12.2)], [g0, L(14.5)], [-Y1, L(14.5)]], 0.08)
  for (const [z0, z1] of [[12.95, 14.5], [8.9, 9.9]]) flatShape(teal, Wl, [[g0, L(z0)], [g1, L(z0)], [g1, L(z1)], [g0, L(z1)]], 0.08)
  const bays = D ? 14 : 7
  for (let k = 0; k <= bays; k++) { const s = g0 + 0.06 + ((g1 - g0 - 0.12) * k) / bays; block(white, Wl, s - 0.05, s + 0.05, L(5.4), L(14.5), 0.05, 0.16) }
  for (const z of D ? [7.2, 8.9, 9.9, 11, 12, 12.95, 13.75] : [8.9, 12.95]) block(white, Wl, g0, g1, L(z) - 0.05, L(z) + 0.05, 0.05, 0.15)
  if (D) for (let k = 1; k < 5; k++) block(teal, { o: [X0 - 0.35, 0, 0], n: [-1, 0] }, -Y1 - 0.3, -Y0 + 0.25, L(14.55 + k * 0.36) - 0.04, L(14.55 + k * 0.36) + 0.04, 0, 0.06)

  // ------------------------------------------------------------ canopy and blue portal
  const P = -10.4, YA = 14.2, YB = 23.3
  {
    const S: Face = { o: [0, YA, 0], n: [0, -1] }, plate = (p: Part, sec: XY[], y0: number, y1: number) => { extrudeShape(p, { ...S, o: [0, y0, 0] }, sec, y0 - y1, 0); flatShape(p, { o: [0, y1, 0], n: [0, 1] }, sec.map(([s, z]) => [-s, z] as XY), 0) }
    plate(white, [[-19.5, L(9.95)], [P, L(8.65)], [P, L(8.9)], [-19.5, L(10.25)]], YA, YB)
    plate(white, [[P, L(8.65)], [X0, L(9.25)], [X0, L(9.5)], [P, L(8.9)]], YA, YB)
    for (const y of [YA + 0.15, YB - 0.45]) plate(blue, [[-18.4, L(9.55)], [P, L(8.4)], [P, L(8.75)], [-18.4, L(9.85)]], y, y + 0.3)
    if (D) for (let k = 1; k < 8; k++) { const x = -19.3 + k * 1.1, z = L(9.95) - ((x + 19.5) * 1.3) / 9.1; box(white, x - 0.06, YA + 0.5, x + 0.06, YB - 0.5, z - 0.14, z + 0.05) }
    box(blue, P - 0.2, YA, P + 0.2, YB, L(8.15), L(8.62))
    for (const y of [YA + 0.1, YB - 0.6]) {
      if (D) { box(blue, P - 0.32, y, P + 0.32, y + 0.14, 0, L(14.6)); box(blue, P - 0.32, y + 0.36, P + 0.32, y + 0.5, 0, L(14.6)); box(blue, P - 0.14, y + 0.12, P + 0.14, y + 0.38, 0, L(14.5)) }
      else box(blue, P - 0.32, y, P + 0.32, y + 0.5, 0, L(14.6))
      const c: XY = [P, y + 0.25], top = L(15.15), r = rect(P - 0.34, y - 0.02, P + 0.34, y + 0.52)
      r.forEach((a, i) => { const b = r[(i + 1) % 4]; blue.tri([...a, L(14.6)], [...b, L(14.6)], [...c, top]) })
      if (D) for (const [x, z] of [[-18.2, 10.0], [X0 - 0.1, 9.5]]) { // tie rods
        const n = 0.045, A = [P, c[1], L(14.5)], B = [x, c[1], L(z)]
        for (const [dy, dz, o] of [[n, 0, [0, 1, 0]], [-n, 0, [0, -1, 0]]] as [number, number, [number, number, number]][]) quadO(blue, [A[0], A[1] + dy, A[2] - n], [B[0], B[1] + dy, B[2] - n], [B[0], B[1] + dy, B[2] + n], [A[0], A[1] + dy, A[2] + n + dz], o)
        for (const [dz, u] of [[n, 1], [-n, -1]]) quadO(blue, [A[0], A[1] - n, A[2] + dz], [B[0], B[1] - n, B[2] + dz], [B[0], B[1] + n, B[2] + dz], [A[0], A[1] + n, A[2] + dz], [0, 0, u])
      }
    }
    box(blue, P - 0.18, YA + 0.3, P + 0.18, YB - 0.3, L(13.95), L(14.4))
    // landing and steps to the doors
    box(white, -9.6, YA, X0, YB, 0, L(5.4))
    const n = D ? 6 : 3
    for (let k = 0; k < n; k++) box(white, -9.6 - (2.6 * (n - k)) / n, 15.6, -9.6 - (2.6 * (n - k - 1)) / n + 0.01, 21.6, 0, L(4.45) + (0.95 * (k + 0.5)) / n)
  }

  // ------------------------------------------------------------ round bay, low wing, entry block
  const siding = (r: XY[], z0: number, z1: number) => { // close-up: the siding's wide courses, as thin raised laps
    if (!D) return
    r.forEach((a, i) => {
      const b = r[(i + 1) % r.length], l = Math.hypot(b[0] - a[0], b[1] - a[1]), f: Face = { o: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], n: [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
      if (i < r.length - 1) for (let z = z0 + 0.9; z < z1 - 0.3; z += 0.9) extrudeShape(teal, f, rectS(0, l, z, z + 0.1), 0, 0.05)
    })
  }
  const bay: XY[] = [[-4.4, 4.75], [-4.4, 13.45], ...arc(-6.6, 9.1, 4.35, 90, 270, D ? 16 : 10)]
  flat(teal, bay, L(14.1), L(14.5), 0.25)
  flat(teal, rect(-7.3, -4.5, XW + 0.02, 5.4), L(12.1), L(12.6), 0.25)
  const entry = rect(-13.3, 34.6, -3, 42.7)
  flat(teal, entry, L(12.2), L(12.85), 0.25); siding([[-3.8, 42.7], [-13.3, 42.7], [-13.3, 34.6], [-4.5, 34.6]], L(3.7), L(12.85))
  flatShape(white, { o: [-13.3, 0, 0], n: [-1, 0] }, rectS(-39.6, 3.2, L(3.7), L(7.0)), 0.06) // loading door

  // ------------------------------------------------------------ north block and the pergola round its corner
  flat(grey, rect(-3.7, Y1, 26.4, 53.4), L(11.8), L(12.8))
  capRing(white, rect(-3.3, Y1, 26, 53), L(11.84))
  {
    const z0 = L(9.75), z1 = L(10.0), xs = [-7.4, -2.9, 1.6, 6.1, 10.6], ys = [47.1, 51.8]
    box(white, -7.6, 56.6, 10.8, 56.85, z0, z1); box(white, -7.6, 47, -7.35, 56.6, z0, z1); box(white, -3.7, 53.4, 10.8, 53.6, z0, z1); box(white, -3.95, 47, -3.7, 53.6, z0, z1)
    for (const x of xs) box(white, x - 0.1, 56.62, x + 0.1, 56.82, 0, z0); for (const y of ys) box(white, -7.58, y - 0.1, -7.38, y + 0.1, 0, z0)
    const n = D ? 18 : 6
    for (let k = 0; k <= n; k++) { const x = -3.5 + (14 * k) / n; box(white, x - 0.06, 53.6, x + 0.06, 56.6, z0 + 0.05, z1 - 0.02) }
    for (let k = 0; k <= n / 2; k++) { const y = 47.2 + (6 * k * 2) / n; box(white, -7.35, y - 0.06, -3.95, y + 0.06, z0 + 0.05, z1 - 0.02) }
  }

  // ------------------------------------------------------------ the south-west block and its links to the mill
  const NB = rect(-34.7, -27.4, -4.2, -7.6)
  flat(teal, NB, L(10.4), L(11.3)); siding([[-4.2, -7.6], [-34.7, -7.6], [-34.7, -27.4]], L(2.9), L(11.3))
  // brick where the aerial shows it: the back of the hall and its parapet
  flatShape(brick, { o: [-4.2, 0, 0], n: [1, 0] }, [[-27.4, 0], [-7.6, 0], [-7.6, L(11.3)], [-27.4, L(11.3)]], 0.03)
  const SB = rect(-27.4, -53.5, -4.0, -27.4)
  flat(grey, SB, L(9.4), L(10.1)); parapet(brick, rect(-27.45, -53.55, -3.95, -27.4), L(10.1), L(10.45), 0.42)
  flat(teal, rect(-30.2, -48.1, -27.4, -27.4), L(9.7), L(10.1), 0.25)
  flat(grey, rect(-4.3, -16.4, XW + 0.05, -9.8), L(12.4), L(12.8), 0.2); flat(grey, rect(-4.4, -45.8, XW + 0.05, -36.4), L(11.7), L(12.05), 0.2)
  { // the poster on the Spruce Street wall
    const f: Face = { o: [-34.7, 0, 0], n: [-1, 0] }
    extrudeShape(white, f, rectS(12.6, 3.2, L(4.4), L(8.3)), 0, 0.2)
    if (D) for (let k = 0; k < 4; k++) flatShape(brick, f, rectS(12.6, 2.7, L(4.95 + k * 0.65), L(5.45 + k * 0.65)), 0.24)
  }

  // ------------------------------------------------------------ rooftop plant
  const unit = (x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) => {
    box(white, x0, y0, x1, y1, z0, z1)
    if (D && x1 - x0 > 1.8) for (const u of [0.28, 0.72]) capRing(grey, arc(x0 + (x1 - x0) * u, (y0 + y1) / 2, 0.42, 0, 360, 10).slice(0, -1), z1 + 0.02)
  }
  unit(-1.2, 8.7, 1.4, 15.4, L(14.4), L(17.2)); unit(3.6, 10.6, 10.6, 13.6, L(14.4), L(17.2))
  for (const y of [17.2, 23, 33.2]) unit(-3.6, y, -1.5, y + 2.6, L(14.3), L(16.2))
  unit(12.9, 45, 15.8, 51.6, L(11.8), L(14.4)); unit(4.9, 39.4, 7.4, 41, L(11.8), L(13))
  unit(-21.5, -30.6, -13, -28.8, L(9.4), L(10.9)); unit(-12, -31.3, -8, -28.6, L(9.4), L(10.9)); unit(-9.7, -47.6, -7.6, -43.4, L(9.4), L(12.1)); unit(-15.4, -46.8, -13, -43.8, L(9.4), L(11))

  return [
    { part: brick, material: finish('sawtooth-brick', 0xb5604a) },
    { part: white, material: finish('sawtooth-white', 0xf1f1ec) },
    { part: win, material: PALETTE.window },
    { part: teal, material: finish('sawtooth-siding', 0x9dbab6) },
    { part: grey, material: finish('sawtooth-grey', 0xb9bdbb) },
    { part: blue, material: finish('sawtooth-steel-blue', 0x3f68b8) },
  ]
}

if (import.meta.main)
  await emit('wsnc-sawtooth-center', 'Sawtooth Center', build, { bearing: 352.3, height: L(17.2), replaces: ['way/221848511', 'way/601147675', 'way/601147676'] }, 6500)
