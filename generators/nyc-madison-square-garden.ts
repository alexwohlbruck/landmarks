/**
 * Madison Square Garden, New York — procedural, CC0-1.0, no textures.
 * bun generators/nyc-madison-square-garden.ts writes the low model and the
 * .detail.glb.
 *
 * Map frame: x = model east (Seventh Avenue), y = model north (West 33rd
 * Street), z up, metres. Placed at bearing 29°, the Manhattan grid. Anchor:
 * area centroid of the OSM outline way/138141251.
 * z = 0 is the sidewalk on Eighth Avenue; the terrain has a stair pit 3.3 m
 * lower under the model, so it is written STREET higher, its walls running
 * down to y = 0.
 *
 * The round drum of 48 broad tan panels between grey columns that rise past
 * them, through an open gap, to a white ring round the cable roof; dark glass
 * towers on the Eighth Avenue corners, and the pale panelled block of the
 * theatre along the avenue. Two Penn Plaza on Seventh Avenue (way/35938543),
 * with the gold "Madison Square Garden" letters of its podium, is another
 * building and not in the model.
 *
 * Signs. STYLE.md letters famous signs only; the arena's own signs are
 * lettered here as an exception the user asked for (2026-12-26):
 * - the blue "Chase entrance, Madison Square Garden" boards on Eighth Avenue,
 *   between two Cs at 33rd Street and two Bs at 31st;
 * - "Infosys Theater at Madison Square Garden" on the avenue block, its name
 *   in September 2026 (it read "The Theater" in 2024);
 * - "Pennsylvania Station" on the canopies under both towers;
 * - the five video screens, blank: what they show changes.
 * Left out: the boards' faint sunburst and tagline, the small barrel awnings
 * of the A and D entrances, and a screen on 31st Street seen only at the edge
 * of one photo.
 *
 * Evidence
 * - OSM way/138141251 (outline) and parts 138141255 (the drum, a circle of
 *   radius 64.2 m centred at x 2.84, y -0.11 here), 283108463-72 and
 *   283108476 (the blocks).
 *   Ways 1020674691 and 1020674692 (building=roof) are the Pennsylvania
 *   Station canopies, which the model draws.
 * - Measured, USGS 3DEP lidar NY_NewYorkCity (flown 2014), 0.5 m, above the
 *   street: the ring 47 m; the roof 44.4 m inside a radius of 51 m and 41.7 m
 *   outside it; the glass towers 39 m, the stair blocks 37.5, the corner
 *   bands 31 (north) and 29 (south), the avenue block 20 and the glass behind
 *   it 24.6 m.
 * - Measured on photos with solved cameras: "Madison Square Garden, October
 *   2025.jpg" (TheCatalyst31, CC BY-SA 4.0), about 10 px, and "2024-05-20 16
 *   39 50 The north side of Madison Square Garden (top) and Pennsylvania
 *   Station (bottom) with the Empire State Building visible on the left in
 *   Manhattan, New York City, New York.jpg" (Famartin, CC BY-SA 4.0), about
 *   20 px: the bays (7.5 degrees), the panels from 4.9 to 43.9 m, every sign
 *   and screen.
 * - The theatre sign: "Infosys Theater at Madison Square Garden" (Ajay
 *   Suresh, CC BY 4.0, Flickr, 28 September 2026).
 * - More photos (Wikimedia Commons): "2025-05-14-Madison-Square-Garden.jpg"
 *   (Gunnar Klack, CC BY-SA 4.0); "Madison Square Garden (MSG) - Full
 *   (48124330357).jpg" (Ajay Suresh, CC BY 2.0); "Exterior of Madison Square
 *   Garden during Donald Trump rally, 8th Avenue, Manhattan (October 27,
 *   2024) 04.jpg" (Deans Charbal, CC BY-SA 4.0); "Exterior of Madison Square
 *   Garden during Donald Trump rally, 8th Avenue, Manhattan (October 27,
 *   2024) 09.jpg" (Deans Charbal, CC BY-SA 4.0); "Madison Square Garden
 *   2026.jpg" (Antony-22, CC BY-SA 4.0); "MadisonSquareGarden2024.jpg"
 *   (SebastianJFromTheBurg, CC BY-SA 4.0); "Outside the Madison Square Garden
 *   20261001.jpg" (VynedJ, CC BY 4.0); "New York Penn station Madison Square
 *   Garden SW entrance September 2025.jpg" (4300streetcar, CC BY 4.0);
 *   "Madison Square Garden Penn Station 7th Ave Entrance 2024.jpg"
 *   (Richiekim, CC0); "Madison Square Garden (50925690862).jpg" (Eden, Janine
 *   and Jim, CC BY 2.0); "MSG With Hudson Yards (50924874613).jpg" (Eden,
 *   Janine and Jim, CC BY 2.0).
 * - Night (Flickr): "Empire State & MSG" and "Penn Plaza" (Eden, Janine and
 *   Jim, CC BY 2.0).
 * - USGS NAIP: the roof's rings and colours.
 * - Published (Wikipedia): opened 1968, Charles Luckman Associates; renovated
 *   2011-13, Brisbin Brook Beynon Architects.
 *
 * Estimated: the glazing of the Seventh Avenue front, which stands against
 * Two Penn Plaza and shows in one photo from the side; the 33rd Street stair
 * block, taken as the 31st Street one; the doors' glass under the panels.
 * The signs' capitals are drawn as centre-lines in the width, weight and
 * spacing measured for each sign, not traced letter by letter: the open
 * photos show the boards at about 25 px a letter. "Infosys" and Chase's
 * octagon are drawn from the photos.
 *
 * Night: the columns and the underside of the ring are washed in coloured
 * light that changes by the event (blue, orange, a flag, a rainbow), so they
 * are floodlit in their own colour. The boards, their letters and the screens
 * are lit. The metal panels are painted, so nothing is `metal`.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes, type Pt } from './lettering'
import { capPoly, type XY } from './nyc-570-lexington'

/** Eighth Avenue above the lowest ground under the model, metres. */
const STREET = 3.3
let tan = new Part(), grey = new Part(), pale = new Part(), glass = new Part(), blue = new Part(), screen = new Part()

// ---------------------------------------------------------------------------
// The drum: 48 bays, each a broad tan panel standing proud of a grey column.
// The columns run on up through an open gap to carry the white ring.

const CX = 2.84, CY = -0.11, R = 64.2, N = 48
const SILL = 4.9, PANEL_TOP = 43.9, RING_FOOT = 45, RING_TOP = 47
const GUTTER = 41.7, DISC = 44.4, DISC_R = 51 // the roof's lower outer ring, and the cable roof inside it
const P = (a: number, r: number, z: number): V3 => [CX + r * Math.cos(a), CY + r * Math.sin(a), z]
const n2 = (a: number, s = 1): V3 => [s * Math.cos(a), s * Math.sin(a), 0]
/** A face on a circle, smooth round it; `s` is -1 when it looks inwards. */
function arc(p: Part, a0: number, a1: number, r: number, z0: number, z1: number, s = 1) {
  const n0 = n2(a0, s), n1 = n2(a1, s)
  p.tri(P(a0, r, z0), P(a1, r, z0), P(a1, r, z1), undefined, undefined, undefined, [n0, n1, n1])
  p.tri(P(a0, r, z0), P(a1, r, z1), P(a0, r, z1), undefined, undefined, undefined, [n0, n1, n0])
}
const flat = (p: Part, a0: number, a1: number, r0: number, r1: number, z: number, up = true) =>
  up ? p.quad(P(a0, r0, z), P(a0, r1, z), P(a1, r1, z), P(a1, r0, z)) : p.quad(P(a0, r1, z), P(a0, r0, z), P(a1, r0, z), P(a1, r1, z))

type Kind = 'avenue' | 'glass' | 'seventh' | 'stair' | 'tower' | 'south' | 'north'
// The blocks wrapped round the drum: OSM's parts, with their lidar heights.
const BLOCKS: { kind: Kind; h: number; pts: XY[] }[] = [
  { kind: 'avenue', h: 19.8, pts: [[-70.2, -34.7], [-61.8, -34.8], [-64.0, -29.2], [-65.8, -24.0], [-67.0, -19.9], [-68.1, -14.6], [-69.1, -8.5], [-69.4, -1.3], [-69.3, 5.7], [-68.4, 12.4], [-67.6, 17.4], [-66.7, 21.1], [-65.7, 25.0], [-63.8, 30.2], [-61.5, 35.2], [-70.2, 35.0], [-70.0, 26.2], [-71.0, 19.5], [-71.7, 12.9], [-72.0, 5.3], [-72.1, -3.1], [-72.0, -8.8], [-71.6, -14.5], [-71.0, -20.2], [-70.2, -25.7]] },
  { kind: 'glass', h: 24.6, pts: [[-57.3, -23.3], [-58.6, -19.7], [-60.5, -12.0], [-61.4, -4.2], [-61.4, 3.6], [-60.4, 11.5], [-58.3, 19.5], [-66.7, 21.1], [-67.6, 17.4], [-68.4, 12.4], [-69.3, 5.7], [-69.4, -1.3], [-69.1, -8.5], [-68.1, -14.6], [-67.0, -19.9], [-65.8, -24.0]] },
  { kind: 'seventh', h: 37, pts: [[61.5, -26.1], [70.0, -29.5], [71.0, -26.7], [71.7, -23.9], [68.2, -22.6], [69.8, -18.0], [70.7, -14.0], [71.3, -10.5], [71.8, -7.3], [72.1, -3.9], [72.3, -0.8], [72.3, 2.2], [72.1, 5.1], [71.7, 8.9], [71.2, 12.8], [70.0, 17.9], [68.2, 23.3], [72.0, 24.6], [69.9, 30.3], [61.8, 25.9], [64.4, 19.0], [66.3, 11.0], [67.1, 4.2], [67.2, -1.8], [66.5, -8.9], [65.1, -15.9], [63.0, -22.6]] },
  { kind: 'seventh', h: 40, pts: [[60.0, 29.6], [61.8, 25.9], [69.9, 30.3], [67.9, 33.9]] },
  { kind: 'seventh', h: 40, pts: [[68.0, -33.5], [70.0, -29.5], [61.5, -26.1], [59.9, -29.5]] },
  { kind: 'stair', h: 37.5, pts: [[50.5, 55.3], [47.5, 57.3], [39.4, 52.9], [45.2, 48.4], [50.6, 43.1], [55.7, 36.8], [59.9, 45.2], [57.1, 49.1], [54.4, 51.9], [54.0, 52.3], [51.6, 54.3]] },
  { kind: 'stair', h: 37.5, pts: [[55.3, -37.0], [50.5, -42.9], [44.6, -48.7], [39.1, -52.9], [47.5, -56.6], [52.0, -53.2], [53.8, -51.3], [55.9, -49.2], [56.2, -48.9], [59.8, -44.5]] },
  { kind: 'tower', h: 39.4, pts: [[-42.5, -57.3], [-43.9, -56.1], [-47.5, -52.7], [-49.1, -51.1], [-51.1, -48.9], [-53.6, -46.1], [-54.8, -44.7], [-50.3, -36.6], [-47.6, -40.2], [-42.4, -46.0], [-34.4, -52.6]] },
  { kind: 'south', h: 28.9, pts: [[-57.3, -23.3], [-65.8, -24.0], [-64.0, -29.2], [-61.8, -34.8], [-60.5, -37.0], [-59.0, -39.1], [-57.3, -41.6], [-54.8, -44.7], [-50.3, -36.6], [-52.1, -33.8], [-55.8, -26.9]] },
  { kind: 'north', h: 31.2, pts: [[-54.4, 45.1], [-56.9, 42.0], [-58.4, 39.9], [-59.3, 38.7], [-61.5, 35.2], [-63.8, 30.2], [-65.7, 25.0], [-66.7, 21.1], [-58.3, 19.5], [-55.9, 25.6], [-52.9, 31.6], [-49.8, 36.5]] },
  { kind: 'tower', h: 39.4, pts: [[-33.2, 52.8], [-42.2, 56.9], [-43.4, 55.9], [-44.5, 55.0], [-47.3, 52.5], [-50.5, 49.4], [-52.9, 46.8], [-53.3, 46.3], [-54.4, 45.1], [-49.8, 36.5], [-45.2, 42.2], [-39.4, 48.0]] },
]
const ccw = (r: XY[]) => { let s = 0; r.forEach((a, i) => { const b = r[(i + 1) % r.length]; s += a[0] * b[1] - b[0] * a[1] }); return s > 0 ? r : [...r].reverse() }
const inside = ([x, y]: XY, r: XY[]) => { let c = false; r.forEach(([x1, y1], i) => { const [x2, y2] = r[(i + 1) % r.length]; if (y1 > y !== y2 > y && x < ((x2 - x1) * (y - y1)) / (y2 - y1) + x1) c = !c }); return c }
const heightAt = (p: XY) => Math.max(0, ...BLOCKS.filter((b) => inside(p, b.pts)).map((b) => b.h))

function drum(detail: boolean) {
  const step = (2 * Math.PI) / N, half = step * 0.39, F = R + 0.5, B = R - 0.7
  for (let k = 0; k < N; k++) {
    const m = k * step, a0 = m - half, a1 = m + half, c0 = a1, c1 = m + step - half
    // Whatever stands in front hides the wall below its roof.
    const at = (a: number) => { const q = P(a, R + 2.2, 0); return heightAt([q[0], q[1]]) }
    const z = Math.max(SILL, Math.min(at(a0), at(m), at(a1)) - 0.5), zc = Math.max(SILL, Math.min(at(c0), at(c1)) - 0.5)
    if (z < PANEL_TOP) {
      arc(tan, a0, a1, F, z, PANEL_TOP)
      grey.quad(P(a0, R - 0.3, z), P(a0, F, z), P(a0, F, PANEL_TOP), P(a0, R - 0.3, PANEL_TOP))
      grey.quad(P(a1, F, z), P(a1, R - 0.3, z), P(a1, R - 0.3, PANEL_TOP), P(a1, F, PANEL_TOP))
      flat(grey, a0, a1, B, F, PANEL_TOP)
      if (z === SILL) flat(grey, a0, a1, R - 0.3, F, z, false)
      if (detail) for (const t of [-1 / 3, 1 / 3]) arc(grey, m + half * t - 0.0016, m + half * t + 0.0016, F + 0.06, z, PANEL_TOP)
    }
    arc(grey, a0, a1, B, GUTTER, PANEL_TOP, -1)
    // The column, a little back, and its head under the ring.
    arc(grey, c0, c1, R - 0.3, zc, PANEL_TOP - 1.2)
    flat(grey, c0, c1, R - 0.7, R - 0.3, PANEL_TOP - 1.2)
    const h0 = c0 + (c1 - c0) * 0.12, h1 = c1 - (c1 - c0) * 0.12
    arc(grey, h0, h1, R - 0.3, PANEL_TOP - 1.2, RING_FOOT); arc(grey, h0, h1, R - 1.5, GUTTER, RING_FOOT, -1)
    grey.quad(P(h0, R - 1.5, GUTTER), P(h0, R - 0.3, GUTTER), P(h0, R - 0.3, RING_FOOT), P(h0, R - 1.5, RING_FOOT))
    grey.quad(P(h1, R - 0.3, GUTTER), P(h1, R - 1.5, GUTTER), P(h1, R - 1.5, RING_FOOT), P(h1, R - 0.3, RING_FOOT))
    // The street wall under the panels, with the doors' glass in it.
    if (Math.min(at(m), at(m - step / 2), at(m + step / 2)) === 0) { arc(grey, m - step / 2, m + step / 2, R - 0.9, 0, SILL); if (k % 2) arc(glass, m - half, m + half, R - 0.85, 0.3, 3.6) }
    // The white ring, the roof's outer gutter and the cable roof.
    const q0 = m - step / 2, q1 = m + step / 2, O = R + 0.7, I = R - 2.4
    arc(pale, q0, q1, O, RING_FOOT, RING_TOP); arc(pale, q0, q1, I, RING_FOOT, RING_TOP, -1)
    flat(pale, q0, q1, I, O, RING_TOP); flat(pale, q0, q1, I, O, RING_FOOT, false)
    flat(pale, q0, q1, DISC_R, R - 0.7, GUTTER)
    arc(pale, q0, q1, DISC_R, GUTTER, DISC)
    flat(grey, q0, q1, 9.3, DISC_R, DISC)
    if (k % 2 === 0) { const e = q1 + step; arc(pale, q0, e, 9.3, DISC, DISC + 1); pale.tri([CX, CY, DISC + 1], P(q0, 9.3, DISC + 1), P(e, 9.3, DISC + 1)) }
    // Bolted joints across the ring, over every column.
    if (detail) for (const d of [-0.0085, 0.0085]) arc(grey, c0 + (c1 - c0) / 2 + d - 0.0016, c0 + (c1 - c0) / 2 + d + 0.0016, O + 0.06, RING_FOOT, RING_TOP)
  }
}

// ---------------------------------------------------------------------------
// The blocks' walls.

type Axes = { L: number; P: (u: number, z: number, w?: number) => V3 }
/** A wall's own axes, u to the reader's right from its left end, w out of it. */
function axes(A: XY, B: XY): Axes {
  const L = Math.hypot(B[0] - A[0], B[1] - A[1]), e: XY = [(B[0] - A[0]) / L, (B[1] - A[1]) / L]
  return { L, P: (u, z, w = 0) => [A[0] + e[0] * u + e[1] * w, A[1] + e[1] * u - e[0] * w, z] }
}
const rect = (p: Part, a: Axes, u0: number, u1: number, z0: number, z1: number, w = 0) => p.quad(a.P(u0, z0, w), a.P(u1, z0, w), a.P(u1, z1, w), a.P(u0, z1, w))
/** A box standing on a wall: its face in one colour, its edges in another. */
function box(face: Part, edge: Part, a: Axes, u0: number, u1: number, z0: number, z1: number, w0: number, w1: number) {
  rect(face, a, u0, u1, z0, z1, w1)
  edge.quad(a.P(u0, z0, w0), a.P(u0, z0, w1), a.P(u0, z1, w1), a.P(u0, z1, w0)); edge.quad(a.P(u1, z0, w1), a.P(u1, z0, w0), a.P(u1, z1, w0), a.P(u1, z1, w1))
  edge.quad(a.P(u0, z1, w1), a.P(u1, z1, w1), a.P(u1, z1, w0), a.P(u0, z1, w0)); edge.quad(a.P(u0, z0, w0), a.P(u1, z0, w0), a.P(u1, z0, w1), a.P(u0, z0, w1))
}

function blocks(detail: boolean) {
  for (const b of BLOCKS) {
    const r = ccw(b.pts)
    capPoly(b.kind === 'avenue' || b.kind === 'stair' ? pale : grey, r, b.h)
    r.forEach((A, i) => {
      const B = r[(i + 1) % r.length], a = axes(A, B), m = a.P(a.L / 2, 0, 0.6), z0 = heightAt([m[0], m[1]])
      if (z0 >= b.h - 0.1 || Math.hypot(m[0] - CX, m[1] - CY) < R + 0.9) return
      const lines = (every: number, lo: number, hi: number, p: Part, hw = 0.06) => { const n = Math.max(1, Math.round(a.L / every)); for (let k = 0; k <= n; k++) { const u = Math.min(a.L - hw, Math.max(hw, (a.L * k) / n)); rect(p, a, u - hw, u + hw, lo, hi, 0.06) } }
      const floors = (every: number, hw = 0.06) => { for (let z = every; z < b.h - 1; z += every) if (z > z0) rect(grey, a, 0, a.L, z - hw, z + hw, 0.05) }
      if (b.kind === 'avenue' || b.kind === 'stair') {
        rect(pale, a, 0, a.L, z0, b.h)
        if (b.kind === 'avenue') {
          rect(grey, a, 0, a.L, 0, 4.7, 0.05) // the brown granite base
          if (detail) { rect(grey, a, 0, a.L, 9.15, 9.35, 0.05); rect(grey, a, 0, a.L, 17.6, 17.75, 0.05); if (a.L > 3) lines(a.L, 9.35, 17.6, grey, 0.13) }
        } else if (a.L > 2) lines(detail ? 1.7 : 5, z0, b.h - 0.8, grey, detail ? 0.07 : 0.16)
        return
      }
      const head = b.kind === 'south' ? 2.6 : b.kind === 'north' ? 1.1 : 0.7
      rect(glass, a, 0, a.L, z0, b.h - head)
      rect(b.kind === 'glass' ? grey : pale, a, 0, a.L, b.h - head, b.h)
      if (b.kind === 'seventh') { lines(4.2, z0, b.h - head, pale, 0.4); for (let z = 8.4; z < b.h - 2; z += 8.4) rect(pale, a, 0, a.L, z - 0.6, z + 0.6, 0.07) }
      if (detail) { lines(b.kind === 'seventh' ? 1.4 : 1.6, z0, b.h - head, grey, 0.05); floors(3.9) }
    })
  }
}

// ---------------------------------------------------------------------------
// The signs.

/**
 * Sans-serif capitals as centre-lines in a box `w` wide and 1 high, less half
 * a stroke `s` all round. The signs' own faces differ in width and weight.
 */
function letter(c: string, w: number, s: number, n: number): Pt[][] {
  const p = new Pen(), h = s / 2, l = h, r = w - h, b = h, t = 1 - h, m = 0.5, x = w / 2, k = Math.min((r - l) * 0.5, 0.24)
  /** The right-hand bowl of a P, R, B or D between two heights. */
  const bowl = (y0: number, y1: number, X = r) => { const q = Math.min((y1 - y0) / 2, X - l); p.moveTo([l, y1]).lineTo([X - q, y1]).cubicTo([X - q * 0.45, y1], [X, y1 - q * 0.45], [X, y1 - q], n).lineTo([X, y0 + q]).cubicTo([X, y0 + q * 0.45], [X - q * 0.45, y0], [X - q, y0], n).lineTo([l, y0]) }
  const round = (open: boolean) => { p.moveTo([r, open ? t - k * 1.25 : t - k]).cubicTo([r, t - k * 0.35], [r - k * 0.45, t], [open ? x + k * 0.1 : r - k, t], n); p.lineTo([l + k, t]).cubicTo([l + k * 0.45, t], [l, t - k * 0.45], [l, t - k], n).lineTo([l, b + k]).cubicTo([l, b + k * 0.45], [l + k * 0.45, b], [l + k, b], n).lineTo([open ? x + k * 0.1 : r - k, b]).cubicTo([r - k * 0.45, b], [r, b + k * 0.45], [r, open ? b + k * 1.25 : b + k], n); if (!open) p.lineTo([r, t - k]) }
  const L = (...q: Pt[]) => { p.moveTo(q[0]); q.slice(1).forEach((v) => p.lineTo(v)) }
  switch (c) {
    case 'A': L([l, 0], [x, 1 - h * 0.5], [r, 0]); L([l + (x - l) * 0.34, 0.28], [r - (x - l) * 0.34, 0.28]); break
    case 'B': L([l, 0], [l, 1]); bowl(m, t, r - 0.03); bowl(b, m); break
    case 'C': round(true); break
    case 'D': L([l, 0], [l, 1]); bowl(b, t); break
    case 'E': L([l, 0], [l, 1]); for (const [y, e] of [[t, r], [m, r - w * 0.08], [b, r]]) L([l, y], [e + h, y]); break
    case 'G': round(true); L([r, b + k], [r, m - 0.04], [x + w * 0.04, m - 0.04]); break
    case 'H': L([l, 0], [l, 1]); L([r, 0], [r, 1]); L([l, m], [r, m]); break
    case 'I': L([x, 0], [x, 1]); break
    case 'L': L([l, 1], [l, b], [r + h, b]); break
    case 'M': L([l, 0], [l, 1]); L([r, 0], [r, 1]); L([l, t], [x, 0.25], [r, t]); break
    case 'N': L([l, 0], [l, 1]); L([r, 0], [r, 1]); L([l, t], [r, b]); break
    case 'O': round(false); break
    case 'P': L([l, 0], [l, 1]); bowl(m - 0.06, t); break
    case 'Q': round(false); L([x, 0.24], [r + h * 0.6, -0.04]); break
    case 'R': L([l, 0], [l, 1]); bowl(m - 0.04, t); L([x, m - 0.04], [r + h * 0.2, 0]); break
    case 'S': p.moveTo([r, t - k]).cubicTo([r, t - k * 0.3], [r - k * 0.5, t], [x, t], n).cubicTo([l + k * 0.4, t], [l, t - k * 0.4], [l, t - k], n).cubicTo([l, m], [r, m + 0.02], [r, b + k], n).cubicTo([r, b + k * 0.4], [r - k * 0.4, b], [x, b], n).cubicTo([l + k * 0.5, b], [l, b + k * 0.3], [l, b + k], n); break
    case 'T': L([x, 0], [x, 1]); L([0, t], [w, t]); break
    case 'U': p.moveTo([l, 1]).lineTo([l, b + k]).cubicTo([l, b + k * 0.4], [l + k * 0.4, b], [x, b], n).cubicTo([r - k * 0.4, b], [r, b + k * 0.4], [r, b + k], n).lineTo([r, 1]); break
    case 'V': L([l, 1], [x, h * 0.5], [r, 1]); break
    case 'Y': L([l, 1], [x, 0.44], [r, 1]); L([x, 0.44], [x, 0]); break
    default: throw new Error(`no letter ${c}`)
  }
  return p.paths
}
type Face = { cap: number; width: number; weight: number; gap: number; initials?: number }
const WIDE: Record<string, number> = { I: 0, M: 1.3, N: 1.08, O: 1.12, Q: 1.12, A: 1.12, E: 0.86, L: 0.82, S: 0.92, T: 0.98 }
/** Set a line of capitals between u0 and u1 with its feet at v, and draw it. */
function line(text: string, place: (u: number, v: number, w: number) => V3, u0: number, u1: number, v: number, f: Face, detail: boolean) {
  const glyphs = [...text].map((c, i) => {
    const big = f.initials && (i === 0 || text[i - 1] === ' ') ? f.initials : 1, w = c === ' ' ? f.width * 0.55 : c === 'I' ? f.weight : f.width * (WIDE[c] ?? 1)
    return { c, big, w, u: 0 }
  })
  let u = 0
  for (const g of glyphs) { g.u = u; u += g.w * g.big + (g.c === ' ' ? 0 : f.gap) }
  const k = (u1 - u0) / (u - f.gap)
  for (const g of glyphs) if (g.c !== ' ') {
    const s = f.cap * g.big, sx = k * g.big
    strokes(pale, letter(g.c, g.w, f.weight, detail ? 3 : 2), { lines: [f.weight / 2, 1 - f.weight / 2], width: f.weight * (detail ? 1 : 1.1), depth: 1, flat: !detail || f.cap < 0.7, place: (x, y, w) => place(u0 + g.u * k + x * sx, v + y * s, w) })
  }
}

// Where each sign hangs. Every one faces out from its wall's left end A to B.
const NW_TOWER = axes([-42.2, 56.9], [-54.4, 45.1]), SW_TOWER = axes([-54.8, -44.7], [-42.5, -57.3])
const NW_CORNER = axes([-54.4, 45.1], [-61.5, 35.2]), SW_CORNER = axes([-61.8, -34.8], [-54.8, -44.7])
const NW_END = axes([-61.5, 35.1], [-70.2, 35.1]), SW_END = axes([-70.2, -34.8], [-61.8, -34.8])
const AVENUE = axes([-72.1, 7.5], [-72.1, -7.5])
const lit: { a: Axes; u0: number; u1: number; z0: number; z1: number; w: number }[] = []
/** Letters stand 8 cm off a sign's face; the place is noted so that they glow. */
function on(a: Axes, w: number, u0: number, u1: number, z0: number, z1: number, deep = 0.08) {
  lit.push({ a, u0, u1, z0, z1, w })
  return (u: number, v: number, d: number) => a.P(u, v, w + 0.05 + d * deep)
}

function signs(detail: boolean) {
  lit.length = 0
  // The blue entrance signs in the corners of Eighth Avenue: "Chase entrance,
  // Madison Square Garden" between two big letters, C on 33rd Street, B on 31st.
  // They front a canopy between the tower and the avenue block's end.
  for (const [a, c, u0] of [[NW_CORNER, 'C', 0.9], [SW_CORNER, 'B', -2.1]] as const) {
    const W = 13.4, z0 = 4.95, H = 3.3, w = 3, u = (t: number) => u0 + W * t, z = (t: number) => z0 + H * t
    box(blue, blue, a, u0, u0 + W, z0, z0 + H, 0, w)
    const at = on(a, w, u0, u0 + W, z0, z0 + H)
    for (const [l, r] of [[0.06, 0.16], [0.815, 0.915]]) line(c, at, u(l), u(r), z(0.3), { cap: H * 0.42, width: 0.86, weight: 0.27, gap: 0 }, detail)
    line('MADISON SQUARE GARDEN', at, u(0.222), u(0.735), z(0.345), { cap: H * 0.235, width: 0.4, weight: 0.11, gap: 0.085, initials: 1.17 }, detail)
    if (!detail) continue
    line('CHASE', at, u(0.297), u(0.4), z(0.67), { cap: H * 0.1, width: 0.72, weight: 0.2, gap: 0.18 }, true)
    line('ENTRANCE', at, u(0.455), u(0.661), z(0.67), { cap: H * 0.1, width: 0.72, weight: 0.2, gap: 0.18 }, true)
    // Chase's octagon: four bars turned about a square.
    const o: XY = [u(0.4275), z(0.72)], d = H * 0.055
    for (let k = 0; k < 4; k++) {
      const t = (k * Math.PI) / 2, q = (x: number, y: number) => at(o[0] + d * (x * Math.cos(t) - y * Math.sin(t)), o[1] + d * (x * Math.sin(t) + y * Math.cos(t)), 1)
      pale.quad(q(-0.45, 0.45), q(0.95, 0.45), q(0.45, 1), q(-0.45, 1))
    }
    rect(pale, a, u(0.222), u(0.735), z(0.27), z(0.285), w + 0.08)
  }
  // Pennsylvania Station's canopies under both towers.
  for (const a of [NW_TOWER, SW_TOWER]) {
    box(blue, blue, a, 2.3, 15.5, 4.45, 5.5, 0, 4.2)
    rect(pale, a, 2.3, 15.5, 4.2, 4.45, 4.25)
    pale.quad(a.P(2.3, 4.4, 0), a.P(15.5, 4.4, 0), a.P(15.5, 4.4, 4.2), a.P(2.3, 4.4, 4.2))
    if (detail) line('PENNSYLVANIA STATION', on(a, 4.2, 2.3, 15.5, 4.45, 5.5), 4.7, 13.1, 4.68, { cap: 0.58, width: 0.6, weight: 0.15, gap: 0.32 }, true)
  }
  // "Infosys Theater at Madison Square Garden" on Eighth Avenue.
  {
    const u0 = 2.3, W = 12.2, z0 = 6.05, H = 2.45, w = 0.5, u = (t: number) => u0 + W * t, z = (t: number) => z0 + H * t
    box(blue, blue, AVENUE, u0, u0 + W, z0, z0 + H, 0, w)
    const at = on(AVENUE, w, u0, u0 + W, z0, z0 + H)
    line('THEATER', at, u(0.45), u(0.8), z(0.475), { cap: H * 0.28, width: 0.66, weight: 0.17, gap: 0.14 }, detail)
    strokes(pale, infosys(detail ? 4 : 2), { width: 0.13, depth: 1, flat: !detail, place: (x, y, d) => at(u(0.201) + (x / 3.02) * W * 0.227, z(0.475) + y * H * 0.37, d) })
    if (detail) line('AT MADISON SQUARE GARDEN', at, u(0.194), u(0.811), z(0.17), { cap: H * 0.145, width: 0.64, weight: 0.17, gap: 0.14 }, true)
  }
  // The advertising screens, blank: what they show changes.
  for (const [a, u0, u1, z0, z1, w0, w] of [
    [NW_TOWER, 1.4, 14.9, 10.2, 23.9, 0, 1.6], [SW_TOWER, 2, 15.5, 10, 23.8, 0, 1.6],
    [NW_END, 0.4, 8.2, 10.6, 16.3, 0, 0.5], [SW_END, 0.5, 8.3, 10.3, 16, 0, 0.5], [AVENUE, 0, 15, 10.4, 16.3, 0, 0.6],
  ] as [Axes, number, number, number, number, number, number][]) box(screen, grey, a, u0, u1, z0, z1, w0, w)
}
/** Infosys's own lettering: thin, close-set, a tall I over small letters. */
function infosys(n: number): Pt[][] {
  const p = new Pen(), X = 0.68, o = 0.065
  const ring = (c: number, r: number) => p.circle([c, X / 2], r, X / 2 - o, n > 2 ? 16 : 8)
  const es = (x: number) => p.moveTo([x + 0.36, X - 0.12]).cubicTo([x + 0.3, X - 0.03], [x + 0.03, X - 0.02], [x + 0.05, X * 0.7], n).cubicTo([x + 0.07, X * 0.5], [x + 0.38, X * 0.52], [x + 0.37, X * 0.28], n).cubicTo([x + 0.35, 0.02], [x + 0.08, 0.05], [x + 0.02, 0.15], n)
  p.moveTo([o, 0]).lineTo([o, 1])
  p.moveTo([0.33, 0]).lineTo([0.33, X]); p.moveTo([0.33, 0.42]).cubicTo([0.36, X - 0.02], [0.74, X + 0.02], [0.74, 0.42], n).lineTo([0.74, 0])
  p.moveTo([1.06, 0]).lineTo([1.06, 0.78]).cubicTo([1.06, 0.96], [1.16, 0.98], [1.3, 0.94], n); p.moveTo([0.92, X - 0.05]).lineTo([1.26, X - 0.05])
  ring(1.52, 0.27); es(1.84)
  p.moveTo([2.26, X]).lineTo([2.46, 0.06]); p.moveTo([2.66, X]).lineTo([2.42, -0.1]).quadTo([2.38, -0.2], [2.26, -0.2], n)
  es(2.6)
  return p.paths
}

// Night. The columns are washed with coloured light that changes by the event
// (blue, orange, a flag, a rainbow), so they are lit here in their own grey;
// so is the ring's underside. The signs' letters are lit from within.
const columnLight = (p: V3, n: V3) => {
  const x = p[0] - CX, y = p[1] - CY, r = Math.hypot(x, y)
  return Math.abs(r - (R - 0.3)) < 0.05 && p[2] > SILL - 0.1 && n[0] * x + n[1] * y > 0.9 * r ? 1 : 0
}
const paleLight = (p: V3, n: V3) => {
  if (n[2] < -0.9 && p[2] > RING_FOOT - 0.1) return 0.6
  for (const { a, u0, u1, z0, z1, w } of lit) {
    if (p[2] < z0 + 0.01 || p[2] > z1) continue // the trim under a sign ends at z0
    const o = a.P(0, 0), e = a.P(1, 0), d: XY = [e[0] - o[0], e[1] - o[1]], q: XY = [p[0] - o[0], p[1] - o[1]], u = q[0] * d[0] + q[1] * d[1], out = q[0] * d[1] - q[1] * d[0]
    if (u > u0 - 0.1 && u < u1 + 0.1 && Math.abs(out - w) < 0.2) return 1
  }
  return 0
}

/**
 * Everything above is measured from the street, but the map stands y = 0 on
 * the lowest ground under the model. Raise it by the difference; what starts
 * at the street runs on down to y = 0.
 */
const lift = (part: Part) => { for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 1e-6) part.pos[i] += STREET }
const lowered = (light: (p: V3, n: V3) => number) => (p: V3, n: V3) => light([p[0], p[1], p[2] - STREET], n)

function build(detail: boolean) {
  tan = new Part(); grey = new Part(); pale = new Part(); glass = new Part(); blue = new Part(); screen = new Part()
  drum(detail); blocks(detail); signs(detail)
  for (const p of [tan, grey, pale, glass, blue, screen]) lift(p)
  return [
    { part: tan, material: finish('msg-precast', 0xc8b08d) },
    { part: grey, material: { ...finish('msg-column', 0x9c958a), floodlight: lowered(columnLight) } },
    { part: pale, material: { ...finish('msg-panel', 0xe9e6de), floodlight: lowered(paleLight) } },
    { part: glass, material: PALETTE.window },
    { part: blue, material: finish('neon-msg-blue', 0x2c72b8) },
    { part: screen, material: finish('neon-msg-screen', 0xa9bbd6) },
  ]
}

// Both levels are built and checked before either file is written.
const levels = ([['nyc-madison-square-garden.glb', false, 6500, 250000], ['nyc-madison-square-garden.detail.glb', true, 40000, 1500000]] as const).map(([file, detail, maxTri, maxBytes]) => {
  const parts = build(detail), triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
  if (triangles > maxTri) throw new Error(`${file}: ${triangles} triangles`)
  const glb = writeGlb('Madison Square Garden', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
    bearing: 29, osm: 'way/138141251', height: RING_TOP + STREET,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes`)
  return { file, glb, note: `${triangles} triangles, ${glb.length} bytes; ${parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', ')}` }
})
for (const { file, glb, note } of levels) {
  await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
  console.log(`${file}: ${note}`)
}
