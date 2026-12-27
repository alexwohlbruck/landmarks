/**
 * Chilehaus, Hamburg (Fritz Höger, 1922-1924): original procedural geometry,
 * CC0-1.0.
 * bun generators/hamburg-chilehaus.ts
 * Writes models/hamburg-chilehaus.glb (Low) and
 * models/hamburg-chilehaus.detail.glb (High: a framed window per bay and
 * storey, round-headed top rows, the turned-clinker piers, the sawtooth
 * eave undersides, balustered terrace railings, deep arcade arches, the
 * portals' lattice, the name over both gates, the flagpoles).
 *
 * Model frame: x east, y north, z up, metres, bearing 0. The plan is built
 * straight in the true-north frame from the OSM outlines. Origin = the area
 * centroid of the eleven outlines, 10.0020316 E, 53.5482522 N.
 *
 * What makes it the Chilehaus, and how each is drawn
 * 1. The ship's-bow east point at Pumpen / Burchardstrasse: an upright
 *    wedge 10 m long that stands clear of the two flanks and rises to the
 *    third eave; the flanks' two lower terraces turn the corner and end
 *    against it. All eaves are level: the famous upsweep is perspective, and
 *    the eave's 1.2 m overhang, mitred at 41 degrees, makes the long point.
 *    Two porches with a lattice fill the corners at its foot.
 * 2. The long south front along Pumpen, swinging in and out.
 * 3. Three setback storeys (two on Burchardplatz), each with a round-headed
 *    window row, a dark eave with a pale underside and a green railing.
 * 4. Dark clinker with white-framed windows between three-cornered piers
 *    from the base cornice to the eaves (one side of a pier in a darker
 *    clinker, so the rhythm reads in the map's flat light), over a base of
 *    round arches.
 * 5. The Fischertwiete running through the house under two wide arches.
 * Also: the Fischertwiete's court with its own setbacks, two round stair
 * towers and hipped roof pavilions, the raised block over the south gate,
 * the low lantern behind the point, the upright block on Burchardplatz.
 * Left out: the ornament of the brick fields over the gates, single
 * ceramics, roof plant, downpipes, ladders.
 *
 * Sources
 * - OSM (c) OpenStreetMap contributors, ODbL: the outlines way/59528550
 *   (Chilehaus A), 363270176 (B), 59528557 (C), 59528553, 59528554,
 *   59528556, 59528558, 59528561, 59528562, 59528564, 407388546 and the
 *   parts way/429433351, 429451222, 799483287-799483293, 800367300,
 *   800367301: every plan line, the tiers' reach, the gate block, the
 *   pavilions, the stair towers and the two portals. The Polizeiwache
 *   Klingberg (way/59528563, 59528560, 800458960 and its gables) is a
 *   separate 1906 building the Chilehaus wraps round, with its own model
 *   (hamburg-polizeiwache-klingberg), which fills the 0.8 m left here.
 *   The walls against it stand 0.8 m back from its outline, without
 *   windows or eaves, so the map's 1.5 m coverage cells don't count the
 *   station as under the model (overlap.ts).
 * - Hamburg LoD2-DE building model, Freie und Hansestadt Hamburg, LGV,
 *   Datenlizenz Deutschland Namensnennung 2.0 (dl-de/by-2-0),
 *   https://api.hamburg.de/datasets/v1/lod2_hamburg: measuredHeight
 *   31.26 m for the whole house (object DEHHALKAJ00011h1); only that number
 *   is used, not the model's shape.
 * - DGM1 Hamburg, LGV, dl-de/by-2-0: the real street heights.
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
 *   metre). The eleven outlines are joined into one ring with two courts.
 * - Heights above the street datum: OSM tags the tiers in whole storeys
 *   (main front 24 m, setbacks 27, 30, 33 m, the gate block 36 m). LoD2
 *   measures the highest point 31.26 m over the ground, so every OSM height
 *   is scaled by 31.26 / 36: main cornice 20.8 m, setbacks 23.4, 26.0,
 *   28.7 m, gate block 31.3 m.
 * - Base cornice 7.1 m: "Blick von Osten" solved for its distance (72 m from
 *   the point) puts it 1.87 storeys over the eye, the main cornice 6.6 and
 *   the wedge's top 8.4; with the main cornice at 20.8 m the base is 7.1 m
 *   and the wedge 25.8 m, the second setback's 26.0 m.
 * - The flanks' depth to the wedge and to the south gate's front is OSM's
 *   (2.7 to 2.9 m), shared by the two lower setbacks; the third is 1.3 m.
 * - Estimated from the photos: the bay (1.85 m, 2.2 m on Burchardplatz),
 *   windows 1.15 m wide, the arcade (4 m arches about 6 m apart, crown
 *   5.5 m), eaves 1.2 m deep, railings 0.9 m, the south gate (10 m arch
 *   between 1 m piers with a 1.7 m way each side, spring 4.3 m, crown 7 m),
 *   the north gate (crown 6 m), the porches, the lantern behind the point
 *   (1.6 m; OSM's 36 m contradicts the 2012 balloon photos).
 * - Ground: the streets are nearly level (city survey DGM1: 5.5 m above sea
 *   level at the prow and along the south, up to 8.4 m north-west), but the
 *   map draws them as a slope with a false hump: 0.4 m over y = 0 in the
 *   middle of the south front, 5 to 7 m on Depenau and Burchardplatz, 11.2 m
 *   at the prow. The house stands on a level street datum LIFT = 8 m above
 *   y = 0, 6.7 m above sea level, about its true height, and its walls run on
 *   down to y = 0. So the prow shows its whole lattice, the top metre of the
 *   porches' glazing and every arcade arch's crown; its lowest 3 m stay under
 *   the drawn ground, with 67 of 4184 m2 of glass (207 m2 at LIFT = 5).
 *   The price is up to 7.6 m of base under the south arcade: there the
 *   arcade's piers run on down as piers, with plain dark brick set back
 *   between them, and the gate's side ways stand on the drawn pavement. No
 *   window or door is added. Above the datum the street rises up to 1.7 m to
 *   the north-west, as published; doors start there. Elevation 0.
 * - Colours: clinker 0x4d3a37 from "Blick von Osten" and "Fischertwiete";
 *   roofs dark grey from the 2012 balloon photos, a little lighter for the
 *   2024 orthophoto; railings from "Spitze".
 * - Invented or unseen: the courtyard fronts' window layout (seen only from
 *   above), the inner faces of the gate passages.
 * - Night: from "Chile Haus abend 1": the street fronts are washed from the
 *   base cornice upward and the eaves' undersides glow; courtyards dark.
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

/** A box on wall a→b: s0..s1 along, z0..z1, standing d0..d1 out of it (a back only if it stands free). */
export function rib(part: Part, a: XY, b: XY, s0: number, s1: number, z0: number, z1: number, d0: number, d1: number, top = true, back = false, bottom = true) {
  const { P, N, t } = along(a, b)
  poly(part, [P(s0, z0, d1), P(s1, z0, d1), P(s1, z1, d1), P(s0, z1, d1)], N)
  poly(part, [P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0)], [-t[0], -t[1], 0])
  poly(part, [P(s1, z0, d0), P(s1, z0, d1), P(s1, z1, d1), P(s1, z1, d0)], [t[0], t[1], 0])
  if (back) poly(part, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z1, d0), P(s0, z1, d0)], [-N[0], -N[1], 0])
  if (top) poly(part, [P(s0, z1, d0), P(s1, z1, d0), P(s1, z1, d1), P(s0, z1, d1)], [0, 0, 1])
  if (bottom) poly(part, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z0, d1), P(s0, z0, d1)], [0, 0, -1])
}

/**
 * A straight flight of steps out of wall a→b, from a landing at z1 down to z0:
 * n risers, treads `run` deep, closed at the sides down to `foot`.
 */
export function stair(part: Part, a: XY, b: XY, s0: number, s1: number, z1: number, z0: number, n: number, run: number, landing: number, foot: number) {
  const { P, N, t } = along(a, b), rise = (z1 - z0) / n
  for (let i = 0; i < n; i++) {
    const z = z1 - rise * i, d0 = i ? landing + run * (i - 1) : 0, d1 = landing + run * i, lo = i === n - 1 ? foot : z - rise
    poly(part, [P(s0, z, d0), P(s1, z, d0), P(s1, z, d1), P(s0, z, d1)], [0, 0, 1])
    poly(part, [P(s0, lo, d1), P(s1, lo, d1), P(s1, z, d1), P(s0, z, d1)], N)
    for (const [s, q] of [[s0, -1], [s1, 1]]) poly(part, [P(s, foot, d0), P(s, foot, d1), P(s, z, d1), P(s, z, d0)], [t[0] * q, t[1] * q, 0])
  }
}

/** Bays along a wall of length L: centres, about `bay` apart, `margin` clear of the ends. */
export function bays(L: number, bay: number, margin: number) {
  if (L < 3.2) margin = Math.min(margin, 0.25)
  const n = Math.floor((L - 2 * margin) / bay + 0.35)
  if (n < 1) return [] as number[]
  const w = L / n
  return Array.from({ length: n }, (_, i) => w * (i + 0.5))
}

/** Join holes (clockwise) into a counter-clockwise ring, for `cap`. */
function bridge(ring: XY[], holes: XY[][]): XY[] {
  const meets = (a: XY, b: XY, c: XY, d: XY) => {
    const cr = (p: XY, q: XY, r: XY) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0])
    return cr(a, b, c) * cr(a, b, d) < -1e-9 && cr(c, d, a) * cr(c, d, b) < -1e-9
  }
  let out = [...ring]
  for (const h of holes) {
    let best = { d: Infinity, i: 0, j: 0 }
    out.forEach((p, i) => h.forEach((q, j) => {
      const d = Math.hypot(p[0] - q[0], p[1] - q[1])
      if (d >= best.d) return
      for (const r of [out, ...holes]) for (let k = 0; k < r.length; k++) if (meets(p, q, r[k], r[(k + 1) % r.length])) return
      best = { d, i, j }
    }))
    const turned = [...h.slice(best.j), ...h.slice(0, best.j)]
    out = [...out.slice(0, best.i + 1), ...turned, turned[0], ...out.slice(best.i)]
  }
  return out
}

// ===== Plan (OSM, local metres) ==========================================
/**
 * What stands on an edge of the outline:
 * flank  a street front that steps back three times (two on the north-west);
 * turn   the short end of a flank where it meets the prow or the south gate:
 *        its two lower terraces end here against the sheer wall behind;
 * sheer  the prow and the south gate's front, upright to the third eave;
 * tower  the block on Burchardplatz, upright likewise;
 * court  a courtyard wall that steps back like the streets; well one that
 *        does not;
 * party  a wall against the Polizeiwache; gate, gateB a passage's ends.
 */
type Kind = 'flank' | 'turn' | 'sheer' | 'tower' | 'court' | 'well' | 'party' | 'gate' | 'gateB'
type Edge = [x: number, y: number, kind: Kind]

// The eleven OSM outlines joined into one ring, counter-
// clockwise, each point with the edge that starts there.
const SOUTH: Edge[] = [
  [-73.22, -16.2, 'flank'], [-68.57, -18.65, 'flank'], [-48.28, -29.73, 'flank'], [-46.46, -26.5, 'flank'], [-45.09, -24.3, 'flank'], [-40.24, -24.12, 'flank'],
  [-26.03, -23.64, 'turn'], [-26.08, -20.97, 'gate'], [-10.22, -20.52, 'turn'],
  [-10.1, -23.22, 'flank'], [0.31, -22.71, 'flank'], [6.27, -21.49, 'flank'], [16.01, -17.36, 'flank'],
  [25.7, -12.67, 'flank'], [35.1, -8.89, 'flank'], [44.11, -6.26, 'flank'], [54.16, -3.76, 'flank'],
  [67.21, -0.87, 'turn'], [66.6, 1.84, 'sheer'], [75.96, 4.01, 'sheer'], [67.48, 8.55, 'turn'],
  [68.93, 11.03, 'flank'], [33.38, 29.92, 'flank'], [22.73, 35.33, 'flank'],
  [19.42, 35.25, 'tower'], [19.37, 37.99, 'tower'], [5.05, 37.63, 'tower'],
]
const OUTER: Edge[] = [
  ...SOUTH,
  [5.13, 33.11, 'flank'], [-11.55, 32.68, 'gate'], [-28.17, 32.25, 'flank'], [-28.17, 34.24, 'flank'], [-40.32, 33.93, 'flank'], [-55.97, 32.99, 'flank'], [-74.0, 31.57, 'flank'],
  [-80.99, 14.31, 'party'], [-75.36, 11.98, 'party'], [-73.63, 16.12, 'party'], [-67.28, 14.62, 'party'],
  // the west court, open to the Polizeiwache, with its round stair tower
  [-66.71, 16.1, 'well'], [-52.81, 17.27, 'well'], [-40.61, 17.63, 'well'], [-40.56, 16.68, 'well'], [-41.63, 16.66, 'well'], [-41.46, 10.33, 'well'],
  [-43.66, 9.71, 'well'], [-45.38, 8.21, 'well'], [-46.31, 6.1, 'well'], [-46.2, 3.8, 'well'], [-45.11, 1.77, 'well'], [-43.25, 0.42, 'well'], [-40.98, 0.0, 'well'],
  [-40.68, -7.17, 'well'], [-57.32, -7.65, 'well'], [-62.02, -5.33, 'well'], [-68.41, -1.95, 'well'], [-69.0, -3.77, 'party'],
]
/** The Fischertwiete's court between the two arches (clockwise). */
const COURT_M: Edge[] = [
  [-27.44, 17.99, 'gateB'], [-11.32, 18.47, 'court'], [-10.91, 5.21, 'court'], [-10.46, -6.31, 'gateB'], [-26.58, -6.78, 'court'], [-27.06, 4.75, 'court'],
]
/** The triangular east court with the second stair tower (clockwise). */
const COURT_E: Edge[] = [
  [3.36, 18.86, 'court'], [19.69, 19.24, 'court'], [23.1, 19.36, 'court'], [25.98, 17.99, 'court'], [41.35, 9.89, 'well'], [41.89, 10.8, 'well'], [47.34, 7.92, 'well'],
  [41.11, 6.39, 'well'], [40.96, 7.09, 'well'], [37.27, 6.24, 'well'], [29.84, 3.81, 'well'], [20.27, -0.12, 'well'], [9.23, -5.25, 'well'], [6.34, -5.88, 'well'], [2.86, -5.93, 'well'],
  [3.98, 1.16, 'well'],
  [6.21, 1.76, 'well'], [7.98, 3.29, 'well'], [8.88, 5.38, 'well'], [8.79, 7.68, 'well'], [7.71, 9.71, 'well'], [5.83, 11.07, 'well'], [3.53, 11.47, 'well'],
]
/** The top storey stands on the south and east wings only (counter-clockwise). */
const HIGH: Edge[] = [
  ...SOUTH.slice(0, -1), [5.05, 37.63, 'tower'], [5.39, 18.96, 'court'],
  ...COURT_E.slice(1, 15),
  [-10.46, -6.31, 'gateB'], [-26.58, -6.78, 'well'], [-40.68, -7.17, 'well'], [-57.32, -7.65, 'well'], [-62.02, -5.33, 'well'], [-68.41, -1.95, 'well'], [-69.0, -3.77, 'party'],
]
const GATE_TOP: XY[] = [[-3.13, -10.25], [-0.78, -12.14], [-0.65, -15.18], [-2.69, -17.33], [-25.75, -18.31], [-33.02, -18.62], [-35.11, -16.59], [-35.15, -13.51], [-33.25, -11.3]] // way/799483288
const CORE: XY[] = [[44.73, 14.73], [60.78, 6.23], [43.22, 1.87], [41.95, 6.59], [44.24, 7.18], [43.96, 8.33], [44.6, 9.38], [42.6, 10.44]] // way/799483287
const PAV_B: XY[] = [[-4.24, -1.67], [-4.68, 15.01], [2.15, 15.18], [2.59, -1.49]] // way/799483290
const PAV_A: XY[] = [[-39.81, -3.24], [-40.24, 13.43], [-33.41, 13.6], [-32.98, -3.06]] // way/799483291
const PORTAL_S: XY[] = [[66.6, 1.84], [70.97, 2.84], [71.53, 0.45], [67.15, -0.56]] // way/800367300
const PORTAL_N: XY[] = [[68.75, 10.71], [72.7, 8.58], [71.44, 6.43], [67.48, 8.55]] // way/800367301

// ===== Heights, above the street datum ====================================
/**
 * The map's ground has a false hump here: 11.2 m over y = 0 at the prow, 5 to
 * 7 m on Burchardplatz, 4 m at the west corner and 0.4 m on the south front.
 * The house is built from a level street datum LIFT metres above y = 0, near
 * its true height, and only its walls and piers run on down to y = 0.
 */
const LIFT = 8
const WAYS = [1.9, 1.1]                            // the drawn pavement over y = 0 at the two side ways of the south gate
const K = 31.26 / 36                               // OSM storey heights to LoD2
const MAIN = 24 * K                                // main cornice
const TIER = [MAIN, 27 * K, 30 * K, 33 * K]        // tops of the setback storeys
const TOP = 36 * K                                 // the raised block over the south gate
const CORE_TOP = TIER[3] + 1.6                     // the low lantern behind the prow
const BASE = 7.1                                   // base cornice
const STOREY = (MAIN - BASE) / 5                   // five storeys over the base
const BAY = 1.85
const DARK = BASE + 0.002                          // the base storey's top, 2 mm up behind the upper wall so the night wash can tell them apart
const OVER = 1.2                                   // the eaves' overhang
const DECK = 0.12, SOFFIT = 0.36                   // eave top over, underside under a tier's top
/** The street: it rises about 1.7 m from the prow to the north-west. */
const ground = (x: number, y: number) => Math.min(1.7, Math.max(0, 0.0065 * (76 - x) + 0.015 * (y + 28) - 0.45))

// ===== Tiers ==============================================================
/** Inset of an edge in tiers 0..3. `f` is a flank's exact depth to the sheer wall behind it. */
function insets(k: number, kind: Kind, f: number): number {
  if (k === 0) return kind === 'party' ? 0.8 : 0
  switch (kind) {
    case 'flank': return [0, 1.42, f, f + 1.3][k]
    case 'turn': return k === 1 ? 1.3 : 0
    case 'sheer': case 'tower': case 'gate': return k === 3 ? 1.3 : 0
    case 'court': case 'gateB': return k === 1 ? 1.1 : 2.2
    case 'party': return 0.8
    default: return 0
  }
}
type Ring = { r: XY[]; kind: Kind[] }
/** Tier 0's wall against the Polizeiwache's Klingberg wing. */
const PARTY_S: [XY, XY] = (() => { const t = tierRing(OUTER, 0).r; return [t[t.length - 1], t[0]] })()
function tierRing(edges: Edge[], k: number): Ring {
  const pts = edges.map(([x, y]) => [x, y] as XY), kind = edges.map((e) => e[2]), n = pts.length
  const d = kind.map((kd, i) => {
    let f = 2.8
    if (kd === 'flank') {
      // beside a short end: exactly as deep as that end is long
      const t = kind[(i + 1) % n] === 'turn' ? (i + 1) % n : kind[(i + n - 1) % n] === 'turn' ? (i + n - 1) % n : -1
      if (t >= 0) {
        const { P, o } = along(pts[i], pts[(i + 1) % n]), a = P(0, 0), q = kind[(i + 1) % n] === 'turn' ? pts[(t + 1) % n] : pts[t]
        f = -((q[0] - a[0]) * o[0] + (q[1] - a[1]) * o[1])
      }
    }
    return insets(k, kd, f)
  })
  // the north block's sheer sides meet the stepped fronts beside them
  const moved = d.some((v) => v) ? offset(pts, d) : pts
  if (k > 0 && kind[n - 1] === 'party') {
    // the south party wall stays in tier 0's plane all the way up
    const [a, b] = PARTY_S, u: XY = [pts[1][0] - pts[0][0], pts[1][1] - pts[0][1]], w: XY = [b[0] - a[0], b[1] - a[1]], v = moved[0]
    const q = ((a[0] - v[0]) * w[1] - (a[1] - v[1]) * w[0]) / (u[0] * w[1] - u[1] * w[0])
    moved[0] = [v[0] + u[0] * q, v[1] + u[1] * q]
  }
  const out = weld(moved, kind)
  return { r: out.r, kind: out.kind }
}
/** Drop edges an inset has shrunk to nothing. */
function weld(r: XY[], kind: Kind[]): Ring {
  const keep = r.map((p, i) => { const q = r[(i + 1) % r.length]; return Math.hypot(q[0] - p[0], q[1] - p[1]) > 0.12 })
  const t = clean(r.filter((_, i) => keep[i]), kind.filter((_, i) => keep[i]))
  return { r: [...t], kind: t.tags! }
}
const steps = (kd: Kind, k: number) => kd === 'turn' ? k < 2 : k < 3 && insets(k + 1, kd, 2.8) > insets(k, kd, 2.8) + 0.1

/** The loops of each tier: the outline, then its courts. */
const TIERS: Ring[][] = [0, 1, 2].map((k) => [OUTER, COURT_M, COURT_E].map((e) => tierRing(e, k)))
{ // over the Fischertwiete's court the top storey stands on the wall below, set back like it
  const c = TIERS[2][1].r, hi = [...HIGH], at = hi.findIndex((e) => e[2] === 'gateB')
  const meet = (a: XY, b: XY, p: XY, q: XY): XY => {
    const r: XY = [b[0] - a[0], b[1] - a[1]], t: XY = [q[0] - p[0], q[1] - p[1]], k = ((p[0] - a[0]) * t[1] - (p[1] - a[1]) * t[0]) / (r[0] * t[1] - r[1] * t[0])
    return [a[0] + r[0] * k, a[1] + r[1] * k]
  }
  const pt = (i: number): XY => [hi[i][0], hi[i][1]]
  const east = meet(pt(at - 1), pt(at), c[2], c[3]), west = meet(pt(at + 1), pt(at + 2), c[4], c[5])
  hi.splice(at, 2, [...east, 'well'], [...c[3], 'well'], [...c[4], 'well'], [...west, 'well'])
  TIERS.push([tierRing(hi, 3)])
}

// The street walls, for the night wash.
const streetWalls: { a: XY; b: XY; o: XY }[] = []
for (const t of TIERS) t[0].kind.forEach((k, i) => {
  if (!['flank', 'turn', 'sheer', 'tower', 'gate'].includes(k)) return
  const a = t[0].r[i], b = t[0].r[(i + 1) % t[0].r.length]
  streetWalls.push({ a, b, o: along(a, b).o })
})

// ===== Build ==============================================================
function build(detail: boolean) {
  const brick = new Part()  // clinker, and the eaves' dark edges
  const win = new Part()    // glass: windows, shops, portals
  const roof = new Part()   // flat roofs, terraces, shop-window bars
  const green = new Part()  // the terrace railings
  const pale = new Part()   // window frames and the eaves' pale undersides (detail)
  const door = new Part()   // dark openings: the gate's side ways, the portals' lattice

  const isStreet = (k: Kind) => ['flank', 'turn', 'sheer', 'tower', 'gate'].includes(k)

  /** A window: one pane group in the low model; frame and two panes in detail. */
  function window(a: XY, c: XY, s: number, w: number, lo: number, hi: number, arched: boolean, fine: boolean) {
    if (!detail) return panel(win, a, c, s - w / 2, s + w / 2, lo, hi)
    const { P, N } = along(a, c), fr = 0.16, D = 0.12
    if (!fine) { // courtyards: a pale surround and one pane
      panel(pale, a, c, s - w / 2, s + w / 2, lo, hi)
      panel(win, a, c, s - w / 2 + fr, s + w / 2 - fr, lo + fr, hi - fr, D)
      return
    }
    if (!arched) {
      panel(pale, a, c, s - w / 2, s + w / 2, lo, hi)
      for (const q of [-1, 1]) panel(win, a, c, s + Math.min(q * 0.06, q * (w / 2 - fr)), s + Math.max(q * 0.06, q * (w / 2 - fr)), lo + fr, hi - fr, D)
      return
    }
    const R = w / 2, sp = hi - R, r = R - fr
    archPanel(pale, a, c, s, w, lo, sp, 0.06, 5)
    for (const q of [-1, 1]) {
      const pts: V3[] = [P(s + q * 0.06, lo + fr, D), P(s + q * r, lo + fr, D), P(s + q * r, sp, D), P(s + q * r * 0.68, sp + r * 0.72, D), P(s + q * 0.06, sp + r * 0.97, D)]
      poly(win, pts, N)
    }
  }

  /** A pier of turned clinker: a three-cornered rib, so its two sides catch different light. */
  function pier(a: XY, c: XY, s: number, w: number, z0: number, z1: number, d = 0.36) {
    const { P, N, t } = along(a, c)
    poly(brick, [P(s - w / 2, z0), P(s, z0, d), P(s, z1, d), P(s - w / 2, z1)], [N[0] - t[0], N[1] - t[1], 0])
    poly(door, [P(s, z0, d), P(s + w / 2, z0), P(s + w / 2, z1), P(s, z1, d)], [N[0] + t[0], N[1] + t[1], 0])
  }

  const UPRIGHT: Kind[] = ['gate', 'sheer', 'tower'] // these walls rise through three tiers in one plane
  /** Has tier k a pier on its upright walls at this spot? */
  function stands(k: number, [x, y]: V3) {
    const { r, kind } = TIERS[k][0]
    return r.some((a, i) => {
      if (!UPRIGHT.includes(kind[i])) return false
      const { L, P } = along(a, r[(i + 1) % r.length]), m = bays(L, a[0] < 4 && a[1] > 25 ? 2.2 : BAY, 0.3).length
      return Array.from({ length: m + 1 }, (_, p) => P(Math.min(Math.max(L / m * p, 0.27), L - 0.27), 0)).some((q) => Math.hypot(q[0] - x, q[1] - y) < 0.02)
    })
  }

  /** The upper storeys of one wall: windows and piers between z0 and z1. */
  function storeys(a: XY, c: XY, k: number, kd: Kind) {
    const { L } = along(a, c)
    if (L < (detail && kd === 'turn' ? 1.3 : 1.7) || kd === 'party') return
    const street = isStreet(kd), north = a[0] < 4 && a[1] > 25
    const bay = street ? (north ? 2.2 : BAY) : 2.75
    const gate = kd === 'gate' ? GATES[a[1] < 0 ? 0 : 1] : undefined
    const rows: [number, number, boolean][] = []
    if (k === 0) for (let j = 0; j < 5; j++) rows.push([BASE + STOREY * j + 0.4, BASE + STOREY * j + 2.3, j === 4 && kd !== 'sheer' && kd !== 'tower' && !(gate && a[1] < 0)])
    else rows.push([TIER[k - 1] + 0.3, TIER[k - 1] + 2.15, kd !== 'sheer' && kd !== 'tower' || k >= 2])
    const ground2: [number, number, boolean][] = k === 0 && !street && kd !== 'gateB' ? [[4.2, 6.2, false]] : [] // none across a passage's opening
    if (detail) {
      const at = bays(L, bay, 0.3), w = Math.min(1.7, L - 0.65, Math.max(1.15, (L / Math.max(at.length, 1)) * 0.64))
      at.forEach((s, i) => { for (const [lo, hi, arch] of [...ground2, ...rows]) {
        if (gate && a[1] < 0 && lo < BASE + 1 && i > 0 && i < at.length - 1) continue // the gate's blind brick field
        window(a, c, s, w, lo, hi, arch, street)
      } })
      if (street && at.length) {
        const step = L / at.length
        for (let p = 0; p <= at.length; p++) {
          const s = Math.min(Math.max(step * p, 0.27), L - 0.27)
          pier(a, c, s, 0.5, k === 0 ? (gate && a[1] < 0 ? BASE + STOREY : BASE) : TIER[k - 1], TIER[k] - (k < 2 && !steps(kd, k) ? 0 : SOFFIT)) // without an eave it runs on into the next tier's
          const upright = UPRIGHT.includes(kd), here = along(a, c).P(s, 0)
          if (gate && k === 0 || upright && (k === 1 || k === 2) && !stands(k - 1, here)) { // no cornice or pier under it: close the foot
            const { P } = along(a, c), z = k ? TIER[k - 1] : a[1] < 0 ? BASE + STOREY : BASE
            poly(brick, [P(s - 0.25, z), P(s, z, 0.36), P(s + 0.25, z)], [0, 0, -1])
          }
          if (k < 2 && upright && !stands(k + 1, here)) { // the next tier's piers stand elsewhere: close the top
            const { P } = along(a, c)
            poly(brick, [P(s - 0.25, TIER[k]), P(s, TIER[k], 0.36), P(s + 0.25, TIER[k])], [0, 0, 1])
          }
        }
      }
      return
    }
    // low: tall panels of two storeys, fewer than the real bays, with piers of brick between
    const at = bays(L, L > 4 ? (street ? 1.45 : 2.4) * bay : bay, 0.4), w = Math.min((L / Math.max(at.length, 1)) * 0.5, L - 0.6)
    const g: [number, number][] = k > 0 ? [[rows[0][0], rows[0][1]]] : [[rows[0][0], rows[1][1]], [rows[2][0], rows[3][1]], [rows[4][0], rows[4][1]]]
    for (const s of at) for (const [lo, hi] of g) window(a, c, s, w, gate && a[1] < 0 && lo < BASE + 1 ? rows[1][0] : lo, hi, false, false)
  }

  /** The base storey of a street front: wide round arches with shop glass. */
  function arcade(a: XY, c: XY, kd: Kind) {
    const { L, P, N } = along(a, c), z1 = DARK
    const at = (kd === 'flank' || kd === 'tower') && L > 3 ? bays(L, 6.1, 0.8) : []
    const w = Math.min(4.0, (L / Math.max(at.length, 1)) * 0.68), R = w / 2, spring = 5.5 - R
    const n = detail ? 8 : 5, inn = detail ? 0.7 : 0
    const m = P(L / 2, 0), g = ground(m[0], m[1])
    if (!detail || !at.length) {
      wall(brick, a, c, -LIFT, z1)
      for (const s of at) { archPanel(win, a, c, s, w, g, spring, 0.06, n); if (m[1] < 0) panel(door, a, c, s - w / 2, s + w / 2, -LIFT, g) }
    } else {
      // openings cut into the wall, the glass 0.7 m back
      let s0 = 0
      const face = (u0: number, u1: number, v0: number, v1: number) => poly(brick, [P(u0, v0), P(u1, v0), P(u1, v1), P(u0, v1)], N)
      for (const s of at) {
        face(s0, s - R, -LIFT, z1)
        const arc = Array.from({ length: n + 1 }, (_, i) => [s - R * Math.cos(Math.PI * i / n), spring + R * Math.sin(Math.PI * i / n)] as XY)
        const edge: XY[] = [[s - R, -LIFT], ...arc, [s + R, -LIFT]] // the piers run on down either side
        for (let i = 0; i < n; i++) poly(brick, [P(arc[i][0], arc[i][1]), P(arc[i + 1][0], arc[i + 1][1]), P(arc[i + 1][0], z1), P(arc[i][0], z1)], N)
        for (let i = 0; i < edge.length - 1; i++) {
          const [u0, v0] = edge[i], [u1, v1] = edge[i + 1], mu = s - (u0 + u1) / 2, mv = (i === 0 || i === edge.length - 2 ? (v0 + v1) / 2 : spring) - (v0 + v1) / 2
          const t = along(a, c).t
          poly(brick, [P(u0, v0), P(u1, v1), P(u1, v1, -inn), P(u0, v0, -inn)], [t[0] * mu, t[1] * mu, mv])
        }
        panel(door, a, c, s - R, s + R, -LIFT, g, -inn) // brick under the shop glass, in the arch's shade
        archPanel(win, a, c, s, w, g, spring, -inn, n)
        // bars: a transom at the springing, two mullions
        panel(roof, a, c, s - R, s + R, spring - 0.1, spring + 0.1, -inn + 0.07)
        for (const q of [-0.34, 0.34]) panel(roof, a, c, s + q * R - 0.07, s + q * R + 0.07, g, spring + R * 0.92, -inn + 0.13)
        s0 = s + R
      }
      face(s0, L, -LIFT, z1)
    }
  }

  // ----- the tiers
  TIERS.forEach((loops, k) => {
    const z0 = k === 0 ? 0 : TIER[k - 1], z1 = TIER[k]
    loops.forEach(({ r, kind }, hole) => {
      const n = r.length
      for (let i = 0; i < n; i++) {
        const a = r[i], c = r[(i + 1) % n], kd = kind[i]
        if (k === 0 && (kd === 'gate' || kd === 'gateB')) wall(brick, a, c, GATES[a[1] < 0 || (kd === 'gateB' && a[1] < 5) ? 0 : 1].crown, z1)
        else if (k === 0 && isStreet(kd)) { arcade(a, c, kd); wall(brick, a, c, BASE, z1) }
        else wall(brick, a, c, k === 0 ? -LIFT : kd === 'party' ? z0 - 0.05 : z0, z1) // a party wall laps the one below: no seam
        storeys(a, c, k, kd)
      }
      // ----- eaves: where the next tier steps back, and round the top
      const topmost = k === 3 || (k === 2)
      const eave = kind.map((kd, i) => {
        if (kd === 'party') return false
        if (k < 2) return steps(kd, k)
        if (k === 3) return true
        return topmost && !(hole === 2 && kd === 'well' && !lowWing(r[i], r[(i + 1) % n])) && !(hole === 0 && kd === 'well' && !lowWing(r[i], r[(i + 1) % n])) && !(kd === 'gateB' && r[i][1] < 5)
      })
      if (!eave.some(Boolean)) return
      // a court's edge stays its own; a street eave hangs out further
      const hang = kind.map((kd, i) => (eave[i] ? (isStreet(kd) ? OVER : 0.5) : 0))
      const at = (f: (h: number, i: number) => number) => offset(r, hang.map((h, i) => (h ? f(h, i) : 0)))
      const out = at((h) => -h), inn = at(() => 0.5), rail = at((h) => -(h - 0.1))
      const strip = detail ? at((h) => -h * 0.5) : out, teeth = detail ? at((h) => -h * 0.2) : out
      const zt = z1 + DECK, zb = z1 - SOFFIT
      // is the inner lip of edge e hidden from beyond its neighbour f? Not past a sharp corner or an open end
      const hides = (e: number, f: number) => {
        if ((UPRIGHT.includes(kind[f]) && !eave[f]) || (kind[f] === 'turn' && kind[e] === 'flank')) return true // the wall there, or the short terrace before it
        if (k === 2 && !highEdge(r[f], r[(f + 1) % n], kind[f])) return false // no storey behind that one
        const s = along(r[e], r[(e + 1) % n]).t, t = along(r[f], r[(f + 1) % n]).t
        return eave[f] && (s[0] * t[0] + s[1] * t[1] > 0.95 || (s[0] * t[1] - s[1] * t[0]) * ((f - e + n) % n === 1 ? 1 : -1) < 0) // gentle, or an inner corner
      }
      const P = (p: XY, z: number): V3 => [p[0], p[1], z]
      for (let i = 0; i < n; i++) {
        if (!eave[i]) continue
        const j = (i + 1) % n, railed = k < 2 || (k === 2 && TIERS[3][0].r.length > 0 && highEdge(r[i], r[j], kind[i]))
        const zi = detail ? zt : z1 // low: the top slopes down to the terrace
        roof.quad(P(inn[j], zi), P(inn[i], zi), P(out[i], zt), P(out[j], zt))
        brick.quad(P(out[i], zb - (detail ? 0.06 : 0)), P(out[j], zb - (detail ? 0.06 : 0)), P(out[j], zt), P(out[i], zt))
        // where the eave ends against a wall or beside an open edge, close its end
        const street = isStreet(kind[i]), zs = zb - (detail && !street ? 0.06 : 0) // a street eave has its pale strip below; a court's underside lies at the edge's foot
        brick.quad(P(r[j], zs), P(out[j], zs), P(out[i], zs), P(r[i], zs))
        for (const [e, prev, f] of [[i, (i + n - 1) % n, j], [j, j, i]]) if (!eave[prev]) { // the end beside an edge without one
          poly(brick, [P(r[e], zs), P(out[e], zs), P(out[e], zt), ...(detail ? [P(inn[e], zt), P(inn[e], z1)] : []), P(r[e], z1)], [r[e][0] - r[f][0], r[e][1] - r[f][1], 0])
          if (detail && street) poly(brick, [P(strip[e], zb - 0.06), P(out[e], zb - 0.06), P(out[e], zb), P(strip[e], zb)], [r[e][0] - r[f][0], r[e][1] - r[f][1], 0])
        }
        // the inner lip, over the terrace; where a storey stands on the terrace it is at most 0.9 m off and hides it, but for the edges beside a corner or an end
        if (detail && !(railed && hides(i, (i + n - 1) % n) && hides(i, j))) roof.quad(P(inn[j], z1), P(inn[i], z1), P(inn[i], zt), P(inn[j], zt))
        if (detail && street) {
          pale.quad(P(strip[j], zb - 0.06), P(out[j], zb - 0.06), P(out[i], zb - 0.06), P(strip[i], zb - 0.06))
          if (k === 2 && !(eave[(i + n - 1) % n] && eave[j])) poly(pale, [P(strip[i], zb - 0.06), P(strip[j], zb - 0.06), P(strip[j], zb), P(strip[i], zb)], [r[i][0] - out[i][0], r[i][1] - out[i][1], 0]) // its inner edge, seen past an open end
          const L = Math.hypot(strip[j][0] - strip[i][0], strip[j][1] - strip[i][1]), m = k === 1 ? 0 : Math.round(L / 1.85)
          const mix = (p: XY, q: XY, f: number): XY => [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f]
          for (let u = 0; u < m; u++) pale.tri(P(mix(strip[i], strip[j], (u + 1) / m), zb - 0.06), P(mix(strip[i], strip[j], u / m), zb - 0.06), P(mix(teeth[i], teeth[j], (u + 0.5) / m), zb - 0.06))
        }
        if (!railed) continue
        const [p, q] = [rail[i], rail[j]], rz = zt + 0.92
        if (!detail) { green.quad(P(p, zt), P(q, zt), P(q, rz), P(p, rz)); continue }
        green.quad(P(p, rz - 0.16), P(q, rz - 0.16), P(q, rz), P(p, rz))
        const L = Math.hypot(q[0] - p[0], q[1] - p[1]), t: XY = [(q[0] - p[0]) / L, (q[1] - p[1]) / L]
        const gap = isStreet(kind[i]) ? 0.52 : 1.3, m = Math.max(1, Math.round(L / gap))
        for (let u = 0; u < m; u++) {
          const s = (u + 0.5) * L / m, x: XY = [p[0] + t[0] * (s - 0.06), p[1] + t[1] * (s - 0.06)], y: XY = [p[0] + t[0] * (s + 0.06), p[1] + t[1] * (s + 0.06)]
          green.quad(P(x, zt), P(y, zt), P(y, rz - 0.16), P(x, rz - 0.16))
        }
      }
    })
    // the roof or terraces of this tier
    const [o, ...holes] = loops.map((l) => l.r)
    cap(roof, bridge(o, holes), z1)
  })

  /** Courtyard and wing edges under the low (two-setback) roof: their top eave is tier 2. */
  function lowWing(a: XY, c: XY) {
    const x = (a[0] + c[0]) / 2, y = (a[1] + c[1]) / 2
    return y > -2.2 && (x < 9.5 && (x > 3 ? y < 19 : true)) && !(y < -2.2)
  }
  /** Tier-2 eaves with the top storey behind them carry a railing. */
  function highEdge(a: XY, c: XY, kd: Kind) {
    if (kd === 'court') return (a[0] + c[0]) / 2 > 3.5
    if (kd === 'well' || kd === 'gateB') return false
    return !((a[0] + c[0]) / 2 < 5 && (a[1] + c[1]) / 2 > 20)
  }

  // ----- the base cornice, mitred round the streets
  {
    const { r, kind } = TIERS[0][0], n = r.length
    const on = kind.map((k) => isStreet(k) && k !== 'gate')
    const out = offset(r, on.map((v) => (v ? -0.28 : 0)))
    const P = (p: XY, z: number): V3 => [p[0], p[1], z]
    if (detail) for (let i = 0; i < n; i++) {
      if (!on[i]) continue
      const j = (i + 1) % n
      brick.quad(P(out[i], BASE - 0.4), P(out[j], BASE - 0.4), P(out[j], BASE + 0.12), P(out[i], BASE + 0.12))
      brick.quad(P(r[j], BASE + 0.12), P(r[i], BASE + 0.12), P(out[i], BASE + 0.12), P(out[j], BASE + 0.12))
      brick.quad(P(r[j], BASE - 0.4), P(out[j], BASE - 0.4), P(out[i], BASE - 0.4), P(r[i], BASE - 0.4))
      for (const [e, f] of [[i, j], [j, i]]) if (!on[e === i ? (i + n - 1) % n : j]) {
        const d: V3 = [r[e][0] - r[f][0], r[e][1] - r[f][1], 0]
        poly(brick, [P(r[e], BASE - 0.4), P(out[e], BASE - 0.4), P(out[e], BASE + 0.12), P(r[e], BASE + 0.12)], d)
      }
    }
  }

  // ----- the Fischertwiete's two arches and the vaults behind them
  for (const g of GATES) {
    const m = detail ? 12 : 6
    const [A, B] = g.front, [C, D] = g.back // west end first
    const lerp2 = (p: XY, q: XY, s: number): XY => { const L = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + (q[0] - p[0]) * s / L, p[1] + (q[1] - p[1]) * s / L] }
    const arc = (p: XY, q: XY) => {
      const rise = g.crown - g.spring
      return Array.from({ length: m + 1 }, (_, i) => {
        // shallow and a little pointed, as both photos show
        const f = i / m, u = Math.abs(2 * f - 1)
        return [p[0] + (q[0] - p[0]) * f, p[1] + (q[1] - p[1]) * f, g.spring + rise * (0.86 * Math.sqrt(1 - u * u) + 0.14 * (1 - u))] as V3
      })
    }
    const fa = lerp2(A, B, g.pier), fb = lerp2(B, A, g.pier), ba = lerp2(C, D, g.pier), bb = lerp2(D, C, g.pier)
    const front = arc(fa, fb), back = arc(ba, bb)
    for (let i = 0; i < m; i++) poly(brick, [front[i], back[i], back[i + 1], front[i + 1]], [0, 0, -1])
    const V = (p: XY, z: number): V3 => [p[0], p[1], z]
    for (const [arch, out, ca, cb] of [[front, 1, A, B], [back, -1, C, D]] as [V3[], number, XY, XY][]) {
      const nrm: V3 = [(front[0][0] - back[0][0]) * out, (front[0][1] - back[0][1]) * out, 0]
      for (let i = 0; i < m; i++) poly(brick, [arch[i], arch[i + 1], [arch[i + 1][0], arch[i + 1][1], g.crown], [arch[i][0], arch[i][1], g.crown]].filter((v, q, all) => q === 0 || Math.hypot(v[0] - all[q - 1][0], v[1] - all[q - 1][1], v[2] - all[q - 1][2]) > 1e-4) as V3[], nrm)
      const pa: XY = [arch[0][0], arch[0][1]], pb: XY = [arch[m][0], arch[m][1]]
      poly(brick, [V(ca, -LIFT), V(pa, -LIFT), V(pa, g.crown), V(ca, g.crown)], nrm)
      poly(brick, [V(pb, -LIFT), V(cb, -LIFT), V(cb, g.crown), V(pb, g.crown)], nrm)
    }
    const ua: V3 = [fb[0] - fa[0], fb[1] - fa[1], 0], ub: V3 = [-ua[0], -ua[1], 0]
    poly(brick, [V(fa, -LIFT), V(ba, -LIFT), V(ba, g.spring), V(fa, g.spring)], ua)
    poly(brick, [V(fb, -LIFT), V(bb, -LIFT), V(bb, g.spring), V(fb, g.spring)], ub)
    // the flat-headed ways beside the south arch
    const [L0, L1] = g.out > 0 ? [A, B] : [B, A] // left to right seen from the street
    const { L } = along(L0, L1)
    if (g.pier > 2.5) for (const [s, h] of [[1.15, WAYS[0]], [L - 1.15, WAYS[1]]]) panel(door, L0, L1, s - 0.85, s + 0.85, -LIFT, h + 3.2 - LIFT)
    if (!detail) continue
    // rusticated piers under the springing, and a brick band over the arch
    for (const s of [g.pier - 0.5, L - g.pier + 0.5]) rib(brick, L0, L1, s - 0.5, s + 0.5, -LIFT, g.spring, 0, 0.35, true, false, false)
    const { P, N } = along(L0, L1), name = 'CHILEHAUS', cw = 0.62, gap = 0.52, x0 = L / 2 - (name.length * (cw + gap) - gap) / 2, zn = g.crown + (g.pier > 2.5 ? 0.45 : 0.35), h = 0.75, t = 0.13
    if (g.pier > 2.5) {
      rib(brick, L0, L1, 1.9, L - 1.9, g.crown + 0.15, BASE + STOREY, 0, 0.16)
    }
    // the name, as its strokes
    const G: Record<string, [number, number, number, number][]> = {
      C: [[0, 0, t, 1], [t, 0, 1, t], [t, 1 - t, 1, 1]], H: [[0, 0, t, 1], [1 - t, 0, 1, 1], [t, 0.43, 1 - t, 0.43 + t]], I: [[0.43, 0, 0.43 + t, 1]], L: [[0, 0, t, 1], [t, 0, 1, t]],
      E: [[0, 0, t, 1], [t, 0, 1, t], [t, 0.43, 0.85, 0.43 + t], [t, 1 - t, 1, 1]], A: [[0, 0, t, 1], [1 - t, 0, 1, 1], [t, 1 - t, 1 - t, 1], [t, 0.4, 1 - t, 0.4 + t]],
      U: [[0, 0, t, 1], [1 - t, 0, 1, 1], [t, 0, 1 - t, t]], S: [[0, 0, 1, t], [0, 0.43, 1, 0.43 + t], [0, 1 - t, 1, 1], [0, 0.43 + t, t, 1 - t], [1 - t, t, 1, 0.43]],
    }
    const dz = g.pier > 2.5 ? 0.26 : 0.1
    ;[...name].forEach((ch, i) => { for (const [u0, v0, u1, v1] of G[ch]) {
      const b = x0 + i * (cw + gap)
      poly(pale, [P(b + u0 * cw, zn + v0 * h, dz), P(b + u1 * cw, zn + v0 * h, dz), P(b + u1 * cw, zn + v1 * h, dz), P(b + u0 * cw, zn + v1 * h, dz)], N)
    } })
  }

  // ----- the raised block over the south gate, the low lantern behind the prow
  for (const [r0, top, hang] of [[GATE_TOP, TOP, 0.9], [CORE, CORE_TOP, 0.35]] as [XY[], number, number][]) {
    const r = ccw(r0), z0 = TIER[3], tall = top - z0 > 2
    r.forEach((a, i) => {
      const c = r[(i + 1) % r.length], { L } = along(a, c)
      wall(brick, a, c, z0, top)
      if (L < 2.5) return
      const at = bays(L, detail ? 2.0 : 4.0, 0.3), w = detail ? 1.2 : 2.4
      for (const s of at) window(a, c, s, w, z0 + 0.45, tall ? z0 + 2.05 : top - 0.4, tall, tall)
      if (detail && tall) for (let p = 0; p <= at.length; p++) pier(a, c, Math.min(Math.max(L / at.length * p, 0.27), L - 0.27), 0.46, z0, top - SOFFIT, 0.3)
    })
    cap(roof, r, top + DECK)
    if (!tall) cap(brick, r, z0, false) // the lantern reaches over the east court's tip
    const out = offset(r, r.map(() => -hang))
    r.forEach((_, i) => {
      const j = (i + 1) % r.length, P = (p: XY, z: number): V3 => [p[0], p[1], z]
      roof.quad(P(r[j], top + DECK), P(r[i], top + DECK), P(out[i], top + DECK), P(out[j], top + DECK))
      brick.quad(P(out[i], top - SOFFIT), P(out[j], top - SOFFIT), P(out[j], top + DECK), P(out[i], top + DECK))
      ;(detail && tall ? pale : brick).quad(P(r[j], top - SOFFIT), P(out[j], top - SOFFIT), P(out[i], top - SOFFIT), P(r[i], top - SOFFIT))
    })
  }
  if (detail) for (const x of [-30.5, -5]) { // the two flagpoles
    const y = -14.4, w = 0.11
    const q: XY[] = [[x - w, y - w], [x + w, y - w], [x + w, y + w], [x - w, y + w]]
    q.forEach((a, i) => wall(pale, a, q[(i + 1) % 4], TOP + DECK, TOP + 7.5))
    cap(pale, q, TOP + 7.5)
  }

  // ----- courtyard pavilions: a storey over the wings, hipped roofs
  for (const r of [PAV_A, PAV_B]) {
    const rr = ccw(r), z0 = TIER[2], z1 = TIER[3], h = 2 * K
    for (let i = 0; i < 4; i++) {
      const a = rr[i], c = rr[(i + 1) % 4]
      wall(brick, a, c, z0, z1)
      const { L } = along(a, c)
      for (const s of bays(L, detail ? 2.0 : 3.6, 0.4)) window(a, c, s, detail ? 1.2 : 2.2, z0 + 0.4, z1 - 0.5, true, true)
    }
    const e = (i: number) => Math.hypot(rr[(i + 1) % 4][0] - rr[i][0], rr[(i + 1) % 4][1] - rr[i][1])
    const lng = e(0) > e(1) ? 0 : 1
    const ov = 0.6, grow = offset(rr, [-ov, -ov, -ov, -ov]), G = (i: number): XY => grow[(lng + i) % 4]
    const zE = z1 - 0.1, w = (Math.min(e(0), e(1)) + 2 * ov) / 2
    const mid = (p: XY, q: XY): XY => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]
    const m0 = mid(G(0), G(3)), m1 = mid(G(1), G(2)), L = Math.hypot(m1[0] - m0[0], m1[1] - m0[1]), u: XY = [(m1[0] - m0[0]) / L, (m1[1] - m0[1]) / L]
    const r1: V3 = [m0[0] + u[0] * w, m0[1] + u[1] * w, z1 + h], r2: V3 = [m1[0] - u[0] * w, m1[1] - u[1] * w, z1 + h], P = (i: number): V3 => [...G(i), zE]
    poly(roof, [P(0), P(1), r2, r1], [0, 0, 1])
    poly(roof, [P(1), P(2), r2], [0, 0, 1])
    poly(roof, [P(2), P(3), r1, r2], [0, 0, 1])
    poly(roof, [P(3), P(0), r1], [0, 0, 1])
    poly(brick, [P(0), P(1), P(2), P(3)], [0, 0, -1])
  }

  // ----- the two portals that fill the corners beside the prow
  for (const r0 of [PORTAL_S, PORTAL_N]) {
    const r = ccw(r0), zc = BASE - 0.55, zp = 4.7 // cornice top, head of the porch
    const fronts = r.map((a, i) => { // the two faces not against the house
      const c = r[(i + 1) % 4], { o } = along(a, c), p: XY = [(a[0] + c[0]) / 2 + o[0] * 0.5, (a[1] + c[1]) / 2 + o[1] * 0.5]
      return !pointIn(p, TIERS[0][0].r)
    })
    r.forEach((a, i) => {
      const c = r[(i + 1) % 4], { L } = along(a, c)
      if (!fronts[i]) return
      wall(brick, a, c, -LIFT, zc - 0.45)
      const n = L > 3.5 ? 3 : 2, e = 0.3, p = (L - 2 * e) / n
      for (let q = 0; q < n; q++) panel(win, a, c, e + p * q + 0.1, e + p * (q + 1) - 0.1, 0.3, zp - 0.5)
      // the ceramic lattice over it: a dark field with crossing ribs
      panel(door, a, c, 0.12, L - 0.12, zp - 0.2, zc - 0.6)
      if (!detail) return
      const { P, N } = along(a, c), z0 = zp - 0.2, z1 = zc - 0.6, h = z1 - z0, cells = n * 2, cw = (L - 0.24) / cells
      for (let q = 0; q <= n; q++) rib(brick, a, c, Math.max(0.05, e + p * q - 0.1), Math.min(L - 0.05, e + p * q + 0.1), -LIFT, zp - 0.2, 0, 0.22, true, false, false)
      for (const s of [0.05, L - 0.12]) rib(brick, a, c, s, s + 0.07, z0, zc - 0.45, 0, 0.2, false, false, false) // a slim post closes the lattice at either end
      for (let q = 0; q < cells; q++) for (const s of [1, -1]) {
        const u0 = 0.12 + cw * (s > 0 ? q : q + 1), u1 = 0.12 + cw * (s > 0 ? q + 1 : q), b = 0.13
        for (let v = 0; v < 2; v++) {
          const v0 = z0 + h * v / 2, v1 = z0 + h * (v + 1) / 2, d = s > 0 ? 0.14 : 0.2
          poly(brick, [P(u0 - b / 2, v0, d), P(u0 + b / 2, v0, d), P(u1 + b / 2, v1, d), P(u1 - b / 2, v1, d)], N)
        }
      }
    })
    // the cornice slab
    const out = offset(r, fronts.map((f) => (f ? -0.35 : 0))), P = (p: XY, z: number): V3 => [p[0], p[1], z]
    cap(brick, out, zc); cap(brick, out, zc - 0.45, false)
    out.forEach((a, i) => { if (fronts[i]) wall(brick, a, out[(i + 1) % 4], zc - 0.45, zc)
      else { const b = out[(i + 1) % 4]; poly(brick, [P(a, zc - 0.45), P(b, zc - 0.45), P(b, zc), P(a, zc)], [...along(a, b).o, 0] as V3) } })
  }
  if (detail) { // the condor on the prow's edge, below the base cornice
    const t: XY = [75.96, 4.01], d: XY = [0.936, 0.351], s: XY = [-0.351, 0.936]
    const q: XY[] = [[t[0] - d[0] * 0.9 - s[0] * 0.45, t[1] - d[1] * 0.9 - s[1] * 0.45], [t[0] + d[0] * 0.45 - s[0] * 0.4, t[1] + d[1] * 0.45 - s[1] * 0.4], [t[0] + d[0] * 0.45 + s[0] * 0.4, t[1] + d[1] * 0.45 + s[1] * 0.4], [t[0] - d[0] * 0.9 + s[0] * 0.45, t[1] - d[1] * 0.9 + s[1] * 0.45]]
    for (let i = 0; i < 4; i++) wall(brick, q[i], q[(i + 1) % 4], 5.2, BASE + 0.5) // its back too: it is wider than the prow there
    cap(brick, q, BASE + 0.5); cap(brick, q, 5.2, false)
  }

  for (const part of [brick, win, roof, green, pale, door]) for (let i = 1; i < part.pos.length; i += 3) part.pos[i] += LIFT
  return { brick, win, roof, green, pale, door }
}

/** The passages: front and court ends (west first), pier each side, arch. */
const GATES: { front: [XY, XY]; back: [XY, XY]; out: number; pier: number; spring: number; crown: number }[] = [
  { front: [[-26.08, -20.97], [-10.22, -20.52]], back: [[-26.58, -6.78], [-10.46, -6.31]], out: 1, pier: 2.95, spring: 4.3, crown: 7.0 },
  { front: [[-28.17, 32.25], [-11.55, 32.68]], back: [[-27.44, 17.99], [-11.32, 18.47]], out: -1, pier: 1.5, spring: 3.5, crown: 6.0 },
]

// ===== Materials ==========================================================
/** Night: the street fronts washed from the base cornice up, fading out. */
function wash(p: V3, n: V3) {
  const z = p[2] - LIFT
  if (Math.abs(n[2]) > 0.5 || z < BASE - 0.001 || Math.abs(z - DARK) < 0.001) return 0
  for (const w of streetWalls) {
    if (n[0] * w.o[0] + n[1] * w.o[1] < 0.5) continue
    const dx = w.b[0] - w.a[0], dy = w.b[1] - w.a[1], L2 = dx * dx + dy * dy
    const t = Math.max(0, Math.min(1, ((p[0] - w.a[0]) * dx + (p[1] - w.a[1]) * dy) / L2))
    const qx = w.a[0] + dx * t - p[0], qy = w.a[1] + dy * t - p[1]
    if (qx * qx + qy * qy < 0.5 * 0.5) return z < BASE + 0.5 ? 1 : z < MAIN - 1 ? 0.6 : 0.22
  }
  return 0
}

export const CHILE_BRICK = 0x4d3a37

if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts: { part: Part; material: MaterialSpec }[] = [
      { part: m.brick, material: { ...finish('chilehaus-clinker', CHILE_BRICK, 0.9), floodlight: wash } },
      { part: m.win, material: { ...PALETTE.window, color: detail ? 0x66717a : 0x9da3a4 } },
      { part: m.roof, material: { ...PALETTE.roof, color: 0x85847f } },
      { part: m.green, material: { ...finish('chilehaus-copper', 0x7fae9c), doubleSided: true } },
      { part: m.pale, material: { ...PALETTE.trim, color: 0xe0dccf, floodlight: (_p: V3, n: V3) => (n[2] < -0.5 ? 1 : 0) } },
      { part: m.door, material: finish('chilehaus-shadow', 0x35292a) },
    ].filter((p) => p.part.triangles > 0)
    const name = detail ? 'hamburg-chilehaus.detail' : 'hamburg-chilehaus'
    const glb = writeGlb('hamburg-chilehaus', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((s, p) => s + p.part.triangles, 0)} triangles, ${glb.length} bytes`, parts.map((p) => `${p.material.name}:${p.part.triangles}`).join(' '))
  }
}
