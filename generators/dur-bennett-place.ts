/**
 * Bennett farmhouse, Bennett Place State Historic Site, 4409 Bennett Memorial Road,
 * Durham, NC: the house where Johnston surrendered to Sherman in April 1865. The
 * original burned in 1921; this is the reconstruction of about 1960-62, built of
 * logs and boards from a period house round the original fieldstone chimney:
 * procedural, CC0-1.0, no textures.
 *   bun generators/dur-bennett-place.ts
 *
 * Frame: x away from the yard front (the door side faces x+), y along the ridge to
 * the chimney end, z up, metres, turned 32.4 degrees; the origin is the centroid of
 * OSM way/433767629. The names in OSM sit elsewhere: way/32934038 "Bennett Place" is
 * the boundary of the whole site, and way/433767627 is the visitor centre.
 *
 * Identity: a small weathered board house under a grey shake roof, steep in front
 * and breaking to a long low slope over the rear shed; the fieldstone chimney
 * standing outside the north wall under the oversailing end of the roof; plank doors.
 *
 * Heights: no lidar covers Durham and none is published. They come from two photos
 * whose cameras were solved together on the plan (within 3 px, about 0.1 m): ridge
 * 6.3, break of the rear slope 5.1, eaves 3.55 in front and 3.05 behind, chimney 7.15,
 * window heads 2.4, loft window 3.9 to 5.2. Check: the rear eave's shadow in the
 * aerial of 6 February 2017 gives 3.2. A third photo, solved alone, gives the north
 * end: the wall 1.45 m back, the shed's end, the chimney's foot, shoulders and stack
 * (0.15 to 0.3 m, its edges being rubble).
 * Stored 0.25 m higher on longer walls, since the map sets models 0.3 m into its terrain.
 * Plan: the OSM outline (roof edge, 9.8 by 8.0) agrees with the NC OneMap
 * orthophotos in size; they put the house up to 0.8 m further west, within their
 * lean, so it stays on the outline. The photos alone give 0.3 to 0.6 m less depth, so the
 * roof is drawn 9.5 m deep.
 * Doubt: the nomination puts a window beside the north mantel; no photo shows it.
 * Colours: the boards differ from side to side and year to year (orange pine where
 * new, near black in shade); one middle brown stands for them. The shakes were
 * renewed between 2008 and 2016 and have greyed since; the grey is the latest aerial's.
 * Left out: the separate kitchen and smokehouse, of which open photos show only
 * parts, cut off by the frame, this house or the fence; the Unity Monument (1923), another work; the
 * fences; single boards, too thin for the map (the detail model shows every
 * second pair of courses a shade darker instead); lettering, since the house has none.
 *
 * Architect: none is named in the nomination or by Open Durham, which asks its
 * readers; so none is credited.
 * Night: windows only. No bare metal, no large glass, no lamps in the photos.
 *
 * Sources
 * - OSM (ODbL): way/433767629
 * - Rear, square on (camera fit): Jim Bowen, CC BY 2.0
 *   https://www.flickr.com/photos/jamiedfw/2540608214/
 * - South end and front (camera fit): Darren Wilkinson, CC BY-SA 2.0
 *   https://www.flickr.com/photos/24215253@N05/5629500841/
 * - Front door, steps and chimney: Ildar Sagdejev, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:2008-08-16_Bennett_Place_farmhouse.jpg
 * - Chimney end and front (camera fit): Ildar Sagdejev, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:2008-08-16_Bennett_Place_historic_site.jpg
 * - Rear and the chimney end: Yeibisawes, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:The_Farm_Home_of_Bennett_Place.jpg
 * - Rear and the south end: Yeibisawes, CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:The_Farm_of_Bennett_Place.jpg
 * - NC OneMap orthophotos, 2016-2019, 2020-2023 and 2024-2027: NC OneMap terms: free and unrestricted use
 *   https://services.nconemap.gov/secure/rest/services/Imagery/Orthoimagery_Latest/ImageServer
 * - National Register nomination (1971): public record, cited for facts
 *   https://files.nc.gov/ncdcr/nr/DH0002.pdf
 * Look-only, for the search for an architect: https://www.opendurham.org/buildings/bennett-place
 */
import { Lifted } from './dur-hill-house'
import { finish, PALETTE } from './palette'
import type { V3 } from './mesh'
import { beam, block, box, emit, pane, poly, sheet, undersides, Wall, type P2 } from './dur-duke-memorial-church'

/** Walls; the north wall of the front room, set back behind the chimney; the shed's inner end. */
const X = 4.5, YS = -3.98, YN = 3.98, YB = 2.53, XS = -1.1
/** The roof from the rear eave over the break and the ridge to the front eave, and its two ends. */
const ROOF: P2[] = [[-4.77, 3.04], [0.2, 5.08], [1.66, 6.3], [4.77, 3.57]], RY = 4.12

function build(D: boolean) {
  undersides(D)
  const part = () => new Lifted(0.25)
  const board = part(), shake = part(), stone = part(), glass = part(), dark = part(), frame = part(), aged = part()
  const E = new Wall([X, YS], [X, YB]), W = new Wall([-X, YN], [-X, YS]), S = new Wall([-X, YS], [X, YS]), N = new Wall([X, YB], [XS, YB]), NS = new Wall([XS, YN], [-X, YN]), J = new Wall([XS, YB], [XS, YN])
  const T = 0.14, under = (x: number) => { for (let i = 0; i < 3; i++) { const [a, b] = [ROOF[i], ROOF[i + 1]]; if (x <= b[0]) return a[1] + ((b[1] - a[1]) * (x - a[0])) / (b[0] - a[0]) - T } return 0 }

  sheet(board, E, 0, E.len, 0, under(X)); sheet(board, W, 0, W.len, 0, under(-X))
  sheet(board, S, 0, 2 * X, 0, [-X, ROOF[1][0], ROOF[2][0], X].map((x): P2 => [x + X, under(x)]))
  sheet(board, N, 0, N.len, 0, [X, ROOF[2][0], ROOF[1][0], XS].map((x): P2 => [X - x, under(x)]))
  // the shed's end wall leans out over the recess from 3.4 m up to the break of the roof
  const XB = ROOF[1][0], K = 3.4
  sheet(board, NS, 0, NS.len, 0, [[0, K], [NS.len, Math.min(K, under(-X))]]); sheet(board, J, 0, J.len, 0, K)
  poly(board, [[XS, YN, K], [XB, YN, under(XB)], [-X, YN, under(-X)]], [0, 1, 0])
  poly(board, [[XS, YB, K], [XS, YN, K], [XB, YN, under(XB)], [XB, YB, under(XB)]], [1, 0, -1])

  // weathering: every second course of boards a shade darker, clipped to the gables
  if (D) for (const [w, lo, hi] of [[E, X, X], [W, -X, -X], [S, -X, X], [N, X, XS], [NS, XS, -X], [J, XS, XS]] as [Wall, number, number][]) for (let z = 0.12; z < 6; z += 0.62) {
    const at = (h: number): P2 => { // the stretch of wall that reaches height h
      if (lo === hi) return h < (w === J ? K : under(lo)) ? [0, w.len] : [0, 0]
      const us = Array.from({ length: 401 }, (_, i) => i / 400).filter((t) => (w === NS ? Math.min(under(lo + (hi - lo) * t), K + (lo + (hi - lo) * t > XS - 0.01 ? 0 : 9)) : under(lo + (hi - lo) * t)) > h + 0.02)
      return us.length ? [us[0] * w.len, us[us.length - 1] * w.len] : [0, 0]
    }
    const a = at(z), b = at(z + 0.31)
    if (b[1] - b[0] > 0.3) poly(aged, [w.at(a[0], z, 0.01), w.at(a[1], z, 0.01), w.at(b[1], z + 0.31, 0.01), w.at(b[0], z + 0.31, 0.01)], w.n)
  }

  // the roof: shakes above, dark boards beneath, black fascias
  for (let i = 0; i < 3; i++) {
    const [a, b] = [ROOF[i], ROOF[i + 1]], hx = a[1] - b[1]
    const q = (z: number): V3[] => [[a[0], -RY, a[1] - z], [b[0], -RY, b[1] - z], [b[0], RY, b[1] - z], [a[0], RY, a[1] - z]]
    poly(shake, q(0), [hx, 0, b[0] - a[0]]); poly(dark, q(T), [-hx, 0, a[0] - b[0]])
    for (const s of [-1, 1]) poly(dark, [[a[0], s * RY, a[1]], [b[0], s * RY, b[1]], [b[0], s * RY, b[1] - T], [a[0], s * RY, a[1] - T]], [0, s, 0])
  }
  for (const [s, p] of [[-1, ROOF[0]], [1, ROOF[3]]] as [number, P2][]) {
    poly(dark, [[p[0], -RY, p[1]], [p[0], RY, p[1]], [p[0], RY, p[1] - T], [p[0], -RY, p[1] - T]], [s, 0, 0])
    if (s < 0) block(dark, W, 0, W.len, under(-X) - 0.1, under(-X) + 0.02, 0, 0.14, 0, D)
  }

  // fieldstone chimney: broad hearth, sloping shoulders, a square stack through the roof
  {
    const c = 1.72, y0 = YB, y1 = 3.62, at = (x0: number, x1: number, z: number, yo = y1): V3[] => [[x0, y0, z], [x1, y0, z], [x1, yo, z], [x0, yo, z]]
    const foot = at(-0.35, 3.0, 0, 3.5), neck = at(c - 0.55, c + 0.55, 4.05), top = at(c - 0.52, c + 0.52, 7.15)
    stone.loft(D ? [foot, at(-0.22, 2.97, 2.35, 3.5), at(0.1, 2.75, 2.95, 3.55), at(0.85, 2.4, 3.6), neck, top] : [foot, at(-0.2, 2.97, 2.6, 3.5), neck, top])
    stone.cap(top, true)
    if (D) { // the dark flue and the bronze tablet
      poly(dark, [[c - 0.32, y0 + 0.25, 7.17], [c + 0.32, y0 + 0.25, 7.17], [c + 0.32, y1 - 0.25, 7.17], [c - 0.32, y1 - 0.25, 7.17]], [0, 0, 1])
      block(dark, new Wall([X, 3.5], [XS, 3.5]), X - 1.45, X - 0.95, 1.5, 2.25, 0, 0.05, 0, false)
    }
  }

  /** A sash window in its board frame; the detail model shows its panes. */
  const sash = (w: Wall, u: number, z0: number, z1: number, hw: number, cols: number) => {
    const f = 0.13
    if (D) for (const [a, b, c, d] of [[-hw - f, -hw, z0 - 0.05, z1 + f], [hw, hw + f, z0 - 0.05, z1 + f], [-hw, hw, z1, z1 + f], [-hw - f, hw + f, z0 - 0.14, z0 - 0.02]]) block(frame, w, u + a, u + b, c, d, 0, 0.06, 0, false)
    else pane(frame, w, { u, hw: hw + f, z0: z0 - 0.1, zs: z1 + f }, 0.03)
    pane(glass, w, { u, hw, z0, zs: z1 }, D ? 0.02 : 0.05)
    if (!D) return
    const m = (z0 + z1) / 2
    pane(frame, w, { u, hw, z0: m - 0.035, zs: m + 0.035 }, 0.035)
    for (let i = 1; i < cols; i++) pane(frame, w, { u: u - hw + (2 * hw * i) / cols, hw: 0.018, z0, zs: z1 }, 0.03)
  }
  /** A plank door in its frame. */
  const door = (w: Wall, u: number, z0: number, z1: number, hw: number, framed = true) => {
    const f = 0.14
    if (!framed) { /* flush boards */ } else if (D) { for (const s of [-1, 1]) block(frame, w, u + s * (hw + f / 2) - f / 2, u + s * (hw + f / 2) + f / 2, z0, z1 + f, 0, 0.06, 0, false); block(frame, w, u - hw, u + hw, z1, z1 + f, 0, 0.06, 0, false) }
    else pane(frame, w, { u, hw: hw + f, z0, zs: z1 + f }, 0.03)
    pane(dark, w, { u, hw, z0, zs: z1 }, D ? 0.02 : 0.05)
  }
  /** Open plank steps between raking strings. */
  const steps = (w: Wall, u: number, top: number, k: number, hw: number) => {
    const run = 0.28
    if (!D) { block(frame, w, u - hw, u + hw, 0, top, 0, run * k, top * 0.7); return }
    for (let i = 0; i < k; i++) block(frame, w, u - hw, u + hw, top - (top / k) * i - 0.06, top - (top / k) * i, 0, run * (i + 1), 0, true)
    for (const s of [-1, 1]) {
      const a = u + s * (hw + 0.03), o = run * k + 0.08, pts: V3[] = [w.at(a, 0), w.at(a, 0, o), w.at(a, 0.12, o), w.at(a, top + 0.06, 0.05), w.at(a, top + 0.06)]
      poly(board, pts, w.dir(1, 0)); poly(board, pts, w.dir(-1, 0))
    }
  }

  // rear: a door between two sash windows
  sash(W, YN - 2.47, 1.12, 2.4, 0.34, 3); sash(W, YN + 2.18, 1.12, 2.4, 0.34, 3)
  door(W, YN - 0.56, 0.45, 2.45, 0.42); steps(W, YN - 0.56, 0.42, 2, 0.6)
  // front: one plank door up three steps
  door(E, -0.72 - YS, 0.45, 2.52, 0.42); steps(E, -0.72 - YS, 0.45, 3, 0.62)
  // south end: the braced shed door, a narrow and a wide window, the loft window
  door(S, X - 2.8, 0.06, 2.15, 0.76, false)
  if (D) for (const s of [-1, 1]) beam(frame, S.at(X - 2.8 - s * 0.7, 0.1, 0.04), S.at(X - 2.8 + s * 0.7, 2.02, 0.04), [0, -1, 0], 0.03 + 0.01 * s, 0.12, false)
  sash(S, X - 1.52, 1.07, 2.42, 0.25, 2); sash(S, X + 1.62, 1.18, 2.52, 0.32, 3); sash(S, X + 1.62, 3.88, 5.22, 0.25, 2)

  // corner boards
  if (D) for (const [w, u] of [[E, 0], [E, E.len - 0.13], [W, 0], [W, W.len - 0.13], [S, 0], [S, 2 * X - 0.13], [NS, NS.len - 0.13], [J, J.len - 0.13]] as [Wall, number][]) block(frame, w, u, u + 0.13, 0, w === J ? K : Math.max(under(-X), Math.min(under(w.at(u, 0)[0]), under(w.at(u + 0.13, 0)[0]))), 0, 0.04, 0, false)
  return { board, shake, stone, glass, dark, frame, aged }
}

if (import.meta.main) {
  for (const D of [false, true]) {
    const q = build(D)
    emit('dur-bennett-place', 'Bennett Place Farmhouse', [
      { part: q.board, material: finish('weathered-boards', 0xa58a6f, 0.95) },
      { part: q.shake, material: finish('grey-shakes', 0x8f897f, 0.95) },
      { part: q.stone, material: finish('fieldstone', 0xb2976f, 0.95) },
      { part: q.glass, material: PALETTE.window },
      { part: q.dark, material: finish('dark-planks', 0x574839, 0.95) },
      { part: q.frame, material: finish('pine-frames', 0xb9a181, 0.95) },
      ...(D ? [{ part: q.aged, material: finish('aged-boards', 0x9b8168, 0.95) }] : []),
    ], { osm: 'way/433767629', bearing: 32.4, height: 7.4 }, D)
  }
}
