/**
 * Chilehaus, Hamburg (Fritz Höger, 1922-1924): original procedural geometry,
 * CC0-1.0.
 * bun generators/hamburg-chilehaus.ts
 * Writes models/hamburg-chilehaus.glb (Low) and
 * models/hamburg-chilehaus.detail.glb (High: a window per bay and storey,
 * round-headed top rows, the brick piers (Lisenen) between the bays, the
 * base cornice, the terrace railings).
 *
 * Model frame: x east, y north, z up, metres, bearing 0. The plan is
 * irregular (a curved south front, a ship's-bow east point), so it is built
 * straight in the true-north frame from the OSM outlines. Origin = the area
 * centroid of the eleven outlines, 10.0020316 E, 53.5482522 N.
 *
 * What makes it the Chilehaus, and how each is drawn
 * 1. The ship's-bow east point at Pumpen / Burchardstrasse: a sharp wedge
 *    that rises the full height in one plane while the faces beside it step
 *    back, with the two ornamented portals at its foot.
 * 2. The long south front along Pumpen, swinging in and out.
 * 3. The staggered top storeys: up to three setbacks, each under a deep eave
 *    with a green copper edge, so the fronts read as stacked green lines.
 * 4. Dark purple-brown clinker with a close rhythm of white windows between
 *    brick piers (2,800 equal windows), over a base of round arches.
 * 5. The Fischertwiete running through the house under two wide arches.
 * Also: two courtyards with round stair towers and hipped roof pavilions, the
 * raised block over the south gate, the core block behind the point.
 *
 * Sources
 * - OSM (c) OpenStreetMap contributors, ODbL: the outlines way/59528550
 *   (Chilehaus A), 363270176 (B), 59528557 (C), 59528553, 59528554,
 *   59528556, 59528558, 59528561, 59528562, 59528564, 407388546 and the
 *   parts way/429433351, 429451222, 799483287-799483293, 800367300,
 *   800367301: every plan line, the tiers' reach, the gate block, the
 *   pavilions, the stair towers and the two portals. The Polizeiwache
 *   Klingberg (way/59528563, 59528560, 800458960 and its gables) is a
 *   separate 1906 building the Chilehaus wraps round; it is not modelled.
 *   The walls against it stand 0.8 m back from its outline, without
 *   windows or eaves, so the map's 1.5 m coverage cells don't count the
 *   station as under the model (overlap.ts).
 * - Hamburg LoD2-DE building model, Freie und Hansestadt Hamburg, LGV,
 *   Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0),
 *   https://api.hamburg.de/datasets/v1/lod2_hamburg: measuredHeight
 *   31.26 m for the whole house (object DEHHALKAJ00011h1); only that number
 *   is used, not the model's shape.
 * - LGV Hamburg true orthophoto 2024, 20 cm (DOP Zeitreihe belaubt),
 *   dl-de/by-2-0: plan, roof colours, courtyards, the Fischertwiete.
 * - Published (https://de.wikipedia.org/wiki/Chilehaus): 1922-1924, up to
 *   ten storeys, setback storeys, 2,800 equal windows, Bockhorn clinker,
 *   the site falls about 2 m to the south and east, taken up in the base;
 *   the Fischertwiete passes under the house.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Chilehaus (Hamburg-Altstadt).Blick von Osten.1.29132.ajb", Ajepbah,
 *     CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Chilehaus_(Hamburg-Altstadt).Blick_von_Osten.1.29132.ajb.jpg
 *   "Chilehaus (Hamburg-Altstadt).Spitze.ajb", Ajepbah, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Chilehaus_(Hamburg-Altstadt).Spitze.ajb.jpg
 *   "Chilehaus (Hamburg-Altstadt).Fassade Pumpen.29133.ajb", Ajepbah, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Chilehaus_(Hamburg-Altstadt).Fassade_Pumpen.29133.ajb.jpg
 *   "Chilehaus (Hamburg-Altstadt).Fassade Messberg.29133.ajb", Ajepbah, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Chilehaus_(Hamburg-Altstadt).Fassade_Me%C3%9Fberg.29133.ajb.jpg
 *   "Chilehaus (Hamburg-Altstadt).Depenau.29132.ajb", Ajepbah, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Chilehaus_(Hamburg-Altstadt).Depenau.29132.ajb.jpg
 *   "Chilehaus (Hamburg-Altstadt).Fassade Burchardplatz.1.29133.ajb", Ajepbah, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Chilehaus_(Hamburg-Altstadt).Fassade_Burchardplatz.1.29133.ajb.jpg
 *   "Chilehaus und Sprinkenhof (Hamburg-Altstadt).1.29133.29135.ajb", Ajepbah, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Chilehaus_und_Sprinkenhof_(Hamburg-Altstadt).1.29133.29135.ajb.jpg
 *   "Hamburg Chilehaus Fischertwiete", Arnoldius, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Chilehaus_Fischertwiete.jpg
 *   "Hamburg.Chilehaus.gesamt.luft.wmt", Wolfgang Meinhart, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg.Chilehaus.gesamt.luft.wmt.jpg
 *   "Hamburg.Skylift.Kontorhausviertel.wmt", Wolfgang Meinhart, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Hamburg.Skylift.Kontorhausviertel.wmt.jpg
 *   "2013-06-08 Projekt Heissluftballon - Highflyer DSCF0976", Martina Nolte, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Projekt_Hei%C3%9Fluftballon_-_Highflyer_DSCF0976.jpg
 *   "2013-06-08 Projekt Heissluftballon - Highflyer DSCF0972", Martina Nolte, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Projekt_Hei%C3%9Fluftballon_-_Highflyer_DSCF0972.jpg
 *   "2013-06-08 Highflyer HP L4743", Alchemist-hp, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Highflyer_HP_L4743.JPG
 *   "Chile Haus abend 1", Aiwok, CC BY-SA 3.0 (night)
 *     https://commons.wikimedia.org/wiki/File:Chile_Haus_abend_1.JPG
 * - No look-only sources were used.
 *
 * Measured / published / estimated
 * - Plan: OSM, checked against the 2024 orthophoto (they agree to about a
 *   metre).
 * - Heights: OSM tags the tiers in whole storeys (main front 24 m, setbacks
 *   27, 30, 33 m, the gate block and the core block 36 m). LoD2 measures the
 *   highest point 31.26 m over the ground, so every OSM height is scaled by
 *   31.26 / 36: main cornice 20.8 m, setbacks 23.4, 26.0, 28.7 m, gate and
 *   core blocks 31.3 m. The photos agree: on "Blick von Osten" (corrected
 *   verticals) the main cornice is 0.65 of the point's height; on
 *   "Fischertwiete" 0.68 of the gate block's.
 * - Which fronts step back how often: OSM's tier parts (three steps on the
 *   south and east, two on the north-west), each about 1.6 m deep (OSM and
 *   the orthophoto). The bow: over the last 20 m it is drawn as a fan:
 *   the main cornice and each setback's eave rise on an easing curve
 *   (share (d/20)^1.5 of their own height left) to the tip, and each
 *   setback's inset shrinks to nothing there, so every eave line and
 *   terrace runs into the top of one sheer knife-edge (31.3 m, LoD2's
 *   highest point, so the point is not drawn higher than the gate and
 *   core blocks),
 *   from "Blick von Osten", "Spitze" and the night photo; OSM's first-tier
 *   part stops short of it, which the photos contradict.
 * - Estimated from the photos: the base cornice 5.8 m over the lowest
 *   ground (two storey-heights on "Blick von Osten"), five storeys of
 *   3.0 m above it, 2.6 m setback storeys, a bay of 2.25 m, the arcade
 *   arches, the gate arches (1.5 m piers each side; spring about 2.6 m over
 *   the street and crown 6 m on the south, 8.6 m on the north), the portals
 *   (OSM 7 m), the pavilions' hipped roofs.
 * - Ground: y = 0 is the lowest ground, at the east point. The street is
 *   drawn rising about 2 m to the north-west (published fall of the site),
 *   and doors and arches start at that ground; the base cornice stays level.
 *   Mapterhorn here behaves like a surface model: across the footprint it
 *   rises up to about 12 m, highest at the east point (where the real street
 *   is lowest) and on the north-west, so the map's fill buries the base
 *   there. The terrain check (filled, as Parchment draws it) lists 22 m2 of
 *   visible tops buried by up to 4.7 m: the caps of the two portals at the
 *   point. The terrain is wrong for the site (photos show the point's
 *   street level with the arcade), so the model stays true to the photos
 *   and the catalog elevation stays 0, as for the Rathaus.
 * - Colours: clinker 0x4d3a37 from "Blick von Osten" (overcast, piers
 *   about #4f4746) and "Fischertwiete"; roofs and terraces pale grey and
 *   the pavilions' and raised blocks' roofs darker brown-grey, from the 2024
 *   orthophoto; the arcades and gate shadows in the dark entrance colour.
 * - Invented or unseen: the courtyard fronts' window layout (seen only from
 *   above), the inner faces of the gate passages.
 * - Night: from "Chile Haus abend 1": the street fronts are washed from
 *   the base cornice upward and the eave soffits glow; the courtyards stay
 *   dark.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

export type XY = [number, number]

// ===== Polygon helpers (exported for hamburg-sprinkenhof.ts) ==============
export const area = (r: XY[]) => r.reduce((s, a, i) => { const b = r[(i + 1) % r.length]; return s + a[0] * b[1] - b[0] * a[1] }, 0) / 2
export const ccw = (r: XY[]) => (area(r) < 0 ? [...r].reverse() : r)

/** Ear-clipping triangulation of a simple counter-clockwise ring. */
export function earcut(ring: XY[]): [XY, XY, XY][] {
  let pts = ring.filter((p, i) => { const q = ring[(i + 1) % ring.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]) > 1e-3 })
  const out: [XY, XY, XY][] = []
  const cr = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const same = (p: XY, q: XY) => Math.abs(p[0] - q[0]) < 1e-6 && Math.abs(p[1] - q[1]) < 1e-6
  const inside = (p: XY, a: XY, b: XY, c: XY) => cr(a, b, p) > 1e-9 && cr(b, c, p) > 1e-9 && cr(c, a, p) > 1e-9
  let guard = 0
  while (pts.length > 3 && guard++ < 20000) {
    let best = -1, bestScore = Infinity
    for (let i = 0; i < pts.length; i++) {
      const a = pts[(i + pts.length - 1) % pts.length], b = pts[i], c = pts[(i + 1) % pts.length]
      const k = cr(a, b, c)
      if (Math.abs(k) < 1e-9) { best = i; bestScore = -1; break } // collinear: drop the middle point
      if (k < 0) continue
      if (pts.some((p) => !same(p, a) && !same(p, b) && !same(p, c) && inside(p, a, b, c))) continue
      // prefer well-shaped ears
      const l = Math.hypot(a[0] - c[0], a[1] - c[1]), score = l * l / k
      if (score < bestScore) { bestScore = score; best = i }
    }
    if (best < 0) break
    const a = pts[(best + pts.length - 1) % pts.length], b = pts[best], c = pts[(best + 1) % pts.length]
    if (bestScore >= 0) out.push([a, b, c])
    pts = pts.filter((_, j) => j !== best)
  }
  if (pts.length === 3 && cr(pts[0], pts[1], pts[2]) > 1e-9) out.push([pts[0], pts[1], pts[2]])
  else if (pts.length > 3 && Math.abs(area(pts)) > 0.5) console.warn(`earcut: ${pts.length} points left`, JSON.stringify(pts.map((p) => p.map((v) => +v.toFixed(2)))))
  return out
}

export function pointIn(p: XY, r: XY[]) {
  let inside = false
  for (let i = 0, j = r.length - 1; i < r.length; j = i++) {
    const [xi, yi] = r[i], [xj, yj] = r[j]
    if ((yi > p[1]) !== (yj > p[1]) && p[0] < ((xj - xi) * (p[1] - yi)) / (yj - yi) + xi) inside = !inside
  }
  return inside
}

/** Keep the part of a ring where (p - o)·n >= 0 (Sutherland-Hodgman). */
export function clip(r: XY[], o: XY, n: XY): XY[] {
  const out: XY[] = []
  const f = (p: XY) => (p[0] - o[0]) * n[0] + (p[1] - o[1]) * n[1]
  for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], fa = f(a), fb = f(b)
    if (fa >= 0) out.push(a)
    if ((fa >= 0) !== (fb >= 0)) { const t = fa / (fa - fb); out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]) }
  }
  return clean(out)
}

/**
 * Drop repeated points and spikes from a ring. `tags` (one per edge, the
 * edge starting at that point) are kept in step.
 */
export function clean<T>(r: XY[], tags?: T[]): XY[] & { tags?: T[] } {
  const out = [...r], tg = tags ? [...tags] : undefined
  let changed = true
  while (changed && out.length > 3) {
    changed = false
    for (let i = 0; i < out.length; i++) {
      const a = out[(i + out.length - 1) % out.length], b = out[i], c = out[(i + 1) % out.length]
      const ab = Math.hypot(b[0] - a[0], b[1] - a[1]), bc = Math.hypot(c[0] - b[0], c[1] - b[1])
      const crs = (b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])
      const dot = (b[0] - a[0]) * (c[0] - b[0]) + (b[1] - a[1]) * (c[1] - b[1])
      if (ab < 0.02 || (Math.abs(crs) < 0.02 * Math.max(ab, bc) && dot < 0)) {
        out.splice(i, 1); tg?.splice(i, 1); changed = true; break
      }
    }
  }
  return Object.assign(out, { tags: tg })
}

/**
 * Move each edge of a counter-clockwise ring inward by d[i] (negative is
 * outward), meeting at the intersections of the moved lines.
 */
export function offset(r: XY[], d: number[]): XY[] {
  const n = r.length
  const nrm = r.map((a, i) => { const b = r[(i + 1) % n], L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [-(b[1] - a[1]) / L, (b[0] - a[0]) / L] as XY })
  return r.map((p, i) => {
    const j = (i + n - 1) % n, a = nrm[j], b = nrm[i], da = d[j], db = d[i]
    const det = a[0] * b[1] - a[1] * b[0]
    let o: XY
    if (Math.abs(det) < 0.2) {
      const c = 1 + a[0] * b[0] + a[1] * b[1]
      o = c > 0.5 ? [(da * a[0] + db * b[0]) / c, (da * a[1] + db * b[1]) / c] : [db * b[0], db * b[1]]
    } else o = [(da * b[1] - db * a[1]) / det, (a[0] * db - b[0] * da) / det]
    const m = Math.hypot(o[0], o[1]), cap = 3.2 * Math.max(Math.abs(da), Math.abs(db), 0.01)
    if (m > cap) o = [o[0] * cap / m, o[1] * cap / m]
    return [p[0] + o[0], p[1] + o[1]] as XY
  })
}

/**
 * Cut the loops out of a self-crossing ring (what an inset leaves where a
 * wing tapers out), keeping the largest counter-clockwise part.
 */
export function untangle<T>(r: XY[], tags?: T[]): XY[] & { tags?: T[] } {
  const hit = (a: XY, b: XY, c: XY, d: XY): XY | null => {
    const den = (b[0] - a[0]) * (d[1] - c[1]) - (b[1] - a[1]) * (d[0] - c[0])
    if (Math.abs(den) < 1e-12) return null
    const t = ((c[0] - a[0]) * (d[1] - c[1]) - (c[1] - a[1]) * (d[0] - c[0])) / den
    const u = ((c[0] - a[0]) * (b[1] - a[1]) - (c[1] - a[1]) * (b[0] - a[0])) / den
    return t > 1e-6 && t < 1 - 1e-6 && u > 1e-6 && u < 1 - 1e-6 ? [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t] : null
  }
  let tg = tags ? [...tags] : r.map(() => undefined as T)
  for (let guard = 0; guard < 50; guard++) {
    const n = r.length
    let done = true
    outer: for (let i = 0; i < n; i++) for (let j = i + 2; j < n; j++) {
      if (i === 0 && j === n - 1) continue
      const x = hit(r[i], r[(i + 1) % n], r[j], r[(j + 1) % n])
      if (!x) continue
      const A = [x, ...r.slice(i + 1, j + 1)], tA = [tg[i], ...tg.slice(i + 1, j + 1)]
      const B = [x, ...r.slice(j + 1), ...r.slice(0, i + 1)], tB = [tg[j], ...tg.slice(j + 1), ...tg.slice(0, i + 1)]
      if (area(A) > area(B)) { r = A; tg = tA } else { r = B; tg = tB }
      done = false
      break outer
    }
    if (done) break
  }
  return clean(r, tg)
}

/** A planar polygon facing `out`. */
export function poly(part: Part, pts: V3[], out: V3) {
  const q = [...pts]
  let nx = 0, ny = 0, nz = 0
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length]
    nx += (a[1] - b[1]) * (a[2] + b[2]); ny += (a[2] - b[2]) * (a[0] + b[0]); nz += (a[0] - b[0]) * (a[1] + b[1])
  })
  if (nx * out[0] + ny * out[1] + nz * out[2] < 0) q.reverse()
  for (let i = 1; i < q.length - 1; i++) part.tri(q[0], q[i], q[i + 1])
}

/** A flat cap over a ring at height z, facing up (or down). */
export function cap(part: Part, ring: XY[], z: number, up = true) {
  for (const [a, b, c] of earcut(ccw(ring))) {
    if (up) part.tri([a[0], a[1], z], [b[0], b[1], z], [c[0], c[1], z])
    else part.tri([a[0], a[1], z], [c[0], c[1], z], [b[0], b[1], z])
  }
}

/** One wall quad on edge a→b of a counter-clockwise ring, outward to its right. */
export function wall(part: Part, a: XY, b: XY, z0: number, z1: number) {
  if (z1 - z0 < 1e-3 || Math.hypot(b[0] - a[0], b[1] - a[1]) < 1e-3) return
  part.quad([a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
}

/** A frame on wall a→b: s along it from a, d out of it. */
export function along(a: XY, b: XY) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
  const P = (s: number, z: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, z]
  const N: V3 = [o[0], o[1], 0]
  return { L, t, o, P, N }
}

/** A flat panel on wall a→b, from s0 to s1 and z0 to z1, `d` proud of it. */
export function panel(part: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, d = 0.06) {
  const { P, N } = along(a, b)
  poly(part, [P(s0, z0, d), P(s1, z0, d), P(s1, z1, d), P(s0, z1, d)], N)
}

/** A round-headed panel: jambs to `spring`, then a semicircle. */
export function archPanel(part: Part, a: XY, b: XY, s: number, w: number, z0: number, spring: number, d = 0.06, n = 8) {
  const { P, N } = along(a, b), r = w / 2
  const pts: V3[] = [P(s - r, z0, d), P(s + r, z0, d)]
  for (let i = 0; i <= n; i++) pts.push(P(s + r * Math.cos(Math.PI * i / n), spring + r * Math.sin(Math.PI * i / n), d))
  poly(part, pts, N)
}

/** A box on wall a→b: s0..s1 along, z0..z1, standing d0..d1 out of it (no back). */
export function rib(part: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, top = true) {
  const { P, N, t } = along(a, b)
  poly(part, [P(s0, z0, d1), P(s1, z0, d1), P(s1, z1, d1), P(s0, z1, d1)], N)
  poly(part, [P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0)], [-t[0], -t[1], 0])
  poly(part, [P(s1, z0, d0), P(s1, z0, d1), P(s1, z1, d1), P(s1, z1, d0)], [t[0], t[1], 0])
  if (top) poly(part, [P(s0, z1, d0), P(s1, z1, d0), P(s1, z1, d1), P(s0, z1, d1)], [0, 0, 1])
  poly(part, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z0, d1), P(s0, z0, d1)], [0, 0, -1])
}

/** Bays along a wall of length L: centres, about `bay` apart, `margin` clear of the ends. */
export function bays(L: number, bay: number, margin: number) {
  if (L < 3.2) margin = Math.min(margin, 0.25)
  const n = Math.floor((L - 2 * margin) / bay + 0.35)
  if (n < 1) return [] as number[]
  const w = L / n
  return Array.from({ length: n }, (_, i) => w * (i + 0.5))
}

// ===== Plan (OSM, local metres) ==========================================
const OSM: Record<string, XY[]> = {
  '59528550': [[-40.86, -3.83], [-42.63, -3.81], [-42.65, -2.08], [-40.92, -2.04], [-40.98, 0.0], [-43.25, 0.42], [-45.11, 1.77], [-46.2, 3.8], [-46.31, 6.1], [-45.38, 8.21], [-43.66, 9.71], [-41.46, 10.33], [-41.63, 16.66], [-40.56, 16.68], [-40.61, 17.63], [-27.44, 17.99], [-27.06, 4.75], [-26.58, -6.78], [-40.68, -7.17]],
  '363270176': [[-10.46, -6.31], [-10.91, 5.21], [-11.32, 18.47], [3.36, 18.86], [3.53, 11.47], [5.83, 11.07], [7.71, 9.71], [8.79, 7.68], [8.88, 5.38], [7.98, 3.29], [6.21, 1.76], [3.98, 1.16], [4.04, -0.62], [5.81, -0.62], [5.81, -2.47], [4.18, -2.47], [4.18, -2.92], [2.75, -2.96], [2.86, -5.93]],
  '59528557': [[25.7, -12.67], [35.1, -8.89], [44.11, -6.26], [54.16, -3.76], [67.21, -0.87], [66.6, 1.84], [61.57, 0.82], [47.34, 7.92], [41.11, 6.39], [40.96, 7.09], [37.27, 6.24], [29.84, 3.81], [20.27, -0.12], [24.18, -9.06], [24.59, -10.06]],
  '59528553': [[20.27, -0.12], [9.23, -5.25], [6.34, -5.88], [5.21, -5.91], [2.86, -5.93], [3.27, -22.32], [6.27, -21.49], [9.59, -20.29], [16.01, -17.36], [25.7, -12.67], [24.59, -10.06], [24.18, -9.06]],
  '59528554': [[-73.04, -15.61], [-73.22, -16.2], [-68.57, -18.65], [-48.28, -29.73], [-46.46, -26.5], [-45.09, -24.3], [-40.24, -24.12], [-40.68, -7.17], [-57.32, -7.65], [-62.02, -5.33], [-68.41, -1.95], [-69.0, -3.77]],
  '59528556': [[19.69, 19.24], [5.39, 18.96], [5.13, 33.11], [5.05, 37.63], [19.37, 37.99], [19.42, 35.25], [19.65, 20.82]],
  '59528558': [[61.57, 0.82], [75.96, 4.01], [67.48, 8.55], [68.93, 11.03], [33.38, 29.92], [25.98, 17.99], [41.35, 9.89], [41.89, 10.8], [47.34, 7.92]],
  '59528561': [[33.38, 29.92], [22.73, 35.33], [19.42, 35.25], [19.65, 20.82], [19.69, 19.24], [23.1, 19.36], [25.98, 17.99]],
  '59528562': [[-40.24, -24.12], [-26.03, -23.64], [-26.08, -20.97], [-18.33, -20.71], [-10.22, -20.52], [-10.1, -23.22], [-3.14, -22.89], [0.31, -22.71], [3.27, -22.32], [2.86, -5.93], [-10.46, -6.31], [-18.79, -6.52], [-26.58, -6.78], [-40.68, -7.17]],
  '59528564': [[5.13, 33.11], [-20.05, 32.46], [-28.17, 32.25], [-28.17, 34.24], [-40.32, 33.93], [-55.97, 32.99], [-68.65, 31.94], [-66.71, 16.1], [-52.81, 17.27], [-40.61, 17.63], [-27.44, 17.99], [-19.59, 18.25], [-11.32, 18.47], [3.36, 18.86], [5.39, 18.96]],
  '407388546': [[-80.99, 14.31], [-74.0, 31.57], [-68.65, 31.94], [-66.71, 16.1], [-67.28, 14.62], [-73.63, 16.12], [-75.36, 11.98]],
  // parts
  gateTop: [[-3.13, -10.25], [-0.78, -12.14], [-0.65, -15.18], [-2.69, -17.33], [-25.75, -18.31], [-33.02, -18.62], [-35.11, -16.59], [-35.15, -13.51], [-33.25, -11.3]], // way/799483288
  core: [[44.73, 14.73], [60.78, 6.23], [43.22, 1.87], [41.95, 6.59], [44.24, 7.18], [43.96, 8.33], [44.6, 9.38], [42.6, 10.44]], // way/799483287
  pavB: [[-4.24, -1.67], [-4.68, 15.01], [2.15, 15.18], [2.59, -1.49]], // way/799483290
  pavA: [[-39.81, -3.24], [-40.24, 13.43], [-33.41, 13.6], [-32.98, -3.06]], // way/799483291
  portalS: [[66.6, 1.84], [70.97, 2.84], [71.53, 0.45], [67.15, -0.56]], // way/800367300
  portalN: [[68.75, 10.71], [72.7, 8.58], [71.44, 6.43], [67.48, 8.55]], // way/800367301
  // the Polizeiwache Klingberg, not modelled: it only blocks the courtyard test
  wache: [[-67.28, 14.62], [-68.49, 11.54], [-63.84, 9.68], [-66.98, 1.29], [-71.8, 3.27], [-72.65, 1.27], [-75.73, 2.49], [-76.88, -0.46], [-85.62, 3.14], [-80.99, 14.31], [-75.36, 11.98], [-73.63, 16.12]],
  wache2: [[-85.62, 3.14], [-89.4, -6.1], [-88.42, -6.68], [-74.45, -14.81], [-73.04, -15.61], [-69.0, -3.77]],
}

// ===== Heights ============================================================
const K = 31.26 / 36                               // OSM storey heights to LoD2
const MAIN = 24 * K                                // main cornice
const TIER = [MAIN, 27 * K, 30 * K, 33 * K]       // tops of the setbacks
const TOP = 36 * K                                 // gate block, core block
const BASE = 5.8                                   // base cornice
const STOREY = (MAIN - BASE) / 5                   // five storeys over the base
const STEP = 1.6                                   // depth of one setback
const BAY = 2.25
/** The street: the site falls about 2 m to the south and east; y = 0 at the point. */
const ground = (x: number, y: number) => Math.min(2.6, Math.max(0, 0.010 * (76 - x) + 0.02 * (y + 28) - 0.64))

// ===== Blocks =============================================================
type Block = {
  ring: XY[]
  /** Tops of the spans: [MAIN, then each setback]. */
  levels: number[]
  /** Inward offset of the street edges for each span (0 for the first). */
  steps: number[]
  /** The underside: 0, or the crown of a gate arch. */
  from?: number
  /** A gate: the arch springing at its cut lines. */
  gate?: { a: XY[]; b: XY[]; spring: number; crown: number }
  low?: boolean
  /** Draw every inner wall (the prow's slices, whose neighbours step differently). */
  seal?: boolean
  /** The bow's outline: classified, but built by bowFan. */
  bow?: boolean
}
const BOW_D = 20
let BOW: { tip: XY; ax: XY; ring: XY[] }

const tiers = (n: number, steps = [0, STEP, 2 * STEP, 3 * STEP]) => ({ levels: TIER.slice(0, n + 1), steps: steps.slice(0, n + 1) })

/** Split a ring by a line through p and q: returns [left side, right side]. */
function split(r: XY[], p: XY, q: XY): [XY[], XY[]] {
  const n: XY = [-(q[1] - p[1]), q[0] - p[0]]
  return [clip(r, p, n), clip(r, p, [-n[0], -n[1]])]
}

const blocks: Block[] = []
// The east wing: way/59528557 and 59528558 joined along their shared wall
// (59528557's tail is too thin to step back on its own). The point, its
// last 7 m, rises sheer to the top, a storey over the third setback.
{
  const east: XY[] = [[25.7, -12.67], [35.1, -8.89], [44.11, -6.26], [54.16, -3.76], [67.21, -0.87], [75.96, 4.01], [67.48, 8.55], [68.93, 11.03], [33.38, 29.92], [25.98, 17.99], [41.35, 9.89], [41.89, 10.8], [47.34, 7.92], [41.11, 6.39], [40.96, 7.09], [37.27, 6.24], [29.84, 3.81], [20.27, -0.12], [24.18, -9.06], [24.59, -10.06]]
  const tip: XY = [75.96, 4.01], s: XY = [61.57, 0.82], nn: XY = [67.48, 8.55]
  const u = (v: XY): XY => { const L = Math.hypot(v[0], v[1]); return [v[0] / L, v[1] / L] }
  const e1 = u([s[0] - tip[0], s[1] - tip[1]]), e2 = u([nn[0] - tip[0], nn[1] - tip[1]])
  const ax = u([e1[0] + e2[0], e1[1] + e2[1]])
  // The bow (last BOW_D m): drawn on its own as a fan (see bowFan); here
  // only its outline, so the rest's cut edge counts as inner.
  BOW = { tip, ax, ring: ccw(clip(east, [tip[0] + ax[0] * BOW_D, tip[1] + ax[1] * BOW_D], [-ax[0], -ax[1]])) }
  blocks.push({ ring: clip(east, [tip[0] + ax[0] * BOW_D, tip[1] + ax[1] * BOW_D], ax), ...tiers(3) })
  blocks.push({ ring: BOW.ring, ...tiers(3), bow: true })
}
for (const id of ['59528553', '59528554', '59528561', '59528556']) blocks.push({ ring: OSM[id], ...tiers(3) })
blocks.push({ ring: OSM['407388546'], ...tiers(2) })
for (const id of ['59528550', '363270176']) blocks.push({ ring: OSM[id], ...tiers(2) })
// The two wings over the Fischertwiete, each cut into three along the
// street's sides; the middle piece stands on an arch. South: the gate front
// is sheer to the second setback, as on "Fischertwiete".
/** The two ends of a ring's run along the line p→q, nearest p first. */
function onLine(r: XY[], p: XY, q: XY): [XY, XY] {
  const d = Math.hypot(q[0] - p[0], q[1] - p[1]), t: XY = [(q[0] - p[0]) / d, (q[1] - p[1]) / d]
  const on = r.filter((v) => Math.abs((v[0] - p[0]) * t[1] - (v[1] - p[1]) * t[0]) < 0.05)
  on.sort((a, b) => ((a[0] - p[0]) * t[0] + (a[1] - p[1]) * t[1]) - ((b[0] - p[0]) * t[0] + (b[1] - p[1]) * t[1]))
  return [on[0], on[on.length - 1]]
}
function gateWing(r: XY[], w0: XY, w1: XY, e0: XY, e1: XY, n: number, steps: number[], spring: number, crown: number) {
  const cx = (q: XY[]) => q.reduce((t, v) => t + v[0], 0) / q.length
  const byX = ([a, b]: [XY[], XY[]]) => (cx(a) < cx(b) ? [a, b] : [b, a])
  const [w, rest] = byX(split(r, w0, w1))
  const [m, e] = byX(split(rest, e0, e1))
  blocks.push({ ring: w, ...tiers(n) }, { ring: e, ...tiers(n) })
  blocks.push({ ring: m, ...tiers(n, steps), from: crown, gate: { a: onLine(m, w0, w1), b: onLine(m, e0, e1), spring, crown } })
}
// South: cut along the notch's return walls (front first).
gateWing(OSM['59528562'], [-26.03, -23.64], [-26.08, -20.97], [-10.1, -23.22], [-10.22, -20.52], 3, [0, 0, 0, STEP], ground(-18, -21) + 2.6, ground(-18, -21) + 6.0)
// North (front = north): cut along the street's sides.
gateWing(OSM['59528564'], [-28.0, 32.25], [-27.44, 17.99], [-11.55, 32.7], [-11.32, 18.47], 2, [0, STEP, 2 * STEP], ground(-20, 32) + 2.9, 8.6)
for (const b of blocks) b.ring = ccw(b.ring)

// ===== Edge classes =======================================================
/** party: a wall against the Polizeiwache (no eave over it, no windows). */
type Kind = 'street' | 'court' | 'inner' | 'party'
const blockers = [OSM.wache, OSM.wache2]
const PARTY_GAP = 0.8
function classify(b: Block): Kind[] {
  const r = b.ring
  return r.map((a, i) => {
    const c = r[(i + 1) % r.length], { L, o } = along(a, c)
    if (L < 1e-3) return 'inner'
    let inner = 0, court = 0, party = 0
    for (const f of [0.25, 0.5, 0.75]) {
      const p: XY = [a[0] + (c[0] - a[0]) * f, a[1] + (c[1] - a[1]) * f]
      const probe: XY = [p[0] + o[0] * 0.6, p[1] + o[1] * 0.6]
      if (blocks.some((q) => q !== b && !q.low && pointIn(probe, q.ring))) { inner++; continue }
      if (blockers.some((q) => pointIn(probe, q))) { party++; continue }
      for (let d = 1.5; d < 60; d += 1) {
        const x: XY = [p[0] + o[0] * d, p[1] + o[1] * d]
        if (blocks.some((q) => !q.low && pointIn(x, q.ring)) || blockers.some((q) => pointIn(x, q))) { court++; break }
      }
    }
    return inner >= 2 ? 'inner' : party >= 1 ? 'party' : court >= 2 ? 'court' : 'street'
  })
}
const kinds = new Map(blocks.map((b) => [b, classify(b)]))

// The street walls, for the night wash.
const streetWalls: { a: XY; b: XY; o: XY }[] = []
for (const b of blocks) kinds.get(b)!.forEach((k, i) => {
  if (k !== 'street') return
  const a = b.ring[i], c = b.ring[(i + 1) % b.ring.length]
  streetWalls.push({ a, b: c, o: along(a, c).o })
})

// ===== Build ==============================================================
function build(detail: boolean) {
  const brick = new Part()   // clinker
  const win = new Part()     // windows
  const door = new Part()    // portals, doors, the arcades and the gate shadows (dark)
  const shop = door
  const roof = new Part()    // flat roofs and terraces
  const roof2 = new Part()   // the darker roofs of the pavilions and raised blocks
  const green = new Part()   // copper eaves and railings

  /** Window rows of the main front, [bottom, top] per storey or group. */
  const mainRows = (): [number, number, boolean][] => {
    const rows: [number, number, boolean][] = []
    for (let k = 0; k < 5; k++) rows.push([BASE + STOREY * k + 0.75, BASE + STOREY * k + 2.45, k === 4])
    // low: two storeys to a panel, with a brick spandrel between the groups
    return detail ? rows : [[rows[0][0], rows[1][1], false], [rows[2][0], rows[3][1], false], [rows[4][0], rows[4][1], false]]
  }
  /** Rows above the main cornice where a main tier rises higher (the prow). */
  const upperRows = (z1: number): [number, number, boolean][] => {
    const rows: [number, number, boolean][] = []
    for (let z = MAIN; z + 2.05 <= z1 + 0.01; z += TIER[1] - TIER[0]) rows.push([z + 0.55, z + 2.05, false])
    return rows
  }

  bowFan()
  for (const b of blocks) {
    if (b.bow) continue
    const kinds0 = kinds.get(b)!
    // walls against the Polizeiwache stand PARTY_GAP back from its outline,
    // so the map's 1.5 m coverage cells along it don't count it as covered
    const party = kinds0.some((k) => k === 'party')
    const rings = b.steps.map((s) => (s || party ? untangle(offset(b.ring, kinds0.map((k) => (k === 'street' ? s : k === 'party' ? PARTY_GAP : 0))), kinds0) : Object.assign([...b.ring], { tags: kinds0 })))
    const z0s = [b.from ?? 0, ...b.levels.slice(0, -1)]

    b.levels.forEach((z1, k) => {
      const r = rings[k], z0 = z0s[k], top = k === b.levels.length - 1
      const kind = r.tags!, n = r.length
      const stepUp = (i: number) => kind[i] === 'street' && k + 1 < b.steps.length && b.steps[k + 1] > b.steps[k] + 0.1
      // walls
      for (let i = 0; i < n; i++) {
        const a = r[i], c = r[(i + 1) % n]
        if (kind[i] === 'inner') {
          // internal walls show only where a setback or a gate opens them
          const mid: XY = [(a[0] + c[0]) / 2 + along(a, c).o[0] * 0.6, (a[1] + c[1]) / 2 + along(a, c).o[1] * 0.6]
          const nb = blocks.find((q) => q !== b && !q.low && pointIn(mid, q.ring))
          const alike = nb && nb.levels.length === b.levels.length && nb.steps.every((v, j) => Math.abs(v - b.steps[j]) < 0.01)
          if (nb?.bow) continue
          if (k === 0 && nb?.from) wall(brick, a, c, 0, nb.from)
          else if (k > 0 && !alike) wall(brick, a, c, z0, z1)
          else if (!nb || ((b.seal || nb.seal) && !alike)) wall(brick, a, c, z0, z1)
          continue
        }
        wall(brick, a, c, z0, z1)
      }
      cap(roof, r, z1)

      // eaves: where the next span steps back, and round the top
      const eave = kind.map((kd, i) => kd !== 'inner' && kd !== 'party' && (top || stepUp(i)))
      if (eave.some(Boolean)) {
        const out = offset(r, eave.map((e) => (e ? -0.6 : 0))), inn = offset(r, eave.map((e) => (e ? (top ? 0.6 : 0.95) : 0)))
        const zt = z1 + 0.14, zb = z1 - 0.5
        for (let i = 0; i < n; i++) {
          if (!eave[i]) continue
          const j = (i + 1) % n
          const P = (p: XY, z: number): V3 => [p[0], p[1], z]
          green.quad(P(inn[j], zt), P(inn[i], zt), P(out[i], zt), P(out[j], zt))
          if (detail) {
            green.quad(P(out[i], zb), P(out[j], zb), P(out[j], zt), P(out[i], zt))
            green.quad(P(r[i], zb), P(out[i], zb), P(out[j], zb), P(r[j], zb))
          } else green.quad(P(r[i], zb), P(r[j], zb), P(out[j], zt), P(out[i], zt)) // one bevelled face
          if (detail && kind[i] === 'street' && !top) {
            // railing on the terrace: a rail on posts, set in from the edge
            const { L } = along(r[i], r[j])
            if (L < 0.8) continue
            const rz = z1 + 1.0
            rib(green, r[i], r[j], 0.05, L - 0.05, rz - 0.08, rz, -0.32, -0.22)
            for (const s of bays(L, 2.4, 0.2)) rib(green, r[i], r[j], s - 0.04, s + 0.04, zt, rz - 0.08, -0.31, -0.23, false)
          }
        }
      }

      // windows
      for (let i = 0; i < n; i++) {
        if (kind[i] === 'inner' || kind[i] === 'party') continue
        const a = r[i], c = r[(i + 1) % n], { L } = along(a, c)
        if (L < 1.7) continue
        // courtyards, seen only from above: two bays to a panel in the low model
        // low: two bays to a panel, a brick pier between, so the front reads
        // as a grid of tall panels, not stripes
        const pair = !detail && L > 5
        const centres = bays(L, pair ? 2 * BAY : BAY, 0.45)
        const pw = Math.min(detail ? 1.2 : pair ? 2 * BAY - 1.25 : 1.3, L - 0.5)
        const rows: [number, number, boolean][] = k === 0 ? [...mainRows(), ...upperRows(z1)] : [[z0 + 0.55, z0 + 2.05, false]]
        for (const s of centres) {
          for (let [lo, hi, arched] of rows) {
            if (lo < z0 + 0.3) { if (hi - z0 - 0.9 < 1.5) continue; lo = z0 + 0.9 }
            if (arched && detail) archPanel(win, a, c, s, pw, lo, hi - pw / 2, 0.06, 6)
            else panel(win, a, c, s - pw / 2, s + pw / 2, lo, hi)
          }
        }
        // the brick piers between the bays (detail)
        if (detail && kind[i] === 'street') {
          const zs = k === 0 ? Math.max(BASE, z0) : z0
          const w = L / Math.max(centres.length, 1)
          for (let p = 0; p <= centres.length; p++) {
            const s = Math.min(Math.max(w * p, 0.2), L - 0.2)
            rib(brick, a, c, s - 0.2, s + 0.2, zs, z1 - 0.4, 0, 0.22)
          }
        }
        // base: round-arched shop fronts on the street, the base cornice
        if (k === 0 && kind[i] === 'street' && !b.from) {
          const mid = along(a, c).P(L / 2, 0)
          const g = ground(mid[0], mid[1])
          for (const s of bays(L, 5.0, 0.9)) {
            const w = Math.min(3.4, L - 1.0), spring = BASE - 0.55 - w / 2
            if (spring - g < 0.8) continue
            archPanel(shop, a, c, s, w, g, spring, 0.06, detail ? 8 : 5)
          }
          if (detail) rib(brick, a, c, 0, L, BASE - 0.15, BASE + 0.25, 0, 0.25)
        }
      }
    })

    // the gate: an arch springing at the cut lines, a vault through the wing
    if (b.gate) {
      const g = b.gate, m = detail ? 10 : 6
      const arc = (p: XY, q: XY) => {
        const span = Math.hypot(q[0] - p[0], q[1] - p[1]), rise = g.crown - g.spring
        const R = (span * span / 4 + rise * rise) / (2 * rise), th = Math.asin(span / 2 / R)
        return Array.from({ length: m + 1 }, (_, i) => {
          const f = i / m, phi = -th + 2 * th * f
          return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, g.spring + R * Math.cos(phi) - (R - rise)] as V3
        })
      }
      // piers of 1.5 m each side, as on "Fischertwiete"
      const inset = (p: XY, q: XY, d: number): [XY, XY] => {
        const L = Math.hypot(q[0] - p[0], q[1] - p[1]), u: XY = [(q[0] - p[0]) / L, (q[1] - p[1]) / L]
        return [[p[0] + u[0] * d, p[1] + u[1] * d], [q[0] - u[0] * d, q[1] - u[1] * d]]
      }
      const [fa, fb] = inset(g.a[0], g.b[0], 1.5), [ba, bb] = inset(g.a[1], g.b[1], 1.5)
      const front = arc(fa, fb), back = arc(ba, bb)
      // vault, seen from below
      for (let i = 0; i < m; i++) poly(brick, [front[i], back[i], back[i + 1], front[i + 1]], [0, 0, -1])
      // spandrels between the arch and the crown, and the piers, both fronts
      const V = (p: XY, z: number): V3 => [p[0], p[1], z]
      for (const [arch, out, ca, cb] of [[front, 1, g.a[0], g.b[0]], [back, -1, g.a[1], g.b[1]]] as [V3[], number, XY, XY][]) {
        const nrm: V3 = [(front[0][0] - back[0][0]) * out, (front[0][1] - back[0][1]) * out, 0]
        for (let i = 0; i < m; i++) {
          const a = arch[i], c = arch[i + 1]
          poly(brick, [a, c, [c[0], c[1], g.crown], [a[0], a[1], g.crown]], nrm)
        }
        const pa: XY = [arch[0][0], arch[0][1]], pb: XY = [arch[m][0], arch[m][1]]
        poly(brick, [V(ca, 0), V(pa, 0), V(pa, g.crown), V(ca, g.crown)], nrm)
        poly(brick, [V(pb, 0), V(cb, 0), V(cb, g.crown), V(pb, g.crown)], nrm)
      }
      // the piers' sides in the passage
      const ua: V3 = [fb[0] - fa[0], fb[1] - fa[1], 0], ub: V3 = [-ua[0], -ua[1], 0]
      poly(brick, [V(fa, 0), V(ba, 0), V(ba, g.spring), V(fa, g.spring)], ua)
      poly(brick, [V(fb, 0), V(bb, 0), V(bb, g.spring), V(fb, g.spring)], ub)
    }
  }

  // ----- the bow as a fan: over the last BOW_D m each eave rises along an
  // ease to the tip at TOP and each setback's inset shrinks to nothing, so
  // all the green lines run into the top of one sheer knife-edge
  function bowFan() {
    const { tip, ax, ring } = BOW
    const dist = (p: XY) => (p[0] - tip[0]) * ax[0] + (p[1] - tip[1]) * ax[1]
    // the outline from the cut's south end round the tip to its north end
    const n0 = ring.length
    let cutI = 0
    for (let i = 0; i < n0; i++) {
      const a = ring[i], c = ring[(i + 1) % n0]
      if (Math.abs(dist(a) - BOW_D) < 0.05 && Math.abs(dist(c) - BOW_D) < 0.05) cutI = i
    }
    const line: XY[] = []
    for (let j = 1; j <= n0; j++) line.push(ring[(cutI + j) % n0]) // from the cut's far end, round, to its near end
    // subdivide so the eases curve
    const pts: XY[] = [line[0]]
    for (let i = 0; i + 1 < line.length; i++) {
      const a = line[i], c = line[i + 1], L = Math.hypot(c[0] - a[0], c[1] - a[1]), m = Math.max(1, Math.ceil(L / 3))
      for (let j = 1; j <= m; j++) pts.push([a[0] + (c[0] - a[0]) * j / m, a[1] + (c[1] - a[1]) * j / m])
    }
    const n = pts.length
    const g = pts.map((p) => Math.min(1, Math.max(0, dist(p) / BOW_D)) ** 1.5)
    // inward normals: per point, the mean of its edges' (ends: their edge's)
    const en = pts.slice(0, -1).map((a, i) => { const c = pts[i + 1], L = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; return [-(c[1] - a[1]) / L, (c[0] - a[0]) / L] as XY })
    const nr = pts.map((_, i) => {
      if (i === 0) return en[0]
      if (i === n - 1) return en[n - 2]
      const a = en[i - 1], b = en[i], c = 1 + a[0] * b[0] + a[1] * b[1]
      return c > 0.3 ? [(a[0] + b[0]) / c, (a[1] + b[1]) / c] as XY : b
    })
    const steps = [0, STEP, 2 * STEP, 3 * STEP]
    const Q = steps.map((st) => pts.map((p, i) => [p[0] + nr[i][0] * st * g[i], p[1] + nr[i][1] * st * g[i]] as XY))
    const Z = TIER.map((t) => g.map((gi) => TOP - gi * (TOP - t)))
    const V = (p: XY, z: number): V3 => [p[0], p[1], z]
    for (let k = 0; k < 4; k++) {
      for (let i = 0; i + 1 < n; i++) {
        const a = Q[k][i], c = Q[k][i + 1]
        if (Math.hypot(c[0] - a[0], c[1] - a[1]) < 1e-3) continue
        const lo = (j: number) => (k === 0 ? 0 : Z[k - 1][j])
        // the wall (outward to the right of a→c on the counter-clockwise ring)
        const o: V3 = [-en[i][0], -en[i][1], 0]
        poly(brick, [V(a, lo(i)), V(c, lo(i + 1)), V(c, Z[k][i + 1]), V(a, Z[k][i])].filter((v, j, q) => j === 0 || Math.abs(v[2] - q[j - 1][2]) > 1e-4 || v[0] !== q[j - 1][0]), o)
        // the terrace in front of the next tier (or the top), sloped along
        if (k < 3) poly(roof, [V(a, Z[k][i]), V(c, Z[k][i + 1]), V(Q[k + 1][i + 1], Z[k][i + 1]), V(Q[k + 1][i], Z[k][i])], [0, 0, 1])
        // the copper eave
        const out = (p: XY, j: number, d: number): V3 => [p[0] - nr[j][0] * d, p[1] - nr[j][1] * d, Z[k][j] + 0.14]
        if (detail) {
          poly(green, [V(a, Z[k][i] - 0.5), V(c, Z[k][i + 1] - 0.5), out(c, i + 1, 0.6), out(a, i, 0.6)], [o[0], o[1], 0.6])
          // its top, over the terrace (or the roof), so it is closed from above
          poly(green, [out(a, i, -0.6), out(c, i + 1, -0.6), out(c, i + 1, 0.6), out(a, i, 0.6)], [0, 0, 1])
        } else {
          // low: one face, sloping down and out from the wall's top, seen from above and from the street
          const dn = (p: V3): V3 => [p[0], p[1], p[2] - 0.64]
          poly(green, [out(a, i, 0), out(c, i + 1, 0), dn(out(c, i + 1, 0.6)), dn(out(a, i, 0.6))], [o[0], o[1], 1])
        }
        // windows: one bay a segment, rows clipped under this tier's eave
        const L = Math.hypot(c[0] - a[0], c[1] - a[1])
        if (L < 1.7) continue
        const top = Math.min(Z[k][i], Z[k][i + 1]) - 0.45
        const rows: [number, number][] = k === 0
          ? [...mainRows(), ...upperRows(TOP)].map((r) => [r[0], Math.min(r[1], top)] as [number, number])
          : [[Math.max(Z[k - 1][i], Z[k - 1][i + 1]) + 0.55, top]]
        const pw = Math.min(1.3, L - 0.5)
        for (const s of bays(L, BAY, 0.4)) for (const [r0, r1] of rows) if (r1 - r0 > 1.0) panel(win, a, c, s - pw / 2, s + pw / 2, r0, r1)
        // arcade arches along the ground, clear of the portals at the tip
        if (k === 0 && dist(a) > 9 && dist(c) > 9) {
          const w = Math.min(3.0, L - 0.8)
          archPanel(door, a, c, L / 2, w, ground(a[0], a[1]), BASE - 0.55 - w / 2, 0.06, detail ? 8 : 5)
        }
      }
    }
    // the top: inside the last setback, rising to the tip
    const topRing = Q[3]
    const zAt = new Map(topRing.map((p, i) => [p.join(','), Z[3][i]]))
    for (const [a, b, c] of earcut(ccw(topRing))) roof.tri(V(a, zAt.get(a.join(',')) ?? TOP), V(b, zAt.get(b.join(',')) ?? TOP), V(c, zAt.get(c.join(',')) ?? TOP))
  }

  // ----- the raised block over the south gate, the core block behind the point
  for (const [r, z0] of [[OSM.gateTop, TIER[3]], [OSM.core, MAIN]] as [XY[], number][]) {
    const rr = ccw(r)
    for (let i = 0; i < rr.length; i++) {
      const a = rr[i], c = rr[(i + 1) % rr.length]
      wall(brick, a, c, z0, TOP)
      const { L } = along(a, c)
      if (L > 2.5) for (const s of bays(L, BAY, 0.45)) {
        for (let z = z0 + 0.55; z + 1.5 < TOP - 0.3; z += 2.6) {
          // the core's lower rows stand inside the east wing's setbacks: hidden
          if (z0 === MAIN && z + 1.5 < TIER[3]) continue
          panel(win, a, c, s - 0.6, s + 0.6, z, z + 1.5)
        }
      }
    }
    cap(roof2, rr, TOP)
    const out = offset(rr, rr.map(() => -0.5)), inn = offset(rr, rr.map(() => 0.55))
    for (let i = 0; i < rr.length; i++) {
      const j = (i + 1) % rr.length, P = (p: XY, z: number): V3 => [p[0], p[1], z]
      green.quad(P(inn[j], TOP + 0.14), P(inn[i], TOP + 0.14), P(out[i], TOP + 0.14), P(out[j], TOP + 0.14))
      green.quad(P(out[i], TOP - 0.38), P(out[j], TOP - 0.38), P(out[j], TOP + 0.14), P(out[i], TOP + 0.14))
      green.quad(P(rr[i], TOP - 0.38), P(out[i], TOP - 0.38), P(out[j], TOP - 0.38), P(rr[j], TOP - 0.38))
    }
  }

  // ----- courtyard pavilions: a storey over the wings, hipped roofs
  for (const r of [OSM.pavA, OSM.pavB]) {
    const rr = ccw(r), z0 = TIER[2], z1 = TIER[3], h = 2 * K
    for (let i = 0; i < 4; i++) {
      const a = rr[i], c = rr[(i + 1) % 4]
      wall(brick, a, c, z0, z1)
      const { L } = along(a, c)
      for (const s of bays(L, 2.0, 0.4)) {
        if (detail) archPanel(win, a, c, s, 1.0, z0 + 0.5, z1 - 0.9, 0.06, 6)
        else panel(win, a, c, s - 0.5, s + 0.5, z0 + 0.5, z1 - 0.5)
      }
    }
    // hipped roof: ridge along the long axis
    const e = (i: number) => Math.hypot(rr[(i + 1) % 4][0] - rr[i][0], rr[(i + 1) % 4][1] - rr[i][1])
    const lng = e(0) > e(1) ? 0 : 1
    const A = rr[lng], B = rr[lng + 1], C = rr[lng + 2], D = rr[(lng + 3) % 4]
    const w = Math.min(e(lng), e(lng + 1)) / 2
    const mAD: XY = [(A[0] + D[0]) / 2, (A[1] + D[1]) / 2], mBC: XY = [(B[0] + C[0]) / 2, (B[1] + C[1]) / 2]
    const L = Math.hypot(mBC[0] - mAD[0], mBC[1] - mAD[1]), u: XY = [(mBC[0] - mAD[0]) / L, (mBC[1] - mAD[1]) / L]
    const r1: V3 = [mAD[0] + u[0] * w, mAD[1] + u[1] * w, z1 + h], r2: V3 = [mBC[0] - u[0] * w, mBC[1] - u[1] * w, z1 + h]
    const ov = 0.35, grow = offset(rr, [-ov, -ov, -ov, -ov]), P = (i: number): V3 => [grow[(lng + i) % 4][0], grow[(lng + i) % 4][1], z1 - 0.1]
    poly(roof2, [P(0), P(1), r2, r1], [0, 0, 1])
    poly(roof2, [P(1), P(2), r2], [0, 0, 1])
    poly(roof2, [P(2), P(3), r1, r2], [0, 0, 1])
    poly(roof2, [P(3), P(0), r1], [0, 0, 1])
    poly(roof2, [P(0), P(1), P(2), P(3)], [0, 0, -1])
  }

  // ----- the two portals beside the point
  for (const r of [OSM.portalS, OSM.portalN]) {
    const rr = ccw(r), z1 = 6.3
    for (let i = 0; i < 4; i++) {
      const a = rr[i], c = rr[(i + 1) % 4]
      wall(brick, a, c, 0, z1)
      const { L, P } = along(a, c)
      if (L > 3.5) {
        const mid = P(L / 2, 0), g = ground(mid[0], mid[1])
        archPanel(door, a, c, L / 2, 2.4, g, g + 2.6, 0.06, detail ? 8 : 5)
        panel(shop, a, c, 0.4, L - 0.4, g + 4.1, z1 - 0.5, 0.06)
      }
    }
    cap(brick, rr, z1)
  }

  return { brick, win, shop, roof, roof2, green, door }
}

// ===== Materials ==========================================================
/** Night: the street fronts washed from the base cornice up, fading. */
function wash(p: V3, n: V3) {
  if (Math.abs(n[2]) > 0.5 || p[2] < BASE - 0.6) return 0
  for (const w of streetWalls) {
    if (n[0] * w.o[0] + n[1] * w.o[1] < 0.7) continue
    const dx = w.b[0] - w.a[0], dy = w.b[1] - w.a[1], L2 = dx * dx + dy * dy
    const t = Math.max(0, Math.min(1, ((p[0] - w.a[0]) * dx + (p[1] - w.a[1]) * dy) / L2))
    const qx = w.a[0] + dx * t - p[0], qy = w.a[1] + dy * t - p[1]
    if (qx * qx + qy * qy < 6.2 * 6.2) return Math.max(0.45, 1 - 0.6 * (p[2] - BASE) / (TOP - BASE))
  }
  return 0
}

export const CHILE_BRICK = 0x4d3a37

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts: { part: Part; material: MaterialSpec }[] = [
      { part: m.brick, material: { ...finish('chilehaus-clinker', CHILE_BRICK, 0.9), floodlight: wash } },
      { part: m.win, material: { ...PALETTE.window, color: 0x7f888e } },
      { part: m.roof, material: { ...PALETTE.roof, color: 0x9b9e9c } },
      { part: m.roof2, material: { ...finish('roof-2', 0x726c66) } },
      { part: m.green, material: { ...finish('chilehaus-copper', 0x7fae9c), floodlight: (_p: V3, n: V3) => (n[2] < -0.5 ? 1 : Math.abs(n[2]) < 0.5 ? 0.6 : 0) } },
      { part: m.door, material: { ...PALETTE.entrance, color: 0x3f3632 } },
    ]
    const name = detail ? 'hamburg-chilehaus.detail' : 'hamburg-chilehaus'
    const glb = writeGlb('hamburg-chilehaus', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((s, p) => s + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`, parts.map((p) => `${p.material.name}:${p.part.triangles}`).join(' '))
  }
}
