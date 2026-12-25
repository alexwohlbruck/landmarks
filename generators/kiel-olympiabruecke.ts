/**
 * Olympiabruecke, Kiel-Holtenau (1969-72): the eastern of the two high bridges over the Kiel Canal, procedural geometry, CC0-1.0.
 * Its younger twin to the west, kiel-prinz-heinrich-bruecke.ts, is built with the same code (merge this one first).
 *
 * Frame: x across to the east, y along the bridge to the north (bearing 13.87), z up, metres. Origin on the deck's axis, midway between
 *   the abutments; z = 0 is sea level (NHN), about the canal's water, the lowest ground under the bridge.
 *
 * Published: steel box girder, 518 m long, 17.5 m wide (de.wikipedia; Landesbetrieb Strassenbau SH: 518 m); main span 186 m
 *   (given for the twin). Measured clearance 42.50 m above NHN (Untersuchungsbericht 582/22 of the BSU, survey by DMT, 2022).
 * Measured: ends and width from OSM way/246393004, checked on the state orthophoto; the piers from their shadows on that photo, at
 *   -180.5, -93, 93 and 180.5 m (186 m between the middle two, as published). The girder's depth (5.2 m from soffit to deck edge), the
 *   crest curve and the piers' taper come from two photos solved together (Prinz-Heinrich-Bruecke.jpg, Containerschiff Holtenau.jpg).
 *   They leave the road at 40.4 m at both abutments, where the state terrain has 40.2 to 40.7 m.
 * Estimated: the box's width (7.7 m) and the brackets' spacing, the screens' and railing's heights, the lamp masts' height (8 m; their
 *   places are from the orthophoto), the abutments' hidden parts.
 *
 * Roadway: the map draws the road. The model was built to a road at 47.9 m over the canal, falling as a parabola to 40.4 m at y = +-261.
 *   A plate lies 0.3 m under the road and closes the box; the footway on the east side is the model's own. OSM's height=42 is the
 *   clearance, not the deck: a map that takes it for the roadway draws the road about 6 m too low, inside the girder. That
 *   is to be mended in OSM with `ele` on the road's nodes (docs/bridge-heights.md), not here.
 * The screen on the west edge is drawn as in 2020 (Fabian Horst's photo); older photos show a fence of rails with a bent top there.
 * Left out: the wires over the screens, the orange inspection gantry that travels under the deck, road signs, stairs, graffiti.
 *
 * Photos (Wikimedia Commons), for proportions and colours only; the full list is in the placement's references.
 * State data: GeoBasis-DE/LVermGeo SH, CC BY 4.0 (DOP20). Ground: the map's terrain, tools/terrain.ts grid 10.122113 54.368733 280 2.5 --bearing 13.87.
 */
import { writeFileSync } from 'node:fs'
import { groundAt, type GroundGrid } from './bridge-kit'
import { closeUp, roomFor } from './close-backs'
import { cross, len, Part, sub, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

type P2 = [number, number]
export type Spec = {
  id: string
  /** Half the deck's width, and which side its footway is on: 1 east, -1 west. */
  half: number; foot: 1 | -1
  /** The footway's inner edge, from the axis. */
  walk: number
  /** Sideways shift of the deck at its north end, metres to the east, where the road starts to curve. */
  bend: number
  ground: GroundGrid[]
  concrete: number
  /** Pier heads that widen under the girder, and the joints of the climbing formwork (1996). */
  heads: boolean
  /** Screens on the east and the west edge; an edge without one has a railing. */
  screens: { east: boolean; west: boolean }
  /** The screen is a noise wall of ribbed sheet with glass only at the top. */
  wall: boolean
  lamps: number[]
}

const plus = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const mid = (q: V3[]): V3 => q.reduce((s, e) => plus(s, e, 1 / q.length), [0, 0, 0] as V3)
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
function poly(p: Part, q: V3[], out: V3) {
  let c: V3 = [0, 0, 0]
  for (let i = 1; i + 1 < q.length; i++) c = plus(c, cross(sub(q[i], q[0]), sub(q[i + 1], q[0])))
  const w = dot(c, out) < 0 ? [...q].reverse() : q
  for (let i = 1; i + 1 < w.length; i++) if (len(cross(sub(w[i], w[0]), sub(w[i + 1], w[0]))) > 1e-6) p.tri(w[0], w[i], w[i + 1])
}
/** Rings of the same size joined to a closed, faceted body. */
function body(p: Part, rings: V3[][], caps: [boolean, boolean] = [true, true]) {
  const n = rings[0].length
  for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) {
    const j = (i + 1) % n, q = [rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]]
    poly(p, q, sub(mid(q), mid([...rings[k], ...rings[k + 1]])))
  }
  const a = rings[0], b = rings[rings.length - 1]
  if (caps[0]) poly(p, a, sub(mid(a), mid(rings[1]))); if (caps[1]) poly(p, b, sub(mid(b), mid(rings[rings.length - 2])))
}
const rect = (x0: number, x1: number, y0: number, y1: number, z: number): V3[] => [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]]

// ---- the line of the road, metres above the canal
export const END = 261, CREST = 47.93, DEPTH = 5.17
export const road = (y: number) => CREST - 7.44 * (Math.min(Math.abs(y), END) / 259) ** 2
const PIERS = [-180.5, -93, 93, 180.5], BOX = 3.85

export function bridge(s: Spec, fine: boolean) {
  const steel = new Part(), stone = new Part(), metal = new Part(), walk = new Part(), glass = new Part(), lamp = new Part()
  const W = s.half, shift = (y: number) => (y > 202 ? s.bend * ((Math.min(y, END) - 202) / (END - 202)) ** 2 : 0)
  const ground = (x: number, y: number) => { const g = s.ground.find((g) => y >= g.y0 - 0.1 && y <= g.y0 + (g.z.length - 1) * g.step + 0.1); if (!g) throw new Error(`no ground at ${y}`); return groundAt(g, x, y) }
  const n = fine ? 58 : 30, ys = Array.from({ length: n + 1 }, (_, i) => -END + (2 * END * i) / n)
  // the deck runs straight from station to station, and everything on it stands on those straight pieces
  const chord = (g: (y: number) => number, y: number) => { const i = Math.max(0, Math.min(n - 1, Math.floor(((y + END) / (2 * END)) * n))), t = (y - ys[i]) / (ys[i + 1] - ys[i]); return g(ys[i]) * (1 - t) + g(ys[i + 1]) * t }
  const at = (x: number, y: number, z: number): V3 => [x + chord(shift, y), y, chord(road, y) + z]
  /** Faces drawn along the whole bridge: each strip is an edge of the cross-section [x, z under the road] and the way it looks. */
  const stop = (y: number, p: Part, short = p === glass || p === metal ? 0.12 : 0) => Math.max(-END + short, Math.min(END - short, y))
  const run = (p: Part, a: P2, b: P2, out: P2, short?: number) => { for (let i = 0; i < n; i++) { const u = stop(ys[i], p, short), v = stop(ys[i + 1], p, short); poly(p, [at(a[0], u, a[1]), at(a[0], v, a[1]), at(b[0], v, b[1]), at(b[0], u, b[1])], [out[0], 0, out[1]]) } }
  const ends = (p: Part, q: P2[]) => { for (const y of [-END, END]) poly(p, q.map(([x, z]) => at(x, stop(y, p), z)), [0, y, 0]) }
  const bar = (p: Part, x0: number, x1: number, z0: number, z1: number, bottom = true) => { run(p, [x0, z0], [x0, z1], [-1, 0]); run(p, [x1, z0], [x1, z1], [1, 0]); run(p, [x0, z1], [x1, z1], [0, 1]); if (bottom) run(p, [x0, z0], [x1, z0], [0, -1]); ends(p, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]) }
  const box = (p: Part, y: number, x0: number, x1: number, z0: number, z1: number, d: number) => body(p, [[at(x0, y - d, z0), at(x1, y - d, z0), at(x1, y + d, z0), at(x0, y + d, z0)], [at(x0, y - d, z1), at(x1, y - d, z1), at(x1, y + d, z1), at(x0, y + d, z1)]], [false, true])

  // ---- the girder: one steel box under a wide deck, the deck's edges and the plate the map's road lies on
  // (it ends on its seat: run on to the abutment's wall it would dip 1.5 m into the slope, and a map would take that for the bridge's feet)
  const SEAT = 1.7
  run(steel, [-BOX, -DEPTH], [BOX, -DEPTH], [0, -1], SEAT)
  for (const e of [-1, 1]) {
    run(steel, [e * BOX, -DEPTH], [e * BOX, -0.95], [e, 0], SEAT); run(steel, [e * BOX, -0.95], [e * W, -0.66], [0, -1])
    run(steel, [e * W, -0.66], [e * W, 0.1], [e, 0]); run(steel, [e * W, 0.1], [e * (W - 0.4), 0.1], [0, 1])
    if (e !== s.foot) run(steel, [e * (W - 0.4), 0.1], [e * (W - 0.4), -0.3], [-e, 0])
  }
  const f = s.foot
  run(metal, [f * s.walk, -0.3], [-f * (W - 0.4), -0.3], [0, 1])
  for (const y of [-END, END]) poly(steel, [at(-W + 0.4, y, -0.3), at(W - 0.4, y, -0.3), at(W - 0.4, y - Math.sign(y) * 0.12, -0.3), at(-W + 0.4, y - Math.sign(y) * 0.12, -0.3)], [0, 0, 1])
  // the footway, its kerb towards the road
  run(walk, [f * s.walk, 0.06], [f * (W - 0.4), 0.06], [0, 1]); run(steel, [f * s.walk, -0.3], [f * s.walk, 0.06], [-f, 0]); run(steel, [f * (W - 0.4), 0.06], [f * (W - 0.4), 0.1], [-f, 0])
  for (const e of [-1, 1]) ends(steel, [[e * (W - 0.4), -0.3], [e * W, -0.3], [e * W, 0.1], [e * (W - 0.4), 0.1]])
  ends(steel, [[f * s.walk, -0.3], [f * (W - 0.4), -0.3], [f * (W - 0.4), 0.06], [f * s.walk, 0.06]])
  // both ends of the girder, inside the abutments
  for (const y of [-END, END]) { const o: V3 = [0, y, 0], b = stop(y, steel, SEAT); poly(steel, [at(-BOX, b, -DEPTH), at(BOX, b, -DEPTH), at(BOX, b, -0.95), at(-BOX, b, -0.95)], o); poly(steel, [at(-BOX, y, -0.95), at(BOX, y, -0.95), at(W, y, -0.66), at(W, y, -0.3), at(-W, y, -0.3), at(-W, y, -0.66)], o) }
  if (fine) {
    for (const e of [-1, 1]) {
      // a long stiffener on the web, and the brackets that carry the deck's edge
      const a = e * BOX, b = e * (BOX + 0.14); bar(steel, Math.min(a, b), Math.max(a, b), -DEPTH + 1.74, -DEPTH + 1.88)
      for (let i = 0; i <= 136; i++) {
        const y = -258.4 + i * 3.8, q = (d: number): V3[] => [at(e * (BOX - 0.02), y + d, -0.9), at(e * (BOX - 0.02), y + d, -2.0), at(e * (W - 0.35), y + d, -0.86), at(e * (W - 0.35), y + d, -0.6)]
        const g = q(-0.07), h = q(0.07); poly(steel, g, [0, -1, 0]); poly(steel, h, [0, 1, 0]); poly(steel, [g[1], g[2], h[2], h[1]], [0, 0, -1]); poly(steel, [g[2], g[3], h[3], h[2]], [e, 0, 0])
      }
    }
  }

  // ---- the edges: a screen or a railing
  for (const e of [-1, 1]) {
    const X = (d: number) => e * (W - 0.2 - d)
    if (e > 0 ? s.screens.east : s.screens.west) {
      // a wall of ribbed sheet with a glazed strip on top (Olympiabruecke), or clear panels between taller posts (its twin)
      const foot = s.wall ? 1.15 : 0.32, g1 = s.wall ? 1.85 : 1.45, tip = s.wall ? 1.95 : 2.05, lean = s.wall ? 0 : 0.2
      for (const o of [-1, 1]) run(glass, [X(0) + o * 0.03, foot], [X(0) + o * 0.03, g1], [o, 0])
      run(glass, [X(0) - 0.03, g1], [X(0) + 0.03, g1], [0, 1]); ends(glass, [[X(0) - 0.03, foot], [X(0) + 0.03, foot], [X(0) + 0.03, g1], [X(0) - 0.03, g1]])
      bar(steel, X(0) - 0.1, X(0) + 0.1, 0.05, foot, false)
      if (fine) {
        if (s.wall) for (const z of [0.3, 0.62, 0.94]) bar(steel, X(0) - 0.17, X(0) + 0.17, z, z + 0.14)
        for (let y = -259; y <= 259.1; y += 3.7) {
          const q = (d: number, z: number, h: number) => { const a = X(d) - h, b = X(d) + h; return [at(a, y - 0.09, z), at(b, y - 0.09, z), at(b, y + 0.09, z), at(a, y + 0.09, z)] }
          body(steel, [q(0, 0.08, 0.24), q(0, 1.4, 0.16), q(lean, tip, 0.12)], [false, true])
        }
      }
    } else if (fine) {
      // blue posts close together, a handrail on their inner side below the tips
      bar(metal, X(0.1) - 0.08, X(0.1) + 0.08, 1.06, 1.2); bar(steel, X(0) - 0.05, X(0) + 0.05, 0.28, 0.38)
      for (let y = -260; y <= 260.1; y += 1.3) box(steel, y, X(0) - 0.1, X(0) + 0.1, 0.08, 1.5, 0.05)
    } else bar(steel, X(0) - 0.06, X(0) + 0.06, 0.05, 1.45, false)
  }
  // the guard rail between road and footway, and one along the other edge
  for (const [x, z] of [[f * (s.walk - 0.22), 0.85], [-f * (W - 0.85), 0.75]]) {
    if (!fine) { if (x * f > 0) bar(metal, x - 0.09, x + 0.09, -0.32, z, false); continue }
    bar(metal, x - 0.09, x + 0.09, z - 0.32, z); for (let y = -259; y <= 259.1; y += 3.7) box(metal, y, x - 0.07, x + 0.07, -0.32, z - 0.3, 0.07)
  }

  // ---- lamp masts between road and footway, each with a flat head that reaches over the footway
  for (const y of s.lamps) {
    const x = f * (s.walk + 0.25), m = fine ? 6 : 4, ring = (r: number, z: number) => Array.from({ length: m }, (_, i): V3 => { const t = ((i + 0.5) / m) * 2 * Math.PI; return at(x + Math.cos(t) * r, y + Math.sin(t) * r, z) })
    body(metal, [ring(0.13, 0.04), ring(0.09, 7.9)], [false, true])
    const c = x - f * 0.14, d = x + f * 0.86, plate = (z: number, h: number, cut: number): V3[] => { const a = Math.min(c, d - f * cut), b = Math.max(c, d - f * cut); return [at(a, y - h, z), at(b, y - h, z), at(b, y + h, z), at(a, y + h, z)] }
    body(metal, [plate(7.82, 0.16, 0), plate(7.9, 0.17, 0), plate(8.06, 0.1, 0.3)])
    // the light itself, drawn only at night, under the housing
    const g = x + f * 0.2, h = x + f * 0.72, lens = (z: number): V3[] => [at(Math.min(g, h), y - 0.1, z), at(Math.max(g, h), y - 0.1, z), at(Math.max(g, h), y + 0.1, z), at(Math.min(g, h), y + 0.1, z)]
    body(lamp, [lens(7.72), lens(7.86)])
  }

  // ---- four piers of concrete, tapering on all sides, their feet on the slope as it runs
  for (const y of PIERS) {
    const top = road(y) - DEPTH - 0.4, taper = (z: number): P2 => [3.85 + 0.0225 * (top - z), 1.26 + 0.0175 * (top - z)]
    const ring = (z: number, more = 0, less = 0) => { const [a, b] = taper(z); return rect(-a + less, a - less, y - b - more + less, y + b + more - less, z) }
    const low = ring(8).map(([x, v]): V3 => { const g = ground(x, v), [a, b] = taper(g); return [Math.sign(x) * a, y + Math.sign(v - y) * b, ground(Math.sign(x) * a, y + Math.sign(v - y) * b)] })
    const rings: V3[][] = [low], neck = s.heads ? top - 3.6 : top - 1.4
    if (fine) for (let z = s.heads ? neck - 3.9 * Math.floor((neck - Math.max(...low.map((e) => e[2])) - 1) / 3.9) : neck; z < neck + 0.1; z += 3.9) rings.push(ring(z - 0.06), ring(z - 0.03, 0, 0.05), ring(z + 0.03, 0, 0.05), ring(z + 0.06))
    if (s.heads) rings.push(ring(top - 3.3), ring(top - 0.9, 0.7), ring(top, 0.7)); else rings.push(ring(top))
    body(stone, rings)
    // bearings, in the gap under the girder
    for (const e of [-1, 1]) body(metal, [rect(e * 2.7 - 0.6, e * 2.7 + 0.6, y - 0.6, y + 0.6, top - 0.15), rect(e * 2.7 - 0.6, e * 2.7 + 0.6, y - 0.6, y + 0.6, road(y) - DEPTH + 0.05)])
  }

  // Every foot goes 0.2 m into the ground: a map needs at least eight such points to see that the model follows the terrain.
  // ---- the abutments: a seat under the girder's end, the chamber behind it, a cheek wall on each side
  for (const e of [-1, 1]) {
    const Y = (a: number, b: number): P2 => (e > 0 ? [a, b] : [-b, -a]), c = shift(e * END), foot = (r: V3[]) => r.map(([x, y]): V3 => [x, y, ground(Math.max(-15, Math.min(15, x)), y) - 0.2]), E = W + 0.95
    const block = (x0: number, x1: number, y0: number, y1: number, z: number) => { const [a, b] = Y(y0, y1); const f = foot(rect(c + x0, c + x1, a, b, 0)); body(stone, [f, f.map(([x, v, g]): V3 => [x, v, Math.max(z, g + 0.4)])]) }
    block(-W - 0.2, W + 0.2, 258.6, 261.1, road(END) - DEPTH - 0.12); block(-W - 0.15, W + 0.15, 259.4, 260.85, road(END) - 0.8); block(-W - 0.2, W + 0.2, 261, 270, road(END) - 0.3)
    for (const o of [-1, 1]) { const a = o * (W + 0.1), b = o * E; block(Math.min(a, b), Math.max(a, b), 256.6, 270.6, road(END) + 0.35) }
  }

  return [
    { part: steel, material: finish('holtenau-steel-blue', 0x4a677f, 0.7) as MaterialSpec },
    { part: stone, material: finish(`${s.id}-concrete`, s.concrete) as MaterialSpec },
    { part: metal, material: finish('holtenau-metal-grey', 0x5f6469, 0.75) as MaterialSpec },
    { part: walk, material: { name: 'path', color: 0xb9b5ac, roughness: 0.95 } as MaterialSpec },
    { part: glass, material: { name: 'glass-screen', color: 0xa8bec4, roughness: 0.3, opacity: 0.38 } as MaterialSpec },
    { part: lamp, material: { name: 'lamp', color: 0x9aa0a4, roughness: 0.7 } as MaterialSpec },
  ].filter((e) => e.part.triangles)
}

export function write(s: Spec) {
  for (const fine of [false, true]) {
    const parts = bridge(s, fine), cap = fine ? [40000, 1.5e6] : [5000, 245000]
    const tris = parts.reduce((t, p) => t + p.part.triangles, 0), bytes = writeGlb(s.id, parts).length, add = closeUp(parts, roomFor(tris, cap[0], bytes, cap[1]))
    const out = writeGlb(s.id, parts); writeFileSync(`models/${s.id}${fine ? '.detail' : ''}.glb`, out)
    console.log(fine ? 'detail' : 'low', tris, '+', add, 'triangles', out.length, 'bytes', parts.map((p) => p.material.name + ' ' + p.part.triangles).join(', '))
  }
}

// The map's terrain under the piers and abutments, metres above NHN.
const GROUND: GroundGrid[] = [{"y0":-275,"x0":-15,"step":2.5,"z":[[40.5,40.6,40.6,40.5,40.4,40.3,40.2,40.2,40.3,40.4,40.4,40.4,39.6],[40.7,40.7,40.7,40.6,40.5,40.4,40.3,40.3,40.4,40.5,40.5,40.6,39.7],[40.6,40.7,40.6,40.5,40.4,40.3,40.3,40.2,40.3,40.4,40.4,40.4,39.5],[39.8,39.6,39.6,39.5,39.4,39.4,39.4,39.4,39.3,39.4,39.4,39.5,38.9],[38.6,38.4,38.3,38.3,38.4,38.4,38.4,38.4,38.2,38.2,38.2,38.3,37.9],[37.3,37.2,37.2,37.2,37.3,37.3,37.4,37.3,37.3,37.1,37.1,37.1,36.8],[36.1,36.1,36.1,36.3,36.3,36.3,36.3,36.3,36.3,36.2,36.1,36.0,35.6],[34.8,34.9,35.2,35.3,35.3,35.3,35.3,35.2,35.3,35.2,35.0,34.8,34.5],[34.0,34.1,34.2,34.3,34.3,34.3,34.3,34.3,34.3,34.3,34.2,34.1,34.0],[34.0,34.0,34.0,34.0,34.0,34.0,34.0,34.0,34.0,34.0,34.0,34.0,33.9],[34.0,34.0,34.0,34.0,34.0,34.0,34.0,34.0,34.0,34.0,34.0,33.9,33.9],[34.0,33.9,33.9,34.0,33.9,33.9,33.9,33.9,33.9,33.9,33.9,33.8,33.8],[33.8,33.9,33.9,33.9,33.8,33.8,33.8,33.7,33.7,33.7,33.7,33.6,33.4]]},
{"y0":-185,"x0":-7.5,"step":2.5,"z":[[8.7,8.9,9.1,9.3,9.5,9.7,9.9],[7.6,7.8,7.9,8.1,8.3,8.5,8.7],[7.3,7.4,7.4,7.4,7.5,7.6,7.7],[7.2,7.1,7.2,7.1,7.1,7.1,7.1],[7.1,7.0,7.0,7.0,7.0,7.0,7.0]]},
{"y0":-97.5,"x0":-7.5,"step":2.5,"z":[[2.8,2.8,2.8,2.8,2.7,2.8,2.7],[2.7,2.7,2.7,2.7,2.7,2.7,2.7],[2.7,2.7,2.7,2.7,2.7,2.7,2.7],[2.7,2.7,2.7,2.6,2.6,2.6,2.6],[2.6,2.6,2.6,2.6,2.6,2.6,2.6]]},
{"y0":87.5,"x0":-7.5,"step":2.5,"z":[[2.7,2.6,2.6,2.7,2.6,2.6,2.6],[2.7,2.7,2.7,2.8,2.8,2.7,2.7],[2.7,2.8,2.9,2.9,3.0,2.9,2.7],[2.8,2.8,2.8,3.0,3.0,2.9,2.8],[2.8,2.8,2.8,2.8,2.8,2.8,2.8]]},
{"y0":175,"x0":-7.5,"step":2.5,"z":[[13.8,13.9,14.0,14.0,14.1,14.1,14.2],[14.0,14.0,14.0,14.0,14.1,14.1,14.2],[14.1,14.1,14.1,14.1,14.2,14.2,14.2],[14.3,14.3,14.3,14.3,14.2,14.2,14.2],[14.6,14.6,14.5,14.5,14.4,14.4,14.4]]},
{"y0":245,"x0":-15,"step":2.5,"z":[[31.8,31.8,31.7,31.8,31.8,31.8,31.8,31.7,31.8,31.7,31.7,31.7,31.8],[32.2,31.9,31.8,31.8,31.8,31.9,31.9,31.9,32.0,32.0,32.1,32.1,32.4],[33.0,32.7,32.6,32.5,32.6,32.6,32.7,32.8,32.9,33.1,33.1,33.3,33.5],[33.7,33.6,33.6,33.6,33.6,33.7,33.7,33.8,33.8,33.8,33.9,33.9,34.0],[34.0,34.0,34.0,34.0,34.1,34.1,34.1,34.1,34.2,34.2,34.2,34.2,34.2],[34.6,34.4,34.3,34.7,34.8,34.9,35.0,35.1,35.1,35.2,35.2,35.3,35.4],[35.8,35.6,35.4,35.7,35.9,36.0,36.0,36.1,36.2,36.2,36.3,36.3,36.4],[37.1,36.8,36.6,36.6,36.9,37.0,37.1,37.2,37.2,37.3,37.3,37.3,37.4],[38.3,38.0,37.7,37.8,37.9,38.1,38.1,38.2,38.3,38.3,38.4,38.5,38.4],[39.5,39.2,39.0,38.9,39.0,39.1,39.2,39.3,39.3,39.4,39.5,39.6,39.4],[40.5,40.3,40.2,40.1,40.2,40.2,40.2,40.2,40.2,40.3,40.4,40.5,40.4],[40.6,40.7,40.7,40.8,40.7,40.6,40.5,40.4,40.3,40.3,40.4,40.5,40.5],[40.5,40.5,40.6,40.7,40.7,40.5,40.4,40.3,40.2,40.2,40.3,40.3,40.5]]}]

export const OLYMPIA: Spec = {
  id: 'kiel-olympiabruecke', half: 8.75, foot: 1, walk: 4.25, bend: 1.6, ground: GROUND, concrete: 0x9a9994, heads: false,
  screens: { east: false, west: true }, wall: true, lamps: Array.from({ length: 16 }, (_, i) => -230.5 + i * 30.75),
}
if (import.meta.main) write(OLYMPIA)
