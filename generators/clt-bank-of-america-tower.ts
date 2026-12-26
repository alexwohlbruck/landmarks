/**
 * Bank of America Tower (Legacy Union, 620 S Tryon St, 2019, Goldman Sachs /
 * Lincoln Harris; Gensler with LS3P), Charlotte — original procedural
 * geometry, CC0-1.0.
 * bun generators/clt-bank-of-america-tower.ts
 *
 * Not the 1992 Bank of America Corporate Center (bank-of-america-corporate-
 * center.ts); this is the 33-storey tower of 2019 at the head of Legacy Union.
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor (the
 * centroid of the OSM outline way/715062087) on the lowest ground. Placed at
 * bearing 49.7, so the tower's faces, square to Uptown's grid, are square to
 * this frame: +x faces South Tryon Street (south-east), +y faces north-east.
 *
 * Identity, in order:
 *  - the tall glass pyramid on top, lit white after dark (so it is neon), its
 *    diagonal lattice ending in an open tip, on a pale louvred skirt that
 *    rises out of a stepped cream parapet;
 *  - "BANK OF AMERICA" and the flag on all four sides of that parapet;
 *  - the tiered cream tower: a base with two heavy cornices, a tall shaft of
 *    cream piers and blue glass strips, a big cornice and setback about two
 *    thirds up, then a narrower top tier under the crown, each cornice over a
 *    row of square windows with crossed bars;
 *  - the deep blue glass notches at every corner, stepping in twice.
 *
 * Heights (reworked December 2026; the first version had the parapet at 180 m
 * and a 12.6 m pyramid, which was wrong)
 *  - Crown MEASURED by one joint fit of five cameras to a shared crown: the
 *    photos marked [fit] below, by three photographers, from the north and
 *    the south, with their EXIF focal lengths; 1-3 px residuals. Apex 30.2 m
 *    (+/-0.6) above the parapet, foot of the glass 9.9 m (+/-0.5) above it,
 *    glass 20.4 m high (+/-0.6) on a 26.4 m square (+/-0.8), faces at 57
 *    degrees (+/-1.5). Fitted alone, the three northern photos give 21.0
 *    (+/-1.3) m and 57.6 degrees and the two southern 21.0 (+/-0.7) and 56.9.
 *    The foot of the glass is in plain view in "Legacy Union September 2023".
 *  - Plan of the pyramid: NC OneMap orthophotos (2016-2019 and 2020-2023
 *    services) show the glass 27.4 m square (tall roofs read a few per cent
 *    large there), its top 9 m open lattice, and a 34 m skirt, which is OSM's
 *    way/1351689080. OSM's 160 m parapet and 30 m roof agree with the fit.
 *  - The published 632 ft / 192.6 m (CTBUH, via Wikipedia "List of tallest
 *    buildings in Charlotte") is the TIP. With 3DEP ground heights under two
 *    of the fitted cameras the tip comes out at 412.8 and 417.2 m above sea
 *    level; the FAA Digital Obstacle File (obstacle 37-116416, public domain,
 *    https://www.faa.gov/air_traffic/flight_info/aeronav/digital_products/dof/)
 *    has 1,360 ft / 414.5 m; the map's lowest ground plus 192.6 m is 416.9.
 *    Were 192.6 m the parapet, the tip would stand 30 m above the FAA height.
 *    So the parapet is at 162.4 m.
 *  - Cornices TRIANGULATED from the three northern cameras (+/-1.5 m):
 *    setback 126.3, upper base cornice 46.5, lower base cornice 24.
 *
 * Signs (the exception in STYLE.md "Famous signs": the user asked for the
 * buildings' own name signs to be lettered)
 *  - "BANK OF AMERICA" with the flag, on all four faces: south-west and
 *    south-east in the 2019 and 2021 photos, north-east and north-west in the
 *    2023 ones. MEASURED on the north-west face: 18.6 m long, 1.25 m capitals
 *    at 158.95 m, flag 1.85 m high. Letters and flag traced from "Legacy Union
 *    April 2023.jpg", rectified, checked on "Legacy Union September 2023".
 *    Navy and red by day; white at night ("Legacy Union November 2022"): the
 *    navy strokes have a thin `lamp` face, which the map draws only at night,
 *    and the red stripes a lit pale rim (they are white too in reality).
 *  - "BANK OF AMERICA TOWER" over the doors on the north-west and South Tryon
 *    sides, 11.4 m long, 0.83 m capitals, unlit.
 *
 * Other evidence
 *  - OSM: outline way/715062087 (height 193, 33 levels), parts
 *    way/1351689077, way/1351689080, way/1409111132, way/1409111131,
 *    way/1413181399, way/1413181400: the plan.
 *  - Lidar: USGS_LPC_NC_Phase4_Mecklenburg_2016 (flown 2016-17) predates the
 *    tower, and no newer survey is public.
 *  - Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 *    "Bank of America Tower December 2023.jpg" [fit], "Legacy Union September
 *    2023.jpg" [fit], "Legacy Union November 2022.jpg" [fit, night], "Legacy
 *    Union April 2023.jpg", "Bank of America Tower South Tryon plaza December
 *    2023.jpg", "Bank of America Tower May 2021.jpg" (City Dweller 2, CC BY-SA
 *    4.0); "Bank of America Tower Charlotte.jpg" [fit] (Jt12081988, CC BY-SA
 *    4.0); "Charlotte Skyline during the morning.jpg" [fit] (Bruce Emmerling,
 *    CC BY-SA 4.0). No commercial imagery. No look-only sources were used.
 *
 * Colours, for six materials: the skirt, roofs and lattice bars share the
 * precast (the skirt is a beige grey by day, and softly lit at night).
 *
 * Doubts: the top tier's PLAN is kept as first approved, 42.8 x 50.6 m with
 * 15.2 m sign faces on the short sides; the orthophotos and the fit show about
 * 46.4 x 52 m and 20.2 m. So the signs on those two faces are drawn at 0.76 of
 * their size, and the skirt's corners are cut back to 26.6 m, because that
 * tier's notches leave them no roof to stand on. The Tryon side's wider lower shaft (OSM, to 124 m) is
 * kept too. Estimated: the doorways' bays, the skirt's courses. Left out:
 * mullions, lamps, the skybridge to the garage.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, inset, onWall, panel, save, walls, type XY } from './chi-aon-center'
import { saveDetail } from './clt-honeywell-tower'
import { Pen, strokes, type Pt } from './lettering'

const BEARING = 49.7
const ANCHOR: [number, number] = [35.2236852, -80.8499841]
/** The tower's centre, from the anchor (OSM's shaft is centred here). */
const C: XY = [2.9, 0.95]

// ---------------------------------------------------------------------------
// Plans. One quadrant's stepped corner, mirrored; the +x half may differ.

type Corner = { X: number; Y: number; a: number; x2: number; y2: number; y3: number }
type Kind = 'face' | 'glass' | 'return'
type Edge = { a: XY; b: XY; kind: Kind }

/** A counter-clockwise ring with its edges tagged, from the +x and -x corners. */
function plan(e: Corner, w: Corner): Edge[] {
  const q1: XY[] = [[e.X, e.y3], [e.x2, e.y3], [e.x2, e.y2], [e.a, e.y2], [e.a, e.Y]]
  const q2: XY[] = [[-w.a, w.Y], [-w.a, w.y2], [-w.x2, w.y2], [-w.x2, w.y3], [-w.X, w.y3]]
  const q3: XY[] = q2.map(([x, y]) => [x, -y] as XY).reverse()
  const q4: XY[] = q1.map(([x, y]) => [x, -y] as XY).reverse()
  const pts = [...q1, ...q2, ...q3, ...q4].map(([x, y]) => [x + C[0], y + C[1]] as XY)
  // Per quadrant the edges run: return, glass, glass, return, then a face.
  const k1: Kind[] = ['return', 'glass', 'glass', 'return', 'face']
  const k2: Kind[] = ['return', 'glass', 'glass', 'return', 'face']
  const kinds = [...k1, ...k2, ...k1, ...k2]
  return pts.map((a, i) => ({ a, b: pts[(i + 1) % pts.length], kind: kinds[i] }))
}
const ring = (E: Edge[]) => E.map((e) => e.a)

const LOW_W: Corner = { X: 23.2, Y: 26.85, a: 10.2, x2: 17.3, y2: 24.0, y3: 17.5 }
// OSM's 124 m part widens the Tryon side and shallows its notches.
const LOW_E: Corner = { X: 25.8, Y: 26.85, a: 15.4, x2: 24.2, y2: 25.05, y3: 17.5 }
const UP: Corner = { X: 21.4, Y: 25.3, a: 7.6, x2: 13.8, y2: 20.6, y3: 13.4 }

const LOW = plan(LOW_E, LOW_W)
const HIGH = plan(UP, UP)

// Heights (measured; see header).
const PODIUM = 24, BASE = 46.5, SETBACK = 126.3, LEDGE = 158.4, ROOF = 162.4, GLASS = 172.3, TIP = 192.6

// ---------------------------------------------------------------------------
// Lettering, in cap heights: centre-lines, traced from the rectified photo.

const LETTER: Record<string, (p: Pen, d: boolean) => void> = {
  B: (p, d) => { p.moveTo([0.08, 0.5]).lineTo([0.32, 0.5]).arc([0.32, 0.71], Math.PI * 0.99, d ? 6 : 3).lineTo([0.08, 0.92]).lineTo([0.08, 0.08]).lineTo([0.34, 0.08]).arc([0.34, 0.29], Math.PI * 0.99, d ? 6 : 3) },
  A: (p) => { p.moveTo([0.05, 0]).lineTo([0.35, 0.95]).lineTo([0.65, 0]); p.moveTo([0.16, 0.3]).lineTo([0.54, 0.3]) },
  N: (p) => { p.moveTo([0.08, 0]).lineTo([0.08, 0.94]).lineTo([0.55, 0.06]).lineTo([0.55, 1]) },
  K: (p) => { p.moveTo([0.08, 0]).lineTo([0.08, 1]); p.moveTo([0.5, 1]).lineTo([0.14, 0.52]).lineTo([0.54, 0]) },
  O: (p, d) => { p.circle([0.42, 0.5], 0.35, 0.43, d ? 18 : 10) },
  F: (p) => { p.moveTo([0.46, 0.92]).lineTo([0.08, 0.92]).lineTo([0.08, 0]); p.moveTo([0.08, 0.5]).lineTo([0.4, 0.5]) },
  M: (p) => { p.moveTo([0.05, 0]).lineTo([0.14, 0.95]).lineTo([0.42, 0.2]).lineTo([0.7, 0.95]).lineTo([0.79, 0]) },
  E: (p) => { p.moveTo([0.48, 0.92]).lineTo([0.08, 0.92]).lineTo([0.08, 0.08]).lineTo([0.49, 0.08]); p.moveTo([0.08, 0.51]).lineTo([0.42, 0.51]) },
  R: (p, d) => { p.moveTo([0.08, 0]).lineTo([0.08, 0.92]).lineTo([0.3, 0.92]).arc([0.3, 0.69], -Math.PI * 0.99, d ? 6 : 3).lineTo([0.08, 0.46]); p.moveTo([0.28, 0.46]).lineTo([0.54, 0]) },
  I: (p) => { p.moveTo([0.08, 0]).lineTo([0.08, 1]) },
  C: (p, d) => { p.moveTo([0.62, 0.84]).cubicTo([0.36, 1.04], [0.07, 0.86], [0.07, 0.5], d ? 6 : 4).cubicTo([0.07, 0.14], [0.36, -0.04], [0.62, 0.16], d ? 6 : 4) },
  T: (p) => { p.moveTo([0, 0.92]).lineTo([0.56, 0.92]); p.moveTo([0.28, 0.92]).lineTo([0.28, 0]) },
  W: (p) => { p.moveTo([0, 1]).lineTo([0.2, 0.06]).lineTo([0.42, 0.9]).lineTo([0.64, 0.06]).lineTo([0.84, 1]) },
}
/** Each letter's left edge on the crown sign, and on the sign over the doors. */
const CROWN = { text: 'BANKOFAMERICA', at: [0, 0.82, 1.82, 2.85, 3.92, 4.98, 5.82, 6.86, 8.0, 8.84, 9.66, 10.02, 10.82], end: 14.45 }
const DOOR = { text: 'BANKOFAMERICATOWER', at: [0, 0.68, 1.52, 2.32, 3.3, 4.24, 5.02, 5.82, 6.82, 7.52, 8.2, 8.52, 9.26, 10.32, 10.98, 11.86, 12.76, 13.42], end: 13.96 }
/** The flag's stripes: two blue ones that run on in red, two red ones. */
const wave = (a: Pt, b: Pt, k = 0.1): Pt[] => new Pen().moveTo(a).quadTo([(a[0] + b[0]) / 2 - k, (a[1] + b[1]) / 2 + k], b, 4).paths[0]
const FLAG_BLUE = [wave([11.9, 0.76], [12.78, 1.3], 0.06), wave([12.24, 0.45], [13.0, 0.98], 0.06)]
const FLAG_RED = [wave([12.84, 1.33], [13.42, 1.45], 0.04), wave([13.06, 1.02], [13.8, 1.24], 0.05), wave([12.6, 0.2], [14.12, 0.92]), wave([12.96, -0.08], [14.45, 0.6])]

// ---------------------------------------------------------------------------

/** Storey groups of about `h` from z0 to z1, `gap` of spandrel between. */
function groups(z0: number, z1: number, h: number, gap: number): [number, number][] {
  const n = Math.max(1, Math.round((z1 - z0) / h)), g = (z1 - z0) / n
  return Array.from({ length: n }, (_, i) => [z0 + i * g + gap / 2, z0 + (i + 1) * g - gap / 2] as [number, number])
}
/** Strokes as flat strips facing the reader, each run on a little to fill the joints. */
function flat(part: Part, paths: Pt[][], width: number, place: (u: number, v: number, w: number) => V3) {
  for (const path of paths) for (let i = 1; i < path.length; i++) {
    const [a, b] = [path[i - 1], path[i]], l = Math.hypot(b[0] - a[0], b[1] - a[1])
    const u: Pt = [(b[0] - a[0]) / l, (b[1] - a[1]) / l], h = width / 2, x0 = i > 1 ? h * 0.4 : 0, x1 = i < path.length - 1 ? h * 0.4 : 0
    const q = (p: Pt, along: number, side: number) => place(p[0] + u[0] * along - u[1] * side, p[1] + u[1] * along + u[0] * side, 0)
    part.quad(q(a, -x0, -h), q(b, x1, -h), q(b, x1, h), q(a, -x0, h))
  }
}
const len = (e: Edge) => Math.hypot(e.b[0] - e.a[0], e.b[1] - e.a[1])

function build(detail: boolean) {
  const stone = new Part(), win = new Part(), crown = new Part(), navy = new Part(), red = new Part(), lamp = new Part()

  /** Window panels in `n` bays across an edge, with `pier` of stone between, over the given rows; `cross` bars them. */
  const bays = (e: Edge, n: number, pier: number, rows: [number, number][], end = pier, cross = false) => {
    const L = len(e), w = (L - 2 * end - (n - 1) * pier) / n, { P } = onWall(e.a, e.b)
    if (w < 1) return
    for (let k = 0; k < n; k++) {
      const s0 = end + k * (w + pier)
      for (const [z0, z1] of rows) {
        panel(win, e.a, e.b, s0, s0 + w, z0, z1, 0.05)
        if (!detail) continue
        if (!cross) { if (z1 - z0 > 2.5) panel(stone, e.a, e.b, s0 + w / 2 - 0.06, s0 + w / 2 + 0.06, z0, z1, 0.08); continue }
        strokes(stone, [[[s0, z0], [s0 + w, z1]], [[s0, z1], [s0 + w, z0]], [[s0 + w / 2, z0], [s0 + w / 2, z1]]], { width: 0.14, depth: 0.05, place: (u, v, o) => P(u, v, 0.05 + o) })
      }
    }
  }
  const STOREY = detail ? 4.15 : 12.5, GAP = detail ? 0.45 : 1.3

  /** One tier of glass strips over [z0, z1], and the row of square windows over them, in [q0, q1]. */
  const tier = (E: Edge[], z0: number, z1: number, q0: number, q1: number, count: (e: Edge) => number) => {
    walls(stone, ring(E), z0, q1 + 0.6)
    const rows = groups(z0, z1, STOREY, GAP), notch = rows.map(([a, b]) => [a - GAP * 0.28, b + GAP * 0.28] as [number, number])
    for (const e of E) {
      if (e.kind === 'face') {
        const n = count(e), end = n === 3 && len(e) > 20 ? 5.2 : 2.2, pier = n === 3 && len(e) < 20 ? 1.9 : 2.6
        bays(e, n, pier, rows, end)
        bays(e, n, pier, [[q0, q1]], end, end < 5) // a plain loggia on the long sides
        if (end > 5) for (const s of [0.4, len(e) - 4.2]) for (const [a, b] of [...notch, [q0, q1]] as [number, number][]) panel(win, e.a, e.b, s, s + 3.8, a, b, 0.05)
      } else if (e.kind === 'glass') bays(e, 1, 0, [...notch, [q0, q1]], 0.2)
    }
  }

  /** A projecting band round a ring: `out` proud, from z0 to z1, bevelled on top and stepped below in the detail model. */
  const cornice = (r: XY[], z0: number, z1: number, out: number) => {
    const o = inset(r, -out), t = inset(r, -out * 0.3), low = detail && z1 - z0 > 1.6 ? z0 + (z1 - z0) * 0.45 : z0
    if (low > z0) { const m = inset(r, -out * 0.5); walls(stone, m, z0, low); cap(stone, m, z0, false) }
    walls(stone, o, low, z1 - 0.4)
    walls(stone, o, z1 - 0.4, z1, t)
    cap(stone, o, low, false)
    // The top is a ring, so it never fights a roof capped at the same height.
    for (let i = 0; i < r.length; i++) {
      const j = (i + 1) % r.length
      stone.quad([t[i][0], t[i][1], z1], [t[j][0], t[j][1], z1], [r[j][0], r[j][1], z1], [r[i][0], r[i][1], z1])
    }
  }

  /** A sign centred on wall a-b, its baseline at z; `lit` at night or not. */
  const lettering = (a: XY, b: XY, sign: typeof CROWN, h: number, z: number, lit: boolean) => {
    const { L, P } = onWall(a, b), s0 = (L - sign.end * h) / 2
    const at = (o: number) => (u: number, v: number, w: number) => P(s0 + u * h, z + v * h, o + w)
    const word = new Pen()
    ;[...sign.text].forEach((c, i) => { const g = new Pen(); LETTER[c](g, detail); word.add(g, sign.at[i]) })
    // At night the letters' faces light up; the red stripes get a lit rim.
    const draw = (part: Part, paths: Pt[][], width: number) => {
      const rim = part === red
      if (detail) {
        strokes(part, paths, { width, depth: 0.12, place: at(rim ? 0.12 : 0.04) })
        if (rim) strokes(crown, paths, { width: width + 0.1, depth: 0.08, place: at(0.04) })
      } else { // flat faces: the sides are too thin to see from afar
        flat(part, paths, width, at(0.14))
        if (rim) flat(crown, paths, width + 0.1, at(0.08))
      }
      if (lit && !rim) flat(lamp, paths, width, at(0.18))
    }
    draw(navy, word.paths, 0.17)
    if (sign === CROWN) { draw(navy, FLAG_BLUE, 0.2); draw(red, FLAG_RED, 0.2) }
  }

  // --- Base: a full stone block (the notches start above its cornice), with
  // the podium wings on the long sides. Door halls, square windows, cornice;
  // then tall windows, square windows, cornice.
  {
    const box = (x0: number, y0: number, x1: number, y1: number, ch: number): XY[] =>
      ([[x0 + ch, y0], [x1 - ch, y0], [x1, y0 + ch], [x1, y1 - ch], [x1 - ch, y1], [x0 + ch, y1], [x0, y1 - ch], [x0, y0 + ch]] as XY[])
        .map(([x, y]) => [x + C[0], y + C[1]] as XY)
    const base = box(-LOW_W.X, -LOW_W.Y, LOW_E.X, LOW_W.Y, 0.6)
    const wings = [box(-28.6, -25.4, -LOW_W.X + 0.5, 25.4, 0.5), box(LOW_E.X - 0.5, -25.4, 28.9, 25.4, 0.5)]
    const faces = (Q: XY[]) => Q.map((a, i): Edge => ({ a, b: Q[(i + 1) % Q.length], kind: 'face' })).filter((e) => len(e) > 9)
    walls(stone, base, 0, BASE)
    cornice(base, PODIUM - 1.8, PODIUM, 0.5)
    cornice(base, BASE - 2.4, BASE, 1.1)
    cap(stone, base, BASE)
    for (const e of faces(base)) {
      const n = Math.round(len(e) / 6.6), short = Math.abs(e.b[1] - e.a[1]) < 1
      bays(e, n, 2.4, detail ? groups(PODIUM + 1.2, 38.6, 4.6, 0.4) : [[PODIUM + 1.4, 38.4]], 2.6)
      bays(e, n, 2.4, [[40.2, 43.2]], 2.6, true)
      if (short) { bays(e, n, 2.4, [[17.8, 21]], 2.6, true); bays(e, n, 2.4, [[5, 14.4]], 2.6) }
    }
    for (const w of wings) {
      walls(stone, w, 0, PODIUM)
      cornice(w, PODIUM - 1.8, PODIUM, 0.5)
      cap(stone, inset(w, -0.15), PODIUM)
      const e = faces(w).find((f) => (f.a[0] - C[0]) * (w === wings[0] ? -1 : 1) > 27)!, { L } = onWall(e.a, e.b)
      bays(e, 7, 2.6, [[17.8, 21]], 2.8, true)
      // the door hall: four tall openings between piers under a grey lintel, 27 m wide
      const mid = 13.5, s0 = L / 2 - mid
      for (let k = 0; k < 4; k++) panel(win, e.a, e.b, s0 + 0.4 + k * 6.75, s0 + 6.35 + k * 6.75, 3.9, 13.6, 0.05)
      panel(stone, e.a, e.b, s0 - 0.4, s0 + 2 * mid + 0.4, 13.7, 14.5, 0.12)
      for (const s of [3, L - 9.4]) panel(win, e.a, e.b, s, s + 6.4, 5, 13.6, 0.05)
      lettering(e.a, e.b, DOOR, 0.83, 15.3, false)
    }
  }

  // --- Shaft and top tier, each under its row of square windows and a cornice.
  tier(LOW, BASE, 118.6, 119.6, 122.6, () => 5)
  walls(stone, ring(LOW), 123.2, SETBACK)
  cornice(ring(LOW), SETBACK - 2.8, SETBACK, 1.3)
  cap(stone, ring(LOW), SETBACK)
  const top = ring(HIGH), inner = inset(top, 0.6)
  tier(HIGH, SETBACK, 150.6, 152.1, 154.9, () => 3)
  cornice(top, 150.9, 151.7, 0.35)
  walls(stone, top, 155.5, ROOF - 0.6)
  cornice(top, LEDGE - 2.2, LEDGE, 1.0)
  walls(stone, top, ROOF - 0.6, ROOF, inset(top, 0.1))
  for (let i = 0; i < top.length; i++) { // the coping
    const j = (i + 1) % top.length, o = inset(top, 0.1)
    stone.quad([...o[i], ROOF], [...o[j], ROOF], [...inner[j], ROOF], [...inner[i], ROOF])
  }
  walls(stone, inner.slice().reverse(), ROOF - 1.8, ROOF)
  cap(stone, inner, ROOF - 1.8)
  for (const e of HIGH) if (e.kind === 'face') lettering(e.a, e.b, CROWN, Math.min(1.29, (len(e) - 1) / CROWN.end), 158.95, true)

  // --- The pyramid on its louvred skirt.
  {
    const H = 13.2, [cx, cy] = C, sq = (h: number): XY[] => [[cx - h, cy - h], [cx + h, cy - h], [cx + h, cy + h], [cx - h, cy + h]]
    // Four louvred slopes from 34 m square at the roof up to the glass. The
    // corners are cut to `K`, where the tier's notches leave them no roof.
    const courses = detail ? 7 : 3, z0 = ROOF - 1.8, K = 13.3, FOOT = 17
    const skirt = (h: number): XY[] => [[h, -K], [h, K], [K, K], [K, h], [-K, h], [-K, K], [-h, K], [-h, -K], [-K, -K], [-K, -h], [K, -h], [K, -K]].map(([x, y]) => [cx + x, cy + y] as XY)
    for (let k = 0; k < courses; k++) { // each course steps in from the one below
      const h = (q: number) => FOOT + ((K + 0.02 - FOOT) * q) / courses, a = z0 + (k * (GLASS - z0)) / courses, b = z0 + ((k + 1) * (GLASS - z0)) / courses
      walls(stone, skirt(h(k)), a, b, skirt(h(k + 0.6)))
      if (k === courses - 1) continue
      const r = skirt(h(k + 0.6)), t = skirt(h(k + 1))
      for (const i of [0, 3, 6, 9]) stone.quad([...r[i], b], [...r[i + 1], b], [...t[i + 1], b], [...t[i], b])
    }
    cap(stone, skirt(FOOT + ((K + 0.02 - FOOT) * (courses - 0.4)) / courses), GLASS)
    const OPEN = 2 / 3 // the glass stops here; the lattice runs on
    const at = (i: number, s: number, d: number, lift: number): V3 => {
      // s along face i's foot from its middle, d in from it, in plan metres
      const c = [[1, 0], [0, 1], [-1, 0], [0, -1]][i], n = [[0, -1], [1, 0], [0, 1], [-1, 0]][i], rise = (TIP - GLASS) / H, l = Math.hypot(rise, 1)
      const o = H - d + (lift * rise) / l
      return [cx + c[0] * s + n[0] * o, cy + c[1] * s + n[1] * o, GLASS + d * rise + lift / l]
    }
    for (let i = 0; i < 4; i++) {
      const D = H * OPEN, r = H - D
      crown.quad(at(i, -H, 0, 0), at(i, H, 0, 0), at(i, r, D, 0), at(i, -r, D, 0))
      if (!detail) crown.tri(at(i, -r, D, 0), at(i, r, D, 0), at(i, 0, H, 0))
      const bar = (s0: number, d0: number, s1: number, d1: number, w: number, free: boolean) => {
        const l = Math.hypot(s1 - s0, d1 - d0), px = (-(d1 - d0) / l) * w, pd = ((s1 - s0) / l) * w
        const q = [at(i, s0 - px, d0 - pd, 0.07), at(i, s1 - px, d1 - pd, 0.07), at(i, s1 + px, d1 + pd, 0.07), at(i, s0 + px, d0 + pd, 0.07)]
        stone.quad(q[0], q[1], q[2], q[3])
        if (free) stone.quad(q[3], q[2], q[1], q[0])
      }
      const w = detail ? 0.13 : 0.24
      for (let k = 0; k <= 6; k += detail ? 1 : 2) { // the lattice, six bays to a side
        const s = -H + (k * H) / 3, a = (H - s) / 2, b = (H + s) / 2
        for (const [m, dir] of [[a, 1], [b, -1]]) {
          if (m < 0.5 || m > H - 0.1) continue // the hips are drawn below
          const cut = detail ? Math.min(m, D) : m
          bar(s, 0, s + dir * cut, cut, w, false)
          if (m > cut) bar(s + dir * cut, cut, s + dir * m, m, w, true)
        }
      }
      for (const dir of [-1, 1]) { bar(dir * (H - w), 0, dir * w * 0.5, H - w * 0.5, w, detail) } // hips
      if (detail) { bar(-r, D, r, D, w, true); bar(-H, w, H, w, w, false) }
    }
    if (detail) cap(stone, sq(H * (1 - OPEN)), GLASS + (TIP - GLASS) * OPEN)
  }

  /** Uplit piers and cornices, brightest under each cornice, as in the night photo. */
  const uplight = (p: V3, n: V3) => (n[2] > 0.5 || p[2] < 20 ? 0 : p[2] > GLASS + 0.01 ? 0 : p[2] > ROOF + 0.1 ? 0.45 : p[2] > ROOF - 4 ? 0.12 : p[2] > SETBACK ? 0.55 : p[2] > SETBACK - 3 || (p[2] > BASE - 2.6 && p[2] < BASE + 0.1) ? 0.6 : 0.2)
  return [
    { part: stone, material: { ...finish('boat-precast', 0xe6dccb), floodlight: uplight } },
    { part: win, material: { ...PALETTE.window, color: 0x5f84b0 } },
    { part: crown, material: finish('neon-boat-crown', 0xcddeea, PALETTE.glass.roughness) },
    { part: navy, material: finish('boat-sign-navy', 0x232c4a, 0.6) },
    { part: red, material: finish('boat-sign-red', 0xc02f42, 0.6) },
    { part: lamp, material: finish('lamp-boat-sign', 0x232c4a, 0.6) },
  ]
}

if (import.meta.main) {
  await save('clt-bank-of-america-tower', 'Bank of America Tower', ANCHOR, BEARING, build(false), 6500)
  const file = process.argv[2] ? process.argv[2].replace(/\.glb$/, '.detail.glb') : new URL('../models/clt-bank-of-america-tower.detail.glb', import.meta.url).pathname
  await saveDetail(file, 'Bank of America Tower', ANCHOR, BEARING, build(true))
}
