/**
 * Tanzende Türme (Dancing Towers, "Tango Towers"), Reeperbahn 1, St. Pauli,
 * Hamburg: the two office towers by BRT Architekten (Bothe Richter
 * Teherani), 2009-12, whose glass facades kink part-way up as if the two
 * were leaning into and away from each other: original procedural
 * geometry, CC0-1.0.
 * bun generators/hamburg-tanzende-tuerme.ts
 * Writes models/hamburg-tanzende-tuerme.glb (Low) and
 * models/hamburg-tanzende-tuerme.detail.glb (High).
 *
 * ONE model: OSM maps one outline (way/181630348) with three parts, the
 * south tower (85 m), the north tower (75 m) and a 70 m glazed link
 * between them (way/1383596417), and the photos show that link as a
 * recessed glass slot joining the towers from the ground to about 70 m
 * (p03 from the west, p10 from the NE, p00 from below). The towers meet
 * above ground, so by the one-building rule they are one model.
 *
 * Model frame: x east, y north, z up, metres; catalog bearing 0 (the plan
 * is drawn in true coordinates, the towers' long axis runs about 81 deg).
 * Origin = the area centroid of way/181630348, 9.9681859 E, 53.5496202 N.
 *
 * What makes it the Tanzende Türme, and how each is drawn
 * 1. Two slab towers side by side, trapezoids in plan (long faces about
 *    81 deg, the west ends about 10 deg, the east ends about 30 deg), of
 *    different heights (85 and 75 m), joined by a recessed glass link.
 * 2. The kinks: each tower is two stacked prisms whose rings are shifted
 *    against each other, so every facade folds along one storey line. The
 *    south tower folds high (after storey 16, ~56 m), the north tower low
 *    (after storey 6, ~21 m). Below its fold the north tower twists (its
 *    west end leans north, its east end south); above it the tower leans
 *    east. The south tower's east end leans north up to its fold, then the
 *    whole top leans back south-west. Drawn as rings at the ground, the fold
 *    and the roof, each corner with its own offset, lofted in bilinear
 *    strips so the twisted faces stay closed.
 * 3. The facade: dark windows in a light, grey-green glass frame, a fine
 *    even grid ("dark glass with light stripes"). Low: panels two bays
 *    wide (long faces) or one bay (ends) and two or three storeys tall,
 *    with light piers and spandrels; detail: one panel per bay and storey.
 *    Windows and frame are a flush mosaic of the same surface (no
 *    overlapping faces).
 * 4. A storey-high glass screen round each roof (light, frameless), with
 *    the plant behind it.
 * 5. The link: dark glass with dark floor bands, recessed between the
 *    towers, flat roof at 70 m; the entrance at its foot on the east side.
 *
 * Evidence
 * - OSM way/181630348 (building=office, 24 levels, height 85, architect
 *   Bothe Richter Teherani, 2012, wikidata Q1285521) and parts
 *   way/284578901 (south tower, 24 levels, 85 m), way/284578900 (north
 *   tower, 22 levels, 75 m), way/1383596417 (link, 21 levels, 70 m).
 *   The outline matches the ROOFS in the 2024 DOP (it was traced on an
 *   aerial), except the south tower's east end, where OSM reaches about 4 m
 *   further east than the roof: the upper part of that tower leans back
 *   west (p05, p14), so the outline there is the lower facade.
 * - DOP: LGV Hamburg "DOP Zeitreihe belaubt" 2024, 10 cm resampled,
 *   https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt, Freie und
 *   Hansestadt Hamburg, LGV, dl-de/by-2-0: roof outlines, the link's
 *   lower roof between the towers, the plant on the roofs.
 * - LoD2-DE Hamburg (LGV, dl-de/by-2-0): the API timed out on every try
 *   (three tries, 25-40 m boxes); no LoD2 height was used.
 * - Published: 85 m and 75 m, 24 and 22 storeys, completed 2012
 *   (de.wikipedia "Tanzende Türme"; OSM).
 * - Photos (Wikimedia Commons, all EVIDENCE), camera side in brackets:
 *   p03 Hamburg-St. Pauli Tanzende Türme 01, Huhu Uet, CC BY 3.0 (W, along
 *     the Reeperbahn: west ends, link, the north tower's low fold);
 *   p05 Hamburg-St. Pauli Tanzende Türme 03, Huhu Uet, CC BY 3.0 (S, from
 *     the Landungsbrücken: south face, the south tower's high fold);
 *   p06 Tanzende Türme in Hamburg 01, Kritzolina, CC BY-SA 4.0 (E, from
 *     St. Michaelis: both east ends and both folds);
 *   p18 Tanzende Türme - Hamburg 01, H. Zell, CC BY-SA 3.0 (E, the same);
 *   p10 Tanzende Türme (Hamburg-St. Pauli).1.phb.ajb, Ajepbah, CC BY-SA 3.0
 *     de (NE, from the balloon over the Heiligengeistfeld: the link);
 *   p13 Tanzende Türme (Hamburg-St. Pauli).4.phb.ajb, Ajepbah, CC BY-SA 3.0
 *     de (SE, from above);
 *   p14 Tanzende Türme from south, SKopp, CC BY 4.0 (S);
 *   p00/p01 Hamburg - Tanzende Türme / (2), Fred Romero, CC BY 2.0 (from
 *     below: link, facade grid);
 *   p08 Tanzende Türme in Hamburg 03, Kritzolina, CC BY-SA 4.0 (facade
 *     close-up: colours);
 *   p17 Tanzende Türme-St. Pauli-2025-12-msu-2--8224, Matthias Süßen,
 *     CC BY-SA 4.0, and p24 Tanzende Tuerme am Abend 03.2014, Wikiuka,
 *     CC BY-SA 3.0 (night: lit office windows).
 *
 * Numbers
 * - Heights: south tower 85.0 m to the top of its roof screen, north tower
 *   75.0 m, link 70.0 m: published (OSM, de.wikipedia).
 * - Storeys: ground floor 4.5 m, then 3.45 m (south, 22 storeys, roof at
 *   80.4 m and a 4.6 m screen) and 3.35 m (north, 20 storeys, roof at
 *   71.5 m and a 3.5 m screen): estimated, to fit the published heights
 *   and the screen heights in p03 (south screen about 1.4 storeys, north
 *   about 1).
 * - Fold heights: south after storey 16 (56.25 m), counted from the top in
 *   p05 (7.7 storeys above the fold) and p06/p18 (8); north after storey 6
 *   (21.25 m), counted in p06/p18 (about 15.5 storeys above) and p03.
 * - Lean offsets (estimated from the photos, scaled by the storey height):
 *   south tower: the fold ring is the OSM outline moved 2.2 m east; from
 *   the ground to the fold the east end leans 3.4 m north (p06, p13, p18),
 *   the west end 0.8 m (p03); above the fold the top moves 2.6-3.2 m south
 *   (p06, p03) and 5.0-5.6 m west (p05, p14), so the roof lands on the OSM
 *   outline's west edge and about 4 m short of its east end, as in the DOP.
 *   North tower: below the fold the west end leans 2.5 m north (p03), the
 *   east end 2.5 m south (p06); above it the tower leans 3.0 m east (p05,
 *   p14) and its east end 2.0 m north (p06); the roof sits on the OSM
 *   outline (DOP).
 * - Bays: long faces about 1.9 m (about 20 columns on the south face in
 *   p05), ends about 3.6 m (6 columns in p06): counted. The low model pairs
 *   the long-face bays and groups two or three storeys per panel.
 * - Plan corners: OSM (the small notches at the link and the south-east
 *   corner straightened).
 * - Elevation 0. The map's terrain rises about 4.5 m from the west end to
 *   the east end under the footprint, so the east lobby storey is mostly
 *   below the drawn ground; the real site does slope that way along the
 *   Reeperbahn.
 *
 * Doubts
 * - The folds are drawn as pure shears and twists of one plan; the real
 *   facades fold along slightly different lines face by face, and the
 *   floor plates change a little in size. Lean magnitudes are +-1 m.
 * - The west end of the north tower above its fold: no photo shows its
 *   east-west lean; taken equal to the east end's.
 * - Rooftop plant boxes are simplified from the DOP; heights invented
 *   (kept below the screens, as in the photos).
 * - Night: office windows glow (`window`); the link's glass too.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type P2 = [number, number]
const CX = 0.391, CY = 1.134 // centroid of way/181630348 in the 9.96818/53.54961 frame
const at = (p: P2): P2 => [p[0] - CX, p[1] - CY]
const add = (p: P2, d: P2): P2 => [p[0] + d[0], p[1] + d[1]]

// ===== Plans (CCW from above: SW, SE, NE, NW) ================================
const S_PLAN: P2[] = [[-18.57, -22.71], [18.8, -16.6], [29.99, 2.08], [-14.9, -4.6]].map((p) => at(p as P2))
const N_PLAN: P2[] = [[-26.55, 0.55], [16.73, 7.71], [24.15, 21.69], [-22.79, 19.94]].map((p) => at(p as P2))
/** Link between the towers (OSM way/1383596417), corners SW, SE, NE, NW. */
const LINK_OSM: P2[] = [[-9.05, -3.64], [10.19, -0.81], [9.16, 6.47], [-10.14, 3.26]].map((p) => at(p as P2))

type Tower = {
  /** Ring corner offsets at the ground, the fold and the roof, per corner. */
  rings: Array<{ z: number; ring: P2[] }>
  roofZ: number
  topZ: number
  /** Storey lines: ground floor, then each storey; the fold is one of them. */
  storeys: number[]
  foldIndex: number
  /** Low-model storey groups per section (counts of storeys, the ground floor its own). */
  groupsLow: number[][]
}

function shifted(plan: P2[], d: P2[]): P2[] {
  return plan.map((p, i) => add(p, d[i]))
}

// South tower: fold after storey 16. Offsets per corner [SW, SE, NE, NW].
const S_STOREY = 3.45
const S_FOLD = 4.5 + 15 * S_STOREY // 56.25
const S_ROOF = 4.5 + 22 * S_STOREY // 80.4
const sFold = shifted(S_PLAN, [[2.2, 0], [2.2, 0], [2.2, 0], [2.2, 0]])
const south: Tower = {
  rings: [
    { z: 0, ring: shifted(sFold, [[0, -0.8], [0, -3.4], [0, -3.4], [0, -0.8]]) },
    { z: S_FOLD, ring: sFold },
    { z: S_ROOF, ring: shifted(S_PLAN, [[-2.8, -2.6], [-3.4, -3.2], [-3.4, -3.2], [-2.8, -2.6]]) },
  ],
  roofZ: S_ROOF,
  topZ: 85.0,
  storeys: [0, ...Array.from({ length: 23 }, (_, k) => 4.5 + k * S_STOREY)],
  foldIndex: 16,
  groupsLow: [[1, 2, 2, 2, 3, 2, 2, 2], [2, 3, 2]],
}

// North tower: fold after storey 6; the roof on the OSM outline.
const N_STOREY = 3.35
const N_FOLD = 4.5 + 5 * N_STOREY // 21.25
const N_ROOF = 4.5 + 20 * N_STOREY // 71.5
const nFold = shifted(N_PLAN, [[-3.0, 0], [-3.0, -2.0], [-3.0, -2.0], [-3.0, 0]])
const north: Tower = {
  rings: [
    { z: 0, ring: shifted(nFold, [[0, -2.5], [0, 2.5], [0, 2.5], [0, -2.5]]) },
    { z: N_FOLD, ring: nFold },
    { z: N_ROOF, ring: N_PLAN },
  ],
  roofZ: N_ROOF,
  topZ: 75.0,
  storeys: [0, ...Array.from({ length: 21 }, (_, k) => 4.5 + k * N_STOREY)],
  foldIndex: 6,
  groupsLow: [[1, 2, 3], [3, 2, 2, 2, 2, 2, 2]],
}

const LINK_TOP = 70.0
const LINK_STOREY = N_STOREY

/** The tower's ring at height z (linear between the levels, extrapolated above the roof). */
function ringAt(t: Tower, z: number): P2[] {
  const r = t.rings
  let k = 0
  while (k < r.length - 2 && z > r[k + 1].z) k++
  const a = r[k], b = r[k + 1], s = (z - a.z) / (b.z - a.z)
  return a.ring.map((p, i) => [p[0] + (b.ring[i][0] - p[0]) * s, p[1] + (b.ring[i][1] - p[1]) * s])
}

/** Point on face i (corner i to i+1) at u in 0..1 and height z. */
function facePt(t: Tower, i: number, u: number, z: number): V3 {
  const r = ringAt(t, z), a = r[i], b = r[(i + 1) % 4]
  return [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, z]
}

function inside(poly: P2[], x: number, y: number) {
  let c = false
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j]
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c
  }
  return c
}

/** Inset a convex CCW polygon by d. */
function inset(poly: P2[], d: number): P2[] {
  const n = poly.length
  const lines = poly.map((p, i) => {
    const q = poly[(i + 1) % n], dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy)
    const nx = -dy / l, ny = dx / l // inward for CCW
    return { p: [p[0] + nx * d, p[1] + ny * d] as P2, d: [dx, dy] as P2 }
  })
  return lines.map((L, i) => {
    const M = lines[(i - 1 + n) % n]
    const den = M.d[0] * L.d[1] - M.d[1] * L.d[0]
    const t = ((L.p[0] - M.p[0]) * L.d[1] - (L.p[1] - M.p[1]) * L.d[0]) / den
    return [M.p[0] + M.d[0] * t, M.p[1] + M.d[1] * t] as P2
  })
}

type Parts = { frame: Part; win: Part; roof: Part; screen: Part; link: Part; door: Part }

// The link polygon pushed 4 m into both towers (its long sides run N-S).
function linkPoly(): P2[] {
  const [sw, se, ne, nw] = LINK_OSM
  const ext = (a: P2, b: P2, m: number): P2 => {
    const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy)
    return [a[0] - (dx / l) * m, a[1] - (dy / l) * m]
  }
  return [ext(sw, nw, 4), ext(se, ne, 4), ext(ne, se, 4), ext(nw, sw, 4)]
}
const LINK = linkPoly()

// ===== Towers =================================================================
function tower(t: Tower, P: Parts, detail: boolean) {
  const SP = detail ? 0.95 : 1.3 // spandrel
  // Section bands: list of [z0, z1, storeys-in-group] per section.
  const zs = t.storeys
  const groups: Array<{ z0: number; z1: number; section: number }> = []
  if (detail) {
    for (let k = 0; k < zs.length - 1; k++) groups.push({ z0: zs[k], z1: zs[k + 1], section: k < t.foldIndex ? 0 : 1 })
  } else {
    let k = 0
    t.groupsLow.forEach((sec, s) => {
      for (const n of sec) {
        groups.push({ z0: zs[k], z1: zs[k + n], section: s })
        k += n
      }
    })
  }
  for (let i = 0; i < 4; i++) {
    const r0 = t.rings[1].ring, a = r0[i], b = r0[(i + 1) % 4]
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const long = L > 30
    const bay = long ? (detail ? 1.9 : 3.8) : 3.6
    const nb = Math.max(1, Math.round(L / bay))
    const pierHalf = (long ? (detail ? 0.3 : 0.8) : detail ? 0.55 : 0.75) / L // in u
    const strip = (part: Part, u0: number, u1: number, z0: number, z1: number) =>
      part.quad(facePt(t, i, u0, z0), facePt(t, i, u1, z0), facePt(t, i, u1, z1), facePt(t, i, u0, z1))
    for (let g = 0; g < groups.length; g++) {
      const { z0, z1 } = groups[g]
      const last = g === groups.length - 1
      const sp = g === 0 ? 0.35 : SP
      strip(P.frame, 0, 1, z0, z0 + sp)
      const wTop = last ? z1 - 0.5 : z1
      // Piers and windows.
      let u = 0
      for (let j = 0; j < nb; j++) {
        const w0 = j / nb + pierHalf, w1 = (j + 1) / nb - pierHalf
        const mid = facePt(t, i, (w0 + w1) / 2, (z0 + wTop) / 2)
        const hidden = mid[2] < LINK_TOP && inside(LINK, mid[0], mid[1])
        if (hidden) continue
        strip(P.frame, u, w0, z0 + sp, wTop)
        strip(P.win, w0, w1, z0 + sp, wTop)
        u = w1
      }
      strip(P.frame, u, 1, z0 + sp, wTop)
      if (last) strip(P.frame, 0, 1, wTop, z1)
    }
    // Roof screen: outer face; the detail model carries the frame piers up through it.
    if (detail) {
      let u = 0
      for (let j = 0; j < nb; j++) {
        const w0 = j / nb + pierHalf * 0.6, w1 = (j + 1) / nb - pierHalf * 0.6
        strip(P.frame, u, w0, t.roofZ, t.topZ)
        strip(P.screen, w0, w1, t.roofZ, t.topZ)
        u = w1
      }
      strip(P.frame, u, 1, t.roofZ, t.topZ)
    } else strip(P.screen, 0, 1, t.roofZ, t.topZ)
  }
  // Screen: inner faces and top, 0.3 m thick, following the lean.
  const outerTop = ringAt(t, t.topZ), outerRoof = ringAt(t, t.roofZ)
  const inTop = inset(outerTop, 0.3), inRoof = inset(outerRoof, 0.3)
  const v = (p: P2, z: number): V3 => [p[0], p[1], z]
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4
    P.screen.quad(v(inRoof[j], t.roofZ), v(inRoof[i], t.roofZ), v(inTop[i], t.topZ), v(inTop[j], t.topZ))
    P.screen.quad(v(outerTop[i], t.topZ), v(outerTop[j], t.topZ), v(inTop[j], t.topZ), v(inTop[i], t.topZ))
  }
  // Roof deck inside the screen, and the bottom.
  P.roof.cap(inRoof.map((p) => v(p, t.roofZ)), true)
  P.frame.cap(t.rings[0].ring.map((p) => v(p, 0)), false)
  return inRoof
}

/** A closed box (no bottom) on the roof: centre, half sizes along the tower axis (~81 deg), height. */
function box(part: Part, c: P2, hx: number, hy: number, z0: number, h: number, ang = 81) {
  const a = ((90 - ang) * Math.PI) / 180 // angle from east, CCW
  const ex: P2 = [Math.cos(a), Math.sin(a)], ey: P2 = [-Math.sin(a), Math.cos(a)]
  const pts: P2[] = [[-hx, -hy], [hx, -hy], [hx, hy], [-hx, hy]].map(([x, y]) => [c[0] + ex[0] * x + ey[0] * y, c[1] + ex[1] * x + ey[1] * y])
  const b = pts.map((p) => [p[0], p[1], z0] as V3), t = pts.map((p) => [p[0], p[1], z0 + h] as V3)
  part.loft([b, t])
  part.cap(t, true)
}

function centroid(r: P2[]): P2 {
  return [r.reduce((s, p) => s + p[0], 0) / r.length, r.reduce((s, p) => s + p[1], 0) / r.length]
}

// ===== Link ===================================================================
function link(P: Parts, detail: boolean) {
  const v = (p: P2, z: number): V3 => [p[0], p[1], z]
  const L = LINK
  // Only the east (SE-NE) and west (NW-SW) faces show; the others are inside the towers.
  const faces: Array<[P2, P2, boolean]> = [[L[1], L[2], true], [L[3], L[0], false]]
  const n = Math.round((LINK_TOP - 4.5 - 1.8) / LINK_STOREY) // storeys above the lobby
  for (const [a, b, east] of faces) {
    const pt = (u: number, z: number): V3 => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, z]
    const q = (part: Part, u0: number, u1: number, z0: number, z1: number) => part.quad(pt(u0, z0), pt(u1, z0), pt(u1, z1), pt(u0, z1))
    // Lobby: glazed (entrance on the east face).
    q(P.link, 0, 1, 0, 0.3)
    q(east ? P.door : P.win, 0, 1, 0.3, 4.5)
    const step = detail ? 1 : 2
    let z = 4.5
    for (let k = 0; k < n; k += step) {
      const z1 = Math.min(4.5 + (k + step) * LINK_STOREY, LINK_TOP - 1.8)
      q(P.link, 0, 1, z, z + 0.7)
      q(P.win, 0, 1, z + 0.7, z1)
      z = z1
    }
    q(P.link, 0, 1, z, LINK_TOP)
  }
  // Long sides (inside the towers) closed anyway, and the roof.
  P.link.quad(v(L[0], 0), v(L[1], 0), v(L[1], LINK_TOP), v(L[0], LINK_TOP))
  P.link.quad(v(L[2], 0), v(L[3], 0), v(L[3], LINK_TOP), v(L[2], LINK_TOP))
  P.roof.cap(L.map((p) => v(p, LINK_TOP)), true)
}

// ===== Build ==================================================================
function build(detail: boolean) {
  const P: Parts = { frame: new Part(), win: new Part(), roof: new Part(), screen: new Part(), link: new Part(), door: new Part() }
  const sRoof = tower(south, P, detail)
  const nRoof = tower(north, P, detail)
  link(P, detail)
  // Rooftop plant behind the screens (DOP), placed about each roof's centre.
  const sc = centroid(sRoof), nc = centroid(nRoof)
  box(P.frame, add(sc, [-2, 1]), 12, 3.5, south.roofZ, 3.0)
  box(P.frame, add(sc, [12, 3]), 3, 2.5, south.roofZ, 2.2)
  box(P.frame, add(nc, [-14, -1]), 6, 4.5, north.roofZ, 2.6)
  box(P.frame, add(nc, [1, -0.5]), 6.5, 4, north.roofZ, 2.0)
  box(P.frame, add(nc, [12.5, 2.5]), 3.5, 2.8, north.roofZ, 2.4)
  if (detail) {
    // Plant detail: cooling units and stair/lift overruns (DOP), a gantry rail.
    box(P.roof, add(sc, [-6, 1]), 3, 2.2, south.roofZ + 3.0, 0.8)
    box(P.roof, add(sc, [4, 1]), 3, 2.2, south.roofZ + 3.0, 0.8)
    box(P.roof, add(nc, [12.5, 2.5]), 2.4, 1.8, north.roofZ + 2.4, 0.6)
    box(P.roof, add(nc, [-14, -1]), 4.5, 3.2, north.roofZ + 2.6, 0.4)
  }
  return P
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const P = build(detail)
    const parts: Array<{ part: Part; material: MaterialSpec }> = [
      { part: P.frame, material: finish('tanzende-glass-frame', 0x95adab) },
      { part: P.win, material: { ...PALETTE.window, color: 0x5c6d78 } },
      { part: P.roof, material: { ...PALETTE.roof } },
      { part: P.screen, material: { ...PALETTE.glass, color: 0xbcd6d8 } },
      { part: P.link, material: finish('tanzende-link-frame', 0x4a4f57) },
      { part: P.door, material: { ...PALETTE.entrance } },
    ]
    const name = detail ? 'hamburg-tanzende-tuerme.detail' : 'hamburg-tanzende-tuerme'
    const glb = writeGlb('hamburg-tanzende-tuerme', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
