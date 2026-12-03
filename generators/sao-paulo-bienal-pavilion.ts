/**
 * Pavilhão da Bienal — Pavilhão Ciccillo Matarazzo, formerly Palácio das
 * Indústrias (1951–54, Oscar Niemeyer and Hélio Uchôa), Parque Ibirapuera,
 * São Paulo — original procedural geometry, CC0-1.0.
 * bun generators/sao-paulo-bienal-pavilion.ts [out.glb] [out.detail.glb]
 *
 * Map frame: x east, y north, z up, metres; origin at the OSM outline's
 * centroid (-46.6545931, -23.5884772) on the ground. Built turned to bearing
 * 52.4°: the model's +y runs along the building's 250 m length to the
 * north-east end; +x faces south-east, toward the Marquise.
 *
 * Levels of detail: a low model (under 5,000 triangles) and a detail model
 * (models/sao-paulo-bienal-pavilion.detail.glb, from zoom 16), the same
 * building one step finer: the brise-soleil as fins instead of grouped
 * panels, the ground floor's glazing in bays with transoms, the soffit's
 * beams and rounder columns.
 *
 * What makes it the Bienal: a very long, flat white box, 250 × 50 m; a dark
 * glazed ground floor set well back behind a row of round grey columns, so
 * the upper floors float over a deep white soffit; the upper floors' long
 * faces covered in pale brise-soleil of vertical fins in three storey bands
 * on a dark frame; plain white ends; an entrance slab on V struts.
 *
 * Feature list (the detail bar), each with its photo, and where it is:
 *  1. the long white box on its OSM outline, 22.4 m (p2)            low+detail
 *  2. the glazed ground floor set back under the box (p1, p3, p7)   low+detail
 *     its mullions in bays and two transoms (p1, p5, p8)             detail
 *  3. round grey columns along both long faces (p1, p3, p7)         low+detail
 *  4. the brise-soleil: three bands on a dark frame grid (p1, p3)   low (panels)
 *     the fins themselves, pale blades (p3, p7)                     detail
 *  5. the thin white slab edge under the fins and the white top
 *     band (p3, p7)                                                 low+detail
 *  6. plain white end walls (p1)                                    low+detail
 *  7. the entrance slab on two V struts (p4, p10)                   low+detail
 *  8. the soffit's cross beams over the overhang (p1, p3, p7)        detail
 *  9. the roof's lip and its pale concrete (p2)                     low+detail
 *  Left out: the ramps and curved mezzanines inside (p11), which no
 *  outside photo shows through the glass; the stone retaining wall and
 *  curved balcony of p9, which can't be placed from the open evidence; the
 *  red cable along the slab edge (p7); lights and grilles under the slabs.
 *
 * Sources:
 * - Plan: OSM way/27030314 (height 22.409, source pmsp): a rectangle
 *   49.9 m × 252 m, with a 29 × 11.4 m wing out of the south-east face,
 *   where the entrance slab on struts reaches out toward the Marquise
 *   (p4, p10).
 * - Height: OSM 22.4 m (pmsp), published.
 * - Section (heights read from the photos, estimated): the upper block's
 *   underside at 6.5 m; a thin white slab edge to 7.3 m (p3, p7); three
 *   bands of fins to 20.6 m, parted by dark frame rails (p3), the first
 *   model's white floor lines were wrong; a white top band to the roof
 *   (p3). The ground floor's glass stands about 5 m in from the faces (the
 *   deep soffit in p1, p3, p7; the first model's 3 m was too shallow), the
 *   columns just in front of it.
 * - Columns: 10 m apart along both long faces (the bay rhythm in p1, p3;
 *   estimated), round, about 1.1 m across, painted blue-grey (p1).
 * - Brise-soleil: pale grey blades about 0.5 m wide (p7) at about 0.45 m,
 *   on a dark frame with rails between the bands (p3). The low model draws
 *   each band as pale panels 10 m long on the dark frame; the detail model
 *   draws a blade about every 0.75 m, one step coarser than the real ones.
 *   The 1950s fins were set at varying angles in a patchwork (p4, p9,
 *   p10); today's read evenly (p1, p3, p7), as drawn.
 * - Glazing: dark steel mullions about 1.7 m apart, transoms at about 2.4
 *   and 4.6 m (p1, p5, p8).
 * - Entrance slab: p10 — a long slab lower than the soffit, carried on two
 *   V-shaped pairs of raking struts.
 *
 * Photos (Wikimedia Commons, all evidence):
 *   p1 "Detalhe do Pavilhão Ciccillo Matarazzo.JPG" — Ana Carolina Terzian, CC BY-SA 4.0
 *   p2 "Parque Ibirapuera com o Pavilhão da Bienal em 2025.jpg" — Boaventuravinicius, CC BY 4.0 (far, from the west)
 *   p3 "Pavilhão da Bienal São Paulo.jpg" — Luisa Panza, CC BY-SA 4.0 (the fins over the glazed ground floor)
 *   p4 "Werner Haberkorn - Vista pontual do Palácio das Indústrias. no Parque do Ibirapuera. São Paulo-SP.jpg"
 *      — Werner Haberkorn / Fotolabor / Museu Paulista, public domain (1950s)
 *   p5 "Pavilhão da Bienal (Parque Ibirapuera), São Paulo, SP, Brasil. (32837397201).jpg" — paulisson miura, CC BY 2.0
 *   p6 "Hall do Pavilhão da Bienal de São Paulo.jpg" — Luisa Panza, CC BY-SA 4.0 (the glazing and columns from inside)
 *   p7 "Pavilhão da Bienal de São Paulo.jpg" — Luisa Panza, CC BY-SA 4.0 (the fins and soffit from below)
 *   p8 "Pavilhão Ciccillo Matarazzo Parque Ibirapuera São Paulo 2019-5859.jpg" — Paul R. Burley, CC BY-SA 4.0 (the glazing from inside)
 *   p9 "Pavilhão Ciccillo Matarazzo.JPG" — Dornicke, public domain (2000s, the fins in a patchwork)
 *   p10 "Pavilhão Ciccillo Matarazzo, Marquise 1.JPG" — Dornicke, public domain (the entrance slab and V struts)
 *   p11 "Ibirapuera, Pavilhão Ciccillo Matarazzo (biennale) 03.JPG" — Sailko, CC BY 3.0 (inside)
 *
 * Estimated: storey and band heights, the column spacing and size, the
 * glass's setback, the entrance slab's height and struts.
 * Still differs: the Marquise (relation/2738162), which meets the
 * building's south-west corner, is not part of this model.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const X0 = -26.0, X1 = 23.9, Y0 = -124.9, Y1 = 127.0 // the upper block (OSM)
const H = 22.4
const Z_UP = 6.5 // underside of the upper block
const Z_EDGE = 7.3 // top of the white slab edge
const Z_FIN = 20.6 // top of the fins; white band above
const SET = 5.0 // ground-floor glass in from the faces
const COL_IN = 4.2 // column centres in from the long faces
const P = (x: number, y: number, z: number): V3 => [x, y, z]

/** A quad wound to face along n. */
function face(part: Part, n: V3, a: V3, b: V3, c: V3, d: V3) {
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]]
  const k = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  if (k[0] * n[0] + k[1] * n[1] + k[2] * n[2] >= 0) part.quad(a, b, c, d)
  else part.quad(d, c, b, a)
}

/** An axis-aligned box: walls to `w`, top to `t`, underside unless it sits on the ground or `bottom` is false. */
function box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, w: Part, t: Part = w, bottom = true) {
  face(w, [0, -1, 0], P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1))
  face(w, [1, 0, 0], P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1))
  face(w, [0, 1, 0], P(x1, y1, z0), P(x0, y1, z0), P(x0, y1, z1), P(x1, y1, z1))
  face(w, [-1, 0, 0], P(x0, y1, z0), P(x0, y0, z0), P(x0, y0, z1), P(x0, y1, z1))
  face(t, [0, 0, 1], P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1))
  if (bottom && z0 > 0.01) face(w, [0, 0, -1], P(x0, y0, z0), P(x0, y1, z0), P(x1, y1, z0), P(x1, y0, z0))
}

export function build(detail: boolean) {
  const column = new Part(), white = new Part(), glass = new Part(), fin = new Part(), frame = new Part(), roof = new Part()

  // --- The ground floor: the glazed box set well back under the upper block.
  box(X0 + SET, X1 - SET, Y0 + SET, Y1 - SET, 0, Z_UP, glass, white, false)
  // --- The upper block: white, its long faces' fin zone dark (the frame
  // behind the fins, p3), with a lip round the roof and a lower roof inside it.
  box(X0, X1, Y0, Y1, Z_UP, H - 0.5, white, white)
  box(X0 - 0.15, X1 + 0.15, Y0 - 0.15, Y1 + 0.15, H - 0.5, H, white, roof)
  face(roof, [0, 0, 1], P(X0 + 1.0, Y0 + 1.0, H + 0.02), P(X1 - 1.0, Y0 + 1.0, H + 0.02), P(X1 - 1.0, Y1 - 1.0, H + 0.02), P(X0 + 1.0, Y1 - 1.0, H + 0.02))
  for (const [s, x] of [[-1, X0], [1, X1]] as [number, number][]) {
    const xx = x + s * 0.04
    face(frame, [s, 0, 0], P(xx, Y0 + 0.4, Z_EDGE), P(xx, Y1 - 0.4, Z_EDGE), P(xx, Y1 - 0.4, Z_FIN), P(xx, Y0 + 0.4, Z_FIN))
  }

  // --- Columns along both long faces, 10 m apart, just in front of the
  // glass (p1, p3, p7): round, 1.1 m across, blue-grey.
  {
    const r = 0.55, n = detail ? 16 : 12
    const col = (cx: number, cy: number) => {
      for (let i = 0; i < n; i++) {
        const a0 = (i / n) * 2 * Math.PI, a1 = ((i + 1) / n) * 2 * Math.PI
        const p = (a: number, z: number): V3 => [cx + r * Math.cos(a), cy + r * Math.sin(a), z]
        const nn = (a: number): V3 => [Math.cos(a), Math.sin(a), 0]
        column.tri(p(a0, 0), p(a1, 0), p(a1, Z_UP), undefined, undefined, undefined, [nn(a0), nn(a1), nn(a1)])
        column.tri(p(a0, 0), p(a1, Z_UP), p(a0, Z_UP), undefined, undefined, undefined, [nn(a0), nn(a1), nn(a0)])
      }
    }
    for (let y = Y0 + 6; y < Y1 - 4; y += 10) {
      col(X0 + COL_IN, y)
      col(X1 - COL_IN, y)
      if (detail) {
        // the soffit's cross beams, from the column out to the face (p1, p3, p7)
        for (const [xa, xb] of [[X0, X0 + SET], [X1 - SET, X1]]) box(xa, xb, y - 0.25, y + 0.25, Z_UP - 0.6, Z_UP, white, white)
      }
    }
  }

  // --- The ground floor's glazing (detail): dark mullions about 1.7 m apart
  // and transoms at 2.4 and 4.6 m (p1, p5, p8), on all four faces.
  if (detail) {
    const xa = X0 + SET, xb = X1 - SET, ya = Y0 + SET, yb = Y1 - SET, o = 0.05, w = 0.08
    const runs: [V3, V3, V3][] = [
      // start, end, outward normal
      [P(xa - o, ya, 0), P(xa - o, yb, 0), [-1, 0, 0]],
      [P(xb + o, ya, 0), P(xb + o, yb, 0), [1, 0, 0]],
      [P(xa, ya - o, 0), P(xb, ya - o, 0), [0, -1, 0]],
      [P(xa, yb + o, 0), P(xb, yb + o, 0), [0, 1, 0]],
    ]
    for (const [a, b, n] of runs) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), dx = (b[0] - a[0]) / L, dy = (b[1] - a[1]) / L
      const at = (s: number, z: number): V3 => [a[0] + dx * s, a[1] + dy * s, z]
      const m = Math.round(L / 1.7)
      for (let k = 1; k < m; k++) {
        const s = (L * k) / m
        face(frame, n, at(s - w, 0), at(s + w, 0), at(s + w, Z_UP), at(s - w, Z_UP))
      }
      for (const z of [2.4, 4.6]) face(frame, n, at(0, z - w), at(L, z - w), at(L, z + w), at(0, z + w))
    }
  }

  // --- The brise-soleil on the long faces (p1, p3, p7): three bands from
  // the slab edge to the top band, on the dark frame.
  {
    const bands: [number, number][] = []
    const BH = (Z_FIN - Z_EDGE) / 3, RAIL = 0.3
    for (let k = 0; k < 3; k++) bands.push([Z_EDGE + k * BH + (k ? RAIL / 2 : 0.1), Z_EDGE + (k + 1) * BH - (k < 2 ? RAIL / 2 : 0.1)])
    for (const [s, x] of [[-1, X0], [1, X1]] as [number, number][]) {
      if (!detail) {
        // low: each band as pale panels 10 m long, proud of the dark frame,
        // the rails between the bands showing dark (the posts barely: the
        // faces read as horizontal bands in p1, p2, p7)
        for (let y = Y0 + 0.4; y < Y1 - 0.5; y += 10) {
          const ya = y + 0.03, yb = Math.min(y + 10, Y1 - 0.4) - 0.03
          for (const [z0, z1] of bands) {
            const xo = x + s * 0.4, xi = x
            face(fin, [s, 0, 0], P(xo, ya, z0), P(xo, yb, z0), P(xo, yb, z1), P(xo, ya, z1))
            face(fin, [0, 0, 1], P(xi, ya, z1), P(xo, ya, z1), P(xo, yb, z1), P(xi, yb, z1))
            face(fin, [0, 0, -1], P(xi, ya, z0), P(xo, ya, z0), P(xo, yb, z0), P(xi, yb, z0))
            face(fin, [0, -1, 0], P(xi, ya, z0), P(xo, ya, z0), P(xo, ya, z1), P(xi, ya, z1))
            face(fin, [0, 1, 0], P(xi, yb, z0), P(xo, yb, z0), P(xo, yb, z1), P(xi, yb, z1))
          }
        }
      } else {
        // detail: a blade about every 0.75 m, about 0.5 m wide and turned
        // along the face, as in p7, so head-on they cover most of the frame
        // as in p3; and the rails between the bands
        const pitch = 0.75, n = Math.round((Y1 - Y0 - 0.8) / pitch), step = (Y1 - Y0 - 0.8) / n
        const depth = 0.35, half = 0.06, skew = 0.4
        for (let i = 0; i < n; i++) {
          const yc = Y0 + 0.4 + step * (i + 0.5)
          for (const [z0, z1] of bands) {
            // the blade: its outer edge skewed along y, a thin slab
            const a = P(x + s * 0.06, yc - half, z0), b = P(x + s * (0.06 + depth), yc - half + skew, z0)
            const c = P(x + s * (0.06 + depth), yc + half + skew, z0), d = P(x + s * 0.06, yc + half, z0)
            const up = (p: V3): V3 => [p[0], p[1], z1]
            face(fin, [s * 0.3, -1, 0], a, b, up(b), up(a))
            face(fin, [s, 0, 0], b, c, up(c), up(b))
            face(fin, [-s * 0.3, 1, 0], c, d, up(d), up(c))
          }
        }
        for (let k = 1; k < 3; k++) {
          const z = Z_EDGE + k * BH
          box(Math.min(x, x + s * 0.55), Math.max(x, x + s * 0.55), Y0 + 0.4, Y1 - 0.4, z - 0.12, z + 0.12, frame, frame)
        }
      }
    }
    // the end walls are plain white (p1)
  }

  // --- The entrance slab out of the south-east face (p4, p10): a long slab
  // about 5 m up, lower than the soffit, carried near its tip on a V of
  // raking struts each side, which meet at the ground.
  {
    const xa = X1, xb = 53.2, ya = -44.9, yb = -33.5, z0 = 5.0, z1 = 5.8
    box(xa, xb, ya, yb, z0, z1, white, roof)
    if (detail) {
      // its thicker edge, a fascia turned up round the three free sides (p10)
      box(xb - 0.3, xb, ya, yb, z1, z1 + 0.35, white, white, false)
      box(xa, xb - 0.3, ya, ya + 0.3, z1, z1 + 0.35, white, white, false)
      box(xa, xb - 0.3, yb - 0.3, yb, z1, z1 + 0.35, white, white, false)
    }
    for (const y of [ya + 1.2, yb - 1.2]) {
      const foot = xb - 8
      for (const top of [xb - 15, xb - 1.5]) {
        const s0: V3[] = [P(foot - 0.4, y - 0.35, 0), P(foot + 0.4, y - 0.35, 0), P(foot + 0.4, y + 0.35, 0), P(foot - 0.4, y + 0.35, 0)]
        const s1: V3[] = [P(top - 0.4, y - 0.35, z0), P(top + 0.4, y - 0.35, z0), P(top + 0.4, y + 0.35, z0), P(top - 0.4, y + 0.35, z0)]
        white.sweep([s0, s1])
      }
    }
  }

  return [
    { part: white, material: finish('bienal-white', 0xeeece6) },
    { part: glass, material: PALETTE.window },
    { part: fin, material: finish('bienal-louvre', detail ? 0xd3d6d8 : 0xbfc4c8, 0.6) }, // pale metal blades, unlit at night (p1, p3, p7)
    { part: column, material: finish('bienal-column', 0x949da6) },
    { part: frame, material: finish('bienal-frame', 0x4a5057) }, // the dark frame behind the fins, and the glazing's mullions
    { part: roof, material: finish('bienal-roof', 0xd3d2cd) }, // the roof is pale concrete in p2
  ]
}

if (import.meta.main) {
  const meta = {
    license: 'CC0-1.0', bearing: 52.4, elevation: 0, height: H,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
    replaces: ['way/27030314'],
  }
  const outs = [
    [process.argv[2] ?? new URL('../models/sao-paulo-bienal-pavilion.glb', import.meta.url).pathname, false, 5000, 256000],
    [process.argv[3] ?? new URL('../models/sao-paulo-bienal-pavilion.detail.glb', import.meta.url).pathname, true, 40000, 1500000],
  ] as const
  for (const [out, detail, maxTris, maxBytes] of outs) {
    const parts = build(detail)
    const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
    if (triangles > maxTris) throw new Error(`Triangle budget exceeded: ${triangles}`)
    const glb = writeGlb('Pavilhão da Bienal', parts, meta)
    if (glb.length > maxBytes) throw new Error(`File budget exceeded: ${glb.length}`)
    await Bun.write(out, glb)
    console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
  }
}
