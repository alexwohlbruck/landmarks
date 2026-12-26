/**
 * Surveyed roadways of a bridge: catalog/roadways/<landmark-id>.json, written
 * by tools/bridge_roadway.py and described under "Roadway profiles" in
 * docs/bridge-heights.md.
 *
 * A bridge model draws no road surface, so whoever draws the road has to know
 * how high it runs through the model. Each file says so for every roadway,
 * path and track surveyed on the bridge, and which could not be. The release
 * publishes them beside the model, and `solidsOnRoadway` holds the model to
 * them: nothing solid may stand where the traffic goes.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'
import { drawnTriangles } from './glb'
import type { Catalog } from './catalog'

export const ROADWAYS_DIR = 'catalog/roadways'
export const ROADWAY_KINDS = ['road', 'path', 'rail'] as const
export const ROADWAY_DATUMS = ['NAVD88', 'EGM96'] as const

export type Roadway = {
  kind: (typeof ROADWAY_KINDS)[number]
  /** OSM's `layer` of its ways. */
  layer: number
  /** The OSM ways it was surveyed along, end to end. */
  ways: number[]
  /** How far the readings lie off the profile, root mean square, in metres; null where it comes from other records. */
  spread: number | null
  /** Where the profile comes from, when not the file's `source`. */
  source?: string
  /** Longitude, latitude and height of the surface, places at most 20 m apart. */
  line: [number, number, number][]
}

export type Roadways = {
  landmark: string
  /** What the heights are measured from. */
  datum: (typeof ROADWAY_DATUMS)[number]
  source: string | null
  /** Height, in the same datum, at which the map stands the model's y = 0. */
  zero?: number
  roadways: Roadway[]
  unsurveyed: { kind: Roadway['kind']; layer: number; ways: number[]; why: string }[]
}

/** Farthest apart two places of a profile may be, in metres: 20, and what rounding adds. */
const APART = 21
/** Steepest a deck runs between two places, over a centimetre of rounding. */
const STEEPEST = 0.12

/** The roadway files in a working tree, by landmark. */
export function readRoadways(root: string): Map<string, Roadways> {
  const dir = join(root, ROADWAYS_DIR)
  const files = existsSync(dir) ? readdirSync(dir).filter(f => f.endsWith('.json')).sort() : []
  return new Map(files.map(f => [f.slice(0, -5), JSON.parse(readFileSync(join(dir, f), 'utf8'))]))
}

/** Metres east and south of an anchor, as the map scales a model there. */
export function planFrame(lng0: number, lat0: number) {
  const y = (lat: number) => { const s = Math.sin((lat * Math.PI) / 180); return 0.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI) }
  const metres = 40_075_016.686 * Math.cos((lat0 * Math.PI) / 180)
  return (lng: number, lat: number): [number, number] => [((lng - lng0) / 360) * metres, (y(lat) - y(lat0)) * metres]
}

/** Everything wrong with the shape of the files, as validateCatalog reports it. */
export function roadwayProblems(all: Map<string, Roadways>, catalog: Catalog): string[] {
  const problems: string[] = []
  const placed = new Map(catalog.landmarks.map(l => [l.id, l]))
  for (const [id, file] of all) {
    const at = `roadways of "${id}"`
    if (file.landmark !== id) problems.push(`${at}: names landmark "${file.landmark}"`)
    if (!placed.has(id)) { problems.push(`${at}: no such landmark`); continue }
    if (!ROADWAY_DATUMS.includes(file.datum)) problems.push(`${at}: unknown datum "${file.datum}"`)
    if (!Array.isArray(file.roadways) || !Array.isArray(file.unsurveyed)) { problems.push(`${at}: needs roadways and unsurveyed`); continue }
    if (file.zero !== undefined && !Number.isFinite(file.zero)) problems.push(`${at}: zero must be a height`)
    const seen = new Set<number>()
    for (const r of [...file.roadways, ...file.unsurveyed]) {
      const on = `${at}, way ${r.ways?.[0]}`
      if (!ROADWAY_KINDS.includes(r.kind) || !Number.isInteger(r.layer)) problems.push(`${on}: needs a kind and a layer`)
      if (!r.ways?.length || !r.ways.every(w => Number.isSafeInteger(w) && w > 0)) problems.push(`${on}: needs its OSM ways`)
      for (const w of r.ways ?? []) {
        if (seen.has(w)) problems.push(`${at}: way ${w} is listed twice`)
        seen.add(w)
      }
      if (!('line' in r)) continue
      if (r.line.length < 2) { problems.push(`${on}: a profile needs two places`); continue }
      const plan = planFrame(r.line[0][0], r.line[0][1])
      for (let i = 1; i < r.line.length; i++) {
        const [a, b] = [r.line[i - 1], r.line[i]]
        const [p, q] = [plan(a[0], a[1]), plan(b[0], b[1])]
        const run = Math.hypot(q[0] - p[0], q[1] - p[1])
        if (!(run <= APART)) { problems.push(`${on}: places ${i - 1} and ${i} are ${run.toFixed(0)} m apart`); break }
        if (!(Math.abs(b[2] - a[2]) <= STEEPEST * run + 0.03)) { problems.push(`${on}: climbs ${(b[2] - a[2]).toFixed(2)} m in ${run.toFixed(1)} m at place ${i}`); break }
      }
    }
  }
  return problems
}

/** What a reader of the release gets: the surveyed roadways, without how they were found. */
export const publishedRoadways = (file: Roadways) => ({
  landmark: file.landmark,
  datum: file.datum,
  roadways: file.roadways.map(({ kind, layer, ways, line }) => ({ kind, layer, ways, line })),
})

/** The room traffic takes along the middle of a way, in metres: half its width, and from how far over the surface to how far. */
export const CLEAR = {
  road: { half: 1.25, from: 0.5, to: 3.8 },
  path: { half: 0.4, from: 0.5, to: 2 },
  rail: { half: 1.2, from: 0.9, to: 3.8 },
} as const

export type Solid = { ways: number[]; kind: Roadway['kind']; place: [number, number]; material: string; over: number }

type V3 = [number, number, number]

/** What of a polygon lies on the inner side of a plane. */
function cut(polygon: V3[], side: (p: V3) => number): V3[] {
  const out: V3[] = []
  polygon.forEach((b, i) => {
    const a = polygon[(i + polygon.length - 1) % polygon.length]
    const [da, db] = [side(a), side(b)]
    if (da < 0 !== db < 0) { const t = da / (da - db); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]) }
    if (db >= 0) out.push(b)
  })
  return out
}

/**
 * Where a model stands in the way of its own roadways: for each stretch
 * between two places of a profile, the first solid in the room traffic takes.
 * `glb` is a placement as published, turned and scaled; `anchor` is where it
 * stands, and `zero` the height of its y = 0 in the profiles' datum.
 */
export function solidsOnRoadway(glb: Uint8Array, anchor: [number, number], zero: number, roadways: Roadway[]): Solid[] {
  const plan = planFrame(...anchor)
  type Stretch = { r: Roadway; i: number; a: V3; b: V3; length: number; low: number; high: number; west: number; east: number; north: number; south: number }
  const CELL = 25
  const cells = new Map<number, Map<number, Stretch[]>>()
  let [bottom, top] = [Infinity, -Infinity]
  for (const r of roadways) {
    const at = r.line.map(([lng, lat, h]): V3 => { const [x, z] = plan(lng, lat); return [x, h - zero, z] })
    const { half, from, to } = CLEAR[r.kind]
    for (let i = 1; i < at.length; i++) {
      const [a, b] = [at[i - 1], at[i]]
      const length = Math.hypot(b[0] - a[0], b[2] - a[2])
      if (length < 0.01) continue
      const s: Stretch = { r, i, a, b, length, low: Math.min(a[1], b[1]) + from, high: Math.max(a[1], b[1]) + to,
        west: Math.min(a[0], b[0]) - half, east: Math.max(a[0], b[0]) + half, north: Math.min(a[2], b[2]) - half, south: Math.max(a[2], b[2]) + half }
      ;[bottom, top] = [Math.min(bottom, s.low), Math.max(top, s.high)]
      for (let x = Math.floor(s.west / CELL); x <= Math.floor(s.east / CELL); x++)
        for (let z = Math.floor(s.north / CELL); z <= Math.floor(s.south / CELL); z++) {
          const column = cells.get(x) ?? cells.set(x, new Map()).get(x)!
          column.get(z)?.push(s) ?? column.set(z, [s])
        }
    }
  }
  const found = new Map<string, Solid>()
  drawnTriangles(glb, (corners, material) => {
    const [p, q, r] = corners
    const low = Math.min(p[1], q[1], r[1]), high = Math.max(p[1], q[1], r[1])
    if (low > top || high < bottom) return
    const west = Math.min(p[0], q[0], r[0]), east = Math.max(p[0], q[0], r[0])
    const north = Math.min(p[2], q[2], r[2]), south = Math.max(p[2], q[2], r[2])
    const [x1, z1] = [Math.floor(east / CELL), Math.floor(south / CELL)]
    const tried = new Set<Stretch>()
    for (let x = Math.floor(west / CELL); x <= x1; x++) for (let z = Math.floor(north / CELL); z <= z1; z++)
      for (const s of cells.get(x)?.get(z) ?? []) {
        if (low > s.high || high < s.low || east < s.west || west > s.east || south < s.north || north > s.south || tried.has(s)) continue
        tried.add(s)
        const key = `${s.r.ways[0]}/${s.r.layer}/${s.r.kind}/${s.i}`
        if (found.has(key)) continue
        const { half, from, to } = CLEAR[s.r.kind]
        const [dx, dz] = [(s.b[0] - s.a[0]) / s.length, (s.b[2] - s.a[2]) / s.length]
        // Along the stretch, over the road's surface there, and across it.
        const along = corners.map((c): V3 => {
          const t = (c[0] - s.a[0]) * dx + (c[2] - s.a[2]) * dz
          return [t, c[1] - (s.a[1] + ((s.b[1] - s.a[1]) * t) / s.length), (c[2] - s.a[2]) * dx - (c[0] - s.a[0]) * dz]
        })
        let left = along
        for (const side of [(p: V3) => p[0], (p: V3) => s.length - p[0], (p: V3) => p[1] - from, (p: V3) => to - p[1], (p: V3) => p[2] + half, (p: V3) => half - p[2]])
          if (left.length) left = cut(left, side)
        if (!left.length) continue
        const [lng, lat] = s.r.line[s.i]
        found.set(key, { ways: s.r.ways, kind: s.r.kind, place: [lng, lat], material, over: Number(Math.min(...left.map(p => p[1])).toFixed(2)) })
      }
  })
  return [...found.values()]
}
