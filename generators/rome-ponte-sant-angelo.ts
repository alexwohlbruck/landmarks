/**
 * Ponte Sant'Angelo (Pons Aelius), Rome: procedural, CC0-1.0, no textures.
 *   bun generators/rome-ponte-sant-angelo.ts
 *
 * Map frame: x east, y north, z up, metres, turned to bearing 356.3 (the
 * OSM footway way/25752465 runs 356.3 degrees). Origin: on the deck's axis
 * at the middle of the OSM man_made=bridge outline way/134399943,
 * 12.466465, 41.901893. z = 0 is the Tiber's water.
 *
 * Modelled: the travertine bridge across the whole outline: five round
 * arches (the three middle ones Roman, the outer two of 1892), the four
 * piers with their footings (OSM shapes), pointed cutwaters and the
 * pilasters that carry the statues' pedestals up through the parapet; the
 * spandrel walls and the arch soffits; the deck slab 0.25 m under the road;
 * the solid parapets with their coping; Bernini's ten angels on pedestals
 * (five pairs, at their OSM positions: over the four piers and at the north
 * end) and the statues of St Peter and St Paul on tall pedestals at the
 * south end. The ends finish at the embankment walls where the deck lands.
 *
 * Not modelled: the road surface (the map's), the embankments and the
 * Lungotevere, the iron lamps, the angels' attributes.
 *
 * Sources
 * - OSM (ODbL), fetched 2026-11-28: the outline way/134399943 (man_made=
 *   bridge, bridge:structure=arch, 125.4 m long, deck 9.7 m wide; pier
 *   footings and cutwaters as its bumps); the footway way/25752465
 *   (bridge=yes, layer 1); the statue nodes (tourism=artwork): Angelo con i
 *   flagelli, con la colonna, con la corona di spine, con il sudario, con
 *   la veste e i dadi, con i chiodi, con il cartiglio, con la croce, con la
 *   spugna, con la lancia; San Pietro, San Paolo.
 * - Published (Wikipedia en/it "Ponte Sant'Angelo"): five arches, the three
 *   central ones Roman (134 AD), the outer two rebuilt with the embankments
 *   in 1892-94; Bernini's ten angels (1669-71) and the statues of Peter
 *   (Lorenzetto) and Paul (Paolo Taccone).
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   1 Krzysztof Golik, "Ponte Sant'Angelo in Rome (2).jpg", CC BY-SA 4.0
 *     (the downstream face: arch shapes and spans, pier cutwaters,
 *     pilasters, parapet and statue line);
 *     https://commons.wikimedia.org/wiki/File:Ponte_Sant%27Angelo_in_Rome_(2).jpg
 *   2 Krzysztof Golik, "Ponte Sant'Angelo in Rome (4).jpg", CC BY-SA 4.0
 *     (the same face at night: the floodlit stone).
 *     https://commons.wikimedia.org/wiki/File:Ponte_Sant%27Angelo_in_Rome_(4).jpg
 *
 * Heights. No lidar here (tools/bridge_ele.py is US-only), so no OSM .osc
 * is written. The deck is taken from photo 1: the arches (round, a little
 * flattened, rise 0.85 of the half-span) spring about 1 m over the water and
 * their crowns sit at ~72% of the road's height, so the road is ~12.6 m
 * over the river
 * (12.2 at the south end, 13.0 at the north end, following the map's
 * ground, which rises 0.8 m along the bridge).
 *
 * Elevation -11.7 (lead's decision, to be flagged in the PR). Mapterhorn has only z13 in Rome and its ground has no
 * river channel at all: it is a smooth slope ~16 m over the Tiber's water,
 * at about street level. The map stands the model's lowest point (the
 * water) on that ground, so the model is sunk by the road's height over
 * the water less the ground's rise to the axis (0.5 m), which lands the
 * deck on the map's roadway at both ends. The arches and piers then lie
 * under the map's (wrong) ground there; they are drawn true to the photos
 * for a terrain that shows the river. So `tools/terrain.ts check` reports
 * buried tops (the arches, piers and cutwaters under the z13 ground): this
 * is expected here and is not a placement error; the deck, parapets and
 * statues stand on the map's road as they should.
 *
 * Numbers
 * - From OSM: the plan, pier positions (y -38, -13, 12.5, 37.5), footing
 *   shapes, statue positions, deck width 9.7 m.
 * - Estimated from photo 1: springing 1.0 m, spans 16.8-19 m, footings
 *   to 2.0 m, cutwaters 3 m out to 6 m with sloped caps, parapet 1.0 m,
 *   angels' pedestals 2.5 m over the road and figures 2.8 m with spread wings
 *   (published ~2.7 m); Peter and Paul on
 *   4 m pedestals, statues 4 m.
 *
 * Night: the bridge and its statues are floodlit (photo 2).
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { extrude, prism, rect, smooth, type XY } from './dc-wwii-memorial'

const stone = new Part()
const trim = new Part()
const footing = new Part()

const TAU = Math.PI * 2
const HW = 4.85, L = 62.7, SPRING = 1.0, RISE = 0.85
const road = (y: number) => 12.6 + 0.8 * (y / (2 * L))
const PIERS = [-38.0, -13.0, 12.5, 37.5], PIER_W = 6.5, ABUT = 58.0

function lathe(p: Part, cx: number, cy: number, prof: Array<[number, number]>, n: number, phase = 0, crease = 100) {
  smooth(p, m => m.loft(prof.map(([r, z]) => Array.from({ length: n }, (_, i) => {
    const a = phase + (TAU * i) / n
    return [cx + r * Math.cos(a), cy + r * Math.sin(a), z] as V3
  }))), crease)
}

// The bridge's body: the elevation (y, z) with its five arch openings,
// extruded across the deck; its two faces are the spandrel walls, its
// underside the soffits and pier feet, its top the deck slab under the road.
{
  const faces = [-ABUT, ...PIERS.flatMap(c => [c - PIER_W / 2, c + PIER_W / 2]), ABUT]
  const ring: XY[] = [[-L, 0]]
  for (let k = 0; k < faces.length; k += 2) {
    const a = faces[k], b = faces[k + 1], r = (b - a) / 2, m = (a + b) / 2
    ring.push([a, 0])
    for (let j = 0; j <= 12; j++) {
      const t = Math.PI - (Math.PI * j) / 12
      ring.push([m + r * Math.cos(t), SPRING + RISE * r * Math.sin(t)])
    }
    ring.push([b, 0])
  }
  ring.push([L, 0], [L, road(L) - 0.25], [-L, road(-L) - 0.25])
  extrude(stone, ring, -HW, HW, (u, v, w) => [w, u, v])
  // Voussoir rings: a pale band round each arch on both faces.
  for (let k = 0; k < faces.length; k += 2) {
    const a = faces[k], b = faces[k + 1], r = (b - a) / 2, m = (a + b) / 2
    for (const s of [-1, 1]) {
      const band: XY[] = []
      for (let j = 0; j <= 8; j++) { const t = (Math.PI * j) / 8; band.push([m + (r + 0.9) * Math.cos(t), SPRING + RISE * (r + 0.9) * Math.sin(t)]) }
      for (let j = 8; j >= 0; j--) { const t = (Math.PI * j) / 8; band.push([m + r * Math.cos(t), SPRING + RISE * r * Math.sin(t)]) }
      // emitted as quads between the two arcs, on the face plane
      for (let j = 0; j < 8; j++) {
        const o0 = band[j], o1 = band[j + 1], i1 = band[17 - j - 1], i0 = band[17 - j]
        const X = s * (HW + 0.04)
        const P = (q: XY): V3 => [X, q[0], q[1]]
        const n: V3 = [s, 0, 0]
        const tri = (A: V3, B: V3, C: V3) => {
          const e1 = [B[0] - A[0], B[1] - A[1], B[2] - A[2]], e2 = [C[0] - A[0], C[1] - A[1], C[2] - A[2]]
          const d = (e1[1] * e2[2] - e1[2] * e2[1]) * n[0]
          if (d < 0) trim.tri(A, C, B); else trim.tri(A, B, C)
        }
        tri(P(o0), P(o1), P(i1)); tri(P(o0), P(i1), P(i0))
      }
    }
  }
}

// The piers' footings (OSM shapes), the pointed cutwaters and the
// pilasters rising through the parapet to carry the angels.
const FOOT: XY[][] = [
  [[-4.7, -42.4], [-14.9, -42.0], [-14.5, -36.7], [-7.5, -33.7], [-5.1, -33.7]], [[4.6, -34.0], [10.3, -37.6], [4.6, -42.1]],
  [[-4.8, -17.5], [-12.3, -17.5], [-12.5, -9.2], [-4.9, -9.2]], [[4.6, -16.2], [10.7, -13.2], [4.7, -9.6]],
  [[-4.9, 7.6], [-12.3, 9.5], [-12.4, 15.6], [-7.8, 16.3], [-5.0, 16.1]], [[4.8, 8.2], [11.8, 13.2], [4.8, 17.7]],
  [[-4.9, 34.8], [-14.1, 34.0], [-16.2, 41.9], [-5.0, 42.6]], [[5.0, 32.4], [11.3, 36.6], [11.3, 37.1], [4.9, 41.4]],
]
for (const f of FOOT) prism(footing, f, 0, 2.0, 0.2)
for (const c of PIERS) for (const s of [-1, 1]) {
  const out = s < 0 ? 3.4 : 2.8, x0 = s * (HW - 0.2), xa = s * (HW + out)
  prism(stone, [[x0, c - 3.3], [xa, c], [x0, c + 3.3]], 2.0, 6.0, 0)
  // the sloped cap
  const cap: XY[] = [[x0, c - 3.3], [xa, c], [x0, c + 3.3]]
  const top: V3 = [x0, c, 7.6]
  for (let k = 0; k < 2; k++) {
    const A: V3 = [...cap[k], 6.0] as V3, B: V3 = [...cap[k + 1], 6.0] as V3
    const n = [(A[0] + B[0]) / 2 - x0, (A[1] + B[1]) / 2 - c]
    const e1 = [B[0] - A[0], B[1] - A[1], 0], e2 = [top[0] - A[0], top[1] - A[1], top[2] - A[2]]
    const d = (e1[1] * e2[2] - e1[2] * e2[1]) * n[0] + (e1[2] * e2[0] - e1[0] * e2[2]) * n[1]
    if (d < 0) stone.tri(A, top, B); else stone.tri(A, B, top)
  }
  // the pilaster up to the parapet's top
  const xi = s * HW, xo = s * (HW + 0.8)
  prism(stone, rect((xi + xo) / 2, c, 0.4, 1.9), 6.0, road(c) + 1.0, 0.1)
}

// The parapets and their coping, following the road's slope.
for (const s of [-1, 1]) {
  const xi = s * (HW - 0.55), xo = s * HW
  extrude(stone, [[-L, road(-L) - 0.25], [L, road(L) - 0.25], [L, road(L) + 0.85], [-L, road(-L) + 0.85]], Math.min(xi, xo), Math.max(xi, xo), (u, v, w) => [w, u, v])
  extrude(trim, [[-L, road(-L) + 0.85], [L, road(L) + 0.85], [L, road(L) + 1.05], [-L, road(-L) + 1.05]], Math.min(xi, xo) - 0.1, Math.max(xi, xo) + 0.1, (u, v, w) => [w, u, v])
}

// Bernini's angels on their pedestals, and Peter and Paul at the south end.
const ANGELS: XY[] = [[-4.7, -37.2], [4.6, -37.5], [-4.8, -12.3], [4.6, -11.9], [-4.9, 14.1], [4.7, 13.9], [-4.9, 37.7], [4.9, 37.9], [-5.0, 62.0], [4.9, 62.0]]
for (const [x0, y] of ANGELS) {
  // Bernini's angel: ~2.7 m figure with spread wings on a ~2.5 m pedestal
  // with a pale cornice, drawn bold so the row reads along the parapet.
  const x = Math.sign(x0) * (HW - 0.2), z0 = road(y) - 0.25, top = road(y) + 2.5
  prism(stone, rect(x, y, 1.0, 1.0), z0, top - 0.35, 0.12)
  prism(trim, rect(x, y, 1.15, 1.15), top - 0.35, top, 0.1)
  lathe(trim, x, y, [[0.78, top], [0.62, top + 1.7], [0.42, top + 2.0], [0.48, top + 2.35], [0.01, top + 2.8]], 6, 0, 80)
  // the wings, spread fore and aft along the parapet, as two flat masses
  for (const s of [-1, 1]) {
    const wing: XY[] = [[y + s * 0.3, top + 1.2], [y + s * 2.1, top + 1.9], [y + s * 2.3, top + 3.6], [y + s * 0.5, top + 2.4]]
    extrude(trim, s > 0 ? wing : [...wing].reverse(), x - 0.25, x + 0.25, (u, v, w) => [w, u, v])
  }
}
for (const [x0, y] of [[-4.6, -61.0], [4.6, -61.0]] as XY[]) {
  // Peter and Paul on their tall pedestals at the south end.
  const x = Math.sign(x0) * (HW - 0.5), z = road(y) - 0.25
  prism(stone, rect(x, y, 1.45, 1.45), z, z + 0.8, 0.15)
  prism(stone, rect(x, y, 1.2, 1.2), z + 0.8, z + 4.0, 0.12)
  prism(trim, rect(x, y, 1.4, 1.4), z + 4.0, z + 4.4, 0.1)
  lathe(trim, x, y, [[1.0, z + 4.4], [0.85, z + 7.0], [0.55, z + 7.3], [0.6, z + 7.8], [0.01, z + 8.5]], 6, 0, 80)
}

// ---------------------------------------------------------------- write

const up = (n: V3) => (n[2] > 0.7 ? 0.4 : 1)
const PARTS = [
  // Colours from photo 1, pulled to the palette's lightness: weathered
  // travertine, whiter marble statues and coping, darker footings.
  { part: stone, material: { ...finish('travertine', 0xe0d4bd), floodlight: (_p: V3, n: V3) => 0.9 * up(n) } },
  { part: trim, material: { ...PALETTE.trim, floodlight: (_p: V3, n: V3) => up(n) } },
  { part: footing, material: finish('wet-travertine', 0xbfb39f) },
]
const triangles = PARTS.reduce((s, { part }) => s + part.triangles, 0)
const glb = writeGlb("Ponte Sant'Angelo", PARTS, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor', bearing: 356.3, osm: 'way/134399943',
})
console.log(`${triangles} triangles, ${glb.length} bytes`)
if (triangles > 5000) throw new Error(`triangle budget exceeded: ${triangles}`)
if (glb.length > 250 * 1024) throw new Error(`file budget exceeded: ${glb.length}`)
await Bun.write(new URL('../models/rome-ponte-sant-angelo.glb', import.meta.url).pathname, glb)
