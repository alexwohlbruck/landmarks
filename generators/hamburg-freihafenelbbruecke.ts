/**
 * Freihafenelbbrücke (1926-29), the road (and former port-rail) bridge over
 * the Norderelbe at the Elbbrücken, Hamburg, whole, with its three spans, as
 * it stood until 2026 — procedural, CC0-1.0, no textures.
 * bun generators/hamburg-freihafenelbbruecke.ts
 *
 * The complete bridge, not today's state. A loaded inland ship hit it on 28
 * October 2025; it has been closed to all traffic since. The Hamburg Port
 * Authority put out the removal of the middle span to tender in March 2026
 * ("Aushub des Mittelteils der Freihafenelbbrücke"), and the span has been
 * taken away: OSM's outline became the two-part multipolygon
 * relation/23070840 on 9-11 December 2026 ("Das mittlere Drittel wurde
 * entfernt"), and NordNordWest's photo of 11 December 2026 is captioned
 * "nach Abtransport des Mittelteils". The model draws all three spans, the
 * form the landmark is known by, by the lead's decision. To draw it as it
 * stands since December 2026, take `MIDDLE` out of `SPANS`.
 *
 * The middle span is evidenced like the other two: the 2024 orthophoto shows
 * it whole, with the same length, truss lines and top bracing (seven X's) as
 * its neighbours, and "Freihafenelbbrücke 1" and "2" (2015) show the whole
 * bridge side-on, three equal crescents.
 *
 * Each span is a two-hinged crescent truss ("Sichelträger"): a top chord
 * that rises from the end posts at 10.5 m over the road to 19.5 m at
 * mid-span, and an inner arch rib that springs at the bearings
 * and rises to 16 m, with verticals and diagonals between them; the
 * verticals carry on down to the deck girder as the hangers. Over the road,
 * at every panel point, a cross frame with rounded knees joins the two
 * trusses at about 6 m (the arcade the road runs through, Fotothek 1929),
 * with a longitudinal eaves beam along each truss at that height. A steel
 * portal frame closes every span end: a deep lower beam (the one with the
 * FREIHAFEN ELBBRÜCKE sign) on rounded knees, a top beam, the opening
 * between them with big rounded upper corners, and small railed platforms
 * on the top corners. A footway runs outside the west truss.
 *
 * Not drawn: the railway Elbbrücken (way/370444320) and the Neue Elbbrücke,
 * separate bridges east and south-east; the stone abutment walls with their
 * balustrades, stairs and round bastions, which stand outside the outline
 * on the banks (photos "Südansicht", "Blick aus Richtung Schumacherwerder",
 * "Fahrkorb 01"); no photo found shows stone portal towers: the span ends
 * are steel portals over stone bridgeheads (abutment walls, balustrades,
 * stairs, a round bastion at the west corner), left out as Kattwyk left out
 * its abutment; the small inspection lift cages at the deck edge ("Fahrkorb"
 * photos); the rail track on the east strip (its bed is drawn as the
 * floor's top).
 *
 * Frame: x across the bridge (+x to the east-south-east), y along it
 * (bearing 28.64, the outline's long edges, both parts within 0.1 deg), z
 * up, metres. Anchor 10.022191, 53.533072, the area centroid of both parts
 * of the outline (it falls in the middle span). Spans (from the 2024
 * orthophoto, shifted 1.2 m along y onto OSM's ends): south y -151.6 to
 * -50.6, middle -49.6 to 50.4, north 51.4 to 152.4, 100-101 m each; the river piers' centres at
 * -50.1 and 50.9. Trusses at x = -7.3 and 9.9 (the top chords in the
 * orthophoto, 17.2 m apart); footway x -10.8 to -7.6.
 *
 * Height. z = 0 is the Norderelbe's water as the map's terrain draws it
 * (Mapterhorn reads -0.4 to 0 m on the river, about NHN). The road the model
 * is built to: R = 8.0 m over that water, level over each span (ESTIMATED:
 * photo "Freihafenelbbrücke 1" scales the road 6.6 m over the water at an
 * unknown tide, against the span's 101 m; mean water about 1-1.5 m over
 * NHN; and the map's terrain reaches 7.9-8.5 m on the approaches 18 m past
 * the south end and 6.2-7.5 m at the north end). OSM has no height or ele on
 * the bridge; until ele tags are added (docs/bridge-heights.md) the map
 * guesses its roadway from the ground. No laser height: LGV's LoD2 has no
 * bridge, and there is no lidar for Germany in the tools.
 *
 * Truss heights over the road, ESTIMATED from photo "Freihafenelbbrücke 1"
 * (side-on, north span 546 px for its 101 m): top chord about 10 m at the
 * end posts, 15.5-16.5 m at the quarter points, 18-19.5 m at mid-span
 * (drawn 10.5, 16.2, 19.5); inner arch 1.2 m
 * at 4 m from the bearing, 7.8 m at 12 m, 12.8 m at the quarter points,
 * 16.0 m at mid-span; eaves beam and cross frames at 5.6-6.6 m; deck girder
 * 1.8 m deep under the road. The inner arch is the heaviest member (1.45 m
 * deep), the top chord lighter (0.85 m), as in that photo. Fourteen panels of 7.2 m a span (the top
 * lateral X bracing in the orthophoto, seven X's a span over pairs of
 * panels). Portal frame (photos "Südportal", "Freihafen Elbbrücke 05"):
 * lower beam 5.2-7.6 m, top beam 9.8-11.0 m, level with the top chord's ends. River piers: masonry, 5.5 m
 * along by 27.6 m across with rounded ends (orthophoto), cap 3.0 m over the
 * water (Dec 2026 photo), steel bearing blocks up to the deck girder.
 *
 * Sources:
 * - OSM (ODbL): the outline relation/23070840 (man_made=bridge,
 *   bridge:structure=truss, material=steel, length=308, heritage, wikidata
 *   Q1572999), outer ways way/996971242 (south) and way/1591875792 (north);
 *   the road way/129273989 (access=no) now covers only the north span; no
 *   building or building:part inside the outline.
 * - LGV Hamburg orthophoto 2024 (DOP, 20 cm; Freie und Hansestadt Hamburg,
 *   LGV, Datenlizenz Deutschland Namensnennung 2.0, dl-de/by-2-0): the
 *   spans' ends, the truss lines, the footway, the top bracing, the piers'
 *   rounded ends. Taken before the removal; all three spans show.
 * - Mapterhorn terrain (as the map draws it): water (0) between y = -105
 *   and 105; the banks rise to about 5 m at both ends (table GROUND).
 * - Published: de.wikipedia "Hamburger Elbbrücken" (Freihafenelbbrücke,
 *   1926-1929, three spans, about 308 m); NDR and entwicklungsstadt.de
 *   (6 Feb 2026) on the collision of 28 Oct 2025, the closure and the
 *   planned removal of the middle span; HPA tender "Aushub des Mittelteils
 *   der Freihafenelbbrücke" (March 2026).
 * - Photos (Wikimedia Commons, all evidence):
 *   - "Freihafenelbbrücke.Dezember 2026.nnw.jpg", NordNordWest, CC BY-SA 3.0
 *     de (11 Dec 2026): the north span after the middle was removed, its
 *     end at the bare pier, the footway, the pier's masonry block.
 *   - "Freihafen-Elbbrücke.Südansicht.nnw.jpg" and
 *     "Freihafen-Elbbrücke.Südportal.nnw.jpg", NordNordWest, CC BY-SA 3.0 de
 *     (2018): the south portal, the cross frames' arcade, the colour.
 *   - "Freihafenelbbrücke 1.jpg" and "Freihafenelbbrücke 2.jpg", An-d,
 *     CC BY-SA 3.0 (2015): the whole bridge side-on from the west; the
 *     truss heights above.
 *   - "Freihafen-Elbbrücke, Blick aus Richtung Schumacherwerder.jpg",
 *     Bernhard Diener, CC BY-SA 4.0 (2019): the south end, the inner arch
 *     landing at the bearing, the portal, the stone abutment.
 *   - "U Elbbrücken Aussichtsplattform.jpg", MissyWegner, CC BY-SA 4.0
 *     (2022): the north span's crescent web from the north-east.
 *   - "Freihafen Elbbrücke 05.jpg", "06", "07" and "Fahrkorb 01-02",
 *     GeorgHH, public domain (2007): the portal from the road, its rounded
 *     openings, the deck edge, the stone bridgehead.
 *   - "Freihafenelbbrücke + Zollgrenze + Norderelbbrücke + Neue
 *     Elbbrücke.jpg", Flor!an, CC BY-SA 4.0 (2014): the cross frames.
 *   - "Fotothek df fb-pos 0000011" and "0000040", Fritz Block, public domain
 *     (1929): the road under the cross frames, steel throughout.
 *   - "Freihafenelbbrücke bei Nacht 04.jpg", Dirtsc, CC BY-SA 4.0 (Feb
 *     2025): night, the lower structure and the inner arch lit warm, the
 *     crown dim, a lamp under every frame near the west truss.
 *
 * Replaces: the outline relation/23070840 only (no buildings under it).
 *
 * Colours from the overcast 2018-2022 photos (steel #6e6f70-#7a766e),
 * pulled to the palette's lightness: steel mid grey, the deck's floor a
 * darker steel, the piers and abutments dark masonry.
 *
 * Doubts:
 * - The road height (8.0 m) is estimated; see above.
 * - The crescent web's diagonals are drawn one a panel, sloping down toward
 *   mid-span; the real web has doubled diagonals in the end panels.
 * - The pier cap height (3.0 m) and the piers' plan are from the Dec 2026
 *   photo and the orthophoto's pier noses; the rest of the pier is under the
 *   deck and unphotographed.
 * - Night: whether the floodlights still run on the closed bridge is
 *   unknown (the night photos are from 2021 and 2025, before the collision);
 *   drawn floodlit, with the frame lamps as `lamp` beads.
 * - The middle span is gone since December 2026; see the top. OSM maps no
 *   road over it, so the map shows the model's bare deck there.
 * - The joints over the river piers are drawn as plain closed plates.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { bead, footedLoft, groundAt, merged, type GroundGrid } from './bridge-kit'
import { beam, box as roundBox, countParts, loftSolid, one, type Skin } from './sf-golden-gate-bridge'

// ---- Frame and evidence ----------------------------------------------------------

const BEARING = 28.64
const R = 8.0                       // the road (estimated; see the header)
const XW = -7.3, XE = 9.9           // truss planes
const WALK0 = -10.8, WALK1 = -7.6   // the west footway
const PANELS = 14

type Span = { y0: number; y1: number }
const SOUTH: Span = { y0: -151.6, y1: -50.6 }
const NORTH: Span = { y0: 51.4, y1: 152.4 }
/** The middle span, removed in 2026. Take it out of SPANS to draw the bridge as it stands since. */
const MIDDLE: Span = { y0: -49.6, y1: 50.4 }
const SPANS: Span[] = [SOUTH, MIDDLE, NORTH]
const RIVER_PIERS = [-50.1, 50.9]

/** Mapterhorn ground over the water, every 5 m: rows y = 105..170 (north) and -170..-105 (south), columns x = -15..15. */
const NORTH_ROWS = [
  [0.1, 0.1, 0.2, 0.3, 0.3, 0.3, 0.3], [0.2, 0.2, 0.4, 0.4, 0.5, 0.5, 0.5], [0.3, 0.4, 0.6, 0.7, 0.8, 0.9, 0.9],
  [0.5, 0.6, 0.9, 1.1, 1.2, 1.3, 1.4], [0.7, 1.0, 1.2, 1.5, 1.8, 1.9, 1.9], [1.0, 1.4, 1.7, 2.1, 2.4, 2.5, 2.6],
  [1.4, 1.8, 2.2, 2.7, 3.0, 3.3, 3.4], [1.9, 2.3, 2.9, 3.3, 3.7, 4.0, 4.1], [2.3, 2.9, 3.5, 3.9, 4.4, 4.7, 4.9],
  [2.8, 3.4, 4.0, 4.5, 5.0, 5.3, 5.6], [3.2, 3.9, 4.5, 5.1, 5.5, 5.9, 6.2], [3.6, 4.3, 4.9, 5.5, 6.0, 6.4, 6.7],
  [3.9, 4.6, 5.3, 5.9, 6.4, 6.8, 7.1], [4.1, 4.8, 5.5, 6.2, 6.7, 7.1, 7.5],
]
const SOUTH_ROWS = [ // y = -170 .. -105
  [7.4, 7.6, 7.8, 7.9, 8.1, 8.3, 8.5], [7.1, 7.3, 7.3, 7.4, 7.6, 7.8, 8.0], [6.7, 6.7, 6.7, 6.8, 6.9, 7.0, 7.2],
  [6.1, 6.0, 5.9, 5.9, 5.9, 6.0, 6.3], [5.2, 5.2, 5.0, 4.9, 4.9, 5.0, 5.2], [4.4, 4.2, 4.0, 3.9, 3.8, 3.8, 4.1],
  [3.4, 3.3, 3.1, 2.9, 2.8, 2.8, 3.0], [2.6, 2.4, 2.2, 2.0, 1.9, 1.9, 2.0], [1.8, 1.6, 1.5, 1.3, 1.2, 1.2, 1.3],
  [1.2, 1.0, 0.9, 0.8, 0.7, 0.7, 0.7], [0.7, 0.6, 0.5, 0.4, 0.3, 0.3, 0.4], [0.4, 0.4, 0.3, 0.2, 0.1, 0.1, 0.2],
  [0.2, 0.2, 0.1, 0.1, 0.1, 0.0, 0.1], [0.1, 0.1, 0.1, 0.0, 0.0, 0.0, 0.0],
]
const GROUND: GroundGrid = {
  y0: -170, x0: -15, step: 5,
  z: [...SOUTH_ROWS, ...Array.from({ length: 41 }, () => [0, 0, 0, 0, 0, 0, 0]), ...NORTH_ROWS],
}
const ground = (x: number, y: number) => Math.max(0, groundAt(GROUND, x, y))

// ---- The crescent truss -------------------------------------------------------------

/** Top chord over the road, t from 0 to 1 along the span. */
const topZ = (t: number) => R + 10.5 + 9.0 * Math.pow(Math.max(0, 1 - (1 - 2 * t) ** 2), 1.1)
/** Inner arch rib: springs at the bearings, 16 m at mid-span. */
function innerZ(t: number) {
  const s = Math.min(t, 1 - t)
  if (s < 0.04) return R - 1.0 + ((R + 1.2) - (R - 1.0)) * Math.max(0, (s - 0.008) / 0.032)
  return R + 1.2 + 14.8 * Math.pow(Math.max(0, 1 - ((t - 0.5) / 0.46) ** 2), 0.7)
}

// ---- Parts ----------------------------------------------------------------------------

const steel = new Part(), floorP = new Part(), stone = new Part(), path = new Part(), casing = new Part(), lamps = new Part()
const S = one(steel), F = one(floorP), K = one(stone), C = one(casing)
const WALK: Skin = (n) => (n[2] > 0.7 ? path : casing)

/** Eased box edges are for the detail model; the low one's are plain. */
let eased = true
const box: typeof roundBox = (skin, x0, x1, y0, y1, z0, z1, opts = {}) =>
  roundBox(skin, x0, x1, y0, y1, z0, z1, { ...opts, r: eased ? opts.r : 0 })

/** A bent member in a truss plane: one closed loft through [y, z] points, mitred at the bends, w deep and t across. */
function rib(x: number, pts: [number, number][], w: number, t: number) {
  const dir = pts.slice(1).map(([y, z], i) => {
    const dy = y - pts[i][0], dz = z - pts[i][1], L = Math.hypot(dy, dz)
    return [dy / L, dz / L]
  })
  loftSolid(S, pts.map(([y, z], i) => {
    const a = dir[Math.max(0, i - 1)], b = dir[Math.min(dir.length - 1, i)]
    const my = a[0] + b[0], mz = a[1] + b[1], m = Math.hypot(my, mz)
    // half depth along the mitre, stretched so each segment keeps its depth
    const h = w / 2 / ((my * a[0] + mz * a[1]) / m), ny = (-mz / m) * h, nz = (my / m) * h
    return [[x - t / 2, y - ny, z - nz], [x - t / 2, y + ny, z + nz], [x + t / 2, y + ny, z + nz], [x + t / 2, y - ny, z - nz]] as V3[]
  }))
}

/** A member in a truss plane x = const. */
const member = (x: number, ya: number, za: number, yb: number, zb: number, w: number, t: number) => {
  // run each member 0.15 m past its ends so joints close
  const L = Math.hypot(yb - ya, zb - za), ey = ((yb - ya) / L) * 0.15, ez = ((zb - za) / L) * 0.15
  beam(S, [x, ya - ey, za - ez], [x, yb + ey, zb + ez], w, t, [1, 0, 0])
}

function trussPlane(x: number, sp: Span, detail: boolean) {
  const L = sp.y1 - sp.y0, at = (t: number) => sp.y0 + L * t
  const chordW = 0.85, chordT = 0.8
  // Top chord and inner arch as polylines (two segments a panel in the detail model).
  const n = detail ? PANELS * 2 : PANELS
  rib(x, Array.from({ length: n + 1 }, (_, i) => [at(i / n), topZ(i / n)] as [number, number]), chordW, chordT)
  const inner: number[] = detail ? [0.008, 0.02, 0.04] : [0.008, 0.04]
  for (let i = 1; i < n; i++) if (i / n > 0.04 && i / n < 0.96) inner.push(i / n)
  inner.push(...(detail ? [0.96, 0.98, 0.992] : [0.96, 0.992]))
  rib(x, inner.map((t) => [at(t), innerZ(t)] as [number, number]), 1.45, 0.85)
  // Deck girder (the bottom chord), 1.8 m deep under the road, a closed box.
  box(S, x - 0.45, x + 0.45, sp.y0, sp.y1, R - 1.8, R + 0.5, { r: 0.15 })
  // Eaves beam along the truss at the cross frames' height.
  box(S, x - 0.3, x + 0.3, sp.y0 + 0.5, sp.y1 - 0.5, R + 5.6, R + 6.4, { r: 0.1 })
  // End posts (the portals' legs).
  for (const y of [sp.y0 + 0.75, sp.y1 - 0.75]) box(S, x - 0.6, x + 0.6, y - 0.7, y + 0.7, R - 1.8, topZ(0) + 0.5, { r: 0.15 })
  // Verticals: every panel point in the detail model, every other in the low one.
  for (let i = 1; i < PANELS; i++) {
    if (!detail && i % 2 === 1) continue
    const t = i / PANELS
    member(x, at(t), R + 0.4, at(t), topZ(t), 0.55, 0.6)
  }
  // Crescent diagonals, sloping down toward mid-span, between the top chord and the inner arch.
  for (let i = 0; i < PANELS; i++) {
    if (!detail && i % 2 === 1) continue
    const ta = i / PANELS, tb = (i + 1) / PANELS
    const [tTop, tIn] = i < PANELS / 2 ? [ta, tb] : [tb, ta]
    const zIn = Math.max(innerZ(tIn), R + 0.5)
    if (topZ(tTop) - zIn < 2.5) continue
    member(x, at(tTop), topZ(tTop) - 0.3, at(tIn), zIn, detail ? 0.45 : 0.55, 0.5)
  }
  if (detail) {
    // The inspection walk's railing along the top chord: a rail on posts.
    const m = PANELS * 2
    for (let i = 0; i < m; i++) {
      const ta = i / m, tb = (i + 1) / m
      member(x, at(ta), topZ(ta) + 1.45, at(tb), topZ(tb) + 1.45, 0.12, 0.12)
      if (i > 0) member(x, at(ta), topZ(ta) + 0.35, at(ta), topZ(ta) + 1.45, 0.12, 0.12)
    }
    // End panels' second diagonal, from the end post's foot up to the first top panel point.
    for (const [ta, tb] of [[0, 1 / PANELS], [1, 1 - 1 / PANELS]])
      member(x, at(ta), R + 1.0, at(tb), topZ(tb) - 0.4, 0.45, 0.5)
  }
}

function crossFrames(sp: Span, detail: boolean) {
  const L = sp.y1 - sp.y0, at = (t: number) => sp.y0 + L * t
  for (let i = 1; i < PANELS; i++) {
    const t = i / PANELS, y = at(t)
    // The frame's crossbeam over the road, every panel (detail) or every other (low).
    if (detail || i % 2 === 0) box(S, XW, XE, y - 0.35, y + 0.35, R + 5.6, R + 6.6, { r: 0.1 })
    if (detail) {
      // rounded knees: two straight struts in each corner
      for (const [xp, dir] of [[XW, 1], [XE, -1]] as [number, number][]) {
        beam(S, [xp + dir * 0.3, y, R + 3.6], [xp + dir * 1.4, y, R + 5.0], 0.4, 0.5, [0, 1, 0])
        beam(S, [xp + dir * 1.3, y, R + 4.9], [xp + dir * 2.6, y, R + 5.7], 0.4, 0.5, [0, 1, 0])
      }
      // Lamp under the crossbeam, over the road's west edge (night photos).
      bead(lamps, [XW + 3.2, y, R + 5.25], 0.4)
    } else if (i % 2 === 0) bead(lamps, [XW + 3.2, y, R + 5.3], 0.35, true)
    // Top lateral struts between the top chords.
    if (detail || i % 2 === 0) beam(S, [XW + 0.3, y, topZ(t) - 0.2], [XE - 0.3, y, topZ(t) - 0.2], 0.5, 0.5, [0, 1, 0])
  }
  if (detail) {
    // Top lateral X bracing over pairs of panels.
    for (let i = 0; i + 2 <= PANELS; i += 2) {
      const ta = i / PANELS, tb = (i + 2) / PANELS
      const za = topZ(Math.max(ta, 1 / PANELS)) - 0.1, zb = topZ(Math.min(tb, 1 - 1 / PANELS)) - 0.1
      const ya = at(Math.max(ta, 1 / PANELS)), yb = at(Math.min(tb, 1 - 1 / PANELS))
      beam(S, [XW + 0.4, ya, za + 0.15], [XE - 0.4, yb, zb + 0.15], 0.3, 0.3, [0, 0, 1])
      beam(S, [XE - 0.4, ya, za - 0.15], [XW + 0.4, yb, zb - 0.15], 0.3, 0.3, [0, 0, 1])
    }
  }
}

function portal(y: number, detail: boolean) {
  // The sign beam and the top beam; the openings under and over the sign
  // beam have big rounded corners (photos "Südportal", "Freihafen Elbbrücke
  // 05" and "06"), drawn as two or three straight segments each.
  box(S, XW + 0.5, XE - 0.5, y - 0.55, y + 0.55, R + 5.2, R + 7.6, { r: 0.15 })
  box(S, XW - 0.6, XE + 0.6, y - 0.6, y + 0.6, R + 9.8, R + 11.0, { r: 0.15 })
  const corner = (xLeg: number, dir: number, z0: number, z1: number, rx: number, segs: number) => {
    // a quarter round from the leg (at z0) to the beam (at z1), rx out from the leg
    const n = detail ? 3 : segs, pts: V3[] = []
    for (let k = 0; k <= n; k++) {
      const a = (Math.PI / 2) * (k / n)
      const x = xLeg + dir * rx * (1 - Math.cos(a)), z = z0 + (z1 - z0) * Math.sin(a)
      pts.push([x, y, z])
    }
    for (let k = 0; k < n; k++) beam(S, pts[k], pts[k + 1], 0.75, 0.8, [0, 1, 0])
  }
  for (const [xLeg, dir] of [[XW + 0.55, 1], [XE - 0.55, -1]] as [number, number][]) {
    corner(xLeg, dir, R + 2.4, R + 5.3, 3.0, 2)   // knees under the sign beam
    corner(xLeg, dir, R + 7.7, R + 9.9, 2.4, 1)  // the upper opening's rounded corners
  }
  if (detail) {
    // small railed platforms on the top corners
    for (const x of [XW, XE]) {
      box(S, x - 1.0, x + 1.0, y - 1.0, y + 1.0, R + 11.0, R + 11.2, { r: 0.05 })
      for (const [xa, ya, xb, yb] of [[x - 0.95, y - 0.95, x + 0.95, y - 0.95], [x - 0.95, y + 0.95, x + 0.95, y + 0.95], [x - 0.95, y - 0.95, x - 0.95, y + 0.95], [x + 0.95, y - 0.95, x + 0.95, y + 0.95]])
        beam(S, [xa, ya, R + 12.2], [xb, yb, R + 12.2], 0.1, 0.1, [0, 0, 1])
      for (const [xa, ya] of [[x - 0.95, y - 0.95], [x + 0.95, y - 0.95], [x - 0.95, y + 0.95], [x + 0.95, y + 0.95]])
        beam(S, [xa, ya, R + 11.15], [xa, ya, R + 12.25], 0.1, 0.1, [1, 0, 0])
    }
  }
}

function deck(sp: Span, detail: boolean) {
  // The floor box under the road and the old rail bed, its top 0.35 m under the road.
  box(F, XW + 0.2, XE - 0.2, sp.y0 + 0.25, sp.y1 - 0.25, R - 1.7, R - 0.35, { r: 0 })
  // The west footway: a closed slab, walking surface in `path`.
  box(WALK, WALK0, WALK1, sp.y0 + 0.25, sp.y1 - 0.25, R - 0.45, R + 0.1, { r: 0 })
  if (detail) {
    // brackets under the footway
    for (let i = 0; i <= PANELS; i++) {
      const y = sp.y0 + 0.6 + ((sp.y1 - sp.y0 - 1.2) * i) / PANELS
      beam(F, [WALK0 + 0.3, y, R - 0.5], [XW - 0.4, y, R - 1.6], 0.3, 0.35, [0, 1, 0])
    }
    // railing on the footway's outer edge: a rail on posts
    const xr = WALK0 + 0.15
    beam(C, [xr, sp.y0 + 0.3, R + 1.15], [xr, sp.y1 - 0.3, R + 1.15], 0.12, 0.12, [1, 0, 0])
    const nPost = Math.round((sp.y1 - sp.y0) / 3)
    for (let k = 0; k <= nPost; k++) {
      const y = sp.y0 + 0.4 + ((sp.y1 - sp.y0 - 0.8) * k) / nPost
      beam(C, [xr, y, R + 0.05], [xr, y, R + 1.2], 0.1, 0.1, [1, 0, 0])
    }
  }
}

/** The deck and footway carried on over a river pier, between two spans' ends. */
function joint(a: Span, b: Span, detail: boolean) {
  box(F, XW + 0.5, XE - 0.5, a.y1 - 0.25, b.y0 + 0.25, R - 1.7, R - 0.35, { r: 0 })
  box(WALK, WALK0, WALK1, a.y1 - 0.25, b.y0 + 0.25, R - 0.45, R + 0.1, { r: 0 })
  if (detail) beam(C, [WALK0 + 0.15, a.y1 - 0.3, R + 1.15], [WALK0 + 0.15, b.y0 + 0.3, R + 1.15], 0.12, 0.12, [1, 0, 0])
}

// ---- Piers and abutments ---------------------------------------------------------------

/** A pill across the bridge: from x0 to x1, `half` along y, round ends. CCW from above. */
function pill(yc: number, x0: number, x1: number, half: number, seg = 6): [number, number][] {
  const out: [number, number][] = []
  for (const [cx, a0] of [[x1 - half, -Math.PI / 2], [x0 + half, Math.PI / 2]] as [number, number][])
    for (let i = 0; i <= seg; i++) {
      const a = a0 + (Math.PI * i) / seg
      out.push([cx + half * Math.cos(a), yc + half * Math.sin(a)])
    }
  return out
}

function riverPier(yc: number, detail: boolean) {
  const plan = pill(yc, -13.0, 14.6, 2.75, detail ? 8 : 5)
  footedLoft(stone, ground, [{ plan, z: 'ground' }, { plan, z: 3.0 }], 4)
  // Bearing blocks under the trusses, up to the deck girder.
  for (const x of [XW, XE]) box(K, x - 1.3, x + 1.3, yc - 1.6, yc + 1.6, 2.9, R - 1.55, { r: 0.15 })
  // A cross wall under the floor between them.
  box(K, XW + 1.2, XE - 1.2, yc - 1.0, yc + 1.0, 2.9, R - 1.9, { r: 0 })
}

function abutment(y0: number, y1: number) {
  const plan: [number, number][] = [[WALK0 + 0.2, y0], [XE + 0.8, y0], [XE + 0.8, y1], [WALK0 + 0.2, y1]]
  footedLoft(stone, ground, [{ plan, z: 'ground' }, { plan, z: R - 1.6 }], 2.5)
}

// ---- Build --------------------------------------------------------------------------------------

function build(detail: boolean) {
  eased = detail
  for (const p of [steel, floorP, stone, path, casing, lamps]) { p.pos.length = 0; p.nrm.length = 0; p.uv.length = 0 }
  for (const sp of SPANS) {
    for (const x of [XW, XE]) trussPlane(x, sp, detail)
    crossFrames(sp, detail)
    deck(sp, detail)
    for (const y of [sp.y0 + 0.75, sp.y1 - 0.75]) portal(y, detail)
  }
  for (let i = 0; i + 1 < SPANS.length; i++) if (SPANS[i + 1].y0 - SPANS[i].y1 < 3) joint(SPANS[i], SPANS[i + 1], detail)
  for (const y of RIVER_PIERS) riverPier(y, detail)
  abutment(SOUTH.y0 - 0.1, SOUTH.y0 + 2.4)
  abutment(NORTH.y1 - 2.4, NORTH.y1 + 0.1)
}

/** Night: the trusses were lit from the deck (Dirtsc 2021, 2025): the lower structure and the inner arch's feet brightest, the crown dim. */
const flood = (p: V3, n: V3) => {
  // Brightest around the lamp row and the inner arch's springings, fading toward the crown.
  const h = p[2] - R
  if (h < -0.5) return 0
  const k = h < 8 ? 0.85 : Math.max(0.3, 0.85 - (h - 8) * 0.05)
  return k * (n[2] > 0.7 ? 0.5 : 1)
}

const STEEL = { ...finish('bridge-steel', 0x8e8f8d, 0.6), floodlight: flood }
const FLOOR = finish('deck-steel', 0x6f716f, 0.7)
const STONE = finish('pier-masonry', 0x7f7a71)
const PATH = finish('path', 0xb4ada2)
const CASING = finish('path-casing', 0x8a8a86, 0.6)
const LAMP = finish('lamp', 0x6c6e6c, 0.5)

const extras = {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the outline centroid, on the water',
  bearing: BEARING, elevation: 0, roadway: R, state: 'complete, as it stood until 2026 (the middle span was removed in December 2026)',
}

if (import.meta.main) {
  const out: [string, number, number][] = []
  for (const detail of [false, true]) {
    build(detail)
    const list = [
      { part: merged(steel), material: STEEL }, { part: merged(floorP), material: FLOOR },
      { part: merged(stone), material: STONE }, { part: merged(path), material: PATH },
      { part: merged(casing), material: CASING }, { part: merged(lamps), material: LAMP },
    ]
    const file = detail ? 'hamburg-freihafenelbbruecke.detail.glb' : 'hamburg-freihafenelbbruecke.glb'
    const [maxTris, maxBytes] = detail ? [40000, 1536 * 1024] : [6500, 250_000]
    const tris = countParts(list)
    const glb = writeGlb('Freihafenelbbrücke', list, extras)
    if (tris > maxTris) throw new Error(`${file}: ${tris} triangles, over ${maxTris}`)
    if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes, over ${maxBytes}`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
    out.push([file, tris, glb.length])
  }
  for (const [f, t, b] of out) console.log(`${f}: ${t} triangles, ${b} bytes`)
}
