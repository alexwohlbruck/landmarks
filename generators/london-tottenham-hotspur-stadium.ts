/**
 * Tottenham Hotspur Stadium, Tottenham — original procedural geometry,
 * CC0-1.0.
 * bun generators/london-tottenham-hotspur-stadium.ts
 * writes models/london-tottenham-hotspur-stadium.glb and, for zoom 16 on,
 * models/london-tottenham-hotspur-stadium.detail.glb.
 *
 * Model frame turned to BEARING 357.4 (the stadium's long axis, from the
 * principal axis of OSM's outline and opening): +y along the long axis
 * (north), +x across it (east), z up, metres. Origin = area centroid of the
 * outline way/538300255. y = 0 is the street round the stadium (8.1 m
 * above the lidar box's lowest cell, a ramp pit at the south-west corner).
 *
 * The form: a rounded-rectangle bowl, wider at the south end, whose roof
 * rises gently from a rolled silver eave to the opening, ribbed radially in
 * grey panels with a wide band of translucent blue-grey glass, barred
 * radially, round the opening. The facade is the
 * "pixel" cladding, mostly pale silver with sparse light grey tiles that thin
 * out toward the top, in an upper band whose
 * lower edge steps and sweeps up and down round the building: high over the
 * two great glazed corners of the south stand (dark teal glass walls with
 * pale mullions on tree-like columns, south-west and south-east), low along the east and west, with a
 * blue glass band under the eave on the north. Inside, the navy seats: the
 * huge single-tier south stand and two-tier stands on the other sides.
 * On the roof, the Skywalk climbs from the south terrace in two legs of a V to the arched
 * viewing platform at the south stand's inner edge, and on its crest the
 * golden cockerel stands on its ball. The pitch is the map's.
 *
 * Evidence
 * - OSM way/538300255 (leisure=stadium, wikidata Q55074091) and
 *   relation/7708006 (building=stadium, outer way/538300255, inner
 *   way/538304818: the roof opening, x -40..41, y -54..62 in this frame).
 * - Environment Agency LIDAR Composite DSM/DTM 1 m, Open Government Licence
 *   v3.0 (the stadium opened in 2019 and shows complete). Above the street:
 *   pitch 1.3 m (the bowl is not sunk); the roof's outer edge 43.1 m, rising
 *   to 44.4 (60% in), 45.6 (40%), 46.4 (20%) and 48.5 m at the opening; the
 *   eave reaches 1–2 m past OSM's outline at the south end. A cluster of
 *   returns 3–8 m above the roof at x -10..+20, y -55..-68: the platform and
 *   the cockerel at the south stand's inner edge.
 * - Published (Wikipedia, "Tottenham Hotspur Stadium"): 62,850 seats; the
 *   17,500-seat single-tier south stand, the largest in the UK; opened April
 *   2019, Populous; the Dare Skywalk over the roof, 46.8 m up; the 4.7 m
 *   golden cockerel on the roof.
 * - Photos (Wikimedia Commons, all EVIDENCE):
 *   "London Tottenham Hotspur Stadium.jpg", Arne Müseler, CC BY-SA 3.0 de —
 *     aerial: the roof, its glass band and radial panels, the Skywalk, the
 *     glazed corner on tree columns, the pixel cladding and its sweeping
 *     lower edge, the rolled eave;
 *   "Spurs cockerel on the roof at Tottenham Hotspur Stadium 2020.jpg", Hzh,
 *     CC BY-SA 4.0 — the cockerel on its ball over the platform's arch;
 *   "Tottenham Hotspur Stadium - view from High Road - June 2019.jpg", Hzh,
 *     CC BY-SA 4.0 — the west side: the cladding's diagonal sweep, the glass;
 *   "Tottenham Hotspur Stadium June 2019, view from East.jpg", Hzh,
 *     CC BY-SA 4.0 — the east side: the stepped cladding band, the glass
 *     corner, the blue glass band under the eave on the north-east;
 *   "Tottenham Hotspur Stadium.jpg", Stadium spotter, CC BY-SA 4.0 — the
 *     north-west: cladding over the glazed tree-column atrium;
 *   "Tottenham Hotspur Stadium Dec 2022 - DxO.jpg", Acabashi, CC BY-SA 4.0 —
 *     distant profile from the west: the flat roof line and the eave;
 *   "Tottenham Hotspur Stadium South Stand.jpg", Bluejam, CC BY-SA 4.0 —
 *     inside: the single-tier south stand, the glass roof band, the
 *     cockerel at the top.
 *
 * Measured (lidar): every height and the roof's profile. From OSM: the
 * outline and the opening. Published: the facts above. Estimated: the
 * seating tiers' heights; the tile pattern (which tile is dark is drawn by
 * lot, not traced); the cockerel's pose and size (the bird drawn about 5.4 m tall on a
 * 2.3 m ball, a little over the published 4.7 m, so it reads), and the way it faces: east. The one photo here that shows it from a known
 * side, Bluejam's "South Stand" (taken from inside the bowl looking south),
 * shows it in profile with its head to the left, i.e. east; Hzh's close-up
 * has its head to the left too but its camera side is unknown. The lead's
 * note that it faces west is not borne out by these, so east is kept.
 * Elevation 0: the pitch is 1.3 m above the street. But the map's terrain
 * (Mapterhorn, `terrain.ts grid`/`check`) and the lidar DTM show the bowl's
 * interior 3-5 m below the street round it (a construction-era or
 * interpolated hole the finished pitch, 9.4 m in the DSM, does not have).
 * `terrain.ts check` passes, but the map puts y = 0 at that low point, so
 * the facade's lowest ~5 m sinks below the drawn street. Kept at 0 per the
 * rules (terrain wrong for the site); about +4.5 would set the base on the
 * street if the lead prefers.
 * Doubts: lidar flight year not stated; the pixel pattern and the facade's
 * seating tiers of the low model are simplified.
 *
 * Changed in the low model when the detail was made (both approved):
 * 1. The cladding's edges. They ran in steps, alike on both sides, and the
 *    south glass stood upright. Now `clLow` and `clHigh` are smooth sloping
 *    lines, with a table each for east and west: the lower edge falls from
 *    38 m over the south front to the ground at y -25, arches to 19.5 m at
 *    y 17-22, comes down again and arches over the north corners; the glass
 *    wedge under the eave is deepest at y 0 on the west (25.5 m) and at y 36
 *    on the east (28.5 m). Measured on both sides apart: the east from
 *    Müseler's aerial with a fitted camera (about 15 px rms), the west from
 *    Acabashi's "overall view"; they agree on the lower edge. The east wedge
 *    is in "view from East" and in the aerial; it is no mirror of the west
 *    one. The south glass leans out toward the eave ("Stadium.jpg" 2024,
 *    "view from East"); outline and eave are unchanged. There are
 *    three tree columns (two in the aerial, the west one in "overall view"
 *    and "Stadium.jpg") in place of ten small ones.
 * 2. The Skywalk: two legs in a V, feet at (-14, -114) and (20, -112) on the
 *    south terrace, from the aerial; "overall view" shows the east foot at
 *    the same place. Platform and cockerel stand where they stood.
 *
 * The detail model
 * - More photos (Wikimedia Commons, all EVIDENCE), beside those above:
 *   "Tottenham Hotspur Stadium overall view.jpg", Acabashi, CC BY-SA 4.0;
 *   "South stand of Tottenham Hotspur Stadium, December 2020.jpg", Hzh, CC
 *   BY-SA 4.0, and "View of North Stand in Tottenham Hotspur Stadium.jpg",
 *   Daniel, CC BY 2.0 (November 2019): tiers, stairs, vomitories, screens,
 *   struts and lamps, back walls; "Tottenham v Vitesse (51656945679).jpg",
 *   Daniel, CC BY 2.0 (2021); Bryn Holmes's three on Geograph (2023), CC
 *   BY-SA 2.0: plain seats; "East side ... with cockerel emblem.png",
 *   Jonathan Deamer, CC BY 4.0: the emblem's outline, traced; "northwest
 *   corner February 2019", Hzh, CC BY-SA 4.0: the north arch.
 * - Measured: the glazed roof ring (an ellipse 56 x 78 m), its 48 ribs, the
 *   terrace and where the rolled eave begins, the walkways, the edges above,
 *   the gap between the two bands of the west sweep (y -113 to -58), the
 *   dark screens in both sides (y -53 to -25). Read off photos: rows of
 *   doors, storeys of the glass, tiers, boards, vomitories, the inner
 *   screens. Rows of seats are drawn about three to one.
 * - Lettering on the outside: "THE GAME IS ABOUT GLORY" (east) and
 *   "ESTABLISHED 1882" (west) where the photos show them; "LONDON N17" is on
 *   the east side's north half, its exact place inferred. The cockerel is on
 *   the cladding over the north-west entrance and, as in the photos, on the
 *   four screens inside.
 * - No lettering and no pattern in the seats: photos of 2019, 2020, 2021 and
 *   2023 show plain navy. "TO DARE IS TO DO" is held up on cards.
 * - Left out: texts on the ribbon boards (they change), the stone reliefs,
 *   dugouts, the Tottenham Experience and the shops on the High Road, the
 *   stairs up to the south podium. The front rows stand about 0.8 m high of
 *   the photos', clear of the ground the map draws over the pitch.
 */
import { writeFileSync } from 'node:fs'
import { Part, writeGlb, cross, sub, type V3, type MaterialSpec } from './mesh'
import { finish, PALETTE, FLOODLIGHT } from './palette'
import { Pen, strokes } from './lettering'

const ID = 'london-tottenham-hotspur-stadium'

const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const scl = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const nrm = (a: V3): V3 => scl(a, 1 / (Math.hypot(a[0], a[1], a[2]) || 1))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const rad = (d: number) => (d * Math.PI) / 180
const UP: V3 = [0, 0, 1]

/** A quad wound so its normal points along `hint`. */
function oq(p: Part, a: V3, b: V3, c: V3, d: V3, hint: V3) {
  const n = cross(sub(b, a), sub(c, a)), n2 = cross(sub(c, a), sub(d, a))
  const s = (n[0] + n2[0]) * hint[0] + (n[1] + n2[1]) * hint[1] + (n[2] + n2[2]) * hint[2]
  if (s >= 0) p.quad(a, b, c, d)
  else p.quad(a, d, c, b)
}
function ot(p: Part, a: V3, b: V3, c: V3, hint: V3) {
  const n = cross(sub(b, a), sub(c, a))
  if (n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] >= 0) p.tri(a, b, c)
  else p.tri(a, c, b)
}
/** A round tube along a path, smooth-shaded. */
function tube(p: Part, path: V3[], r: number, sides: number) {
  const n = path.length
  const T = path.map((_, i) => nrm(sub(path[Math.min(i + 1, n - 1)], path[Math.max(i - 1, 0)])))
  const rings = path.map((c, i) => {
    const t = T[i]
    const side = nrm(Math.abs(t[2]) > 0.9 ? cross(t, [1, 0, 0]) : cross(t, [0, 0, 1]))
    const up = cross(side, t)
    return Array.from({ length: sides }, (_, k) => {
      const a = (2 * Math.PI * k) / sides
      const d = add(scl(side, Math.cos(a)), scl(up, Math.sin(a)))
      return { p: add(c, scl(d, r)), n: d }
    })
  })
  for (let i = 0; i < n - 1; i++)
    for (let k = 0; k < sides; k++) {
      const j = (k + 1) % sides, a = rings[i], b = rings[i + 1]
      p.tri(a[k].p, b[k].p, b[j].p, undefined, undefined, undefined, [a[k].n, b[k].n, b[j].n])
      p.tri(a[k].p, b[j].p, a[j].p, undefined, undefined, undefined, [a[k].n, b[j].n, a[j].n])
    }
}
/** A smooth ellipsoid: centre, three semi-axes along the given unit axes. */
function ellipsoid(p: Part, c: V3, ax: [V3, V3, V3], r: [number, number, number], seg = 10, rings = 6) {
  const pt = (i: number, j: number) => {
    const th = (2 * Math.PI * i) / seg, ph = -Math.PI / 2 + (Math.PI * j) / rings
    const u = Math.cos(ph) * Math.cos(th), v = Math.cos(ph) * Math.sin(th), w = Math.sin(ph)
    const pos = add(c, add(add(scl(ax[0], u * r[0]), scl(ax[1], v * r[1])), scl(ax[2], w * r[2])))
    const n = nrm(add(add(scl(ax[0], u / r[0]), scl(ax[1], v / r[1])), scl(ax[2], w / r[2])))
    return { pos, n }
  }
  for (let i = 0; i < seg; i++)
    for (let j = 0; j < rings; j++) {
      const a = pt(i, j), b = pt(i + 1, j), cc = pt(i + 1, j + 1), d = pt(i, j + 1)
      if (j > 0) p.tri(a.pos, b.pos, cc.pos, undefined, undefined, undefined, [a.n, b.n, cc.n])
      if (j < rings - 1) p.tri(a.pos, cc.pos, d.pos, undefined, undefined, undefined, [a.n, cc.n, d.n])
    }
}
/** A flat polygon (convex or star-shaped about its first point) extruded by t along n. */
function slab(p: Part, poly: V3[], n: V3, t: number) {
  const f = poly.map((q) => add(q, scl(n, t / 2))), b = poly.map((q) => add(q, scl(n, -t / 2)))
  for (let i = 1; i < poly.length - 1; i++) {
    ot(p, f[0], f[i], f[i + 1], n)
    ot(p, b[0], b[i], b[i + 1], scl(n, -1))
  }
  const cx = poly.reduce((s, q) => add(s, q), [0, 0, 0] as V3)
  const cen = scl(cx, 1 / poly.length)
  for (let i = 0; i < poly.length; i++) {
    const j = (i + 1) % poly.length
    const out = sub(add(poly[i], poly[j]), scl(cen, 2))
    oq(p, f[i], f[j], b[j], b[i], out)
  }
}

/**
 * Smooth a part's shading where faces meet at less than `deg`, and drop
 * the (unused) UVs, so corners that coincide merge into one vertex: curved
 * walls and roofs shade softly and the file stays small. Creases sharper
 * than `deg` stay hard.
 */
function smooth(p: Part, deg = 32) {
  const cos = Math.cos((deg * Math.PI) / 180)
  const groups = new Map<string, number[]>()
  const n = p.pos.length / 3
  for (let i = 0; i < n; i++) {
    const k = `${Math.round(p.pos[3 * i] * 100)},${Math.round(p.pos[3 * i + 1] * 100)},${Math.round(p.pos[3 * i + 2] * 100)}`
    const g = groups.get(k)
    if (g) g.push(i)
    else groups.set(k, [i])
  }
  const out = p.nrm.slice()
  for (const g of groups.values()) {
    for (const i of g) {
      let x = 0, y = 0, z = 0
      for (const j of g) {
        const d = p.nrm[3 * i] * p.nrm[3 * j] + p.nrm[3 * i + 1] * p.nrm[3 * j + 1] + p.nrm[3 * i + 2] * p.nrm[3 * j + 2]
        if (d >= cos) { x += p.nrm[3 * j]; y += p.nrm[3 * j + 1]; z += p.nrm[3 * j + 2] }
      }
      const l = Math.hypot(x, y, z) || 1
      out[3 * i] = Math.round((x / l) * 1e4) / 1e4; out[3 * i + 1] = Math.round((y / l) * 1e4) / 1e4; out[3 * i + 2] = Math.round((z / l) * 1e4) / 1e4
    }
  }
  p.nrm = out
  p.uv = p.uv.map(() => 0)
}

// ------------------------------------------------------------ plan
/** OSM outline way/538300255 in this frame. */
const OUTLINE: [number, number][] = [[-78.1,85.6],[-67.8,95.9],[-60.9,101.1],[-49.2,107.9],[-36.5,112.8],[-25.2,115.4],[-17.3,116.4],[-14.0,116.7],[-5.4,117.0],[1.9,116.8],[9.8,116.5],[20.1,116.0],[33.1,114.2],[43.8,110.7],[54.8,106.2],[67.1,97.5],[77.6,87.1],[84.8,76.9],[88.6,69.9],[91.5,63.4],[94.1,57.0],[97.2,46.7],[100.1,34.0],[100.9,25.0],[101.2,18.8],[101.6,11.5],[101.6,4.5],[100.9,-13.7],[99.4,-24.4],[97.4,-35.9],[93.2,-50.0],[91.0,-55.9],[87.8,-63.5],[80.8,-75.2],[74.4,-84.5],[67.9,-92.5],[63.1,-96.8],[55.9,-103.3],[45.1,-111.1],[29.0,-118.7],[20.2,-121.5],[10.5,-123.4],[2.5,-123.8],[-5.5,-123.6],[-14.2,-122.6],[-23.0,-120.6],[-34.9,-115.9],[-44.6,-110.4],[-54.1,-103.2],[-63.5,-93.9],[-72.1,-84.1],[-77.1,-77.8],[-80.0,-74.1],[-83.2,-68.1],[-85.7,-63.2],[-87.7,-59.0],[-93.3,-44.3],[-96.0,-36.9],[-98.3,-36.9],[-100.6,-36.9],[-104.1,-4.7],[-104.5,-1.3],[-105.2,6.3],[-105.3,12.1],[-104.4,16.5],[-103.1,20.7],[-101.7,24.1],[-99.9,28.1],[-98.2,39.2],[-96.4,47.9],[-94.3,55.3],[-92.9,58.7],[-88.6,68.6],[-83.6,77.6]]
const C: [number, number] = [0.65, 4]
const dir = (b: number): [number, number] => [Math.sin(rad(b)), Math.cos(rad(b))]
function rOutline(b: number) {
  const [ux, uy] = dir(b)
  let best = 0
  for (let i = 0; i < OUTLINE.length; i++) {
    const [x0, y0] = OUTLINE[i], [x1, y1] = OUTLINE[(i + 1) % OUTLINE.length]
    const ex = x1 - x0, ey = y1 - y0, wx = x0 - C[0], wy = y0 - C[1]
    const den = ux * ey - uy * ex
    if (Math.abs(den) < 1e-9) continue
    const t = (wx * ey - wy * ex) / den, s = (wx * uy - wy * ux) / den
    if (t > 0 && s >= 0 && s <= 1) best = Math.max(best, t)
  }
  return best
}
const superR = (b: number, a: number, bb: number, n: number) => {
  const [ux, uy] = dir(b)
  return 1 / Math.pow(Math.pow(Math.abs(ux) / a, n) + Math.pow(Math.abs(uy) / bb, n), 1 / n)
}
// The outline has a notch on the west (a service bay at y -37); smooth it.
const rFacade = (b: number) => Math.max(rOutline(b), 0.5 * (rOutline(b - 6) + rOutline(b + 6)) - 1.5)
const rOpen = (b: number) => superR(b, 40.5, 57.7, 5)
const rPitch = (b: number) => superR(b, 38.5, 57.5, 6)
const at = (b: number, r: number, z: number): V3 => {
  const [ux, uy] = dir(b)
  return [C[0] + ux * r, C[1] + uy * r, z]
}
/** Bearings of the two tree columns behind the south glass (from aerial.jpg and over.jpg). */
const TREES = [170, 184, 198]
/** The Skywalk's two walkways, foot at the eave and head at the platform (aerial.jpg). */
const WALKS: [[number, number], [number, number]][] = [[[-14, -114], [-7, -62.5]], [[20, -112], [3, -62.5]]]
const Z = { pitch: 1.3, eave: 43.1, inner: 48.5, top: 40.8 }
/** Roof height at fraction f from the opening (0) to the eave (1). */
const roofZ = (f: number) => Z.eave + (Z.inner - Z.eave) * Math.pow(1 - f, 1.4)
const roofR = (b: number, f: number) => lerp(rOpen(b), rFacade(b) - 0.4, f)

/** A bearing-keyed piecewise-linear table (degrees, value). */
const pw = (pts: [number, number][]) => (b: number) => {
  const x = ((b % 360) + 360) % 360
  for (let i = 0; i < pts.length - 1; i++) if (x <= pts[i + 1][0]) return lerp(pts[i][1], pts[i + 1][1], (x - pts[i][0]) / (pts[i + 1][0] - pts[i][0]))
  return pts[pts.length - 1][1]
}
/** A bearing's value from two tables keyed by the facade's y (one for the east side, one for the west), averaged over 5 m so that the edges run in one smooth line. */
const byY = (east: [number, number][], west = east) => (b: number) => {
  const at1 = (t: [number, number][], y: number) => {
    if (y <= t[0][0]) return t[0][1]
    for (let i = 0; i < t.length - 1; i++) if (y <= t[i + 1][0]) return lerp(t[i][1], t[i + 1][1], (y - t[i][0]) / (t[i + 1][0] - t[i][0]))
    return t[t.length - 1][1]
  }
  const [ux, uy] = dir(b), y = C[1] + uy * rFacade(b), t = ux > 0 ? east : west
  return [-2.5, -1.25, 0, 1.25, 2.5].reduce((s, d) => s + at1(t, y + d) / 5, 0)
}
/** The cladding's lower edge: 38 m up over the glazed south front, down in one long sweep to a point near the ground on either side, up over the entrance arch, down again and over the arch at the north corner. */
const clLow = byY([[-120, 38.2], [-114, 37.8], [-103, 35.8], [-86, 31], [-66, 24], [-54, 17.5], [-40, 10.5], [-25, 4.2], [-20, 5.5], [-8, 11], [5, 16], [14, 18.8], [20, 19.5], [27, 18.5], [33, 14.5], [40, 8.5], [46, 4.6], [52, 8], [60, 14], [68, 17.5], [74, 19.3], [84, 19.3], [95, 17], [105, 11], [112, 6]])
/** Its upper edge: at the eave round the south; north of that it dips and leaves a wedge of glass under the eave, deepest at y 0 on the west and y 36 on the east. */
const clHigh = byY(
  [[-72, 43.4], [-62, 41.9], [-46, 39.8], [-22, 35.9], [0, 33], [15, 31], [36, 28.5], [44, 30], [52, 34.5], [58, 36.6]],
  [[-88, 43.4], [-40, 38], [-6, 27], [0, 25.5], [6, 26.8], [42, 36.6]],
)
/** The glass under the cladding leans outward: its foot's setback, 9 m on the south, 4.5 m at the ends of the glazed front, and its head's. */
const footIn = byY([[-120, 9], [-90, 7.5], [-60, 4.5], [-40, 3]])
const HEAD_IN = 3
/** The part of a wall panel (corners a, b at the foot, c, d at the head) between two sloping lines given at its left and right side. */
function clip(z0: number, z1: number, loA: number, loB: number, hiA: number, hiB: number): [number, number][] {
  let q: [number, number][] = [[0, z0], [1, z0], [1, z1], [0, z1]]
  for (const [a, b, s] of [[loA, loB, 1], [hiA, hiB, -1]]) {
    const f = (p: [number, number]) => s * (p[1] - lerp(a, b, p[0])), out: [number, number][] = []
    q.forEach((p, i) => {
      const r = q[(i + 1) % q.length], u = f(p), v = f(r)
      if (u >= 0) out.push(p)
      if ((u > 1e-6 && v < -1e-6) || (u < -1e-6 && v > 1e-6)) { const t = u / (u - v); out.push([lerp(p[0], r[0], t), lerp(p[1], r[1], t)]) }
    })
    q = out
  }
  return q.filter((p, i) => { const r = q[(i + 1) % q.length]; return Math.hypot((p[0] - r[0]) * 2, p[1] - r[1]) > 0.01 })
}

const M = {
  silver: { ...finish('pixel-silver', 0xd3d6d8, 0.55), floodlight: (q: V3) => (q[2] > 8 && q[2] < 42 ? 0.3 : 0) } as MaterialSpec,
  grey: finish('seats-navy', 0x58657b, 0.85),
  glass: { ...PALETTE.window, color: 0x5f8a8f } as MaterialSpec,
  /** The roof's panels, and the light grey pixel tiles on the facade. */
  roof: { ...finish('roof-panels', 0xaab1b7, 0.7), doubleSided: true, floodlight: (q: V3, n: V3) => (Math.abs(n[2]) < 0.5 && q[2] > 8 && q[2] < 42 ? 0.3 : 0) } as MaterialSpec,
  band: { ...PALETTE.glass, color: 0x8fa6b8, opacity: 0.5, doubleSided: true } as MaterialSpec,
  gold: { ...finish('cockerel-gold', 0xd6b45c, 0.45), floodlight: () => 0.9 } as MaterialSpec,
}

function hash(i: number, j: number) {
  const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453
  return s - Math.floor(s)
}

/** The golden cockerel on its ball, on a short post from `crest`; `k` makes its curves finer. */
function cockerel(p: Part, crest: V3, k = 1) {
  const n = (x: number) => Math.round(x * k)
  tube(p, [add(crest, [0, 0, -1.6]), crest], 0.25, 6)
  const ball = add(crest, [0, 0, 0.6]) // seated in the platform arch, as in the photo
  const X: V3 = [1, 0, 0], Y: V3 = [0, 1, 0], Zv: V3 = [0, 0, 1]
  ellipsoid(p, ball, [X, Y, Zv], [1.15, 1.15, 1.15], n(12), n(7))
  // The bird faces +x (east). Body tilted breast-up.
  const tilt = (a: number): [V3, V3, V3] => {
    const c = Math.cos(rad(a)), s = Math.sin(rad(a))
    return [[c, 0, s], Y, [-s, 0, c]]
  }
  const o = add(ball, [0, 0, 0.75])
  const P = (x: number, y: number, z: number): V3 => add(o, [x, y, z])
  // legs
  for (const y of [-0.3, 0.3]) tube(p, [P(0.05, y, -0.1), P(0.25, y, 0.9), P(0.05, y * 1.1, 1.75)], 0.16, 5)
  ellipsoid(p, P(-0.1, 0, 2.35), tilt(28), [1.35, 0.72, 0.78], n(12), n(7)) // body
  ellipsoid(p, P(0.8, 0, 3.35), tilt(72), [0.95, 0.42, 0.4], n(10), n(6)) // breast and neck
  ellipsoid(p, P(1.12, 0, 4.25), [X, Y, Zv], [0.48, 0.36, 0.4], n(10), n(6)) // head
  // beak
  tube(p, [P(1.52, 0, 4.2), P(2.0, 0, 4.04)], 0.14, 4)
  // wings: sleek feathered slabs along the body's sides
  for (const sy of [-1, 1]) {
    const y = 0.66 * sy
    slab(p, [P(0.65, y, 2.85), P(-0.3, y, 2.95), P(-1.35, y, 2.35), P(-1.45, y, 1.95), P(-0.6, y, 1.85), P(0.35, y, 2.2)], [0, sy, 0], 0.2)
  }
  // the tail: an upright fan of five feathers, back and up
  const base = P(-1.1, 0, 2.35)
  const fan: V3[] = [base]
  for (let k = 0; k <= 10; k++) {
    const a = rad(lerp(32, 88, k / 10)), r = k % 2 === 0 ? 2.35 : 1.95
    fan.push(add(base, [-Math.cos(a) * r, 0, Math.sin(a) * r]))
  }
  if (k > 1) plate(p, fan.map((q): [number, number] => [q[0] - base[0], q[2] - base[2]]), -0.19, 0.19, (u, v, w) => add(base, [u, w, v]))
  else slab(p, fan, Y, 0.38)
}

function build() {
  const silver = new Part(), grey = new Part(), glass = new Part(), roof = new Part(), band = new Part(), gold = new Part()
  const N = 72
  const B = (i: number) => (360 * i) / N

  // --- Facade: leaning glass below the cladding, the cladding in two-tone
  // pixel tiles between its two sweeping edges, glass above it on the north.
  for (let i = 0; i < N; i++) {
    const b0 = B(i), b1 = B(i + 1), bm = (b0 + b1) / 2
    const r0 = rFacade(b0), r1 = rFacade(b1)
    const out: V3 = [...dir(bm), 0] as V3
    const n0: V3 = [...dir(b0), 0] as V3, n1: V3 = [...dir(b1), 0] as V3
    const l0 = clLow(b0), l1 = clLow(b1), hi0 = Math.min(Z.top, clHigh(b0)), hi1 = Math.min(Z.top, clHigh(b1))
    // smooth (radial) normals, so the round wall shades softly and its vertices merge
    const poly = (part: Part, ba: number, bb: number, q: [number, number][]) => {
      const A = at(ba, rFacade(ba), 0), D = at(bb, rFacade(bb), 0), na: V3 = [...dir(ba), 0] as V3, nb: V3 = [...dir(bb), 0] as V3
      const P = q.map(([t, z]): V3 => [lerp(A[0], D[0], t), lerp(A[1], D[1], t), z]), n = q.map(([t]) => (t < 0.5 ? na : nb))
      for (let k = 1; k < P.length - 1; k++) part.tri(P[0], P[k], P[k + 1], undefined, undefined, undefined, [n[0], n[k], n[k + 1]])
    }
    {
      const g0 = at(b0, r0 - footIn(b0), 0), g1 = at(b1, r1 - footIn(b1), 0)
      const h0 = at(b0, r0 - HEAD_IN, l0), h1 = at(b1, r1 - HEAD_IN, l1)
      glass.tri(g0, g1, h1, undefined, undefined, undefined, [n0, n1, n1])
      glass.tri(g0, h1, h0, undefined, undefined, undefined, [n0, n1, n0])
      oq(silver, h0, h1, at(b1, r1, l1), at(b0, r0, l0), [0, 0, -1])
      // a pale mullion line at every bay on the glass
      const t: V3 = [...dir(b0 + 90), 0] as V3
      const m0 = add(at(b0, r0 - footIn(b0) + 0.12, 0), scl(t, 0.3)), m1 = add(at(b0, r0 - HEAD_IN + 0.12, l0), scl(t, 0.3))
      oq(silver, add(m0, scl(t, -0.6)), m0, m1, add(m1, scl(t, -0.6)), n0)
    }
    // pixel tiles: mostly pale silver, with sparse light grey tiles (two per
    // bay, courses 6.5 m) thinning out toward the top
    for (let h = 0; h < 2; h++) {
      const ba = lerp(b0, b1, h / 2), bb = lerp(b0, b1, (h + 1) / 2)
      for (let k = 0; k < 7; k++) {
        const z0 = Z.top - 6.5 * (k + 1), z1 = Z.top - 6.5 * k
        const q = clip(z0, z1, lerp(l0, l1, h / 2), lerp(l0, l1, (h + 1) / 2), lerp(hi0, hi1, h / 2), lerp(hi0, hi1, (h + 1) / 2))
        if (q.length < 3) continue
        const dark = hash(2 * i + h, k) < 0.12 + 0.05 * k
        const A = at(b0, r0, 0), D = at(b1, r1, 0), p = (t: number, z: number): V3 => [lerp(A[0], D[0], (h + t) / 2), lerp(A[1], D[1], (h + t) / 2), z]
        const nh = [n0, nrm(add(n0, n1)), n1]
        const P = q.map(([t, z]) => p(t, z)), nn = q.map(([t]) => nh[h + (t < 0.5 ? 0 : 1)])
        for (let m = 1; m < P.length - 1; m++) (dark ? roof : silver).tri(P[0], P[m], P[m + 1], undefined, undefined, undefined, [nn[0], nn[m], nn[m + 1]])
      }
    }
    if (hi0 < Z.top - 0.05 || hi1 < Z.top - 0.05) poly(glass, b0, b1, clip(0, Z.top, hi0, hi1, Z.top, Z.top))
    // the rolled eave: a bold silver roll from the band's top, out and over
    // to the roof's edge
    const e0 = at(b0, r0 + 1.4, Z.top + 0.9), e1 = at(b1, r1 + 1.4, Z.top + 0.9)
    oq(silver, at(b0, r0, Z.top - 0.6), at(b1, r1, Z.top - 0.6), e1, e0, [out[0], out[1], -0.6])
    const c0 = at(b0, r0 + 1.3, Z.eave + 0.6), c1 = at(b1, r1 + 1.3, Z.eave + 0.6)
    oq(silver, e0, e1, c1, c0, [out[0], out[1], 0.2])
    const f0 = at(b0, roofR(b0, 1), roofZ(1) + 0.5), f1 = at(b1, roofR(b1, 1), roofZ(1) + 0.5)
    oq(silver, c0, c1, f1, f0, [out[0] * 0.3, out[1] * 0.3, 1])
  }
  // The three tree columns behind the south glass, drawn just proud of it: a
  // trunk and a fan of branches up to the cladding.
  for (const b of TREES) {
    const on = (db: number, z: number) => { const r = rFacade(b + db), l = clLow(b + db); return at(b + db, r - lerp(footIn(b + db), HEAD_IN, z / l) + 0.2, z) }
    const o: V3 = [...dir(b), 0] as V3
    const strut = (p: V3, q: V3, w: number) => {
      const d = nrm(sub(q, p)), s: V3 = nrm(cross(d, o))
      oq(silver, add(p, scl(s, -w)), add(p, scl(s, w)), add(q, scl(s, w)), add(q, scl(s, -w)), o)
    }
    strut(on(0, 0), on(0, 17), 0.9)
    for (const db of [-6.5, -2.4, 2.4, 6.5]) strut(on(0, 14 + Math.abs(db) / 3), on(db, clLow(b + db) - 1.5), 0.55)
  }

  // --- Roof: radial grey panels ridged at every other column, the glass
  // band round the opening.
  const RF = [0, 0.26, 0.37, 0.58, 0.79, 1]
  const rp = (i: number, k: number): V3 => {
    const b = B(i), f = RF[k], ridge = i % 2 === 0 && k > 1 && k < RF.length - 1 ? 0.45 : 0
    return at(b, roofR(b, f), roofZ(f) + ridge)
  }
  for (let i = 0; i < N; i++)
    for (let k = 0; k < RF.length - 1; k++) oq(k < 1 ? band : roof, rp(i, k), rp(i + 1, k), rp(i + 1, k + 1), rp(i, k + 1), UP)
  // glass band's outer frame and the opening's lip
  for (let i = 0; i < N; i++) {
    const b0 = B(i), b1 = B(i + 1), o: V3 = [...dir((b0 + b1) / 2), 0] as V3
    const a0 = rp(i, 0), a1 = rp(i + 1, 0)
    oq(roof, a0, a1, add(a1, [0, 0, -2.5]), add(a0, [0, 0, -2.5]), [-o[0], -o[1], 0])
    const s0 = rp(i, 1), s1 = rp(i + 1, 1)
    oq(silver, add(s0, [0, 0, 0.6]), add(s1, [0, 0, 0.6]), add(s1, [0, 0, -0.2]), add(s0, [0, 0, -0.2]), [-o[0], -o[1], 0.3])
    oq(silver, add(s0, [0, 0, 0.6]), add(s1, [0, 0, 0.6]), add(rp(i + 1, 2), [0, 0, 0.15]), add(rp(i, 2), [0, 0, 0.15]), UP)
  }

  // Radial glazing bars across the glass band.
  for (let i = 0; i < N; i += 3) tube(silver, [add(rp(i, 0), [0, 0, 0.25]), add(rp(i, 1), [0, 0, 0.25])], 0.28, 3)

  // Radial ribs over the roof panels, from the glass band's frame to the eave.
  for (let i = 0; i < N; i += 2) {
    const b = B(i)
    tube(silver, [0.34, 0.6, 0.82, 1].map((f) => at(b, roofR(b, f) + (f === 1 ? 0.6 : 0), roofZ(f) + 0.3 + (f === 1 ? 0.4 : 0))), 0.32, 3)
  }

  // --- Seats: navy (drawn in the mid grey of the cladding, which is close).
  for (let i = 0; i < N; i++) {
    const b0 = B(i), b1 = B(i + 1), bm = (b0 + b1) / 2
    const [ux, uy] = dir(bm)
    const south = Math.cos(rad(bm)) < -0.62
    const tiers: [number, number, 'seat' | 'face'][] = south
      ? [[0, Z.pitch, 'face'], [0, Z.pitch + 1.8, 'seat'], [0.96, 0, 'face']]
      : [[0, Z.pitch, 'face'], [0, Z.pitch + 1.8, 'seat'], [0.42, 15, 'face'], [0.44, 21, 'seat'], [0.96, 0, 'face']]
    const pt = (b: number, f: number, z: number) => {
      const r = lerp(rPitch(b), rFacade(b) - 2, f)
      return at(b, r, z === 0 ? roofZ(Math.min(1, Math.max(0, (r - rOpen(b)) / (rFacade(b) - 0.4 - rOpen(b))))) - 2.2 : z)
    }
    for (let k = 0; k < tiers.length - 1; k++) {
      const [f0, z0, kind] = tiers[k], [f1, z1] = tiers[k + 1]
      oq(kind === 'seat' ? grey : roof, pt(b1, f0, z0), pt(b0, f0, z0), pt(b0, f1, z1), pt(b1, f1, z1), kind === 'seat' ? [-ux, -uy, 2] : [-ux, -uy, 0.3])
    }
    // back wall up to the roof's underside
    const t0 = pt(b0, 0.96, 0), t1 = pt(b1, 0.96, 0)
    oq(roof, t1, t0, add(t0, [0, 0, 2.6]), add(t1, [0, 0, 2.6]), [-ux, -uy, 0])
  }

  // --- The Skywalk: two raised walkways and the platform's arch along the
  // south stand's inner edge.
  const roofPt = (x: number, y: number): V3 => {
    const b = (Math.atan2(x - C[0], y - C[1]) * 180) / Math.PI, r = Math.hypot(x - C[0], y - C[1])
    const f = Math.min(1, Math.max(0, (r - rOpen(b)) / (rFacade(b) - 0.4 - rOpen(b))))
    return [x, y, roofZ(f)]
  }
  const walkway = (pts: [number, number][], lift: (t: number) => number, w: number, h: number) => {
    const P = pts.map(([x, y], i) => add(roofPt(x, y), [0, 0, lift(i / (pts.length - 1))]))
    for (let i = 0; i < P.length - 1; i++) {
      const d = nrm(sub(P[i + 1], P[i])), s: V3 = nrm([d[1], -d[0], 0])
      const q = (p: V3, sd: number, up: number) => add(add(p, scl(s, sd * w)), [0, 0, up])
      oq(silver, q(P[i], -1, h), q(P[i], 1, h), q(P[i + 1], 1, h), q(P[i + 1], -1, h), UP)
      oq(silver, q(P[i], 1, -0.6), q(P[i + 1], 1, -0.6), q(P[i + 1], 1, h), q(P[i], 1, h), s)
      oq(silver, q(P[i], -1, -0.6), q(P[i + 1], -1, -0.6), q(P[i + 1], -1, h), q(P[i], -1, h), scl(s, -1))
    }
  }
  // two walkways from the south eave, closing in a V on the platform
  for (const [foot, head] of WALKS) walkway(Array.from({ length: 7 }, (_, i) => [lerp(foot[0], head[0], i / 6), lerp(foot[1], head[1], i / 6)] as [number, number]), (t) => 0.8 + 1.1 * t ** 4, 1.1, 1.6)
  // the platform: an arch along the inner edge, crest 3.4 m above the roof
  const arch: [number, number][] = []
  for (let i = 0; i <= 8; i++) arch.push([lerp(-11, 7, i / 8), -60.5])
  walkway(arch, (t) => 0.8 + 2.6 * Math.sin(Math.PI * t), 2.2, 2.4)

  cockerel(gold, add(roofPt(-2, -60.5), [0, 0, 0.8 + 2.6 + 2.4]))

  for (const q of [silver, grey, glass, roof, band, gold]) smooth(q)
  return [
    { part: silver, material: M.silver },
    { part: grey, material: M.grey },
    { part: glass, material: M.glass },
    { part: roof, material: M.roof },
    { part: band, material: M.band },
    { part: gold, material: M.gold },
  ]
}

// ------------------------------------------------------------ the detail model
// Stations every 2.5 degrees round C; anything between two stations lies on
// the chord, so finer panels share their edges exactly with coarser ones.
const NS = 144
type Rad = (b: number) => number
/** The point at station i (fractions lie on the chord), `off` metres outside the ring `r`, at height z. */
function st(r: Rad, i: number, off: number, z: number): V3 {
  const k = Math.floor(i + 1e-9), t = i - k
  const p = (j: number) => { const b = (((j % NS) + NS) % NS) * 2.5; return at(b, r(b) + off, z) }
  if (t < 1e-6) return p(k)
  const a = p(k), b = p(k + 1)
  return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), z]
}
/** A bearing function read at stations and interpolated between them. */
const stat = (f: Rad) => {
  const v = Array.from({ length: NS }, (_, i) => f(i * 2.5))
  return (i: number) => { const k = Math.floor(i + 1e-9), t = i - k; return lerp(v[((k % NS) + NS) % NS], v[(((k + 1) % NS) + NS) % NS], t < 1e-6 ? 0 : t) }
}
const outAt = (i: number): V3 => [...dir(i * 2.5), 0] as V3
const inAt = (i: number): V3 => scl(outAt(i), -1)
const tanAt = (i: number): V3 => [...dir(i * 2.5 + 90), 0] as V3
/** The outer edge of the glazed roof ring: an ellipse (aerial.jpg, unprojected). */
const rRing: Rad = (b) => { const [ux, uy] = dir(b); return 1 / Math.hypot(ux / 56, uy / 78) }
/** The roof's own height at radius r, bearing b. */
const zRoof = (b: number, r: number) => roofZ(Math.min(1, Math.max(0, (r - rOpen(b)) / (rFacade(b) - 0.4 - rOpen(b)))))

/** Ear clipping for a small outline without holes. */
function ears(q: [number, number][]): [number, number, number][] {
  const area = q.reduce((s, p, i) => { const r = q[(i + 1) % q.length]; return s + p[0] * r[1] - r[0] * p[1] }, 0)
  const ix = q.map((_, i) => i), out: [number, number, number][] = []
  if (area < 0) ix.reverse()
  const c3 = (a: number, b: number, c: number) => (q[b][0] - q[a][0]) * (q[c][1] - q[a][1]) - (q[b][1] - q[a][1]) * (q[c][0] - q[a][0])
  for (let guard = 0; ix.length > 3 && guard < 500; guard++)
    for (let k = 0; k < ix.length; k++) {
      const a = ix[(k + ix.length - 1) % ix.length], b = ix[k], c = ix[(k + 1) % ix.length]
      if (c3(a, b, c) <= 1e-9 || ix.some((p) => p !== a && p !== b && p !== c && c3(a, b, p) >= 0 && c3(b, c, p) >= 0 && c3(c, a, p) >= 0)) continue
      out.push([a, b, c]); ix.splice(k, 1)
      break
    }
  out.push([ix[0], ix[1], ix[2]])
  return out
}
/** A solid plate: outline (u right, v up) from depth w0 to w1. */
function plate(p: Part, q: [number, number][], w0: number, w1: number, place: (u: number, v: number, w: number) => V3) {
  const n = sub(place(0, 0, 1), place(0, 0, 0)), cen = q.reduce((s, r) => s + r[0] * 0 + 1, 0)
  if (!cen) return
  for (const [a, b, c] of ears(q)) {
    ot(p, place(...q[a], w1), place(...q[b], w1), place(...q[c], w1), n)
    ot(p, place(...q[a], w0), place(...q[b], w0), place(...q[c], w0), scl(n, -1))
  }
  const area = q.reduce((s, r, i) => { const t = q[(i + 1) % q.length]; return s + r[0] * t[1] - t[0] * r[1] }, 0)
  q.forEach((a, i) => {
    const b = q[(i + 1) % q.length], e = [b[1] - a[1], a[0] - b[0]].map((v) => v * Math.sign(area)), o = place(0, 0, 0)
    oq(p, place(...a, w0), place(...b, w0), place(...b, w1), place(...a, w1), sub(place(e[0], e[1], 0), o))
  })
}
/** A closed box from eight corners: foot ring a, head ring b (each in order round). */
function hexa(p: Part, a: V3[], b: V3[]) {
  const mid8 = scl([...a, ...b].reduce((s, q) => add(s, q), [0, 0, 0] as V3), 1 / 8)
  const f = (q: V3[]) => oq(p, q[0], q[1], q[2], q[3], sub(scl(q.reduce((s, r) => add(s, r), [0, 0, 0] as V3), 1 / 4), mid8))
  f(a); f(b)
  for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; f([a[i], a[j], b[j], b[i]]) }
}
/** A square bar from a to b, w across and h deep, closed. */
function bar(p: Part, a: V3, b: V3, w: number, h: number, up: V3 = UP) {
  const t = nrm(sub(b, a)), s = nrm(cross(t, up)), u = cross(s, t)
  const c = (o: V3) => [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([x, y]) => add(o, add(scl(s, (x * w) / 2), scl(u, (y * h) / 2))))
  hexa(p, c(a), c(b))
}
/** The club's cockerel on its ball, facing left, traced from the relief on the east side (emblem.jpg): unit height, u centred on the ball. */
const COCK: [number, number][] = [[-0.115, 0.985], [-0.06, 1], [-0.018, 0.993], [0.008, 0.965], [0.012, 0.9], [0.01, 0.82], [0.035, 0.72], [0.088, 0.68], [0.125, 0.752], [0.208, 0.81], [0.238, 0.752], [0.238, 0.67], [0.17, 0.652], [0.115, 0.608], [0.08, 0.54], [0.072, 0.465], [0.06, 0.42], [0.12, 0.425], [0.053, 0.385], [0.045, 0.33], [-0.02, 0.33], [0.02, 0.4], [0.034, 0.46], [0.027, 0.526], [-0.018, 0.572], [-0.093, 0.64], [-0.13, 0.714], [-0.133, 0.775], [-0.108, 0.835], [-0.063, 0.88], [-0.045, 0.925], [-0.06, 0.962]]
const BALL: [number, number][] = Array.from({ length: 14 }, (_, k): [number, number] => [0.155 * Math.cos((k * Math.PI) / 7), 0.16 + 0.16 * Math.sin((k * Math.PI) / 7)])

/** Seating profiles: metres out from the pitch ring, height. */
const S0 = 55, S1 = 89 // the south stand's stations
const BOARD = 21.6
const FZ = 3.4 // the front row's floor: clear of the ground the map draws over the pitch

/** The bowl's stations: every 5 degrees along the straight sides and ends, 2.5 round the corners. */
const STN: number[] = []
for (let i = -16; i <= NS + S0 + 8; i++) { const k = (i + NS) % NS; if (k % 2 === (k > S0 && k < S1 ? 1 : 0) || (k > 14 && k < 23) || (k > 49 && k <= S0) || (k >= S1 && k < 95) || (k > 121 && k < 130)) STN.push(i) }

function buildDetail() {
  const silver = new Part(), navy = new Part(), glass = new Part(), roof = new Part(), band = new Part(), gold = new Part(), lamp = new Part()
  const PLANE = 1.5 // the wall behind the cladding outside the south front
  const P0 = (b: number) => at(b, rFacade(b), 0)
  const ramp = (x: number, a: number, b: number) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t) }
  const lo = stat(clLow), hi = stat(clHigh)
  // where the leaning front stands up into the upright wall beside it
  const joint = stat((b) => { const y = P0(b)[1]; return b < 180 ? ramp(y, -113, -80) : ramp(y, -90, -60) })
  const foot = stat((b) => lerp(footIn(b), PLANE, joint(b / 2.5))), head = stat((b) => lerp(HEAD_IN, PLANE, joint(b / 2.5)))
  const yAt = (i: number) => st(rFacade, i, 0, 0)[1], east = (i: number) => ((i % NS) + NS) % NS < 72
  /** A strip round the stand or roof between two edges; one quad per step of stations. */
  const ringStrip = (p: Part, i0: number, i1: number, A: (i: number) => V3, B: (i: number) => V3, hint: (i: number) => V3, step = 1) => {
    for (let i = i0; i < i1 - 1e-6; i += step) oq(p, A(i), A(i + step), B(i + step), B(i), hint(i + step / 2))
  }
  const tone = (i: number, k: number): Part => { const h = hash(Math.round(i * 2), k + 31); return h < 0.62 ? silver : roof }

  // ------------------------------------------------------------- the facade
  const SOUTH = (i: number) => yAt(i) < (east(i) ? -77 : -57) // the leaning glass front
  /** Depth of the tiled ribbon that turns under the cladding's lower edge, and how far it turns in. */
  const ribH = stat((b) => { const y = yAt(b / 2.5); return lerp(3.2, 1.3, ramp(y, -50, -22)) })
  const ribIn = stat((b) => { const y = yAt(b / 2.5); return Math.min(lerp(2.4, 1.1, ramp(y, -66, -50)), lerp(HEAD_IN, PLANE, joint(b / 2.5)) - 0.4) })
  /** The dark gap between the two bands of the west sweep. */
  const gap = stat((b) => { const i = b / 2.5, y = yAt(i); return east(i) || y < -113 || y > -58 ? 0 : 2.6 * Math.max(0, Math.sin((Math.PI * (y + 113)) / 55)) ** 0.7 })
  const crease = (i: number) => lo(i) + ribH(i)
  const F = (i: number, off: number, z: number) => st(rFacade, i, off, z)
  /** A polygon of the wall between stations i and i + w, given in (0-1, z), at one offset. */
  const wall = (p: Part, i: number, w: number, off: number, q: [number, number][]) => {
    if (q.length < 3) return
    const P = q.map(([t, z]) => F(i + t * w, off, z)), n = q.map(([t]) => outAt(i + t * w))
    for (let m = 1; m < P.length - 1; m++) p.tri(P[0], P[m], P[m + 1], undefined, undefined, undefined, [n[0], n[m], n[m + 1]])
  }
  const TOP = 43.4, CO = 3.9
  const SCREEN: [number, number] = [TOP - 7 * CO, TOP - 5 * CO] // the outside screens fill two courses
  for (let i = 0; i < NS; i += 0.5) {
    const j = i + 0.5, o = outAt(i + 0.25), T = tanAt(i + 0.25)
    const a0 = crease(i) + gap(i), a1 = crease(j) + gap(j), h0 = hi(i), h1 = hi(j), y = yAt(i + 0.25)
    const scr = y > -53.5 && y < -24.5
    // tiles in 3.9 m courses; equal neighbours up the wall share one panel
    for (let k = 0, run = 0; k < 11; k = run) {
      run = k + 1
      const t = tone(i, k)
      while (run < 11 && tone(i, run) === t) run++
      wall(t, i, 0.5, 0, clip(TOP - CO * run, TOP - CO * k, a0, a1, h0, h1))
    }
    // the ribbon: tiles raking in under the edge, then the soffit to the wall
    {
      const p = (Math.round(i * 2) % 2 === 0) !== (hash(Math.round(i * 2), 5) < 0.22) ? silver : roof
      const A = F(i, 0, crease(i)), B = F(j, 0, crease(j)), Q0 = F(i, -ribIn(i), lo(i)), Q1 = F(j, -ribIn(j), lo(j))
      oq(p, Q0, Q1, B, A, [o[0], o[1], -0.4])
    }
    // the gap between the bands
    if (gap(i) > 0.05 || gap(j) > 0.05) {
      const D = 1.7, c0 = crease(i), c1 = crease(j)
      oq(navy, F(i, -D, c0), F(j, -D, c1), F(j, -D, a1), F(i, -D, a0), o)
      oq(roof, F(i, -D, c0), F(j, -D, c1), F(j, 0, c1), F(i, 0, c0), UP)
      oq(navy, F(i, -D, a0), F(j, -D, a1), F(j, 0, a1), F(i, 0, a0), [0, 0, -1])
    }
    // the dark screen beside each sweep, a solid sheet on the tiles
    if (scr) {
      const e0 = Math.max(SCREEN[0], crease(i) + 0.5), e1 = Math.max(SCREEN[0], crease(j) + 0.5), t = SCREEN[1]
      if (e0 < t - 0.2 && e1 < t - 0.2) {
        oq(navy, F(i, 0.25, e0), F(j, 0.25, e1), F(j, 0.25, t), F(i, 0.25, t), o)
        oq(navy, F(i, 0, t), F(j, 0, t), F(j, 0.25, t), F(i, 0.25, t), UP)
        oq(navy, F(i, 0, e0), F(j, 0, e1), F(j, 0.25, e1), F(i, 0.25, e0), [0, 0, -1])
        for (const [k, s] of [[i, -1], [j, 1]]) {
          const yk = yAt(k + 0.25 * s), z = k === i ? e0 : e1
          if (yk < -53.5 || yk > -24.5) oq(navy, F(k, 0, z), F(k, 0.25, z), F(k, 0.25, t), F(k, 0, t), scl(T, s))
        }
      }
    }
    // folded-out panels: a tile swung open on one upright edge, its open side dark
    for (let k = 1; k < 9; k++) {
      const z0 = TOP - CO * (k + 1) + 0.1, z1 = TOP - CO * k - 0.1
      if (z1 > Math.min(h0, h1) - 0.2 || z0 < Math.max(a0, a1) + 0.3 || y < -92 || (scr && z0 < SCREEN[1] && z1 > SCREEN[0])) continue
      if (hash(Math.round(i * 2) + 7, k * 3 + 1) > (k < 5 ? 0.16 : 0.09)) continue
      if (!east(i) && y > 38 && y < 54 && z0 < 26) continue // clear of the emblem
      const [hinge, open] = east(i) ? [j, i] : [i, j]
      const H0 = F(hinge, 0, z0), H1 = F(hinge, 0, z1), O0 = F(open, 1.05, z0), O1 = F(open, 1.05, z1), W0 = F(open, 0, z0), W1 = F(open, 0, z1)
      oq(k % 2 ? silver : roof, H0, O0, O1, H1, o)
      oq(navy, W0, O0, O1, W1, scl(T, open === i ? -1 : 1))
      ot(silver, H1, O1, W1, UP)
      ot(silver, H0, O0, W0, [0, 0, -1])
    }
  }
  // Behind the cladding: the leaning glass front on the south; elsewhere one
  // wall, glass in the entrance arches and pale stone with a dark band over it
  // beside them.
  const PLINTH = 5.6, DOOR = 8.6
  const gOff = (i: number, z: number) => -lerp(foot(i), head(i), Math.min(1, Math.max(0, (z - DOOR) / (lo(i) - DOOR))))
  const isS = Array.from({ length: NS }, (_, i) => SOUTH(i + 0.5))
  const ridge = (p: Part, a: V3, b: V3, n: V3, w: number, h: number) => {
    const s = scl(nrm(cross(nrm(sub(b, a)), n)), w / 2), c = scl(n, h)
    oq(p, sub(a, s), sub(b, s), add(b, c), add(a, c), sub(n, s)); oq(p, add(a, s), add(b, s), add(b, c), add(a, c), add(n, s))
  }
  for (let i = 0; i < NS; i++) {
    const j = i + 1, o = outAt(i + 0.5), y = yAt(i + 0.5), T = tanAt(i + 0.5)
    if (isS[i]) {
      const G = (k: number, z: number) => F(k, gOff(k, z), z)
      oq(silver, F(i, -foot(i), 0), F(j, -foot(j), 0), F(j, -foot(j), PLINTH), F(i, -foot(i), PLINTH), o)
      oq(glass, F(i, -foot(i), PLINTH), F(j, -foot(j), PLINTH), F(j, -foot(j), DOOR), F(i, -foot(i), DOOR), o)
      const bend = joint(i) !== joint(j) ? 4 : 1, up = (k: number, m: number) => G(k, lerp(DOOR, lo(k), m / bend))
      for (let m = 0; m < bend; m++) oq(glass, up(i, m), up(j, m), up(j, m + 1), up(i, m + 1), o)
      oq(silver, F(i, -head(i), lo(i)), F(j, -head(j), lo(j)), F(j, -ribIn(j), lo(j)), F(i, -ribIn(i), lo(i)), [0, 0, -1])
      // the door band: piers and a pale canopy edge over them
      for (const t of [0, 0.5]) ridge(roof, F(i + t, -foot(i + t), PLINTH), F(i + t, -foot(i + t), DOOR - 0.3), o, 1, 0.4)
      oq(silver, F(i, -foot(i) + 0.7, DOOR - 0.35), F(j, -foot(j) + 0.7, DOOR - 0.35), F(j, -foot(j) + 0.7, DOOR + 0.2), F(i, -foot(i) + 0.7, DOOR + 0.2), o)
      oq(silver, F(i, -foot(i), DOOR + 0.2), F(j, -foot(j), DOOR + 0.2), F(j, -foot(j) + 0.7, DOOR + 0.2), F(i, -foot(i) + 0.7, DOOR + 0.2), UP)
      oq(silver, F(i, -foot(i), DOOR - 0.35), F(j, -foot(j), DOOR - 0.35), F(j, -foot(j) + 0.7, DOOR - 0.35), F(i, -foot(i) + 0.7, DOOR - 0.35), [0, 0, -1])
      for (const [k, n, s] of [[i, i - 1, -1], [j, j, 1]]) if (!isS[(n + NS) % NS]) oq(silver, F(k, -foot(k), DOOR - 0.35), F(k, -foot(k) + 0.7, DOOR - 0.35), F(k, -foot(k) + 0.7, DOOR + 0.2), F(k, -foot(k), DOOR + 0.2), scl(T, s))
      // mullions at every half station, transoms every storey, two of them the
      // pale floor edges of the concourses behind the east half of the front
      for (const t of [0, 0.5]) ridge(silver, G(i + t, DOOR + 0.1), F(i + t, -head(i + t), lo(i + t) - 0.05), o, 0.28, 0.22)
      for (let k = 1; k < 9; k++) {
        const z = DOOR + 3.8 * k
        if (z > Math.min(lo(i), lo(j)) - 0.8) break
        const floor = (k === 2 || k === 3) && i < 74
        ridge(silver, G(i, z), G(j, z), o, floor ? 1.0 : 0.24, 0.2)
      }
    } else {
      oq(silver, F(i, -PLANE, lo(i)), F(j, -PLANE, lo(j)), F(j, -ribIn(j), lo(j)), F(i, -ribIn(i), lo(i)), [0, 0, -1])
      const arch = y > -25 && y < 46
      const lay = (p: Part, z0: number, z1: number) => wall(p, i, 1, -PLANE, clip(z0, z1, 0, 0, lo(i), lo(j)))
      if (arch) lay(glass, 0, 40)
      else { lay(silver, 0, 9); lay(navy, 9, 12); lay(glass, 12, 40) }
      if (arch && !(!east(i) && y > -21 && y < 44)) {
        // glazing bars and the dark canopy band over the doors
        for (const t of [0, 0.5]) if (lo(i + t) > 7) ridge(silver, F(i + t, -PLANE, 0), F(i + t, -PLANE, lo(i + t) - 0.05), o, 0.22, 0.2)
        if (Math.min(lo(i), lo(j)) > 9.4) hexa(roof, [F(i, -PLANE, 8.4), F(j, -PLANE, 8.4), F(j, -PLANE + 0.9, 8.4), F(i, -PLANE + 0.9, 8.4)], [F(i, -PLANE, 9.1), F(j, -PLANE, 9.1), F(j, -PLANE + 0.9, 9.1), F(i, -PLANE + 0.9, 9.1)])
        if (Math.min(lo(i), lo(j)) > 14.5) ridge(silver, F(i, -PLANE, 13.6), F(j, -PLANE, 13.6), o, 0.22, 0.2)
      } else if (!arch && Math.min(lo(i), lo(j)) > 12.5) {
        ridge(silver, F(i, -PLANE, 12), F(j, -PLANE, 12), o, 0.4, 0.25)
        for (const t of [0, 0.5]) ridge(silver, F(i + t, -PLANE, 12), F(i + t, -PLANE, lo(i + t) - 0.05), o, 0.2, 0.18)
      }
    }
  }
  // The west entrance's glazed hood, standing out in front of its arch: a
  // sloping glass roof from the arch down to a lip, and a glass front.
  {
    const ks: number[] = []
    for (let i = 72; i < NS; i++) { const y = yAt(i); if (y > -21 && y < 44) ks.push(i) }
    const n = ks.length - 1, w = (m: number) => Math.max(0, Math.sin((Math.PI * m) / n)) ** 0.6
    const top = (m: number) => F(ks[m], -PLANE + 0.02, lo(ks[m]) - 0.05), lip = (m: number) => F(ks[m], -PLANE + 3.4 * w(m), lo(ks[m]) * (1 - 0.13 * w(m)) - 0.05), ft = (m: number) => F(ks[m], -PLANE + 1.9 * w(m), 0)
    for (let m = 0; m < n; m++) {
      const o = outAt(ks[m] + 0.5)
      oq(glass, lip(m), lip(m + 1), top(m + 1), top(m), [o[0], o[1], 1.5])
      oq(glass, ft(m), ft(m + 1), lip(m + 1), lip(m), o)
      tube(silver, [lip(m), lip(m + 1)], 0.24, 4)
      if (m) {
        tube(silver, [ft(m), lip(m)], 0.13, 3)
        tube(silver, [lip(m), top(m)], 0.13, 3)
      }
      const c = (k: number, f: number): V3 => { const a = ft(k), b = lip(k); return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), lerp(a[2], b[2], f)] }
      if (m && m < n - 1) for (const z of [8.8]) if (Math.min(lip(m)[2], lip(m + 1)[2]) > z + 1) tube(silver, [c(m, z / lip(m)[2]), c(m + 1, z / lip(m + 1)[2])], 0.2, 3)
    }
  }
  const flatness = stat((b) => 1 - ramp(yAt(b / 2.5), -98, -91))
  // the glass wedge under the eave, with its mullions, and the ledge on the
  // cladding's top edge in front of it
  const UPIN = 1.2, RB = 37.7
  for (let i = 0; i < NS; i++) {
    const j = i + 1, o = outAt(i + 0.5), h0 = hi(i), h1 = hi(j)
    if (flatness(i) < 1 || flatness(j) < 1) oq(silver, F(i, 0, h0), F(j, 0, h1), F(j, -UPIN - 0.7, h1), F(i, -UPIN - 0.7, h0), UP)
    if (h0 < RB || h1 < RB) {
      wall(glass, i, 1, -UPIN, clip(20, RB + 0.3, h0, h1, RB + 0.3, RB + 0.3))
      for (const t of [0, 0.5]) if (hi(i + t) < RB - 1.6) ridge(silver, F(i + t, -UPIN, hi(i + t)), F(i + t, -UPIN, RB), o, 0.2, 0.18)
      if (Math.max(h0, h1) < 33) ridge(silver, F(i, -UPIN, 33.6), F(j, -UPIN, 33.6), o, 0.2, 0.18)
    }
  }
  // The three tree columns behind the south glass, just proud of it.
  for (const b of TREES) {
    const i0 = b / 2.5, on = (di: number, z: number) => F(i0 + di, gOff(i0 + di, z) + 0.34, z), o = outAt(i0)
    const strut = (p: V3, q: V3, w: number, end = false) => {
      const s = scl(nrm(cross(nrm(sub(q, p)), o)), w)
      oq(silver, sub(p, s), add(p, s), add(q, s), sub(q, s), o)
      for (const e of [-1, 1]) oq(silver, add(p, scl(s, e)), add(q, scl(s, e)), add(add(q, scl(s, e)), scl(o, -0.4)), add(add(p, scl(s, e)), scl(o, -0.4)), scl(s, e))
      if (end) oq(silver, sub(q, s), add(q, s), add(add(q, s), scl(o, -0.4)), add(sub(q, s), scl(o, -0.4)), sub(q, p))
    }
    strut(on(0, DOOR + 0.1), on(0, 18), 1.0)
    for (const di of [-3.4, -2.2, -1.1, 0, 1.1, 2.2, 3.4]) {
      const z0 = 16.5 - Math.abs(di) * 0.8, z1 = lo(i0 + di) - (Math.abs(di) > 3 ? 8 : 1.2)
      for (let k = 0; k < 4; k++) strut(on((di * k) / 4, lerp(z0, z1, k / 4)), on((di * (k + 1)) / 4, lerp(z0, z1, (k + 1) / 4)), 0.45, k === 3)
    }
  }
  // The cockerel emblem on the north-west cladding, in the plain silver of the
  // brushed panels on a field of perforated grey ones.
  {
    let i0 = 72
    while (yAt(i0) < 46 || east(i0)) i0++
    const H = 12, z0 = 12.6, per = Math.hypot(...sub(F(i0, 0, 0), F(i0 + 1, 0, 0)))
    // seen from outside, the reader's right is toward falling stations
    const place = (u: number, v: number, w: number): V3 => F(i0 - (u * H) / per, w, z0 + v * H)
    for (let k = -1; k < 1; k++) hexa(roof, [F(i0 + k, 0.02, z0 - 0.8), F(i0 + k + 1, 0.02, z0 - 0.8), F(i0 + k + 1, 0.12, z0 - 0.8), F(i0 + k, 0.12, z0 - 0.8)], [F(i0 + k, 0.02, z0 + H + 0.8), F(i0 + k + 1, 0.02, z0 + H + 0.8), F(i0 + k + 1, 0.12, z0 + H + 0.8), F(i0 + k, 0.12, z0 + H + 0.8)])
    plate(silver, COCK, 0.1, 0.26, place)
    plate(silver, BALL, 0.1, 0.26, place)
  }

  // --------------------------------------------------------------- the roof
  // Eave: the ribbed barrel on the north, east and west, drawn in behind the
  // cladding where that rises in front of it, and the flat terrace behind the
  // cladding's top on the south.
  const barrel: [number, number][] = [[-5, 43.2], [-3.4, 43.8], [-1.4, 43.75], [0.4, 42.8], [1.4, 41], [1.1, 39], [-1.2, RB]]
  const flat: [number, number][] = [[-7, 42.8], [-5, 42.8], [-3, 42.8], [-1, 42.8], [-1, 43.6], [0, 43.6], [0, 43.4]]
  const eave = (i: number, k: number): V3 => {
    const q = flatness(i), cap = lerp(1.35, -0.12, ramp(hi(i), 36.7, 39.5))
    return F(i, lerp(Math.min(barrel[k][0], cap), flat[k][0], q), lerp(barrel[k][1], flat[k][1], q))
  }
  for (let i = 0; i < NS; i++) {
    const o = outAt(i + 0.5)
    for (let k = 0; k < 6; k++) {
      const q = flatness(i) > 0.5
      oq(q && k < 3 ? roof : silver, eave(i, k), eave(i + 1, k), eave(i + 1, k + 1), eave(i, k + 1), q ? (k === 3 ? scl(o, -1) : k === 5 ? o : UP) : k < 2 ? UP : k < 4 ? add(o, [0, 0, 0.2]) : add(scl(o, 0.4), [0, 0, -1]))
    }
    // standing seams of the barrel
    if (i % 2 === 0 && flatness(i) < 0.01) for (let k = 0; k < 5; k++) if (barrel[k + 1][1] > hi(i) - 0.5 || hi(i) < 38) {
      const a = eave(i, k), b = eave(i, k + 1), n = nrm(add(scl(outAt(i), [0.1, 0.3, 0.6, 1, 1][k]), [0, 0, [1, 1, 0.8, 0.3, 0][k]]))
      ridge(roof, a, b, n, 0.3, 0.12)
    }
  }
  // Panels from the glazed ring to the gutter, in 48 bays between raised ribs.
  const zR = (b: number) => zRoof(b, rRing(b))
  const PE = stat((b) => lerp(-5, -7, flatness(b / 2.5)))
  const panel = (i: number, t: number, up = 0): V3 => {
    const b = i * 2.5, r = lerp(rRing(b), rFacade(b) + PE(i), t)
    return at(b, r, (t === 1 ? lerp(43.2, 42.8, flatness(i)) : zRoof(b, r)) + up)
  }
  const PT = [0, 0.35, 0.7, 1]
  for (let i = 0; i < NS; i++) for (let k = 0; k < 3; k++) {
    oq(roof, panel(i, PT[k]), panel(i + 1, PT[k]), panel(i + 1, PT[k + 1]), panel(i, PT[k + 1]), UP)
  }
  for (let i = 0; i < NS; i += 3) {
    const T = scl(tanAt(i), 0.5)
    for (let k = 0; k < 3; k++) {
      const a = panel(i, PT[k]), b = panel(i, PT[k + 1]), u = 0.55
      const A = [sub(a, T), add(a, T)], B = [sub(b, T), add(b, T)], U = (p: V3): V3 => add(p, [0, 0, u]), D = (p: V3): V3 => add(p, [0, 0, -0.35])
      oq(silver, U(A[0]), U(A[1]), U(B[1]), U(B[0]), UP)
      oq(silver, D(A[0]), D(B[0]), U(B[0]), U(A[0]), scl(T, -1))
      oq(silver, D(A[1]), D(B[1]), U(B[1]), U(A[1]), T)
      if (k === 2) oq(silver, D(B[0]), D(B[1]), U(B[1]), U(B[0]), outAt(i))
    }
  }
  // the upstand between panels and glass, the glazed ring and its bars, the
  // beam round the opening
  const SOF = 1.6
  const ringAt = (i: number, d: number, dz: number) => { const b = i * 2.5; return at(b, rRing(b) + d, zR(b) + dz) }
  const op = (i: number, d: number, dz: number) => st(rOpen, i, d, Z.inner + dz)
  for (let i = 0; i < NS; i++) {
    const j = i + 1, o = outAt(i + 0.5), n = scl(o, -1)
    oq(silver, ringAt(i, -0.6, 0.75), ringAt(j, -0.6, 0.75), ringAt(j, 0.5, 0.75), ringAt(i, 0.5, 0.75), UP)
    oq(silver, ringAt(i, 0.5, -0.3), ringAt(j, 0.5, -0.3), ringAt(j, 0.5, 0.75), ringAt(i, 0.5, 0.75), o)
    oq(silver, ringAt(i, -0.6, -SOF), ringAt(j, -0.6, -SOF), ringAt(j, -0.6, 0.75), ringAt(i, -0.6, 0.75), n)
    oq(band, op(i, 0.3, 0), op(j, 0.3, 0), ringAt(j, -0.5, 0.1), ringAt(i, -0.5, 0.1), UP)
    // edge beam
    oq(silver, op(i, -0.2, -0.7), op(j, -0.2, -0.7), op(j, -0.2, 0.35), op(i, -0.2, 0.35), n)
    oq(silver, op(i, -0.2, 0.35), op(j, -0.2, 0.35), op(j, 0.6, 0.02), op(i, 0.6, 0.02), UP)
    oq(silver, op(i, -0.2, -0.7), op(j, -0.2, -0.7), op(j, 0.6, -0.02), op(i, 0.6, -0.02), [0, 0, -1])
  }
  const gl = (i: number, t: number, dz = 0.05): V3 => { const a = op(i, 0.3, dz), b = ringAt(i, -0.5, 0.1 + dz); return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)] }
  for (let i = 0; i < NS; i += 1.5) {
    const main = i % 3 === 0
    tube(silver, [op(i, 0.05, 0), gl(i, 1)], main ? 0.24 : 0.12, 3)
  }
  for (const t of [0.33, 0.67]) for (let i = 0; i < NS; i++) tube(silver, [gl(i, t), gl(i + 1, t)], 0.11, 3)

  // ------------------------------------------------------------- the bowl
  const rs = (i: number) => rPitch(i * 2.5)
  /** A stand's point: d metres out from the pitch ring. */
  const bowl = (f: (i: number) => V3) => (i: number): V3 => {
    const k = Math.max(0, STN.findIndex((v) => v > i + 1e-9) - 1), a = STN[k], b = STN[k + 1], t = (i - a) / (b - a)
    if (t < 1e-6) return f(a)
    const p = f(a), q = f(b)
    return [lerp(p[0], q[0], t), lerp(p[1], q[1], t), lerp(p[2], q[2], t)]
  }
  const SP = (i: number, d: number, z: number) => bowl((k) => { const b = k * 2.5; return at(b, rPitch(b) + d, z) })(i)
  const zs = (i: number, d: number) => { const b = i * 2.5; return zRoof(b, rs(i) + d) - SOF }
  const arc = stat((b) => 1 - 0.2 * ((b - 180) / 42) ** 2) // the south stand's curved top
  type Pt2 = [number, number]
  const inUp = (i: number): V3 => add(inAt(i), [0, 0, 0.01])
  /** A strip over the bowl's own stations. */
  const bowlStrip = (p: Part, i0: number, i1: number, A: (i: number) => V3, B: (i: number) => V3, hint: (i: number) => V3) => {
    for (let k = 0; k + 1 < STN.length; k++) if (STN[k] >= i0 && STN[k + 1] <= i1) oq(p, A(STN[k]), A(STN[k + 1]), B(STN[k + 1]), B(STN[k]), hint((STN[k] + STN[k + 1]) / 2))
  }
  /** Stepped rows from (d0, z0) to (d1, z1). */
  const rows = (i0: number, i1: number, n: number, a: (i: number) => Pt2, b: (i: number) => Pt2) => {
    for (let k = 0; k < n; k++) {
      const e = (i: number, m: number, h: number) => { const p = a(i), q = b(i); return SP(i, lerp(p[0], q[0], m / n), lerp(p[1], q[1], h / n)) }
      bowlStrip(navy, i0, i1, (i) => e(i, k, k), (i) => e(i, k, k + 1), inUp)
      bowlStrip(navy, i0, i1, (i) => e(i, k, k + 1), (i) => e(i, k + 1, k + 1), () => UP)
    }
  }
  /** A pale stair up a tier at station c, laid over its rows. */
  const stair = (c: number, n: number, a: Pt2, b: Pt2, half = 0.6, from = 0) => {
    const dz = (b[1] - a[1]) / n, dd = (b[0] - a[0]) / n
    const L: Pt2[] = [[a[0] + dd * from - 0.08, a[1] + dz * from], [a[0] + dd * from - 0.08, a[1] + dz * (from + 1) + 0.08], [b[0] - dd - 0.08, b[1] + 0.08], [b[0] - 0.02, b[1] + 0.08]]
    const w = (d: number) => half / ((rs(c) + d) * rad(2.5))
    const g = (k: number, s: number, down = 0) => SP(c + s * w(L[k][0]), L[k][0], L[k][1] - down)
    for (let k = 0; k < 3; k++) {
      oq(silver, g(k, -1), g(k, 1), g(k + 1, 1), g(k + 1, -1), k ? add(inAt(c), [0, 0, 2]) : inAt(c))
      if (k) for (const s of [-1, 1]) oq(navy, g(k, s), g(k + 1, s), g(k + 1, s, dz + 0.1), g(k, s, dz + 0.1), scl(tanAt(c), s))
    }
  }
  /** A vomitory: pale side walls and roof standing out of the rake, a dark mouth. */
  const vom = (c: number, d0: number, d1: number, z: number, h: number, half: number) => {
    const w = (d: number, e = 0) => (half + e) / ((rs(c) + d) * rad(2.5))
    const c4 = (zz: number) => [SP(c - w(d0), d0, zz), SP(c + w(d0), d0, zz), SP(c + w(d1), d1, zz), SP(c - w(d1), d1, zz)]
    const A = c4(z - 0.6), B = c4(z + h)
    oq(silver, A[0], A[1], B[1], B[0], inAt(c)); oq(silver, B[0], B[1], B[2], B[3], UP)
    oq(silver, A[1], A[2], B[2], B[1], tanAt(c)); oq(silver, A[0], A[3], B[3], B[0], scl(tanAt(c), -1))
    oq(silver, A[2], A[3], B[3], B[2], outAt(c))
    const m = (s: number, zz: number): V3 => { const t = 0.5 + (s * (half - 0.6)) / (2 * half), n = inAt(c); return [lerp(A[0][0], A[1][0], t) + n[0] * 0.09, lerp(A[0][1], A[1][1], t) + n[1] * 0.09, zz] }
    oq(navy, m(-1, z + 0.1), m(1, z + 0.1), m(1, z + h - 0.5), m(-1, z + h - 0.5), inAt(c))
  }
  /** One ring face of the section between two (d, z) corners. */
  const face = (p: Part, i0: number, i1: number, a: Pt2 | ((i: number) => Pt2), b: Pt2 | ((i: number) => Pt2), hint: V3 | null) => {
    const f = (q: typeof a) => (i: number) => { const r = typeof q === 'function' ? q(i) : q; return SP(i, r[0], r[1]) }
    bowlStrip(p, i0, i1, f(a), f(b), (i) => hint ?? inAt(i))
  }
  const DOWN: V3 = [0, 0, -1]
  face(silver, 0, NS, [0, 0], [0, FZ], null)
  // north, east and west: lower tier, one or two club tiers, upper tier
  const UB = 45, UZ = 36.4
  const A0 = S1, A1 = NS + S0
  rows(A0, A1, 8, () => [0, FZ], () => [20, 11.2])
  face(glass, A0, A1, [20, 11.2], [20, 13.3], null)
  face(roof, A0, A1, [20, 13.3], [17.4, 13.3], DOWN)
  face(navy, A0, A1, [17.4, 13.3], [17.4, 14.8], null)
  face(silver, A0, A1, [17.4, 14.8], [17.9, 14.8], UP)
  const north = [NS - 15, NS + 15] // the north stand's stations
  rows(north[0], north[1], 4, () => [17.9, 14.8], () => [26.5, 18.8])
  face(glass, ...(north as [number, number]), [26.5, 18.8], [26.5, BOARD], null)
  for (const [a, b] of [[A0, north[0]], [north[1], A1]]) {
    rows(a, b, 2, () => [17.9, 14.8], () => [22.4, 16.4])
    face(glass, a, b, [22.4, 16.4], [22.4, 17.8], null)
    face(roof, a, b, [22.4, 17.8], [20.8, 17.8], DOWN)
    face(navy, a, b, [20.8, 17.8], [20.8, 19], null)
    face(silver, a, b, [20.8, 19], [21.3, 19], UP)
    rows(a, b, 2, () => [21.3, 19], () => [26.5, 20.4])
    face(glass, a, b, [26.5, 20.4], [26.5, BOARD], null)
  }
  face(roof, A0, A1, [26.5, BOARD], [23.6, BOARD], DOWN)
  face(navy, A0, A1, [23.6, BOARD], [23.6, 23], null)
  face(silver, A0, A1, [23.6, 23], [24.1, 23], UP)
  rows(A0, A1, 7, () => [24.1, 23], () => [UB, UZ])
  // the back wall: a glazed band under a navy one on the north, pale panels
  // with a row of boxes on the sides
  face(silver, A0, A1, [UB, UZ], [UB, 37.6], null)
  face(glass, ...(north as [number, number]), [UB, 37.6], [UB, 39.9], null)
  face(navy, ...(north as [number, number]), [UB, 39.9], (i) => [UB, zs(i, UB)], null)
  for (const [a, b] of [[A0, north[0]], [north[1], A1]]) {
    face(silver, a, b, [UB, 37.6], (i) => [UB, zs(i, UB)], null)
    const m = (a + b) / 2
    for (let k = -4; k < 4; k++) {
      const q = (zz: number) => [SP(m + k + 0.06, UB - 0.5, zz), SP(m + k + 0.94, UB - 0.5, zz), SP(m + k + 0.94, UB + 0.1, zz), SP(m + k + 0.06, UB + 0.1, zz)]
      hexa(glass, q(38.2), q(40.2))
    }
  }
  // the soffit over them, from the glazed ring out to the back walls
  const sof = (i: number, d: number): V3 => { const b = i * 2.5; return at(b, rs(i) + d, zs(i, d)) }
  const ringD = (i: number) => rRing(i * 2.5) - 0.6 - rs(i)
  const backD = (i: number) => (i >= S0 && i <= S1 ? 17 + 33 * arc(i) : UB)
  const sofM = (i: number, back: (i: number) => number) => sof(i, lerp(ringD(i), back(i), 0.5))
  const soffit = (i0: number, i1: number, back: (i: number) => number) => {
    for (let k = 0; k < 2; k++) ringStrip(roof, i0, i1, (i) => k ? sofM(i, back) : ringAt(i, -0.6, -SOF), (i) => k ? bowl((v) => sof(v, back(v)))(i) : sofM(i, back), () => DOWN)
  }
  soffit(A0, A1, () => UB)
  soffit(S0, S1, backD)
  // The south stand: one tier with a walkway a third of the way up, its top
  // curved; a strip of glazing over it, then the wall under the roof.
  const sB = (i: number): Pt2 => [17 + 33 * arc(i), 10.6 + 23 * arc(i)]
  rows(S0, S1, 7, () => [0, FZ], () => [15.4, 9.2])
  face(silver, S0, S1, [15.4, 9.2], [15.4, 10.6], null)
  face(silver, S0, S1, [15.4, 10.6], [17, 10.6], UP)
  rows(S0, S1, 14, () => [17, 10.6], sB)
  const up1 = (i: number): Pt2 => { const [d, z] = sB(i); return [d, z + 0.9] }, up2 = (i: number): Pt2 => { const [d] = sB(i); return [d, zs(i, d) - 5] }
  face(silver, S0, S1, sB, up1, null)
  face(glass, S0, S1, up1, up2, null)
  face(silver, S0, S1, up2, (i) => { const [d] = sB(i); return [d, zs(i, d)] }, null)
  for (let i = S0 + 1; i < S1; i++) ridge(silver, SP(i, ...up1(i)), SP(i, ...up2(i)), inAt(i), 0.4, 0.3)
  // Raking walls between the stands, and the partitions of the club tiers.
  const fin = (i: number, q: Pt2[], t: number) => plate(silver, q, -t / 2, t / 2, (d, z, w) => add(SP(i, d, z), scl(tanAt(i), w)))
  for (const i of [S0, S1]) {
    const e = sB(i), z = zs(i, UB)
    fin(i, [[-0.2, 0], [-0.2, FZ + 1.3], [15.6, 12.4], [17.2, 13.1], [17.2, 15.7], [20.6, 17.6], [20.6, 19.9], [23.4, 21.5], [23.4, 25.3], [e[0] + 0.4, Math.min(38.2, z)], [e[0] + 0.4, 0]], 0.7)
    // the roof space where the two back walls stand at different depths
    const lo2 = Math.min(UB, e[0]) - 0.3, hi2 = Math.max(UB, e[0]) + 0.3
    fin(i, [[lo2, 20], [hi2, 20], [hi2, zs(i, hi2) + 0.6], [lo2, zs(i, lo2) + 0.6]], 0.7)
  }
  for (const i of north) fin(i, [[17.2, 13.2], [17.2, 15.6], [20.4, 17.8], [23.4, 23.8], [27, 24.8], [27, 13.2]], 0.7)
  // Stairs and vomitories.
  for (let k = 0; k < 11; k++) {
    const c = S0 + 2.2 + (k * (S1 - S0 - 4.4)) / 10, t = arc(c), B: Pt2 = [17 + 33 * t, 10.6 + 23 * t]
    stair(c, 7, [0, FZ], [15.4, 9.2])
    stair(c, 14, [17, 10.6], B, 0.65, 2)
    vom(c, 16.3, 20.3, 10.6, 2.9, 2.1)
    if (k % 2) vom(c, 29.5, 32.5, 10.6 + ((29.5 - 17) * 23) / 33, 2.5, 1.7)
  }
  const spread = (a: number, b: number, n: number) => Array.from({ length: n }, (_, k) => lerp(a, b, (k + 0.5) / n))
  const sides: number[] = [...spread(A0, north[0], 11), ...spread(north[0], north[1], 9), ...spread(north[1], A1, 11)]
  sides.forEach((c, k) => {
    const n = c > north[0] && c < north[1]
    stair(c, 8, [0, FZ], [20, 11.2])
    if (k % 2) vom(c, 13.4, 16.4, FZ + (13.4 * (11.2 - FZ)) / 20, 2.4, 1.5)
    if (n) stair(c, 4, [17.9, 14.8], [26.5, 18.8])
    else { stair(c, 2, [17.9, 14.8], [22.4, 16.4]); stair(c, 2, [21.3, 19], [26.5, 20.4]) }
    stair(c, 7, [24.1, 23], [UB, UZ])
    vom(c, 29.6, 33, 23 + (5.5 * 13.4) / 20.9, 2.5, 1.7)
  })
  // The four big screens under the roof, the club's cockerel on each.
  for (const [i, d, half, z0, z1] of [[58.8, 40, 11.5, 31.2, 39.6], [85.2, 40, 11.5, 31.2, 39.6], [13, 40.5, 8.5, 35, 40.8], [NS - 13, 40.5, 8.5, 35, 40.8]]) {
    const c = SP(i, d, 0), n = inAt(i), r: V3 = [-n[1], n[0], 0] // r: the reader's right, seen from the pitch
    const place = (u: number, v: number, w: number): V3 => add(add(add(c, scl(r, -u)), scl(n, w)), [0, 0, v])
    const box8 = (p: Part, u0: number, u1: number, v0: number, v1: number, w0: number, w1: number) => hexa(p, [place(u0, v0, w0), place(u1, v0, w0), place(u1, v0, w1), place(u0, v0, w1)], [place(u0, v1, w0), place(u1, v1, w0), place(u1, v1, w1), place(u0, v1, w1)])
    box8(roof, -half, half, z0, z1, -0.9, 0)
    box8(navy, -half + 0.35, half - 0.35, z0 + 0.35, z1 - 0.35, -0.1, 0.12)
    for (const u of [-half * 0.6, half * 0.6]) box8(roof, u - 0.25, u + 0.25, z1 - 0.2, 43.4, -0.7, -0.2)
    const H = (z1 - z0) * 0.72, pl = (u: number, v: number, w: number) => place(u * H, z0 + (z1 - z0) * 0.14 + v * H, w)
    plate(silver, COCK, 0.1, 0.25, pl); plate(silver, BALL, 0.1, 0.25, pl)
  }
  // The roof's 48 raking struts: from the floodlight ring up to the glazed
  // ring's outer edge, each with a fork up to the opening's beam; three lamps
  // at every foot, the tension cables running between them.
  const LZ = 34.6
  const ft = (i: number, dz = 0, dr = 0) => { const b = i * 2.5; return at(b, rRing(b) + 1.6 + dr, LZ + dz) }
  for (let i = 0; i < NS; i += 3) {
    const h = ringAt(i, -0.45, -0.4), f = ft(i), m: V3 = [lerp(f[0], h[0], 0.55), lerp(f[1], h[1], 0.55), lerp(f[2], h[2], 0.55)]
    tube(silver, [f, h], 0.33, 4)
    tube(silver, [m, op(i, -0.05, -0.2)], 0.2, 4)
    const T = tanAt(i), n = inAt(i), c = add(f, scl(n, 0.35))
    const q = (x: number, z: number, d: number) => add(add(add(c, scl(T, x)), scl(n, d)), [0, 0, z])
    hexa(silver, [q(-1.35, -1.2, -0.4), q(1.35, -1.2, -0.4), q(1.35, 1.2, -0.4), q(-1.35, 1.2, -0.4)], [q(-1.35, -1.2, 0.2), q(1.35, -1.2, 0.2), q(1.35, 1.2, 0.2), q(-1.35, 1.2, 0.2)])
    for (const x of [-0.9, 0, 0.9]) lamp.lens(q(x - 0.38, 0, 0.2), q(x + 0.38, 0, 0.2), 2, n)
    for (const dz of [0.9]) tube(silver, [ft(i, dz), ft(i + 3, dz)], 0.13, 3)
  }

  // ----------------------------------------------- the Skywalk and the cockerel
  const roofPt = (x: number, y: number): V3 => {
    const b = (Math.atan2(x - C[0], y - C[1]) * 180) / Math.PI, r = Math.hypot(x - C[0], y - C[1])
    return [x, y, zRoof(b, r)]
  }
  const deck = (P: V3[], w: number, th: number, ends: boolean) => {
    const S = P.map((_, i) => { const d = nrm(sub(P[Math.min(i + 1, P.length - 1)], P[Math.max(0, i - 1)])); return nrm([d[1], -d[0], 0]) })
    const q = (i: number, s: number, z: number): V3 => add(add(P[i], scl(S[i], s * w)), [0, 0, z])
    for (let i = 0; i < P.length - 1; i++) {
      oq(silver, q(i, -1, 0), q(i, 1, 0), q(i + 1, 1, 0), q(i + 1, -1, 0), UP)
      oq(silver, q(i, -1, -th), q(i, 1, -th), q(i + 1, 1, -th), q(i + 1, -1, -th), DOWN)
      for (const s of [-1, 1]) {
        oq(silver, q(i, s, -th), q(i + 1, s, -th), q(i + 1, s, 0), q(i, s, 0), scl(S[i], s))
        tube(silver, [q(i, s, 1.3), q(i + 1, s, 1.3)], 0.09, 3)
        if (ends && i === 0) bar(silver, q(0, s, 1.18), q(0, s, 1.42), 0.24, 0.24, [1, 0, 0])
        if (ends && i === P.length - 2) bar(silver, q(i + 1, s, 1.18), q(i + 1, s, 1.42), 0.24, 0.24, [1, 0, 0])
      }
    }
    if (ends) for (const i of [0, P.length - 1]) oq(silver, q(i, -1, -th), q(i, 1, -th), q(i, 1, 0), q(i, -1, 0), scl(nrm(sub(P[i], P[i ? i - 1 : 1])), 1))
    P.forEach((_, i) => { for (const s of [-1, 1]) tube(silver, [q(i, s, -th), q(i, s, 1.27)], 0.08, 3) })
  }
  for (const [f, h] of WALKS) deck(Array.from({ length: 10 }, (_, i) => { const t = i / 9; return add(roofPt(lerp(f[0], h[0], t), lerp(f[1], h[1], t)), [0, 0, 1.2 + 2.2 * t ** 4]) }), 1.0, 0.75, true)
  const arch = Array.from({ length: 11 }, (_, i) => add(roofPt(lerp(-11, 7, i / 10), -60.5), [0, 0, 3.2 + 2.6 * Math.sin((Math.PI * i) / 10)]))
  deck(arch, 2.2, 2.6, true)
  // the start of the climb on the south terrace: a landing with its two round canopies
  {
    const disc = (x: number, y: number, z: number, r: number) => {
      const ring = Array.from({ length: 14 }, (_, k): [number, number] => [r * Math.cos((k * Math.PI) / 7), r * Math.sin((k * Math.PI) / 7)])
      plate(roof, ring, 0, 0.3, (u, v, w) => [x + u, y + v, z + w])
      tube(silver, [[x, y, 42.6], [x, y, z + 0.1]], 0.2, 6)
    }
    disc(-6, -117.2, 46.8, 2.8)
    disc(-3.6, -118.8, 45.6, 2.2)
  }
  // the railing along the terrace's inner edge
  for (let i = 56; i < 88; i++) if (flatness(i) > 0.99 && flatness(i + 1) > 0.99) {
    tube(silver, [F(i, -6.4, 44), F(i + 1, -6.4, 44)], 0.08, 3)
    tube(silver, [F(i, -6.4, 42.7), F(i, -6.4, 44.05)], 0.1, 3)
  }
  cockerel(gold, add(roofPt(-2, -60.5), [0, 0, 5.8]), 1.01)

  // ------------------------------------- the names in the dark band outside
  const sign = (text: string, y0: number, isEast: boolean, h: number) => {
    // station of the sign's middle, and the letters laid round the wall from it
    let i0 = isEast ? 0 : 72
    while (isEast ? yAt(i0) > y0 : yAt(i0) < y0) i0 += 0.05
    const per = Math.hypot(...sub(F(Math.floor(i0), -PLANE, 0), F(Math.floor(i0) + 1, -PLANE, 0)))
    const pens = [...text].map((c) => glyph(c)), W = pens.reduce((s, g) => s + g.w + 0.28, -0.28)
    let u = -W / 2
    for (const g of pens) {
      const u0 = u
      strokes(silver, g.p.paths, { width: 0.15, depth: 0.14, place: (x, v, w) => F(i0 - ((x + u0) * h) / per, -PLANE + 0.02 + w, 9.55 + v * h) })
      u += g.w + 0.28
    }
  }
  sign('THE GAME IS ABOUT GLORY', -60.5, true, 1.6)
  sign('LONDON N17', 66, true, 1.9)
  sign('ESTABLISHED 1882', 68, false, 1.9)

  for (const q of [silver, navy, glass, roof, band, gold]) smooth(q)
  // lit at night: the outside cladding and the four screens; the lamps' faces are `neon-floodlight`
  const inside = (q: V3) => Math.hypot(q[0] - C[0], q[1] - C[1]) < rRing((Math.atan2(q[0] - C[0], q[1] - C[1]) * 180) / Math.PI) + 3
  return [
    { part: silver, material: { ...M.silver, floodlight: (q: V3) => (inside(q) ? 0 : q[2] > 8 && q[2] < 42 ? 0.3 : 0) } as MaterialSpec },
    { part: navy, material: { ...M.grey, floodlight: (q: V3, n: V3) => (q[2] > 31 && q[2] < 41 && Math.abs(n[2]) < 0.1 && inside([q[0] * 0.9, q[1] * 0.9, q[2]]) ? 0.7 : 0) } as MaterialSpec },
    { part: glass, material: M.glass },
    { part: roof, material: M.roof },
    { part: band, material: M.band },
    { part: gold, material: M.gold },
    { part: lamp, material: FLOODLIGHT },
  ]
}

/** Roman capitals of the club's serif lettering as centre lines, cap height 1. */
function glyph(c: string): { p: Pen; w: number } {
  const p = new Pen(), L = (...q: [number, number][]) => { p.moveTo(q[0]); for (const r of q.slice(1)) p.lineTo(r) }
  const w: Record<string, number> = { ' ': 0.3, I: 0.12, 1: 0.3, E: 0.5, L: 0.5, S: 0.5, T: 0.65, B: 0.55, R: 0.6, 7: 0.55, 8: 0.55, 2: 0.55, M: 0.9, O: 0.85, G: 0.8, D: 0.75, N: 0.72, A: 0.75, H: 0.7, U: 0.7, Y: 0.7 }
  const W = w[c]
  if (c === 'I') L([0.06, 0], [0.06, 1])
  if (c === '1') L([0, 0.78], [0.2, 1], [0.2, 0])
  if (c === 'E') { L([W, 1], [0, 1], [0, 0], [W, 0]); L([0, 0.52], [W * 0.8, 0.52]) }
  if (c === 'L') L([0, 1], [0, 0], [W, 0])
  if (c === 'T') { L([0, 1], [W, 1]); L([W / 2, 1], [W / 2, 0]) }
  if (c === 'H') { L([0, 0], [0, 1]); L([W, 0], [W, 1]); L([0, 0.52], [W, 0.52]) }
  if (c === 'N') L([0, 0], [0, 1], [W, 0], [W, 1])
  if (c === 'M') L([0, 0], [0.1, 1], [W / 2, 0.15], [W - 0.1, 1], [W, 0])
  if (c === 'A') { L([0, 0], [W / 2, 1], [W, 0]); L([W * 0.2, 0.36], [W * 0.8, 0.36]) }
  if (c === 'Y') { L([0, 1], [W / 2, 0.45], [W, 1]); L([W / 2, 0.45], [W / 2, 0]) }
  if (c === '7') L([0, 1], [W, 1], [W * 0.35, 0])
  if (c === 'O') p.circle([W / 2, 0.5], W / 2, 0.5, 10)
  if (c === 'D') p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.25, 1]).quadTo([W, 0.95], [W, 0.5], 3).quadTo([W, 0.05], [0.25, 0], 3).lineTo([0, 0])
  if (c === 'U') p.moveTo([0, 1]).lineTo([0, 0.35]).quadTo([0.02, 0], [W / 2, 0], 3).quadTo([W - 0.02, 0], [W, 0.35], 3).lineTo([W, 1])
  if (c === 'G') p.moveTo([W, 0.85]).quadTo([W * 0.75, 1], [W * 0.5, 1], 2).quadTo([0, 0.95], [0, 0.5], 3).quadTo([0, 0.05], [W * 0.5, 0], 3).lineTo([W, 0.1]).lineTo([W, 0.45]).lineTo([W * 0.65, 0.45])
  if (c === 'S') p.moveTo([W, 0.88]).quadTo([0.02, 1.15], [0.02, 0.75], 3).quadTo([0.05, 0.58], [W / 2, 0.5], 2).quadTo([W, 0.42], [W, 0.25], 2).quadTo([W * 0.9, -0.15], [0, 0.12], 3)
  if (c === 'B' || c === 'R') {
    p.moveTo([0, 0]).lineTo([0, 1]).lineTo([0.25, 1]).quadTo([W, 0.98], [W * 0.92, 0.75], 2).quadTo([W * 0.85, 0.52], [0, 0.52], 2)
    if (c === 'R') L([W * 0.4, 0.52], [W, 0])
    else p.moveTo([0.2, 0.52]).quadTo([W * 1.1, 0.5], [W, 0.25], 2).quadTo([W * 0.95, 0], [0, 0], 2)
  }
  if (c === '8') { p.circle([W / 2, 0.75], W * 0.4, 0.25, 8); p.circle([W / 2, 0.25], W / 2, 0.25, 8) }
  if (c === '2') p.moveTo([0, 0.8]).quadTo([0.1, 1.02], [W * 0.55, 1], 2).quadTo([W * 1.1, 0.9], [W * 0.85, 0.55], 2).lineTo([0, 0]).lineTo([W, 0])
  return { p, w: W }
}

if (import.meta.main) {
  const extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor' }
  for (const [file, parts] of [[ID, build()], [`${ID}.detail`, buildDetail()]] as const) {
    const tris = parts.reduce((s, { part }) => s + part.triangles, 0)
    const glb = writeGlb('Tottenham Hotspur Stadium', parts, extras)
    writeFileSync(new URL(`../models/${file}.glb`, import.meta.url), glb)
    console.log(`models/${file}.glb: ${tris} triangles, ${glb.length} bytes`, parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
  }
}
