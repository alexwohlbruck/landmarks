/**
 * One World Trade Center — original procedural geometry, CC0-1.0.
 * bun generators/one-world-trade-center.ts
 *
 * x/y run along the tower's square faces (the catalog applies the 27.4°
 * bearing), z is metres up. Anchor at the OSM outline's centre
 * (way/713565776), 40.7130000,-74.0131893. David Childs of SOM, 2014.
 *
 * The tower is an elongated square antiprism: four isosceles triangles stand
 * on the podium's edges and rise to the corners of a square turned 45°, and
 * four inverted ones hang from that square's edges to the base corners, so
 * the plan is an octagon half way up. That shape is the building's identity
 * and is exact.
 *
 * PUBLISHED (https://en.wikipedia.org/wiki/One_World_Trade_Center): podium
 * 185 ft (56.4 m), roof with parapet 417 m, tip 1,776 ft (541.3 m), eight
 * triangles from the 20th floor up, glass fins on stainless panels round the
 * podium. The office slab spacing of 13 ft 4 in is from
 * https://cdn.archilovers.com/projects/d9ddddde-e0d4-4a0b-8326-81d53b479c75.pdf
 *
 * MEASURED: plan from OSM (ODbL), a 65 m square; USGS 3DEP lidar
 * NY_NewYorkCity (flown March–April 2014), above the plaza: coping 417 m, ring platform 427 m between 15 and 22 m
 * out, tip 541.3 m, and four stays on the square's diagonals running from
 * 4 m out at 456 m to 12.7 m out at 430 m.
 *
 * CHANGED in the 2026 rework, on that evidence: the triangles are flat (they
 * had an invented crease) and reach the coping without an upright parapet;
 * the ring is its real 44 m across and 10 m high (it was 36 m and 4 m); the
 * mast has its seven platforms, pale sleeves, cone and stays.
 *
 * PHOTOS:
 * - https://commons.wikimedia.org/wiki/File:One_World_Trade_Center,_top_and_spire.JPG (Opencooper, CC0)
 * - https://commons.wikimedia.org/wiki/File:One_World_Trade_Center_at_blue_hour,_New_York_City.jpg (Christian David, CC BY-SA 4.0)
 * - https://commons.wikimedia.org/wiki/File:One_World_Trade_Center_in_April_2016.jpg (Ron Cogswell, CC BY 2.0)
 * - https://commons.wikimedia.org/wiki/File:2024-05-20_15_07_24_View_toward_One_World_Trade_Center_from_the_east_end_of_the_Liberty_Street_Bridge_over_New_York_State_Route_9A_(West_Side_Highway)_in_Manhattan,_New_York_City,_New_York.jpg (Famartin, CC BY-SA 4.0)
 * - https://commons.wikimedia.org/wiki/File:2025_-_Freedom_tower.jpg (Oleg Yunakov, CC BY-SA 4.0)
 * - https://commons.wikimedia.org/wiki/File:Looking_Up_At_One_World_Trade_Center.jpg (Liam Enea, CC BY-SA 2.0)
 * - https://commons.wikimedia.org/wiki/File:CBP_Returns_to_the_Freedom_Tower_WTC_(29162542284).jpg (U.S. Customs and Border Protection, PD)
 *
 * ESTIMATED from the photos: the mast's stages, the ring's rails and struts,
 * the louvres at 355–378 m, the podium's nine rows of fins, band widths and
 * the floors above 380 m. Mullions and podium fins are drawn at every
 * second joint, 3.05 m apart, so that they don't shimmer. The two glass tints stand for the
 * different sky each set of triangles reflects. NOT MODELLED: the street
 * entrances, for want of a clear open photo; antennas and window-washing gear.
 *
 * Night: LED fixtures light the mast from each platform up to the beacon, so
 * it carries a floodlight wash and `neon-floodlight` bands above the platforms (STYLE.md, "Night"); the
 * curtain wall glows as `window`. The light's colour changes by occasion.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { FLOODLIGHT } from './palette'
import { Face, panes, writeCloser } from './closer-kit'

type XY = [number, number]
const H = 32.6 // podium half-width, from the OSM outline
const T = H - .5 // tower base half-width, leaving a coping lip on the podium
const Z0 = 56.4, ZR = 417
const ARRIS = 1.1
const unit = (v: V3): V3 => { const l = Math.hypot(...v); return v.map(n => n / l) as V3 }
const add = (a: V3, b: V3, s = 1): V3 => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]
const sub = (a: V3, b: V3) => add(a, b, -1)
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]
const at = (r: XY[], z: number): V3[] => r.map(([x, y]) => [x, y, z])
const square = (h: number): XY[] => [[-h, -h], [h, -h], [h, h], [-h, h]]
const diamond = (h: number): XY[] => [[0, -h], [h, 0], [0, h], [-h, 0]]

function quadN(p: Part, a: V3, b: V3, c: V3, d: V3, na: V3, nb: V3, nc = nb, nd = na) {
  p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
  p.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
}
function fan(p: Part, poly: V3[]) {
  for (let i = 1; i < poly.length - 1; i++) p.tri(poly[0], poly[i], poly[i + 1])
}
/** Sutherland–Hodgman: keep the part of a planar polygon where f ≥ 0. */
function clip(poly: V3[], f: (p: V3) => number): V3[] {
  const out: V3[] = []
  for (let i = 0; i < poly.length; i++) {
    const p = poly[i], q = poly[(i + 1) % poly.length], fp = f(p), fq = f(q)
    if (fp >= 0) out.push(p)
    if ((fp >= 0) !== (fq >= 0)) out.push(add(p, sub(q, p), fp / (fp - fq)))
  }
  return out
}
/** A turned part on the axis: [height, radius] from the bottom up. */
function round(p: Part, sections: [number, number][], n: number, caps = true) {
  const rings = sections.map(([z, r]) => Array.from({ length: n }, (_, i): V3 => { const a = (i + .5) * 2 * Math.PI / n; return [r * Math.cos(a), r * Math.sin(a), z] }))
  for (let k = 0; k < rings.length - 1; k++) {
    const [z0, r0] = sections[k], [z1, r1] = sections[k + 1], h = Math.hypot(z1 - z0, r1 - r0) || 1
    const N = (v: V3): V3 => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l * (z1 - z0) / h, v[1] / l * (z1 - z0) / h, (r0 - r1) / h] }
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      quadN(p, rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i], N(rings[k][i]), N(rings[k][j]))
    }
  }
  if (caps) fan(p, rings.at(-1)!)
}
/** A square bar from `a` to `b`. */
function bar(p: Part, a: V3, b: V3, width: number) {
  const t = unit(sub(b, a)), s = unit(cross(t, Math.abs(t[2]) > .99 ? [1, 0, 0] : [0, 0, 1])), n = cross(s, t)
  const c = (v: V3) => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as XY[]).map(([i, j]) => add(add(v, s, i * width / 2), n, j * width / 2))
  const A = c(a), B = c(b)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4, m = unit(sub(add(A[i], A[j]), add(a, a))); quadN(p, A[i], A[j], B[j], B[i], m, m) }
}

// Separate office floors, by Colin (PR #389): 71 at the published pitch from
// the 20th floor, then the three tall storeys of the observatory.
const officePitch = 160 * .0254
const floors = [
  ...Array.from({ length: 71 }, (_, i) => ({ z: Z0 + i * officePitch, height: officePitch })),
  ...Array.from({ length: 3 }, (_, i) => ({ z: 380 + i * 5, height: 5 })),
]
const LOUVRE: [number, number] = [355, 378]

function build(fine: boolean) {
  const up = new Part(), down = new Part(), steel = new Part(), fins = new Part()
  const dark = new Part(), roof = fine ? new Part() : fins, lights = new Part()
  const spandrels = new Part(), frames = new Part()

  // ---- Podium: windowless, clad in panels of angled glass fins -------------
  const PZ = Z0 - 1.1, CORE = H - .3
  const ring = (p: Part, lo: XY[], hi: XY[], z0: number, z1: number) => {
    const a = at(lo, z0), b = at(hi, z1)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; p.quad(a[i], a[j], b[j], b[i]) }
  }
  ring(dark, square(CORE), square(CORE), 0, PZ)
  fan(dark, at(square(CORE), 0).reverse())
  const c = square(H)
  const across = fine ? 21 : 12, rows = fine ? 9 : 3, slit = fine ? .55 : .6
  for (let i = 0; i < 4; i++) {
    const f = new Face(c[i], c[(i + 1) % 4]), run = f.length - 1.6, w = run / across, h = PZ / rows
    for (const s0 of [0, f.length - .8]) f.panel(fins, { s0, s1: s0 + .8, z0: 0, z1: PZ })
    for (let r = 0; r < rows; r++) for (let k = 0; k < across; k++) {
      const s0 = .8 + k * w + slit / 2, s1 = s0 + w - slit, z0 = r * h + (r ? fine ? .3 : slit : 0), z1 = (r + 1) * h
      // Each fin leans out along one edge, over a dark perforated slit.
      const d0 = fine ? -.12 : 0, d1 = 0
      const v = [f.at(s0, z0, d0), f.at(s1, z0, d1), f.at(s1, z1, d1), f.at(s0, z1, d0)]
      fins.quad(v[0], v[1], v[2], v[3])
    }
  }
  // The stainless line where the tower takes over.
  ring(steel, square(H), square(H), PZ, Z0 - .2)
  ring(steel, square(H), square(H - .2), Z0 - .2, Z0)
  fan(steel, at(square(H - .2), Z0))

  // ---- Tower: eight flat triangles -----------------------------------------
  const B = at(square(T), Z0), A = at(diamond(T), ZR)
  type Facet = { tri: V3[]; n: V3; mid: V3; along: V3; level: V3[]; glass: Part; inverted: boolean }
  const facets: Facet[] = []
  for (let k = 0; k < 4; k++) {
    const b0 = B[k], b1 = B[(k + 1) % 4], a0 = A[k], a1 = A[(k + 1) % 4]
    for (const [tri, p, q, inverted] of [[[b0, b1, a0], b0, b1, false], [[b1, a1, a0], a0, a1, true]] as [V3[], V3, V3, boolean][]) {
      let n = unit(cross(sub(tri[1], tri[0]), sub(tri[2], tri[0])))
      if (dot(n, add(p, q)) < 0) n = [-n[0], -n[1], -n[2]]
      facets.push({ tri, n, mid: [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 0], along: unit(sub(q, p)), level: [p, q], glass: inverted ? down : up, inverted })
    }
  }
  for (const f of facets) {
    const u = (p: V3) => dot(sub(p, f.mid), f.along)
    const out = (poly: V3[], d: number) => poly.map(p => add(p, f.n, d))
    /** The facet's part between two heights and two offsets from its middle. */
    const piece = (u0: number, u1: number, z0: number, z1: number, from = f.tri) => [
      (p: V3) => u(p) - u0, (p: V3) => u1 - u(p), (p: V3) => p[2] - z0, (p: V3) => z1 - p[2],
    ].reduce((poly, g) => poly.length < 3 ? poly : clip(poly, g), from)
    const put = (part: Part, poly: V3[], d: number) => { if (poly.length >= 3) fan(part, out(poly, d)) }
    if (fine) {
      // One sheet of glass a floor, with mullions and spandrels standing clear
      // in front of it.
      const pitch = 3.048, half = Math.ceil(T / pitch) * pitch, n = Math.round(2 * half / pitch)
      let last = Z0
      for (const { z, height } of [...floors, { z: ZR - 1.6, height: 0 }]) {
        const sill = height ? z + .55 : z, head = z + height - .55
        const gap = piece(-99, 99, last, sill)
        // The mechanical floors and the screen over the roof are blank
        // glass, which stays dark at night like the spandrels.
        if (gap.length >= 3) {
          if (sill - last > 3) for (let lo = last; lo < sill - .1; lo += officePitch) {
            put(spandrels, piece(-99, 99, lo, Math.min(sill, lo + officePitch)), 0)
          } else put(spandrels, gap, .08)
        }
        if (!height) break
        const pane = piece(-99, 99, sill - .1, head + .1)
        if (pane.length >= 3) panes(f.glass, n, 1, z, () => put(f.glass, pane, 0), p => [(u(p) + half) / pitch, Math.min(1, Math.max(0, (p[2] - sill) / (head - sill)))])
        last = head
      }
      for (let k = -Math.floor(T / pitch); k <= T / pitch; k++) put(frames, piece(k * pitch - .1, k * pitch + .1, Z0, ZR - 1.7), .2)
    } else {
      // Panels of six storeys between bands of spandrel glass, which stays
      // dark at night, as do the mechanical floors and the screen on top.
      const step = 6 * officePitch, office = Z0 + 71 * officePitch
      for (let z = Z0; z < office - 1; z += step) {
        const end = Math.min(office, z + step)
        put(f.glass, piece(-99, 99, z, end - 2.2), 0)
        put(spandrels, piece(-99, 99, end - 2.2, end), 0)
      }
      put(spandrels, piece(-99, 99, office, 380), 0)
      put(f.glass, piece(-99, 99, 380, 394), 0)
      put(spandrels, piece(-99, 99, 394, ZR), 0)
    }
    // Dark louvre slots of the mechanical floors, on the inverted faces.
    if (f.inverted) {
      const width = 36, slots = fine ? 24 : 8
      for (let k = 0; k < slots; k++) {
        if (fine && k % 6 === 5) continue
        const m = -width / 2 + width * (k + .5) / slots, w = fine ? .5 : 1.5
        put(dark, piece(m - w / 2, m + w / 2, ...LOUVRE), .3)
      }
    }
  }
  // Stainless arrises: a low ridge over each edge, wider towards the top.
  for (let k = 0; k < 8; k++) {
    const f = facets[k], g = facets[(k + 1) % 8]
    const [lo, hi] = f.tri.filter(p => g.tri.some(q => Math.hypot(...sub(p, q)) < 1e-6)).sort((p, q) => p[2] - q[2])
    const e = unit(sub(hi, lo)), crest = unit(add(f.n, g.n))
    for (const s of [f, g]) {
      let d = cross(s.n, e); if (dot(d, sub(s.tri.reduce((a, b) => add(a, b, 1 / 3), [0, 0, 0] as V3), lo)) < 0) d = [-d[0], -d[1], -d[2]]
      const edge = (p: V3, w: number) => add(add(p, d, w), s.n, .16), top = (p: V3) => add(p, crest, .3)
      quadN(steel, top(lo), top(hi), edge(hi, fine ? .9 : ARRIS * 1.2), edge(lo, fine ? .6 : ARRIS), crest, crest, s.n, s.n)
    }
  }
  // Coping, the back of the parapet and the roof.
  {
    const edge = diamond(T + .15), back = diamond(T - 1.3)
    ring(steel, edge, edge, ZR - 1.6, ZR - .2)
    ring(steel, edge, diamond(T - .1), ZR - .2, ZR)
    ring(steel, diamond(T - .1), back, ZR, ZR)
    ring(steel, back, back, ZR, ZR - 3) // faces inward, wound by the drop
    fan(roof, at(back, ZR - 3))
  }

  // ---- The communications ring ----------------------------------------------
  const seg = fine ? 40 : 20
  const annulus = (p: Part, z0: number, z1: number, outer: number, inner: number) => {
    const r = (R: number, z: number) => Array.from({ length: seg }, (_, i): V3 => { const a = (i + .5) * 2 * Math.PI / seg; return [R * Math.cos(a), R * Math.sin(a), z] })
    const o0 = r(outer, z0), o1 = r(outer, z1), i0 = r(inner, z0), i1 = r(inner, z1)
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg, n = (v: V3): V3 => unit([v[0], v[1], 0]), m = (v: V3): V3 => unit([-v[0], -v[1], 0])
      quadN(p, o0[i], o0[j], o1[j], o1[i], n(o0[i]), n(o0[j]))
      quadN(p, i0[j], i0[i], i1[i], i1[j], m(i0[j]), m(i0[i]))
      p.quad(o1[i], o1[j], i1[j], i1[i])
      if (fine) p.quad(o0[j], o0[i], i0[i], i0[j])
    }
  }
  annulus(dark, 425.7, 427, 22.2, 14.8)
  annulus(dark, 421.6, 422.9, 22, 20)
  if (fine) annulus(dark, 418, 418.9, 21.8, 20)
  const spin = (r: number, a: number, z: number): V3 => [r * Math.cos(a), r * Math.sin(a), z]
  const posts = fine ? 20 : 8
  for (let i = 0; i < posts; i++) {
    const a = (i + .5) * 2 * Math.PI / posts, b = a + 2 * Math.PI / posts
    bar(dark, spin(21, a, ZR - 3), spin(21, a, 426), fine ? .45 : 1)
    if (fine) { bar(dark, spin(21, a, 418.6), spin(21, b, 425.8), .3); if (i % 5 === 2) bar(steel, spin(21.6, a, 427), spin(21.6, a, 429.2), .3) }
  }
  // ---- The spire ------------------------------------------------------------
  const n = fine ? 14 : 8, g = fine ? 1 : 1.3 // a little stouter in the low model
  const stage = (p: Part, pts: [number, number][], caps = false) => round(p, pts.map(([z, r]): [number, number] => [z, r * g]), n, caps)
  stage(dark, [[ZR - 3, 2.5], [434.5, 2.4], [442.7, 1.7], [443, 1.3], [450.6, 1.3]])
  stage(dark, [[450.4, 3.2], [451, 4], [455.4, 4], [455.7, 3.6], [456, 1.5]])
  stage(dark, [[455.9, 1.5], [482.4, 1.45], [491.5, 1.9], [494, 1.5]])
  stage(steel, [[494, 1.55], [504.3, 1.5]])
  stage(dark, [[504.2, 1.2], [518.4, 1]])
  stage(steel, [[518.4, .85], [528.8, .8]])
  // The platforms, then the cone of the beacon.
  for (const [z, r] of [[467.2, 2.9], [479.8, 3], [492.4, 2.7], [504.5, 2.1], [518, 1.7]] as [number, number][])
    stage(dark, [[z - .9, r * .55], [z - .3, r], [z + .4, r], [z + .4, 1]])
  stage(dark, [[528.2, 1.1], [529, 1.6], [529.8, 1.5]], true)
  stage(steel, [[529.8, 1.35], [540, .22], [541.3, .1]], true)
  // Antenna panels standing round the two lower stages.
  if (fine) for (const [z0, z1] of [[458.5, 465], [470, 477.5]]) for (let i = 0; i < 6; i++) {
    const a = i * Math.PI / 3
    bar(dark, spin(2.5, a, z0), spin(2.5, a, z1), .45)
    for (const z of [z0 + 1, z1 - 1]) bar(dark, spin(1.3, a, z), spin(2.5, a, z), .2)
  }
  // Four stays, on the square's diagonals, from the mast to the ring.
  for (let i = 0; i < 4; i++) {
    const a = Math.PI / 4 + i * Math.PI / 2
    bar(steel, spin(3.6, a, 453), spin(15.2, a, 426.6), fine ? .55 : 1)
    if (fine) bar(dark, spin(21, a, 426.4), spin(2, a, 426.4), .6)
  }
  // The light fixtures stand on the platforms and wash the mast above them.
  for (const [z, r] of [[456, 1.7], [467.9, 1.7], [480.5, 1.65], [493.2, 1.75], [505.1, 1.4], [518.7, 1.1]] as [number, number][])
    stage(lights, [[z, r], [z + (fine ? .9 : 1.6), r]])

  return { up, down, steel, fins, dark, roof, lights, spandrels, frames }
}

// The mast is brightest just above each platform; the ring and stays are dark.
const spireLit = (p: V3, n: V3): number => {
  if (p[2] < 455 || Math.hypot(p[0], p[1]) > 5) return 0
  return n[2] > .8 ? .4 : .9
}
// sRGB colours from daylight photos.
const steel: MaterialSpec = { name: 'stainless', color: 0xd3d9de, roughness: .45, floodlight: spireLit }
const fins: MaterialSpec = { name: 'podium-glass-fins', color: 0xc2c9c9, roughness: .5 }
const dark: MaterialSpec = { name: 'dark-steel', color: 0x4f565d, floodlight: spireLit }
const roof: MaterialSpec = { name: 'roof', color: 0x9da6ad }
const glass: MaterialSpec = { name: 'window', color: 0x7f9dbd, roughness: .4 }
const glass2: MaterialSpec = { name: 'window-2', color: 0x5f80a8, roughness: .4 }
const blank: MaterialSpec = { name: 'glass-spandrels', color: 0x6384ab, roughness: .4 }
const frame = { bearing: 27.4, elevation: 0, anchor: [40.713, -74.0131893], height: 541.3 }

const low = build(false)
const parts = [
  { part: low.up, material: glass },
  { part: low.down, material: glass2 },
  { part: low.steel, material: steel },
  { part: low.fins, material: fins },
  { part: low.dark, material: dark },
  { part: low.spandrels, material: blank },
  { part: low.lights, material: { ...FLOODLIGHT } },
]
const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('One World Trade Center', parts, {
  license: 'CC0-1.0', ...frame,
  frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  note: 'Square antiprism tower on a finned podium; ring, stays and spire from lidar and photos',
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/one-world-trade-center.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)

const close = build(true)
await writeCloser('one-world-trade-center', 'One World Trade Center', [
  { part: close.up, material: { ...glass } },
  { part: close.down, material: { ...glass2 } },
  { part: close.spandrels, material: blank },
  { part: close.frames, material: { name: 'mullions', color: 0x8ba6c2, roughness: .45 } },
  { part: close.steel, material: steel },
  { part: close.fins, material: fins },
  { part: close.dark, material: dark },
  { part: close.roof, material: roof },
  { part: close.lights, material: { ...FLOODLIGHT } },
], frame)
