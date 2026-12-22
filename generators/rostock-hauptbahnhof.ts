/**
 * Rostock Hauptbahnhof, three models from one generator: original procedural
 * geometry, CC0-1.0.
 * bun generators/rostock-hauptbahnhof.ts
 * Writes models/<id>.glb and models/<id>.detail.glb for
 *   rostock-hauptbahnhof             the north station building of 1913 with the
 *                                    lift hall and the goods building joined to it
 *   rostock-hauptbahnhof-bahnsteige  the platform roofs with the green glass hall
 *                                    and the brick remnant of the old station
 *   rostock-hauptbahnhof-sued        the south station building of the 2000s
 * They stand apart and only the tunnel joins them, so each is its own model.
 *
 * Frame: all three are placed at bearing 49, so x runs along the tracks (toward
 * the south-east) and the model's north faces the Konrad-Adenauer-Platz. This
 * file writes every plan point in one shared site frame, (x, s, h): x along the
 * tracks, s toward the south side (Albrecht-Kossel-Platz), h up; metres, from
 * 12.1311246 E, 54.0781503 N (OSM node/987773654) and 14.9 m above sea level.
 * ORIGIN moves each model to its own anchor. "North" and "south" mean the
 * model's own: really north-east and south-west.
 *
 * Ground (state terrain model): north forecourt h 1.3 to 1.4, tracks and
 * platforms 1.6 to 2.6, south forecourt 0.2. The platforms are ground and are
 * not modelled.
 *
 * What makes it the Hauptbahnhof
 * 1. The curved pale blue north front: white pilasters, a cornice on brackets,
 *    an open balustrade, broad windows over pairs of small ones, the pedimented
 *    entrance with its clock and "Hauptbahnhof", DB left and S-Bahn right.
 * 2. Behind it the cream-banded brick hall under pale hipped metal roofs, with a
 *    tall pyramid over the cross wing and three white lean-to roof lights.
 * 3. The long white butterfly platform roofs on single rows of grey steel.
 * 4. Between them the green glass hall with its sawtooth glass roof, and the
 *    brick remnant: cream fields, parapet gable with an eye, clock gable.
 * 5. The south building: a concave wall of dark blue glass between pale pink
 *    stone blocks, a bent oval roof on two columns, a curved canopy below it.
 *
 * Sources
 * - OSM (c) OpenStreetMap contributors, ODbL: way/236880508, 236880509,
 *   236880510, 33896652, 144027815, 144027818 and their parts (north),
 *   way/33896586, 33896595, 292210498, the roofs 341788132-142 and
 *   788935725-729 and the small buildings (platforms), way/33896805 with its
 *   parts and way/1042693888 (south).
 * - (c) GeoBasis-DE/M-V 2024: surface model DOM1 (WCS mv_dom1), terrain model
 *   (WCS mv_dgm) and orthophoto (WMS mv_dop).
 * - https://de.wikipedia.org/wiki/Rostock_Hauptbahnhof (history).
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Rostock main station", Arne Müseler, CC BY-SA 3.0 de
 *     https://commons.wikimedia.org/wiki/File:Rostock_main_station.jpg
 *   "Rostock Hauptbahnhof, 2019 (01)", Bahnfrend, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof,_2019_(01).jpg
 *   "Rostock Hauptbahnhof, 2019 (02)", Bahnfrend, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof,_2019_(02).jpg
 *   "Rostock Hauptbahnhof, 2019 (03)", Bahnfrend, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof,_2019_(03).jpg
 *   "Rostock Hauptbahnhof, 2019 (04)", Bahnfrend, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof,_2019_(04).jpg
 *   "Rostock Hauptbahnhof - Hauptzugang von Norden (6513102085)", IngolfBLN, CC BY-SA 2.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof_-_Hauptzugang_von_Norden_(6513102085).jpg
 *   "Rostock Hauptbahnhof - Hauptzugang von Norden (6513111233)", IngolfBLN, CC BY-SA 2.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof_-_Hauptzugang_von_Norden_(6513111233).jpg
 *   "Rostock, Germany - panoramio", Marco M., CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Rostock,_Germany_-_panoramio.jpg
 *   "Rostock Hauptbahnhof 20070406", Wieder at Japanese Wikipedia, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof_20070406.jpg
 *   "Station clock, Rostock (P1060433)", Matti Blume, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Station_clock,_Rostock_(P1060433).jpg
 *   "RostockHbfEilgutgebäudeNO", Global Fish, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:RostockHbfEilgutgeb%C3%A4udeNO.jpg
 *   "RostockHbfEilgutgebäudeNW", Global Fish, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:RostockHbfEilgutgeb%C3%A4udeNW.jpg
 *   "RostockHbfEilgutgebäudeGleisseite", Global Fish, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:RostockHbfEilgutgeb%C3%A4udeGleisseite.jpg
 *   "RostockHbfEilgutgebäudeO", Global Fish, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:RostockHbfEilgutgeb%C3%A4udeO.jpg
 *   "IC2, Rostock (LRM 20260103 100457)", Matti Blume, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:IC2,_Rostock_(LRM_20260103_100457).jpg
 *   "Rostock station 2023 3", Smiley.toerist, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_station_2023_3.jpg
 *   "RostockHbfRestMittelgebäide", Global Fish, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:RostockHbfRestMittelgeb%C3%A4ide.jpg
 *   "RostockHbfRestMittelgebäiudeDetail", Global Fish, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:RostockHbfRestMittelgeb%C3%A4iudeDetail.jpg
 *   "RostockHbfRestMittelgebäudeOstfassade", Global Fish, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:RostockHbfRestMittelgeb%C3%A4udeOstfassade.jpg
 *   "Hauptbahnhof, Rostock (20180402 180739)", Matti Blume, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hauptbahnhof,_Rostock_(20180402_180739).jpg
 *   "Hauptbahnhof, Rostock (20180402 180525)", Matti Blume, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Hauptbahnhof,_Rostock_(20180402_180525).jpg
 *   "Rostock Hauptbahnhof", Lukas Beck, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof.jpg
 *   "Rostock Hauptbahnhof - Bahnsteigdachstützen ohne Dach... (7049095739)", IngolfBLN, CC BY-SA 2.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof_-_Bahnsteigdachst%C3%BCtzen_ohne_Dach..._(7049095739).jpg
 *   "Rostock Hauptbahnhof - Bahnsteigdachstützen ohne Dach... (7049104435)", IngolfBLN, CC BY-SA 2.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof_-_Bahnsteigdachst%C3%BCtzen_ohne_Dach..._(7049104435).jpg
 *   "Rostock Hauptbahnhof (6513234941)", IngolfBLN, CC BY-SA 2.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof_(6513234941).jpg
 *   "Rostock Hauptbahnhof building south 20070518", Wieder at Japanese Wikipedia, CC BY-SA 3.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof_building_south_20070518.jpg
 *   "2010-Rostock-Hauptbahnhof-Empfangsgebaeude-Sued", Gunnar Klack, CC BY-SA 4.0
 *     https://commons.wikimedia.org/wiki/File:2010-Rostock-Hauptbahnhof-Empfangsgebaeude-Sued.jpg
 *   "Rostock-hbf-süd", Armin Emde (BR 146), CC BY-SA 2.5
 *     https://commons.wikimedia.org/wiki/File:Rostock-hbf-s%C3%BCd.jpg
 *   "Rostock Hauptbahnhof - Zugang von Süden (6512456955)", IngolfBLN, CC BY-SA 2.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof_-_Zugang_von_S%C3%BCden_(6512456955).jpg
 *   "Rostock Hauptbahnhof - Zugang von Süden (6512467239)", IngolfBLN, CC BY-SA 2.0
 *     https://commons.wikimedia.org/wiki/File:Rostock_Hauptbahnhof_-_Zugang_von_S%C3%BCden_(6512467239).jpg
 *
 * Measured on the surface model (about 0.3 m)
 * - North: deck 7.5, hall eaves 10.6 and ridge 13.9, pyramid 17, roof lights
 *   falling from 9.8 to 8.2, link to the goods building 7.2, its house 8.8 to
 *   10.1, stair house 9.0, shed ridge 7.55 off centre; lift hall 6.2 falling to
 *   2.5, passage 5.4.
 * - Platforms: roofs 6.8 to 7.2, glass hall 10.5, remnant 10.7 at the gutters and
 *   11.4 along the middle, pavilion 7.6, shelters 5.1 and 5.3, kiosk 5.7.
 * - South: roof 7.6 with an 8.0 rim, oval roof 10.6, side blocks 7.3, side
 *   canopies 3.7.
 * Estimated from photos: window, door and pilaster sizes, brackets, pediment and
 * signs (the logos a little over real size), the bend of both south roofs, the
 * remnant's gable arch.
 *
 * Doubts and simplifications
 * - No open photo shows the back of the south building or the remnant's west
 *   gable: plain. The track side of the brick hall is seen only at a slant, so
 *   its window spacing (3 m) is estimated.
 * - Platform columns stand at about 12 m (16 m in the Low LOD). The bare steel
 *   frames beyond the roofs are drawn at 8 m, sparser than built, and only in the
 *   High LOD. Stairs, furniture, light tubes and catenary masts are left out.
 * - Night, from the dusk photos: windows, the station's name and the platform
 *   lights glow; logos and clock faces are lit in their own colours
 *   (_FLOODLIGHT). The south building glows only downstairs.
 */
import { closeUp, roomFor } from './close-backs'
import { writeGlb, Part, type V3, type MaterialSpec, cross, sub } from './mesh'
import { writeModel } from './london-buckingham-palace'
import { PALETTE, finish } from './palette'
import { Pen } from './lettering'

type XY = [number, number]

/** Where each model's own origin lies in the site frame. */
const ORIGIN = { north: [14, -56, 1.3], platforms: [-20, 0, 1.6], south: [-18, 71, 0] } as const
let O: readonly [number, number, number] = ORIGIN.north

/** Site plan (x, s) and height to the model's map frame (x, north, up). Walls drawn down to h 0 stop at the model's own ground. */
const at = (x: number, s: number, h: number): V3 => [x - O[0], O[1] - s, Math.max(0, h - O[2])]

/** A convex polygon wound to face `out` (map frame). */
function poly(p: Part, pts: V3[], out: V3) {
  for (let i = 1; i < pts.length - 1; i++) {
    let b = pts[i], c = pts[i + 1]
    const n = cross(sub(b, pts[0]), sub(c, pts[0]))
    if (Math.hypot(...n) < 1e-6) continue
    if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) [b, c] = [c, b]
    p.tri(pts[0], b, c)
  }
}
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

const area2 = (r: XY[]) => r.reduce((sum, a, i) => { const b = r[(i + 1) % r.length]; return sum + a[0] * b[1] - b[0] * a[1] }, 0)

/** Ear clipping, for the flat roofs of rings that are not convex. */
function earcut(ring: XY[]): XY[][] {
  const pts = area2(ring) < 0 ? [...ring].reverse() : [...ring], tris: XY[][] = []
  const turn = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  for (let guard = 0; pts.length > 3 && guard < 500; guard++) {
    for (let i = 0; i < pts.length; i++) {
      const a = pts[(i + pts.length - 1) % pts.length], b = pts[i], c = pts[(i + 1) % pts.length]
      if (turn(a, b, c) <= 1e-9) continue
      if (pts.some((q) => q !== a && q !== b && q !== c && turn(a, b, q) >= 0 && turn(b, c, q) >= 0 && turn(c, a, q) >= 0)) continue
      tris.push([a, b, c]); pts.splice(i, 1); break
    }
  }
  tris.push(pts)
  return tris
}

const flat = (p: Part, ring: XY[], h: number, up = true) => {
  for (const t of earcut(ring)) poly(p, t.map(([x, s]) => at(x, s, h)), up ? UP : DOWN)
}

/** Walls round a ring. */
function walls(p: Part, ring: XY[], h0: number, h1: number) {
  const sign = area2(ring) > 0 ? 1 : -1
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length]
    poly(p, [at(a[0], a[1], h0), at(b[0], b[1], h0), at(b[0], b[1], h1), at(a[0], a[1], h1)], [(b[1] - a[1]) * sign, (b[0] - a[0]) * sign, 0])
  })
}

/** Walls in horizontal courses of different materials: no overlays, so nothing flickers. */
function courses(ring: XY[], h0: number, list: [number, Part][]) {
  for (const [h, p] of list) { walls(p, ring, h0, h); h0 = h }
}

function prism(wall: Part, top: Part, ring: XY[], h0: number, h1: number, bottom?: Part) {
  walls(wall, ring, h0, h1)
  flat(top, ring, h1)
  if (bottom) flat(bottom, ring, h0, false)
}

const rect = (x0: number, x1: number, s0: number, s1: number): XY[] => [[x0, s0], [x1, s0], [x1, s1], [x0, s1]]
const box = (p: Part, x0: number, x1: number, s0: number, s1: number, h0: number, h1: number, bottom = false) =>
  prism(p, p, rect(x0, x1, s0, s1), h0, h1, bottom ? p : undefined)

/** An upright round column, open at both ends (they are always hidden). */
function column(p: Part, x: number, s: number, r: number, h0: number, h1: number, n = 10) {
  const nm = (i: number): V3 => [Math.cos(2 * Math.PI * i / n), -Math.sin(2 * Math.PI * i / n), 0]
  const pt = (i: number, h: number) => at(x + r * nm(i)[0], s - r * nm(i)[1], h)
  for (let i = 0; i < n; i++) {
    const a = pt(i, h0), b = pt(i + 1, h0), c = pt(i + 1, h1), d = pt(i, h1)
    p.tri(a, c, b, undefined, undefined, undefined, [nm(i), nm(i + 1), nm(i + 1)])
    p.tri(a, d, c, undefined, undefined, undefined, [nm(i), nm(i), nm(i + 1)])
  }
}

/** A wall seen from outside: u runs from a to b, out along its normal. */
type Face = { a: XY; t: XY; n: XY; len: number }
function face(a: XY, b: XY, hint?: XY): Face {
  const len = Math.hypot(b[0] - a[0], b[1] - a[1])
  const t: XY = [(b[0] - a[0]) / len, (b[1] - a[1]) / len]
  let n: XY = [t[1], -t[0]]
  if (hint && n[0] * hint[0] + n[1] * hint[1] < 0) n = [-n[0], -n[1]]
  return { a, t, n, len }
}
const on = (f: Face, u: number, h: number, d = 0): V3 => at(f.a[0] + f.t[0] * u + f.n[0] * d, f.a[1] + f.t[1] * u + f.n[1] * d, h)
const outOf = (f: Face): V3 => [f.n[0], -f.n[1], 0]
const along = (f: Face, sign = 1): V3 => [f.t[0] * sign, -f.t[1] * sign, 0]

// Overlays stand 6 cm apart: glass on the wall, or frame 1, glass 2, bars 3.
const D1 = 0.06, D2 = 0.12, D3 = 0.18

/** A flat panel on a face, `d` proud of it. */
function panel(p: Part, f: Face, u0: number, u1: number, h0: number, h1: number, d = D1) {
  poly(p, [on(f, u0, h0, d), on(f, u1, h0, d), on(f, u1, h1, d), on(f, u0, h1, d)], outOf(f))
}

/** A round-headed panel: jambs to `hs`, then an arch of the given rise (a semicircle by default). */
function arched(p: Part, f: Face, uc: number, w: number, h0: number, hs: number, d = D1, n = 8, rise = w / 2) {
  const pts: V3[] = [on(f, uc - w / 2, h0, d), on(f, uc + w / 2, h0, d)]
  for (let i = 0; i <= n; i++) pts.push(on(f, uc + w / 2 * Math.cos(Math.PI * i / n), hs + rise * Math.sin(Math.PI * i / n), d))
  poly(p, pts, outOf(f))
}

function disc(p: Part, f: Face, uc: number, hc: number, r: number, d: number, n = 16) {
  poly(p, Array.from({ length: n }, (_, i) => on(f, uc + r * Math.cos(2 * Math.PI * i / n), hc + r * Math.sin(2 * Math.PI * i / n), d)), outOf(f))
}

/** A flat straight bar on a face between two (u, h) points. */
function bar(p: Part, f: Face, a: XY, b: XY, w: number, d: number) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]), px = -(b[1] - a[1]) / l * w / 2, py = (b[0] - a[0]) / l * w / 2
  poly(p, [on(f, a[0] + px, a[1] + py, d), on(f, b[0] + px, b[1] + py, d), on(f, b[0] - px, b[1] - py, d), on(f, a[0] - px, a[1] - py, d)], outOf(f))
}

/** An upright round-ended opening of the balustrade. */
function slot(p: Part, f: Face, uc: number, w: number, h0: number, h1: number, d: number, n = 3) {
  const r = w / 2, pts: V3[] = []
  for (let i = 0; i <= n; i++) pts.push(on(f, uc + r * Math.cos(Math.PI * i / n), h1 - r + r * Math.sin(Math.PI * i / n), d))
  for (let i = 0; i <= n; i++) pts.push(on(f, uc - r * Math.cos(Math.PI * i / n), h0 + r - r * Math.sin(Math.PI * i / n), d))
  poly(p, pts, outOf(f))
}

/** A window: glass, and in the High LOD a white frame behind it and glazing bars. */
function window(k: { win: Part; frame: Part }, f: Face, uc: number, w: number, h0: number, h1: number, detail: boolean, v = 0, transom = 0) {
  if (!detail) return panel(k.win, f, uc - w / 2, uc + w / 2, h0, h1)
  panel(k.frame, f, uc - w / 2 - 0.12, uc + w / 2 + 0.12, h0 - 0.12, h1 + 0.12, D1)
  panel(k.win, f, uc - w / 2, uc + w / 2, h0, h1, D2)
  for (let i = 1; i <= v; i++) { const u = uc - w / 2 + w * i / (v + 1); panel(k.frame, f, u - 0.04, u + 0.04, h0, h1, D3) }
  if (transom) panel(k.frame, f, uc - w / 2, uc + w / 2, transom - 0.04, transom + 0.04, D3)
}

/** A block standing `d` proud of a face; `c` chamfers its front edges, `back` closes it behind at that depth. */
function pier(p: Part, f: Face, uc: number, w: number, h0: number, h1: number, d: number, o: { c?: number; top?: Part; bottom?: boolean; back?: number } = {}) {
  const c = o.c ?? 0, b = o.back ?? 0, h = w / 2
  const prof: XY[] = c ? [[-h, -b], [-h, d - c], [-h + c, d], [h - c, d], [h, d - c], [h, -b]] : [[-h, -b], [-h, d], [h, d], [h, -b]]
  for (let i = 0; i < prof.length - (b ? 0 : 1); i++) {
    const [u0, o0] = prof[i], [u1, o1] = prof[(i + 1) % prof.length], nu = o0 - o1, no = u1 - u0
    poly(p, [on(f, uc + u0, h0, o0), on(f, uc + u1, h0, o1), on(f, uc + u1, h1, o1), on(f, uc + u0, h1, o0)],
      [f.t[0] * nu + f.n[0] * no, -(f.t[1] * nu + f.n[1] * no), 0])
  }
  if (o.top) poly(o.top, prof.map(([u, q]) => on(f, uc + u, h1, q)), UP)
  if (o.bottom) poly(p, prof.map(([u, q]) => on(f, uc + u, h0, q)), DOWN)
}

/** A moulding following a path, from `inner` to `outer` proud of it, mitred at the corners, its top edge chamfered. */
function band(p: Part, top: Part, path: XY[], h0: number, h1: number, inner: number, outer: number, c = 0.12, under = true) {
  const faces = path.slice(1).map((b, i) => face(path[i], b))
  const v = (i: number, d: number, h: number) => {
    const a = faces[Math.max(0, i - 1)].n, b = faces[Math.min(faces.length - 1, i)].n, k = d / (1 + a[0] * b[0] + a[1] * b[1])
    return at(path[i][0] + (a[0] + b[0]) * k, path[i][1] + (a[1] + b[1]) * k, h)
  }
  faces.forEach((f, i) => {
    const j = i + 1, out = outOf(f)
    poly(p, [v(i, outer, h0), v(j, outer, h0), v(j, outer, h1 - c), v(i, outer, h1 - c)], out)
    if (c) poly(top, [v(i, outer, h1 - c), v(j, outer, h1 - c), v(j, outer - c, h1), v(i, outer - c, h1)], [out[0], out[1], 1])
    poly(top, [v(i, outer - c, h1), v(j, outer - c, h1), v(j, inner, h1), v(i, inner, h1)], UP)
    if (under) poly(p, [v(i, outer, h0), v(j, outer, h0), v(j, inner, h0), v(i, inner, h0)], DOWN)
    if (inner < -0.05) poly(p, [v(i, inner, h0), v(j, inner, h0), v(j, inner, h1), v(i, inner, h1)], [-out[0], -out[1], 0])
  })
  for (const [i, f, s] of [[0, faces[0], -1], [path.length - 1, faces[faces.length - 1], 1]] as [number, Face, number][])
    poly(p, [v(i, inner, h0), v(i, outer, h0), v(i, outer, h1 - c), v(i, outer - c, h1), v(i, inner, h1)], along(f, s))
}

/** A hipped roof from an eaves ring up to a ridge from r0 to r1 (or a point), with its soffit. */
function hip(p: Part, eaves: XY[], he: number, r0: XY, r1: XY, hr: number) {
  const near = (q: XY) => (Math.hypot(q[0] - r0[0], q[1] - r0[1]) <= Math.hypot(q[0] - r1[0], q[1] - r1[1]) ? r0 : r1)
  const sign = area2(eaves) > 0 ? 1 : -1
  eaves.forEach((a, i) => {
    const b = eaves[(i + 1) % eaves.length], ra = near(a), rb = near(b)
    const out: V3 = [(b[1] - a[1]) * sign, (b[0] - a[0]) * sign, 1]
    const A = at(a[0], a[1], he), B = at(b[0], b[1], he)
    if (ra === rb) poly(p, [A, B, at(ra[0], ra[1], hr)], out)
    else { poly(p, [A, B, at(rb[0], rb[1], hr)], out); poly(p, [A, at(rb[0], rb[1], hr), at(ra[0], ra[1], hr)], out) }
  })
  flat(p, eaves, he, false)
}

/**
 * A closed solid drawn on a face as a convex (u, h) outline and carried back
 * from `d0` to `d1`: gables, roof slabs, lean-tos. `skin(i)` is the material of
 * the side from point i to i + 1; no material leaves that side open.
 */
function extrude(f: Face, pts: XY[], d0: number, d1: number, front: Part | undefined, back: Part | undefined, skin: (i: number) => Part | undefined) {
  const cu = pts.reduce((q, a) => q + a[0], 0) / pts.length, ch = pts.reduce((q, a) => q + a[1], 0) / pts.length
  if (front) poly(front, pts.map(([u, h]) => on(f, u, h, d0)), outOf(f))
  if (back) poly(back, pts.map(([u, h]) => on(f, u, h, d1)), [-f.n[0], f.n[1], 0])
  pts.forEach((a, i) => {
    const b = pts[(i + 1) % pts.length], p = skin(i)
    if (!p) return
    let nu = b[1] - a[1], nh = a[0] - b[0]
    if (nu * ((a[0] + b[0]) / 2 - cu) + nh * ((a[1] + b[1]) / 2 - ch) < 0) { nu = -nu; nh = -nh }
    poly(p, [on(f, a[0], a[1], d0), on(f, b[0], b[1], d0), on(f, b[0], b[1], d1), on(f, a[0], a[1], d1)], [f.t[0] * nu, -f.t[1] * nu, nh])
  })
}

/** One pitch of a roof as a closed slab `t` thick, from (u0, h0) to (u1, h1) on a face, carried from d0 back to d1. */
const pitch = (top: Part, rim: Part, f: Face, a: XY, b: XY, t: number, d0: number, d1: number) =>
  extrude(f, [a, b, [b[0], b[1] - t], [a[0], a[1] - t]], d0, d1, rim, rim, (i) => i === 0 ? top : rim)

// ---------------------------------------------------------------------------
// Signs: the entrance lettering and the DB and S-Bahn logos. They are the
// face of the station, so they carry their real letters (an exception to
// STYLE.md's plain boxes, asked for by the author).
// ---------------------------------------------------------------------------

/** Faces lit after dark, filled as the signs are placed. */
const LIT: { f: Face; uc: number; hc: number; hw: number; hh: number; d: number }[] = []
const lit = (p: V3, n: V3) => LIT.some(({ f, uc, hc, hw, hh, d }) => {
  const dx = p[0] + O[0] - f.a[0], ds = O[1] - p[1] - f.a[1]
  const u = dx * f.t[0] + ds * f.t[1], out = dx * f.n[0] + ds * f.n[1]
  return Math.abs(u - uc) < hw + 0.02 && Math.abs(p[2] + O[2] - hc) < hh + 0.02 && out > d - 0.005 && out < d + 0.15 &&
    n[0] * f.n[0] - n[1] * f.n[1] > 0.5
}) ? 1 : 0

/**
 * Letter centre-lines painted flat on a face, `scale` metres to a letter unit,
 * with u running to the reader's right from the sign's middle.
 */
function ink(p: Part, f: Face, uc: number, hc: number, scale: number, paths: XY[][], width: number, d: number) {
  const reader = f.t[0] * f.n[1] - f.t[1] * f.n[0]
  const to = (u: number, v: number) => on(f, uc + reader * u * scale, hc + v * scale, d)
  const unit = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
  for (const path of paths) {
    const last = path.length - 1
    const closed = Math.hypot(path[0][0] - path[last][0], path[0][1] - path[last][1]) < 1e-6
    const sides = path.map((q, i) => {
      const before = i > 0 ? unit(path[i - 1], q) : closed ? unit(path[last - 1], q) : unit(q, path[1])
      const after = i < last ? unit(q, path[i + 1]) : closed ? unit(q, path[1]) : before
      const a: XY = [-before[1], before[0]], b: XY = [-after[1], after[0]]
      const k = width / 2 / Math.max(0.5, 1 + a[0] * b[0] + a[1] * b[1])
      const off: XY = [(a[0] + b[0]) * k, (a[1] + b[1]) * k]
      return [to(q[0] + off[0], q[1] + off[1]), to(q[0] - off[0], q[1] - off[1])]
    })
    for (let i = 0; i < last; i++) poly(p, [sides[i][0], sides[i + 1][0], sides[i + 1][1], sides[i][1]], outOf(f))
  }
}

/** "Hauptbahnhof" in the station's bold sans: cap height 1, x-height 0.74. */
function hauptbahnhof(n: number): { paths: XY[][]; width: number } {
  const stem = (p: Pen, u: number, from: number, to: number) => p.moveTo([u, from]).lineTo([u, to])
  const arch = (p: Pen) => p.moveTo([0.1, 0.48]).quadTo([0.18, 0.65], [0.32, 0.65], n).quadTo([0.51, 0.65], [0.51, 0.42], n).lineTo([0.51, 0])
  const bowl = (p: Pen) => p.moveTo([0.1, 0.53]).quadTo([0.18, 0.65], [0.31, 0.65], n).quadTo([0.53, 0.65], [0.53, 0.37], n)
    .quadTo([0.53, 0.09], [0.31, 0.09], n).quadTo([0.18, 0.09], [0.1, 0.21], n)
  const glyphs: Record<string, [number, (p: Pen) => void]> = {
    H: [0.77, (p) => { stem(p, 0.1, 0, 1); stem(p, 0.67, 0, 1); p.moveTo([0.1, 0.52]).lineTo([0.67, 0.52]) }],
    a: [0.61, (p) => {
      p.moveTo([0.09, 0.52]).quadTo([0.13, 0.65], [0.3, 0.65], n).quadTo([0.51, 0.65], [0.51, 0.45], n).lineTo([0.51, 0])
      p.moveTo([0.51, 0.39]).quadTo([0.1, 0.4], [0.1, 0.23], n).quadTo([0.1, 0.09], [0.27, 0.09], n).quadTo([0.45, 0.09], [0.51, 0.23], n)
    }],
    u: [0.61, (p) => { p.moveTo([0.1, 0.74]).lineTo([0.1, 0.32]).quadTo([0.1, 0.09], [0.29, 0.09], n).quadTo([0.45, 0.09], [0.51, 0.25], n); stem(p, 0.51, 0, 0.74) }],
    p: [0.63, (p) => { stem(p, 0.1, -0.27, 0.74); bowl(p) }],
    t: [0.42, (p) => { p.moveTo([0.17, 0.93]).lineTo([0.17, 0.22]).quadTo([0.17, 0.08], [0.38, 0.1], n); p.moveTo([0, 0.64]).lineTo([0.39, 0.64]) }],
    b: [0.63, (p) => { stem(p, 0.1, 0, 1.02); bowl(p) }],
    h: [0.61, (p) => { stem(p, 0.1, 0, 1.02); arch(p) }],
    n: [0.61, (p) => { stem(p, 0.1, 0, 0.74); arch(p) }],
    o: [0.66, (p) => { p.circle([0.33, 0.37], 0.23, 0.28, n * 3) }],
    f: [0.4, (p) => { p.moveTo([0.17, 0]).lineTo([0.17, 0.8]).quadTo([0.17, 0.95], [0.39, 0.92], n); p.moveTo([0, 0.64]).lineTo([0.37, 0.64]) }],
  }
  const word = new Pen()
  let at = 0
  for (const c of 'Hauptbahnhof') {
    const [w, draw] = glyphs[c], pen = new Pen()
    draw(pen)
    word.add(pen, at)
    at += w + 0.1
  }
  const width = at - 0.1
  word.translate(-width / 2)
  return { paths: word.paths, width }
}

/** The DB logo: heavy red letters on a white panel inside a red frame. `back` makes it a free-standing box. */
function dbSign(red: Part, white: Part, f: Face, uc: number, hc: number, w: number, d: number, detail: boolean, back?: number) {
  const h = w * 0.7
  const rounded = (hw: number, hh: number, r: number): XY[] => [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].flatMap(([su, sv, from]) =>
    [0, 1, 2].map((i): XY => { const a = (from + i / 2) * Math.PI / 2; return [uc + su * (hw - r) + r * Math.cos(a), hc + sv * (hh - r) + r * Math.sin(a)] }))
  if (back === undefined) poly(red, rounded(w / 2, h / 2, h * 0.17).map(([u, v]) => on(f, u, v, d)), outOf(f))
  else extrude(f, rounded(w / 2, h / 2, h * 0.17), d, back, red, red, () => red)
  poly(white, rounded(w / 2 - h * 0.1, h / 2 - h * 0.1, h * 0.08).map(([u, v]) => on(f, u, v, d + 0.06)), outOf(f))
  const n = detail ? 5 : 2, pen = new Pen()
  pen.moveTo([-0.8, -0.5]).lineTo([-0.8, 0.5])
  pen.moveTo([-0.93, 0.39]).lineTo([-0.55, 0.39]).cubicTo([-0.02, 0.39], [-0.02, -0.39], [-0.55, -0.39], n + 1).lineTo([-0.93, -0.39])
  pen.moveTo([0.22, -0.5]).lineTo([0.22, 0.5])
  pen.moveTo([0.09, 0.39]).lineTo([0.55, 0.39]).cubicTo([0.88, 0.39], [0.88, 0.02], [0.55, 0.02], n).lineTo([0.22, 0.02])
  pen.moveTo([0.55, 0.02]).cubicTo([0.97, 0.02], [0.97, -0.39], [0.57, -0.39], n).lineTo([0.09, -0.39])
  ink(red, f, uc, hc, h * 0.54, pen.paths, 0.23, d + 0.12)
  LIT.push({ f, uc, hc, hw: w / 2, hh: h / 2, d })
}

/** The S-Bahn logo: a white S on a green disc. */
function sSign(green: Part, white: Part, f: Face, uc: number, hc: number, r: number, d: number, detail: boolean) {
  const m = detail ? 20 : 12
  extrude(f, Array.from({ length: m }, (_, i): XY => [uc + r * Math.cos(2 * Math.PI * i / m), hc + r * Math.sin(2 * Math.PI * i / m)]), d, 0.1, green, undefined, () => green)
  const n = detail ? 6 : 3, pen = new Pen()
  pen.moveTo([0.4, 0.34]).cubicTo([0.27, 0.64], [-0.43, 0.64], [-0.4, 0.28], n).cubicTo([-0.37, 0.02], [0.4, 0.04], [0.42, -0.26], n)
    .cubicTo([0.45, -0.64], [-0.3, -0.64], [-0.43, -0.32], n)
  ink(white, f, uc, hc, r, pen.paths, 0.24, d + 0.06)
  LIT.push({ f, uc, hc, hw: r, hh: r, d })
}

/** A lit clock: white face, two hands. */
function clock(face_: Part, hands: Part, f: Face, uc: number, hc: number, r: number, d: number) {
  disc(face_, f, uc, hc, r, d)
  LIT.push({ f, uc, hc, hw: r, hh: r, d })
  bar(hands, f, [uc, hc], [uc, hc + r * 0.82], r * 0.17, d + 0.06)
  bar(hands, f, [uc, hc], [uc - r * 0.5, hc - r * 0.3], r * 0.2, d + 0.06)
}

const spread = (from: number, to: number, gap: number, draw: (c: number) => void) => {
  const n = Math.max(1, Math.round((to - from) / gap))
  for (let i = 0; i < n; i++) draw(from + (to - from) * (i + 0.5) / n)
}

// ---------------------------------------------------------------------------
// The north building: the 1913 front, the brick hall behind and its ends.
// ---------------------------------------------------------------------------

type North = Record<'blue' | 'white' | 'grey' | 'brick' | 'win' | 'green', Part>
const GN = 1.35 // forecourt
/** The front wall line, a vertex under every pilaster (OSM's 0.8 m parts). */
const FRONT: XY[] = [
  [-18.4, -63.8], [-14.5, -63.9], [-11, -63.95], [-6.7, -64.1], [-3.3, -64.1], [-0.5, -65.65], [2.2, -67.35], [4.8, -68.35],
  [7.6, -69.1], [11.4, -69.75], [14.5, -69.8], [17.6, -69.8], [21.2, -69.25], [23.9, -68.3], [26.9, -67.05], [29.9, -65.6],
  [32.7, -64.5], [36.4, -64.5], [40.3, -64.5], [43.8, -64.45],
]
const PORTAL = [9, 10]
/** Levels of the 1913 order: plinth, capital, cornice, balustrade, blocks. */
const PLINTH = 1.8, CAP = 5.6, CORNICE = 6.4, DECK = 7.5, RAIL = 7.95, BLOCK = 8.3

/** Cornice and balustrade along a path, with their dark weathered top edge. */
function entablature(k: North, path: XY[]) {
  band(k.white, k.grey, path, CORNICE, 6.9, 0, 0.5, 0.14)
  band(k.white, k.white, path, 6.9, RAIL, -0.25, 0.12, 0, false)
}

/** A giant pilaster with its capital, and the block over it in the balustrade. */
function pilaster(k: North, f: Face, u: number, detail: boolean, corner: boolean) {
  const back = corner ? 0.4 : 0 // at a corner the back shows past the wall
  pier(k.white, f, u, 0.8, detail ? PLINTH : 0, CORNICE, 0.3, { c: detail ? 0.1 : 0, back, bottom: corner })
  if (detail) {
    pier(k.grey, f, u, 0.94, 0, PLINTH, 0.38, { top: k.grey, back })
    pier(k.white, f, u, 1.04, CAP, CAP + 0.26, 0.42, { top: k.white, bottom: true, back })
  }
  pier(k.white, f, u, 0.92, 6.9, BLOCK, 0.28, { back: 0.35, top: detail ? k.grey : k.white }) // its lead cap is dark
}

/** The balustrade's openings between two blocks, and the brackets under the cornice. */
function balusters(k: North, f: Face, u0: number, u1: number, detail: boolean) {
  const n = detail ? Math.max(3, Math.round((u1 - u0) / 0.5)) : Math.max(2, Math.round((u1 - u0) / 0.85)), step = (u1 - u0) / n
  for (let j = 0; j < n; j++) {
    const c = u0 + (j + 0.5) * step
    if (detail) slot(k.blue, f, c, step * 0.56, 7.08, 7.78, 0.18)
    else panel(k.blue, f, c - step * 0.27, c + step * 0.27, 7.1, 7.75, 0.18)
  }
  if (detail) for (const c of [u0 + 0.12, (u0 + u1) / 2, u1 - 0.12]) pier(k.white, f, c, 0.26, 6.08, CORNICE, 0.36, { bottom: true })
}

function northFront(k: North, detail: boolean) {
  const { blue, white, grey, win, green, brick } = k
  // The front, its west end, and the recessed link to the goods building.
  const path: XY[] = [[-18.6, -52.5], ...FRONT, [43.9, -60.2], [47.8, -60.2]]
  courses([...path, [47.8, -52.2]], 0, [[PLINTH, grey], [DECK, blue]])
  flat(grey, [...path, [47.8, -52.2]], DECK)
  // Ends run into the walls behind them, so no two faces share a plane.
  entablature(k, [...path.slice(0, -1), [47.9, -60.2]])

  path.slice(1).forEach((b, i) => {
    const f = face(path[i], b), bay = i - 1
    if (f.len < 2.5) return
    if (PORTAL.includes(bay)) {
      // Two tall glazed bays: doors below, four big panes above.
      panel(win, f, 0.45, f.len - 0.45, 0, CAP, D1)
      for (const h of [3.55, 4.6]) panel(grey, f, 0.45, f.len - 0.45, h - 0.07, h + 0.07, D2)
      panel(grey, f, f.len / 2 - 0.07, f.len / 2 + 0.07, GN, CAP, D3)
      if (detail) {
        // the panes' dark edge, the sliding doors' pale frames, and the brackets that carry the pediment
        for (const u of [0.52, f.len - 0.52]) panel(grey, f, u - 0.07, u + 0.07, 3.55, CAP, D3)
        for (const u of [0.55, f.len * 0.32, f.len * 0.68, f.len - 0.55]) panel(white, f, u - 0.05, u + 0.05, GN, 3.35, D3)
        panel(white, f, 0.5, f.len - 0.5, 3.35, 3.47, D3)
        for (const c of [0.75, f.len / 2, f.len - 0.75]) pier(white, f, c, 0.28, 6.0, 6.36, 0.4, { bottom: true })
      }
      return
    }
    balusters(k, f, 0.62, f.len - 0.62, detail)
    const centres = f.len > 6 ? [0.2, 0.5, 0.8].map((q) => q * f.len) : [f.len / 2]
    if (i === path.length - 2) return // the link has no windows we can see
    for (const c of centres) {
      // A broad window above, a pair of small ones below, a sill course between.
      const w = Math.min(1.75, f.len - 1.25), g = { win, frame: white }
      window(g, f, c, w, 4.25, 5.7, detail, 2, 5.25)
      if (detail) for (const q of [-w * 0.3, w * 0.3]) window(g, f, c + q, 0.6, 2.4, 3.4, detail, 0)
      else panel(win, f, c - w * 0.46, c + w * 0.46, 2.4, 3.4)
      if (detail) panel(white, f, c - w / 2 - 0.2, c + w / 2 + 0.2, 3.98, 4.08, D2)
    }
  })
  FRONT.forEach((q, i) => {
    const prev = FRONT[Math.max(0, i - 1)], next = FRONT[Math.min(FRONT.length - 1, i + 1)]
    const f = face(prev, next)
    pilaster(k, { ...f, a: q }, 0, detail, i === 0 || i === FRONT.length - 1)
  })

  // The pediment over the entrance: a solid gable under two raking slabs.
  const ped = face([10.7, -70.32], [18.3, -70.32], [0, -1]), half = ped.len / 2, base = 6.75, apex = 9.35
  band(white, white, [[10.7, -69.7], [10.7, -70.32], [18.3, -70.32], [18.3, -69.7]], 6.35, base, -0.5, 0.2, 0.1)
  extrude(ped, [[0, base], [ped.len, base], [half, apex]], 0, -3.6, white, white, (i) => i === 0 ? white : undefined)
  for (const u of [-0.3, ped.len + 0.3]) pitch(grey, white, ped, [u, base + 0.16], [half, apex + 0.34], 0.34, 0.25, -3.6)
  if (detail) disc(grey, ped, half, 8.42, 0.62, 0.06, 20)
  clock(white, green, ped, half, 8.42, 0.52, 0.12)
  ink(win, ped, half, 7.12, 0.56, hauptbahnhof(detail ? 3 : 2).paths, 0.22, 0.07)
  dbSign(brick, white, face(FRONT[11], FRONT[12]), 1.85, 7.35, 1.4, 0.26, detail, 0.1)
  sSign(green, white, face(FRONT[8], FRONT[9]), 1.93, 7.36, 0.5, 0.26, detail)

  // Three white lean-to roof lights, glazed toward the front.
  for (const [x, s] of [[4.05, -60.8], [15.15, -63.4], [26.25, -60.9]] as XY[]) {
    const side = face([x + 2.65, s], [x + 2.65, s + 5.4], [1, 0])
    extrude(side, [[0, DECK - 0.02], [5.4, DECK - 0.02], [5.4, 8.2], [0, 9.8]], 0, -5.3, white, white, (i) => i ? white : undefined)
    const f = face([x - 2.65, s], [x + 2.65, s], [0, -1])
    panel(win, f, 0.3, 5, 8.35, 9.5)
    if (detail) for (let i = 1; i < 4; i++) panel(white, f, 0.3 + i * 1.175 - 0.06, 0.3 + i * 1.175 + 0.06, 8.35, 9.5, D2)
  }
}

function northHall(k: North, detail: boolean) {
  const { white, grey, brick, win } = k
  const small = (f: Face, c: number, w: number, h0: number, h1: number) => window({ win, frame: white }, f, c, w, h0, h1, detail)
  // Cream bands between courses of brick; from afar only three.
  const banded = (top: number): [number, Part][] => [...(detail ? [2.7, 3.7, 4.7, 6.35, 7.25] : [3.3, 6.35]).filter((h) => h < top - 0.6)
    .flatMap((h): [number, Part][] => [[h, brick], [h + 0.34, white]]), [top, brick]]
  const hall: XY[] = [[-10.7, -44.2], [-10.6, -52.5], [-8, -55.1], [38, -55.3], [40.8, -52.2], [40.7, -44.4], [38.4, -42.2], [-7.8, -41.7]]
  courses(hall, 0, banded(10.7))
  hip(white, [[-11.3, -44], [-11.2, -52.7], [-8.2, -55.7], [38.2, -55.9], [41.4, -52.4], [41.3, -44.2], [38.6, -41.6], [-8, -41.1]],
    10.6, [-3.4, -48.6], [33.4, -48.6], 13.95)
  const back = face([-7.8, -41.7], [38.4, -42.2], [0, 1]), north = face([-8, -55.1], [38, -55.3], [0, -1])
  // Tall round-headed windows below, small pairs above, on the track side.
  const tracks = (f: Face, from: number, to: number) => spread(from, to, 3, (c) => {
    if (detail) {
      arched(white, f, c, 2.1, 2.5, 4.95, D1)
      arched(win, f, c, 1.76, 2.62, 4.95, D2)
      panel(white, f, c - 0.05, c + 0.05, 2.62, 5.8, D3)
      panel(white, f, c - 0.86, c + 0.86, 4.9, 5, D3)
      for (const d of [-0.62, 0.62]) small(f, c + d, 0.8, 7.95, 9.5)
    } else {
      arched(win, f, c, 1.76, 2.6, 4.95, D1, 6)
      panel(win, f, c - 0.95, c + 0.95, 7.9, 9.5)
    }
  })
  // The cross wing hides x 10.3 to 19.6 of both long walls.
  tracks(back, 0.4, 17.9)
  tracks(back, 27.6, back.len - 0.4)
  for (const [a, b] of [[1.2, 17.6], [28.4, north.len - 1.2]]) spread(a, b, 3, (c) => {
    if (detail) { arched(white, north, c, 1.34, 8.2, 9.4, D1, 6, 0.4); arched(win, north, c, 1.1, 8.3, 9.4, D2, 6, 0.3) }
    else panel(win, north, c - 0.6, c + 0.6, 8.3, 9.7)
  })
  for (const f of [face([-10.7, -44.2], [-10.6, -52.5], [-1, 0]), face([40.8, -52.2], [40.7, -44.4], [1, 0])]) spread(0.8, f.len - 0.8, 2.6, (c) => small(f, c, 1.1, 8.95, 10.1))
  for (const f of [face([-7.8, -41.7], [-10.7, -44.2], [-1, 1]), face([38.4, -42.2], [40.7, -44.4], [1, 1])]) small(f, f.len / 2, 1.1, 8, 9.5)

  // The cross wing: louvres under the eaves of its tall pyramid.
  courses(rect(10.3, 19.6, -56.3, -39.5), 0, [...banded(12.2), [13.4, grey]])
  hip(white, rect(9.8, 20.1, -56.9, -39), 13.3, [14.95, -49.6], [14.95, -46.4], 17.05)
  const cn = face([10.3, -56.3], [19.6, -56.3], [0, -1]), cs = face([10.3, -39.5], [19.6, -39.5], [0, 1])
  spread(0.8, cn.len - 0.8, 2.7, (c) => small(cn, c, 1.3, 10, 11.7))
  tracks(cs, 0.4, cs.len - 0.4)

  // The low brick ends.
  for (const [x0, x1] of [[-15.8, -10.6], [40.8, 46.2]]) {
    courses(rect(x0, x1, -52.5, -44.3), 0, banded(8.4))
    flat(grey, rect(x0, x1, -52.5, -44.3), 8.4)
    const f = face([x0, -44.3], [x1, -44.3], [0, 1])
    spread(0.4, f.len - 0.4, 2.3, (c) => { small(f, c, 1.1, 3.95, 5.6); small(f, c, 1.1, 6.85, 7.95) })
  }
  // Small hooded vents on the slopes toward the front.
  if (detail) for (const x of [-1, 6.4, 24, 31.4]) box(white, x - 0.45, x + 0.45, -52.9, -51.8, 11.6, 12.75)
}

function liftHall(k: North, detail: boolean) {
  const { white, grey, green } = k
  // Glass walls under a pale roof that rounds down toward the tracks.
  const prof: XY[] = detail ? [[-60.7, 6.2], [-54.4, 6.2], [-52.4, 5.7], [-50, 4.7], [-47.5, 3.5], [-44.2, 2.6]] : [[-60.7, 6.2], [-54, 6.2], [-49, 4.2], [-44.2, 2.6]]
  const x0 = -33.8, x1 = -24.2
  const s = face([x1, 0], [x1, 1], [1, 0]) // u = s
  for (let i = 0; i < prof.length - 1; i++) {
    const [a, b] = [prof[i], prof[i + 1]], out = i === 0 ? -0.3 : 0
    // Roof segments share their joints, so those stay open.
    extrude(s, [[a[0] + out, a[1]], b, [b[0], b[1] - 0.35], [a[0] + out, a[1] - 0.35]], 0.25, x0 - x1 - 0.25, white, white,
      (q) => q === 0 ? white : q === 2 ? grey : q === 1 && i === prof.length - 2 || q === 3 && i === 0 ? white : undefined)
    extrude(s, [[a[0], 0], [b[0], 0], [b[0], b[1] - 0.3], [a[0], a[1] - 0.3]], 0, x0 - x1, green, green, () => undefined)
  }
  const n = face([x0, -60.7], [x1, -60.7], [0, -1]), e = face([x0, -44.2], [x1, -44.2], [0, 1])
  panel(green, n, 0, n.len, 0, 5.95, 0)
  panel(green, e, 0, e.len, 0, 2.25, 0)
  const posts = detail ? 7 : 3
  for (let i = 0; i <= posts; i++) { const u = 0.1 + i * (n.len - 0.2) / posts; panel(white, n, u - 0.08, u + 0.08, 0, 5.8, D1) }
  if (detail) {
    panel(white, n, 0, n.len, 3.9, 4.05, D2)
    for (const [f, h] of [[face([x0, -60.7], [x0, -54.4], [-1, 0]), 5.8], [face([x1, -54.2], [x1, -52.4], [1, 0]), 5.3]] as [Face, number][])
      spread(0, f.len, 1.6, (c) => panel(white, f, c - 0.06, c + 0.06, 0, h, D1))
  }
  // The glazed passage joining it to the front.
  const pass = rect(-24.2, -18.5, -59.8, -54.4)
  courses(pass, 0, [[4.6, green], [4.95, white]])
  hip(green, pass, 4.95, [-21.3, -57.1], [-21.3, -57.1], 5.75)
}

function goodsBuilding(k: North, detail: boolean) {
  const { blue, white, grey, brick, win } = k, g = { win, frame: white }
  // The blue pavilion, in the order of the main front.
  const path: XY[] = [[47.8, -61.2], [47.8, -64.6], [55.2, -64.6], [55.2, -61.2]]
  courses(path, 0, [[PLINTH, grey], [DECK, blue]])
  flat(grey, path, DECK)
  entablature(k, [[47.8, -61.1], path[1], path[2], [55.2, -61.1]])
  const f = face(path[1], path[2])
  for (const u of [0.32, 3.7, f.len - 0.32]) pilaster(k, f, u, detail, u !== 3.7)
  for (const [u0, u1] of [[0.95, 3.2], [4.2, 6.5]]) {
    balusters(k, f, u0, u1, detail)
    window(g, f, (u0 + u1) / 2, 1.75, 4.1, 5.8, detail, 3, 5.3)
    if (detail) panel(white, f, u0 + 0.05, u1 - 0.05, 3.75, 3.87, D1)
  }
  // The brick house behind it: a gable to front and tracks, deep eaves.
  const house = rect(47.8, 55.2, -61.2, -51.9)
  courses(house, 0, [[8.9, brick]])
  const hf = face([47.8, -61.2], [55.2, -61.2], [0, -1]), hb = face([47.8, -51.9], [55.2, -51.9], [0, 1])
  for (const q of [hf, hb]) poly(brick, [on(q, 0, 8.9), on(q, 7.4, 8.9), on(q, 3.7, 9.95)], outOf(q))
  for (const u of [-0.6, 8]) pitch(grey, grey, hf, [u, 8.85], [3.7, 10.1], 0.18, 0.4, -9.7)
  // The rear gable's bare render with its walled-up window.
  panel(white, hb, 1.2, 6.2, 6.3, 8.6)
  arched(brick, hb, 3.7, 1.5, 6.3, 8.1, D2, 6, 0.25)
  arched(white, hb, 3.7, 0.9, 6.5, 7.9, D3, 6, 0.15)
  window(g, hb, 3.7, 1.1, 2.9, 5, detail, 1)
  const hw = face([47.8, -51.9], [47.8, -61.2], [-1, 0])
  spread(0.6, 7.8, 2.4, (c) => window(g, hw, c, 1, 7.6, 8.55, detail, 0))
  // The stair house beside it, white above.
  const stair = rect(55.2, 58.5, -62.9, -58.6)
  courses(stair, 0, [[6.4, brick], [8.75, white]])
  const sf = face([55.2, -62.9], [58.5, -62.9], [0, -1]), sb = face([55.2, -58.6], [58.5, -58.6], [0, 1])
  for (const q of [sf, sb]) poly(white, [on(q, 0, 8.75), on(q, 3.3, 8.75), on(q, 1.65, 9.2)], outOf(q))
  for (const u of [-0.35, 3.65]) pitch(grey, grey, sf, [u, 8.72], [1.65, 9.3], 0.15, 0.35, -4.5)
  window(g, sf, 1.65, 0.8, 7, 8.2, detail, 1)
  // The long shed (Radstation), its ridge nearer the front.
  const x0 = 55.2, x1 = 68.9, s0 = -61.4, s1 = -52, ridge = -57.6
  courses(rect(x0, x1, s0, s1), 0, [[5.6, brick]])
  const e = face([x1, 0], [x1, 1], [1, 0]) // u = s
  poly(brick, [on(e, s0, 5.6), on(e, s0, 6.35), on(e, ridge, 7.42), on(e, s1, 5.6)], [1, 0, 0])
  poly(brick, [at(x0, s0, 5.6), at(x1, s0, 5.6), at(x1, s0, 6.35), at(x0, s0, 6.35)], [0, 1, 0])
  pitch(grey, grey, e, [s0 - 0.55, 6.32], [ridge, 7.58], 0.16, 0.3, x0 - x1 - 0.1)
  pitch(grey, grey, e, [s1 + 0.5, 5.5], [ridge, 7.58], 0.16, 0.3, x0 - x1 - 0.1)
  const sn = face([x0, s0], [x1, s0], [0, -1])
  panel(blue, sn, 6.2, 8.8, 3.1, 5.5)
  for (const u of [4.4, 11.4]) window(g, sn, u, 0.9, 3.7, 4.8, detail, 1)
  if (detail) { panel(grey, sn, 7.46, 7.54, 3.1, 5.5, D2); panel(white, sn, 9.6, 13.2, 5.3, 5.85) }
  // Its loading ramp.
  box(brick, 59, 66.4, -64, s0, 0, 3)
  const ss = face([x0, s1], [x1, s1], [0, 1])
  for (const u of [4, 9.5]) window(g, ss, u, 1.1, 3.4, 4.5, detail, 0)
}

/**
 * A canopy bent across x, higher in the middle than at its sides, the same
 * thickness all over: stations of x with the back and front edge (s). Returns
 * the height of its underside at an x.
 */
function canopy(rim: Part, roof: Part, soffit: Part, at3: [number, number, number][], apex: number, rise: number, thick: number) {
  const mid = (at3[0][0] + at3[at3.length - 1][0]) / 2, half = (at3[at3.length - 1][0] - at3[0][0]) / 2
  const top = (x: number) => apex - rise * ((x - mid) / half) ** 2
  const normal = (x: number, up: number): V3 => {
    const k = 2 * rise * (x - mid) / half ** 2, l = Math.hypot(k, 1)
    return [up * k / l, 0, up / l]
  }
  at3.slice(1).forEach((b, i) => {
    const a = at3[i]
    for (const [drop, up, p] of [[0, 1, roof], [thick, -1, soffit]] as [number, number, Part][]) {
      const q = [at(a[0], a[1], top(a[0]) - drop), at(b[0], b[1], top(b[0]) - drop), at(b[0], b[2], top(b[0]) - drop), at(a[0], a[2], top(a[0]) - drop)]
      const na = normal(a[0], up), nb = normal(b[0], up)
      p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [na, nb, nb])
      p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [na, nb, na])
    }
    for (const [e, dir] of [[1, -1], [2, 1]]) {
      poly(rim, [at(a[0], a[e], top(a[0]) - thick), at(b[0], b[e], top(b[0]) - thick), at(b[0], b[e], top(b[0])), at(a[0], a[e], top(a[0]))],
        [-(b[e] - a[e]) * dir, -(b[0] - a[0]) * dir, 0])
    }
  })
  for (const [q, dir] of [[at3[0], -1], [at3[at3.length - 1], 1]] as [[number, number, number], number][])
    poly(rim, [at(q[0], q[1], top(q[0]) - thick), at(q[0], q[2], top(q[0]) - thick), at(q[0], q[2], top(q[0])), at(q[0], q[1], top(q[0]))], [dir, 0, 0])
  return { top, under: (x: number) => top(x) - thick }
}

// ---------------------------------------------------------------------------
// The south building (2000s).
// ---------------------------------------------------------------------------

type South = Record<'stone' | 'white' | 'grey' | 'sky' | 'win' | 'red', Part>

function southBuilding(k: South, detail: boolean) {
  const { stone, white, grey, sky, win, red } = k
  /** The concave front, from the south-east corner westward. */
  const front: XY[] = [[-2.1, 80.8], [-4.8, 80.1], [-7.9, 79.2], [-11.3, 78.2], [-14, 77.9], [-22.5, 77.6], [-26.5, 77.8], [-29.6, 78.6], [-31.8, 79.2], [-36.2, 80.3]]
  const ring: XY[] = [...front, [-35.9, 72.4], [-35.8, 60.7], [-1.4, 61.1], [-1.4, 72.7]]
  /** The stone's courses, a joint every 0.9 m (every second one built), leaving out a window u0..u1. */
  const joints = (f: Face, top: number, from = 0.9, gap?: [number, number]) => {
    if (!detail) return
    for (let h = from; h < top - 0.3; h += 0.9) for (const [a, b] of gap ? [[0, gap[0]], [gap[1], f.len]] : [[0, f.len]]) if (b - a > 0.1) panel(grey, f, a, b, h - 0.025, h + 0.025, D1)
  }
  // Dark shafts stand in the glass, two by the columns and two further out.
  const shafts = [-27.2, -21.5, -14.9, -9.2]
  // Shops lit downstairs, dark blue mirror glass above, between two stone blocks.
  ring.forEach((a, i) => {
    const b = ring[(i + 1) % ring.length], f = face(a, b), glazed = i > 0 && i < front.length - 2
    const mid: XY = [-18.5, 69]
    if (f.n[0] * (a[0] - mid[0]) + f.n[1] * (a[1] - mid[1]) < 0) f.n = [-f.n[0], -f.n[1]]
    if (!glazed) {
      panel(stone, f, 0, f.len, 0, 8, 0)
      if (i === front.length - 1) joints(f, 8, 0.9, [f.len - 4.2, f.len - 3]) // the slim windows further down
      else if (i === ring.length - 1) joints(f, 8, 0.9, [3, 4.2])
      else if (i < front.length) joints(f, 8)
      return
    }
    panel(win, f, 0, f.len, 0, 2.9, 0)
    panel(sky, f, 0, f.len, 2.9, 7.75, 0)
    panel(grey, f, 0, f.len, 7.75, 8, 0)
    const n = Math.max(1, Math.round(f.len / (detail ? 1.35 : 3)))
    for (let j = 0; j < n; j++) { const u = Math.max(0.05, j * f.len / n); panel(grey, f, u - 0.05, u + 0.05, 0, 7.75, D1) }
    if (detail) for (const x of shafts) if (x < a[0] && x >= b[0]) {
      const u = Math.min(f.len - 0.24, Math.max(0.24, ((a[0] - x) / (a[0] - b[0])) * f.len))
      panel(win, f, u - 0.22, u + 0.22, 4.1, 7.75, D3)
    }
    for (const h of detail ? [1.7, 2.9, 4.1, 5.3, 6.5] : [2.9, 5.3]) panel(grey, f, 0, f.len, h - 0.05, h + 0.05, D2)
  })
  flat(grey, ring, 7.6)
  // The dark rim round the roof, standing up behind the walls.
  const loop = [...ring].reverse(), n0 = loop.length
  const inner = loop.map((q, i): XY => {
    const a = face(loop[(i + n0 - 1) % n0], q).n, b = face(q, loop[(i + 1) % n0]).n, c = 0.35 / (1 + a[0] * b[0] + a[1] * b[1])
    return [q[0] + (a[0] + b[0]) * c, q[1] + (a[1] + b[1]) * c]
  })
  loop.forEach((q, i) => {
    const j = (i + 1) % n0, r = loop[j], f = face(q, r)
    poly(grey, [at(...q, 8), at(...r, 8), at(...inner[j], 8), at(...inner[i], 8)], UP)
    poly(grey, [at(...inner[i], 7.6), at(...inner[j], 7.6), at(...inner[j], 8), at(...inner[i], 8)], [f.n[0], -f.n[1], 0])
  })

  // The stone portal in front of the glass, the doors in it.
  prism(stone, stone, [[-11.4, 77.6], [-11.4, 78.65], [-14, 78.35], [-22.5, 78.05], [-25, 78.15], [-25, 77.4], [-14, 77.3]], 0, 4.6)
  joints(face([-14, 78.35], [-11.4, 78.65], [0, 1]), 4.6)
  joints(face([-25, 78.15], [-22.5, 78.05], [0, 1]), 4.6)
  joints(face([-22.5, 78.05], [-14, 78.35], [0, 1]), 4.6, 3.6)
  const door = face([-21.9, 78.071], [-14.6, 78.329], [0, 1])
  panel(win, door, 0, door.len, 0, 3.1)
  for (let i = 0; i <= 4; i++) { const u = 0.06 + i * (door.len - 0.12) / 4; panel(grey, door, u - 0.06, u + 0.06, 0, 3.1, D2) }
  panel(grey, door, 0, door.len, 2.45, 2.57, D3)

  // Both entrance roofs are bent: high in the middle, drooping to the sides.
  const oval = <T,>(all: T[]) => detail ? all : all.filter((_, i) => i % 2 === 0)
  canopy(white, white, grey, oval([[-24.2, 78, 82], [-22.8, 78, 82.7], [-20.8, 78, 83.4], [-18.3, 78, 83.7], [-15.8, 78, 83.4],
    [-13.8, 78, 82.7], [-12.4, 78, 82]] as [number, number, number][]), 4.95, 0.8, 0.45)
  const roof = canopy(white, white, grey, oval([[-23.05, 66, 82.2], [-22.1, 63.8, 82.7], [-20.3, 62.8, 83.4], [-18.2, 62.5, 83.7], [-16.1, 62.8, 83.4],
    [-14.3, 63.8, 82.7], [-13.35, 66, 82.2]] as [number, number, number][]), 10.65, 0.9, 0.6)
  if (detail) for (const x of [-19.95, -16.45]) for (const s of [68.6, 71.4]) box(grey, x - 0.95, x + 0.95, s - 0.95, s + 0.95, 10.2, 10.85)
  for (const x of [-21.9, -14.5]) {
    if (!detail) { column(grey, x, 81.3, 0.34, 0, roof.under(x) + 0.15, 8); continue }
    // stout up to a collar, slimmer above it, with a head plate under the roof
    column(grey, x, 81.3, 0.34, 0, 8.6, 12)
    column(grey, x, 81.3, 0.24, 8.55, roof.under(x) + 0.15, 12)
    column(grey, x, 81.3, 0.42, roof.under(x) - 0.55, roof.under(x) - 0.35, 12)
    const disk = (r: number): XY[] => Array.from({ length: 12 }, (_, i) => [x + r * Math.cos((i * Math.PI) / 6), 81.3 + r * Math.sin((i * Math.PI) / 6)])
    flat(grey, disk(0.34), 8.6)
    flat(grey, disk(0.42), roof.under(x) - 0.35)
    flat(grey, disk(0.42), roof.under(x) - 0.55, false)
  }
  // The glazed drum, up to the underside of the oval roof.
  const n = detail ? 16 : 10
  const drum: XY[] = Array.from({ length: n }, (_, i) => [-18.2 + 3.8 * Math.cos(2 * i * Math.PI / n), 69.8 + 4.2 * Math.sin(2 * i * Math.PI / n)])
  drum.forEach((a, i) => {
    const b = drum[(i + 1) % n], f = face(a, b, [(a[0] + b[0]) / 2 + 18.2, (a[1] + b[1]) / 2 - 69.8])
    poly(sky, [on(f, 0, 7.6), on(f, f.len, 7.6), on(f, f.len, roof.under(b[0]) + 0.1), on(f, 0, roof.under(a[0]) + 0.1)], outOf(f))
    if (detail) {
      panel(grey, f, 0, 0.12, 7.6, roof.under(a[0]) + 0.05, D1)
      panel(grey, f, 0, f.len, 8.75, 8.85, D2)
    }
  })
  // The DB sign stands on the rim.
  dbSign(red, white, face([-19.2, 77.45], [-17.2, 77.45], [0, 1]), 1, 8.5, 1.3, 0.2, detail, 0)

  // The lower stone blocks and open canopies on both flanks.
  const slim = (f: Face, u: number, h0: number, h1: number) => {
    panel(sky, f, u - 0.6, u + 0.6, h0, h1)
    if (detail) for (const h of [h0 + (h1 - h0) / 3, h0 + (h1 - h0) * 2 / 3]) panel(grey, f, u - 0.6, u + 0.6, h - 0.05, h + 0.05, D2)
  }
  for (const [x0, x1, s0, s1] of [[-38.9, -35.6, 65.7, 72.2], [-1.6, 1.7, 65.8, 72.6]]) {
    prism(stone, grey, rect(x0, x1, s0, s1), 0, 7.3)
    const f = face([x0, s1], [x1, s1], [0, 1]), u = x0 < -20 ? 1.35 : 1.95
    slim(f, u, 0.4, 6.6)
    joints(f, 7.3, 0.9, [u - 0.6, u + 0.6])
    joints(x0 < -20 ? face([x0, s0], [x0, s1], [-1, 0]) : face([x1, s0], [x1, s1], [1, 0]), 7.3)
  }
  slim(face([-35.9, 72.4], [-36.2, 80.3], [-1, 0]), 3.6, 0.4, 6.9)
  slim(face([-1.4, 72.7], [-2.1, 80.8], [1, 0]), 3.6, 0.4, 6.9)
  for (const [r, posts] of [[[[-44.7, 60.6], [-35.7, 60.6], [-35.7, 73.2], [-44.6, 73]], [[-44, 61.6], [-44, 67], [-44, 72.2], [-39.8, 72.4]]],
    [rect(-1.5, 7.4, 61.9, 72.9), [[6.8, 62.6], [6.8, 67.4], [6.8, 72.2]]]] as [XY[], XY[]][]) {
    prism(white, white, r, 3.3, 3.75, grey)
    for (const [x, s] of posts) walls(grey, rect(x - 0.13, x + 0.13, s - 0.13, s + 0.13), 0, 3.4)
  }
  // The plain back.
  const back = face([-35.8, 60.7], [-1.4, 61.1], [0, -1])
  spread(1.5, back.len - 1.5, detail ? 5.2 : 10.4, (c) => { for (const h of detail ? [4.5, 6] : [4.6]) panel(sky, back, c - (detail ? 1.6 : 3.2), c + (detail ? 1.6 : 3.2), h, h + (detail ? 1 : 2.2)) })
}

// ---------------------------------------------------------------------------
// The middle platform: glass hall, brick remnant, shelters.
// ---------------------------------------------------------------------------

type Platforms = Record<'white' | 'grey' | 'brick' | 'cream' | 'win' | 'green', Part>

function middle(k: Platforms, detail: boolean) {
  const { white, grey, brick, cream, win, green } = k
  // The green glass hall under its broad glass roof.
  const glass = rect(-37.5, -18, -11.6, -2.6)
  walls(green, glass, 0, 9.9)
  glass.forEach((a, i) => {
    const f = face(a, glass[(i + 1) % 4], [[0, -1], [1, 0], [0, 1], [-1, 0]][i] as XY)
    const n = Math.round(f.len / (detail ? 1.5 : 4.5))
    for (let j = 0; j <= n; j++) { const u = 0.2 + j * (f.len - 0.4) / n; panel(grey, f, u - 0.08, u + 0.08, 0, 9.85, D1) }
    panel(grey, f, 0.3, f.len - 0.3, 5.5, 5.7, D1)
  })
  const roof: XY[] = [[-42.4, -14.1], [-16.4, -14.1], [-15.4, -10.8], [-15.1, -7], [-15.4, -3.2], [-16.4, 0], [-42.4, 0], [-43.4, -3.2], [-43.7, -7], [-43.4, -10.8]]
  prism(white, green, roof, 9.8, 10.2, grey)
  // Sawtooth rows of glass across it, jutting past both long edges, under four long beams.
  const teeth = detail ? 20 : 9, e = face([0, -14.5], [1, -14.5], [0, -1]) // u = x
  for (let i = 0; i < teeth; i++) {
    const x = -42.2 + i * 25.9 / teeth, w = 25.9 / teeth
    extrude(e, [[x, 10.26], [x + w * 0.85, 10.26], [x + w * 0.85, 10.62]], 0, -14.9, green, green, (q) => q === 1 ? grey : green)
  }
  for (const s of detail ? [-12.4, -8.8, -5.2, -1.6] : [-10.5, -3.6]) box(white, -42.9, -15.8, s - 0.14, s + 0.14, 10.5, 10.78, true)
  for (const x of [-41.6, -16.9]) for (const s of [-13, -1]) walls(grey, rect(x - 0.17, x + 0.17, s - 0.17, s + 0.17), 0, 9.9)

  // The remnant of the 1886 station: red brick with cream fields, parapet walls at both ends.
  const x0 = -13.2, x1 = -3.1, s0 = -15.6, s1 = -2.9
  courses(rect(x0, x1, s0, s1), 0, [[6.1, brick], [6.8, cream], [7.7, brick], [9.3, cream], [9.65, brick], [10.3, cream], [10.7, brick]])
  const e1 = face([x1, s0], [x1, s1], [1, 0]), south = face([x0, s1], [x1, s1], [0, 1]), north = face([x0, s0], [x1, s0], [0, -1])
  const len = e1.len, mid = len / 2
  // The shallow metal roof between them, a gutter along each long side.
  extrude(e1, [[-0.25, 10.55], [-0.25, 10.75], [4, 11.35], [len - 4, 11.35], [len + 0.25, 10.75], [len + 0.25, 10.55]], -0.36, x0 - x1 + 0.36, grey, grey, () => grey)
  const shoulders: XY[] = [[0, 10.7], [0, 10.85], [1.6, 11.45], [len - 1.6, 11.45], [len, 10.85], [len, 10.7]]
  for (const [a, b] of [[0, -0.36], [x0 - x1 + 0.36, x0 - x1]]) extrude(e1, shoulders, a, b, brick, brick, (i) => i === 5 ? undefined : i === 0 || i === 4 ? brick : grey)
  // The round gable with its eye, standing up from the east parapet.
  const gable: XY[] = [], r = 2.2
  for (let i = 0, n = detail ? 10 : 8; i <= n; i++) gable.push([mid + r * Math.cos(Math.PI * i / n), 10 + r * Math.sin(Math.PI * i / n)])
  extrude(e1, gable, 0.1, -0.36, brick, brick, (i) => i === gable.length - 1 ? brick : grey)
  arched(cream, e1, mid, 3.6, 10, 10.02, 0.16, detail ? 10 : 8)
  disc(brick, e1, mid, 10.95, 0.72, 0.22)
  disc(cream, e1, mid, 10.95, 0.45, 0.28, 12)
  // Windows: segmental heads, brick jambs through the cream.
  const upper = (f: Face, c: number, list: number[]) => {
    const w = list.length * 0.95 + 0.35
    panel(brick, f, c - w / 2, c + w / 2, 7.75, 9.6)
    for (const d of list) {
      if (detail) { arched(white, f, c + d, 0.68, 7.95, 9.25, D2, 4, 0.16); arched(win, f, c + d, 0.5, 8.03, 9.18, D3, 4, 0.12) }
      else arched(win, f, c + d, 0.55, 8, 9.2, D2, 4, 0.14)
    }
  }
  const lower = (f: Face, c: number, w = 0.95) => {
    if (detail) { arched(white, f, c, w + 0.2, 2.9, 5, D1, 6, 0.24); arched(win, f, c, w, 3, 4.95, D2, 6, 0.2); panel(white, f, c - 0.05, c + 0.05, 3, 5.1, D3) }
    else arched(win, f, c, w, 3, 5, D1, 4, 0.2)
  }
  upper(e1, mid, [-0.95, 0, 0.95])
  for (const c of [2.5, len - 2.5]) upper(e1, c, [0])
  for (const f of [south, north]) {
    for (const c of [2, 5.05, 8.1]) upper(f, c, [-0.48, 0.48])
    lower(f, 1.6)
    lower(f, 8.5)
    // The paired arches under one brick bow.
    arched(brick, f, 5.05, 3.4, 5.6, 5.75, D1, 8, 1.2)
    for (const c of [4.3, 5.8]) lower(f, c, 1.1)
  }
  // The low pavilion at its east end, with the clock gable over the doors.
  const pav: XY[] = [[-3.1, -13.6], [-0.7, -12.2], [-0.9, -6.4], [-3.1, -4.6]]
  courses(pav, 0, [[5.95, brick], [6.3, cream]])
  hip(grey, [[-3.1, -14], [-0.35, -12.45], [-0.55, -6.15], [-3.1, -4.1]], 6.3, [-3.05, -9.3], [-3.05, -9.3], 7.75)
  const pe = face(pav[1], pav[2], [1, 0]), ps = face(pav[2], pav[3], [1, 1]), pn = face(pav[0], pav[1], [1, -1])
  const bow: XY[] = [[4, 6.2], [1.8, 6.2]]
  for (let i = 0, n = detail ? 10 : 8; i <= n; i++) bow.push([2.9 - 1.1 * Math.cos(Math.PI * i / n), 7.1 + 1.1 * Math.sin(Math.PI * i / n)])
  extrude(pe, bow, 0.05, -1.9, brick, brick, (i) => i === 0 ? undefined : i === 1 || i === bow.length - 1 ? brick : grey)
  clock(white, win, pe, 2.9, 7.1, 0.7, 0.12)
  arched(white, pe, 2.9, 1.7, 0.4, 5.1, D1, 6, 0.25)
  if (detail) for (const u of [2.52, 3.28]) panel(win, pe, u - 0.26, u + 0.26, 3.2, 5, D2)
  for (const f of [ps, pn]) for (const c of detail ? [0.33, 0.7] : [0.5]) lower(f, f.len * c, 0.75)

  // Kiosk, glass shelters and the service building beside the tracks.
  courses(rect(-51.2, -43.8, -11.6, -4.9), 0, [[3, grey], [5, win], [5.7, grey]])
  flat(grey, rect(-51.2, -43.8, -11.6, -4.9), 5.7)
  for (const [q, h] of [[rect(-75.1, -71.4, -10.6, -2.3), 5.1], [rect(22.7, 25.8, -12.1, -6.3), 5.3]] as [XY[], number][]) {
    walls(green, q, 0, h - 0.25)
    prism(grey, grey, q.map(([x, s], i): XY => [x + (i === 0 || i === 3 ? -0.2 : 0.2), s + (i < 2 ? -0.2 : 0.2)]), h - 0.25, h, grey)
  }
  prism(brick, grey, rect(-10.7, -1.5, 35, 39.5), 0, 5.65)
}

// ---------------------------------------------------------------------------
// Platform roofs: a shallow V on a single row of steel.
// ---------------------------------------------------------------------------

/** Stations along a roof: x, north edge, south edge. Each roof is one closed solid. */
type Roof = { at: [number, number, number][]; edge: number; centre?: number }

const ROOFS: Roof[] = [
  // Platform 1/2.
  { at: [[-108.6, -36.1, -29.1], [-42.8, -35.6, -27.5], [27.4, -35.3, -28.3]], edge: 7.15 },
  // North side of the main platform, stepped round the glass hall and the remnant.
  { at: [[-108.9, -21.1, -14.1], [-44.1, -20.6, -13]], edge: 7.2, centre: -17.5 },
  { at: [[-44.1, -20.6, -15], [-17.2, -20.45, -15]], edge: 7.2, centre: -17.5 },
  { at: [[-17.2, -20.45, -16.4], [3, -20.55, -16.5]], edge: 7.2, centre: -17.5 },
  { at: [[3, -20.55, -13.5], [83.5, -21, -13.3]], edge: 7.2, centre: -17.5 },
  // South side of the main platform, wider at its east end.
  { at: [[-136.3, -0.1, 8.4], [-94.7, -1.4, 7.4], [-50.5, -0.6, 7.5], [28.7, -0.6, 7.3]], edge: 6.9 },
  { at: [[28.7, -7.1, 7.2], [83.4, -6.3, 7.1]], edge: 6.9 },
  { at: [[-136.3, 15.8, 24.5], [-103.6, 13.9, 23.3], [-70.3, 13.7, 22.2], [-3.7, 13.7, 21.5]], edge: 6.85 },
  { at: [[-135.4, 33.9, 42.3], [-11, 31.9, 40.5]], edge: 7.05 },
  // Short roofs beyond the bare frames (OSM way/788935725-729).
  { at: [[147.5, -5.2, 2.5], [157.5, -5.2, 2.5]], edge: 6.9 },
  { at: [[147.9, -20.3, -12.7], [157.6, -20.3, -12.7]], edge: 7.2 },
  { at: [[-189, 36.2, 43.1], [-183, 36, 42.8]], edge: 7.05 },
  { at: [[-190.4, 21.4, 29], [-183, 20.6, 28.2]], edge: 6.85 },
  { at: [[-179.8, 3.4, 11.8], [-172.3, 2.9, 11.4]], edge: 6.9 },
]

const DIP = 0.55, THICK = 0.4

function platformRoof(k: Platforms, r: Roof, detail: boolean) {
  const { white, grey, win } = k
  const mid = (n: number, s: number) => r.centre ?? (n + s) / 2
  const he = r.edge, hc = r.edge - DIP
  const from = r.at[0][0], to = r.at[r.at.length - 1][0]
  for (let i = 0; i < r.at.length - 1; i++) {
    const [x0, n0, s0] = r.at[i], [x1, n1, s1] = r.at[i + 1], c0 = mid(n0, s0), c1 = mid(n1, s1)
    for (const [e0, e1, dir] of [[n0, n1, -1], [s0, s1, 1]]) {
      // White sheeting down to the dark gutter along the middle.
      const t0 = 0.45 / Math.abs(e0 - c0), t1 = 0.45 / Math.abs(e1 - c1)
      const a0 = c0 + (e0 - c0) * t0, a1 = c1 + (e1 - c1) * t1
      poly(white, [at(x0, e0, he), at(x1, e1, he), at(x1, a1, hc + DIP * t1), at(x0, a0, hc + DIP * t0)], UP)
      poly(grey, [at(x0, a0, hc + DIP * t0), at(x1, a1, hc + DIP * t1), at(x1, c1, hc), at(x0, c0, hc)], UP)
      poly(grey, [at(x0, e0, he - THICK), at(x1, e1, he - THICK), at(x1, c1, hc - THICK), at(x0, c0, hc - THICK)], DOWN)
      poly(grey, [at(x0, e0, he - THICK), at(x1, e1, he - THICK), at(x1, e1, he), at(x0, e0, he)], [0, -dir, 0])
    }
    // The beam under the middle, with the platform lights along its sides.
    const b0 = x0 + (i ? 0 : 0.5), b1 = x1 - (i < r.at.length - 2 ? 0 : 0.5), top = hc - THICK + 0.02, low = hc - THICK - 0.4
    const cx = (x: number) => c0 + (c1 - c0) * (x - x0) / (x1 - x0)
    for (const d of [-0.25, 0.25]) {
      poly(grey, [at(b0, cx(b0) + d, low), at(b1, cx(b1) + d, low), at(b1, cx(b1) + d, top), at(b0, cx(b0) + d, top)], [0, -d, 0])
      const q = d + Math.sign(d) * 0.06
      poly(win, [at(b0 + 0.3, cx(b0 + 0.3) + q, low + 0.1), at(b1 - 0.3, cx(b1 - 0.3) + q, low + 0.1), at(b1 - 0.3, cx(b1 - 0.3) + q, low + 0.3), at(b0 + 0.3, cx(b0 + 0.3) + q, low + 0.3)], [0, -d, 0])
    }
    poly(grey, [at(b0, cx(b0) - 0.25, low), at(b1, cx(b1) - 0.25, low), at(b1, cx(b1) + 0.25, low), at(b0, cx(b0) + 0.25, low)], DOWN)
    if (!i) poly(grey, [at(b0, cx(b0) - 0.25, low), at(b0, cx(b0) + 0.25, low), at(b0, cx(b0) + 0.25, top), at(b0, cx(b0) - 0.25, top)], [-1, 0, 0])
    if (i === r.at.length - 2) poly(grey, [at(b1, cx(b1) - 0.25, low), at(b1, cx(b1) + 0.25, low), at(b1, cx(b1) + 0.25, top), at(b1, cx(b1) - 0.25, top)], [1, 0, 0])
  }
  for (const [i, dir] of [[0, -1], [r.at.length - 1, 1]]) {
    const [x, n, s] = r.at[i], c = mid(n, s)
    for (const e of [n, s]) poly(grey, [at(x, e, he - THICK), at(x, c, hc - THICK), at(x, c, hc), at(x, e, he)], [dir, 0, 0])
  }
  const section = (x: number): [number, number, number] => {
    const i = Math.max(1, r.at.findIndex((q) => q[0] >= x)), a = r.at[i - 1], b = r.at[i], t = (x - a[0]) / (b[0] - a[0])
    const n = a[1] + (b[1] - a[1]) * t, s = a[2] + (b[2] - a[2]) * t
    // Between two stations the drawn centre runs straight, like the edges.
    return [mid(a[1], a[2]) * (1 - t) + mid(b[1], b[2]) * t, n, s]
  }
  // Posts: pairs close together, one broader one from afar.
  const n = Math.max(1, Math.round((to - from - 5) / (detail ? 12 : 16)))
  for (let j = 0; j <= n; j++) {
    const x = from + 2.5 + (to - from - 5) * j / n, [c] = section(x)
    for (const dx of detail ? [-0.45, 0.45] : [0]) {
      const w = detail ? 0.13 : 0.22
      walls(grey, rect(x + dx - w, x + dx + w, c - 0.19, c + 0.19), 0, hc - THICK - 0.38)
    }
  }
  if (!detail) return
  // Cantilever arms under the sheeting.
  const arms = Math.max(1, Math.round((to - from - 2) / 6))
  for (let j = 0; j <= arms; j++) {
    const x = from + 1 + (to - from - 2) * j / arms, [c, sn, ss] = section(x)
    for (const e of [sn, ss]) arm(grey, x, c, e + Math.sign(c - e) * 0.3, hc - THICK + 0.02, he - THICK, false)
  }
  // Pairs of small roof lights.
  for (const x of [-123, -98, -66, 53]) {
    if (x < from + 3 || x > to - 3) continue
    const [c, sn, ss] = section(x)
    for (const [s, e] of [[c - 1.45, sn], [c + 0.65, ss]]) {
      const lift = (q: number) => hc + DIP * Math.abs(q - c) / Math.abs(e - c) + 0.24
      poly(grey, [at(x - 0.6, s, lift(s)), at(x + 0.6, s, lift(s)), at(x + 0.6, s + 0.8, lift(s + 0.8)), at(x - 0.6, s + 0.8, lift(s + 0.8))], UP)
    }
  }
}

/** A tapered cantilever from the column line out to the edge; `open` closes the top of one that carries no roof. */
function arm(p: Part, x: number, c: number, e: number, hc: number, he: number, open: boolean) {
  const dir = Math.sign(e - c), drop = open ? 0.5 : 0.36
  const a = (dx: number) => [at(x + dx, c, hc - drop), at(x + dx, e, he - 0.14), at(x + dx, e, he), at(x + dx, c, hc)]
  const l = a(-0.08), r = a(0.08)
  poly(p, l, [-1, 0, 0])
  poly(p, r, [1, 0, 0])
  poly(p, [l[0], l[1], r[1], r[0]], [0, dir * 0.2, -1])
  poly(p, [l[1], l[2], r[2], r[1]], [0, -dir, 0])
  if (open) poly(p, [l[2], l[3], r[3], r[2]], UP)
}

/** Columns and arms standing bare where the platforms run on: x0, x1, centre at each, roof height. */
const FRAMES: [number, number, number, number, number][] = [
  [-160, -114, -32.5, -32.6, 7.15],
  [88, 144, -17.1, -16.5, 7.2], [161, 197, -16.5, -16.3, 7.2],
  [88, 144, 0.4, -1.3, 6.9],
  [-168.5, -140, 6.9, 4.3, 6.9], [-191, -183, 8.3, 7.7, 6.9],
  [-179.5, -140, 24.7, 20.4, 6.85],
  [-179.5, -139, 39.5, 38.4, 7.05],
]

function bareFrames({ grey }: Platforms) {
  for (const [x0, x1, c0, c1, edge] of FRAMES) {
    const n = Math.round((x1 - x0) / 8)
    for (let i = 0; i <= n; i++) {
      const x = x0 + (x1 - x0) * i / n, c = c0 + (c1 - c0) * i / n
      box(grey, x - 0.16, x + 0.16, c - 0.18, c + 0.18, 0, edge - DIP + 0.05)
      for (const d of [-3.2, 3.2]) arm(grey, x, c, c + d, edge - DIP, edge, true)
    }
  }
}

// ---------------------------------------------------------------------------

const WHITE = { ...finish('rhbf-white', 0xeeebe4), floodlight: lit }, BRICK = finish('rhbf-brick', 0xb9674f)
const GREEN = { ...finish('glass-rhbf-green', 0x5a9a7e, 0.3), floodlight: lit }

/** Draws one model at both levels of detail. */
function build<K extends string>(name: string, id: string, origin: readonly [number, number, number], osm: string, height: number, materials: Record<K, MaterialSpec>,
  draw: (k: Record<K, Part>, detail: boolean) => void) {
  for (const detail of [false, true]) {
    O = origin
    LIT.length = 0
    const keys = Object.keys(materials) as K[], k = Object.fromEntries(keys.map((q) => [q, new Part()])) as Record<K, Part>
    draw(k, detail)
    const layers = keys.map((q) => ({ part: k[q], material: materials[q] }))
    const used = layers.filter((l) => l.part.triangles > 0)
    closeUp(used, roomFor(used.reduce((s, l) => s + l.part.triangles, 0), detail ? 40000 : 5000, writeGlb(name, used).length, detail ? 1_500_000 : 245_000))
    writeModel(name, id, layers, { bearing: 49, osm, height }, detail ? 40000 : 5000, detail ? `${id}.detail` : id)
  }
}

build('Rostock Hauptbahnhof', 'rostock-hauptbahnhof', ORIGIN.north, 'way/236880508', 15.75,
  { blue: finish('rhbf-sky-blue', 0xaecbea), white: WHITE, grey: PALETTE.roof, brick: { ...BRICK, floodlight: lit }, win: PALETTE.window, green: GREEN },
  (k, detail) => { northFront(k, detail); northHall(k, detail); liftHall(k, detail); goodsBuilding(k, detail) })
build('Rostock Hauptbahnhof, Bahnsteighallen', 'rostock-hauptbahnhof-bahnsteige', ORIGIN.platforms, 'way/341788132', 10.6,
  { white: WHITE, grey: PALETTE.roof, brick: BRICK, cream: finish('rhbf-cream', 0xeadcae), win: PALETTE.window, green: GREEN },
  (k, detail) => { middle(k, detail); for (const r of ROOFS) platformRoof(k, r, detail); if (detail) bareFrames(k) })
build('Rostock Hauptbahnhof, Empfangsgebäude Süd', 'rostock-hauptbahnhof-sued', ORIGIN.south, 'way/33896805', 10.65,
  { stone: finish('rhbf-pink-stone', 0xe3c1b2), white: WHITE, grey: PALETTE.roof, sky: finish('glass-rhbf-blue', 0x6f98ba, 0.3), win: PALETTE.window, red: { ...finish('rhbf-db-red', 0xcf4a3f), floodlight: lit } },
  southBuilding)
