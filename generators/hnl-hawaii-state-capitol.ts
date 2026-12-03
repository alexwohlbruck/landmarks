/**
 * Hawaiʻi State Capitol, Honolulu (John Carl Warnecke with Belt, Lemmon & Lo,
 * 1965–1969) — procedural, CC0-1.0, no textures.
 * bun generators/hnl-hawaii-state-capitol.ts
 *
 * What makes it recognisable, and the photo that shows each:
 *  1. A cantilevered upper box (4th floor, about 20–25 m) wrapped in closely
 *     spaced cream fins with dark glass behind, over a deep flat soffit
 *     (Commons "Hawaii state capitol from the south-east.jpg", Xpixupload, PD;
 *     "Hawaii State Capitol building (51872921834).jpg", Gage Skidmore,
 *     CC BY-SA 2.0).
 *  2. Twenty-four slender cream columns (the royal palms) whose tops flare
 *     into the soffit, so each bay reads as an arch with rounded shoulders
 *     ("Hawaii State Capitol, Honolulu.jpg", Cliff, CC BY 2.0).
 *  3. The office floors between, recessed behind the columns in dark bronze
 *     vertical louvres, with the state seal over the breezeway on the mauka
 *     and makai fronts (Gage Skidmore, above; "Hawaii State Capitol - Makai
 *     side (5682993926).jpg", Daniel Ramirez, CC BY 2.0).
 *  4. The atrium in the middle, open from the ground to the sky, crowned by a
 *     crater rim of slanted cream ribs on a blue ground leaning in over it
 *     ("Atrium, Hawaii State Capitol, Beretania Street, Honolulu, HI.jpg",
 *     w_lemay, CC BY-SA 2.0).
 *  5. The two legislative chambers, truncated cones of sloped granite (the
 *     volcanoes), either side of the atrium at ground level (Daniel Ramirez,
 *     "Sloped Masonry Walls", CC BY 2.0; seen from the breezeway).
 *  Also: the top floor set back from the edge, and the open breezeway running
 *  mauka–makai through the atrium. The reflecting pool round the building is
 *  lawn now and is left to the map.
 *
 * Frame: built in the building's own axes and turned by the catalog bearing
 * (51.6°): model +x runs along the long axis toward Diamond Head (bearing
 * 141.6°), model +y faces mauka (Beretania Street). Origin at the centre of
 * the OSM outline.
 *
 * Evidence (open sources only):
 *  - Size: the lidar roof is 110 × 84 m and the published footprint 360 ×
 *    270 ft (109.7 × 82.3 m); Docomomo US counts 24 columns about 60 ft high
 *    to the fourth floor. The OSM plan below is about 7% small, so it is
 *    spread by 1.06 along the long axis and 1.075 across; column pitch
 *    13.7 m by 14.8 m.
 *  - OSM relation/1267925 (outline 103.8 × 76.8 m, courtyard 23 × 22 m,
 *    height 31) and its parts: relation/7353182 (full outline, 20–25 m),
 *    relation/7353181 (25–30 m, 75 × 58 m), relation/7353180 (crown ring
 *    30 × 28 m, to 31 m), relation/7353183 (dark louvred floors, 80 × 63 m),
 *    the two chamber ways 503033360/61 (17.8 × 42.7 m each, 10 m) and the 24
 *    column ways 503185066–503185091 (1.8 m square, an 8 × 6 grid at 12.9 m
 *    by 13.8 m centres).
 *  - USGS 3DEP lidar, USGS_LPC_HI_Oahu_2012_LAS_2015 (1 m grid): band roof
 *    31.2 m, top floor 37.2 m, crown rim 42.3 m above sea level, the roof
 *    rising from the top floor to an opening about 19.6 m square (so the
 *    crown leans in over the 24 × 23 m court); plaza round
 *    the building 6.1–6.8 m and the atrium floor 7.3 m. So y = 0 is the plaza
 *    (about 6.1 m), the building stands on a 1 m podium, the band top is
 *    25.2 m, the top floor 31.0 m and the crown 36.0 m.
 *  - Estimated from the photos against those heights: louvred floors from
 *    7.0 m, column flare from 13.5 m, soffit 19.5 m, fin pitch 1.9 m,
 *    louvre pitch about 0.8 m, seal 4.4 m across, chamber walls leaning in
 *    about 2 m over the ground floor.
 *  - Terrain (Mapterhorn z15) varies 2.9–4.0 m across the footprint, so the
 *    1 m podium also takes up that difference.
 */
import { Part, cross, sub, len, type V3, type MaterialSpec } from './mesh'
import { PALETTE, finish } from './palette'
import { writeModel } from './london-buckingham-palace'
import { cbox, rect, qf, type Rect } from './dc-white-house'

export const ID = 'hnl-hawaii-state-capitol'

// Plan (building axes), metres.
// The OSM outline is about 7% smaller than the lidar roof and the published
// 360 × 270 ft, so OSM's plan is spread by 1.06 along and 1.075 across.
const HX = 54.9, HY = 41.3 // outer edge of the box (lidar, published)
const CXI = 12.2, CYI = 11.8 // atrium (half sizes)
const COLX = Array.from({ length: 8 }, (_, i) => (i - 3.5) * 13.7)
const COLY = Array.from({ length: 6 }, (_, j) => (j - 2.5) * 14.8)
const LX = 42.4, LY = 34.1 // louvre fronts
const GX = 41.5, GY = 33.2 // glazing behind the louvres
const WX = 40.8, WY = 32.3 // ground-floor walls
const TX = 40.3, TY = 29.8 // top floor (lidar)
const PX = 49.6, PY = 38.8 // podium
// Heights.
const FL = 1.0 // podium top: the floor
const Z_LV = 7.0 // underside of the louvred floors
const Z_LS = 7.6 // slab edge top
const Z_CAP = 13.5 // columns start to flare
const Z_SOF = 19.5 // soffit
const Z_B0 = 20.3 // band slab top
const Z_B1 = 24.6 // cornice underside
const Z_B2 = 25.2 // band roof
const Z_T1 = 30.2 // top floor parapet underside
const Z_T2 = 31.0 // top floor roof
const Z_CR = 36.0 // crown rim
const CR0 = 0.5 // funnel flare: at the rim the atrium is this much wider per metre up
const CRX = 9.8, CRY = 9.8 // crown rim inner edge: the crown leans in over the atrium (lidar)

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const nrm = (a: V3): V3 => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

/** A closed hexahedron from its bottom and top rings (each 4 corners, same order); faces turned outward. */
function hexa(p: Part, b: V3[], t: V3[], caps: { top?: boolean; bottom?: boolean; skip?: number } = {}) {
  const c: V3 = [0, 1, 2].map((k) => [...b, ...t].reduce((s, q) => s + q[k], 0) / 8) as V3
  const face = (q: V3[]) => {
    const fc: V3 = [0, 1, 2].map((k) => q.reduce((s, r) => s + r[k], 0) / 4) as V3
    qf(p, q[0], q[1], q[2], q[3], sub(fc, c))
  }
  for (let i = 0; i < 4; i++) { if (i === caps.skip) continue; const j = (i + 1) % 4; face([b[i], b[j], t[j], t[i]]) }
  if (caps.top !== false) face(t)
  if (caps.bottom !== false) face(b)
}

/** An axis-aligned box with chosen faces. */
/** skip: 0 = the y0 side, 1 = x1, 2 = y1, 3 = x0 (a side hidden against a wall). */
function abox(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, o: { top?: boolean; bottom?: boolean; skip?: number } = {}) {
  hexa(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], o)
}

/** A flat ring between two rectangles at height z, facing up or down. */
function ringCap(p: Part, o: Rect, i: Rect, z: number, up: boolean) {
  const O: V3[] = [[o.x0, o.y0, z], [o.x1, o.y0, z], [o.x1, o.y1, z], [o.x0, o.y1, z]]
  const I: V3[] = [[i.x0, i.y0, z], [i.x1, i.y0, z], [i.x1, i.y1, z], [i.x0, i.y1, z]]
  for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; qf(p, O[k], O[l], I[l], I[k], [0, 0, up ? 1 : -1]) }
}

/** Walls round a rectangle between z0 and z1, facing out (or in, toward a court). */
function walls(p: Part, r: Rect, z0: number, z1: number, inward = false) {
  const c: V3[] = [[r.x0, r.y0, 0], [r.x1, r.y0, 0], [r.x1, r.y1, 0], [r.x0, r.y1, 0]]
  const mx = (r.x0 + r.x1) / 2, my = (r.y0 + r.y1) / 2
  for (let k = 0; k < 4; k++) {
    const a = c[k], b = c[(k + 1) % 4]
    const out: V3 = [(a[0] + b[0]) / 2 - mx, (a[1] + b[1]) / 2 - my, 0]
    qf(p, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1], inward ? [-out[0], -out[1], 0] : out)
  }
}

/**
 * A smooth surface from a grid of points rows[k][i] (closed round i when
 * `closed`), facing away from `inside(p)` — a point inside the solid near p.
 */
function surface(p: Part, rows: V3[][], closed: boolean, inside: (q: V3) => V3) {
  const K = rows.length, N = rows[0].length
  const at = (k: number, i: number) => rows[Math.max(0, Math.min(K - 1, k))][closed ? (i + N) % N : Math.max(0, Math.min(N - 1, i))]
  const normal = (k: number, i: number): V3 => {
    const du = sub(at(k, i + 1), at(k, i - 1)), dv = sub(at(k + 1, i), at(k - 1, i))
    let n = nrm(cross(du, dv))
    const q = at(k, i)
    if (dot(n, sub(q, inside(q))) < 0) n = [-n[0], -n[1], -n[2]]
    return n
  }
  const M = closed ? N : N - 1
  for (let k = 0; k < K - 1; k++) for (let i = 0; i < M; i++) {
    const j = (i + 1) % N
    const a = at(k, i), b = at(k, j), c = at(k + 1, j), d = at(k + 1, i)
    const na = normal(k, i), nb = normal(k, j), nc = normal(k + 1, j), nd = normal(k + 1, i)
    p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
    p.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
  }
}

/** Evenly spaced positions along [a, b], about `pitch` apart, keeping `margin` clear of each end. */
function along(a: number, b: number, pitch: number, margin = 0) {
  const L = b - a - 2 * margin, n = Math.max(1, Math.round(L / pitch))
  return Array.from({ length: n + 1 }, (_, k) => a + margin + (L * k) / n)
}

export function build(detail: boolean) {
  const conc = new Part() // cream concrete: columns, soffit, fins, crown
  const win = new Part() // glazing (glows at night)
  const bronze = new Part() // louvres and seals
  const granite = new Part() // podium, ground floor, chambers
  const roof = new Part()
  const blue = new Part() // the painted inside of the crown

  const SEG = detail ? 16 : 10, TR = detail ? 7 : 2

  // ===== Podium ===========================================================
  walls(granite, rect(-PX, PX, -PY, PY), 0, FL)
  qf(roof, [-PX, -PY, FL], [PX, -PY, FL], [PX, PY, FL], [-PX, PY, FL], [0, 0, 1])

  // ===== Ground floor: two wings either side of the breezeway ============
  // Each wing: an outer block beyond the chamber, two arms either side of it,
  // and the chamber's half cone facing the atrium.
  const CHX = 28.7, CHA = 9.4, CHB = 22.9, LEAN = 2.0
  for (const s of [-1, 1]) {
    const xa = s * CHX, xb = s * WX
    const blk = (x0: number, x1: number, y0: number, y1: number) =>
      walls(granite, rect(Math.min(x0, x1), Math.max(x0, x1), y0, y1), FL, Z_LV)
    blk(xa, xb, -WY, WY)
    blk(s * 12.7, xa, CHB, WY)
    blk(s * 12.7, xa, -WY, -CHB)
    // The chamber: half an elliptic cone leaning in, from the floor to the slab.
    const n = detail ? 12 : 6
    const rows: V3[][] = [0, 1].map((t) => {
      const a = CHA - LEAN * t, b = CHB - LEAN * t * (CHB / CHA) * 0.45, z = FL + (Z_LV - FL) * t
      return Array.from({ length: n + 1 }, (_, i) => {
        const ph = Math.PI / 2 + (Math.PI * i) / n // the half facing the atrium
        return [xa + s * a * Math.cos(ph), b * Math.sin(ph), z] as V3
      })
    })
    surface(granite, rows, false, (q) => [xa, 0, q[2]])
    // Glass doors into the arms from the breezeway (detail only).
    if (detail) for (const y of [-27.6, 27.6]) {
      const x = s * 12.7 - s * 0.05
      qf(win, [x, y - 2.4, FL], [x, y + 2.4, FL], [x, y + 2.4, FL + 3.2], [x, y - 2.4, FL + 3.2], [-s, 0, 0])
    }
  }

  // ===== Louvred office floors (7–19.5 m) ================================
  // Slab edge and its underside (the ceiling over the ground floor and breezeway).
  walls(conc, rect(-LX - 0.3, LX + 0.3, -LY - 0.3, LY + 0.3), Z_LV, Z_LS)
  walls(conc, rect(-CXI, CXI, -CYI, CYI), Z_LV, Z_LS, true)
  ringCap(conc, rect(-LX - 0.3, LX + 0.3, -LY - 0.3, LY + 0.3), rect(-CXI, CXI, -CYI, CYI), Z_LV, false)
  ringCap(conc, rect(-LX - 0.3, LX + 0.3, -LY - 0.3, LY + 0.3), rect(-GX, GX, -GY, GY), Z_LS, true)
  // Glazing behind the louvres.
  walls(win, rect(-GX, GX, -GY, GY), Z_LS, Z_SOF)
  // Louvres: thin bronze blades from the slab to the soffit.
  const LP = detail ? 0.8 : 2.0, LW = detail ? 0.36 : 0.8
  const blade = (x: number, y: number, ax: 'x' | 'y', sgn: number) => {
    const d = LX - GX - 0.15 // blade depth, standing 0.15 m off the glass
    if (ax === 'y') { // on a long (mauka/makai) face: blade spans y
      const yo = sgn * LY, yi = sgn * (LY - d)
      hexa(bronze, [[x - LW / 2, yi, Z_LS], [x + LW / 2, yi, Z_LS], [x + LW / 2, yo, Z_LS], [x - LW / 2, yo, Z_LS]], [[x - LW / 2, yi, Z_SOF], [x + LW / 2, yi, Z_SOF], [x + LW / 2, yo, Z_SOF], [x - LW / 2, yo, Z_SOF]], { top: false, bottom: false })
    } else {
      const xo = sgn * LX, xi = sgn * (LX - d)
      hexa(bronze, [[xi, y - LW / 2, Z_LS], [xo, y - LW / 2, Z_LS], [xo, y + LW / 2, Z_LS], [xi, y + LW / 2, Z_LS]], [[xi, y - LW / 2, Z_SOF], [xo, y - LW / 2, Z_SOF], [xo, y + LW / 2, Z_SOF], [xi, y + LW / 2, Z_SOF]], { top: false, bottom: false })
    }
  }
  for (const sg of [-1, 1]) {
    for (const x of along(-LX, LX, LP, 0.2)) blade(x, 0, 'y', sg)
    for (const y of along(-LY, LY, LP, 0.6)) blade(0, y, 'x', sg)
  }
  // The state seal over the breezeway, mauka and makai.
  for (const sg of [-1, 1]) {
    const yb = sg * (LY + 0.12), yf = sg * (LY + 0.42), R = 2.2, zc = 12.6, n = detail ? 24 : 12
    const ring = (y: number) => Array.from({ length: n }, (_, i) => [R * Math.cos((2 * Math.PI * i) / n), y, zc + R * Math.sin((2 * Math.PI * i) / n)] as V3)
    const B = ring(yb), F = ring(yf)
    surface(bronze, [B, F], true, (q) => [0, q[1], zc])
    for (const [rg, y] of [[F, yf], [B, yb]] as [V3[], number][]) for (let i = 1; i < n - 1; i++) {
      const a = rg[0], b = rg[i], c = rg[i + 1]
      const f = cross(sub(b, a), sub(c, a))
      if (dot(f, [0, y === yf ? sg : -sg, 0]) >= 0) bronze.tri(a, b, c); else bronze.tri(a, c, b)
    }
    if (detail) { // a raised rim and boss so the seal reads as a medallion
      const r2 = 1.25, F2 = Array.from({ length: n }, (_, i) => [r2 * Math.cos((2 * Math.PI * i) / n), yf, zc + r2 * Math.sin((2 * Math.PI * i) / n)] as V3)
      const F3 = F2.map((q) => [q[0] * 0.8, yf + sg * 0.2, zc + (q[2] - zc) * 0.8] as V3)
      surface(bronze, [F2, F3], true, (q) => [0, yf, zc])
      for (let i = 1; i < n - 1; i++) {
        const a = F3[0], b = F3[i], c = F3[i + 1]
        if (dot(cross(sub(b, a), sub(c, a)), [0, sg, 0]) >= 0) bronze.tri(a, b, c); else bronze.tri(a, c, b)
      }
    }
  }
  // Atrium faces of the office floors: glass behind two gallery fronts.
  walls(win, rect(-CXI, CXI, -CYI, CYI), Z_LS, Z_SOF, true)
  for (const [z0, z1] of [[Z_LS, 8.4], [12.4, 13.6], [16.2, 17.2]]) {
    const o = rect(-CXI, CXI, -CYI, CYI), i = rect(-CXI + 0.4, CXI - 0.4, -CYI + 0.4, CYI - 0.4)
    walls(conc, i, z0, z1, true)
    ringCap(conc, o, i, z1, true)
    ringCap(conc, o, i, z0, false)
  }

  // ===== The palm columns =================================================
  for (const x of COLX) for (const y of COLY) {
    if (Math.abs(x) < 47 && Math.abs(y) < 36) continue // only the ring round the edge
    const edgeY = Math.abs(y) > 34, edgeX = Math.abs(x) > 45
    // How far the flare may reach each way: along a face, half a bay; outward, to the box edge.
    const ax = 6.5, ay = edgeY ? 3.9 : 7.0
    const r0 = 0.92, r1 = 0.8
    const rows: V3[][] = []
    // Shaft, tapering slightly upward like a palm trunk.
    rows.push(Array.from({ length: SEG }, (_, i) => { const a = (2 * Math.PI * i) / SEG; return [x + r0 * Math.cos(a), y + r0 * Math.sin(a), FL] as V3 }))
    for (let k = 0; k <= TR; k++) {
      const th = (Math.PI / 2) * (k / TR) * 0.97, f = 1 - Math.cos(th), z = Z_CAP + (Z_SOF - Z_CAP) * Math.sin(th) / Math.sin((Math.PI / 2) * 0.97)
      rows.push(Array.from({ length: SEG }, (_, i) => {
        const a = (2 * Math.PI * i) / SEG
        return [x + Math.cos(a) * (r1 + (ax - r1) * f), y + Math.sin(a) * (r1 + (ay - r1) * f), z] as V3
      }))
    }
    surface(conc, rows, true, (q) => [x, y, Math.min(q[2] - 1, Z_CAP)])
  }

  // ===== Soffit and the finned box (19.5–25.2 m) ==========================
  const OUT = rect(-HX, HX, -HY, HY), BG = rect(-HX + 1.3, HX - 1.3, -HY + 1.3, HY - 1.3)
  const COURT = rect(-CXI, CXI, -CYI, CYI)
  ringCap(conc, OUT, rect(-GX, GX, -GY, GY), Z_SOF, false)
  walls(conc, OUT, Z_SOF, Z_B0)
  ringCap(conc, OUT, BG, Z_B0, true)
  walls(win, BG, Z_B0, Z_B1)
  walls(conc, OUT, Z_B1, Z_B2)
  ringCap(conc, OUT, BG, Z_B1, false)
  ringCap(conc, OUT, rect(-HX + 1.6, HX - 1.6, -HY + 1.6, HY - 1.6), Z_B2, true)
  ringCap(roof, rect(-HX + 1.6, HX - 1.6, -HY + 1.6, HY - 1.6), rect(-TX, TX, -TY, TY), Z_B2, true)
  // Fins, from the glass out to the edge, about 1.9 m apart.
  const FP = detail ? 1.9 : 2.6, FW = detail ? 0.8 : 1.05
  for (const sg of [-1, 1]) {
    for (const x of along(-HX + 1.3, HX - 1.3, FP, 0.4)) abox(conc, x - FW / 2, x + FW / 2, sg > 0 ? HY - 1.3 : -HY, sg > 0 ? HY : -HY + 1.3, Z_B0, Z_B1, { top: false, bottom: false, skip: sg > 0 ? 0 : 2 })
    for (const y of along(-HY + 1.3, HY - 1.3, FP, 0.4)) abox(conc, sg > 0 ? HX - 1.3 : -HX, sg > 0 ? HX : -HX + 1.3, y - FW / 2, y + FW / 2, Z_B0, Z_B1, { top: false, bottom: false, skip: sg > 0 ? 3 : 1 })
    for (const sy of [-1, 1]) { // corner posts
      const x0 = sg > 0 ? HX - 1.3 : -HX, y0 = sy > 0 ? HY - 1.3 : -HY
      abox(conc, x0, x0 + 1.3, y0, y0 + 1.3, Z_B0, Z_B1, { top: false, bottom: false })
    }
  }
  // Balcony rails behind the fins (detail).
  if (detail) {
    const RG = rect(-HX + 1.25, HX - 1.25, -HY + 1.25, HY - 1.25)
    // a rail is a slim bar 1.1 m up, 0.05 m clear of the glass
    walls(bronze, RG, Z_B0 + 1.0, Z_B0 + 1.12)
    ringCap(bronze, rect(-HX + 1.25, HX - 1.25, -HY + 1.25, HY - 1.25), BG, Z_B0 + 1.12, true)
  }
  // Atrium face of the box: glass with fins standing into the court.
  walls(win, COURT, Z_SOF, Z_B1, true)
  for (const sg of [-1, 1]) {
    for (const x of along(-CXI, CXI, FP, 0.6)) abox(conc, x - FW / 2, x + FW / 2, sg > 0 ? CYI - 0.7 : -CYI, sg > 0 ? CYI : -CYI + 0.7, Z_SOF, Z_B1, { top: false, bottom: false, skip: sg > 0 ? 2 : 0 })
    for (const y of along(-CYI, CYI, FP, 0.6)) abox(conc, sg > 0 ? CXI - 0.7 : -CXI, sg > 0 ? CXI : -CXI + 0.7, y - FW / 2, y + FW / 2, Z_SOF, Z_B1, { top: false, bottom: false, skip: sg > 0 ? 1 : 3 })
  }
  // Soffit band round the atrium at the foot of the box.
  walls(conc, rect(-CXI + 0.8, CXI - 0.8, -CYI + 0.8, CYI - 0.8), Z_SOF - 0.9, Z_SOF, true)
  ringCap(conc, COURT, rect(-CXI + 0.8, CXI - 0.8, -CYI + 0.8, CYI - 0.8), Z_SOF - 0.9, false)

  // ===== Top floor, set back (25.2–31.0 m) ================================
  const TG = rect(-TX + 0.6, TX - 0.6, -TY + 0.6, TY - 0.6), TO = rect(-TX, TX, -TY, TY)
  walls(win, TG, Z_B2, Z_T1)
  walls(conc, TO, Z_T1, Z_T2)
  ringCap(conc, TO, TG, Z_T1, false)
  const TP = detail ? 2.4 : 4.8, TW = detail ? 0.45 : 0.9
  for (const sg of [-1, 1]) {
    for (const x of along(-TX + 0.6, TX - 0.6, TP, 0.3)) abox(conc, x - TW, x + TW, sg > 0 ? TY - 0.6 : -TY, sg > 0 ? TY : -TY + 0.6, Z_B2, Z_T1, { top: false, bottom: false, skip: sg > 0 ? 0 : 2 })
    for (const y of along(-TY + 0.6, TY - 0.6, TP, 0.3)) abox(conc, sg > 0 ? TX - 0.6 : -TX, sg > 0 ? TX : -TX + 0.6, y - TW, y + TW, Z_B2, Z_T1, { top: false, bottom: false, skip: sg > 0 ? 3 : 1 })
  }

  // ===== The crown =========================================================
  // A crater rim round the atrium (lidar): the roof rises from the top floor
  // to an opening about 19.6 m square, 35.9 m up, so the crown leans in over
  // the court. Its underside is painted blue, with cream ribs standing off
  // it and running up past the rim.
  const sq = (hx: number, hy: number, z: number): V3[] => [[-hx, -hy, z], [hx, -hy, z], [hx, hy, z], [-hx, hy, z]]
  const CRO = [[22.0, 21.6, Z_T2], [16.0, 15.8, 32.8], [12.4, 12.2, 35.1], [CRX + 0.5, CRY + 0.5, Z_CR]] as const
  const outerRings = CRO.map(([hx, hy, z]) => sq(hx, hy, z))
  for (let k = 0; k < outerRings.length - 1; k++) for (let e = 0; e < 4; e++) {
    const l = (e + 1) % 4, a = outerRings[k][e], b = outerRings[k][l], c = outerRings[k + 1][l], d = outerRings[k + 1][e]
    qf(roof, a, b, c, d, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 30])
  }
  ringCap(conc, rect(-CRX - 0.5, CRX + 0.5, -CRY - 0.5, CRY + 0.5), rect(-CRX, CRX, -CRY, CRY), Z_CR, true)
  ringCap(roof, rect(-TX, TX, -TY, TY), rect(-22.0, 22.0, -21.6, 21.6), Z_T2, true)
  const lo = sq(CXI, CYI, Z_B1), hi = sq(CRX, CRY, Z_CR)
  for (let k = 0; k < 4; k++) { const l = (k + 1) % 4; qf(blue, lo[k], lo[l], hi[l], hi[k], [-(lo[k][0] + lo[l][0]), -(lo[k][1] + lo[l][1]), -1]) }
  // Ribs: slim slanted blades from the foot of the funnel to just over the rim.
  const RP = detail ? 2.0 : 3.6, RW = detail ? 0.3 : 0.42
  for (let k = 0; k < 4; k++) {
    const l = (k + 1) % 4
    const L = len(sub(lo[l], lo[k])), n = Math.max(2, Math.round(L / RP))
    const along_: V3 = nrm(sub(lo[l], lo[k]))
    for (let i = 1; i < n; i++) {
      const t = i / n
      const p0: V3 = [lo[k][0] + (lo[l][0] - lo[k][0]) * t, lo[k][1] + (lo[l][1] - lo[k][1]) * t, lo[k][2]]
      const p1: V3 = [hi[k][0] + (hi[l][0] - hi[k][0]) * t, hi[k][1] + (hi[l][1] - hi[k][1]) * t, hi[k][2]]
      const up = nrm(sub(p1, p0)), tip: V3 = [p1[0] + up[0] * 0.9, p1[1] + up[1] * 0.9, p1[2] + up[2] * 0.9]
      let fn = nrm(cross(along_, up))
      if (fn[0] * p0[0] + fn[1] * p0[1] > 0) fn = [-fn[0], -fn[1], -fn[2]] // toward the court
      const off = (q: V3, d: number, w: number): V3 => [q[0] + fn[0] * d + along_[0] * w, q[1] + fn[1] * d + along_[1] * w, q[2] + fn[2] * d]
      const d0 = 0.08, d1 = detail ? 0.55 : 0.7
      hexa(conc,
        [off(p0, d0, -RW / 2), off(p0, d0, RW / 2), off(p0, d1, RW / 2), off(p0, d1, -RW / 2)],
        [off(tip, d0, -RW / 2), off(tip, d0, RW / 2), off(tip, d1, RW / 2), off(tip, d1, -RW / 2)])
    }
  }

  // ===== Materials and night ==============================================
  // Floodlights wash the columns and the soffit from below; the crown is lit from inside.
  const lit = (p: V3, n: V3) => (n[2] < -0.4 ? 0.85 : p[2] < Z_SOF ? 0.55 : 0.25)
  return [
    { part: conc, material: { ...finish('capitol-concrete', 0xe8e0d0), floodlight: lit } },
    { part: win, material: PALETTE.window },
    { part: bronze, material: finish('capitol-bronze', 0x4f3f33, 0.6) },
    { part: granite, material: finish('capitol-granite', 0x7f6f63) },
    { part: roof, material: PALETTE.roof },
    { part: blue, material: { ...finish('capitol-crown-blue', 0x5f7aa3), floodlight: () => 0.6 } },
  ] as Array<{ part: Part; material: MaterialSpec }>
}

if (import.meta.main) {
  const extras = { landmark: 'Hawaiʻi State Capitol', wikidata: 'Q1290002' }
  writeModel('Hawaiʻi State Capitol', ID, build(false), extras, 6500)
  writeModel('Hawaiʻi State Capitol', ID, build(true), extras, 40000, `${ID}.detail`)
}
