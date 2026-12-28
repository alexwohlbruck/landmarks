/**
 * Durham Performing Arts Center (DPAC), 123 Vivian Street, Durham, North
 * Carolina. Szostak Design, 2008. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-dpac.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 * Points are given in metres east and north of -78.902325, 35.993274 and
 * turned into the model's frame (bearing 19.5, the line of the west front).
 * z = 0 is the lowest ground, by Mangum Street; the entrance plaza is 3.5 up.
 *
 * SIGNS: the red DPAC sign, its star and letters, is traced from photos and
 * drawn on both fronts in both models, at its real size. This goes beyond
 * STYLE.md, "Famous signs", at the owner's request (December 2026). The show
 * posters and the banner of the building's name behind the glass change or
 * are hidden today, and are left out; so are Aloft's signs.
 *
 * HEIGHTS (no lidar covers Durham, and no published height was found).
 *   Measured: one joint camera fit of eight photos against the plan, 1-4 px
 *   residual, +/- 0.5 m: canopy 26.65 at the north corner, 26.0 at the west
 *   end, 23.3 at the bend, 22.7 at the east corner; lobby glass 7.7 to 25.2;
 *   sign band 18.75 to 20; auditorium 29.6, its lower west wall 21; brick
 *   wing 23.8. Window openings, mullion spacing and the sign come from it.
 * PLAN: OSM way/99027985 is the line of the glass and walls (the fit puts the
 *   glass corner 0.4 m from it). Canopy, auditorium and the plant well are
 *   from NC OneMap orthophotos (2016-19, 2020-23, latest).
 * ESTIMATED: the east front south of the first bend (aerials show brick
 *   there), the heights of the south-east stair (14) and of the service yard
 *   in the south-west corner (7.5), and the plant. No open photo shows the
 *   south side; a parking deck stands against it.
 * NIGHT: photos of April 2023 show the whole lobby lit, the signs glowing red
 *   with a white star, and the canopy's underside lit from below.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   DiscoA340, CC BY-SA 4.0: Durham_Performing_Arts_Center_(April_2023).jpg,
 *     _3, _4, _5, _12 and _16 (the last two at night)
 *   James Willamor, CC BY-SA 3.0: DPAC.jpg
 *   Alexisrael, CC BY-SA 3.0: DPAC_Durham.JPG
 *   dreid1987, CC BY 3.0: Durham_Performing_Arts_Center_-_panoramio.jpg
 *   Discover Durham, CC BY 4.0: DPAC011_DPAC_-_Durham_Performing_Arts_Center_DiscoverDurham.jpg
 *   Aviddoghug, CC BY 4.0: DEPAC-Durham_NC.jpg
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { type MaterialSpec, type V3 } from './mesh'
import { finish, windowVariant, PALETTE } from './palette'
import { Kit, type Wall, type XY } from './dur-hill-building'
import { Pen, strokes } from './lettering'

const B = 19.5 * Math.PI / 180
const F = (e: number, n: number): XY => [e * Math.cos(B) - n * Math.sin(B), e * Math.sin(B) + n * Math.cos(B)]
/** The outline's centroid, the anchor. */
const ANCHOR = F(4.7, -0.3)

// Canopy corners, and the inner edge round the plant well and auditorium.
const T = F(-7, 51.1), KN = F(23, 31.5), EC = F(45, 23.8), E1 = F(36.3, 8.5), E2 = F(25.2, -24.8), WC = F(-14.9, 28.7)
const I0 = F(-4.4, 24.9), I1 = F(-3, 34.8), IK = F(17, 28.2), I2 = F(35.2, 22.2), I3 = F(32.9, 16.3), I4 = F(19.6, -22.9)
// Lobby glass.
const G = F(-6.3, 49.2), GK = F(22.5, 30.4), GE = F(43.7, 23), GW = F(-12.5, 31.8), GS = F(35, 8), GB = F(24.2, -23.5)

/** Canopy top: a plane rising to the north corner, level beyond the bend. */
const plane = (() => {
  const [a, b, c] = [[...T, 26.65], [...KN, 23.3], [...WC, 26]] as V3[]
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  return ([x, y]: XY) => a[2] - (n[0] * (x - a[0]) + n[1] * (y - a[1])) / n[2]
})()

const RED = finish('neon-dpac-red', 0xd8343a), STAR = finish('neon-dpac-star', 0xffffff)

function build(detail: boolean) {
  const swatches: Record<string, MaterialSpec> = {
    window: PALETTE.window,
    sheer: windowVariant(2, 0xb0bcc4),
    // The underside of the canopy is lit by the lobby and the plaza.
    white: { ...finish('dpac-white', 0xf0efeb), floodlight: (p, n) => (n[2] < -0.5 && p[2] > 20 ? 0.55 : 0) },
    precast: finish('dpac-precast', 0xcdc8be),
    brick: finish('dpac-brick', 0xb4705c),
    red: RED,
    ...(detail ? { star: STAR, mullion: finish('dpac-mullion', 0xdde2e5), plant: PALETTE.roof } : {}),
  }
  const k = new Kit(swatches, 'precast', detail)
  const star = detail ? 'star' : 'white', plant = detail ? 'plant' : 'precast'

  // ---- Canopy: a thin white slab, its underside and edge.
  const zc = new Map<XY, number>([[T, 26.65], [KN, 23.3], [WC, 26], [EC, 22.7], [E1, 22.7], [E2, 22.7], [I2, 22.7], [I3, 22.7], [I4, 22.7], [I0, plane(I0)], [I1, plane(I1)], [IK, plane(IK)]])
  const at = (p: XY, d = 0): V3 => [...p, zc.get(p)! - d]
  const TH = 0.95
  for (const q of [[WC, I0, I1, T], [T, I1, IK, KN], [KN, IK, I2, EC], [EC, I2, I3, E1], [E1, I3, I4, E2]]) {
    k.parts.white.quad(at(q[0]), at(q[1]), at(q[2]), at(q[3]))
    k.parts.white.quad(at(q[3], TH), at(q[2], TH), at(q[1], TH), at(q[0], TH))
  }
  const edge = [E2, E1, EC, KN, T, WC, I0]
  for (let i = 0; i < edge.length - 1; i++) k.parts.white.quad(at(edge[i], TH), at(edge[i + 1], TH), at(edge[i + 1]), at(edge[i]))
  k.parts.white.quad(at(I4, TH), at(E2, TH), at(E2), at(I4))
  // The plant well between canopy and auditorium.
  const WELL = 20.6
  for (const [a, b] of [[I0, I1], [I1, IK], [IK, I2], [I2, I3]] as [XY, XY][]) k.parts.precast.quad([...a, WELL], [...b, WELL], at(b), at(a))
  k.lid([I1, F(-3.6, 28), I3, I2], WELL, 'precast')
  if (detail) for (const [a, b] of [[0.06, 0.34], [0.38, 0.68], [0.71, 0.95]]) {
    const p = (s: number, t: number): XY => { const l = (i: 0 | 1) => (F(-2.6, 28.6)[i] + (F(32.4, 17.2)[i] - F(-2.6, 28.6)[i]) * s) + (F(-2.6, 34)[i] - F(-2.6, 28.6)[i]) * t; return [l(0), l(1)] }
    k.box([p(a, 0.12), p(b, 0.12), p(b, 0.62), p(a, 0.62)], WELL, WELL + 1.9, plant)
  }

  // ---- Lobby glass. s runs left to right as seen from outside.
  const under = (p: XY) => plane(p) - TH + 0.05
  const slope = (w: Wall, m: string, z0: number, hA: number, hB: number, d = 0) => k.parts[m].quad(w.p(0, z0, d), w.p(w.L, z0, d), w.p(w.L, hB, d), w.p(0, hA, d))
  const N = k.wall(GK, G), E = k.wall(GE, GK), W = k.wall(G, GW), S1 = k.wall(GS, GE)
  const LOW = 21.8, BELT = 18.75, SPLIT = 19.95, BOX = 7.7, SOF = 6.95
  const topN = (s: number) => under(GK) + (under(G) - under(GK)) * s / N.L
  const topW = (s: number) => under(G) + (under(GW) - under(G)) * s / W.L
  // Clerestory over the split line, clear glass.
  slope(N, 'window', SPLIT, under(GK), under(G))
  slope(W, 'window', SPLIT, under(G), under(GW))
  slope(E, 'window', SPLIT, LOW, under(GK)); slope(S1, 'window', SPLIT, LOW, LOW)
  const nb = N.L - 20.3 // the raised box starts here
  // Sheer screen below it, with its clear openings.
  N.rect('sheer', 0, nb, 0, SPLIT); N.rect('sheer', nb, N.L, BOX, SPLIT)
  W.rect('sheer', 0, 10.7, BOX, SPLIT); W.rect('sheer', 10.7, W.L, 0, SPLIT)
  E.rect('sheer', 0, E.L, 5.5, SPLIT); S1.rect('sheer', 0, S1.L, 5.5, SPLIT)
  const open = (w: Wall, s0: number, s1: number, z0: number, z1: number) => {
    w.rect('window', s0, s1, z0, z1, 0.05)
    if (!detail) return
    for (const z of [z0, z1]) w.rect('mullion', s0 - 0.08, s1 + 0.08, z - 0.08, z + 0.08, 0.1)
    for (const s of [s0, s1]) w.rect('mullion', s - 0.08, s + 0.08, z0, z1, 0.1)
    const n = Math.round((z1 - z0) / 1.52)
    for (let i = 1; i < n; i++) w.rect('mullion', s0, s1, z0 + (z1 - z0) * i / n - 0.05, z0 + (z1 - z0) * i / n + 0.05, 0.09)
  }
  open(N, N.L - 29.5, N.L - 8.4, 13.1, 15.9)
  open(N, nb, N.L - 5.1, 8.1, 10.1)
  open(N, N.L - 5.1, N.L, 7.8, BELT)
  open(N, N.L - 32.2, N.L - 30, 5.2, 8.5)
  open(E, E.L - 10.5, E.L - 4.5, 7.3, 15.6)
  open(E, 0, 2.0, 6.3, 16.8)
  open(W, 0, 10.7, 7.8, BELT)
  // Pale band the signs hang on, and the split and transom lines.
  W.rect('white', 0, 10.7, BELT, SPLIT, 0.07); N.rect('white', N.L - 5.1, N.L, BELT, SPLIT, 0.07)
  const line = detail ? 'mullion' : 'white', t = detail ? 0.07 : 0.14
  for (const w of [N, E, W, S1]) { w.rect(line, 0, w.L, SPLIT - t, SPLIT + t, 0.11) }
  if (detail) {
    for (const w of [N, W]) w.rect(line, 0, w.L, 22.3, 22.42, 0.09)
    for (const w of [N, E]) for (const z of [BELT, 16.8]) w.rect(line, 0, w === N ? N.L - 5.1 : w.L, z - 0.04, z + 0.04, 0.08)
    // Mullions: pairs above, 2.54 m apart, and single ones on the screen below.
    const up = (w: Wall, top: (s: number) => number, bottom: (s: number) => number, from: number, dir: number) => {
      for (let i = 0; ; i++) {
        const s = from + dir * (0.43 + 1.27 * i)
        if (s < 0.2 || s > w.L - 0.2) break
        const pair = i % 2 ? [-0.32, 0.27] : [0]
        for (const o of i % 2 ? pair : []) if (s + o > 0.1 && s + o < w.L - 0.1) w.rect('mullion', s + o - 0.045, s + o + 0.045, SPLIT, top(s + o), 0.08)
        w.rect('mullion', s - 0.045, s + 0.045, bottom(s), SPLIT, 0.1)
      }
    }
    up(N, topN, (s) => (s > nb ? BOX : 3), N.L, -1)
    up(W, topW, (s) => (s < 10.7 ? BOX : 3), 0, 1)
    up(E, (s) => LOW + (under(GK) - LOW) * s / E.L, () => 5.5, E.L, -1)
    up(S1, () => LOW, () => 5.5, 0, 1)
  } else {
    for (let i = 1; i < 7; i++) { const s = N.L * i / 7; N.rect('white', s - 0.1, s + 0.1, SPLIT, topN(s), 0.08) }
    for (let i = 1; i < 4; i++) { const s = W.L * i / 4; W.rect('white', s - 0.1, s + 0.1, SPLIT, topW(s), 0.08) }
  }
  // White corner posts.
  for (const [w, s, b] of [[N, N.L, BOX], [W, 0, BOX], [W, W.L, 0]] as [Wall, number, number][]) {
    const s0 = s ? s - 0.16 : 0
    w.rect(line, s0, s0 + 0.16, b, w === W ? topW(s0 + 0.08) : topN(s0 + 0.08), 0.12)
  }

  // ---- Under the raised lobby: a white soffit, columns and the doors.
  const D = 4.2
  N.rect('white', nb, N.L, SOF, BOX, 0.02); W.rect('white', 0, 10.7, SOF, BOX, 0.02)
  const inN = N.out(-D), inW = W.out(-D)
  // The inner corner, where both set-back walls meet.
  const cr = (a: XY, u: XY, b: XY, v: XY): XY => { const d = u[0] * -v[1] + v[0] * u[1], r = ((b[0] - a[0]) * -v[1] + v[0] * (b[1] - a[1])) / d; return [a[0] + u[0] * r, a[1] + u[1] * r] }
  const IC = cr(inN.a, inN.u, inW.a, inW.u)
  const flat = (p: V3): XY => [p[0], p[1]]
  const nA = flat(inN.p(nb, 0)), wB = flat(inW.p(10.7, 0)), oN = flat(N.p(nb, 0)), oW = flat(W.p(10.7, 0))
  k.parts.white.quad([...oN, SOF], [...nA, SOF], [...IC, SOF], [...G, SOF])
  k.parts.white.quad([...G, SOF], [...IC, SOF], [...wB, SOF], [...oW, SOF])
  const back = k.wall(nA, IC), side = k.wall(IC, wB)
  back.rect('window', 0, back.L, 0, SOF); side.rect('window', 0, side.L, 0, SOF)
  k.wall(oN, nA).rect('sheer', 0, D, 0, SOF); k.wall(wB, oW).rect('white', 0, D, 0, SOF)
  const post = (w: Wall, s: number, d: number, z0: number, z1: number) => {
    const c = w.p(s, 0, d), n = detail ? 10 : 6, r = 0.42
    const ring = (z: number) => Array.from({ length: n }, (_, i) => [c[0] + r * Math.cos(2 * Math.PI * i / n), c[1] + r * Math.sin(2 * Math.PI * i / n), z] as V3)
    k.parts.white.loft([ring(z0), ring(z1)])
  }
  post(W, 3, -0.9, 0, SOF); for (const s of [2.5, 8.2, 13.9, 18.6]) post(N, N.L - s, -0.9, 0, SOF)
  if (detail) {
    // Pairs of glass doors in white frames, standing on the plaza.
    const doors = (w: Wall, s: number) => { for (const x of [0, 1, 2]) w.rect('mullion', s + x - 0.05, s + x + 0.05, 3.4, 5.9, 0.05); w.rect('mullion', s - 0.05, s + 2.05, 5.8, 5.95, 0.06) }
    for (let i = 0; i < 4; i++) doors(back, back.L - 3 - i * 2.6)
    doors(side, 1); doors(side, 3.6)
  }
  // The east half stands on columns too, over the slope of Vivian Street.
  const inE = E.out(-3), inS = S1.out(-3), IE = cr(inE.a, inE.u, inS.a, inS.u)
  const eEnd = flat(inE.p(E.L, 0)), sEnd = flat(inS.p(0, 0))
  k.parts.white.quad([...GE, 5.5], [...IE, 5.5], [...eEnd, 5.5], [...GK, 5.5])
  k.parts.white.quad([...GS, 5.5], [...sEnd, 5.5], [...IE, 5.5], [...GE, 5.5])
  k.wall(IE, eEnd).rect('window', 0, Math.hypot(eEnd[0] - IE[0], eEnd[1] - IE[1]), 0, 5.5)
  const se = k.wall(sEnd, IE); se.rect('window', 0, se.L, 0, 5.5)
  k.wall(eEnd, GK).rect('sheer', 0, 3, 0, 5.5); k.wall(GS, sEnd).rect('brick', 0, 3, 0, 5.5)
  for (const s of [1, 8, 15]) post(E, s, -0.8, 0, 5.5)
  post(S1, 7, -0.8, 0, 5.5)

  // ---- The rest of the east front: brick under the same canopy.
  const S2 = k.wall(GB, GS); S2.rect('brick', 0, S2.L, 0, LOW)
  k.wall(F(18.6, -21.6), GB).rect('brick', 0, Math.hypot(F(18.6, -21.6)[0] - GB[0], F(18.6, -21.6)[1] - GB[1]), 0, LOW)

  // ---- West end: a glazed recess, then the brick wing.
  const r1 = F(-10, 30.9), r2 = F(-11.6, 26.2)
  k.wall(GW, r1).rect('sheer', 0, 2.65, 0, under(GW)); const rw = k.wall(r1, r2)
  slope(rw, 'window', 0, under(r1), under(r2))
  if (detail) for (const z of [7.4, 11.4, 15.4, 19.4]) rw.rect('white', 0, rw.L, z, z + 0.9, 0.05)
  const wing = [F(-17.8, 16), F(-9.7, 13.2), F(-5.8, 24.3), F(-14, 27)]
  k.ring(wing).forEach((w) => w.rect('brick', 0, w.L, 0, 23.65)); k.roof(wing, 23.8, 23.3, 0.4, 'white', 0.15, 'white')

  // ---- Auditorium and stage: one plain grey box, a lower wall to the west.
  const box = [F(-22.2, -27.6), F(15.2, -40.2), F(20, -24.1), F(32.6, 16.3), F(-3, 28.1)]
  k.ring(box).forEach((w) => w.rect('precast', 0, w.L, 0, 29.45)); k.roof(box, 29.6, 29.1, 0.4, 'white')
  const low = [F(-24.3, -27.5), F(-22.2, -27.6), F(-3.6, 26.4), F(-6, 26.4)]
  k.box(low, 0, 21, 'precast', 'white')
  if (detail) {
    const ring = k.ring(box)
    for (const i of [1, 2, 3, 4]) for (const z of [24.9]) ring[i].rect('white', 0, ring[i].L, z, z + 0.08, 0.04)
    // The step between auditorium and stage roofs, and the smoke hatches.
    const p = k.wall(F(-15.9, -11.1), F(19, -22.6)); p.block('precast', 0.6, p.L - 0.6, 29.1, 29.7, -0.25, 0.25)
    p.behind('precast', 0.6, p.L - 0.6, 29.1, 29.7, -0.25)
    for (const [x, y] of [[-9.6, -22.3], [-3.9, -24.4], [-1, -25.4], [5.2, -27.2]]) {
      const c = F(x, y); k.box([[c[0] - 0.9, c[1] - 2], [c[0] + 0.9, c[1] - 2], [c[0] + 0.9, c[1] + 2], [c[0] - 0.9, c[1] + 2]], 29.1, 29.8, plant)
    }
  }

  // ---- South-east stair and the service yard (heights estimated).
  const stair = [F(14.8, -40.4), F(24.4, -43.6), F(26, -38), F(21.4, -36.7), F(24.8, -23), F(19.4, -22)]
  k.ring(stair).forEach((w) => w.rect('brick', 0, w.L, 0, 13.85)); k.roof(stair, 14, 13.4, 0.35, 'white', 0.15, 'white')
  const yard = [F(-37.7, -23), F(-24.3, -27.6), F(-17.6, -7.9), F(-24, -5.4), F(-25.7, -9.5), F(-31.9, -6.9)]
  k.ring(yard).forEach((w) => w.rect('precast', 0, w.L, 0, 7.35)); k.roof(yard, 7.5, 6.6, 0.35, 'precast')
  if (detail) for (const [x, y, w, d] of [[-33, -18, 1.6, 4], [-28.5, -18.5, 1.6, 4], [-25, -21, 1.4, 4.5]]) {
    const c = F(x, y); k.box([[c[0] - w, c[1] - d], [c[0] + w, c[1] - d], [c[0] + w, c[1] + d], [c[0] - w, c[1] + d]], 6.6, 8.4, plant)
  }

  // ---- The signs.
  sign(k, W, 2.9, detail, star); sign(k, N, N.L - 10.6, detail, star)
  return k
}

/**
 * The red box with its star and speed lines, and DPAC in the sign's round
 * humanist capitals. Letter units: the box is 1 square, letters 0.95 high.
 */
function sign(k: Kit, w: Wall, s0: number, detail: boolean, star: string) {
  const H = 1.66, Z = 18.55, D = 0.34, wide = 1.02
  const P = (u: number, v: number, d: number): V3 => w.p(s0 + u * H * wide, Z + v * H, d)
  if (detail) w.block('red', s0, s0 + H * wide, Z, Z + H, 0.08, D, true)
  else w.rect('red', s0, s0 + H * wide, Z, Z + H, D)
  const face = k.parts[star], d = D + 0.03
  const pts = Array.from({ length: 10 }, (_, i) => {
    const a = Math.PI / 2 + 0.05 + i * Math.PI / 5, r = i % 2 ? 0.115 : 0.285
    return P(0.655 + r * Math.cos(a), 0.49 + r * Math.sin(a), d)
  })
  for (let i = 0; i < 10; i++) face.tri(P(0.655, 0.49, d), pts[i], pts[(i + 1) % 10])
  for (const [len, v] of [[0.21, 0.55], [0.39, 0.425], [0.25, 0.3]]) face.quad(P(0, v - 0.045, d), P(len, v - 0.015, d), P(len, v + 0.045, d), P(0, v + 0.02, d))
  const n = detail ? 9 : 5, h = 0.069, top = 0.95 - h, pen = new Pen()
  // D, P, A, C: centre-lines, with stroke ends drawn out to the letter's edge.
  pen.moveTo([1.27, h]).lineTo([1.27, top]).lineTo([1.52, top]).cubicTo([2.17, top], [2.17, h], [1.52, h], n + 2).lineTo([1.27, h])
  pen.moveTo([2.36, 0]).lineTo([2.36, top]).lineTo([2.55, top]).cubicTo([2.95, top], [2.95, 0.42], [2.55, 0.42], n).lineTo([2.36, 0.42])
  pen.moveTo([2.9, 0]).lineTo([3.28, 0.9]).lineTo([3.66, 0]).moveTo([3.03, 0.3]).lineTo([3.53, 0.3])
  pen.moveTo([4.58, 0.8]).cubicTo([4.25, 1.02], [3.8, 0.8], [3.8, 0.475], n).cubicTo([3.8, 0.15], [4.25, -0.07], [4.58, 0.15], n)
  if (detail) return strokes(k.parts.red, pen.paths, { width: 2 * h, depth: D - 0.1, place: (u, v, z) => P(u, v, 0.1 + z) })
  // Front faces only, and a little bolder.
  for (const path of pen.paths) for (let i = 0; i < path.length - 1; i++) {
    const [a, b] = [path[i], path[i + 1]], l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (b[0] - a[0]) / l * 0.088, y = (b[1] - a[1]) / l * 0.088
    const e = i && path.length > 4 ? 0.35 : 0
    k.parts.red.quad(P(a[0] - x * e + y, a[1] - y * e - x, D), P(b[0] + y, b[1] - x, D), P(b[0] - y, b[1] + x, D), P(a[0] - x * e - y, a[1] - y * e + x, D))
  }
}

if (import.meta.main) {
  await build(false).write('dur-dpac', 'dur-dpac.glb', ...ANCHOR)
  await build(true).write('dur-dpac', 'dur-dpac.detail.glb', ...ANCHOR)
}
