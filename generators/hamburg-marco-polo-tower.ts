/**
 * Marco-Polo-Tower, HafenCity, Hamburg (Am Strandkai 3, by Hübenerstraße):
 * the 17-storey white apartment tower by Behnisch Architekten, built
 * 2007-10, whose floor slabs are each turned a few degrees against the one
 * below: original procedural geometry, CC0-1.0.
 * bun generators/hamburg-marco-polo-tower.ts
 * Writes models/hamburg-marco-polo-tower.glb (Low) and
 * models/hamburg-marco-polo-tower.detail.glb (High).
 *
 * Model frame: x east, y north, z up, metres; catalog bearing 0 (the plan
 * has no main axis). Origin = the area centroid of the OSM outline
 * way/1159267820, 9.9928300 E, 53.5395925 N. The Unilever-Haus next door is
 * a separate building and is not modelled.
 *
 * What makes it the Marco-Polo-Tower, and how each is drawn
 * 1. The stack of thick white concrete floor slabs with soft rounded noses,
 *    each slab the same irregular plan turned a few degrees against its
 *    neighbours, so the balconies bulge and the bulges drift up and round
 *    the tower. Drawn as one closed slab per floor (rounded three/four-ring
 *    edge, smooth normals) sampled in polar angle round one centre, the
 *    plan rotated by theta(k) and grown by off(k) per floor.
 * 2. The core set well back behind the slabs: floor-to-ceiling glass
 *    (`window`, lit at night) between white opaque panels, the panels
 *    mostly lining up from floor to floor.
 * 3. The glazed penthouse under a thick roof lid with a chamfered,
 *    sloping edge; flat roof with a plant housing (the oval in the DOP).
 * 4. The recessed, glazed ground floor (shops/lobby) under the first slab,
 *    on round columns (detail).
 * 5. Detail model: glass balustrades on every balcony edge (translucent
 *    `glass`), per-bay glass and panels, the columns, rounder slab noses.
 *
 * Evidence
 * - OSM way/1159267820 (building=apartments, height 55, building:levels 17,
 *   architect Behnisch Architekten, wikidata Q28805437) and its six stacked
 *   parts 1165093984 (0-9 m), 330194560 (9-17), 1165093983 (17-29),
 *   330194556 (29-41), 330194570 (41-49), 59858352 (49-55): the footprint
 *   envelope (about 38 x 38 m) and the anchor.
 * - DOP: LGV Hamburg "DOP Zeitreihe belaubt" 2024 (and 2022 for the check
 *   below), https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt,
 *   Freie und Hansestadt Hamburg, LGV, dl-de/by-2-0. Used for the roof
 *   outline (the plan polygon R below), the roof colour and the oval plant
 *   housing. This DOP is not a true orthophoto for a 55 m tower: the roof
 *   sits ~9.6 m S / 1.9 m E of the OSM footprint in 2024 and ~14 m S in
 *   2022, while low buildings and kerbs match OSM, and the lower slabs and
 *   north facade show beside the roof. So the roof SHAPE is taken from it
 *   and the POSITION from OSM.
 * - LoD2-DE Hamburg (LGV, dl-de/by-2-0): the API timed out on every try
 *   during this build; no LoD2 height was used.
 * - Published: 55 m, 17 storeys, 58 flats, widest floor the 12th, the top
 *   four floors a little smaller (de.wikipedia "Marco-Polo-Tower"; OSM).
 * - Photos (Wikimedia Commons, EVIDENCE), camera side in brackets:
 *   20230318 Marco-Polo-Tower 01/02, Flocci Nivis, CC BY 4.0 (N, across
 *     the Grasbrookhafen);
 *   Marco-Polo-Tower (Hamburg-HafenCity).ajb, Ajepbah, CC BY-SA 3.0 (NW,
 *     Am Strandkai; storey count and heights scaled from it);
 *   Marco-Polo-Tower.jpg, Thomas Wolf, CC BY 3.0 (NW across the water);
 *   Hamburg - Marco Polo Tower, Fred Romero, CC BY 2.0 (SE, from below);
 *   Marco-Polo-Tower & Unilever-Haus Hamburg-HafenCity, Gerhard kemme, CC0
 *     (S/SW from the Elbe);
 *   Wohnhochhäuser Fifty9 und Marco-Polo-Tower, Hamburg-9199, Raimond
 *     Spekking, CC BY-SA 4.0 (SSW);
 *   Unilever-Haus, Strandkai, Hamburg-9184, Raimond Spekking, CC BY-SA 4.0
 *     (SE).
 *
 * Numbers
 * - Top of roof 55.0 m: published (OSM height, de.wikipedia), taken above
 *   y = 0 (the lowest map ground under the footprint; the HafenCity plinth
 *   is in fact nearly level).
 * - Ground floor 5.0 m, then 3.0 m a storey for slabs 1-16 (slab 16 at
 *   50.0 m), penthouse glass to 53.2 m, lid 53.2-55.0 m, plant housing to
 *   56.1 m: estimated from the
 *   NW photo (ajb), where the ground storey is about 1.6 typical storeys and
 *   the 17 storeys fill the published 55 m.
 * - Plan polygon R: traced from the 2024 DOP roof (about 32 x 31 m),
 *   measured; nudged 0.5 m E and 1.5 m S to centre it in the OSM bands.
 * - Slab growth off(k) 0.6-1.7 m beyond R, widest at floor 12, the top
 *   four stepping back: estimated so the union of the turned slabs fills
 *   the OSM envelope (~38 x 38 m) and matches the photo widths.
 * - Turn theta(k): a wave of +-6 degrees over about 11 floors plus a
 *   +-10-degree alternation floor to floor; one deep side (+1.7 m) opposite
 *   a shallow one (-1.7 m) whose bearing drifts 0.45 rad a floor and jumps
 *   +-0.7 rad between floors, plus small three-lobe S-steps (+-0.6 m): estimated by matching the
 *   drift of the balcony bulges in the NW, N and S photos; "a few degrees"
 *   is all that is published. The exact per-floor outlines are INVENTED.
 * - Balcony depth (slab nose to glass) 0.7-4.6 m, deep on one side and
 *   shallow on the other, the turned slabs against
 *   one fixed core (R - 1.1 m): estimated from photos.
 * - Slab nose 1.2 m (detail, with 1.0 m glass balustrades above) and 1.5 m
 *   in the low model, which folds the light band of the balustrade into
 *   the nose: estimated from photos (the nose is about a third of a storey).
 *
 * Doubts
 * - The real slabs are not exact rotations of one plan: each floor has its
 *   own balcony outline with S-shaped steps; the rotation is an abstraction
 *   of that drift.
 * - The roof lid sweeps down about a storey on the W/SW side (photos from
 *   N, NW and S), with windows in the slope; drawn as a lid overhanging the
 *   penthouse by 2.3 m that drops 2.4 m over compass 190-270 degrees,
 *   without the windows in the slope.
 * - No licensed night photo found; night look is lit flats (`window`).
 * - The map's terrain falls about 3 m from SE to NW under the footprint; the
 *   building stands on the HafenCity flood plinth, so the low NW side may
 *   show a little more ground storey than reality.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

type P2 = [number, number]
const D = Math.PI / 180

// ===== Plan =================================================================
// Roof outline from the 2024 DOP, metres about its centroid, then nudged.
const R: P2[] = (
  [[-9.1, 15.3], [11.6, 11.1], [17.3, 3.6], [13.9, -4.2], [13.9, -5.9], [2.0, -15.6], [-11.6, -15.0], [-12.0, -3.8], [-14.6, 8.2]] as P2[]
).map(([x, y]) => [x + 0.5, y - 1.5])

/** Distance from the origin to polygon `poly` along direction `a` (radians, CCW from east). */
function rayPoly(poly: P2[], a: number): number {
  const dx = Math.cos(a), dy = Math.sin(a)
  let best = 0
  for (let i = 0; i < poly.length; i++) {
    const [x1, y1] = poly[i], [x2, y2] = poly[(i + 1) % poly.length]
    const ex = x2 - x1, ey = y2 - y1
    const den = dx * ey - dy * ex
    if (Math.abs(den) < 1e-9) continue
    const t = (x1 * ey - y1 * ex) / den, s = (x1 * dy - y1 * dx) / den
    if (t > 0 && s >= 0 && s <= 1) best = Math.max(best, t)
  }
  return best
}

/** R's radius at angle a, corners rounded by averaging over +-w. */
const SMOOTH = 6 * D
function rR(a: number): number {
  let s = 0
  const M = 9
  for (let i = 0; i < M; i++) s += rayPoly(R, a + SMOOTH * ((i / (M - 1)) * 2 - 1))
  return s / M
}

// ===== Storeys ==============================================================
const Z1 = 5.0, STOREY = 3.0, SLABS = 16
const zSlab = (k: number) => Z1 + STOREY * (k - 1) // top of slab k (1..16)
/** Slab nose height: slab and upstand (detail, glass rails above it); the low model folds the rail's light band into a deeper nose. */
const slabT = (detail: boolean) => (detail ? 1.2 : 1.5)
const PENT_TOP = 53.2, TOP = 55.0
/** How far each slab reaches beyond R: widest at floor 12, the top four smaller. */
const OFF = [0, 0.6, 0.7, 0.8, 0.9, 1.0, 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.4, 1.1, 0.8, 0.4]
/** Each slab's turn, degrees (positive = anticlockwise from above). */
const theta = (k: number) => (k === SLABS ? 0 : 6 * Math.sin((2 * Math.PI * (k - 2)) / 11) + 10 * (k % 2 ? 1 : -1))
/**
 * Balcony bulges: three lobes whose phase drifts round the tower floor by
 * floor, so the deep balconies climb diagonally across each face as in the
 * photos. Not on the penthouse slab.
 */
const bulge = (a: number, k: number) => {
  if (k >= SLABS) return 0
  // One deep side (+1.7 m) opposite a shallow one (-1.7 m), its bearing drifting
  // round the tower and jumping floor to floor, plus small three-lobe S-steps.
  const psi = 0.45 * k + (k % 2 ? 0.7 : -0.7)
  return 1.7 * Math.cos(a - psi) + Math.min(0.6, Math.max(-0.6, 0.9 * Math.cos(3 * a - 0.55 * k)))
}
const CORE = -1.1 // the glass line against R
const MIN_DEPTH = 0.7 // slab nose at least this far beyond the glass

// ===== Geometry helpers =====================================================
/** A polar ring: radius per sample angle. */
type Ring = number[]
const angles = (n: number) => Array.from({ length: n }, (_, i) => (i / n) * 2 * Math.PI)
const pt = (a: number, r: number, z: number): V3 => [Math.cos(a) * r, Math.sin(a) * r, z]

/** Outward horizontal normal of a polar ring at sample i. */
function ringNormal(A: number[], r: Ring, i: number): [number, number] {
  const n = A.length, j = (i + 1) % n, h = (i - 1 + n) % n
  const p1 = [Math.cos(A[j]) * r[j], Math.sin(A[j]) * r[j]], p0 = [Math.cos(A[h]) * r[h], Math.sin(A[h]) * r[h]]
  const tx = p1[0] - p0[0], ty = p1[1] - p0[1], l = Math.hypot(tx, ty) || 1
  return [ty / l, -tx / l]
}

/**
 * A closed slab: profile rings (dr inset from r, at z) from the bottom up,
 * smooth-shaded round the plan and over the rounded nose, with flat fans
 * top and bottom (the polar rings are star-shaped about the origin).
 */
function slab(p: Part, A: number[], r: Ring, profile: Array<[number, number, number]>, topPart?: Part, drop?: number[]) {
  const n = A.length
  const last = profile.length - 1
  const rings = profile.map(([dr, z], k) => A.map((a, i) => pt(a, r[i] - dr, k < last && drop ? z - drop[i] : z)))
  for (let k = 0; k < profile.length - 1; k++) {
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      const ni = ringNormal(A, r, i), nj = ringNormal(A, r, j)
      const nz0 = profile[k][2], nz1 = profile[k + 1][2]
      const N = (h: [number, number], nz: number): V3 => {
        const s = Math.sqrt(Math.max(0, 1 - nz * nz))
        return [h[0] * s, h[1] * s, nz]
      }
      const a0 = rings[k][i], b0 = rings[k][j], a1 = rings[k + 1][i], b1 = rings[k + 1][j]
      p.tri(a0, b0, b1, [0, 0], [0, 0], [0, 0], [N(ni, nz0), N(nj, nz0), N(nj, nz1)])
      p.tri(a0, b1, a1, [0, 0], [0, 0], [0, 0], [N(ni, nz0), N(nj, nz1), N(ni, nz1)])
    }
  }
  const bot = rings[0], top = rings[rings.length - 1]
  const zb = Math.min(...bot.map((v) => v[2])), zt = top[0][2]
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    ;(topPart ?? p).tri([0, 0, zt], top[i], top[j])
    p.tri([0, 0, zb], bot[j], bot[i])
  }
}

/** Vertical wall round a polar ring between z0 and z1, one material per segment. */
function wall(A: number[], r: Ring, z0: number, z1: number, pick: (i: number) => Part) {
  const n = A.length
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    pick(i).quad(pt(A[i], r[i], z0), pt(A[j], r[j], z0), pt(A[j], r[j], z1), pt(A[i], r[i], z1))
  }
}

// ===== Build ================================================================
function build(detail: boolean) {
  const concrete = new Part(), panel = new Part(), win = new Part(), roof = new Part(), glass = new Part()
  const N = detail ? 96 : 32
  const T = slabT(detail)
  const A = angles(N)
  const base = A.map(rR)
  const core = base.map((r) => r + CORE)

  // Rounded nose profiles: [inset, z offset from slab top, normal z].
  const prof = detail
    ? (z: number): Array<[number, number, number]> => [[0.3, z - T, -0.95], [0.06, z - T + 0.17, -0.45], [0, z - 0.3, 0.1], [0.12, z, 0.9]]
    : (z: number): Array<[number, number, number]> => [[0.25, z - T, -0.8], [0, z - 0.3, 0.05], [0.1, z, 0.9]]
  const fix = (p: Array<[number, number, number]>) => p.map(([d, z, nz]) => [d, z, nz] as [number, number, number])

  const slabR: Ring[] = []
  for (let k = 1; k <= SLABS; k++) {
    const th = theta(k) * D
    const r = A.map((a, i) => Math.max(rR(a - th) + OFF[k] + bulge(a, k), core[i] + MIN_DEPTH))
    // The top slab carries only the penthouse: it follows R, slightly grown.
    slabR[k] = r
    slab(concrete, A, r, fix(prof(zSlab(k))))
  }
  // Check: every slab clears the glass by MIN_DEPTH - nose inset > 6 cm.
  for (let k = 1; k <= SLABS; k++) for (let i = 0; i < N; i++) if (slabR[k][i] - 0.3 - core[i] < 0.06) throw new Error(`slab ${k} meets the core`)

  // Core storeys: glass with white panels, panels lining up floor to floor.
  const panelAt = (i: number, k: number) => {
    if (detail) {
      const m = i % 4
      return m === 0 || (m === 2 && (k + Math.floor(i / 4)) % 3 === 0)
    }
    return i % 3 === 0
  }
  for (let k = 1; k < SLABS; k++) {
    const z0 = zSlab(k) - 0.2, z1 = zSlab(k + 1) - T + 0.2
    wall(A, core, z0, z1, (i) => (panelAt(i, k) ? panel : win))
  }

  // Ground floor: shop and lobby glazing set back 1.6 m under slab 1.
  const lobby = core.map((r) => r - 1.6)
  wall(A, lobby, 0, zSlab(1) - T + 0.2, (i) => {
    return detail && i % 6 === 0 ? panel : win
  })
  for (let i = 0; i < N; i++) concrete.tri([0, 0, 0], pt(A[(i + 1) % N], lobby[(i + 1) % N], 0), pt(A[i], lobby[i], 0))

  // Penthouse: tall glass set back under the lid, white panels at the corners.
  const pent = base.map((r) => r - 1.8)
  // The lid sweeps down about a storey on the W/SW side (photos from N, NW
  // and S): compass 190-270 degrees, i.e. 180-260 degrees from east.
  const lidDrop = A.map((a) => {
    const d = Math.abs((((a / D - 220) % 360) + 540) % 360 - 180)
    const t = Math.min(1, Math.max(0, (50 - d) / 25))
    return 2.4 * t * t * (3 - 2 * t)
  })
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, z0 = zSlab(SLABS) - 0.2
    const part = i % (detail ? 8 : 6) === 0 ? panel : win
    part.quad(pt(A[i], pent[i], z0), pt(A[j], pent[j], z0), pt(A[j], pent[j], PENT_TOP + 0.2 - lidDrop[j]), pt(A[i], pent[i], PENT_TOP + 0.2 - lidDrop[i]))
  }
  for (let i = 0; i < N; i++) if (slabR[SLABS][i] - 0.3 - pent[i] < 0.06) throw new Error('penthouse')

  // Roof lid: chamfered rim rising from the eave at R to the flat roof.
  const lidProf: Array<[number, number, number]> = detail
    ? [[-0.5, PENT_TOP, -0.9], [-0.8, PENT_TOP + 0.4, 0], [0.1, PENT_TOP + 1.0, 0.6], [1.8, TOP, 0.75]]
    : [[-0.5, PENT_TOP, -0.9], [-0.8, PENT_TOP + 0.4, 0], [1.8, TOP, 0.7]]
  slab(concrete, A, base, lidProf, roof, lidDrop)

  // Oval plant housing on the roof (DOP), about 6.5 x 2.2 m, 1.4 m tall.
  {
    const cx = 11.0, cy = 0.1, ax = 3.2, ay = 1.1, h = 1.1, m = detail ? 16 : 10
    const ring = (z: number, s: number): V3[] => Array.from({ length: m }, (_, i) => {
      const a = (i / m) * 2 * Math.PI
      return [cx + Math.cos(a) * ax * s, cy + Math.sin(a) * ay * s, z]
    })
    const b = ring(TOP - 0.3, 1), t = ring(TOP + h, 0.92)
    panel.loft([b, t])
    panel.cap(t, true)
  }

  if (detail) {
    // Glass balustrades, 1.0 m, 0.15 m in from the nose, where the balcony is deep.
    for (let k = 1; k <= SLABS; k++) {
      const r = slabR[k], z = zSlab(k)
      const inner = k === SLABS ? pent : core
      for (let i = 0; i < N; i++) {
        const j = (i + 1) % N
        if (r[i] - inner[i] < 1.2 || r[j] - inner[j] < 1.2) continue
        if (k === SLABS && (lidDrop[i] > 0.3 || lidDrop[j] > 0.3)) continue
        const a0 = pt(A[i], r[i] - 0.15 - 0.12, z - 0.05), b0 = pt(A[j], r[j] - 0.15 - 0.12, z - 0.05)
        const a1: V3 = [a0[0], a0[1], z + 1.0], b1: V3 = [b0[0], b0[1], z + 1.0]
        glass.quad(a0, b0, b1, a1)
      }
    }
    // Round columns under slab 1, about every 6.5 m, 0.8 m in from the nose.
    const r1 = slabR[1]
    let acc = 99
    for (let i = 0; i < N; i++) {
      const j = (i + 1) % N
      const seg = Math.hypot(r1[j] * Math.cos(A[j]) - r1[i] * Math.cos(A[i]), r1[j] * Math.sin(A[j]) - r1[i] * Math.sin(A[i]))
      acc += seg
      if (acc < 6.5 || r1[i] - lobby[i] < 2.2) continue
      acc = 0
      const c = pt(A[i], r1[i] - 0.8, 0)
      const ring = (z: number): V3[] => Array.from({ length: 10 }, (_, q) => {
        const a = (q / 10) * 2 * Math.PI
        return [c[0] + Math.cos(a) * 0.3, c[1] + Math.sin(a) * 0.3, z]
      })
      concrete.loft([ring(0), ring(zSlab(1) - T + 0.15)])
    }
  }

  return { concrete, panel, win, roof, glass }
}

// ===== Materials ============================================================
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts: Array<{ part: Part; material: MaterialSpec }> = [
      { part: m.concrete, material: { ...finish('marco-polo-concrete', 0xe9e8e3) } },
      { part: m.panel, material: { ...finish('marco-polo-panel', 0xd5d8d6) } },
      { part: m.win, material: { ...PALETTE.window, color: 0x8399ab } },
      { part: m.roof, material: { ...PALETTE.roof, color: 0x8b939c } },
    ]
    if (detail) parts.push({ part: m.glass, material: { ...PALETTE.glass, color: 0x9fc6db, opacity: 0.3, doubleSided: true } })
    const name = detail ? 'hamburg-marco-polo-tower.detail' : 'hamburg-marco-polo-tower'
    const glb = writeGlb('hamburg-marco-polo-tower', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
