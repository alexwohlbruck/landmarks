/**
 * Umgedrehte Kommode, Bremen: the water tower on the Stadtwerder, 1873 to 1876, by
 * Friedrich Rudolph Berg with fronts by Johann Georg Poppe, and the machine hall at
 * its foot. Way 374190196, Q1727965. It stands free on all sides.
 *
 *   bun generators/bremen-umgedrehte-kommode.ts      (kit from bremen-baumwollboerse.ts)
 *
 * Frame: placed with bearing 314.45; y runs north-west, x north-east. The machine
 * hall's gable faces -y, the Werderstrasse.
 *
 * Sources
 * - Plan: OpenStreetMap way 374190196 and its parts (ODbL facts only).
 * - Walls and heights: LoD2 building model of Bremen, Landesamt GeoInformation
 *   Bremen, CC BY 4.0, https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 * - From above: DOP20 orthophoto 2023, Landesamt GeoInformation Bremen, CC BY 4.0,
 *   https://geodienste.bremen.de/wms_dop20_2023
 * - Dates and the published 47 m: https://de.wikipedia.org/wiki/Wasserturm_auf_dem_Werder
 * - Photos, https://commons.wikimedia.org/wiki/Category:Wasserturm_auf_dem_Werder
 *   SMeyer, CC BY 4.0:
 *     Wasserturm Stadtwerder - Blick von SO 2026-10-07 113629.jpg
 *     Wasserturm Stadtwerder - Luftbild entlang der Werderstraße 2026-10-07 113906.jpg
 *     Wasserturm Stadtwerder - mit heutiger Bebauung des Geländes 2026-10-07 114040.jpg
 *     Wasserturm Stadtwerder - Südturm 2026-10-07 114710.jpg
 *   Matthias Süßen, CC BY-SA 3.0:
 *     Wasserkunst HB 2013 1.jpg
 *     Wasserkunst HB 2013 msu.jpg
 *   Oberlausitzerin64, CC BY-SA 4.0:
 *     Bremen Wasserkunst.jpg
 *   Uwe Barghaan, CC BY 3.0:
 *     Bremen Wasserturm Werder.jpg
 *   Jürgen Howaldt, CC BY-SA 2.0 de:
 *     BremenUmgedrehteKommode.jpg
 *   Bin im Garten, CC BY 4.0:
 *     2012-08-08-fotoflug-bremen zweiter flug 0569.JPG
 *     2012-08-08-fotoflug-bremen zweiter flug 0582.JPG
 *     2012-08-08-fotoflug-bremen zweiter flug 1271.JPG
 *     2012-08-08-fotoflug-bremen zweiter flug 1279.JPG
 *
 * State: the newest photos, 7 October 2026, show the tower unconverted: no new
 * windows, balconies or roof storey, and new housing on the site standing apart.
 *
 * Counted: 4 bays and 3 piers to a side, 22 corbel arches to a side, 2 to a turret
 * side. The south-west side's upper windows 2 and 4 are bricked up round small square ones.
 *
 * Measured: plan (OSM and LoD2, which lie about 0.7 m apart; LoD2's place is used);
 * roof apex 43.3 m and turret caps 41.7 m (LoD2); the fronts (two drone photos with
 * the camera solved, rms 4 and 23 px of 3840, and one front photo).
 * In doubt: the published 47 m is higher than the LoD2 apex; the photos agree with LoD2.
 * Estimated: the two masts, about 10 m; depths of the relief; the north turret's
 * stair tower (eaves 14.4 m, apex 16.7 m; LoD2 has 11 m); ground-floor windows that
 * trees or the annexes hide. The north-west side is in no photo and repeats the others.
 * Left out: a lean-to and a low platform on the north-west in LoD2 that no photo
 * shows, creepers, fences, loose pipes.
 * Colours: sampled from the photos of 2026; the flat roofs are really grey bitumen and
 * share the sandstone colour, for want of a seventh material.
 * Simplified: two green doors are drawn in the pale grey of the metalwork.
 *
 * Ground: z = 0 is the lowest map terrain under the plan.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type Face, type Open, type XY, crossP, face, makeKit, orient, poly, rect, save, triangulate } from './bremen-baumwollboerse'

// Centre of the tower in the model frame (the anchor is the plan point beside it).
const CX = 0.95, CY = -0.4
const TC = 14.5 // turret centres, from the tower's axes
const C8 = Math.cos(Math.PI / 8)
// wall planes: under the corbels, lower windows, ground floor
const PU = 14.25, PL = 14.55, PG = 15.3, PC = 15.0
const BAYS = [-8.75, -2.92, 2.92, 8.75], PIERS = [-5.83, 0, 5.83]

function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), win = new Part(), ochre = new Part(), pale = new Part(), dark = new Part()
  const K = makeKit(detail, stone, win, dark), { flat, fbox, plate, limb, wall, reveal } = K
  type SF = Face
  /** One side of the tower, s counted from its middle. */
  const side = (o: XY, dist: number): SF => { const t: XY = [-o[1], o[0]]; return { a: [0, 0], b: [0, 0], L: 0, t, o, P: (s: number, h: number, d = 0): V3 => [CX + o[0] * (dist + d) + t[0] * s, CY + o[1] * (dist + d) + t[1] * s, h], N: [o[0], o[1], 0] } }
  const flush = (o: XY, x: number, y: number): SF => { const t: XY = [-o[1], o[0]]; return { a: [0, 0], b: [0, 0], L: 0, t, o, P: (s: number, h: number, d = 0): V3 => [CX + x + o[0] * d + t[0] * s, CY + y + o[1] * d + t[1] * s, h], N: [o[0], o[1], 0] } }
  const AR = detail ? 6 : 3
  /** Outline under a flat segmental arch. */
  const seg = (s: number, w: number, h0: number, hs: number, h1: number, n = AR): XY[] => {
    const a = w / 2, r = (a * a + (h1 - hs) * (h1 - hs)) / (2 * (h1 - hs)), th = Math.asin(a / r), p: XY[] = [[s - a, h0], [s + a, h0]]
    for (let i = 0; i <= n; i++) { const x = th - (2 * th * i) / n; p.push([s + r * Math.sin(x), h1 - r + r * Math.cos(x)]) }
    return p
  }
  /** A stone ledge with a weathered top: from zb to zt at the wall, dOut out, a lip of `lip`. */
  function ledge(F: Face, s0: number, s1: number, zb: number, zt: number, dOut: number, d0 = 0, part = stone, lip = 0.16, ends = true) {
    const A: [number, number][] = [[d0, zb], [dOut, zb + 0.06], [dOut, zb + 0.06 + lip], [d0, zt]]
    const e = (s: number) => A.map(([d, z]: [number, number]) => F.P(s, z, d))
    const a = e(s0), b = e(s1)
    poly(part, [a[0], b[0], b[1], a[1]], [0, 0, -1]); poly(part, [a[1], b[1], b[2], a[2]], F.N); poly(part, [a[2], b[2], b[3], a[3]], [F.N[0] * 0.2, F.N[1] * 0.2, 1])
    if (ends) { poly(part, a, [-F.t[0], -F.t[1], 0]); poly(part, b, [F.t[0], F.t[1], 0]) }
  }
  /** A box with a stone gablet or slope on top. */
  const pier = (F: Face, s: number, w: number, z0: number, z1: number, d: number, zt: number, part = brick, d0 = 0) => {
    if (!detail) { fbox(part, F, s - w / 2, s + w / 2, z0, z1 + (zt > 20 ? 0.25 : 0.1), d0, d, 'kb'); return }
    fbox(part, F, s - w / 2, s + w / 2, z0, z1, d0, d, 'ktb'); ledge(F, s - w / 2 - 0.05, s + w / 2 + 0.05, z1 - 0.06, zt, d + 0.08, d0, stone, 0.12)
  }

  /** Ochre timber window behind a segmental arch: rows of three lights; diamond lattice in the detail. */
  function sash(F: Face, s: number, w: number, h0: number, hs: number, h1: number, rows: [number, number][], dep0: number, lattice = true, solid = false) {
    const dep = solid && !detail ? -0.07 : dep0
    const O = seg(s, w, h0, hs, h1), a = w / 2, k = -dep, fr = 0.17
    const cell = (w - 2 * fr - 2 * 0.2) / 3
    if (!detail) {
      flat(ochre, F, O, k)
      for (const [z0, z1] of rows) for (let i = 0; i < 3; i++) { const x = s - a + fr + i * (cell + 0.2); flat(win, F, rect(x, x + cell, z0, Math.min(z1, hs + 0.1)), k + 0.07) }
      return
    }
    flat(win, F, O, k)
    const top = (x: number) => { const r = (a * a + (h1 - hs) * (h1 - hs)) / (2 * (h1 - hs)); return h1 - r + Math.sqrt(Math.max(0, r * r - (x - s) * (x - s))) }
    fbox(ochre, F, s - a, s - a + fr, h0, hs, k, k + 0.14, 'klbt'); fbox(ochre, F, s + a - fr, s + a, h0, hs, k, k + 0.14, 'krbt'); fbox(ochre, F, s - a + fr, s + a - fr, h0, rows[0][0], k, k + 0.14, 'klrb')
    // the head follows the arch
    const last = rows[rows.length - 1][1]
    plate(ochre, F, [[s - a, last], [s + a, last], ...seg(s, w, last, hs, h1).slice(2)], k, k + 0.14)
    for (let r = 0; r < rows.length - 1; r++) fbox(ochre, F, s - a + fr, s + a - fr, rows[r][1], rows[r + 1][0], k, k + 0.14, 'klr')
    for (const i of [1, 2]) { const x = s - a + fr + i * (cell + 0.2); for (const [z0, z1] of rows) fbox(ochre, F, x - 0.2, x, z0, z1, k, k + 0.14, 'ktb') }
    void top
    if (lattice) for (const [z0, z1] of rows) for (let i = 0; i < 3; i++) {
      const x0 = s - a + fr + i * (cell + 0.2), x1 = x0 + cell, st = 0.62
      if (z1 - z0 < 0.9) continue
      for (let c = z0 - cell; c < z1; c += st) for (const g of [1, -1]) {
        // a rising lead between the edges of the light
        const f0 = Math.max(0, (z0 - c) / cell), f1 = Math.min(1, (z1 - c) / cell)
        if (f1 - f0 < 0.12) continue
        const X = (f: number) => (g > 0 ? x0 + f * cell : x1 - f * cell)
        const h = 0.026, q: XY[] = [[X(f0), c + f0 * cell - h], [X(f1), c + f1 * cell - h], [X(f1), c + f1 * cell + h], [X(f0), c + f0 * cell + h]]
        poly(dark, q.map(([p, z]: XY) => F.P(p, z, k + (g > 0 ? 0.045 : 0.05))), F.N)
      }
    }
  }
  /** A wall with real arched recesses in both models. */
  function pierced(part: Part, F: Face, outline: XY[], holes: XY[][], dep: number, rev = part, solid = false) {
    if (solid && !detail) { flat(part, F, outline, 0); return }
    for (const t of triangulate(outline, holes)) poly(part, t.map(([s, h]: XY) => F.P(s, h)), F.N)
    for (const h of holes) reveal(rev, F, h, -dep, 0)
  }

  // ===== the four sides of the tower ==================================================
  const E = 12.35 // where a side meets the turrets
  const SIDES: [string, XY][] = [['SE', [0, -1]], ['NE', [1, 0]], ['NW', [0, 1]], ['SW', [-1, 0]]]
  for (const [name, o] of SIDES) {
    const U = side(o, PU), L = side(o, PL), G = side(o, PG), C = side(o, PC)
    // --- upper storey: four tall windows, two of them bricked up on the south-west side
    const W0 = 23.1, WS = 29.15, W1 = 29.95, ww = 3.95, UD = 0.5
    pierced(brick, U, rect(-E, E, 18.1, 32.2), BAYS.map((s: number) => seg(s, ww, W0, WS, W1)), UD, brick, true)
    BAYS.forEach((s: number, i: number) => {
      if (name === 'SW' && i % 2 === 1) {
        const k = detail ? -UD + 0.19 : 0.13
        if (detail) flat(brick, U, seg(s, ww, W0, WS, W1), -UD + 0.12)
        else { flat(dark, U, seg(s, ww, W0, WS, W1), 0.06); flat(brick, U, seg(s, ww - 0.36, W0, WS, W1 - 0.18), 0.12) }
        flat(win, U, rect(s - 0.32, s + 0.32, 28.1, 28.85), detail ? k : 0.19)
        if (detail) for (const q of [rect(s - 0.4, s - 0.32, 28.02, 28.93), rect(s + 0.32, s + 0.4, 28.02, 28.93), rect(s - 0.32, s + 0.32, 28.85, 28.93), rect(s - 0.32, s + 0.32, 28.02, 28.1)]) flat(stone, U, q, -UD + 0.24)
      } else sash(U, s, ww, W0, WS, W1, [[23.32, 25.95], [26.75, 29.0]], UD, true, true)
      // stone band with four merlons under each window
      const a = 2.05
      if (detail) fbox(stone, U, s - a, s + a, 18.4, 19.2, 0, 0.16, 'kb'); else flat(stone, U, rect(s - a, s + a, 18.4, 19.2), 0.07)
      for (let j = 0; j < 4; j++) { const x = s - a + 0.32 + (j * (2 * a - 0.64)) / 3; if (detail) { fbox(stone, U, x - 0.3, x + 0.3, 19.2, 19.6, 0, 0.2, 'kt'); ledge(U, x - 0.34, x + 0.34, 19.54, 19.88, 0.3, 0, stone, 0.08) } else flat(stone, U, rect(x - 0.3, x + 0.3, 19.2, 19.8), 0.07) }
    })
    // piers: brick below, a stepped sandstone pinnacle between the windows
    for (const s of PIERS) {
      pier(U, s, 1.5, 18.1, 22.7, 0.55, 23.0)
      if (detail) { fbox(stone, U, s - 0.85, s + 0.85, 18.4, 19.7, 0, 0.7, 'ktb'); ledge(U, s - 0.88, s + 0.88, 19.64, 20.15, 0.78, 0, stone, 0.08) } else flat(stone, U, rect(s - 0.75, s + 0.75, 18.4, 19.9), 0.62)
      if (detail) fbox(stone, U, s - 0.45, s + 0.45, 22.9, 23.95, 0, 0.5, 'kb')
      const w = 0.34, tip = 30.6
      if (detail) {
        fbox(stone, U, s - w, s + w, 23.95, 26.7, 0, 0.42, 'kb')
        // little gable, then the thin upper stage and its spike
        const g = [U.P(s - w - 0.06, 26.6, 0.48), U.P(s + w + 0.06, 26.6, 0.48), U.P(s, 27.35, 0.48)], b = [U.P(s - w - 0.06, 26.6, 0), U.P(s + w + 0.06, 26.6, 0), U.P(s, 27.35, 0)], T = U.t
        poly(stone, g, U.N); poly(stone, [g[0], g[2], b[2], b[0]], [-T[0], -T[1], 1]); poly(stone, [g[1], g[2], b[2], b[1]], [T[0], T[1], 1]); poly(stone, [g[0], g[1], b[1], b[0]], [0, 0, -1])
        fbox(stone, U, s - 0.22, s + 0.22, 26.7, 28.6, 0, 0.3, 'kb')
      } else fbox(stone, U, s - w, s + w, 22.9, 27.6, 0, 0.42, 'kb')
      const zb = detail ? 28.6 : 27.6, r = detail ? 0.22 : w, dd = detail ? 0.3 : 0.42, top = U.P(s, tip, 0.06), q = [U.P(s - r, zb, 0), U.P(s - r, zb, dd), U.P(s + r, zb, dd), U.P(s + r, zb, 0)]
      poly(stone, [q[1], q[2], top], U.N); poly(stone, [q[0], q[1], top], [-U.t[0], -U.t[1], 0]); poly(stone, [q[2], q[3], top], [U.t[0], U.t[1], 0])
      // lower piers
      pier(L, s, 1.75, 9.7, 17.95, 0.6, 18.4); pier(G, s, 2.2, 0, 9.0, 0.9, 9.6)
      if (detail) { fbox(stone, G, s - 1.14, s + 1.14, 4.9, 6.15, 0, 0.95, 'kb'); ledge(G, s - 1.2, s + 1.2, 1.2, 1.75, 1.08) } else fbox(stone, G, s - 1.13, s + 1.13, 4.9, 6.15, 0.5, 0.96, 'kblrt')
    }
    for (const g of [-1, 1]) { if (!detail) continue; const s = g * (E - 0.72); pier(U, s, 1.45, 18.1, 22.7, 0.4, 23.0); pier(L, s, 1.45, 9.7, 17.95, 0.42, 18.4); pier(G, s, 1.45, 0, 9.0, 0.5, 9.6) }
    ledge(U, -E, E, 22.6, 23.1, 0.36, 0, stone, 0.16, false)
    // --- lower windows and the balustrade in front of them
    const V0 = 11.15, VS = 16.3, V1 = 17.0, vw = 3.85, LD = 0.62
    pierced(brick, L, rect(-E, E, 9.4, 18.15), BAYS.map((s: number) => seg(s, vw, V0, VS, V1)), LD, brick, true)
    for (const s of BAYS) {
      sash(L, s, vw, V0, VS, V1, detail ? [[11.35, 13.75], [13.93, 14.55], [14.73, 16.15]] : [[11.35, 13.8], [14.1, 16.2]], LD, true, true)
      const a = 2.0
      flat(dark, L, rect(s - a, s + a, 10.05, 10.95), 0.06); ledge(L, s - a, s + a, 10.86, 11.2, 0.4)
      const n = 9
      if (detail) for (let j = 0; j <= n; j++) { const x = s - a + 0.1 + (j * (2 * a - 0.2)) / n; fbox(stone, L, x - 0.09, x + 0.09, 10.0, 10.9, 0.06, 0.32, detail ? 'ktb' : 'ktblr') }
    }
    ledge(L, -E, E, 17.95, 18.45, 0.4, -PL + PU, stone, 0.16, false)
    ledge(L, -E, E, 9.3, 10.1, 1.1, 0, stone, 0.16, false)
    // --- ground floor
    const doorAt = name === 'SW' ? 3 : name === 'SE' ? 2 : -1, gw = 3.7, GS = 7.4, G1 = 8.1, GD = 0.75
    pierced(brick, G, rect(-E, E, 0, 9.4), BAYS.map((s: number, i: number) => seg(s, gw, i === doorAt ? 0.9 : 4.25, GS, G1)), GD, brick, true)
    BAYS.forEach((s: number, i: number) => {
      if (i !== doorAt) { sash(G, s, gw, 4.25, GS, G1, detail ? [[4.45, 5.6], [5.78, 7.35]] : [[4.5, 7.3]], GD, true, true); if (detail) ledge(G, s - gw / 2, s + gw / 2, 3.95, 4.3, 0.2); return }
      const O = seg(s, gw, 0.9, GS, G1)
      if (detail) {
        flat(win, G, O, -GD)
        for (const x of [-1.8, -0.9, 0, 0.9, 1.8]) fbox(pale, G, s + x - 0.09, s + x + 0.09, 0.9, 7.35, -GD, -GD + 0.14, 'ktb')
        for (const z of [5.4, 6.4, 7.35]) fbox(pale, G, s - 1.85, s + 1.85, z - 0.09, z + 0.09, -GD, -GD + 0.12, 'klr')
        fbox(pale, G, s - 1.71, s + 1.71, 0.9, 3.0, -GD, -GD + 0.09, 'klrb')
      } else { flat(win, G, O, 0.07); flat(pale, G, rect(s - 1.6, s + 1.6, 0.9, 3.0), 0.14); flat(pale, G, rect(s - 1.6, s + 1.6, 5.3, 5.5), 0.14); flat(pale, G, rect(s - 0.1, s + 0.1, 3.0, 5.3), 0.14) }
      if (detail) fbox(brick, G, s - 1.8, s + 1.8, 0, 0.88, -GD, 0, 'klrb'); fbox(stone, G, s - 1.5, s + 1.5, 0, 0.55, 0, 0.55, 'kb')
    })
    // --- the corbel table: 22 pointed arches on leaning stone ribs
    const N = 22, X = 11.8, st = (2 * X) / N, dC = PC - PU
    ledge(U, -E, E, 31.5, 32.05, 0.32, 0, stone, 0.16, false)
    if (detail) flat(dark, U, rect(-E, E, 32.0, 35.0), 0.06)
    const ZS = 33.75, ZA = 34.65, hw = st * 0.31
    const edge: XY[] = [[-X - 0.4, ZS]], arcs: XY[][] = []
    for (let i = 0; i < N; i++) {
      const c = -X + st * (i + 0.5), a: XY[] = detail ? [[c - hw, ZS], [c - hw * 0.72, ZS + 0.52], [c, ZA], [c + hw * 0.72, ZS + 0.52], [c + hw, ZS]] : [[c - hw, ZS], [c, ZA], [c + hw, ZS]]
      arcs.push(a); edge.push(...a)
    }
    edge.push([X + 0.4, ZS], [X + 0.4, 34.95], [-X - 0.4, 34.95])
    if (!detail) {
      // far model: a straight lintel with the arch heads laid on it in the dark tone
      flat(stone, C, rect(-X - 0.4, X + 0.4, ZS, 34.95), 0)
      poly(stone, [C.P(-X - 0.4, ZS, 0), C.P(X + 0.4, ZS, 0), U.P(X + 0.4, 31.95, 0.16), U.P(-X - 0.4, 31.95, 0.16)], [o[0], o[1], -0.3])
      for (const a of arcs) { const x0 = a[0][0], x1 = a[a.length - 1][0]; flat(dark, C, a, 0.06); poly(dark, [C.P(x0, ZS, 0.06), C.P(x1, ZS, 0.06), U.P(x1, 32.15, 0.3), U.P(x0, 32.15, 0.3)], [o[0], o[1], -0.3]) }
    } else for (const t of triangulate(edge)) poly(stone, t.map(([s, h]: XY) => C.P(s, h)), C.N)
    if (detail) for (const a of arcs) for (let j = 0; j < a.length - 1; j++) { const p = a[j], q = a[j + 1]; poly(stone, [C.P(p[0], p[1], 0), C.P(q[0], q[1], 0), C.P(q[0], q[1], -dC + 0.06), C.P(p[0], p[1], -dC + 0.06)], [C.t[0] * (q[1] - p[1]), C.t[1] * (q[1] - p[1]), -(q[0] - p[0])]) }
    if (detail) for (let i = 0; i <= N; i++) {
      const c = -X + st * i, r = st / 2 - hw, a = i === 0 ? c - 0.4 : c - r, b = i === N ? c + 0.4 : c + r
      const p = (s: number): V3[] => [U.P(s, 31.95, 0), U.P(s, 31.95, 0.16), U.P(s, ZS, dC), U.P(s, ZS, 0)]
      const A = p(a), B = p(b)
      poly(stone, [A[1], B[1], B[2], A[2]], U.N); poly(stone, A, [-U.t[0], -U.t[1], 0]); poly(stone, B, [U.t[0], U.t[1], 0])
    }
    flat(brick, C, rect(-X - 0.4, X + 0.4, 34.95, 36.0), 0)
    // cornice, weathered slope, brick attic and its coping
    const top = side(o, 0), e = 12.3
    const run: [Part, number, number, number, number][] = [[stone, PC, 35.9, 15.4, 36.05], [stone, 15.4, 36.05, 15.4, 36.35], [stone, 15.4, 36.35, 14.75, 36.95], [stone, 14.75, 36.95, 14.75, 37.35], [stone, 14.75, 37.35, 14.5, 37.4], [brick, 14.5, 37.4, 14.5, 38.38], [pale, 14.58, 38.38, 14.58, 38.52], [pale, 14.58, 38.52, 13.95, 38.52], [pale, 13.95, 38.52, 13.95, 37.95]]
    for (const [part, d0, z0, d1, z1] of run) poly(part, [top.P(-e, z0, d0), top.P(e, z0, d0), top.P(e, z1, d1), top.P(-e, z1, d1)], [o[0] * (z1 - z0) , o[1] * (z1 - z0), d0 - d1])
    poly(pale, [top.P(-e, 38.38, 14.5), top.P(e, 38.38, 14.5), top.P(e, 38.38, 14.58), top.P(-e, 38.38, 14.58)], [0, 0, -1])
    // the low pyramid roof
    poly(pale, [top.P(-13.96, 38.0, 13.96), top.P(13.96, 38.0, 13.96), top.P(0, 43.3, 0)], [o[0], o[1], 2])
    if (detail) {
      // hip seams, gutter railing, wall anchors
      limb(pale, top.P(-13.0, 38.35, 13.0), [CX, CY, 43.32], 0.07, 0.07, 4)
      for (const z of [38.95, 39.35]) fbox(dark, top, -e, e, z - 0.03, z + 0.03, 14.2, 14.26, '')
      for (let j = 0; j <= 10; j++) { const s = -e + 0.4 + (j * (2 * e - 0.8)) / 10; fbox(dark, top, s - 0.03, s + 0.03, 38.5, 39.32, 14.2, 14.26, 'b') }
      for (const [s, d] of [[-0.35, 0.55], [0.35, 0.55], [-11.6, 0.4], [11.6, 0.4]]) { fbox(dark, U, s - 0.05, s + 0.05, 21.0, 22.3, d, d + 0.07); for (const z of [21.3, 22.0]) fbox(dark, U, s - 0.2, s + 0.2, z - 0.05, z + 0.05, d, d + 0.065) }
      for (const s of [-11.6, 11.6]) { fbox(dark, U, s - 0.05, s + 0.05, 30.0, 31.2, 0, 0.07); for (const z of [30.3, 30.9]) fbox(dark, U, s - 0.2, s + 0.2, z - 0.05, z + 0.05, 0, 0.065) }
      // brick arches round the openings, a touch proud
      const ring = (F: Face, s: number, w: number, hs: number, h1: number, g: number) => { const A = seg(s, w, 0, hs, h1).slice(2), B = seg(s, w + 0.5, 0, hs + 0.1, h1 + g).slice(2); for (let i = 0; i < A.length - 1; i++) { poly(brick, [A[i], A[i + 1], B[i + 1], B[i]].map(([x, z]: XY) => F.P(x, z, 0.05)), F.N); poly(brick, [F.P(...B[i], 0), F.P(...B[i + 1], 0), F.P(...B[i + 1], 0.05), F.P(...B[i], 0.05)], [0, 0, 1]); poly(brick, [F.P(...A[i], 0), F.P(...A[i + 1], 0), F.P(...A[i + 1], 0.05), F.P(...A[i], 0.05)], [0, 0, -1]) } }
      for (const s of BAYS) { ring(U, s, ww, WS, W1, 0.65); ring(L, s, vw - 0.1, VS, V1, 0.55); ring(G, s, gw - 0.05, GS, G1, 0.55) }
    }
  }
  // the brick stack on the point of the roof
  fbox(dark, flush([0, -1], 0, -0.45), -0.45, 0.45, 43.0, 43.75, -0.9, 0, 'b')
  if (detail) for (const [x, y, z] of [[4.2, -8.6, 39.8], [-7.6, -3.4, 40.2], [8.6, 3.8, 39.6]]) fbox(pale, flush([0, -1], x, y), -0.25, 0.25, z, z + 1.1, -0.5, 0, 'b')

  // ===== the corner turrets ===========================================================
  for (const [sx, sy, name] of [[-1, -1, 'S'], [1, -1, 'E'], [1, 1, 'N'], [-1, 1, 'W']] as [number, number, string][]) {
    const cx = CX + sx * TC, cy = CY + sy * TC
    const oct = (ap: number): XY[] => Array.from({ length: 8 }, (_: unknown, i: number) => { const a = Math.PI / 8 + (i * Math.PI) / 4, r = ap / C8; return [cx + r * Math.cos(a), cy + r * Math.sin(a)] as XY })
    const F8 = (ap: number): Face[] => { const p = oct(ap); return p.map((a: XY, i: number) => face(a, p[(i + 1) % 8])) }
    const open = (F: Face) => F.o[0] * sx + F.o[1] * sy > -0.05
/** Rings round the shaft; the side buried in the tower is left out. */
    const lat = (part: Part, prof0: [number, number][]) => {
      // far model: a moulding keeps only its nose
      const prof = !detail && prof0.length === 4 && prof0[1][1] - prof0[0][1] < 0.2 && prof0[3][1] < 33 ? [prof0[0], [prof0[1][0], (prof0[1][1] + prof0[2][1]) / 2] as [number, number], prof0[3]] : prof0
      for (let k = 0; k < prof.length - 1; k++) { const [a0, z0] = prof[k], [a1, z1] = prof[k + 1], A = oct(a0), B = oct(a1); F8(a0 || 1).forEach((F: Face, i: number) => { if (z1 < 37.5 && F.o[0] * sx + F.o[1] * sy < -1.2) return; const m = (i + 1) % 8; poly(part, a1 < 1e-6 ? [[...A[i], z0], [...A[m], z0], [cx, cy, z1]] : [[...A[i], z0], [...A[m], z0], [...B[m], z1], [...B[i], z1]], [F.o[0] * (z1 - z0), F.o[1] * (z1 - z0), a0 - a1]) }) }
    }
    /** A shaft with slits on the outward faces. */
    const shaft = (part: Part, ap: number, z0: number, z1: number, slits: [number, number, number][], w = 0.34, all = false) => F8(ap).forEach((F: Face, i: number) => {
      if (z1 < 37.5 && F.o[0] * sx + F.o[1] * sy < -1.2) return
      const op: Open[] = all || open(F) ? slits.filter(([, , m]: [number, number, number]) => m === 2 || i % 2 === m).map(([a, b]: [number, number, number]) => ({ s: F.L / 2, w, h0: a, h1: b, fr: 0, plain: true, dep: 0.22 })) : []
      wall(part, F, rect(0, F.L, z0, z1), op, part)
    })
    // foot: a square brick base with broaches; the north one is carried up as a stair tower
    const hb = 2.95, zb = name === 'N' ? 14.4 : 3.0, zt = name === 'N' ? 16.7 : 5.4, sq: XY[] = [[-hb, -hb], [hb, -hb], [hb, hb], [-hb, hb]]
    const apF = name === 'N' ? 2.25 : 2.45
    for (let i = 0; i < 4; i++) {
      const p = sq[i], q = sq[(i + 1) % 4], F = face([cx + p[0], cy + p[1]], [cx + q[0], cy + q[1]])
      flat(brick, F, rect(0, F.L, 0, zb), 0)
      fbox(name === 'N' ? pale : stone, F, -0.12, F.L + 0.12, zb - 0.1, zb + 0.12, -0.2, 0.12, '')
      if (name === 'N') { // the roof leans on the shaft on all sides
        const h = 1.55, r0 = F.L / 2; poly(pale, [F.P(-0.1, zb + 0.1, 0.1), F.P(F.L + 0.1, zb + 0.1, 0.1), F.P(r0 + h, zt, -(hb - h)), F.P(r0 - h, zt, -(hb - h))], [F.o[0], F.o[1], 1])
        if (open(F) && F.o[0] * sx + F.o[1] * sy > 0.5) for (const z of [4.6, 8.6, 11.4]) { flat(win, F, rect(r0 - 0.25, r0 + 0.25, z, z + 1.1), 0.06); if (detail) K.surround(stone, F, { s: r0, w: 0.5, h0: z, h1: z + 1.1 }, 0.1, 0.12) }
      } else {
        // broach stones over the corners
        const v = oct(apF), c: V3 = [cx + q[0], cy + q[1], zb + 0.1], m = Math.atan2(q[1], q[0]), idx = Math.round((m - Math.PI / 8) / (Math.PI / 4) - 0.5), a = v[(idx + 8) % 8], b = v[(idx + 9) % 8]
        const am: V3 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, zt]
        poly(stone, [c, [a[0], a[1], zb + 0.1], am], [a[0] - b[0] + q[0], a[1] - b[1] + q[1], 1]); poly(stone, [c, am, [b[0], b[1], zb + 0.1]], [b[0] - a[0] + q[0], b[1] - a[1] + q[1], 1])
      }
    }
    if (name !== 'N') { poly(brick, sq.map(([x, y]: XY) => [cx + x, cy + y, zb + 0.08] as V3), [0, 0, 1]); shaft(brick, 2.45, zb, 9.35, detail ? [[6.3, 7.5, 2]] : []); lat(stone, [[2.45, 9.2], [2.95, 9.3], [2.95, 9.55], [2.25, 10.0]]); shaft(brick, 2.25, 10.0, 17.9, detail ? [[14.7, 15.9, 2], [12.1, 13.3, 2]] : []) } else { shaft(brick, 2.25, 14.4, 17.9, []) }
    lat(stone, [[2.25, 17.85], [2.5, 17.9], [2.5, 18.08], [2.18, 18.4]])
    shaft(brick, 2.18, 18.4, 22.35, [])
    lat(stone, [[2.18, 22.3], [2.42, 22.35], [2.42, 22.5], [2.15, 22.8]])
    shaft(brick, 2.15, 22.8, 31.55, [[28.2, 29.4, 2], [25.7, 26.9, 2], [23.25, 24.45, 0]])
    lat(stone, [[2.15, 31.4], [2.55, 31.5], [2.55, 31.75], [2.2, 32.05]])
    if (detail) { lat(stone, [[2.2, 32.05], [2.06, 32.06]]); lat(dark, [[2.12, 31.9], [2.12, 34.95]]) }
    // corbels: two pointed arches to a side
    const A = 2.68, D = A - 2.1
    F8(A).forEach((F: Face) => {
      const st = F.L / 2, hw = st * 0.33, ZS = 33.75, ZA = 34.6, pts: XY[] = [[0, ZS]], arcs: XY[][] = []
      for (const c of [st / 2, st * 1.5]) { const a: XY[] = detail ? [[c - hw, ZS], [c - hw * 0.72, ZS + 0.5], [c, ZA], [c + hw * 0.72, ZS + 0.5], [c + hw, ZS]] : [[c - hw, ZS], [c, ZA], [c + hw, ZS]]; arcs.push(a); pts.push(...a) }
      pts.push([F.L, ZS], [F.L, 34.95], [0, 34.95])
      if (!detail) { flat(stone, F, rect(0, F.L, ZS, 34.95), 0); for (const a of arcs) flat(dark, F, a, 0.06) }
      else for (const t of triangulate(pts)) poly(stone, t.map(([s, h]: XY) => F.P(s, h)), F.N)
      const inn = (s: number, z: number, d: number): V3 => F.P(F.L / 2 + ((s - F.L / 2) * (A + d)) / A, z, d)
      if (!detail) {
        poly(stone, [F.P(0, ZS), F.P(F.L, ZS), inn(F.L, 31.95, -D + 0.16), inn(0, 31.95, -D + 0.16)], [F.o[0], F.o[1], -0.3])
        for (const a of arcs) { const x0 = a[0][0], x1 = a[a.length - 1][0]; poly(dark, [F.P(x0, ZS, 0.06), F.P(x1, ZS, 0.06), inn(x1, 32.15, -D + 0.28), inn(x0, 32.15, -D + 0.28)], [F.o[0], F.o[1], -0.3]) }
        return
      }
      for (const a of arcs) for (let j = 0; j < a.length - 1; j++) { const p = a[j], q = a[j + 1]; poly(stone, [F.P(...p), F.P(...q), inn(q[0], q[1], -D), inn(p[0], p[1], -D)], [F.t[0] * (q[1] - p[1]), F.t[1] * (q[1] - p[1]), -(q[0] - p[0])]) }
      // leaning ribs, the outer ones meeting on the corners
      for (const [a, b, l, r] of [[0, st / 2 - hw, 0, 1], [st / 2 + hw, st * 1.5 - hw, 1, 1], [st * 1.5 + hw, F.L, 1, 0]]) {
        const q = (s: number): V3[] => [inn(s, 31.95, -D), inn(s, 31.95, -D + 0.16), inn(s, ZS, 0), inn(s, ZS, -D)]
        const L = q(a), R = q(b)
        poly(stone, [L[1], R[1], R[2], L[2]], F.N); if (l) poly(stone, L, [-F.t[0], -F.t[1], 0]); if (r) poly(stone, R, [F.t[0], F.t[1], 0])
      }
    })
    lat(brick, [[A, 34.95], [A, 36.05]])
    if (detail) { lat(stone, [[A, 36.0], [3.12, 36.15], [3.12, 36.45], [2.72, 37.0], [2.72, 37.6], [2.6, 37.62]]); lat(brick, [[2.6, 37.6], [2.6, 38.5]]); lat(pale, [[2.6, 38.48], [2.68, 38.48], [2.68, 38.6], [2.45, 38.62]]) }
    else { lat(stone, [[A, 36.0], [3.12, 36.3], [2.6, 37.1]]); lat(brick, [[2.6, 37.1], [2.6, 38.6], [2.45, 38.62]]) }
    if (detail) shaft(dark, 2.45, 38.6, 41.0, [[38.95, 40.55, 2]], 0.36, true)
    else F8(2.5).forEach((F: Face) => { flat(pale, F, rect(0, F.L, 38.6, 41.0), 0); flat(dark, F, rect(0.22, F.L - 0.22, 38.7, 41.0), 0.06); if (open(F)) flat(win, F, rect(F.L / 2 - 0.2, F.L / 2 + 0.2, 38.95, 40.55), 0.12) })
    // stone below and concrete above on the corners
    if (detail) oct(1).forEach((p: XY) => {
      const u: XY = [(p[0] - cx) * C8, (p[1] - cy) * C8], a = Math.atan2(u[1], u[0])
      for (const [ap, z0, z1, part, w, g] of [[2.6, 37.6, 38.5, stone, 0.3, 0.06], [2.45, 38.6, 41.0, pale, 0.2, 0.08]] as [number, number, number, Part, number, number][]) {
        const c: XY = [cx + (u[0] * (ap + g)) / C8, cy + (u[1] * (ap + g)) / C8]
        for (const k of [-1, 1]) {
          const n = a + (k * Math.PI) / 8, t: XY = [-Math.sin(n) * k, Math.cos(n) * k], e: XY = [c[0] + t[0] * w, c[1] + t[1] * w], N: V3 = [Math.cos(n), Math.sin(n), 0], i: XY = [e[0] - N[0] * g, e[1] - N[1] * g]
          poly(part, [[c[0], c[1], z0], [e[0], e[1], z0], [e[0], e[1], z1], [c[0], c[1], z1]], N)
          poly(part, [[e[0], e[1], z0], [i[0], i[1], z0], [i[0], i[1], z1], [e[0], e[1], z1]], [t[0], t[1], 0])
        }
      }
    })
    lat(pale, [[2.4, 40.98], [2.72, 40.98], [2.72, 41.16], [0.0, 41.72]])
    if (name === 'S') K.lathe(dark, cx, cy, [[0.55, 41.4], [0.55, 41.95]], 8, { flat: true })
    if (name === 'E' || name === 'N') limb(pale, [cx - sx * 1.2, cy - sy * 1.2, 41.2], [cx - sx * 1.2, cy - sy * 1.2, 51.2], detail ? 0.07 : 0.1, detail ? 0.05 : 0.09, detail ? 6 : 4)
  }

  // ===== the machine hall =============================================================
  const FY = -47.3, BY = -26.7, HX = 7.2, EV = 9.2, RD = 12.6
  /** A thick stepped gable; back side and edges closed. */
  function gable(F: Face, holes: XY[][], dep: number) {
    const out: XY[] = [[-HX, 0], [HX, 0], [HX, 9.75], [3.1, 11.2], [3.1, 13.1], [-3.1, 13.1], [-3.1, 11.2], [-HX, 9.75]], T = 0.5
    pierced(brick, F, out, holes, dep)
    flat(brick, F, [[-HX, 8.6], [HX, 8.6], ...out.slice(2)], -T, -1)
    out.forEach((p: XY, i: number) => { const q = out[(i + 1) % out.length]; if (i === 0) return; poly(brick, [F.P(...p, -T), F.P(...q, -T), F.P(...q, 0), F.P(...p, 0)], [F.t[0] * (q[1] - p[1]), F.t[1] * (q[1] - p[1]), -(q[0] - p[0])]) })
    for (const g of [-1, 1]) {
      const sk = detail ? 'b' : 'tb'
      // coping, the string that runs up under it, corner pier, raised pier
      plate(stone, F, [[g * (HX + 0.1), 9.68], [g * 3.1, 11.13], [g * 3.1, 11.42], [g * (HX + 0.1), 9.97]], -T - 0.1, 0.16, true)
      if (detail) plate(stone, F, [[g * HX, 8.35], [g * 3.05, 9.82], [g * 3.05, 10.05], [g * HX, 8.58]], 0, 0.14)
      const c = g * 6.95
      fbox(brick, F, c - 0.45, c + 0.45, 0, 10.1, -T - 0.05, 0.3, sk); fbox(stone, F, c - 0.55, c + 0.55, 10.1, 10.32, -T - 0.15, 0.4, '')
      const r = g * 2.6
      fbox(brick, F, r - 0.55, r + 0.55, 8.5, 13.45, -T - 0.05, 0.36, ''); fbox(stone, F, r - 0.68, r + 0.68, 13.45, 13.7, -T - 0.18, 0.5, '')
      if (detail) fbox(stone, F, r - 0.68, r + 0.68, 8.28, 8.52, 0, 0.5); if (detail) fbox(stone, F, r - 0.3, r + 0.3, 7.7, 8.28, 0, 0.3)
    }
    fbox(stone, F, -2.05, 2.05, 13.1, 13.28, -T - 0.1, 0.12, '')
  }
  const SEf = flush([0, -1], 0, FY), NWf = flush([0, 1], 0, BY)
  const HW = [-5.0, 5.0].map((s: number) => seg(s, 2.2, 3.2, 6.0, 6.4)), gate = seg(0, 2.9, 0.1, 5.7, 6.3), ring = (r: number): XY[] => Array.from({ length: detail ? 16 : 10 }, (_: unknown, i: number) => [r * Math.cos((2 * Math.PI * i) / (detail ? 16 : 10)), 10.2 + r * Math.sin((2 * Math.PI * i) / (detail ? 16 : 10))] as XY)
  gable(SEf, [...HW, gate, ring(0.85)], 0.3)
  flat(brick, SEf, ring(0.85), -0.3)
  if (detail) { const A = ring(0.85), B = ring(1.12); A.forEach((p: XY, i: number) => { const j = (i + 1) % A.length; poly(stone, [p, A[j], B[j], B[i]].map(([s, h]: XY) => SEf.P(s, h, 0.06)), SEf.N) }) }
  gable(NWf, [], 0)
  for (const [i, s] of [-5.0, 5.0].entries()) {
    flat(win, SEf, HW[i], -0.3); const w = 1.1
    if (detail) {
      const z0 = 3.2, z1 = 6.0, a = -0.3, b = -0.18
      fbox(pale, SEf, s - w, s - w + 0.16, z0, z1, a, b, 'klbt'); fbox(pale, SEf, s + w - 0.16, s + w, z0, z1, a, b, 'krbt'); fbox(pale, SEf, s - w + 0.16, s + w - 0.16, z0, z0 + 0.16, a, b, 'klrb'); fbox(pale, SEf, s - 0.11, s + 0.11, z0, z1, a, b, 'ktb'); fbox(pale, SEf, s - w, s + w, 5.0, 5.22, a, b + 0.03, 'klr')
      plate(pale, SEf, [[s - w, 5.95], [s + w, 5.95], ...seg(s, 2.2, 5.95, 6.0, 6.4).slice(2)], a, b)
      for (const g of [-1, 1]) { const m = s + g * 0.52; fbox(pale, SEf, m - 0.04, m + 0.04, z0, z1, a, a + 0.07, 'ktb') } for (const z of [3.95, 4.5, 5.6]) flat(pale, SEf, rect(s - w + 0.1, s + w - 0.1, z - 0.04, z + 0.04), a + 0.05)
    } else { flat(pale, SEf, rect(s - 0.13, s + 0.13, 3.2, 6.2), -0.23); flat(pale, SEf, rect(s - w, s + w, 4.95, 5.2), -0.22); for (const g of [-1, 1]) flat(pale, SEf, rect(s + g * (w - 0.09) - 0.09, s + g * (w - 0.09) + 0.09, 3.2, 6.0), -0.23) }
    fbox(stone, SEf, s - 1.25, s + 1.25, 2.95, 3.2, 0, 0.14)
  }
  flat(win, SEf, gate, -0.3); flat(pale, SEf, rect(-1.45, 1.45, 0.1, 2.9), -0.23)
  if (detail) { for (const g of [-1, 1]) fbox(stone, SEf, g * 1.32 - 0.13, g * 1.32 + 0.13, 0.1, 5.7, -0.3, 0.05, 'kb'); plate(stone, SEf, [[-1.45, 5.35], [1.45, 5.35], ...seg(0, 2.9, 5.35, 5.7, 6.3).slice(2)], -0.3, -0.05); for (let i = 1; i < 6; i++) { const x = -1.2 + i * 0.4; flat(pale, SEf, rect(x - 0.035, x + 0.035, 2.9, 5.35), -0.25) } for (let i = 1; i < 5; i++) { const z = 2.9 + i * 0.49; flat(pale, SEf, rect(-1.2, 1.2, z - 0.035, z + 0.035), -0.245) } fbox(dark, SEf, -0.03, 0.03, 0.1, 2.9, -0.23, -0.19, 'kb') }
  else { flat(stone, SEf, seg(0, 2.9, 5.3, 5.7, 6.3), -0.22); for (const x of [-0.5, 0.5]) flat(pale, SEf, rect(x - 0.07, x + 0.07, 2.9, 5.3), -0.22) }
  for (const g of [-1, 1]) pier(SEf, g * 2.35, 1.1, 0, 5.0, 0.4, 5.6)
  for (const [a, b] of [[-6.5, -2.9], [2.9, 6.5]]) ledge(SEf, a, b, 1.95, 2.25, 0.16)
  // side walls and the tiled roof
  const len = FY + 0.25, b0 = BY - 0.25
  for (const g of [-1, 1]) {
    const F = flush([g, 0], g * HX, 0), s = (y: number) => y * g, r: XY[] = rect(Math.min(s(len), s(b0)), Math.max(s(len), s(b0)), 0, EV)
    const blind = g < 0 ? [0, 1, 2, 3, 4].map((i: number) => seg(s(-44.9 + i * 3.95), 2.5, 6.2, 7.4, 7.9)) : []
    pierced(brick, F, r, detail ? blind : [], 0.25); if (detail) for (const b of blind) flat(brick, F, b, -0.25)
    fbox(stone, F, r[0][0], r[1][0], EV - 0.42, EV - 0.08, 0, 0.25, detail ? 'k' : 'klr')
    const ya = CY + FY + 0.45, yb = CY + BY - 0.45, x0 = CX + g * (HX + 0.4), q: V3[] = [[x0, ya, EV], [x0, yb, EV], [CX, yb, RD], [CX, ya, RD]]
    poly(dark, q, [g, 0, 2]); poly(dark, [[x0, ya, EV], [x0, yb, EV], [CX + g * (HX - 0.05), yb, EV - 0.1], [CX + g * (HX - 0.05), ya, EV - 0.1]], [0, 0, -1])
    if (detail) {
      // pan-tile rolls down the slope, and the rooflights
      const n = 26; for (let i = 1; i < n; i++) { const y = ya + ((yb - ya) * i) / n; poly(dark, [[x0, y - 0.09, EV], [x0, y, EV + 0.09], [CX, y, RD + 0.09], [CX, y - 0.09, RD]], [0, -1, 1]); poly(dark, [[x0, y + 0.09, EV], [x0, y, EV + 0.09], [CX, y, RD + 0.09], [CX, y + 0.09, RD]], [0, 1, 1]); poly(dark, [[x0, y - 0.09, EV], [x0, y + 0.09, EV], [x0, y, EV + 0.09]], [g, 0, 0]) }
      limb(dark, [CX, ya, RD + 0.06], [CX, yb, RD + 0.06], 0.13, 0.13, 6)
      for (const y of [-41.5, -33.5]) { const f = 0.42, z = (k: number) => RD + (EV - RD) * k, X = (k: number) => CX + g * (HX + 0.4) * k, c = [[f, y - 0.35], [f + 0.13, y - 0.35], [f + 0.13, y + 0.35], [f, y + 0.35]], up = c.map(([k, yy]: number[]) => [X(k), CY + yy, z(k) + 0.17] as V3), lo = c.map(([k, yy]: number[]) => [X(k), CY + yy, z(k)] as V3); poly(pale, up, [g, 0, 2]); up.forEach((p: V3, i: number) => { const j = (i + 1) % 4, m = [(p[0] + up[j][0]) / 2 - (up[0][0] + up[2][0]) / 2, (p[1] + up[j][1]) / 2 - (up[0][1] + up[2][1]) / 2]; poly(pale, [p, up[j], lo[j], lo[i]], [m[0], m[1], 0]) }) }
    }
  }
  /** A flat-roofed or lean-to block from a plan polygon (tower axes), one roof height per corner. */
  function block(plan0: [number, number, number][], edge: (x: number, y: number) => boolean = () => true) {
    const area = plan0.reduce((s: number, p: [number, number, number], i: number) => { const q = plan0[(i + 1) % plan0.length]; return s + p[0] * q[1] - q[0] * p[1] }, 0), plan = area > 0 ? plan0 : [...plan0].reverse()
    const F: Face[] = plan.map((p: [number, number, number], i: number) => { const q = plan[(i + 1) % plan.length]; return face([CX + p[0], CY + p[1]], [CX + q[0], CY + q[1]]) })
    F.forEach((f: Face, i: number) => { const za = plan[i][2], zb = plan[(i + 1) % plan.length][2]; poly(brick, [f.P(0, 0), f.P(f.L, 0), f.P(f.L, zb), f.P(0, za)], f.N); const mx = (plan[i][0] + plan[(i + 1) % plan.length][0]) / 2, my = (plan[i][1] + plan[(i + 1) % plan.length][1]) / 2; if (Math.abs(mx) > HX && edge(mx, my)) fbox0(f, za, zb) })
    function fbox0(f: Face, za: number, zb: number) { // a thin roof edge
      if (!detail) { const ea = f.a[0] > CX + 13.3 ? 0.06 : 0, eb = f.b[0] > CX + 13.3 ? 0.06 : 0; poly(pale, [f.P(-ea, za - 0.2, 0.06), f.P(f.L + eb, zb - 0.2, 0.06), f.P(f.L + eb, zb, 0.06), f.P(-ea, za, 0.06)], f.N); if (Math.abs(f.N[1]) > 0.9) poly(pale, [f.P(-ea, za, 0), f.P(f.L + eb, zb, 0), f.P(f.L + eb, zb, 0.06), f.P(-ea, za, 0.06)], [0, 0, 1]); return }
      const q = (s: number, z: number, d: number) => f.P(s, z, d), a = -0.05, b = f.L + 0.05
      poly(pale, [q(a, za - 0.02, 0.1), q(b, zb - 0.02, 0.1), q(b, zb + 0.18, 0.1), q(a, za + 0.18, 0.1)], f.N); poly(pale, [q(a, za + 0.18, 0.1), q(b, zb + 0.18, 0.1), q(b, zb + 0.18, -0.25), q(a, za + 0.18, -0.25)], [0, 0, 1]); poly(pale, [q(a, za - 0.02, 0.1), q(b, zb - 0.02, 0.1), q(b, zb - 0.02, 0), q(a, za - 0.02, 0)], [0, 0, -1]); poly(pale, [q(a, za + 0.18, -0.25), q(b, zb + 0.18, -0.25), q(b, zb - 0.02, -0.25), q(a, za - 0.02, -0.25)], [-f.N[0], -f.N[1], 0])
      for (const [s, z, k] of [[a, za, -1], [b, zb, 1]]) poly(pale, [q(s, z - 0.02, 0), q(s, z - 0.02, 0.1), q(s, z + 0.18, 0.1), q(s, z + 0.18, -0.25), q(s, z - 0.02, -0.25)], [f.t[0] * k, f.t[1] * k, 0])
    }
    const z = (x: number, y: number) => (plan.find((p: [number, number, number]) => Math.hypot(CX + p[0] - x, CY + p[1] - y) < 1e-6) as [number, number, number])[2]
    for (const t of triangulate(plan.map((p: [number, number, number]) => [CX + p[0], CY + p[1]] as XY))) poly(stone, t.map(([x, y]: XY) => [x, y, z(x, y)] as V3), [0, 0, 1])
    return F
  }
  // the long lean-to on the north-east side
  const NEF = block([[HX - 0.02, -46.9, 7.3], [13.4, -46.9, 5.7], [13.4, -27.1, 5.7], [HX - 0.02, -27.1, 7.3]])
  {
    const F = NEF[1], bays = 5, w = F.L / bays
    if (detail) for (let i = 0; i <= bays; i++) { const s = Math.min(F.L - 0.3, Math.max(0.3, i * w)); fbox(brick, F, s - 0.3, s + 0.3, 0, 5.55, 0, 0.18) }
    for (let i = 0; i < bays; i++) { const s = (i + 0.5) * w, door = i === 1 || i === 4; if (door) { flat(pale, F, rect(s - 0.6, s + 0.6, 0.1, 2.6), 0.07); if (detail) K.surround(stone, F, { s, w: 1.2, h0: 0.1, h1: 2.6 }, 0.1, 0.12) } else for (const x of [-0.75, 0.75]) { flat(win, F, rect(s + x - 0.42, s + x + 0.42, 1.9, 3.9), 0.07); if (detail) { K.surround(stone, F, { s: s + x, w: 0.84, h0: 1.9, h1: 3.9 }, 0.1, 0.12); fbox(pale, F, s + x - 0.03, s + x + 0.03, 1.9, 3.9, 0.07, 0.11, 'ktb'); flat(pale, F, rect(s + x - 0.42, s + x + 0.42, 3.1, 3.18), 0.115) } } }
    const D = NEF[0] // street end: a white door and a small brick frieze
    flat(pale, D, rect(4.0, 5.1, 0.1, 2.5), 0.07); if (detail) { K.surround(stone, D, { s: 4.55, w: 1.1, h0: 0.1, h1: 2.5 }, 0.1, 0.12); fbox(brick, D, 0.3, 6.0, 4.75, 4.95, 0, 0.14); for (let i = 0; i < 12; i++) fbox(brick, D, 0.45 + i * 0.48, 0.67 + i * 0.48, 4.4, 4.75, 0, 0.12, 'kt') }
    if (detail) fbox(brick, D, 5.7, 6.25, 0, 5.62, 0, 0.18)
  }
  // the low annexe on the other side, and the taller block behind it
  const SWF = block([[-HX + 0.02, -36.9, 5.6], [-12.95, -36.9, 4.7], [-12.95, -46.8, 4.7], [-HX + 0.02, -46.8, 5.6]], (_x: number, y: number) => y < -37)
  for (const F of SWF) { if (F.o[1] < -0.9) { const s = F.L - 3.4; flat(pale, F, rect(s - 0.5, s + 0.5, 0.1, 2.5), 0.07); if (detail) K.surround(stone, F, { s, w: 1.0, h0: 0.1, h1: 2.5 }, 0.1, 0.12) } else if (F.o[0] < -0.9) for (const [s, a, b, door] of [[7.9, 0.1, 2.6, 1], [5.4, 1.4, 3.1, 0], [3.0, 1.4, 3.1, 0]]) { flat(door ? pale : win, F, rect(s - 0.5, s + 0.5, a, b), 0.07); if (detail) K.surround(stone, F, { s, w: 1.0, h0: a, h1: b }, 0.1, 0.12) } }
  block([[-HX + 0.02, -31.4, 7.7], [-13.0, -31.4, 7.7], [-13.0, -36.92, 7.7], [-HX + 0.02, -36.92, 7.7]])
  // the curved link to the south turret: a low outer aisle round a higher drum
  const OUT: XY[] = [[-17.0, -17.3], [-17.0, -20.2], [-16.5, -22.7], [-15.4, -25.2], [-13.9, -27.3], [-13.0, -28.3], [-13.0, -31.38]]
  block([...OUT.map(([x, y]: XY) => [x, y, 5.6] as [number, number, number]), [-HX + 0.02, -31.38, 5.6], [-HX + 0.02, -27.0, 5.6], [-3.5, -26.95, 5.6], [-10.9, -16.9, 5.6]], (x: number, y: number) => x < -12.9 && y < -17.4)
  {
    const RI: XY[] = [[-14.5, -17.0], [-14.75, -19.4], [-14.7, -22.1], [-13.7, -24.6], [-11.8, -26.4], [-9.9, -27.4], [-HX + 0.02, -27.7]], full: XY[] = orient([...RI, [-HX + 0.02, -26.95], [-3.35, -26.95], [-10.8, -16.85]], true)
    const c: XY = [-9.5, -21.5], ins = full.map(([x, y]: XY) => { const l = Math.hypot(x - c[0], y - c[1]); return [x + ((c[0] - x) / l) * 0.45, y + ((c[1] - y) / l) * 0.45] as XY })
    const v = (p: XY, z: number): V3 => [CX + p[0], CY + p[1], z]
    full.forEach((p: XY, i: number) => {
      const q = full[(i + 1) % full.length], a = ins[i], b = ins[(i + 1) % full.length], n: V3 = [q[1] - p[1], -(q[0] - p[0]), 0]
      poly(brick, [v(p, 0), v(q, 0), v(q, 7.5), v(p, 7.5)], n); poly(stone, [v(p, 7.5), v(q, 7.5), v(b, 7.5), v(a, 7.5)], [0, 0, 1]); poly(brick, [v(a, 6.5), v(b, 6.5), v(b, 7.5), v(a, 7.5)], [-n[0], -n[1], 0])
    })
    for (const t of triangulate(ins)) poly(stone, t.map((p: XY) => v(p, 6.6)), [0, 0, 1])
  }
  void crossP

  const S = (part: Part, material: MaterialSpec) => ({ part, material })
  return [S(brick, finish('brick', 0xa87558)), S(stone, finish('sandstone', 0x8a7d66)), S(win, PALETTE.window), S(ochre, finish('ochre-frame', 0xc69866)), S(pale, finish('zinc-concrete', 0xb9b6ab)), S(dark, finish('red-brown', 0x744d43))]
}
if (import.meta.main) await save('bremen-umgedrehte-kommode', build)
