/**
 * Auditório Ibirapuera — Oscar Niemeyer (designed 1950s, built 2002–05),
 * Parque Ibirapuera, São Paulo — original procedural geometry, CC0-1.0.
 * bun generators/sao-paulo-auditorio-ibirapuera.ts
 *
 * Map frame: x east, y north, z up, metres; origin at the OSM outline's
 * centroid (-46.6565658, -23.5855929) on the ground. Built turned to bearing
 * 320.6°: the model's +y runs along the building's axis to the tall
 * north-west end; its foot, with the entrance, is at -y (south-east, facing
 * the Oca).
 *
 * What makes it the Auditório: a single white wedge, trapezoidal in plan
 * and triangular in section: a sheer wall at the wide back (stage) end, and
 * one roof plane that runs down to the lawn at the narrow front end; out of
 * a cut in that slope, over the entrance, rises the red "Labareda" (flame)
 * canopy, a ribbon that ripples and then shoots up and out.
 *
 * Sources:
 * - Plan: OSM way/125450896, a trapezoid 84–86 m long, 52.7 m wide at the
 *   north-west end and 26.2 m at the south-east end. pt.wikipedia
 *   ("Auditório Ibirapuera"): a trapezoid in plan and a triangle in
 *   section; the high part is the wide end and the foot of the ramp at the
 *   grass is "two times smaller" — so the tall end is the wide (NW) one,
 *   which the camera positions of p2–p4 confirm (entrance and Labareda seen
 *   from the south-east, the tall end from the north).
 * - Height at the tall end: 26 m, estimated from p4 (the tall corner over
 *   the ambulance and the people at its foot) and from p5 (far, side-on);
 *   no published figure found.
 * - Stage door: en.wikipedia — an 18 m wide door at the back of the stage
 *   opens to the park; p4 shows it red, low in the tall end wall. Drawn
 *   18 × 7 m (height estimated).
 * - Entrance cut and Labareda: p2, p3, p6 — a cut about 16 m wide at the
 *   foot of the slope, narrowing to 10 m and running about 26 m up it, with
 *   dark glazing at its back. The Labareda, from p2, p3 and the close
 *   views p7, p8: it starts on the roof just behind the cut and runs
 *   forward over it in rolling folds (waves about 3.6 m long), three
 *   layers deep, the lower lips reaching further out to the sides, about
 *   16 m across in all; then it turns up into a straight, flat blade
 *   11–12.5 m wide, its length about 1.6 times its width, rising at about
 *   45° to a squared tip about 20 m up over the mouth of the cut (scaled
 *   against the 26 m tall end; all estimated). The first model's single
 *   ribbon with one ripple and a 14 m tip was too plain and too short.
 * - Sign wall: p3 — a long, low white slab leaning back on the lawn before
 *   the entrance, the red flame logo toward its left (lettering left out).
 * - Service door: p4 — a red door low in the north-east wall near the
 *   tall end, about 3 × 4.5 m (estimated).
 *
 * Photos (Wikimedia Commons, all evidence):
 *   p1 "Brazil-Ibirapuera-Auditorium-1030452.jpg" — ermell, CC BY-SA 4.0 (the Labareda inside)
 *   p2 "Auditório Ibirapuera Parque do Ibirapuera São Paulo 2019-6180.jpg" — Paul R. Burley, CC BY-SA 4.0 (from SSE)
 *   p3 "Auditório Ibirapuera Parque do Ibirapuera São Paulo 2019-6188.jpg" — Paul R. Burley, CC BY-SA 4.0 (from SE)
 *   p4 "Auditório Ibirapuera Parque do Ibirapuera São Paulo 2019-6199.jpg" — Paul R. Burley, CC BY-SA 4.0 (from N)
 *   p5 "Auditório do Ibirapuera em Julho de 2025.jpg" — Boaventuravinicius, CC BY 4.0 (far)
 *   p6 "Ibirapuera Auditorium.jpg" — Flickr user ligs, CC BY 2.0 (night)
 *   p7 "Brazil-Ibirapuera-Auditorium-1030455PS.jpg" — ermell, CC BY-SA 4.0 (the Labareda, close)
 *   p8 "Brazil-Ibirapuera-Auditorium-1030458PS.jpg" — ermell, CC BY-SA 4.0 (its folds, side-on)
 *
 * Rework 3 (the detail bar): writes models/sao-paulo-auditorio-ibirapuera.glb
 * (low) and .detail.glb. Added from the photos: the dark recessed band at
 * the foot of the walls and the low white stage apron along the tall end
 * (p9, p11, p12); the roof slab's edge, standing a little proud of the side
 * walls (p10, p13); a smoother Labareda. The detail model adds the
 * Labareda's raised rims along both edges of the blade and folds (p7, p8,
 * p14), the entrance glazing in bays, the stage door set back in its
 * opening, and finer folds.
 *   p9 "Auditorio Ibirapuera 7.jpg" — Marlon Dias, CC BY 2.0 (tall end)
 *   p10 "Auditório Ibirapuera (3410404846).jpg" — Rodrigo Soldon, CC BY 2.0
 *   p11 "Auditório Ibirapuera (3409601043).jpg" — Rodrigo Soldon, CC BY 2.0 (tall end)
 *   p12 "Auditório Ibirapuera Parque Ibirapuera São Paulo MINOLTA SRT-101 Lomography Purple 2024.jpg" — Prburley, CC BY 4.0
 *   p13 "Auditório Ibirapuera - 2006.jpg" — Sérgio Valle Duarte, CC BY 3.0
 *   p14 "Auditório Ibirapuera (3409596415).jpg" — Rodrigo Soldon, CC BY 2.0
 * Still differs: the tall wall's panel joints (texture, left out), the
 * lettering on the sign wall (left out), paths and ramps (the map's).
 *
 * Estimated: the height, the entrance cut, the Labareda's path; the stage
 * door's height, the sign wall's size. Left out: the service block
 * to the north-east (way/521410565, a separate building).
 * Night: the walls are floodlit and the Labareda glows red from below (p6).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const H = 26 // tall end (estimated)
// OSM corners in the model frame (x across, y along the axis to the tall end)
const YN = 37.5, YS = -46.97
const NW: [number, number] = [-25.92, YN], NE: [number, number] = [26.79, YN]
const SW: [number, number] = [-13.69, YS], SE: [number, number] = [12.47, YS]
const t = (y: number) => (y - YS) / (YN - YS)
const xL = (y: number) => SW[0] + (NW[0] - SW[0]) * t(y)
const xR = (y: number) => SE[0] + (NE[0] - SE[0]) * t(y)
const xC = (y: number) => (xL(y) + xR(y)) / 2
const zR = (y: number) => H * t(y) // the roof plane

// the entrance cut, up the middle of the slope
const YB = YS + 26 // its back
const hw = (y: number) => 8 + (5 - 8) * ((y - YS) / (YB - YS))
const nL = (y: number) => xC(y) - hw(y), nR = (y: number) => xC(y) + hw(y)
const P = (x: number, y: number, z: number): V3 => [x, y, z]

/** A triangle wound to face `dir`, flat-shaded. */
function triOut(part: Part, a: V3, b: V3, c: V3, dir: V3) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const g = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  if (g[0] * dir[0] + g[1] * dir[1] + g[2] * dir[2] < 0) part.tri(a, c, b)
  else part.tri(a, b, c)
}
const quadOut = (part: Part, a: V3, b: V3, c: V3, d: V3, dir: V3) => {
  triOut(part, a, b, c, dir)
  triOut(part, a, c, d, dir)
}

/**
 * A flat sheet swept along a path in the axis plane (y, z), centred on the
 * building's axis: at each station a width and a thickness; M strips across.
 */
function sheet(part: Part, path: [number, number, number, number][], M: number, rim = 0) {
  const st = path.map(([y, z, w, th], i) => {
    const [y0, z0] = path[Math.max(0, i - 1)], [y1, z1] = path[Math.min(path.length - 1, i + 1)]
    const l = Math.hypot(y1 - y0, z1 - z0)
    const T: V3 = [0, (y1 - y0) / l, (z1 - z0) / l]
    let N: V3 = [0, -T[2], T[1]]
    if (N[2] < 0) N = [0, -N[1], -N[2]]
    const top: V3[] = [], bot: V3[] = []
    for (let k = 0; k <= M; k++) {
      const c: V3 = [xC(y) - w / 2 + (w * k) / M, y, z]
      top.push(c)
      bot.push([c[0], c[1] - N[1] * th, c[2] - N[2] * th])
    }
    return { T, N, top, bot }
  })
  const X: V3 = [1, 0, 0], mX: V3 = [-1, 0, 0]
  for (let i = 0; i < st.length - 1; i++) {
    const a = st[i], b = st[i + 1]
    const N: V3 = [0, (a.N[1] + b.N[1]) / 2, (a.N[2] + b.N[2]) / 2], mN: V3 = [0, -N[1], -N[2]]
    for (let k = 0; k < M; k++) {
      quadOut(part, a.top[k], a.top[k + 1], b.top[k + 1], b.top[k], N)
      quadOut(part, a.bot[k], a.bot[k + 1], b.bot[k + 1], b.bot[k], mN)
    }
    quadOut(part, a.top[0], b.top[0], b.bot[0], a.bot[0], mX)
    quadOut(part, a.top[M], b.top[M], b.bot[M], a.bot[M], X)
    if (rim > 0) {
      // raised lips along both edges: a thin upstand, outer and inner faces and its top
      const up = (v: V3, dx: number): V3 => [v[0] + dx, v[1] + N[1] * rim, v[2] + N[2] * rim]
      for (const [k, sg] of [[0, 1], [M, -1]] as const) {
        const t = 0.12 * sg, o = sg < 0 ? X : mX, inn: V3 = [-o[0], 0, 0]
        const a0 = a.top[k], b0 = b.top[k], a1 = up(a0, 0), b1 = up(b0, 0), a2 = up(a0, t), b2 = up(b0, t)
        const a3: V3 = [a0[0] + t, a0[1], a0[2]], b3: V3 = [b0[0] + t, b0[1], b0[2]]
        quadOut(part, a0, b0, b1, a1, o)
        quadOut(part, a3, b3, b2, a2, inn)
        quadOut(part, a1, b1, b2, a2, N)
      }
    }
  }
  for (const [s0, sgn] of [[st[0], -1], [st[st.length - 1], 1]] as const) {
    const d: V3 = [0, s0.T[1] * sgn, s0.T[2] * sgn]
    for (let k = 0; k < M; k++) quadOut(part, s0.top[k], s0.top[k + 1], s0.bot[k + 1], s0.bot[k], d)
  }
}

function build(D: boolean) {
const wall = new Part(), roof = new Part(), red = new Part(), glass = new Part(), door = new Part(), base = new Part()
// roof plane: the part behind the cut, and the strips either side of it
roof.quad(P(xL(YB), YB, zR(YB)), P(xR(YB), YB, zR(YB)), P(xR(YN), YN, H), P(xL(YN), YN, H))
roof.quad(P(xL(YS), YS, 0), P(nL(YS), YS, 0), P(nL(YB), YB, zR(YB)), P(xL(YB), YB, zR(YB)))
roof.quad(P(nR(YS), YS, 0), P(xR(YS), YS, 0), P(xR(YB), YB, zR(YB)), P(nR(YB), YB, zR(YB)))
// the side walls: vertical triangles
wall.tri(P(SW[0], YS, 0), P(NW[0], YN, H), P(NW[0], YN, 0))
wall.tri(P(SE[0], YS, 0), P(NE[0], YN, 0), P(NE[0], YN, H))
// the tall end wall, around the stage door's opening
{
  const xc = (NW[0] + NE[0]) / 2, n: V3 = [0, 1, 0]
  quadOut(wall, P(NW[0], YN, 0), P(xc - 9, YN, 0), P(xc - 9, YN, H), P(NW[0], YN, H), n)
  quadOut(wall, P(xc + 9, YN, 0), P(NE[0], YN, 0), P(NE[0], YN, H), P(xc + 9, YN, H), n)
  quadOut(wall, P(xc - 9, YN, 7), P(xc + 9, YN, 7), P(xc + 9, YN, H), P(xc - 9, YN, H), n)
}
// the stage door, red, low in the tall end wall
{
  const xc = (NW[0] + NE[0]) / 2, y = D ? YN - 0.35 : YN + 0.06
  door.quad(P(xc + 9, y, 0), P(xc - 9, y, 0), P(xc - 9, y, 7), P(xc + 9, y, 7))
  if (D) {
    // the opening's reveals and head, white, facing into the recess
    quadOut(wall, P(xc - 9, YN, 0), P(xc - 9, y, 0), P(xc - 9, y, 7), P(xc - 9, YN, 7), [1, 0, 0])
    quadOut(wall, P(xc + 9, y, 0), P(xc + 9, YN, 0), P(xc + 9, YN, 7), P(xc + 9, y, 7), [-1, 0, 0])
    quadOut(wall, P(xc - 9, YN, 7), P(xc - 9, y, 7), P(xc + 9, y, 7), P(xc + 9, YN, 7), [0, 0, -1])
  }
}
// the cut's side walls (vertical, facing into the cut) and its back
wall.tri(P(nL(YS), YS, 0), P(nL(YB), YB, 0), P(nL(YB), YB, zR(YB)))
wall.tri(P(nR(YS), YS, 0), P(nR(YB), YB, zR(YB)), P(nR(YB), YB, 0))
{
  const zg = 4.2, zb = zR(YB)
  glass.quad(P(nL(YB), YB, 0), P(nR(YB), YB, 0), P(nR(YB), YB, zg), P(nL(YB), YB, zg))
  if (D) {
    // mullions: white fins between bays about 2 m wide, and a transom
    const n = 5, x0 = nL(YB), x1 = nR(YB), y = YB - 0.12
    for (let i = 1; i < n; i++) {
      const x = x0 + ((x1 - x0) * i) / n
      quadOut(wall, P(x - 0.1, y, 0), P(x + 0.1, y, 0), P(x + 0.1, y, zg), P(x - 0.1, y, zg), [0, -1, 0])
    }
    quadOut(wall, P(x0, y, 2.7), P(x1, y, 2.7), P(x1, y, 2.9), P(x0, y, 2.9), [0, -1, 0])
  }
  // the back of the cut above the glass is lined red, like the ribbon
  red.quad(P(nL(YB), YB, zg), P(nR(YB), YB, zg), P(nR(YB), YB, zb), P(nL(YB), YB, zb))
}

// The Labareda (p2, p3, p7, p8): the red sheet starts on the roof just behind the
// cut, runs forward over it in rolling folds, three layers deep, each
// lower lip reaching a little further out to the sides (p3, p8), then
// turns up and shoots out as a straight, flat blade, 11–12.5 m wide, at
// about 45° to a squared tip about 20 m up over the mouth of the cut
// (its length about 1.6 times its width, p2, p3). The detail model gives
// it finer folds and the raised rims along its edges (p7, p8, p14).
{
  type St = [number, number, number, number] // y, z, width, thickness
  const step = D ? 0.15 : 0.3
  const folds = (dz: number, dw: number, y0: number): St[] => {
    const out: St[] = []
    for (let d = y0; d >= -11 - 1e-9; d -= step) {
      const y = YB + d
      // a gentle rise forward, rolling in waves about 3.6 m long
      const z = 8.7 + 0.12 * -d + 0.55 * Math.sin((2 * Math.PI * d) / 3.6) - dz
      out.push([y, z, 15.5 + dw, 0.6])
    }
    return out
  }
  // the turn up into the blade, eased, then the straight blade
  const turn: St[] = D
    ? [[YB - 11.7, 10.3, 14.6, 0.7], [YB - 12.3, 10.9, 13.5, 0.75], [YB - 12.9, 11.4, 12.4, 0.8], [YB - 13.6, 12.0, 11.5, 0.8]]
    : [[YB - 12.3, 10.9, 13.5, 0.75], [YB - 13.6, 12.0, 11.5, 0.8]]
  const main: St[] = [...folds(0, 0, 3), ...turn, [YB - 17.5, 16.0, 11.7, 0.8], [YB - 21.5, 20.0, 12.5, 0.8]]
  sheet(red, main, D ? 4 : 3, D ? 0.3 : 0)
  for (const k of [1, 2]) sheet(red, folds(0.65 * k, 1.4 * k, 3 - 0.8 * k), D ? 2 : 1, D ? 0.2 : 0)
}

// The sign wall on the lawn before the entrance (p3): a long, low white
// slab leaning back, the red flame logo at its left. Lettering left out.
{
  const y0 = YS - 7, x0 = xC(YS) - 9, x1 = xC(YS) + 13, h = 1.9, lean = 0.9, d = 0.5
  const bot: V3[] = [P(x0, y0 - d, 0), P(x1, y0 - d, 0), P(x1, y0 + d, 0), P(x0, y0 + d, 0)]
  const top: V3[] = [P(x0, y0 - d + lean, h), P(x1, y0 - d + lean, h), P(x1, y0 + d + lean, h), P(x0, y0 + d + lean, h)]
  wall.loft([bot, top])
  wall.cap(top, true)
  // the logo, flush on the face toward the path (-y)
  const f = (x: number, z: number): V3 => P(x, y0 - d + (lean * z) / h - 0.04, z)
  quadOut(red, f(x0 + 6.0, 0.55), f(x0 + 8.0, 0.55), f(x0 + 8.0, 1.45), f(x0 + 6.0, 1.45), [0, -1, 0.4])
}

// a red service door low in the north-east side wall, near the tall end (p4)
{
  const x = NE[0] + 0.06
  quadOut(door, P(x, YN - 6.5, 0), P(x, YN - 3.5, 0), P(x, YN - 3.5, 4.5), P(x, YN - 6.5, 4.5), [1, 0, 0])
}

// The dark band at the foot of the walls (p9, p11, p12): the walls stand
// on a recessed base; drawn as a dark band 0.9 m tall just proud of them.
{
  const hb = 0.9, e = 0.03, yb = YS + (hb / H) * (YN - YS), xc = (NW[0] + NE[0]) / 2
  // the tall end, either side of the stage door
  quadOut(base, P(NW[0], YN + e, 0), P(xc - 9, YN + e, 0), P(xc - 9, YN + e, hb), P(NW[0], YN + e, hb), [0, 1, 0])
  quadOut(base, P(xc + 9, YN + e, 0), P(NE[0], YN + e, 0), P(NE[0], YN + e, hb), P(xc + 9, YN + e, hb), [0, 1, 0])
  // the side walls: a triangle at the foot, then a band (detail only: at
  // 80 px the long thin band on the low model breaks into dashes)
  if (D) for (const [x0, x1, s] of [[SW[0], NW[0], -1], [SE[0], NE[0], 1]] as const) {
    const X = (y: number) => x0 + (x1 - x0) * t(y) + s * e, o: V3 = [s * (YN - YS), -s * (x1 - x0), 0]
    triOut(base, P(X(YS), YS, 0), P(X(yb), yb, 0), P(X(yb), yb, hb), o)
    quadOut(base, P(X(yb), yb, 0), P(X(YN), YN, 0), P(X(YN), YN, hb), P(X(yb), yb, hb), o)
  }
}

// The stage apron along the tall end (p9, p11, p12): a low white platform.
{
  const x0 = NW[0] - 1, x1 = NE[0] + 1, y0 = YN, y1 = YN + 3.5, h = 0.45
  const bot: V3[] = [P(x0, y0, 0), P(x1, y0, 0), P(x1, y1, 0), P(x0, y1, 0)]
  roof.loft([bot, bot.map(([x, y]) => P(x, y, h))])
  roof.cap(bot.map(([x, y]) => P(x, y, h)), true)
}

// The roof slab's edge along each side, a little proud of the side wall
// (p10, p13): an outward lip 0.3 m wide and 0.5 m deep under the roof line.
for (const [x0, x1, s] of [[SW[0], NW[0], -1], [SE[0], NE[0], 1]] as const) {
  const X = (y: number) => x0 + (x1 - x0) * t(y)
  const len = Math.hypot(x1 - x0, YN - YS), ox = (s * (YN - YS)) / len, oy = (-s * (x1 - x0)) / len
  const o: V3 = [ox, oy, 0], w = 0.3, dd = 0.5
  const y1 = YS + (dd / H) * (YN - YS) // where the lip's underside meets the ground
  const A = (y: number, z: number, k: number): V3 => [X(y) + ox * w * k, y + oy * w * k, z]
  // top strip (roof surface carried out), outer face, underside
  quadOut(roof, A(YS, 0, 0), A(YN, H, 0), A(YN, H, 1), A(YS, 0, 1), [0, -(H / (YN - YS)), 1])
  quadOut(wall, A(YS, 0, 1), A(YN, H, 1), A(YN, H - dd, 1), A(y1, 0, 1), o)
  quadOut(wall, A(y1, 0, 0), A(YN, H - dd, 0), A(YN, H - dd, 1), A(y1, 0, 1), [0, H / (YN - YS), -1])
  // its end on the tall wall's face
  quadOut(wall, A(YN, H, 0), A(YN, H, 1), A(YN, H - dd, 1), A(YN, H - dd, 0), [0, 1, 0])
}

const white = finish('auditorio-white', 0xf0eee9)
const lit = (p: V3, n: V3) => (n[2] > 0.9 ? 0.25 : 0.75)
return [
  { part: wall, material: { ...white, floodlight: lit } },
  { part: roof, material: { ...finish('auditorio-roof', 0xdad7d0), floodlight: lit } },
  { part: red, material: { ...finish('labareda-red', 0xc4402f), floodlight: () => 0.9 } },
  { part: door, material: finish('stage-door-red', 0xb5473a) },
  { part: glass, material: PALETTE.window },
  { part: base, material: finish('auditorio-base', 0x8c8f8e) },
]
}

const extras = {
  license: 'CC0-1.0', bearing: 320.6, elevation: 0, height: H,
  frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
  replaces: ['way/125450896'],
}
for (const D of [false, true]) {
  const parts = build(D)
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > (D ? 40000 : 5000)) throw new Error(`Triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Auditório Ibirapuera', parts, extras)
  if (glb.length > (D ? 1_536_000 : 256000)) throw new Error(`File budget exceeded: ${glb.length}`)
  const out = new URL(`../models/sao-paulo-auditorio-ibirapuera${D ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}
