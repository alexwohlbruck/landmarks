/**
 * Peace Pagoda (平和塔), Peace Plaza, Japan Center, San Francisco.
 * Procedural, CC0-1.0.
 * bun generators/sf-peace-pagoda.ts
 *
 * Writes models/sf-peace-pagoda.glb (low) and models/sf-peace-pagoda.detail.glb
 * (detail: sixteen ribs under every eave with the curved bracket arms on the
 * eight main ones, the paired blocks on every rim, the drum pilasters, open
 * sōrin hoops with spokes, the lotus petals and the crossed flame plates).
 *
 * A five-tier reinforced-concrete stupa designed by Yoshirō Taniguchi as a
 * gift from Osaka, San Francisco's sister city; dedicated March 1968 (en.wikipedia
 * "San Francisco Peace Pagoda"; the 1965 SF Redevelopment Agency brochure "The
 * Peace Pagoda: Its Beauty and Its Spirit", on Commons). Published height
 * 100 ft (30.5 m).
 *
 * Map frame: x east, y north, z up, metres; bearing 0 (the pagoda is round;
 * the octagonal plinth's flats and the eight main ribs face the cardinal
 * points and the diagonals, as Peace Plaza is laid out on the north-south
 * street grid). Origin: the centroid of OSM way/1458363734,
 * (-122.4298552, 37.7850698). y = 0 is the plaza on the east side of the
 * plinth, the lowest ground under the footprint.
 *
 * Ground storey: sixteen narrow piers (Fastily 2018 shows many close piers
 * and slots), the eight on the main ribs with pilasters in the detail.
 *
 * Identity, in order: five stacked, round, dish-like eaves, each a thin flat
 * disc with a white fascia and a deep ribbed underside, stepping in from the
 * widest at the bottom; the open look between them, a ring of piers with dark
 * slots under each eave and the bracket arms springing to the soffit; the tall
 * green-bronze sōrin with nine rings, gilt flame and jewel; dark green-grey
 * copper roof cones (the lowest clearly seen); the stepped dark granite plinth.
 *
 * Evidence:
 *  - OSM: outline way/1458363734 (building=pagoda, height=0.01, r ≈ 6.5 m
 *    circle); parts way/1457621863 (4–6 m, r ≈ 6.5), way/1458366356 (7.5–9.5,
 *    r 6.2), way/1458366354 (11–13, r 5.9), way/1458366357 (14.5–16.5,
 *    r 5.5), way/1458366358 (18–20, r 5.2), way/1458366355 (core, 18 m,
 *    r 2.0), way/1458346185 (spire 18–28, r 0.65). The OSM heights are
 *    mapper estimates and are replaced by lidar below; the circles are drawn
 *    by hand and run ~0.4 m small against lidar.
 *  - lidar: USGS 3DEP CA_SanFrancisco_1_B23 (2023 flight), 0.5 m grid
 *    (tools/lidar.py, ground_min 43.13 m NAVD88; the plaza east of the plinth
 *    reads 3.8 m above it, which is this model's y = 0). Measured above y = 0:
 *    rim tops 4.8 / 8.4 / 11.7 / 15.0 / 18.4 m (flat bands in the surface
 *    model, ±0.2); rim radii 7.3 / 6.6 / 6.1 / 5.7 / 5.35 m (outer edge of
 *    each band, averaged over eight sectors, half a cell taken off); the top
 *    roof rises from 18.4 at r 5.3 to 19.7 at r 1.2 (slope 0.32); the sōrin's
 *    highest return 30.5 m, which matches the published 100 ft.
 *  - photo-scaled: drum radii 2.6 (ground-storey piers, Highsmith's
 *    straight-on view, whose tier widths agree with the lidar radii to
 *    0.05 m) and 2.5 / 2.4 / 2.35 / 2.3 for the upper drums (goatling's
 *    near-level telephoto view, drum width over tier width); fascia 0.8 m
 *    (goatling's finial view reads 0.6 m; drawn 0.8 so every eave edge reads
 *    as the bold white band of Highsmith and Fastily; it hangs from the
 *    lidar rim tops, so no measured height moves). The soffit is a shallow inverted cone, 0.6 m
 *    higher at the drum than at the fascia's foot (estimated: from below it
 *    reads as a broad dish, and the drums show 1.7–2.1 m of pier between the
 *    cone below and the soffit, Fastily 2018). Bracket arms spring from the
 *    piers 2.0 m under the rim, or 0.35 m over the cone below.
 *    Lower roof cones' slope 0.38 (estimated: goatling's view from above
 *    reads 0.40–0.44, and reads the top roof 12% steeper than lidar's 0.32;
 *    lidar can't see the lower cones under the tier above).
 *  - sōrin (goatling's finial view, scaled to lidar's 19.7–30.5): octagonal
 *    base 19.6–20.3 r 1.0 (octagonal); bowl 20.3–21.2 r 0.95; lotus 21.2–21.8; nine rings
 *    22.0–27.4, 0.26 thick, r 0.88 measured, drawn 0.98 so they read at phone size; gilt flame 27.6–29.2, 1.1 m wide; jewel
 *    r 0.27 to 30.5.
 *  - plinth: three granite steps, octagonal, r 4.8 → 3.6, tops at 0.55 / 0.8 /
 *    1.05 m above y = 0 (estimated from Fastily's 2018 views with people for
 *    scale; the first step also takes up the round dais it stands on, about
 *    0.45 m over the east plaza, which the map's terrain shows rising to the
 *    west). The dais's own circular steps are plaza paving, left to the map.
 *  - terrain (Mapterhorn z15): the plaza is flat within 0.4 m over the
 *    footprint. Elevation 0.
 *  - colours (daylight photos, pulled to the palette): concrete #e4dfd3
 *    (Highsmith, white with a warm cast, not blue); roof copper #4e5853
 *    (goatling: near-black green-grey against the white fascias, sampled
 *    #4a5548 in shade, #7d8b78 only where sunlit; kept dark so the
 *    dark-roof / white-rim contrast carries the phone views); sōrin bronze
 *    #3f4a46 (dark weathered bronze in Highsmith, Fastily and goatling; only
 *    goatling's sunlit rings show a lighter verdigris); gilt #c9a24a (flame and jewel, gilded
 *    in Fastily 2018 and goatling; black in Highsmith's older view); granite
 *    #63666b (Fastily 2018: dark stone steps; Highsmith's older view shows
 *    white steps before the plaza's rebuild). The slots in the drums show the
 *    shaded hollow core, drawn in the granite colour.
 *  - night (Fred Hsu's and Maxintaft's night views): the whole concrete body
 *    is floodlit white from fittings under the eaves, the sōrin too; the
 *    copper roof tops stay dark. `_FLOODLIGHT` on concrete (sides and
 *    undersides full, faces looking up 0.45), bronze 1 and gilt 0.9; roof
 *    copper 0.15 (its white fascia is concrete); the plinth 0.6, the drums'
 *    shaded cores 0.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Japantown Peace Pagoda, San Francisco, California LCCN2011630616.tif,
 *    Carol M. Highsmith, public domain (straight on, low; tier proportions)
 *  - Japantown Peace Pagoda, San Francisco 1 2018-03-04.jpg and
 *    2 2018-10-16.jpg, FASTILY, CC BY-SA 4.0 (plinth, drums, brackets)
 *  - Peace Pagoda and Japan Center (30628404542).jpg and Peace Pagoda finial
 *    (30628404542) (cropped).jpg, goatling, CC BY-SA 2.0 (from above: roofs,
 *    sōrin)
 *  - Japantown SF Peace Pagoda underside.JPG, BrokenSphere, CC BY-SA 3.0
 *    (the sixteen ribs, the 16-sided rim, the hollow core)
 *  - Japantown San Francisco Peace Pagoda Day.jpg and Night.jpg, Fred Hsu,
 *    CC BY-SA 3.0; PeacePagodaNight.jpg, Maxintaft, CC BY-SA 3.0
 *  - Peace Pagoda, Japantown (8116918015).jpg, Franco Folini, CC BY-SA 2.0
 *  - Yoshiro Taniguchi - The Peace Pagoda (model).png, SF Redevelopment
 *    Agency, public domain (the 1965 design model; the built tiers differ)
 * No commercial imagery. No look-only references.
 *
 * Left out: the floodlight fittings and conduit, the standing seams on the
 * roofs (they would shimmer), the plaques, the round stepped dais and
 * planters (plaza). Doubts: the lower four roof cones' slope is estimated;
 * the drum radii are photo-scaled; the azimuth of the eight main ribs is
 * not measured (they are put on the cardinals and diagonals).
 */
import { Part, writeGlb, cross, sub, type V3 } from './mesh'
import { finish } from './palette'

const TAU = Math.PI * 2
/** A point at radius r, angle a clockwise from north, height z. */
const P = (r: number, a: number, z: number): V3 => [r * Math.sin(a), r * Math.cos(a), z]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const scl = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const centroid = (pts: V3[]): V3 => scl(pts.reduce((s, p) => add(s, p), [0, 0, 0] as V3), 1 / pts.length)

/** A convex polygon, wound to face away from `inside`. */
function poly(p: Part, pts: V3[], inside: V3) {
  const n = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0]))
  const q = dot(n, sub(centroid(pts), inside)) < 0 ? [...pts].reverse() : pts
  for (let i = 1; i < q.length - 1; i++) p.tri(q[0], q[i], q[i + 1])
}

/** A convex prism between two rings of the same corners. */
function prism(p: Part, a: V3[], b: V3[], skip: number[] = []) {
  const c = centroid([...a, ...b])
  poly(p, a, c)
  poly(p, b, c)
  for (let i = 0; i < a.length; i++) {
    if (skip.includes(i)) continue // a side buried in the wall or soffit it meets
    const j = (i + 1) % a.length
    poly(p, [a[i], a[j], b[j], b[i]], c)
  }
}

/**
 * A radial fin at angle `a`, `w` either side of its plane, from a convex
 * outline in (r, z) — ribs, brackets, piers, blocks.
 */
function fin(p: Part, a: number, w: number, rz: [number, number][], skip: number[] = []) {
  const t: V3 = [Math.cos(a), -Math.sin(a), 0]
  const ring = (s: number) => rz.map(([r, z]) => add(P(r, a, z), scl(t, s * w)))
  prism(p, ring(-1), ring(1), skip)
}

/**
 * Turn a profile (r, z), listed counter-clockwise round the solid's section
 * (bottom outward, up the outside, top inward), about the axis in `n` steps.
 * Smooth around the axis if `smooth`, faceted otherwise.
 */
function revolve(p: Part, prof: [number, number][], n: number, a0 = 0, smooth = false) {
  for (let j = 0; j < prof.length - 1; j++) {
    const [r0, z0] = prof[j], [r1, z1] = prof[j + 1]
    const nr = z1 - z0, nz = -(r1 - r0), l = Math.hypot(nr, nz) || 1
    for (let i = 0; i < n; i++) {
      const a = a0 + (i * TAU) / n, b = a0 + ((i + 1) * TAU) / n, m = (a + b) / 2
      const q = [P(r0, a, z0), P(r0, b, z0), P(r1, b, z1), P(r1, a, z1)]
      const nn = (ang: number): V3 => [(nr / l) * Math.sin(ang), (nr / l) * Math.cos(ang), nz / l]
      const want = nn(m)
      const tris: [number, number, number][] = r0 < 1e-6 ? [[0, 2, 3]] : r1 < 1e-6 ? [[0, 1, 2]] : [[0, 1, 2], [0, 2, 3]]
      for (const [x, y, z] of tris) {
        if (smooth) {
          const ang = [a, b, b, a]
          p.tri(q[x], q[y], q[z], undefined, undefined, undefined, [nn(ang[x]), nn(ang[y]), nn(ang[z])])
        } else {
          const g = cross(sub(q[y], q[x]), sub(q[z], q[x]))
          if (dot(g, want) < 0) p.tri(q[x], q[z], q[y])
          else p.tri(q[x], q[y], q[z])
        }
      }
    }
  }
}

// ---- Dimensions (see header) ------------------------------------------------
const RIM = [7.3, 6.6, 6.1, 5.7, 5.35] // eave radius, lidar
const ZR = [4.8, 8.4, 11.7, 15.0, 18.4] // rim top, lidar
const DRUM = [2.6, 2.5, 2.4, 2.35, 2.3] // the storey under each eave, photo-scaled
const FASCIA = 0.8
const SOFFIT_RISE = 0.6 // the soffit rises inward this much from the fascia to the drum
const SLOPE = [0.38, 0.38, 0.38, 0.38] // lower roof cones (goatling, scaled by the top roof's lidar slope)
const PLINTH = 1.05
const SORIN_R = 1.0, ZTOP_ROOF = 19.7, ZTOP = 30.5
const SEG = 16 // the rims are 16-sided (BrokenSphere's underside view)

/** Roof cone top of tier k, at the drum above it. */
const coneTop = (k: number) => (k < 4 ? ZR[k] + SLOPE[k] * (RIM[k] - DRUM[k + 1]) : ZTOP_ROOF)
const coneInner = (k: number) => (k < 4 ? DRUM[k + 1] : SORIN_R)
/** The soffit's height at radius r under tier k: a shallow inverted cone, highest at the drum. */
const soffit = (k: number, r: number) => {
  const t = Math.min(1, Math.max(0, (r - DRUM[k]) / (RIM[k] - DRUM[k])))
  return ZR[k] - FASCIA + (1 - t) * SOFFIT_RISE
}
/** Where the bracket arms spring from the piers under tier k. */
const armFoot = (k: number) => (k === 0 ? ZR[0] - 2.0 : Math.max(coneTop(k - 1) + 0.35, ZR[k] - 2.0))

function build(D: boolean) {
  const concrete = new Part(), roof = new Part(), bronze = new Part(), gilt = new Part(), granite = new Part()
  const a16 = Math.PI / SEG // rim vertices offset so a facet faces each main rib

  // ---- Plinth: three octagonal granite steps --------------------------------
  {
    const steps = [[4.8, 0.55], [4.2, 0.8], [3.6, PLINTH]] as const
    let z0 = 0
    for (const [r, z1] of steps) {
      revolve(granite, [[0, z0], [r, z0], [r, z1], [0, z1]], 8, Math.PI / 8)
      z0 = z1
    }
  }

  // ---- Ground storey: sixteen narrow radial piers, open between (Fastily) ----
  {
    const k = 0, rd = DRUM[0]
    for (let i = 0; i < 16; i++) {
      const a = (i * TAU) / 16
      const r0 = rd - 0.8
      fin(concrete, a, 0.3, [[r0, PLINTH - 0.05], [rd, PLINTH - 0.05], [rd, soffit(k, rd) + 0.05], [r0, soffit(k, r0) + 0.05]], [0, 2])
      if (D && i % 2 === 0) fin(concrete, a, 0.14, [[rd - 0.1, PLINTH], [rd + 0.2, PLINTH], [rd + 0.2, soffit(k, rd + 0.2) + 0.05], [rd - 0.1, soffit(k, rd) + 0.05]], [0, 2, 3])
    }
  }

  for (let k = 0; k < 5; k++) {
    const R = RIM[k], Z = ZR[k], rd = DRUM[k]
    // ---- The eave: soffit, chamfered fascia, copper roof cone ---------------
    // The ground storey's ceiling closes to the axis; the upper ones meet the core.
    const inner = k === 0 ? 0 : rd - 0.45
    revolve(concrete, [[inner, soffit(k, rd)], [rd, soffit(k, rd)], [R, Z - FASCIA], [R, Z - 0.1], [R - 0.1, Z]], SEG, a16)
    revolve(roof, [[R - 0.1, Z], [coneInner(k), coneTop(k)]], SEG, a16)
    // a white collar where the next drum stands on the cone
    if (k < 4) revolve(concrete, [[DRUM[k + 1] + 0.12, coneTop(k) - 0.15], [DRUM[k + 1] + 0.12, coneTop(k) + 0.2], [DRUM[k + 1] - 0.1, coneTop(k) + 0.2]], SEG, a16)

    // ---- Ribs and bracket arms under the eave --------------------------------
    const nRib = D ? 16 : 8
    for (let i = 0; i < nRib; i++) {
      const a = (i * TAU) / nRib, main = i % (nRib / 8) === 0
      const rm = rd + 0.5 * (R - rd), zb = armFoot(k)
      const w = main ? 0.2 : 0.13
      // the rib, from the drum to the rim, hanging under the soffit
      fin(concrete, a, w, [[rd - 0.05, soffit(k, rd) - 0.32], [R - 0.12, soffit(k, R) - 0.18], [R - 0.12, soffit(k, R) + 0.05], [rd - 0.05, soffit(k, rd) + 0.05]], [2, 3])
      if (main) {
        // the bracket: springing from the pier, rising out to the rib
        if (!D) fin(concrete, a, 0.2, [[rd - 0.05, zb], [rm, soffit(k, rm) - 0.3], [rm, soffit(k, rm)], [rd - 0.05, soffit(k, rd)]], [2, 3])
        else {
          // a curved arm: a quarter-round from the pier face up into the soffit
          const n = 6, pts: [number, number][] = []
          const cr = rd + (rm - rd), cz = zb, rr = rm - rd, hz = soffit(k, rm) - 0.25 - zb
          for (let s = 0; s <= n; s++) {
            const th = (s / n) * (Math.PI / 2)
            pts.push([cr - rr * Math.cos(th), cz + hz * Math.sin(th)])
          }
          for (let s = 0; s < n; s++) {
            const [ra, za] = pts[s], [rb, zbb] = pts[s + 1]
            const nx = -(zbb - za), nz = rb - ra, l = Math.hypot(nx, nz), th = 0.28
            fin(concrete, a, 0.17, [[ra, za], [rb, zbb], [rb + (nx / l) * th, zbb + (nz / l) * th], [ra + (nx / l) * th, za + (nz / l) * th]])
          }
          // the web filling the arm's back against the pier
          fin(concrete, a, 0.12, [[rd - 0.05, zb], [rd + 0.35, zb + 0.15], [rd + 0.35, soffit(k, rd + 0.35)], [rd - 0.05, soffit(k, rd)]], [2, 3])
        }
      }
      // blocks on the rim: paired over the main ribs (detail), one each in the low model
      if (main) {
        const aa = D ? [a - 0.045, a + 0.045] : [a]
        for (const b of aa) fin(concrete, b, D ? 0.12 : 0.24, [[R - 0.25, Z - FASCIA - 0.22], [R + 0.1, Z - FASCIA - 0.22], [R + 0.1, Z + 0.12], [R - 0.25, Z + 0.12]], [3])
      } else if (D) fin(concrete, a, 0.1, [[R - 0.2, Z - FASCIA - 0.1], [R + 0.06, Z - FASCIA - 0.1], [R + 0.06, Z - 0.05], [R - 0.2, Z - 0.05]], [3])
    }

    // ---- The drum of the storey under this eave (upper storeys) -------------
    if (k > 0) {
      const z0 = coneTop(k - 1) - 0.1, z1 = soffit(k, rd) + 0.05
      revolve(granite, [[rd - 0.45, z0], [rd - 0.45, z1]], SEG, a16) // the shaded hollow core
      for (let i = 0; i < 8; i++) {
        const a = ((i + 0.5) * TAU) / 8 // piers between the main ribs; the ribs land on the slots' lintels
        const half = rd * Math.sin(Math.PI / 8) * 0.78
        fin(concrete, a, half, [[rd - 0.5, z0], [rd, z0], [rd, z1], [rd - 0.5, z1]], [0, 2, 3])
        if (D) fin(concrete, a, 0.14, [[rd - 0.1, z0], [rd + 0.16, z0], [rd + 0.16, z1], [rd - 0.1, z1]], [0, 2, 3])
      }
      // the posts the main ribs stand on, in the slots
      for (let i = 0; i < 8; i++) {
        const a = (i * TAU) / 8
        fin(concrete, a, 0.16, [[rd - 0.5, z0], [rd - 0.05, z0], [rd - 0.05, z1], [rd - 0.5, z1]], [0, 2, 3])
      }
    }
  }

  // ---- The sōrin ---------------------------------------------------------------
  {
    revolve(bronze, [[0, ZTOP_ROOF - 0.1], [SORIN_R, ZTOP_ROOF - 0.1], [SORIN_R, 20.3], [0.8, 20.35]], 8, Math.PI / 8) // octagonal base
    revolve(bronze, [[0.8, 20.3], [0.95, 20.55], [0.95, 20.9], [0.8, 21.2], [0.45, 21.25]], SEG, 0, true) // bowl
    revolve(bronze, [[0.45, 21.2], [0.55, 21.3], [0.95, 21.75], [0.9, 21.85], [0.2, 21.85]], 8, 0) // lotus
    if (D) for (let i = 0; i < 8; i++) {
      const a = ((i + 0.5) * TAU) / 8
      fin(bronze, a, 0.08, [[0.55, 21.3], [1.0, 21.7], [1.0, 21.9], [0.6, 21.5]])
    }
    revolve(bronze, [[0.15, 21.8], [0.15, 29.95]], 8) // the mast
    for (let i = 0; i < 9; i++) {
      const zc = 22.15 + (i * (27.25 - 22.15)) / 8, h = 0.13
      if (!D) revolve(bronze, [[0.14, zc - h], [0.84, zc - h], [0.98, zc], [0.84, zc + h], [0.14, zc + h]], 12, 0, true)
      else {
        // an open hoop on four spokes
        revolve(bronze, [[0.6, zc - h], [0.84, zc - h], [0.98, zc], [0.84, zc + h], [0.6, zc + h], [0.58, zc]], SEG, 0, true)
        for (let s = 0; s < 4; s++) fin(bronze, (s * TAU) / 4 + Math.PI / 4, 0.05, [[0.1, zc - 0.05], [0.63, zc - 0.05], [0.63, zc + 0.05], [0.1, zc + 0.05]])
      }
    }
    // the flame (suien): crossed gilt plates flaring upward, on a small cup
    revolve(gilt, [[0.14, 27.45], [0.32, 27.5], [0.42, 27.75], [0.15, 27.8]], 8)
    const plates = D ? 4 : 2
    for (let i = 0; i < plates; i++) {
      const a = (i * Math.PI) / plates
      const t: V3 = [Math.sin(a), Math.cos(a), 0], nrm: V3 = [Math.cos(a), -Math.sin(a), 0]
      const outline: [number, number][] = [[-0.3, 27.6], [0.3, 27.6], [0.56, 28.5], [0.4, 29.0], [0.0, 29.25], [-0.4, 29.0], [-0.56, 28.5]]
      const ring = (s: number) => outline.map(([u, z]) => add(add(scl(t, u), [0, 0, z]), scl(nrm, s * 0.07)))
      prism(gilt, ring(-1), ring(1))
    }
    revolve(gilt, [[0.05, 29.2], [0.05, 29.95]], 6)
    // the jewel (hōju)
    const jr = 0.27, jz = ZTOP - jr, prof: [number, number][] = []
    for (let s = 0; s <= 6; s++) {
      const th = -Math.PI / 2 + (s / 6) * Math.PI
      prof.push([Math.max(0, jr * Math.cos(th)), jz + jr * Math.sin(th)])
    }
    prof[0][0] = 0; prof[6][0] = 0
    revolve(gilt, prof, 12, 0, true)
  }

  const up = (n: V3) => n[2]
  return [
    { part: concrete, material: { ...finish('concrete', 0xe4dfd3), floodlight: (_p: V3, n: V3) => (up(n) > 0.6 ? 0.45 : 1) } },
    { part: roof, material: { ...finish('roof-copper', 0x4e5853), floodlight: () => 0.15 } },
    { part: bronze, material: { ...finish('sorin-bronze', 0x3f4a46), floodlight: () => 1 } },
    { part: gilt, material: { ...finish('gilt', 0xc9a24a, 0.5), floodlight: () => 0.9 } },
    { part: granite, material: { ...finish('granite', 0x63666b), floodlight: (p: V3) => (p[2] < PLINTH + 0.05 ? 0.6 : 0) } },
  ]
}

if (import.meta.main) {
  const extras = { bearing: 0, elevation: 0, height: ZTOP, osm: 'way/1458363734' }
  for (const [D, file, maxTri, maxBytes] of [[false, 'sf-peace-pagoda.glb', 6500, 250_000], [true, 'sf-peace-pagoda.detail.glb', 40_000, 1_500_000]] as const) {
    const parts = build(D)
    const tris = parts.reduce((s, x) => s + x.part.triangles, 0)
    const glb = writeGlb('Peace Pagoda', parts, { license: 'CC0-1.0', ...extras })
    if (tris > maxTri || glb.length > maxBytes) throw new Error(`${file}: over budget: ${tris} triangles, ${glb.length} bytes`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
    console.log(`${file}: ${tris} triangles, ${glb.length} bytes; ` + parts.map((x) => `${x.material.name} ${x.part.triangles}`).join(', '))
  }
}
