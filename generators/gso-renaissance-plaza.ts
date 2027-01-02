/**
 * Renaissance Plaza, 230 North Elm Street, Greensboro, North Carolina. HKS of
 * Dallas, 1989. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-renaissance-plaza.ts
 *
 * Frame: x along the long south-east front towards the north-east, y towards
 * Elm and Bellemeade streets (bearing -41.6), metres about the centre of OSM
 * way/366999616; z = 0 on the lowest ground here.
 *
 * HEIGHTS (no lidar covers Greensboro). Parapet 77.0 m: cameras solved from
 *   photos 1 and 2 together with the OSM outline, +/- 2.5; each alone gives
 *   75.0 and 74.7. Published: 78 m / 256 ft, 19 floors (Emporis, cited by
 *   https://en.wikipedia.org/wiki/List_of_tallest_buildings_in_North_Carolina).
 *   OSM's 73 m names no source. From the same fit: terraces 68.0 and 56.7,
 *   window heads 74.17 less 3.773 a storey, glass 2.55 high.
 * STOREYS: 16 rows of windows counted in photo 1, over the published
 *   three-storey base: 19. The terraces fall under the 18th and 15th floors
 *   (the article prints "16th and 29th").
 * PLAN: the fit (+/- 0.3 m): end fronts, notched corners, the two corners on the
 *   Elm Street side cut back in three steps; NC OneMap orthophotos for the
 *   projecting bays (4 at the top, then 6, then 8) and the roof. The aerials
 *   show the south-west and north-east ends alike.
 * PUBLISHED: architect, 19 storeys, turned 45 degrees to its corner, bay windows
 *   to Elm Street, reflective bronze glass banded with polished granite, a
 *   three-storey base: North Carolina Architecture (AIA NC), May/June 1989,
 *   p. 10, https://www.usmodernist.org/AIANC/AIANC-1989-05-06.pdf (its pictures
 *   have no open licence: looked at only, nothing here rests on them).
 * BASE: trees hide most of it. Photo 2 shows a stretch of the south-east side:
 *   third-floor windows from 12.4 to 14.5 m over a stone band down to 11.1, and
 *   piers a metre wide (+/- 0.5 m); the 2010 orthophoto shows the piers all
 *   along, about 4.7 m apart. The other sides copy it.
 * ESTIMATED: the tall openings below that band, two floors high as in the
 *   garage front next door, finished alike. Depth of the bays and reveals; the plant on the roof (aerials).
 * SEEN ONLY FROM AFAR: the bayed north-west front (photos 3 and 4). Its foot
 *   shows in no open photo, so no door is drawn there or anywhere.
 * LEFT OUT: the garage and the pavilion in front of it (OSM way/479967615, a
 *   building of its own), the plaza's steps, a pale slab over the drive on the
 *   south-east that shows in one aerial only.
 * COLOUR: granite from the sunlit west end in photo 2; glass from photos 1 and
 *   2, blue-grey by reflection though the article calls it bronze.
 *
 * PHOTOS
 *   1 https://commons.wikimedia.org/wiki/File:Renaissance_Plaza,_Greensboro,_NC_(48988226902).jpg
 *     and https://commons.wikimedia.org/wiki/File:Renaissance_Plaza,_Greensboro,_NC_(48988227032).jpg
 *     Warren LeMay, CC0 (2019, from the north-east)
 *   2 https://commons.wikimedia.org/wiki/File:United_Guaranty_Building.jpg
 *     Ptncsu12, CC BY-SA 3.0 (2014, from the south)
 *   3 https://commons.wikimedia.org/wiki/File:NewBridgeBankPark.jpg
 *     Badbadb, CC BY 2.5 (2005, from the west)
 *   4 https://commons.wikimedia.org/wiki/File:Yadkin_Bank_Park.jpg
 *     Indy beetle, CC BY-SA 4.0 (from the west)
 *   5 https://commons.wikimedia.org/wiki/File:Greensboro_banner_Skyline.jpg
 *     Mx. Granger, CC0 (2018, from the south-east)
 *   NC OneMap orthoimagery 2010, 2012-15, 2016-19, latest
 *     https://services.nconemap.gov/secure/rest/services/Imagery
 */
import { Kit, type XY } from './dur-hill-building'
import { ribbon } from './gso-300-north-greene'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

const PITCH = 3.773, HEAD = 74.17, TALL = 2.55
const head = (k: number) => HEAD - PITCH * (k - 1), foot = (k: number) => head(k) - TALL
const BASE = foot(16), LOW = 56.71, MID = 68.01, TOP = 76.97
/** Ends, long front, bayed front; the notches at the corners. */
const W = 25.6, S = 16.3, N = 14.93, NOTCH = 0.96, STEP = 1.05
/** The right half of the plan, from the long front round to the bays. */
const L: XY = [16.7, -S], N1: XY = [L[0] + NOTCH, -S + NOTCH], P1: XY = [N1[0] + STEP, N1[1]]
const P2: XY = [W - NOTCH, P1[1] + W - NOTCH - P1[0]], N2: XY = [P2[0], P2[1] + STEP], E: XY = [W, N2[1] + NOTCH]
const B1: XY = [W, 6.1], BN: XY = [W - NOTCH, B1[1] + NOTCH], P3: XY = [BN[0], BN[1] + STEP], P4: XY = [P3[0] - (N - P3[1]), N]
const M1: XY = [W, 2.88], M2: XY = [W - (N - M1[1]), N], T1: XY = [W, -1.4], T2: XY = [W - (N - T1[1]), N]
/** Bays: their spacing, half widths at the wall and in front, and how far they stand out. */
const BAY = 4.55, WIDE = 1.9, FRONT = 1.2, OUT = 1

function build(detail: boolean) {
  const k = new Kit({
    granite: finish('rose-granite', 0xd2c0b4),
    window: { ...PALETTE.window, color: 0x566673 },
    deck: finish('white-roof', 0xe3e2dd),
    plant: PALETTE.roof,
    ...(detail ? { course: finish('pale-granite', 0xe2d5ca), bar: finish('dark-joints', 0x47515b), rail: finish('grey-railing', 0xb4bcc0), dark: finish('dark-louvre', 0x5b5f63) } : {}),
  }, 'granite', detail)
  const g = 'granite', back = 0.14
  /** Bands under storeys a to b. The low model keeps those at the terraces and every second one below. */
  const bands = (a: number, b: number): [number, number][] => {
    const out: [number, number][] = []
    for (let i = a; i <= b; i++) if (detail || i === 2 || (i >= 5 && i % 2 === 1)) out.push(detail || i === 2 || i === 5 ? [head(i + 1), foot(i)] : [head(i + 1) - 0.3, foot(i) + 0.3])
    return out
  }
  const opts = { mat: g, bar: 'bar', depth: back }
  const poly = (z: number, ...p: XY[]) => p.map(([x, y]): V3 => [x, y, z])

  // ---- Long south-east front, with the tall window near the top
  const lead = 4.5, glass = 3.9
  ribbon(k, [[-N1[0], N1[1]], [-L[0], -S], [-lead, -S]], { ...opts, z0: BASE, z1: TOP - 0.15, bands: [...bands(1, 15), [HEAD, TOP - 0.15]], panes: [1, 6] })
  ribbon(k, [[lead, -S], [L[0], -S], N1], { ...opts, z0: BASE, z1: TOP - 0.15, bands: [...bands(1, 15), [HEAD, TOP - 0.15]], panes: [6, 1] })
  ribbon(k, [[-lead, -S], [lead, -S]], { ...opts, z0: BASE, z1: head(4) + 0.4, bands: bands(4, 15), panes: [5] })
  const front = k.wall([-lead, -S], [lead, -S]), c = front.L / 2
  front.rect(g, 0, front.L, head(4), foot(3)); front.rect(g, 0, front.L, HEAD, TOP - 0.15)
  front.face(0, front.L, foot(3), HEAD, [{ s: c, w: 2 * glass, z0: foot(3), z1: HEAD, depth: 0.8, sheet: 'window' }])
  if (detail) for (const i of [1, 2]) front.rect('bar', c - glass, c + glass, (head(i + 1) + foot(i)) / 2 - 0.05, (head(i + 1) + foot(i)) / 2 + 0.05, -0.75)

  // ---- The two ends are mirror images
  for (const e of [1, -1]) {
    const run = (...p: XY[]) => (e > 0 ? p : p.map(([x, y]): XY => [-x, y]).reverse())
    /** A run given from the long front to the bays: turned round on the left end, with its piers and panes. */
    const glaze = (p: XY[], z0: number, z1: number, b: [number, number][], panes: number[], piers: [number, number, number][] = []) => {
      const n = p.length - 1, len = (i: number) => Math.hypot(p[i + 1][0] - p[i][0], p[i + 1][1] - p[i][1])
      ribbon(k, run(...p), { ...opts, z0, z1, bands: b, panes: e > 0 ? panes : [...panes].reverse(), piers: e > 0 ? piers : piers.map(([i, a, q]) => [n - 1 - i, len(i) - q, len(i) - a]) })
    }
    const plain = (a: XY, b: XY, z0: number, z1: number) => { const [p, q] = run(a, b), w = k.wall(p, q); w.rect(g, 0, w.L, z0, z1) }
    const ends = (p: XY, q: XY, t: number): [number, number, number][] => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [[0, 0, t], [0, l - t, l]] }

    // Corner with the long front: a panel between piers, set behind a notch each side.
    plain(N1, P1, BASE, TOP - 0.15); plain(P2, N2, BASE, TOP - 0.15)
    glaze([P1, P2], BASE, TOP - 0.15, [...bands(1, 15), [HEAD, TOP - 0.15]], [3], ends(P1, P2, 1))
    // End front and the cut corner beside the bays, in three steps.
    const slant = (a: XY, b: XY): [number, number, number][] => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [[2, l - 0.9, l]] }
    glaze([N2, E, T1, T2], head(3), TOP - 0.15, [...bands(1, 2), [HEAD, TOP - 0.15]], [1, 3, 12], slant(T1, T2))
    glaze([N2, E, M1, M2], head(6), head(3), bands(3, 5), [1, 5, 9], slant(M1, M2))
    glaze([N2, E, B1, BN], BASE, head(6), bands(6, 15), [1, 7, 1])
    plain(BN, P3, BASE, LOW - 0.12)
    glaze([P3, P4], BASE, LOW - 0.12, [...bands(6, 15), [head(6), LOW - 0.12]], [4], ends(P3, P4, 1))
    plain(T1, M1, head(3), MID - 0.12); plain(M1, M2, head(3), MID - 0.12)
    plain(M1, B1, head(6), LOW - 0.12); plain(B1, BN, head(6), LOW - 0.12)
    k.roof(run(T1, M1, M2, T2), MID, MID - 0.95, 0.35, 'deck', 0.12)
    k.roof(run(M1, B1, BN, P3, P4, M2), LOW, LOW - 0.95, 0.35, 'deck', 0.12)
    if (detail) for (const [z, ...p] of [[MID, T1, M1, M2], [LOW, M1, B1, BN, P3, P4]] as [number, ...XY[]][]) {
      const q = run(...p)
      for (let i = 0; i + 1 < q.length; i++) {
        const w = k.wall(q[i], q[i + 1]).out(-0.2), n = Math.max(1, Math.round(w.L / 2.4))
        for (const h of [0.4, 0.85]) { w.rect('rail', 0, w.L, z + h, z + h + 0.09); w.behind('rail', 0, w.L, z + h, z + h + 0.09, -0.05) }
        for (let j = 0; j < n; j++) { w.rect('rail', (j * w.L) / n, (j * w.L) / n + 0.08, z - 0.02, z + 0.94, 0.02); w.behind('rail', (j * w.L) / n, (j * w.L) / n + 0.08, z - 0.02, z + 0.94, -0.07) }
      }
    }

    // ---- Half of the bays, each as tall as the wall behind it
    for (let i = 0; i < 4; i++) {
      const u = (i + 0.5) * BAY, [top, from] = i < 2 ? [TOP, 1] : i === 2 ? [MID, 3] : [LOW, 6]
      const p = run([u + WIDE, N], [u + FRONT, N + OUT], [u - FRONT, N + OUT], [u - WIDE, N])
      ribbon(k, p, { ...opts, z0: BASE, z1: top, bands: [...bands(from, 15), [head(from), top]], panes: [1, 2, 1] })
      k.parts[g].quad(...(poly(top, ...p) as [V3, V3, V3, V3])); k.parts[g].quad(...(poly(BASE, ...p).reverse() as [V3, V3, V3, V3]))
      // Stone between this bay and the next one out, and to the end of its step.
      const next = i === 3 ? P4[0] : u + BAY - WIDE, [w0, w1] = run([next, N], [u + WIDE, N])
      const wall = k.wall(w0, w1); if (wall.L > 0.02) wall.rect(g, 0, wall.L, BASE, i === 1 ? MID - 1 : i === 2 ? LOW - 1 : top)
      const step = i === 1 ? T2[0] : i === 2 ? M2[0] : 0
      if (step > u + WIDE) { const [a, b] = run([step, N], [u + WIDE, N]); k.wall(a, b).rect(g, 0, step - u - WIDE, i === 1 ? MID - 1 : LOW - 1, top) }
    }
  }
  k.wall([BAY / 2 - WIDE, N], [WIDE - BAY / 2, N]).rect(g, 0, BAY - 2 * WIDE, BASE, TOP)

  // ---- Three-storey base: piers, a tall ground floor, a row of windows, a band
  const half: XY[] = [L, N1, P1, P2, N2, E, B1, BN, P3, P4], ring: XY[] = [...half, ...half.map(([x, y]): XY => [-x, y]).reverse()]
  for (const w of k.ring(ring)) {
    if (w.L < 1.5) { w.rect(g, 0, w.L, 0, BASE); continue }
    const n = Math.max(1, Math.round(w.L / 4.6)), p = w.L / n, h = 0.55, d = -0.45
    for (const [a, b] of [[0, 0.9], [11.1, 12.4], [14.5, BASE]]) w.rect(g, 0, w.L, a, b)
    w.rect('window', 0.5, w.L - 0.5, 0.9, 14.5, d)
    for (const [a, b] of [[0.9, 11.1], [12.4, 14.5]]) {
      for (let i = 0; i <= n; i++) {
        const [s0, s1] = [Math.max(0, i * p - h), Math.min(w.L, i * p + h)]
        w.rect(g, s0, s1, a, b)
        if (s0 > 0) w.cross(g, s0, a, b, d, 0, false)
        if (s1 < w.L) w.cross(g, s1, a, b, d, 0, true)
        if (detail && i < n) for (let j = 1; j < 3; j++) { const s = i * p + (j * p) / 3; w.rect('bar', s - 0.04, s + 0.04, a, b, d + 0.05) }
      }
      w.level(g, 0.5, w.L - 0.5, a, d, 0); w.level(g, 0.5, w.L - 0.5, b, d, 0, false)
    }
    if (detail) w.rect('bar', 0.55, w.L - 0.55, 5.7, 5.85, d + 0.06)
  }

  // ---- Roof
  const crown: XY[] = [[-L[0], -S], L, N1, P1, P2, N2, E, T1, T2, ...[T2, T1, E, N2, P2, P1, N1].map(([x, y]): XY => [-x, y])]
  const deck = TOP - 1.2
  k.roof(crown, TOP, deck, 0.4, 'deck')
  if (detail) k.ring(crown).forEach((w) => w.rect('course', 0, w.L, 75.2, 75.5, 0.05))
  const box = (x0: number, y0: number, x1: number, y1: number, z: number, m = 'plant', top = m) => k.box([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], deck, z, m, top)
  box(-5.5, -6.3, 5.5, 4.4, TOP + 0.35, 'plant', 'deck')
  if (detail) {
    k.box([[-22, -7.2], [-14, -7.2], [-14, 2.8], [-20.6, 2.8], [-22, 1.4]], deck, deck + 0.08, 'dark')
    box(-21, -6.6, -15.2, -0.8, TOP - 0.2)
    for (const y of [-5.2, -2.2]) k.parts.dark.cap(Array.from({ length: 10 }, (_, i): V3 => [-18.1 + 1.25 * Math.cos((Math.PI * i) / 5), y + 1.25 * Math.sin((Math.PI * i) / 5), TOP - 0.15]), true)
    for (const [x0, y0, x1, y1] of [[-12.5, -2.5, -8.8, 3.2], [-4.6, 4.9, -1.9, 7], [3, 4.9, 5.6, 7], [6, -5.6, 8.9, -1], [-3.2, -10.6, -1.2, -7.4], [2, -10.6, 4, -7.4]]) box(x0, y0, x1, y1, deck + 0.9)
  }
  return k
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('gso-renaissance-plaza', `gso-renaissance-plaza${detail ? '.detail' : ''}.glb`, 0, 0)
}
