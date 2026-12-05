/**
 * Puerta de Europa (Torres KIO), Plaza de Castilla, Madrid: original
 * procedural geometry, CC0-1.0. Two models, one per tower:
 *   models/madrid-puerta-de-europa-este.glb (+ .detail.glb)
 *   models/madrid-puerta-de-europa-oeste.glb (+ .detail.glb)
 * bun generators/madrid-puerta-de-europa.ts
 *
 * Philip Johnson and John Burgee, 1996; two towers of 114.7 m, 27 levels,
 * leaning 15 degrees towards each other across the Paseo de la Castellana.
 * They stand apart, so each is its own model with its own anchor.
 *
 * Identity, in order (with the photo that shows it):
 *  1. the lean: each tower a square prism sheared 15 degrees towards the
 *     other, the overhanging face hanging over the street (bjaglin 475803091
 *     and 475792348);
 *  2. the bold silver grid on dark glass: a frame at every edge, two bays
 *     across each face split by a central vertical, and five rows, the
 *     verticals on the side faces leaning with the tower (bjaglin, both);
 *  3. the red cross in each cell of the grid, splitting it in four
 *     (bjaglin 475803091), 0.8 m wide in the low model so it reads;
 *  4. the flat top with its parapet.
 *
 * Frame: built turned to the plan, BEARING 11.55 (the squares' sides in OSM,
 * parallel to the Castellana): x east-south-east, across the street; y
 * north-north-east, along it; z up; metres. Each tower's origin is the
 * centre of its ground-floor square, so the anchor is where it stands; the
 * top is shifted over the street by tan(15 deg) per metre.
 *
 * Evidence
 * - OSM (ODbL): way/11103227 (Puerta de Europa Este, 114.7 m, 27 levels) and
 *   way/965429323 (Oeste, the same), each the outline of the whole leaning
 *   tower on the ground, and their floor-by-floor parts
 *   (way/965415385.. and way/965429302..) with min_height and height. The
 *   floors are squares of 35.7 m; Oeste's ground floor
 *   (-42.4, 27.0)..(-7.6, 19.9) metres from its outline's vertex mean
 *   (40.4669742, -3.6898120); Este's from the outline's east edge.
 * - Published: 114 m, 26 floors, inclination 15 degrees, Johnson/Burgee,
 *   1989-1996 (CTBUH; Wikipedia could not be reached from this session).
 *   OSM's floor parts give 15.1 degrees for Este and 13.4 for Oeste; the
 *   towers are identical by design, so both use the published 15.
 * - Photos (Flickr via Openverse, EVIDENCE): "Puerta de Europa @ Madrid",
 *   bjaglin, CC BY 2.0, https://www.flickr.com/photos/38074325@N00/475803091
 *   and /475792348 : both towers from Plaza de Castilla, square on to their
 *   leaning faces; the grid, the red lines, the dark glass, the top.
 *   No look-only source, no commercial imagery, no 3D tiles, no lidar.
 *
 * Numbers: plan and height from OSM (measured); lean published. Estimated
 * from the photos: the grid (two bays, five rows of 22.7 m; the red
 * crosses at the cells' middles), the frame members 1.1 m wide, the parapet 1.2 m.
 * Left out: the companies' logos on the tops, the helipad.
 *
 * Doubts: only the faces towards Plaza de Castilla (south) and the leaning
 * faces are photographed; the north faces are drawn the same.
 *
 * Night: the office glass glows (`window`); the frame is unlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { saveLods, type Layer } from './madrid-torre-moeve'

const BEARING = 11.55
const A = 17.85, H = 114.7, PARAPET = 1.2
const T = Math.tan((15 * Math.PI) / 180)
const ROWS = 5, BAYS = 2, MEMBER = 1.1

type Face = { P: (s: number, z: number, out?: number) => V3; L: number; n: V3 }

/** The four faces of a tower leaning towards +x (lean > 0) or -x, counter-clockwise from the south. */
function faces(lean: number): Face[] {
  const nx = 1 / Math.hypot(1, lean) // normal of the leaning faces, tilted
  const nFront: V3 = [nx, 0, -lean * nx], nBack: V3 = [-nx, 0, lean * nx]
  const mk = (base: (s: number) => [number, number], n: V3): Face => ({
    L: 2 * A, n,
    P: (s, z, out = 0) => { const [x, y] = base(s); return [x + lean * z + n[0] * out, y + n[1] * out, z + n[2] * out] },
  })
  return [
    mk((s) => [-A + s, -A], [0, -1, 0]), // south
    mk((s) => [A, -A + s], nFront), // east
    mk((s) => [A - s, A], [0, 1, 0]), // north
    mk((s) => [-A, A - s], nBack), // west
  ]
}
function quadOn(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, out: number) {
  p.quad(f.P(s0, z0, out), f.P(s1, z0, out), f.P(s1, z1, out), f.P(s0, z1, out))
}
/** A frame member standing `d` proud of the face, with its two long sides. */
function member(p: Part, f: Face, s0: number, s1: number, z0: number, z1: number, d: number) {
  quadOn(p, f, s0, s1, z0, z1, d)
  p.quad(f.P(s0, z0, 0), f.P(s0, z0, d), f.P(s0, z1, d), f.P(s0, z1, 0))
  p.quad(f.P(s1, z0, d), f.P(s1, z0, 0), f.P(s1, z1, 0), f.P(s1, z1, d))
  p.quad(f.P(s0, z1, 0), f.P(s0, z1, d), f.P(s1, z1, d), f.P(s1, z1, 0))
  p.quad(f.P(s1, z0, 0), f.P(s1, z0, d), f.P(s0, z0, d), f.P(s0, z0, 0))
}

function build(lean: number, detail: boolean): Layer[] {
  const frame = new Part(), glass = new Part(), roof = new Part(), red = new Part(), lobby = new Part()
  const F = faces(lean)
  const top = H - PARAPET, rowH = top / ROWS, bay = (2 * A) / BAYS, m = MEMBER / 2
  for (const f of F) {
    // the glass wall itself, set just behind the grid: one panel per cell
    for (let r = 0; r < ROWS; r++) for (let b = 0; b < BAYS; b++) {
      const s0 = b * bay + m, s1 = (b + 1) * bay - m, z0 = r * rowH + m, z1 = (r + 1) * rowH - m
      if (r === 0) { quadOn(lobby, f, s0, s1, 0, 5, 0); quadOn(glass, f, s0, s1, 5, z1, 0) }
      else quadOn(glass, f, s0, s1, z0, z1, 0)
      if (r > 0) {
        // the red cross in each panel
        const sc = (s0 + s1) / 2, zc = (z0 + z1) / 2, w = detail ? 0.25 : 0.4
        quadOn(red, f, sc - w, sc + w, z0, z1, 0.06)
        quadOn(red, f, s0, s1, zc - w, zc + w, 0.06)
      }
    }
    // verticals: the corners take half a member on each face, the bays a full one
    for (let b = 0; b <= BAYS; b++) {
      const s = b * bay
      member(frame, f, Math.max(0, s - m), Math.min(2 * A, s + m), 0, H, 0.35)
    }
    // horizontals
    for (let r = 1; r < ROWS; r++) member(frame, f, m, 2 * A - m, r * rowH - m, r * rowH + m, 0.3)
    // the parapet band round the top
    quadOn(frame, f, 0, 2 * A, top, H, 0.35)
  }
  // the roof, sunk behind the parapet; the parapet's top and inner faces
  const c = (x: number, y: number, z: number): V3 => [x + lean * z, y, z]
  const i = A - 0.6
  roof.quad(c(-i, -i, top), c(i, -i, top), c(i, i, top), c(-i, i, top))
  const ring = (k: number, z: number): V3[] => [c(-k, -k, z), c(k, -k, z), c(k, k, z), c(-k, k, z)]
  const o = ring(A, H), n = ring(i, H), lo = ring(i, top)
  for (let q = 0; q < 4; q++) {
    const r = (q + 1) % 4
    frame.quad(o[q], o[r], n[r], n[q])
    frame.quad(n[q], n[r], lo[r], lo[q])
  }
  // the underside of the overhang is a face too: close the base square
  roof.quad(c(-A, A, 0), c(A, A, 0), c(A, -A, 0), c(-A, -A, 0))
  return [
    { part: frame, material: finish('kio-frame', 0xd3d7da) },
    { part: glass, material: { ...PALETTE.window, color: 0x4f5e6d } },
    { part: roof, material: PALETTE.roof },
    { part: red, material: finish('kio-red', 0xc0584c) },
    { part: lobby, material: PALETTE.entrance },
  ]
}

// Oeste stands west of the Castellana and leans east (+x); Este leans west.
const KX = 111320 * Math.cos((40.4668 * Math.PI) / 180), KY = 110574
/** A point given in east/north metres from an origin, as [lat, lng]. */
const ll = (lat: number, lng: number, e: number, n: number) => [lat + n / KY, lng + e / KX]

if (import.meta.main) {
  // Oeste: the centre of its ground-floor square, from OSM's floor 0 part
  const oeste = ll(40.4669742, -3.689812, -28.65, 5.9)
  // Este: the ground floor's east edge (27.6,-23.9)-(34.6,11.2) in metres from
  // its outline's vertex mean, moved half a square inward (west-north-west)
  const este = ll(40.4667219, -3.688236, 31.1 - A * 0.98, -6.35 + A * 0.196)
  console.log('oeste anchor', oeste.map((v) => v.toFixed(7)).join(', '), ' este anchor', este.map((v) => v.toFixed(7)).join(', '))
  await saveLods('madrid-puerta-de-europa-oeste', 'Puerta de Europa (Oeste)', { anchor: oeste, bearing: BEARING, height: H }, build(T, false), null)
  await saveLods('madrid-puerta-de-europa-este', 'Puerta de Europa (Este)', { anchor: este, bearing: BEARING, height: H }, build(-T, false), null)
}
