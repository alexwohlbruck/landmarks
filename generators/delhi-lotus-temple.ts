/**
 * Lotus Temple (Bahá’í House of Worship), New Delhi. CC0-1.0.
 * bun generators/delhi-lotus-temple.ts
 *
 * Independent procedural model. No imported geometry, textures or tracing.
 * OpenStreetMap contributors, ODbL: https://www.openstreetmap.org/way/44827278
 * and its 90 building parts (IDs in catalog/landmarks/delhi-lotus-temple.json).
 * In the local tangent plane the 36 outline nodes alternate radii of 35,
 * 32.5, 30 and 32.5 m at 10-degree intervals. The projecting canopy tips
 * start at -13 degrees from north, with the intermediate folds at 7 degrees.
 * The parts put the canopy joints at 22.5 m, the outer crests at 17.1 m
 * and the inner tips about 3 m from the axis. Geometry is already north up.
 *
 * Lotus Temple engineering account, PDF pages 8 and 12:
 * https://bahai-library.com/pdf/n/naharoy_et-al_lotus_concrete.pdf#page=12
 * Three rings of nine petals, 34 m central dome diameter, 7.8, 22.5 and
 * 33.6 m above podium. The engineering heights supersede the intermediate
 * 16/25 m OSM block tags. The exposed 1.15 m podium band is estimated.
 *
 * Photographic evidence in order below: axial silhouette and pointed canopies;
 * base and underside; paired leaves and central fold; side profile; overhead
 * ninefold offsets and roof aperture; dusk floodlighting; oblique entrance.
 * Lotus Temple (Architectural Beauty).jpg — Danish971, CC BY-SA 4.0
 * https://commons.wikimedia.org/wiki/File:Lotus_Temple_(Architectural_Beauty).jpg
 * Lotus Temple-Panoroma-Visit During WCI 2016- IMG 6471.jpg — Bijay chaurasia, CC BY-SA 4.0
 * https://commons.wikimedia.org/wiki/File:Lotus_Temple-Panoroma-Visit_During_WCI_2016-_IMG_6471.jpg
 * The Lotus temple in Delhi, India (11).jpg — Shagil Kannur, CC BY-SA 4.0
 * https://commons.wikimedia.org/wiki/File:The_Lotus_temple_in_Delhi,_India_(11).jpg
 * Lotus temple India 09.jpg — Gannu03, CC BY-SA 4.0
 * https://commons.wikimedia.org/wiki/File:Lotus_temple_India_09.jpg
 * Lotus Temple-New Delhi India-Andres Larin.jpg — Saaremees, CC BY-SA 4.0
 * https://commons.wikimedia.org/wiki/File:Lotus_Temple-New_Delhi_India-Andres_Larin.jpg
 * Lotus Temple Evening.JPG — Prabhat114, CC BY-SA 3.0
 * https://commons.wikimedia.org/wiki/File:Lotus_Temple_Evening.JPG
 * Lotus Temple-Delhi, India.jpg — Abdul Hannan Faruqi, CC BY-SA 3.0
 * https://commons.wikimedia.org/wiki/File:Lotus_Temple-Delhi,_India.jpg
 *
 * The radial curves, widths, joins and shade of the two marble rings are
 * approximations from these views. Shell thicknesses (0.12–0.29 m), drum
 * profile, glazing recesses, pier and door dimensions, bevels and lighting
 * falloff are visual estimates. The interior is closed by a simplified drum.
 * The fine marble joints are omitted, as are the site pools, paths and
 * landscape beyond the building. No separate neighbouring building is hidden.
 * The first pass established the outline, the second opened the canopy
 * undersides, and the aerial comparison refined the folds and skylights.
 */
import { Part, writeGlb, cross, sub, len, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { prism, lathe, ngon, type XY } from './sf-de-young'

const rad = Math.PI / 180
const polar = (a: number, r: number, z: number): V3 => [r * Math.sin(a * rad), r * Math.cos(a * rad), z]
const unit = (p: V3): V3 => p.map(x => x / len(p)) as V3

function build(detail: boolean) {
  const marble = new Part(), bud = new Part(), soffit = new Part(), edge = new Part()
  const glass = new Part(), doors = new Part()
  const deck = 1.15
  const slices = detail ? 16 : 8
  // Each half has its own normals along the fold. Reuse the tip vertex
  // on the rising leaves, and close the perimeter with a narrow fascia.
  function leaf(pos: (u: number, t: number) => V3, surface = marble, canopy = false) {
    const m = detail ? 8 : 2, n = slices
    for (const side of [-1, 1]) {
      const at = (i: number, j: number) => pos(side * i / m, j / n)
      const outer: V3[] = [], inner: V3[] = [], normals: V3[] = []
      const index = (i: number, j: number) => j * (m + 1) + i
      for (let j = 0; j <= n; j++) for (let i = 0; i <= m; i++) {
        const p = at(i, j), r = Math.hypot(p[0], p[1])
        const k = !canopy && j === n ? n - .01 : j
        const ii = canopy && i === m ? m - .01 : i
        const along = sub(at(ii, Math.min(n, k + .01)), at(ii, Math.max(0, k - .01)))
        const across = sub(at(Math.min(m, i + .01), k), at(Math.max(0, i - .01), k))
        const normal = unit((side > 0) !== canopy ? cross(along, across) : cross(across, along))
        normals.push(normal)
        outer.push(p)
        const inset = canopy ? 1 : 1 - .24 / r
        inner.push([p[0] * inset, p[1] * inset, p[2] - (canopy ? .29 : .12)])
      }
      const triangle = (a: number, b: number, c: number) => {
        const ns = [normals[a], normals[b], normals[c]]
        surface.tri(outer[a], outer[b], outer[c], undefined, undefined, undefined, ns)
        soffit.tri(inner[a], inner[b], inner[c], undefined, undefined, undefined,
          ns.map(([x, y, z]) => [-x, -y, -z]))
      }
      const rim = (a: number, b: number) => {
        if ((side < 0) !== canopy) [a, b] = [b, a]
        edge.quad(outer[b], outer[a], inner[a], inner[b])
      }
      for (let j = 0; j < n; j++) for (let i = 0; i < m; i++) {
        const a = index(i, j), b = index(i, j + 1), c = b + 1, d = a + 1
        if (canopy || j < n - 1) triangle(a, b, c)
        const pinched = canopy && i === m - 1 && j >= n / 2
        if (!pinched) triangle(a, c, d)
        if (i === m - 1 && !pinched) rim(c, d)
        if (j === 0) rim(d, a)
        if (canopy && j === n - 1) rim(b, c)
      }
    }
  }
  const outline: XY[] = Array.from({ length: 36 }, (_, i) => {
    const [x, y] = polar(347 - i * 10, [35, 32.5, 30, 32.5][i % 4], 0)
    return [x, y]
  })
  prism(soffit, outline, 0, deck, edge, .16, true)
  lathe(glass, [[17, deck], [16.9, 6], [14, 8], [13.5, 16], [9, 24], [3.25, 32.2], [0, 32.7]], 36)
  for (let i = 0; i < 9; i++) {
    const a = 7 + 40 * i
    leaf((u, t) => {
      const r = 16.95 + 1.8 * Math.sin(t * Math.PI) - 13.95 * t ** 2.22
      return polar(a + u * 19.86 * (1 - t ** 18), r - Math.abs(u) * 2.75 * (1 - t ** 2),
        deck + 5 + 28.6 * t)
    }, bud)
    leaf((u, t) => {
      const r = 30 - 12.9 * t ** 2.32 - 7.5 * Math.abs(u) * (1 - t ** 2.32)
      return polar(a + 20 * u * (1 - t ** 2.42), r, deck + 22.5 * t + (1 - t) * 5.8 * Math.abs(u) ** .9)
    })
    leaf((u, t) => {
      // Halfway out, meet the two adjacent petals on their lower edges.
      const v = Math.abs(u), joint = 22.5 + 7.5 * v
      const r = t <= .5 ? 16.6 + 2 * t * (joint - 16.6) : joint + (2 * t - 1) * 12.5 * (1 - v)
      const height = 5.8 + (t - .5) * (1.8 + 2.2 * t)
      return polar(a + 20 + u * 20, r, deck + height * (1 - v) ** .9)
    }, marble, true)
    // Glazed vestibules under the canopies. The jambs sit inside the drum.
    const door = (x: number, depth: number, z: number): V3 => {
      const [u, v] = polar(a + 110, x, 0)
      const [px, py] = polar(a + 20, depth, 0)
      return [px + u, py + v, deck + z]
    }
    const panel = (part: Part, x0: number, x1: number, b: number, h: number, d: number) =>
      part.quad(door(x0, d, b), door(x0, d, h), door(x1, d, h), door(x1, d, b))
    const box = (part: Part, x: number, d: number, width: number, depth: number, h: number) => {
      const ring: XY[] = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([u, v]) => {
        const [px, py] = door(x + u * width / 2, d + v * depth / 2, 0)
        return [px, py]
      })
      prism(part, ring, deck, deck + h, part, detail ? .08 : 0)
    }
    // Two glazed returns close the flanks of each high skylight.
    const spine = (side: number, t: number) => {
      const s = 1 - t ** 2.42
      return polar(a + 20 + side * 20 * (1 - s), 22.5 - 5.4 * t ** 2.32,
        deck + 5.8 + 16.7 * t)
    }
    for (let j = 0; j < slices; j++) {
      const u = j / slices, v = (j + 1) / slices
      const l = spine(-1, u), h = spine(-1, v), k = spine(1, v), q = spine(1, u)
      // A recessed light well follows each of the two exposed edges.
      const inside = ([x, y, z]: V3): V3 => [.68 * x, .68 * y, z - 6.1]
      glass.quad(l, h, inside(h), inside(l))
      glass.quad(q, inside(q), inside(k), k)
    }
    box(soffit, 0, 16.73, 6.3, 1.15, 4.12)
    panel(doors, -2.7, 2.7, .02, 3.65, 17.34)
    if (detail) {
      for (const x of [-2.75, -1.37, 0, 1.37, 2.75]) panel(edge, x - .07, x + .07, .02, 3.7, 17.36)
      panel(edge, -2.8, 2.8, 2.8, 2.94, 17.36)
      for (const sign of [-1, 1]) {
        box(edge, sign * 4.68, 20.7, .65, 1.05, 2.14)
        box(edge, sign * 5.86, 22.2, .84, 1.17, 1.86)
      }
    }
  }
  const light = (p: V3, n: V3) => Math.max(.22, .88 - p[2] * .014 - .14 * Math.max(0, n[2]))
  return [
    { part: marble, material: { ...finish('white-marble', 0xf3f2ef), floodlight: light } },
    { part: edge, material: { ...finish('shell-edge', 0xcec2b5), floodlight: light } },
    { part: soffit, material: finish('shell-interior', 0x76685e) },
    { part: glass, material: { ...PALETTE.glass, color: 0x687685 } },
    { part: bud, material: { ...finish('inner-marble', 0xe0e2e4), floodlight: light } },
    { part: doors, material: { ...PALETTE.entrance, color: 0x564c43 } },
  ].filter(p => p.part.triangles)
}

for (const detail of [false, true]) {
  const parts = build(detail)
  const bytes = writeGlb('Lotus Temple', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres', bearing: 0, height: 34.75 })
  const triangles = parts.reduce((n, p) => n + p.part.triangles, 0)
  if (triangles > (detail ? 40_000 : 6_500) || bytes.length > (detail ? 1536 * 1024 : 250_000))
    throw new Error('Lotus Temple exceeds the map budget')
  console.log({ detail, triangles, bytes: bytes.length })
  await Bun.write(new URL('../models/delhi-lotus-temple' + (detail ? '.detail' : '') + '.glb', import.meta.url).pathname, bytes)
}
