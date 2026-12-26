/**
 * Colonia-Haus (AXA-Hochhaus), An der Schanz 2, Köln-Riehl: Henrik Busch, 1970-73.
 * Four concrete wings of balconies round a white core, with the lift shaft standing free
 * in front of the Rhine side, on a podium with a car park and a kindergarten.
 *
 * Frame: x east, y north of the building (16 degrees clockwise of true north), z up, metres.
 *
 * MEASURED (OSM plan, NRW surface model, bare earth and orthophoto, heights over the street at 46.0 m a.s.l.):
 *   the whole plan with its two end slots and side recesses; tower roof 120.7, core and shaft 136.3 with its
 *   sunken roof patch 133.6, roof houses 123 to 124, podium deck 5.3, middle deck 8.0, car park deck 9.1,
 *   kindergarten 12.9, south pavilion 7. The published 147 m (155 m with aerials) does not fit the
 *   surface model or OSM (136.5 m); the measured height is used.
 * COUNTED on photos c2, a4 and c6: 38 balcony bands and the crown's own band; storey height 2.75 m follows from
 *   them and the roof. Balcony glass, partitions, window rhythm, joints, core window strips and letters are read
 *   from the same photos to about 0.2 m.
 * ESTIMATED: parapet 122.0 (surface model edges 121.5 to 122.5), balcony depth 1.7 (OSM steps), aerials 5.7 m
 *   (photo c2), car park bands (photo a3), entrance canopy heights (OSM) and look (photo b4).
 * INVENTED: which flats are lit; the podium's river front below its fascia, the middle deck's walls, the
 *   pavilion's window band, the canopy's post spacing. The base storeys behind the canopy are only partly seen.
 * LIFT 0.35: the drawn terrain lies 0.2 to 0.6 m over its lowest point round the building, so everything but
 *   the wall feet stands 0.35 m higher.
 * LEFT OUT: the cranes, scaffold and lifts of the balcony repair (since 2023), awnings, lawn and playground
 *   on the decks, the yellow stripe on the car park, the red obstruction lights.
 * The COLONIA HAUS letters over the entrance are drawn dark; the real ones are blue.
 * NIGHT: photo n1 shows the AXA letters lit blue and about a quarter of the flats lit.
 *
 * Sources: OpenStreetMap way/1371910972 and parts (ODbL); Geobasis NRW, dl-de/zero-2-0
 * (https://www.wcs.nrw.de/geobasis/wcs_nw_dom, https://www.wcs.nrw.de/geobasis/wcs_nw_dgm,
 * https://www.wms.nrw.de/geobasis/wms_nw_dop); https://de.wikipedia.org/wiki/Colonia-Haus (dates, storeys).
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 *   a2 2022_Colonia-Haus,_Köln_(2).jpg, Chris06, CC BY-SA 4.0 (north-east)
 *   a3 2022_Colonia-Haus,_Köln_(4).jpg, Chris06, CC BY-SA 4.0 (north-east, with the car park)
 *   a4 Colonia-Haus_mit_Baukräne-41021.jpg, Raimond Spekking, CC BY-SA 4.0 (east)
 *   c1 Colonia-Haus_mit_Baukräne-41282.jpg, Raimond Spekking, CC BY-SA 4.0 (east, balconies)
 *   c2 Colonia-Haus_bei_Hochwasser.JPG, Rolf Heinrich, Köln, CC BY 3.0 (south)
 *   c6 Colonia-Haus_mit_Baukräne-48971.jpg, Raimond Spekking, CC BY-SA 4.0 (north-west)
 *   b4 04.08.17_AdS_2_CGN_Eingang.jpg, Juenemann Colo, CC BY-SA 3.0 (entrance, 2004)
 *   n1 LIGHT_IT_UP!_-_Kölner_Rheinufer_wird_zur_Gamescom_2018_illuminiert-7276.jpg, Raimond Spekking, CC BY-SA 4.0 (night)
 * Look-only: none.
 */
import { Part, writeGlb, cross, sub, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { lettering } from './block-letters'
import { closeUp, roomFor } from './close-backs'

const ID = 'cologne-colonia-haus'
type P2 = [number, number]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

/** A flat convex polygon turned to face `n`. */
function face(p: Part, q: V3[], n: V3) {
  for (let k = 1; k + 1 < q.length; k++) {
    const c = cross(sub(q[k], q[0]), sub(q[k + 1], q[0]))
    if (Math.hypot(...c) < 1e-5) continue
    if (dot(c, n) < 0) p.tri(q[0], q[k + 1], q[k]); else p.tri(q[0], q[k], q[k + 1])
  }
}
/** A box with chosen faces: w e s n (sides), t b (top, bottom). */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, f = 'wesntb') {
  if (f.includes('w')) face(p, [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], [-1, 0, 0])
  if (f.includes('e')) face(p, [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], [1, 0, 0])
  if (f.includes('s')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], [0, -1, 0])
  if (f.includes('n')) face(p, [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], [0, 1, 0])
  if (f.includes('t')) face(p, [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], UP)
  if (f.includes('b')) face(p, [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], DOWN)
}
/** An upright side over a → b, outside on the right. */
const side = (p: Part, a: P2, b: P2, z0: number, z1: number) => face(p, [[...a, z0], [...b, z0], [...b, z1], [...a, z1]], [b[1] - a[1], a[0] - b[0], 0])

// ── Plan and heights ──
const X0 = -11.8, X1 = 11.1, Y0 = -22.5, Y1 = 23.35, SW = -1.8, SE = 1.1, CS = -3.8, CN = 4.6
const LIFT = 0.35, P = 2.75, B0 = 9.4, N = 39, H = 1.35, D = 1.7
const CROWN = B0 + (N - 1) * P, HEAD = 117, TOP = 122, ROOF = 120.7, CORE = 136.3
const floor = (k: number) => B0 + k * P

function build(hi: boolean): { part: Part; material: MaterialSpec }[] {
  const conc = new Part(), white = new Part(), dark = new Part(), glass = new Part(), lit = new Part(), neon = new Part()
  let seed = 90210
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const pane = () => (rnd() < 0.24 ? lit : glass)

  /** One wing in its own frame: a = metres in from the long front, b = metres in from the end front. */
  function wing(sx: number, sy: number) {
    const LB = sy > 0 ? Y1 - CN : CS - Y0, LA = 10, PB = LB - 0.6, PA = LA - 0.6
    const T = (a: number, b: number, z: number): V3 => [sx < 0 ? X0 + a : X1 - a, sy > 0 ? Y1 - b : Y0 + b, z]
    const V = (a: number, b: number, z = 0): V3 => [sx < 0 ? a : -a, sy > 0 ? -b : b, z]
    const f4 = (p: Part, q: V3[], n: V3) => face(p, q.map((v) => T(...v)), V(...n))
    /** Rectangle on a plane of constant a (facing a-, the long front) or b (facing b-, the end front). */
    const long = (p: Part, a: number, b0: number, b1: number, z0: number, z1: number, s = -1) => f4(p, [[a, b0, z0], [a, b1, z0], [a, b1, z1], [a, b0, z1]], [s, 0, 0])
    const end = (p: Part, b: number, a0: number, a1: number, z0: number, z1: number, s = -1) => f4(p, [[a0, b, z0], [a1, b, z0], [a1, b, z1], [a0, b, z1]], [0, s, 0])
    const flat = (p: Part, a0: number, a1: number, b0: number, b1: number, z: number, s = 1) => f4(p, [[a0, b0, z], [a1, b0, z], [a1, b1, z], [a0, b1, z]], [0, 0, s])
    /** The front along one side: `l` true for the long front. (s along it, i in from it) */
    const put = (l: boolean) => (p: Part, s0: number, s1: number, z0: number, z1: number, i = 0, n = -1) => (l ? long(p, i, s0, s1, z0, z1, n) : end(p, i, s0, s1, z0, z1, n))
    const lay = (l: boolean) => (p: Part, s0: number, s1: number, i0: number, i1: number, z: number, n = 1) => (l ? flat(p, i0, i1, s0, s1, z, n) : flat(p, s0, s1, i0, i1, z, n))
    const jamb = (l: boolean) => (p: Part, s: number, i0: number, i1: number, z0: number, z1: number, n: number) => (l ? end(p, s, i0, i1, z0, z1, n) : long(p, s, i0, i1, z0, z1, n))

    // the piers at the slot and at the recess, from the ground to the crown
    end(conc, 0, PA, LA, 0, HEAD); long(conc, LA, 0, LB - 12.6, 0, TOP, 1); long(conc, LA, LB - 12.6, LB, 0, ROOF, 1); long(conc, PA, 0, D, 0, HEAD)
    long(conc, 0, PB, LB, 0, HEAD); end(conc, LB, 0, LA, 0, TOP, 1); end(conc, PB, 0, D, 0, HEAD)

    // the set-back flat fronts: panes and dark panels in one plane, white bars standing 9 cm before them
    const LW: [number, number, number][] = [[D, 3.5, 0], [3.5, 5.2, 1], [5.2, 6.9, 0], [6.9, 9.8, 1], [9.8, 11.1, 0], [11.1, 13.6, 1], [13.6, 15.2, 0], [15.2, PB, 1]]
    const EW: [number, number, number][] = [[D, 4.1, 0], [4.1, 6.5, 1], [6.5, 8.1, 0], [8.1, PA, 1]]
    const step = hi ? 1 : 10
    for (const [segs, l] of [[LW, true], [EW, false]] as const) for (const [s0, s1, w] of segs) {
      if (!w) { put(l)(dark, s0, s1, B0, HEAD, D); continue }
      for (let k = 0; k < N; k += step) put(l)(pane(), s0, s1, floor(k), k + step >= N ? HEAD : floor(k + step), D)
      if (hi) for (const s of [s0, (s0 + s1) / 2, s1]) if (s > D + 0.1 && s < (l ? PB : PA) - 0.05) {
        const m = 0.07, i = D - 0.09
        put(l)(white, s - m, s + m, B0, HEAD, i); jamb(l)(white, s - m, i, D, B0, HEAD, -1); jamb(l)(white, s + m, i, D, B0, HEAD, 1)
      }
    }
    // the screen between two flats
    if (hi) { const m = 0.07; for (const n of [-1, 1]) end(dark, 11 + n * m, 0.35, D, B0, HEAD, n); long(dark, 0.35, 11 - m, 11 + m, B0, HEAD) }
    if (hi) for (const [a, b] of [[0.4, D + 0.17], [D + 0.17, 0.4]]) { const m = 0.06; long(white, a - m, b - m, b + m, B0, HEAD); long(white, a + m, b - m, b + m, B0, HEAD, 1); end(white, b - m, a - m, a + m, B0, HEAD); end(white, b + m, a - m, a + m, B0, HEAD, 1) }

    // the balcony bands, solid with glazed stretches under a rail
    for (let k = 0; k < N; k++) {
      const z = floor(k), last = k === N - 1, R = 0.22
      const fronts: [boolean, number, [number, number][]][] = [[true, PB, last || !hi ? [] : [[2, 6.2], [14.8, PB]]], [false, PA, [[3.7, PA]]]]
      for (const [l, L, open] of fronts) {
        let s = 0
        for (const [e0, o1] of open) {
          const o0 = hi ? e0 : o1 - (o1 - e0) * 0.6
          put(l)(conc, s, o0, z, z + H)
          if (hi) {
            put(l)(conc, o0, o1, z, z + 0.45)
            const i = 0.12
            put(l)(conc, o0, o1, z + H - 0.16, z + H); put(l)(glass, o0, o1, z + 0.45, z + H - 0.16, i)
            lay(l)(conc, o0, o1, 0, i, z + 0.45); lay(l)(conc, o0, o1, 0, i, z + H - 0.16, -1)
            jamb(l)(conc, o0, 0, i, z + 0.45, z + H - 0.16, 1); if (o1 < L - 0.1) jamb(l)(conc, o1, 0, i, z + 0.45, z + H - 0.16, -1)
          } else put(l)(glass, o0, o1, z, z + H)
          s = o1
        }
        if (s < L - 0.01) put(l)(conc, s, L, z, z + H)
      }
      flat(conc, 0, D, 0, PB, z, -1); flat(conc, D, PA, 0, D, z, -1)
      if (hi) {
        flat(conc, 0, R, 0, PB, z + H); flat(conc, R, PA, 0, R, z + H)
        long(conc, R, R, PB, z + 0.3, z + H, 1); end(conc, R, R, PA, z + 0.3, z + H, 1)
        flat(conc, R, D, R, PB, z + 0.3); flat(conc, D, PA, R, D, z + 0.3)
      } else { flat(conc, 0, D, 0, PB, z + H); flat(conc, D, PA, 0, D, z + H) }
    }

    // the crown: a tall blank fascia, solid at the corner, over the last loggia
    const E = 0.4, q = CROWN + H
    long(conc, 0, 0, 2, q, HEAD); end(conc, 0, 0, 3.7, q, HEAD); long(conc, E, E, 2, q, HEAD, 1); end(conc, E, E, 3.7, q, HEAD, 1)
    end(conc, 2, 0, E, q, HEAD, 1); long(conc, 3.7, 0, E, q, HEAD, 1)
    flat(conc, 0, D, 0, PB, HEAD, -1); flat(conc, D, PA, 0, D, HEAD, -1)
    if (hi) {
      const g = 0.08
      long(dark, g, 0, LB, HEAD, TOP - 0.25); end(dark, g, 0, LA, HEAD, TOP - 0.25)
      for (const [l, L, n] of [[true, LB, 18], [false, LA, 10]] as [boolean, number, number][]) {
        put(l)(conc, 0, L, TOP - 0.25, TOP); lay(l)(conc, 0, L, 0, g, TOP - 0.25, -1)
        for (let i = 0; i < n; i++) {
          const s0 = (L * i) / n + (i ? 0.05 : 0), s1 = (L * (i + 1)) / n - (i < n - 1 ? 0.05 : 0)
          put(l)(conc, s0, s1, HEAD, TOP - 0.25); if (i) jamb(l)(conc, s0, 0, g, HEAD, TOP - 0.25, -1); if (i < n - 1) jamb(l)(conc, s1, 0, g, HEAD, TOP - 0.25, 1)
        }
      }
    } else { long(conc, 0, 0, LB, HEAD, TOP); end(conc, 0, 0, LA, HEAD, TOP) }
    // parapet and roof
    const e = LB - E, a1 = LA - E, sb = LB - 12.6
    flat(conc, 0, LA, 0, E, TOP); flat(conc, 0, E, E, LB, TOP); flat(conc, a1, LA, E, sb, TOP); flat(conc, E, 3, e, LB, TOP)
    end(conc, E, E, a1, ROOF, TOP, 1); long(conc, E, E, e, ROOF, TOP, 1); long(conc, a1, E, sb, ROOF, TOP); end(conc, sb, a1, LA, ROOF, TOP, 1); end(conc, e, E, 3, ROOF, TOP); long(conc, 3, e, LB, ROOF, TOP, 1)
    flat(conc, E, a1, E, LB, ROOF); flat(conc, a1, LA, sb, LB, ROOF)

    // the storeys under the balconies: white walls set back, a window band over the podium
    for (const [l, L] of [[true, PB], [false, PA]] as [boolean, number][]) {
      put(l)(white, D, L, 0, 6.1, D); put(l)(white, D, L, 8.3, B0, D)
      if (!hi) { put(l)(white, D, D + 0.4, 6.1, 8.3, D); put(l)(lit, D + 0.4, L, 6.1, 8.3, D); continue }
      const n = l ? 8 : 4
      for (let i = 0; i < n; i++) {
        const w = (L - D) / n, s0 = D + w * i, s1 = s0 + w, r = D + 0.15
        put(l)(white, s0, s0 + 0.3, 6.1, 8.3, D); put(l)(white, s1 - 0.3, s1, 6.1, 8.3, D)
        put(l)(pane(), s0 + 0.3, s1 - 0.3, 6.1, 8.3, r)
        lay(l)(white, s0 + 0.3, s1 - 0.3, D, r, 6.1); lay(l)(white, s0 + 0.3, s1 - 0.3, D, r, 8.3, -1); jamb(l)(white, s0 + 0.3, D, r, 6.1, 8.3, 1); jamb(l)(white, s1 - 0.3, D, r, 6.1, 8.3, -1)
      }
    }
    // corner column under the overhang
    { const m = 0.45, c = 0.65; long(conc, c - m, c - m, c + m, 0, B0); long(conc, c + m, c - m, c + m, 0, B0, 1); end(conc, c - m, c - m, c + m, 0, B0); end(conc, c + m, c - m, c + m, 0, B0, 1) }
  }
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) wing(sx, sy)

  // ── The slots in the two ends: a window for each storey at the back ──
  for (const s of [-1, 1]) {
    const y = s > 0 ? 17.2 : -16.4, g = y - s * 0.2, f = s > 0 ? 'n' : 's', K = hi ? 1 : 3, NT = floor(N) - 0.35
    const wall = (p: Part, x0: number, x1: number, z0: number, z1: number, at: number) => face(p, [[x0, at, z0], [x1, at, z0], [x1, at, z1], [x0, at, z1]], [0, s, 0])
    wall(conc, SW, -0.75, 0, TOP, y); wall(conc, 0.75, SE, 0, TOP, y); wall(conc, -0.75, 0.75, 0, B0 + 1, y); wall(conc, -0.75, 0.75, NT, TOP, y)
    for (let k = 0; k < N; k += K) wall(pane(), -0.75, 0.75, floor(k) + 1, floor(Math.min(N, k + K)) + (k + K >= N ? -0.35 : 1), g)
    face(conc, [[-0.75, y, B0], [-0.75, g, B0], [-0.75, g, NT], [-0.75, y, NT]], [1, 0, 0]); face(conc, [[0.75, y, B0], [0.75, g, B0], [0.75, g, NT], [0.75, y, NT]], [-1, 0, 0])
    face(conc, [[-0.75, y, NT], [0.75, y, NT], [0.75, g, NT], [-0.75, g, NT]], DOWN)
    face(conc, [[-0.75, y, B0 + 1], [0.75, y, B0 + 1], [0.75, g, B0 + 1], [-0.75, g, B0 + 1]], UP)
    if (hi) for (let k = 1; k < N; k++) box(conc, -0.75, 0.75, Math.min(g, y), Math.max(g, y), floor(k) - 0.35, floor(k) + 1, f + 'bt')
    box(conc, SW, SE, s > 0 ? y - 0.4 : y, s > 0 ? y : y + 0.4, ROOF, TOP, (s > 0 ? 's' : 'n') + 'twe')
  }
  face(conc, [[SW, -16.4, ROOF], [SE, -16.4, ROOF], [SE, 17.2, ROOF], [SW, 17.2, ROOF]], UP)
  // the roof houses at the slots' heads and beside the core
  box(conc, -4.6, 1.2, 12.9, 16.6, ROOF, 123.1, 'wesnt'); box(conc, -4.6, 2.6, 8.2, 12.9, ROOF, 124, 'wesnt'); box(conc, -4.6, 1.2, -16, -11.4, ROOF, 123, 'wesnt')

  // ── West recess: glazed balconies between the wings ──
  const WX = -10.1, WB = -8.85
  box(white, WB, -8, CS, CN, 0, B0, 'w')
  for (const [y0, y1, w] of [[CS, -2.4, 1], [-2.4, -1.4, 0], [-1.4, 0.2, 1], [0.2, 0.6, 0], [0.6, 2.2, 1], [2.2, 3.2, 0], [3.2, CN, 1]]) {
    const at = (p: Part, z0: number, z1: number) => face(p, [[WB, y0, z0], [WB, y1, z0], [WB, y1, z1], [WB, y0, z1]], [-1, 0, 0])
    if (!w) { at(dark, B0, HEAD); continue }
    const K = hi ? 1 : 3
    for (let k = 0; k < N; k += K) at(pane(), floor(k), k + K >= N ? HEAD : floor(k + K))
    if (hi) for (const y of [y0, y1]) if (y > CS && y < CN) box(white, WB - 0.09, WB, y - 0.07, y + 0.07, B0, HEAD, 'wsn')
  }
  box(dark, WX + 0.3, WB, 0.33, 0.47, B0, HEAD, 'wsn')
  for (let k = 0; k < N; k++) {
    const z = floor(k)
    if (hi) {
      box(conc, WX, WB, CS, CN, z, z + 0.45, 'wtb'); box(conc, WX, WX + 0.22, CS, CN, z + H - 0.16, z + H, 'wetb'); box(glass, WX + 0.08, WX + 0.14, CS, CN, z + 0.45, z + H - 0.16, 'we')
      for (const y of [CS + 0.15, 0.4, CN - 0.15]) box(conc, WX, WX + 0.22, y - 0.15, y + 0.15, z + 0.45, z + H - 0.16, 'wesn')
    } else { box(conc, WX, WB, CS, CN, z, z + 0.45, 'b'); box(glass, WX, WB, CS, CN, z, z + H, 'w'); face(conc, [[WX, CS, z + H], [WB, CS, z + H], [WB, CN, z + H], [WX, CN, z + H]], UP) }
  }

  // ── The core above the roofs, with its two window strips ──
  const CE = 9.1, G0 = 125.5, G1 = 127.3, W0 = 128.7, W1 = 130.7, r = 0.3
  face(white, [[WX, CS, HEAD - 0.35], [WB, CS, HEAD - 0.35], [WB, CN, HEAD - 0.35], [WX, CN, HEAD - 0.35]], DOWN)
  box(white, WX, CE, CS, CN, HEAD - 0.35, G0, 'wesn'); box(white, WX, CE, CS, CN, G1, W0, 'wesn'); box(white, WX, CE, CS, CN, W1, CORE, 'wesn')
  box(white, WX, CE, CS, CN, G0, G1, 'e'); box(white, WX, CE, CS, CN, W0, W1, 'e')
  // lower strip: a dark louvre to the west, grey panels to the sides
  box(dark, WX + r, CE, CS + 0.1, CN - 0.1, G0, G1, 'w'); box(conc, WX, CE, CS + 0.1, CN - 0.1, G0, G1, 'sn')
  for (const y of [CS, CN]) for (const z of [G0, G1]) face(white, [[WX, y, z], [CE, y, z], [CE, y + (y > 0 ? -0.1 : 0.1), z], [WX, y + (y > 0 ? -0.1 : 0.1), z]], z === G0 ? UP : DOWN)
  for (const z of [G0, G1]) face(white, [[WX, CS + 0.1, z], [WX + r, CS + 0.1, z], [WX + r, CN - 0.1, z], [WX, CN - 0.1, z]], z === G0 ? UP : DOWN)
  box(conc, WX, WX + r, CS + 0.1, CS + 0.4, G0, G1, 'wn'); box(conc, WX, WX + r, CN - 0.4, CN - 0.1, G0, G1, 'ws')
  // upper strip: windows on three sides
  box(lit, WX + r, 5, CS + r, CN - r, W0, W1, 'wsn')
  for (const z of [W0, W1]) { const n = z === W0 ? UP : DOWN
    face(white, [[WX, CS, z], [WX + r, CS, z], [WX + r, CN, z], [WX, CN, z]], n)
    for (const [y0, y1] of [[CS, CS + r], [CN - r, CN]]) face(white, [[WX + r, y0, z], [CE, y0, z], [CE, y1, z], [WX + r, y1, z]], n) }
  box(conc, 5, CE, CS + 0.1, CN - 0.1, W0, W1, 'wsn')
  for (const [x0, x1, n] of [[-9.8, -5, 3], [-4.45, -0.1, 3], [0.45, 4.85, 3]]) for (let i = 0; i <= n; i++) { const x = x0 + ((x1 - x0) * i) / n, m = i % n ? 0.07 : 0.14; if (hi) for (const [y0, y1] of [[CS + 0.1, CS + r], [CN - r, CN - 0.1]]) box(white, x - m, x + m, y0, y1, W0, W1, y0 < 0 ? 'wes' : 'wen') }
  if (hi) for (let i = 0; i <= 6; i++) { const y = CS + 0.24 + ((CN - CS - 0.48) * i) / 6; box(white, WX + 0.1, WX + r, y - 0.09, y + 0.09, W0, W1, 'wsn') }
  // parapet, roof and the sunken patch
  { const E = 0.35, z = CORE - 0.7
    box(white, WX, CE, CS, CS + E, z, CORE, 'nt'); box(white, WX, CE, CN - E, CN, z, CORE, 'st'); box(white, WX, WX + E, CS + E, CN - E, z, CORE, 'et'); box(white, CE - E, CE, CS + E, CN - E, z, CORE, 'wt')
    box(conc, WX + E, -0.5, CS + E, CN - E, z - 2, z, 'te'); box(conc, -0.5, CE - E, CS + E, CN - E, z - 3, z - 2, 't')
    box(white, -0.5, CE - E, CS, CS + E, z - 2, z, 'n'); box(white, -0.5, CE - E, CN - E, CN, z - 2, z, 's'); box(white, CE - E, CE, CS + E, CN - E, z - 2, z, 'w')
    for (const [x, y] of [[-6.6, -1.2], [-1.4, 1.6]]) { const t = z + 6.4, m = 0.13; box(dark, x - m, x + m, y - m, y + m, z, t, 'wesnt'); if (hi) { box(dark, x - 0.9, x + 0.9, y - 0.06, y + 0.06, z + 3, z + 3.14); box(dark, x - 0.07, x + 0.07, y - 0.7, y + 0.7, z + 3.7, z + 3.84) } } }
  // the lift shaft on the Rhine side, tied to the core by a narrow neck
  box(white, 9.7, 13.4, -1.5, 2.4, 0, CORE, 'wesnt'); box(dark, CE, 9.7, -1.1, 2, 0, CORE - 1, 'snt')
  if (hi) for (const z of [123.6, 126.4, 129.2, 132]) box(white, CE, 9.7, -1.4, 2.3, z - 0.55, z + 0.55, 'sntb')

  // ── East recesses beside the shaft: white parapets before open landings ──
  box(dark, 8.6, 8.7, CS, CN, B0, HEAD, 'e'); box(white, 8.6, 8.7, CS, CN, 0, B0, 'e')
  for (let k = 0; k <= N; k++) { const z = floor(k)
    for (const [y0, y1] of [[CS, -1.5], [2.4, CN]]) if (hi) box(white, 8.7, 9.4, y0, y1, z, k === N ? HEAD : z + H, 'esntb'); else { box(white, 9, 9.4, y0, y1, z, k === N ? HEAD : z + H, 'e'); if (k < N) box(dark, 9, 9.4, y0, y1, z + H, z + P, 'e') } }
  if (!hi) for (const [y0, y1] of [[CS, -1.5], [2.4, CN]]) box(white, 8.6, 9.4, y0, y1, B0, HEAD, 'b')
  box(white, 8.6, CE, CS, CN, HEAD, HEAD + 0.1, 'e'); face(white, [[8.6, CS, HEAD - 0.35], [CE, CS, HEAD - 0.35], [CE, CN, HEAD - 0.35], [8.6, CN, HEAD - 0.35]], DOWN); face(white, [[CE, CS, HEAD], [9.4, CS, HEAD], [9.4, CN, HEAD], [CE, CN, HEAD]], UP)

  // ── The AXA letters on the south and north sides ──
  for (const s of [-1, 1]) {
    const y0 = s > 0 ? CN + 0.95 : CS - 0.95, L = 14.6, zb = 131.6, h = 4.4, d = 0.45
    const at = (u: number, v: number, o: number): V3 => [s < 0 ? -9.2 + u : 5.4 - u, y0 + s * o, zb + v * h]
    const word = (dep: number, base: number, back: boolean) => {
      for (const [ch, u0, w] of [['A', 0, 4.6], ['X', 5.3, 4.1], ['A', 10, 4.6]] as [string, number, number][]) {
        const k = 1.32 / w, c = 0.5 - k / 2
        const bits: P2[][] = ch === 'A' ? [[[0, 0], [k, 0], [c + k, 1], [c, 1]], [[1 - k, 0], [1, 0], [c + k, 1], [c, 1]], [[0.24, 0.2], [0.76, 0.2], [0.66, 0.42], [0.34, 0.42]]] : [[[0, 0], [k, 0], [1, 1], [1 - k, 1]], [[1 - k, 0], [1, 0], [k, 1], [0, 1]]]
        for (const b of bits) {
          const f = b.map(([x, y]) => at(u0 + x * w, y, base + dep)), g = b.map(([x, y]) => at(u0 + x * w, y, base)), m = f.reduce((q, v) => [q[0] + v[0] / 4, 0, q[2] + v[2] / 4] as V3, [0, 0, 0] as V3)
          face(neon, f, [0, s, 0]); if (back) face(neon, g, [0, -s, 0])
          f.forEach((v, i) => { const j = (i + 1) % 4, e = sub(f[j], v), n: V3 = [e[2], 0, -e[0]], o: V3 = [(v[0] + f[j][0]) / 2 - m[0], 0, (v[2] + f[j][2]) / 2 - m[2]]; face(neon, [v, f[j], g[j], g[i]], dot(n, o) < 0 ? [-n[0], 0, -n[2]] : n) })
        }
      }
    }
    word(d, 0, true)
    // the steel frame that carries them
    const wall = s > 0 ? CN : CS, lo = (a: number, b: number): P2 => [Math.min(a, b), Math.max(a, b)]
    for (const z of hi ? [zb - 0.25, zb + 1.35, zb + 3.3] : []) { const [a, b] = lo(y0 - s * 0.2, y0); box(dark, -9.3, 5.5, a, b, z, z + 0.16) }
    if (hi) for (let i = 0; i <= 6; i++) { const x = -9 + (L - 0.4) * (i / 6), [a, b] = lo(wall, y0 - s * 0.2); for (const z of [zb - 0.25, zb + 3.3]) box(dark, x - 0.08, x + 0.08, a, b, z, z + 0.16, 'wetb') }
  }

  // ── The podium ──
  /** A flat-roofed block over an outline (counter-clockwise); bands of [material, z0, z1, set back] on the listed edges. */
  type Band = [Part, number, number, number]
  function block(q: P2[], top: number, deck0: number, bands: Band[], skip: number[] = [], roofs: number[][] = [], posts = 0) {
    const n = q.length, E = 0.35, deck = hi ? deck0 : top
    const off = (i: number, m: number): P2 => { // vertex i moved inwards by m
      const a = q[(i + n - 1) % n], b = q[i], c = q[(i + 1) % n]
      const u = (p: P2, r: P2) => { const l = Math.hypot(r[0] - p[0], r[1] - p[1]); return [-(r[1] - p[1]) / l, (r[0] - p[0]) / l] }
      const s = u(a, b), t = u(b, c), g = 1 + s[0] * t[0] + s[1] * t[1]
      return [b[0] + (m * (s[0] + t[0])) / g, b[1] + (m * (s[1] + t[1])) / g]
    }
    for (let i = 0; i < n; i++) {
      if (skip.includes(i)) continue
      const j = (i + 1) % n
      bands.forEach(([p, z0, z1, m], k) => {
        side(p, off(i, m), off(j, m), z0, z1)
        const nx = bands[k + 1]
        if (nx && Math.abs(nx[3] - m) > 0.01) face(nx[3] > m ? p : nx[0], [[...off(i, m), z1], [...off(j, m), z1], [...off(j, nx[3]), z1], [...off(i, nx[3]), z1]], nx[3] > m ? UP : DOWN)
      })
      const L = Math.hypot(q[j][0] - q[i][0], q[j][1] - q[i][1]), K = posts && hi ? Math.round(L / posts) : 0
      const d: P2 = [(q[j][0] - q[i][0]) / L, (q[j][1] - q[i][1]) / L]
      for (let k = 1; k < K; k++) for (const [p, z0, z1, m] of bands) if ((p === glass || p === lit) || (p === dark && z0 < 1)) {
        const s = (L * k) / K, w = hi ? 0.1 : 0.16, at = (t: number, o: number): P2 => [q[i][0] + d[0] * t - d[1] * o, q[i][1] + d[1] * t + d[0] * o], o = Math.max(0.02, m - 0.22)
        side(white, at(s - w, o), at(s + w, o), z0, z1); side(white, at(s - w, m), at(s - w, o), z0, z1); side(white, at(s + w, o), at(s + w, m), z0, z1)
      }
      if (!hi) { face(conc, [[...q[i], top], [...q[j], top], [...off(j, E), top], [...off(i, E), top]], UP); continue }
      face(bands[bands.length - 1][0], [[...q[i], top], [...q[j], top], [...off(j, E), top], [...off(i, E), top]], UP)
      side(conc, off(j, E), off(i, E), deck, top)
    }
    for (const [a, b, c, e] of roofs) face(conc, [[a, c, deck], [b, c, deck], [b, e, deck], [a, e, deck]], UP)
  }
  // the low deck to the south and east (5.3 m), stepping back along the slope to the Rhine
  const low: P2[] = [[-10.1, -42.7], [-2, -42.5], [10.3, -38.9], [10.3, -26.5], [22.8, -23.2], [22.7, -10.8], [35.2, -7], [35.2, 5.4], [-10.1, 5.4]]
  block(low, 5.7, 5.3, [[conc, 0, 1.2, 0], [glass, 1.2, 3.9, 0.3], [white, 3.9, 5.7, 0]], [6, 7, 8], [], 3.1)
  block([[35.2, -7], [35.2, 5.4], [34, 5.4], [34, -7.36]], 5.7, 5.3, [[conc, 0, 1.2, 0], [glass, 1.2, 3.9, 0.3], [white, 3.9, 5.7, 0]], [1, 2, 3], [], 3.1)
  for (const q of [[[-10.1, -42.6], [-2, -42.4], [10.2, -38.8], [10.2, -22], [-10.1, -22]], [[10.2, -26.4], [22.7, -23.1], [22.6, -10.7], [10.2, -10.7]], [[10.2, -10.7], [22.6, -10.7], [35, -6.9], [35, 5.4], [10.2, 5.4]], [[-10.1, -22.2], [10.3, -22.2], [10.3, 5.4], [-10.1, 5.4]]] as P2[][]) face(conc, q.map((v) => [...v, hi ? 5.3 : 5.7] as V3), UP)
  box(white, -10.1, -9.8, -42.69, -42.2, 1.2, 3.9, 'esn'); side(conc, [-10.1, -20.8], [-10.1, -42.7], 0, 5.7); if (hi) box(conc, -10.1, -9.75, -42.35, -20.8, 5.3, 5.7, 'et')
  // the middle deck (8 m) and the car park (9.1 m) to the north
  const slats: Band[] = [[dark, 0, 2.15, 0.5], [white, 2.15, 3.75, 0], [dark, 3.75, 4.9, 0.35], [white, 4.9, 6.55, 0], [dark, 6.55, 7.8, 0.35], [white, 7.8, 9.9, 0]]
  block([[9.4, 5.4], [41.1, 5.4], [47.5, 8.9], [47.4, 22.5], [9.4, 22.5]], 8.4, 8, [[conc, 0, 1.5, 0], [glass, 1.5, 4, 0.3], [white, 4, 5.4, 0], [glass, 5.4, 7.2, 0.3], [white, 7.2, 8.4, 0]], [3, 4], [], 3.2)
  { const z = hi ? 8 : 8.4; face(conc, [[9.6, 5.6, z], [41, 5.6, z], [47.3, 9, z], [47.3, 22.2, z], [9.6, 22.2, z]], UP) }
  block([[-10.1, 22], [53.4, 22], [59.7, 24.9], [59.5, 37.3], [72, 40.9], [72.2, 54.3], [-10.1, 54.3]], 9.9, 9.1, slats, [], [], 3.1)
  for (const q of [[[-9.9, 22.2], [53.4, 22.2], [59.5, 25], [59.3, 37.3], [59.3, 54.1], [-9.9, 54.1]], [[59.3, 37.3], [71.8, 41], [72, 54.1], [59.3, 54.1]]] as P2[][]) face(conc, q.map((v) => [...v, hi ? 9.1 : 9.9] as V3), UP)
  // the kindergarten on the car park, with the white pergola along its south side
  block([[21.8, 41.4], [67.2, 41.4], [67.2, 53.2], [21.8, 53.2]], 13.2, 12.9, [[white, 9.1, 10.1, 0], [lit, 10.1, 11.8, 0.2], [white, 11.8, 13.2, 0]], [], [[22, 67, 41.6, 53]], 3.2)
  if (hi) { for (let i = 0; i <= 14; i++) { const x = 22 + i * 3.2; if (x < 67.2) box(white, x - 0.1, x + 0.1, 37.4, 41.5, 12.3, 12.6, 'wetbs'); if (i % 2 === 0) { const y = Math.max(37.45, 37.3 + (x - 59.5) * 0.288 + 0.5); box(white, x - 0.13, x + 0.13, y, y + 0.25, 9.1, 12.3, 'wesn') } } for (let i = 0; i < 4; i++) box(white, 21.8, 67.2, 37.4 + i * 1.1, 37.55 + i * 1.1, 12.62, 12.8) }
  else box(white, 21.8, 67.2, 37.4, 41.5, 12.4, 12.8)
  // two round-nosed stair towers
  const nose = (x0: number, x1: number, y0: number, y1: number, z: number) => { const R = (x1 - x0) / 2, c = (x0 + x1) / 2, m = hi ? 10 : 4, q: P2[] = [[x0, y1], ...Array.from({ length: m + 1 }, (_, i) => { const a = Math.PI + (Math.PI * i) / m; return [c + R * Math.cos(a), y0 + R + R * Math.sin(a)] as P2 }), [x1, y1]]
    q.slice(1).forEach((b, i) => side(conc, q[i], b, 0, z)); side(conc, q[q.length - 1], q[0], 0, z); face(conc, q.map((v) => [...v, z] as V3), UP) }
  nose(38.1, 41.2, 1.2, 5.5, 10.5); nose(50.4, 53.5, 17.4, 22.1, 12)
  // the pavilion at the south end
  { const R = 3.15, cx = -13.25, m = hi ? 12 : 6, ring = (e: number): P2[] => [[-10.1 + e, -42.7 + e], [-16.4 - e, -42.7 + e], ...Array.from({ length: m + 1 }, (_, i) => { const a = Math.PI + (Math.PI * i) / m; return [cx + (R + e) * Math.cos(a), -56.7 + (R + e) * Math.sin(a)] as P2 })]
    const w = ring(0), g = ring(-0.2), o = ring(0.35), each = (f: (i: number, j: number) => void) => w.forEach((_, i) => f(i, (i + 1) % w.length))
    each((i, j) => { side(white, w[i], w[j], 0, 2.6); side(i % 4 === 1 ? lit : glass, g[i], g[j], 2.6, 5.4); face(white, [[...w[i], 2.6], [...w[j], 2.6], [...g[j], 2.6], [...g[i], 2.6]], UP); face(white, [[...o[i], 5.4], [...o[j], 5.4], [...g[j], 5.4], [...g[i], 5.4]], DOWN); side(white, o[i], o[j], 5.4, 7) })
    face(white, o.map((v) => [...v, 7] as V3), UP)
    if (hi) for (let i = 0; i <= 5; i++) { const y = -43.3 - i * 2.6; for (const [x0, x1, f] of [[-16.4, -16.15, 'wsn'], [-10.35, -10.1, 'esn']] as [number, number, string][]) box(white, x0, x1, y - 0.1, y + 0.1, 2.6, 5.4, f) } }

  // ── The street side: glass canopies on posts, the raised entrance with its sign, the ramp housings ──
  const gx0 = -15.2, gx1 = X0
  /** A gabled glass roof along y with white gutters and ribs. */
  function canopy(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, rib: number) {
    const c = (x0 + x1) / 2, t = 0.16
    for (const [a, s] of [[x0, -1], [x1, 1]]) { const n: V3 = [s * (z1 - z0), 0, Math.abs(c - a)]
      face(glass, [[a, y0, z0], [a, y1, z0], [c, y1, z1], [c, y0, z1]], n); face(glass, [[a, y0, z0 - t], [a, y1, z0 - t], [c, y1, z1 - t], [c, y0, z1 - t]], [-n[0], 0, -n[2]]) }
    for (const [y, s] of [[y0, -1], [y1, 1]]) { face(white, [[x0, y, z0 - t], [x1, y, z0 - t], [c, y, z1 - t]], [0, s, 0]); face(white, [[x0, y, z0 - t], [c, y, z1 - t], [c, y, z1], [x0, y, z0]], [0, s, 0]); face(white, [[x1, y, z0 - t], [c, y, z1 - t], [c, y, z1], [x1, y, z0]], [0, s, 0]); face(white, [[x0, y, z0 - t], [x1, y, z0 - t], [c, y, z1 - t]], [0, -s, 0]) }
    for (const x of [x0, x1]) box(white, x - 0.14, x + 0.14, y0, y1, z0 - 0.4, z0 + 0.04)
    const n = Math.max(2, Math.round((y1 - y0) / rib))
    for (let i = 0; i <= n; i++) { const y = y0 + 0.12 + ((y1 - y0 - 0.24) * i) / n, w = hi ? 0.08 : 0.12, o = 0.14
      if (!hi && i % 6) continue
      for (const [a, s] of [[x0, -1], [x1, 1]]) { const m: V3 = [s * (z1 - z0), 0, Math.abs(c - a)]
        face(white, [[a, y - w, z0 + o], [a, y + w, z0 + o], [c, y + w, z1 + o], [c, y - w, z1 + o]], m); if (hi) for (const e of [-1, 1]) face(white, [[a, y + e * w, z0], [a, y + e * w, z0 + o], [c, y + e * w, z1 + o], [c, y + e * w, z1]], [0, e, 0]) }
      if (hi ? i % 3 === 0 : i % 12 === 0) box(dark, x0 - 0.13, x0 + 0.13, y - 0.13, y + 0.13, 0, z0 - 0.4, 'wesn') }
  }
  canopy(gx0, gx1 - 0.15, -41.8, CS - 0.6, 4, 6.5, 1.5); canopy(gx0, gx1 - 0.15, CN + 0.6, 25.1, 4, 6.5, 1.5); canopy(-18.1, WX - 0.2, CS - 0.4, CN + 0.4, 4.2, 9, 1.4)
  box(conc, X0, -10.1, -42.6, Y0, 5, 5.5)
  // the raised terrace with a planted wall, and the doors behind it
  box(conc, -15, -10.1, CS, 23, 0, 1.3, 'wsnt')
  if (hi) { box(dark, -15, -14.7, -3.6, 4.4, 2.1, 2.25); for (const y of [-3.5, 0.4, 4.2]) box(dark, -14.9, -14.8, y - 0.06, y + 0.06, 1.3, 2.1, 'wesn') }
  for (const [y0, y1] of [[-3.3, -0.3], [1.1, 4.1]]) { box(lit, WB - 0.12, WB, y0, y1, 1.3, 3.7, 'w'); for (const [a, b, c, d] of [[y0 - 0.15, y0, 1.3, 3.85], [y1, y1 + 0.15, 1.3, 3.85], [y0, y1, 3.7, 3.85], [(y0 + y1) / 2 - 0.07, (y0 + y1) / 2 + 0.07, 1.3, 3.7]]) box(white, WB - 0.24, WB, a, b, c, d, 'wsnt') }
  box(conc, WX, WB, CS, CN, 0, 1.3, 'wt')
  // the ramp housings beside the car park
  for (const [y0, y1] of [[25.3, 34.2], [41.2, 50.3]]) { if (!hi) { box(white, -16.6, -9.5, y0, y1, 4, 7, 'wsnb'); face(dark, [[-16.6, y0, 7], [-9.5, y0, 7], [-9.5, y1, 7], [-16.6, y1, 7]], UP) } else { box(white, -16.6, -9.5, y0, y1, 4, 7, 'wsnb'); box(white, -16.6, -9.5, y0, y0 + 0.4, 6, 7, 'nt'); box(white, -16.6, -9.5, y1 - 0.4, y1, 6, 7, 'st'); box(white, -16.6, -16.2, y0 + 0.4, y1 - 0.4, 6, 7, 'et'); face(dark, [[-16.2, y0 + 0.4, 6], [-9.5, y0 + 0.4, 6], [-9.5, y1 - 0.4, 6], [-16.2, y1 - 0.4, 6]], UP) }
    for (const y of [y0 + 0.4, (y0 + y1) / 2, y1 - 0.4]) box(conc, -16.4, -15.9, y - 0.25, y + 0.25, 0, 4, 'wesn') }
  // COLONIA HAUS over the entrance, on two white posts
  if (hi) {
    const h = 0.95, zb = 4.9, k = 0.8
    let u0 = 0
    for (const ch of 'COLONIA HAUS') {
      const at = (u: number, v: number, q: number): V3 => [-18.7 - q, 4.2 - (u0 + u) * k * 1.05, zb + v * h]
      if (ch === 'O') { // the kit has no O: a ring of eight pieces
        const p = (r: number, i: number): P2 => { const a = (i * Math.PI) / 4 + Math.PI / 8; return [0.29 + (0.31 - r) * Math.cos(a), 0.5 + (0.54 - r) * Math.sin(a)] }
        for (let i = 0; i < 8; i++) { const [a, b, c, d] = [p(0, i), p(0, i + 1), p(0.17, i + 1), p(0.17, i)]
          for (const q of [0, 0.2]) face(dark, [a, b, c, d].map(([u, v]) => at(u, v, q)), [q ? -1 : 1, 0, 0])
          const m: V3 = [0, -((a[0] + b[0]) / 2 - 0.29), (a[1] + b[1]) / 2 - 0.5]
          face(dark, [at(...a, 0), at(...b, 0), at(...b, 0.2), at(...a, 0.2)], m); face(dark, [at(...c, 0), at(...d, 0), at(...d, 0.2), at(...c, 0.2)], [0, -m[1], -m[2]]) }
        u0 += 0.665
      } else {
        const w = new Part(); lettering(w, ch, 2, 0.2, (u, v, q) => [u, v, q]); let far = 0; for (let i = 0; i < w.pos.length; i += 3) far = Math.max(far, w.pos[i])
        lettering(dark, ch, 2, 0.2, at); for (let i = 0; i < w.pos.length; i += 9) { const t = [0, 3, 6].map((j) => [w.pos[i + j], -w.pos[i + j + 2], w.pos[i + j + 1]] as V3); if (t.every((x) => x[2] > 0.19)) face(dark, t.map((x) => at(x[0], x[1], 0)), [1, 0, 0]) }
        u0 += ch === ' ' ? 0.35 : far + 0.085
      }
    }
    box(white, -18.7, -18.5, -4.6, 4.5, zb - 0.25, zb - 0.05)
  }
  if (hi) for (const y of [-1.2, 0.4]) box(white, -18.68, -18.52, y - 0.09, y + 0.09, 0, 4.65, 'wesn')

  // everything but the wall feet stands LIFT higher (see the header)
  for (const p of [conc, white, dark, glass, lit, neon]) for (let k = 1; k < p.pos.length; k += 3) if (p.pos[k] > 0.01) p.pos[k] += LIFT
  return [
    { part: conc, material: finish('colonia-concrete', 0xbdb8ac, 0.9) },
    { part: white, material: finish('colonia-white', 0xe3dfd8) },
    { part: dark, material: finish('colonia-dark', 0x4a4c50) },
    { part: glass, material: { name: 'glass', color: 0x586a77, roughness: 0.3 } },
    { part: lit, material: { name: 'window', color: 0x64798a, roughness: 0.3 } },
    { part: neon, material: finish('neon-axa', 0x30478f, 0.5) },
  ]
}

// DRAFT=1 skips the slow closing pass while the shape is being worked on
if (import.meta.main) for (const hi of [false, true]) {
  const parts = build(hi), maxT = hi ? 38000 : 6400, maxB = hi ? 1420000 : 243000
  const extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor' }
  const count = () => parts.reduce((s, p) => s + p.part.triangles, 0)
  const before = count()
  if (!process.env.DRAFT) closeUp(parts, roomFor(before, maxT, writeGlb('Colonia-Haus', parts, extras).length, maxB))
  const glb = writeGlb('Colonia-Haus', parts, extras)
  await Bun.write(new URL(`../models/${ID}${hi ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  console.log(hi ? 'detail' : 'low', before, '->', count(), 'triangles', glb.length, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
}
