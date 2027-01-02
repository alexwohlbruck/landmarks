/**
 * Stadion Rote Erde, Dortmund (1926): the covered main stand, the oval of
 * standing terraces, the sandstone Marathon gate on the south and the
 * gatehouse on the east walk. Low and detail.
 *
 * Frame while drawing: y along the pitch (8.2 degrees west of north), x east,
 * z up, metres. Origin: centre of the two half circles of the terraces,
 * 7.454126 E 51.492806 N, bearing -8.2 (351.8).
 *
 * One model of three OSM buildings that are built into each other:
 * way/652233026 (main stand), way/117696182 (the ring with the gate and the
 * forecourt walls), way/1024885319 (gatehouse). The pitch, track, asphalt
 * and planted outer banks are the map's; the middle is open.
 *
 * Kept clear of what the map draws beside it:
 *  - Signal Iduna Park (relation/531985): its east line runs at x = -64.5; the
 *    stand's back wall and roof stop at -63.9, the ring at -63.7.
 *  - its two toilet blocks (way/1024885273, way/1024885274, 28 and 19 m2) in the
 *    gaps beside the stand: 1.2 m free. So the stand is drawn 102.7 m long, not
 *    105, and the terraces stop at y = 59.5 and -59.9.
 *  - the big stadium's two yellow pylon struts come down on the rim at y = +-67, as
 *    in the photos; that model draws them and they pass through this one there.
 *
 * Sources
 *  - OpenStreetMap, ODbL: the ways above; way/17236684 (Wikidata Q628059, listed
 *    monument A 0022).
 *  - DOM/DGM/DOP/LoD2 Nordrhein-Westfalen, Geobasis NRW, dl-de/zero-2-0
 *    https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - Photos (Wikimedia Commons):
 *  - Kampfbahn rote erde tribuene.jpg — RoB, Public domain
 *    https://commons.wikimedia.org/wiki/File:Kampfbahn_rote_erde_tribuene.jpg
 *  - Rote erde stadium dortmund 2.jpg — Arne Müseler / www.arne-mueseler.com, CC BY-SA 3.0 de
 *    https://commons.wikimedia.org/wiki/File:Rote_erde_stadium_dortmund_2.jpg
 *  - Rote erde stadium dortmund 3.jpg — Arne Müseler / www.arne-mueseler.com, CC BY-SA 3.0 de
 *    https://commons.wikimedia.org/wiki/File:Rote_erde_stadium_dortmund_3.jpg
 *  - Rote erde stadium dortmund.jpg — Arne Müseler / www.arne-mueseler.com, CC BY-SA 3.0 de
 *    https://commons.wikimedia.org/wiki/File:Rote_erde_stadium_dortmund.jpg
 *  - RoteErdeMarathontor.JPG — Helfmann, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:RoteErdeMarathontor.JPG
 *  - RoteErdeMarathontor1.JPG — Helfmann, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:RoteErdeMarathontor1.JPG
 *  - Stadion "Rote Erde" in Dortmund - panoramio (1).jpg — Helfmann, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Stadion_%22Rote_Erde%22_in_Dortmund_-_panoramio_(1).jpg
 *  - Stadion "Rote Erde" in Dortmund - panoramio (2).jpg — Helfmann, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Stadion_%22Rote_Erde%22_in_Dortmund_-_panoramio_(2).jpg
 *  - Stadion "Rote Erde" Marathontor - panoramio.jpg — Helfmann, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Stadion_%22Rote_Erde%22_Marathontor_-_panoramio.jpg
 *  - Stadion Rote Erde.jpg — Dankersen, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Stadion_Rote_Erde.jpg
 *  - StadionRoteErdeTribüne3.JPG — Helfmann, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:StadionRoteErdeTrib%C3%BCne3.JPG
 *
 * Measured (surface and terrain model, orthophoto): foot of the terraces 102.2 m
 *    a.s.l., rim 106.1, both radii, aisles, the bastions' plan, gate crown 107.7,
 *    gatehouse eaves 110.2 and ridge 111.6, stand roof 111.3 to 112.0, step
 *    depth 0.445 m. From photos with a solved camera (2 px): post line, slope of
 *    the seats, flank walls. Arch 6.0 m wide and 4.85 high: scaled from one photo
 *    by the crown's measured height.
 * Counted: nine bays with eight posts, eight aisles and the players' tunnel.
 * Simplified: 26 steps are drawn as 13 (detail) or 8 (low); the seat rows as 20 or 8.
 *    The crush barriers stand in four staggered rows at the spacing in the
 *    orthophoto, not each at its own spot.
 * Estimated: number of seat rows, glass-block windows of the rear wall, depth of
 *    the gate's lattice, the passage behind the gatehouse arches, its south
 *    windows and door, and its north side, which no photo shows (one arch, no windows).
 *    The outer edge of the ring is a plain drop in the colour of the terraces;
 *    there are planted banks there.
 * Left out: floodlight masts, track fence, kiosk, parasol, benches, containers,
 *    the camera cage on the stand, ivy, fences, stairs down the outer banks.
 *
 * Night: glazing is `glass` and stays dark; no night photo showed it lit.
 * Ground: heights are written in metres above sea level; y = 0 is 100.8, the
 *    lowest map terrain (101.2, at the gate) less the map's 0.3 m sink. The map's
 *    terrain already carries the banks, so the steps lie just over it (foot and
 *    rim lifted 0.05 to 0.15 m) and outer walls run down into it.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { writeFileSync } from 'node:fs'

type P2 = [number, number]
const rad = (d: number) => (d * Math.PI) / 180

// ===== Measured frame ========================================================
/** Height above sea level of y = 0; all heights below are written in metres a.s.l. */
const Y0 = 100.8
const h = (asl: number) => asl - Y0
/** The bowl: two half circles about (0, +-CY) and a straight east side. */
const CY = 52, R0 = 49.4, R1 = 61.2, RO = 63.7
const FOOT = 102.35, RIM = 106.15, PROM = 106.2
/** Where the bowl stops beside the main stand (1.2 m clear of the toilet blocks). */
const ENDN = 59.5, ENDS = -59.9
/** The main stand: ends, back wall, post line, foot of the seats. */
const S0 = -52.2, S1 = 50.5, BACK = -63.9, POST = -56.5, FRONT = -46.3
const seatZ = (x: number) => 102.9 + (FRONT - x) * 0.3265
/** The Marathon gate: face, inner wall, arch. */
const GF = -116.6, GI = -110.7, ARCH = 3, SPRING = 103.05, GATEFOOT = 101.2

// ===== Drawing helpers =======================================================
/** A flat polygon turned to face n. */
function poly(part: Part, pts: V3[], n: V3, normal?: V3) {
  const q = pts.slice()
  let g: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) {
    const u = [0, 1, 2].map((k: number) => q[i][k] - q[0][k]), v = [0, 1, 2].map((k: number) => q[i + 1][k] - q[0][k])
    g = [g[0] + u[1] * v[2] - u[2] * v[1], g[1] + u[2] * v[0] - u[0] * v[2], g[2] + u[0] * v[1] - u[1] * v[0]]
  }
  if (g[0] * n[0] + g[1] * n[1] + g[2] * n[2] < 0) q.reverse()
  for (let i = 1; i + 1 < q.length; i++) part.tri(q[0], q[i], q[i + 1], undefined, undefined, undefined, normal && [normal, normal, normal])
}
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]
type Face = { P: (s: number, z: number, d: number) => V3; t: P2; n: P2; L: number }
/** A wall plane from a to b with the outside on its right; s along it, d outwards. */
function face(a: P2, b: P2): Face {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: P2 = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: P2 = [t[1], -t[0]]
  return { t, n, L, P: (s: number, z: number, d: number): V3 => [a[0] + t[0] * s + n[0] * d, a[1] + t[1] * s + n[1] * d, z] }
}
/** A box on a face; `skip` leaves out f(ront) k(back) l r t b. The back is off unless asked for with K. */
function box(part: Part, F: Face, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, skip = '') {
  const { P, t, n } = F, on = (c: string) => !skip.includes(c)
  if (on('f')) poly(part, [P(s0, z0, d1), P(s1, z0, d1), P(s1, z1, d1), P(s0, z1, d1)], [n[0], n[1], 0])
  if (!on('K')) poly(part, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z1, d0), P(s0, z1, d0)], [-n[0], -n[1], 0])
  if (on('l')) poly(part, [P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0)], [-t[0], -t[1], 0])
  if (on('r')) poly(part, [P(s1, z0, d0), P(s1, z0, d1), P(s1, z1, d1), P(s1, z1, d0)], [t[0], t[1], 0])
  if (on('t')) poly(part, [P(s0, z1, d0), P(s1, z1, d0), P(s1, z1, d1), P(s0, z1, d1)], UP)
  if (on('b')) poly(part, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z0, d1), P(s0, z0, d1)], DOWN)
}

/** A sloping bar on the ground from a to b: top h over the line, sides reaching down. */
function curb(part: Part, a: V3, b: V3, w: number, up: number, down: number) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), s: P2 = [(-(b[1] - a[1]) / l) * w / 2, ((b[0] - a[0]) / l) * w / 2]
  const c = (p: V3, k: number, z: number): V3 => [p[0] + s[0] * k, p[1] + s[1] * k, p[2] + z]
  poly(part, [c(a, -1, up), c(b, -1, up), c(b, 1, up), c(a, 1, up)], UP)
  for (const k of [1, -1]) poly(part, [c(a, k, -down), c(b, k, -down), c(b, k, up), c(a, k, up)], [s[0] * k, s[1] * k, 0])
  poly(part, [c(a, 1, -down), c(a, -1, -down), c(a, -1, up), c(a, 1, up)], [a[0] - b[0], a[1] - b[1], 0])
  poly(part, [c(b, 1, -down), c(b, -1, -down), c(b, -1, up), c(b, 1, up)], [b[0] - a[0], b[1] - a[1], 0])
}
/** A three-sided bar, for the thin rails. */
function bar(part: Part, a: V3, b: V3, w: number) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]), up = Math.abs(d[2]) / l > 0.9
  const u: V3 = up ? [1, 0, 0] : [-d[1] / l, d[0] / l, 0], v: V3 = up ? [0, 1, 0] : [0, 0, 1]
  const c = (p: V3, k: number): V3 => { const t = rad(90 + 120 * k), x = Math.cos(t) * w * 0.6, y = Math.sin(t) * w * 0.6; return [p[0] + u[0] * x + v[0] * y, p[1] + u[1] * x + v[1] * y, p[2] + u[2] * x + v[2] * y] }
  for (let k = 0; k < 3; k++) {
    const t = rad(150 + 120 * k), n: V3 = [u[0] * Math.cos(t) + v[0] * Math.sin(t), u[1] * Math.cos(t) + v[1] * Math.sin(t), v[2] * Math.sin(t)]
    poly(part, [c(a, k), c(b, k), c(b, k + 1), c(a, k + 1)], n)
  }
  poly(part, [c(b, 0), c(b, 1), c(b, 2)], d as V3)
  if (!up) poly(part, [c(a, 0), c(a, 1), c(a, 2)], [-d[0], -d[1], -d[2]])
}
/** A flat profile in x and z standing across y: both faces and its upper edges. */
function slab(part: Part, pts: P2[], y0: number, y1: number, edges: number[]) {
  poly(part, pts.map(([x, z]: P2): V3 => [x, y0, z]), [0, -1, 0]); poly(part, pts.map(([x, z]: P2): V3 => [x, y1, z]), [0, 1, 0])
  for (const i of edges) {
    const a = pts[i], b = pts[(i + 1) % pts.length], cx = pts.reduce((s: number, p: P2) => s + p[0], 0) / pts.length, cz = pts.reduce((s: number, p: P2) => s + p[1], 0) / pts.length
    let n: V3 = [b[1] - a[1], 0, a[0] - b[0]]
    if (n[0] * ((a[0] + b[0]) / 2 - cx) + n[2] * ((a[1] + b[1]) / 2 - cz) < 0) n = [-n[0], 0, -n[2]]
    poly(part, [[a[0], y0, a[1]], [b[0], y0, b[1]], [b[0], y1, b[1]], [a[0], y1, a[1]]], n)
  }
}
/** Height of a round arch's soffit at offset s, or nothing outside it. */
const soffit = (s: number, r: number, spring: number) => (Math.abs(s) >= r - 1e-6 ? spring : spring + Math.sqrt(r * r - s * s))
/** One face of a wall with round arches cut out, in columns. d is the plane, outward +-1. */
function archFace(part: Part, F: Face, s0: number, s1: number, zb: number, top: (s: number, right: boolean) => number, breaks: number[], arches: { c: number; r: number; spring: number }[], d: number, out: number, seg: number) {
  const cuts = [s0, s1, ...breaks]
  for (const a of arches) for (let i = 0; i <= seg; i++) cuts.push(a.c - a.r * Math.cos((Math.PI * i) / seg))
  const xs = [...new Set(cuts.map((v: number) => +v.toFixed(4)))].sort((a: number, b: number) => a - b)
  for (let i = 0; i + 1 < xs.length; i++) {
    const a = xs[i], b = xs[i + 1], m = (a + b) / 2, hit = arches.find((q: { c: number; r: number }) => Math.abs(m - q.c) < q.r)
    const lo = (s: number) => (hit ? soffit(s - hit.c, hit.r, hit.spring) : zb)
    poly(part, [F.P(a, lo(a), d), F.P(b, lo(b), d), F.P(b, top(b, false), d), F.P(a, top(a, true), d)], [F.n[0] * out, F.n[1] * out, 0])
  }
}
/** The inside of a round arch between two depths, seen from within. */
function reveal(part: Part, F: Face, c: number, r: number, spring: number, zb: number, d0: number, d1: number, seg: number) {
  const pt = (i: number): P2 => [c - r * Math.cos((Math.PI * i) / seg), spring + r * Math.sin((Math.PI * i) / seg)]
  for (let i = 0; i < seg; i++) {
    const a = pt(i), b = pt(i + 1), m = (a[0] + b[0]) / 2 - c
    poly(part, [F.P(a[0], a[1], d0), F.P(b[0], b[1], d0), F.P(b[0], b[1], d1), F.P(a[0], a[1], d1)], [-F.t[0] * m, -F.t[1] * m, spring - (a[1] + b[1]) / 2])
  }
  for (const k of [-1, 1]) poly(part, [F.P(c + k * r, zb, d0), F.P(c + k * r, spring, d0), F.P(c + k * r, spring, d1), F.P(c + k * r, zb, d1)], [-F.t[0] * k, -F.t[1] * k, 0])
}

// ===== The bowl's plan =======================================================
type Section = { pts: (r: number) => P2[]; aisle?: boolean }
const arcPts = (sgn: number, t0: (r: number) => number, t1: (r: number) => number, n: number) => (r: number): P2[] =>
  Array.from({ length: n + 1 }, (_: unknown, i: number): P2 => { const t = t0(r) + ((t1(r) - t0(r)) * i) / n; return [r * Math.sin(t), sgn * (CY + r * Math.cos(t))] })
const line = (y0: number, y1: number) => (r: number): P2[] => [[r, y0], [r, y1]]
const deg = (d: number) => () => rad(d)
/** Runs of terrace clockwise from the stand's north end to the gate, then from the gate to its south end. */
function sections(step: number): Section[][] {
  const n = (d: number) => Math.max(1, Math.round(d / step))
  const end = (off: number) => (r: number) => -(Math.PI / 2 - Math.asin(off / r))
  const gate = (a: number, b: number) => (r: number) => rad(a + ((b - a) * (r - R0)) / (R1 - R0))
  return [[
    { pts: arcPts(1, end(ENDN - CY), deg(-47.5), n(35)) }, { pts: arcPts(1, deg(-47.5), deg(-44), 1), aisle: true },
    { pts: arcPts(1, deg(-44), deg(44), n(88)) }, { pts: arcPts(1, deg(44), deg(47.5), 1), aisle: true },
    { pts: arcPts(1, deg(47.5), deg(90), n(43)) }, { pts: line(52, 48.6), aisle: true },
    { pts: line(48.6, 19.1) }, { pts: line(19.1, 15.7), aisle: true }, { pts: line(15.7, -15.5) }, { pts: line(-15.5, -18.9), aisle: true },
    { pts: line(-18.9, -48.6) }, { pts: line(-48.6, -52), aisle: true },
    { pts: arcPts(-1, deg(90), gate(14.0, 14.9), n(75)) },
  ], [
    { pts: arcPts(-1, gate(-18.5, -14.9), deg(-36.5), n(20)) }, { pts: arcPts(-1, deg(-36.5), deg(-40), 1), aisle: true },
    { pts: arcPts(-1, deg(-40), end(-ENDS - CY), n(42)) },
  ]]
}

export function build(detail: boolean) {
  const step = new Part(), stone = new Part(), roof = new Part(), trim = new Part(), glass = new Part(), bench = new Part()

  // ----- standing terraces ----------------------------------------------------
  const N = detail ? 13 : 8
  const treads = (part: Part, pts: (r: number) => P2[], count: number, ends: boolean[]) => {
    const d = (R1 - R0) / count, rise = (RIM - FOOT) / count
    for (let k = 0; k <= count; k++) {
      const r0 = R0 + d * k, r1 = k === count ? RO : r0 + d, z = h(k === count ? PROM : FOOT + rise * (k + 1)), zl = k === 0 ? 0 : h(FOOT + rise * k)
      const a = pts(r0), b = pts(r1)
      for (let i = 0; i + 1 < a.length; i++) {
        const m: P2 = [(a[i][0] + a[i + 1][0]) / 2, (a[i][1] + a[i + 1][1]) / 2], c: P2 = [0, Math.max(-CY, Math.min(CY, m[1]))]
        const inn: V3 = [c[0] - m[0], c[1] - m[1], 0]
        poly(part, [[...a[i], zl], [...a[i + 1], zl], [...a[i + 1], z], [...a[i], z]] as V3[], inn)
        poly(part, [[...a[i], z], [...a[i + 1], z], [...b[i + 1], z], [...b[i], z]] as V3[], UP)
        // the outside of the bank, run down into the ground
        if (k === count) poly(part, [[...b[i], 0], [...b[i + 1], 0], [...b[i + 1], z], [...b[i], z]] as V3[], [-inn[0], -inn[1], 0])
      }
      for (const [on, i, j] of [[ends[0], 0, 1], [ends[1], a.length - 1, a.length - 2]] as [boolean, number, number][]) {
        if (on) poly(stone, [[...a[i], 0], [...b[i], 0], [...b[i], z], [...a[i], z]] as V3[], [a[i][0] - a[j][0], a[i][1] - a[j][1], 0])
      }
    }
  }
  const zAt = (r: number) => { const k = Math.floor(((r - R0) / (R1 - R0)) * N); return h(FOOT + ((RIM - FOOT) / N) * (k + 1)) }
  for (const run of sections(detail ? 5 : 8)) run.forEach((sec: Section, i: number) => {
    treads(step, sec.pts, sec.aisle && detail ? N * 2 : N, [i === 0, i === run.length - 1])
    if (sec.aisle) {
      const a = sec.pts(R0 - 0.1), b = sec.pts(R1)
      for (const e of [0, 1]) curb(step, [...a[e], h(FOOT + 0.15)] as V3, [...b[e], h(RIM + 0.25)] as V3, detail ? 0.28 : 0.45, 0.2, 0.75)
    } else if (detail) {
      // crush barriers: four staggered rows of white tube frames
      for (const [row, r] of ([53.1, 55.2, 57.5, 59.6] as number[]).entries()) {
        const p = sec.pts(r), s = [0]
        for (let q = 1; q < p.length; q++) s.push(s[q - 1] + Math.hypot(p[q][0] - p[q - 1][0], p[q][1] - p[q - 1][1]))
        const at = (v: number): P2 => { let q = 1; while (q < s.length - 1 && s[q] < v) q++; const f = (v - s[q - 1]) / (s[q] - s[q - 1]); return [p[q - 1][0] + (p[q][0] - p[q - 1][0]) * f, p[q - 1][1] + (p[q][1] - p[q - 1][1]) * f] }
        const L = s[s.length - 1], cnt = Math.floor((L - 1.2) / 4.15), pad = (L - cnt * 4.15) / 2, z = zAt(r)
        for (let q = 0; q < cnt; q++) {
          const v = pad + q * 4.15 + (row % 2 ? 0.1 : 1.65), a = at(v), b = at(v + 2.4)
          bar(trim, [...a, z - 0.05] as V3, [...a, z + 1.1] as V3, 0.11); bar(trim, [...b, z - 0.05] as V3, [...b, z + 1.1] as V3, 0.11)
          bar(trim, [...a, z + 1.1] as V3, [...b, z + 1.1] as V3, 0.11)
        }
      }
    }
  })
  // the stone walls that end the terraces beside the stand
  for (const [y, d] of [[ENDN, -1], [ENDS, 1]] as P2[]) slab(stone, [[-63.7, 0], [-49.4, 0], [-49.4, h(104)], [-51, h(104.4)], [-59.8, h(107.5)], [-63.7, h(107.5)]], Math.min(y, y + 0.5 * d), Math.max(y, y + 0.5 * d), [1, 2, 3, 4, 5])

  stand(detail, { step, stone, roof, trim, glass, bench })
  gate(detail, { step, stone, roof, trim, glass, bench })
  house(detail, { step, stone, roof, trim, glass, bench })

  const M = (s: { name: string; color: number; roughness?: number }): MaterialSpec => ({ ...s })
  return [
    { part: step, material: M(finish('terrace', 0xa7a396)) },
    { part: stone, material: M(finish('sandstone', 0xb8a17b)) },
    { part: roof, material: M(finish('roof-felt', 0x606268)) },
    { part: trim, material: M(finish('trim', 0xf2ebdc)) },
    { part: glass, material: M({ name: 'glass', color: 0x7a888c, roughness: 0.3 }) },
    { part: bench, material: M(finish('bench', 0x7a5548)) },
  ]
}
type Parts = { step: Part; stone: Part; roof: Part; trim: Part; glass: Part; bench: Part }

// ===== The covered main stand ================================================
function stand(detail: boolean, { step, stone, roof, trim, glass, bench }: Parts) {
  const T = 0.5, y0 = S0 + T, y1 = S1 - T, rows = detail ? 20 : 8, REAR = -62.9, d = (FRONT - REAR) / rows
  const GAP = 2.5, GX = -52.5
  // seat blocks between the aisles; the middle gap is the players' tunnel
  const aisles = [-45.2, -34, -22.8, -12.2, 12.2, 22.8, 34, 45.2]
  const blocks: P2[] = []
  let from = y0
  for (const a of [...aisles.slice(0, 4), 0, ...aisles.slice(4)]) { const w = a === 0 ? GAP + 0.15 : 0.55; blocks.push([from, a - w]); from = a + w }
  blocks.push([from, y1])
  for (let k = 0; k < rows; k++) {
    const x0 = FRONT - d * k, x1 = x0 - d, z = h(seatZ(x1)), zl = k === 0 ? 0 : h(seatZ(x0))
    const cut = x1 > GX - 0.4
    for (const [a, b] of (cut ? [[y0, -GAP], [GAP, y1]] : [[y0, y1]]) as P2[]) {
      poly(step, [[x0, a, zl], [x0, b, zl], [x0, b, z], [x0, a, z]], [1, 0, 0])
      poly(step, [[x0, a, z], [x0, b, z], [x1, b, z], [x1, a, z]], UP)
    }
    if (cut) for (const s of [-1, 1]) poly(trim, [[x0, s * GAP, 0], [x1, s * GAP, 0], [x1, s * GAP, z], [x0, s * GAP, z]], [0, -s, 0])
    if (k === rows - 1) continue
    for (const [a, b] of blocks) {
      const F = face([x1 + d * (detail ? 0.62 : 0.88), a], [x1 + d * (detail ? 0.62 : 0.88), b])
      if (detail) box(bench, F, 0, F.L, z + 0.28, z + 0.4, -0.34, 0, 'K')
      else box(bench, F, 0, F.L, z - 0.03, z + 0.14, -0.6 * d, 0, 'bK')
    }
  }
  // tunnel mouth, dark, under a red-brown parapet
  {
    const xg = FRONT - d * Math.ceil((FRONT - GX - 0.4) / d - 1e-6), F = face([xg, -GAP], [xg, GAP]), zt = h(seatZ(xg))
    poly(step, [F.P(0, 0, 0), F.P(F.L, 0, 0), F.P(F.L, zt + 0.1, 0), F.P(0, zt + 0.1, 0)], [1, 0, 0])
    box(glass, F, 0.7, F.L - 0.7, h(102.4), h(104.6), 0, 0.07, 'b')
    box(bench, F, -0.6, F.L + 0.6, zt - 0.2, zt + 0.85, -0.25, 0.15, 'K')
  }
  // low white wall along the track
  for (const [a, b] of [[y0, -GAP], [GAP, y1]] as P2[]) box(trim, face([FRONT, a], [FRONT, b]), 0, b - a, 0, h(103.3), 0, 0.3, detail ? 'bK' : 'b')
  // flank walls of sandstone, level at the back and falling to the track
  const flank: P2[] = [[BACK, 0], [FRONT, 0], [FRONT, h(103.7)], [-60.1, h(108.3)], [BACK, h(108.3)]]
  slab(stone, flank, S0, y0, [1, 2, 3, 4]); slab(stone, flank, y1, S1, [1, 2, 3, 4])
  // rear wall: stone foot, pale wall and glass-block windows between the piers
  poly(stone, [[BACK, y0, 0], [BACK, y1, 0], [BACK, y1, h(108.3)], [BACK, y0, h(108.3)]], [-1, 0, 0])
  poly(trim, [[BACK, S0, h(108.3)], [BACK, S1, h(108.3)], [BACK, S1, h(111)], [BACK, S0, h(111)]], [-1, 0, 0])
  poly(step, [[BACK + 0.4, y0, h(107.9)], [BACK + 0.4, y1, h(107.9)], [BACK + 0.4, y1, h(111.2)], [BACK + 0.4, y0, h(111.2)]], [1, 0, 0])
  poly(step, [[REAR, y0, h(seatZ(REAR))], [REAR, y1, h(seatZ(REAR))], [BACK, y1, h(seatZ(REAR))], [BACK, y0, h(seatZ(REAR))]], UP)
  const bay = (y1 - y0) / 9, W = face([BACK + 0.4, y0], [BACK + 0.4, y1])
  for (let i = 0; i < 9; i++) {
    if (detail) { for (let j = 0; j < 3; j++) box(glass, W, bay * i + 0.8 + j * 3.4, bay * i + 3.7 + j * 3.4, h(109.1), h(110.7), 0, 0.07, 'b') }
    else poly(glass, [W.P(bay * i + 0.9, h(109.1), 0.08), W.P(bay * (i + 1) - 0.9, h(109.1), 0.08), W.P(bay * (i + 1) - 0.9, h(110.7), 0.08), W.P(bay * i + 0.9, h(110.7), 0.08)], [1, 0, 0])
    if (i) box(trim, W, bay * i - 0.25, bay * i + 0.25, h(107.9), h(111.2), 0, 0.4, 'tb')
  }
  // commentators' box
  {
    const F = face([-60.9, -20], [-60.9, -9.4])
    box(trim, F, 0, F.L, h(108), h(110.3), -2.5, 0, 'b')
    if (detail) for (let i = 0; i < 9; i++) box(glass, F, 0.35 + i * 1.12, 1.27 + i * 1.12, h(109), h(109.9), 0, 0.07, 'b')
    else poly(glass, [F.P(0.4, h(109), 0.08), F.P(F.L - 0.4, h(109), 0.08), F.P(F.L - 0.4, h(109.9), 0.08), F.P(0.4, h(109.9), 0.08)], [1, 0, 0])
  }
  // end walls: a broad pier on the post line, a thin one at the back, glazing between
  for (const [y, out] of [[S0, -1], [S1, 1]] as P2[]) {
    const F = out < 0 ? face([BACK, y], [POST, y]) : face([POST, y], [BACK, y]), sx = (x: number) => (out < 0 ? x - BACK : POST - x)
    const span = (x0: number, x1: number): P2 => { const a = sx(x0), b = sx(x1); return a < b ? [a, b] : [b, a] }
    const foot = (x: number) => h(x < -60.1 ? 108.3 : 108.3 - ((x + 60.1) * 4.8) / 13.2)
    box(trim, F, ...span(-57.1, -56.05), foot(-56.05) - 0.3, h(111.28), -0.6, 0.12, 'bK')
    box(trim, F, ...span(-63.9, -63.1), h(108.3), h(111.1), -0.58, 0.1, 'K')
    const g: P2[] = [[-63.1, h(108.3)], [-60.1, h(108.3)], [-57.1, foot(-57.1)], [-57.1, h(110.75)], [-63.1, h(110.65)]]
    for (const s of [-1, 1]) poly(glass, g.map(([x, z]: P2): V3 => [x, y - out * (s === out ? 0.2 : 0.3), z]), [0, s, 0])
    const G = out < 0 ? face([BACK, y + 0.2], [POST, y + 0.2]) : face([POST, y - 0.2], [BACK, y - 0.2])
    const cols = detail ? 12 : 4
    for (let i = 1; i < cols; i++) { const x = -63.1 + (6 * i) / cols, w = detail ? (i % 3 ? 0.035 : 0.08) : 0.09; box(trim, G, ...span(x - w, x + w), foot(x) - 0.05, h(110.7), 0, 0.09, 'tb') }
    if (detail) for (const z of [109.1, 109.9]) box(trim, G, ...span(-63.1, -57.1), h(z), h(z + 0.07), 0, 0.07, '')
    box(trim, F, ...span(-63.9, -56.05), h(110.65), h(111.15), -0.62, 0.05, 'K')
    if (detail) for (const x of [-60.4, -59.6, -58.8, -56.6]) box(glass, F, ...span(x - 0.16, x + 0.16), foot(x) - 1.7, foot(x) - 0.9, 0, 0.07, 'b')
  }
  // roof: a shallow back slope, a pale lip on the post line, a cantilever rising to the front
  const A = S0 - 0.0, B = S1 + 0.0, RF = -48.9, RB = BACK
  const q = (part: Part, x0: number, z0: number, x1: number, z1: number, n: V3) => poly(part, [[x0, A, h(z0)], [x1, A, h(z1)], [x1, B, h(z1)], [x0, B, h(z0)]], n)
  q(roof, RB, 111.35, -57.2, 111.75, UP); q(trim, -57.2, 111.95, -56.85, 111.95, UP); q(roof, -56.85, 111.72, RF, 112.02, UP)
  q(trim, -57.2, 111.75, -57.2, 111.95, [-1, 0, 0]); q(trim, -56.85, 111.72, -56.85, 111.95, [1, 0, 0])
  q(trim, RF, 111.74, RF, 112.02, [1, 0, 0]); q(trim, RB, 111, RB, 111.35, [-1, 0, 0])
  q(trim, RB, 111, -56.85, 111.3, DOWN); q(trim, -56.85, 111.3, RF, 111.74, DOWN)
  for (const [y, n] of [[A, -1], [B, 1]] as P2[]) {
    poly(trim, [[RB, y, h(111)], [-56.85, y, h(111.3)], [-56.85, y, h(111.77)], [RB, y, h(111.35)]], [0, n, 0])
    poly(trim, [[-56.85, y, h(111.3)], [RF, y, h(111.74)], [RF, y, h(112.02)], [-56.85, y, h(111.72)]], [0, n, 0])
    poly(trim, [[-57.2, y, h(111.7)], [-56.85, y, h(111.7)], [-56.85, y, h(111.95)], [-57.2, y, h(111.95)]], [0, n, 0])
  }
  // beam and eight slim posts, nine bays
  const PF = face([POST, y0], [POST, y1])
  box(trim, PF, 0, y1 - y0, h(110.8), h(111.35), -0.2, 0.2, 'lrtK')
  for (let i = 1; i < 9; i++) box(trim, PF, bay * i - 0.11, bay * i + 0.11, h(seatZ(POST)) - 0.3, h(110.85), -0.11, 0.11, 'tbK')
  if (detail) {
    const ribs = 36 // tapered roof beams under the cantilever, four to a bay
    for (let i = 1; i < ribs; i++) {
      const y = y0 + ((y1 - y0) * i) / ribs, w = 0.1
      for (const s of [-1, 1]) poly(trim, [[POST + 0.2, y + s * w, h(111.32)], [RF - 0.4, y + s * w, h(111.73)], [RF - 0.4, y + s * w, h(111.62)], [POST + 0.2, y + s * w, h(110.95)]], [0, s, 0])
      poly(trim, [[POST + 0.2, y - w, h(110.95)], [POST + 0.2, y + w, h(110.95)], [RF - 0.4, y + w, h(111.62)], [RF - 0.4, y - w, h(111.62)]], DOWN)
      poly(trim, [[RF - 0.4, y - w, h(111.62)], [RF - 0.4, y + w, h(111.62)], [RF - 0.4, y + w, h(111.73)], [RF - 0.4, y - w, h(111.73)]], [1, 0, 0])
    }
    // seams of the roofing and the little floodlights along the edge
    for (let i = 1; i < 18; i++) { const y = A + ((B - A) * i) / 18; curb(roof, [RB + 0.1, y, h(111.355)], [-57.3, y, h(111.745)], 0.14, 0.08, 0.05); curb(roof, [-56.75, y, h(111.725)], [RF - 0.15, y, h(112.015)], 0.14, 0.08, 0.05) }
    for (const y of [-41, -31, -19.5, -7.4, 5.5, 17, 28.5]) box(trim, face([RF - 0.5, y - 0.5], [RF - 0.5, y + 0.5]), 0, 1, h(111.9), h(112.45), -0.35, 0.1, 'bK')
  }
}

// ===== The Marathon gate =====================================================
function gate(detail: boolean, { step, stone, trim, glass, bench }: Parts) {
  const seg = detail ? 16 : 8, WX = -16.6, EX = 16.3, DECK = 106.1
  const crown = (x: number, right: boolean) => { const a = Math.abs(x); return h(a < 7.2 - 1e-6 || (Math.abs(a - 7.2) < 1e-3 && right === x < 0) ? 107.7 - (a / 7.2) * 0.5 : 106.95) }
  const hump = (x: number) => h(106.1 + 0.8 * Math.max(0, 1 - Math.abs(x) / 6.6))
  // outer face, its parapet and coping (s runs along x)
  const F = face([0, GF], [1, GF]), arch = [{ c: 0, r: ARCH, spring: h(SPRING) }]
  archFace(stone, F, WX, EX, 0, crown, [-7.2, 0, 7.2], arch, 0, 1, seg)
  const xs = [WX, -7.2, 0, 7.2, EX]
  for (let i = 0; i < 4; i++) {
    const a = xs[i], b = xs[i + 1], za = crown(a, true), zb = crown(b, false), lo = (x: number) => hump(x) - 0.1
    poly(stone, [F.P(a, za, 0), F.P(b, zb, 0), F.P(b, zb, -0.5), F.P(a, za, -0.5)], UP)
    poly(stone, [F.P(a, lo(a), -0.5), F.P(b, lo(b), -0.5), F.P(b, zb, -0.5), F.P(a, za, -0.5)], [0, 1, 0])
  }
  for (const x of [-7.2, 7.2]) poly(stone, [F.P(x, h(106.95), 0), F.P(x, h(107.2), 0), F.P(x, h(107.2), -0.5), F.P(x, h(106.95), -0.5)], [x, 0, 0])
  for (const x of [WX, EX]) poly(stone, [[x, GF, 0], [x, GI, 0], [x, GI, h(DECK)], [x, GF + 0.5, h(DECK)], [x, GF + 0.5, h(106.95)], [x, GF, h(106.95)]], [x, 0, 0])
  // passage
  reveal(stone, F, 0, ARCH, h(SPRING), 0, GF - GI, 0, seg)
  // arch stones, proud of the wall
  const vs = detail ? 13 : 1
  for (let i = 0; i < vs; i++) {
    const g = detail ? 0.028 / 13 * 5 : 0, a = Math.PI * (i / vs + g), b = Math.PI * ((i + 1) / vs - g), n = detail ? 2 : seg, ro = detail && i % 2 ? 4.0 : 4.2, D = 0.09
    const p = (r: number, t: number, dd: number) => F.P(-r * Math.cos(t), h(SPRING) + r * Math.sin(t), dd)
    for (let j = 0; j < n; j++) {
      const t0 = a + ((b - a) * j) / n, t1 = a + ((b - a) * (j + 1)) / n, m = (t0 + t1) / 2
      poly(stone, [p(ARCH, t0, D), p(ARCH, t1, D), p(ro, t1, D), p(ro, t0, D)], [0, -1, 0])
      poly(stone, [p(ro, t0, 0), p(ro, t1, 0), p(ro, t1, D), p(ro, t0, D)], [-Math.cos(m), 0, Math.sin(m)])
      poly(stone, [p(ARCH, t0, 0), p(ARCH, t1, 0), p(ARCH, t1, D), p(ARCH, t0, D)], [Math.cos(m), 0, -Math.sin(m)])
    }
    for (const [t, k] of [[a, 1], [b, -1]] as P2[]) poly(stone, [p(ARCH, t, 0), p(ro, t, 0), p(ro, t, D), p(ARCH, t, D)], [-Math.sin(t) * k, 0, -Math.cos(t) * k])
  }
  // side doors with their triangular heads, slit windows
  for (const s of [-1, 1]) {
    box(trim, F, s * 5.3 - 0.5, s * 5.3 + 0.5, h(GATEFOOT - 0.3), h(GATEFOOT + 1.95), 0, 0.08, 'b')
    poly(bench, [F.P(s * 5.3 - 0.5, h(GATEFOOT + 2.25), 0.08), F.P(s * 5.3 + 0.5, h(GATEFOOT + 2.25), 0.08), F.P(s * 5.3, h(GATEFOOT + 2.75), 0.08)], [0, -1, 0])
    for (const x of [11, 12, 13]) box(glass, F, s * x - 0.2, s * x + 0.2, h(104), h(105.2), 0, 0.07, 'b')
  }
  // white lattice gate, standing back in the arch
  {
    const G = face([0, GF + 0.7], [1, GF + 0.7]), nx = detail ? 11 : 5, w = detail ? 0.045 : 0.09
    for (let i = 1; i < nx; i++) { const x = -ARCH + (2 * ARCH * i) / nx; box(trim, G, x - w, x + w, h(GATEFOOT), soffit(x, ARCH, h(SPRING)) + 0.02, -w, w, 'tbK') }
    for (let z = GATEFOOT + 0.25; z < 105.9; z += detail ? 0.55 : 1.1) { const v = z - SPRING, half = v <= 0 ? ARCH : Math.sqrt(Math.max(0, ARCH * ARCH - v * v)); if (half > 0.4) box(trim, G, -half, half, h(z) - w, h(z) + w, -w * 0.6, w * 0.6, 'lrK') }
  }
  // inner wall with the same arch, and the humped deck between
  const I = face([1, GI], [0, GI]), wx = -6.8, ex = 6.45, inTop = (s: number) => h(107.0 + 0.5 * Math.max(0, 1 - Math.abs(s - 1) / 6.6))
  archFace(stone, I, 1 - ex, 1 - wx, 0, inTop, [1], [{ c: 1, r: ARCH, spring: h(SPRING) }], 0, 1, seg)
  for (const [a, b] of [[wx, 0], [0, ex]] as P2[]) {
    const top = (x: number) => inTop(1 - x)
    poly(stone, [[a, GI, top(a)], [b, GI, top(b)], [b, GI - 0.45, top(b)], [a, GI - 0.45, top(a)]], UP)
    poly(stone, [[a, GI - 0.45, hump(a) - 0.1], [b, GI - 0.45, hump(b) - 0.1], [b, GI - 0.45, top(b)], [a, GI - 0.45, top(a)]], [0, -1, 0])
    poly(step, [[a, GF + 0.5, hump(a)], [b, GF + 0.5, hump(b)], [b, GI - 0.45, hump(b)], [a, GI - 0.45, hump(a)]], UP)
  }
  for (const x of [wx, ex]) poly(stone, [[x, GI, h(106)], [x, GI - 0.45, h(106)], [x, GI - 0.45, inTop(1 - x)], [x, GI, inTop(1 - x)]], [x, 0, 0])
  // the two round-ended bastions with their parapets
  for (const [x0, x1, side] of [[-15.5, wx, -1], [ex, 15.2, 1]] as [number, number, number][]) {
    const c = (x0 + x1) / 2, R = (x1 - x0) / 2, yc = -108.6, n = detail ? 14 : 8, t = 0.45, top = h(106.75), dk = h(DECK)
    const inner = side < 0 ? x1 : x0, outer = side < 0 ? x0 : x1
    const ring = (r: number): P2[] => Array.from({ length: n + 1 }, (_: unknown, i: number): P2 => { const a = (Math.PI * i) / n; return [c - side * r * Math.cos(a), yc + r * Math.sin(a)] })
    const o: P2[] = [[inner, GI], ...ring(R), [outer, -111.4]], q: P2[] = [[inner + side * t, GI], ...ring(R - t), [outer - side * t, -111.4]]
    for (let i = 0; i + 1 < o.length; i++) {
      const m: V3 = i === 0 ? [-side, 0, 0] : i === o.length - 2 ? [side, 0, 0] : [(o[i][0] + o[i + 1][0]) / 2 - c, (o[i][1] + o[i + 1][1]) / 2 - yc, 0]
      poly(stone, [[...o[i], 0], [...o[i + 1], 0], [...o[i + 1], top], [...o[i], top]] as V3[], m)
      poly(stone, [[...q[i], dk - 0.1], [...q[i + 1], dk - 0.1], [...q[i + 1], top], [...q[i], top]] as V3[], [-m[0], -m[1], 0])
      poly(stone, [[...o[i], top], [...o[i + 1], top], [...q[i + 1], top], [...q[i], top]] as V3[], UP)
    }
    poly(stone, [[outer, -111.4, dk - 0.1], [outer - side * t, -111.4, dk - 0.1], [outer - side * t, -111.4, top], [outer, -111.4, top]], [0, -1, 0])
    poly(stone, [[inner, GI, dk - 0.1], [inner + side * t, GI, dk - 0.1], [inner + side * t, GI, top], [inner, GI, top]], [0, -1, 0])
    poly(step, [...ring(R - t / 2).map(([x, y]: P2): V3 => [x, y, dk])], UP)
    const e = side < 0 ? WX : EX
    poly(stone, [[outer, GI, 0], [e, GI, 0], [e, GI, dk], [outer, GI, dk]], [0, 1, 0])
    poly(step, [[inner + side * 0, GF + 0.5, dk], [e, GF + 0.5, dk], [e, GI, dk], [inner, GI, dk]], UP)
    poly(step, [[inner + side * t / 2, GI, dk], [outer, GI, dk], [outer - side * t / 2, yc, dk], [inner + side * t / 2, yc, dk]], UP)
  }
}

// ===== The gatehouse on the east walk ========================================
function house(detail: boolean, { step, stone, roof, trim, glass, bench }: Parts) {
  const X0 = 64.9, X1 = 74.3, Y = 5, EAVE = 109.95, FLOOR = 106.2, STREET = 103.5, LOG = 71.5, seg = detail ? 10 : 6
  const flat = (z: number) => () => h(z), sp = STREET + 1.35, r = 1.1
  const E = face([X1, -Y], [X1, Y]), S = face([X0, -Y], [X1, -Y]), Nn = face([X1, Y], [X0, Y]), Wt = face([X0, Y], [X0, -Y])
  const front = [-2.9, 0, 2.9].map((y: number) => ({ c: y + Y, r, spring: h(sp) }))
  archFace(stone, E, 0, 2 * Y, 0, flat(EAVE), [], front, 0, 1, seg)
  const sx = 72.7
  archFace(stone, S, 0, X1 - X0, 0, flat(EAVE), [], [{ c: sx - X0, r, spring: h(sp) }], 0, 1, seg)
  archFace(stone, Nn, 0, X1 - X0, 0, flat(EAVE), [], [{ c: X1 - sx, r, spring: h(sp) }], 0, 1, seg)
  poly(stone, [Wt.P(0, 0, 0), Wt.P(2 * Y, 0, 0), Wt.P(2 * Y, h(EAVE), 0), Wt.P(0, h(EAVE), 0)], [-1, 0, 0])
  // the open passage behind the street arches: reveals, back wall, ceiling
  for (const a of front) reveal(stone, E, a.c, r, h(sp), 0, -0.45, 0, seg)
  reveal(stone, S, sx - X0, r, h(sp), 0, -0.45, 0, seg); reveal(stone, Nn, X1 - sx, r, h(sp), 0, -0.45, 0, seg)
  const B = face([LOG, -Y], [LOG, Y])
  poly(stone, [B.P(0, 0, 0), B.P(2 * Y, 0, 0), B.P(2 * Y, h(106.05), 0), B.P(0, h(106.05), 0)], [1, 0, 0])
  poly(step, [[LOG, -Y, h(106)], [X1, -Y, h(106)], [X1, Y, h(106)], [LOG, Y, h(106)]], DOWN)
  archFace(stone, E, 0, 2 * Y, 0, flat(106), [], front, -0.45, -1, seg)
  archFace(stone, S, 0, X1 - X0, 0, flat(106), [], [{ c: sx - X0, r, spring: h(sp) }], -0.45, -1, seg)
  archFace(stone, Nn, 0, X1 - X0, 0, flat(106), [], [{ c: X1 - sx, r, spring: h(sp) }], -0.45, -1, seg)
  for (const y of [-2.9, 2.9]) box(bench, B, y + Y - 0.5, y + Y + 0.5, h(STREET - 0.4), h(STREET + 2.1), 0, 0.08, 'b')
  // upper floor: windows and door on the south side, a door at the corner of the west side
  for (const x of [66.2, 69.2, 71]) box(glass, S, x - X0 - 0.45, x - X0 + 0.45, h(FLOOR + 1.3), h(FLOOR + 2.8), 0, 0.07, 'b')
  box(trim, S, 67.6 - X0 - 0.5, 67.6 - X0 + 0.5, h(FLOOR), h(FLOOR + 2.1), 0, 0.08, 'b')
  box(glass, Wt, 2 * Y - 1.5, 2 * Y - 0.6, h(FLOOR), h(EAVE - 0.4), 0, 0.07, 'b')
  // hipped roof with a white eaves board
  const e = 0.6, ex0 = X0 - e, ex1 = X1 + e, ey = Y + e, c: V3 = [(ex0 + ex1) / 2, 0, h(111.65)], z = h(110.15)
  const cor: V3[] = [[ex0, -ey, z], [ex1, -ey, z], [ex1, ey, z], [ex0, ey, z]]
  cor.forEach((a: V3, i: number) => {
    const b = cor[(i + 1) % 4], m: V3 = [(a[0] + b[0]) / 2 - c[0], (a[1] + b[1]) / 2, 0]
    poly(roof, [a, b, c], [m[0] * 0.1, m[1] * 0.1, 1])
    poly(trim, [[a[0], a[1], h(EAVE - 0.05)], [b[0], b[1], h(EAVE - 0.05)], b, a], m)
    if (detail) curb(roof, [a[0] * 0.98 + c[0] * 0.02, a[1] * 0.98, a[2] + 0.03], c, 0.2, 0.09, 0.1)
  })
  poly(trim, cor.map((a: V3): V3 => [a[0], a[1], h(EAVE - 0.05)]), DOWN)
  // the raised forecourt beside the house: retaining walls, flank walls, pillars
  for (const s of [-1, 1]) {
    const a = s * Y, b = s * 14.8, lo = Math.min(a, b), hi = Math.max(a, b), xr = 70.2
    poly(step, [[RO, s > 0 ? 5 : -14.8, h(PROM)], [xr, s > 0 ? 5 : -14.8, h(PROM)], [xr, s > 0 ? 14.8 : -5, h(PROM)], [RO, s > 0 ? 14.8 : -5, h(PROM)]], UP)
    box(stone, face([xr - 0.45, lo], [xr - 0.45, hi]), 0, hi - lo, 0, h(PROM + 0.9), 0, 0.45, 'b')
    poly(stone, [[xr - 0.45, lo, h(PROM - 0.1)], [xr - 0.45, hi, h(PROM - 0.1)], [xr - 0.45, hi, h(PROM + 0.9)], [xr - 0.45, lo, h(PROM + 0.9)]], [-1, 0, 0])
    const w: P2[] = [[RO, 0], [75.2, 0], [75.2, h(105.1)], [70.2, h(106.6)], [66.6, h(107.3)], [RO, h(107.3)]]
    slab(stone, w, Math.min(b, b + 0.5 * s), Math.max(b, b + 0.5 * s), [1, 2, 3, 4, 5])
    box(stone, face([74.9, lo], [74.9, hi]), 0, hi - lo, 0, h(104.4), 0, 0.3, 'b')
    poly(stone, [[74.9, lo, 0], [74.9, hi, 0], [74.9, hi, h(104.4)], [74.9, lo, h(104.4)]], [-1, 0, 0])
  }
  poly(step, [[RO, -5, h(PROM)], [X0, -5, h(PROM)], [X0, 5, h(PROM)], [RO, 5, h(PROM)]], UP)
}

if (import.meta.main) {
  for (const [file, detail] of [['dortmund-stadion-rote-erde', false], ['dortmund-stadion-rote-erde.detail', true]] as [string, boolean][]) {
    const glb = writeGlb('dortmund-stadion-rote-erde', build(detail))
    writeFileSync(new URL(`../models/${file}.glb`, import.meta.url), glb)
    console.log(file, glb.length)
  }
}
