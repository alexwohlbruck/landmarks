/**
 * Pavilhão da Bienal — Pavilhão Ciccillo Matarazzo, formerly Palácio das
 * Indústrias (1951–54, Oscar Niemeyer and Hélio Uchôa), Parque Ibirapuera,
 * São Paulo — original procedural geometry, CC0-1.0.
 * bun generators/sao-paulo-bienal-pavilion.ts [out.glb]
 *
 * Map frame: x east, y north, z up, metres; origin at the OSM outline's
 * centroid (-46.6545931, -23.5884772) on the ground. Built turned to bearing
 * 52.4°: the model's +y runs along the building's 250 m length to the
 * north-east end; +x faces south-east, toward the Marquise.
 *
 * What makes it the Bienal: a very long, flat white box, 250 × 50 m; a dark
 * glazed ground floor set back behind a row of round columns, so the upper
 * floors float over it; the upper floors' long faces covered in grey
 * brise-soleil of vertical fins in three storey bands, between solid
 * white bands; plain white ends; an entrance slab on raking struts.
 *
 * Sources:
 * - Plan: OSM way/27030314 (height 22.409, source pmsp): a rectangle
 *   49.9 m × 252 m, with a 29 × 11.4 m wing out of the south-east face,
 *   where an entrance canopy on struts reaches out toward the Marquise
 *   (p4, the struts and slab at the right).
 * - Height: OSM 22.4 m (pmsp), published.
 * - Section: p3 and p4: the ground floor is glazed about 3 m behind the
 *   column line, its glass about 6.5 m tall with mullions about 2.5 m
 *   apart and a transom (p1, p6); the upper block's louvres run in three
 *   storey bands (p1, p3) parted by thin white floor lines, between a white
 *   bottom band about 1.5 m deep and a thin white top band (heights read
 *   from the photos, estimated). The first model drew two bands.
 * - Columns: 10 m apart along both long faces (the bay rhythm in p3 and p4;
 *   estimated), round, about 1.1 m across, painted grey today (p1).
 * - Louvres: vertical fins (p1, p4) set in 5 m panels: drawn as a grey
 *   metal panel per bay and band with white fin strips every 1.25 m
 *   running through the three bands; the fins themselves are thinner and
 *   denser. The 1950s fins (p4) were set at varying angles in a
 *   patchwork; today's (p1, p3) read evenly grey, as drawn.
 * - End walls: p1 shows an end plain white; the first model's window band
 *   on the ends had no evidence and is gone.
 * - Entrance canopy: p4 — a long slab lower than the soffit, carried near
 *   its tip on V-shaped pairs of raking struts.
 *
 * Photos (Wikimedia Commons, all evidence):
 *   p1 "Detalhe do Pavilhão Ciccillo Matarazzo.JPG" — Ana Carolina Terzian, CC BY-SA 4.0
 *   p2 "Parque Ibirapuera com o Pavilhão da Bienal em 2025.jpg" — Boaventuravinicius, CC BY 4.0 (far, from the west)
 *   p3 "Pavilhão da Bienal São Paulo.jpg" — Luisa Panza, CC BY-SA 4.0 (the louvres over the glazed ground floor)
 *   p4 "Werner Haberkorn - Vista pontual do Palácio das Indústrias. no Parque do Ibirapuera. São Paulo-SP.jpg"
 *      — Werner Haberkorn / Fotolabor / Museu Paulista, public domain (1950s)
 *   p5 "Pavilhão da Bienal (Parque Ibirapuera), São Paulo, SP, Brasil. (32837397201).jpg" — paulisson miura, CC BY 2.0
 *   p6 "Hall do Pavilhão da Bienal de São Paulo.jpg" — Luisa Panza, CC BY-SA 4.0 (the glazing and columns from inside)
 *
 * Estimated: storey heights, the column spacing and size, the entrance
 * canopy's height and struts. Left out: the Marquise (relation/2738162),
 * which meets the building's south-west corner; the ramps and the curved
 * mezzanines inside, which no outside photo shows through the glass.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const column = new Part(), white = new Part(), glass = new Part(), louvre = new Part(), trim = new Part(), roof = new Part()

const X0 = -26.0, X1 = 23.9, Y0 = -124.9, Y1 = 127.0 // the upper block (OSM)
const H = 22.4
const Z_UP = 6.5 // underside of the upper block
const SET = 3.0 // ground-floor glass behind the column line
const P = (x: number, y: number, z: number): V3 => [x, y, z]

/** An axis-aligned box, all six sides optional; walls to `w`, top to `t`. */
function box(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, w: Part, t: Part = w, bottom = true) {
  w.quad(P(x0, y0, z0), P(x1, y0, z0), P(x1, y0, z1), P(x0, y0, z1))
  w.quad(P(x1, y0, z0), P(x1, y1, z0), P(x1, y1, z1), P(x1, y0, z1))
  w.quad(P(x1, y1, z0), P(x0, y1, z0), P(x0, y1, z1), P(x1, y1, z1))
  w.quad(P(x0, y1, z0), P(x0, y0, z0), P(x0, y0, z1), P(x0, y1, z1))
  t.quad(P(x0, y0, z1), P(x1, y0, z1), P(x1, y1, z1), P(x0, y1, z1))
  if (bottom && z0 > 0.01) w.quad(P(x0, y0, z0), P(x0, y1, z0), P(x1, y1, z0), P(x1, y0, z0))
}

// ground floor: the glazed box set back under the upper block
box(X0 + SET, X1 - SET, Y0 + SET, Y1 - SET, 0, Z_UP, glass, white, false)
// the upper block, with a slight lip round its roof
box(X0, X1, Y0, Y1, Z_UP, H - 0.6, white, white)
box(X0, X1, Y0, Y1, H - 0.6, H, trim, roof)
// a lower roof inset, so the parapet reads
roof.quad(P(X0 + 1.2, Y0 + 1.2, H + 0.02), P(X1 - 1.2, Y0 + 1.2, H + 0.02), P(X1 - 1.2, Y1 - 1.2, H + 0.02), P(X0 + 1.2, Y1 - 1.2, H + 0.02))

// columns along both long faces, 10 m apart (p3, p4): round, 1.1 m across,
// painted grey today (p1)
{
  const r = 0.55, n = 12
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
    col(X0 + 1.2, y)
    col(X1 - 1.2, y)
  }
}

// the ground floor's glazing: pale mullions every 2.5 m and a transom (p3)
{
  for (const [face, x] of [[-1, X0 + SET - 0.04], [1, X1 - SET + 0.04]] as [number, number][]) {
    const bar = (ya: number, yb: number, z0: number, z1: number) =>
      face < 0 ? trim.quad(P(x, yb, z0), P(x, ya, z0), P(x, ya, z1), P(x, yb, z1)) : trim.quad(P(x, ya, z0), P(x, yb, z0), P(x, yb, z1), P(x, ya, z1))
    for (let y = Y0 + SET + 2.5; y < Y1 - SET - 1; y += 2.5) bar(y - 0.09, y + 0.09, 0, Z_UP)
    bar(Y0 + SET, Y1 - SET, 2.9, 3.1)
  }
}

// The upper floors' long faces (p1, p3, p4): three storey bands of
// brise-soleil between a white bottom band (6.5–8.0 m) and a white top
// band, the bands parted by white floor lines. Each band is a run of 5 m
// panels of vertical fins: drawn as a slate panel per bay and band, the
// fins over them as white strips every 1.25 m through the three bands, which is how the face reads
// from across the park, grey with a fine vertical grain.
{
  const bands: [number, number][] = [[8.0, 12.2], [12.5, 16.7], [17.0, 21.2]]
  const off = 0.05, fin = 0.15
  for (const [face, x] of [[-1, X0], [1, X1]] as [number, number][]) {
    const q = (ya: number, yb: number, z0: number, z1: number, d: number, part: Part) => {
      const xx = x + face * d
      if (face < 0) part.quad(P(xx, yb, z0), P(xx, ya, z0), P(xx, ya, z1), P(xx, yb, z1))
      else part.quad(P(xx, ya, z0), P(xx, yb, z0), P(xx, yb, z1), P(xx, ya, z1))
    }
    for (let y = Y0 + 1.0; y < Y1 - 1.0 - 0.1; y += 5) {
      const ya = y + 0.12, yb = Math.min(y + 5, Y1 - 1.0) - 0.12
      for (const [z0, z1] of bands) q(ya, yb, z0, z1, off, louvre)
      {
        const z0 = bands[0][0], z1 = bands[2][1]
        // the fins: thin white strips through all three bands, their edges turned back to the panels
        for (let f = 1; f < 4; f++) {
          const yf = ya + ((yb - ya) * f) / 4
          q(yf - 0.08, yf + 0.08, z0, z1, off + fin, white)
          // the fin's two sides, facing along the building
          const xa = x + face * off, xb = x + face * (off + fin)
          for (const [yy, dir] of [[yf - 0.08, -1], [yf + 0.08, 1]] as [number, number][]) {
            const a = P(xa, yy, z0), b = P(xb, yy, z0), c = P(xb, yy, z1), d = P(xa, yy, z1)
            if (dir * face < 0) white.quad(a, b, c, d)
            else white.quad(b, a, d, c)
          }
        }
      }
    }
  }
  // the end walls are plain white (p1)
}

// The entrance canopy out of the south-east face (p4): a long slab about
// 5 m up, lower than the upper block's soffit, carried near its tip on a
// V of two raking struts each side, which meet at the ground.
{
  const xa = X1, xb = 53.2, ya = -44.9, yb = -33.5, z0 = 5.0, z1 = 5.8
  box(xa, xb, ya, yb, z0, z1, white, roof)
  for (const y of [ya + 1.2, yb - 1.2]) {
    const foot = xb - 8
    for (const top of [xb - 15, xb - 1.5]) {
      const s0: V3[] = [P(foot - 0.4, y - 0.35, 0), P(foot + 0.4, y - 0.35, 0), P(foot + 0.4, y + 0.35, 0), P(foot - 0.4, y + 0.35, 0)]
      const s1: V3[] = [P(top - 0.4, y - 0.35, z0), P(top + 0.4, y - 0.35, z0), P(top + 0.4, y + 0.35, z0), P(top - 0.4, y + 0.35, z0)]
      white.sweep([s0, s1])
    }
  }
}

const parts = [
  { part: white, material: finish('bienal-white', 0xeeece6) },
  { part: glass, material: PALETTE.window },
  { part: louvre, material: finish('bienal-louvre', 0xb4bac0, 0.6) }, // grey metal fins, unlit at night (p1, p3)
  { part: column, material: finish('bienal-column', 0x7f8a94) },
  { part: trim, material: PALETTE.trim },
  { part: roof, material: finish('bienal-roof', 0xd3d2cd) }, // the roof is pale concrete in p2
]
const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Pavilhão da Bienal', parts, {
  license: 'CC0-1.0', bearing: 52.4, elevation: 0, height: H,
  frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
  replaces: ['way/27030314'],
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = process.argv[2] ?? new URL('../models/sao-paulo-bienal-pavilion.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
