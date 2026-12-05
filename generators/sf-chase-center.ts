/**
 * Chase Center, San Francisco: the Warriors' arena at Mission Bay. The white
 * drum of stepped bands under its overhanging rim, the two spiralling prows
 * with bronze shelves, the bay-side glass front leaning out under a deep
 * bronze soffit with white columns in a recess, the Thrive City glass front
 * under its sign band and the west big screen, the shallow roof with the
 * Chase lettering. Original procedural geometry, CC0-1.0.
 *   bun generators/sf-chase-center.ts
 * writes models/sf-chase-center.glb (low) and models/sf-chase-center.detail.glb.
 *
 * The block around it is three more models, built with the same kit
 * (`sf-chase-center-kit.ts`) in the same block frame: the Uber towers
 * `sf-uber-hq-building-3` (north) and `sf-uber-hq-building-4` (south), and
 * `sf-thrive-city` (the pavilion, Che Fico, the retail blocks on South St,
 * the two-storey podium terrace and stair round the north and bay sides, the
 * spheres). The arena's anchor is the kit's block anchor, the drum's centre.
 *
 * Evidence (open sources only):
 * - OSM: the arena way/579646390 and the north-east prow's overhang
 *   way/760209327 (building:min_level; Thrive City's podium runs under it,
 *   so that model lists it too), fetched 2026-12.
 * - Heights: USGS 3DEP lidar CA_SanFrancisco_1_B23 (2023), DSM minus 3.4 m
 *   (Terry François Blvd, NAVD88). Rim 18.5-25.5 m rising to the north-west,
 *   roof crown 37-38 m; the prows are spiral steps of the rim at about 43 and
 *   312 degrees (from east, anticlockwise), standing up to 16 m proud; the
 *   bands under the rim step out about 1 m at 30 m and 2 m at 19-25 m.
 * - Published facts: MANICA Architecture design architect, Kendall Heaton
 *   Associates architect of record, Gensler interiors; opened 6 Sept 2019,
 *   18,064 seats.
 * - Photos (Wikimedia Commons): Christopher Michel "Chase Center - Warriors"
 *   (CC BY 2.0, aerial from the SSE); Tony Wasserman "Chase Center - East
 *   Side" (CC BY-SA 2.0); Dale Cruse "Chase Center San Francisco" (CC BY 2.0);
 *   9yz "Chase Center Thrive City & West Plaza - May 2025" and "UCSF-Chase
 *   Center Station - May 2025 Aerial (1)" (CC BY 4.0); Gregory Varnum "Chase
 *   Center - July 2019" 7561, 7576, 7605, 7729, 7753, 7904 (CC BY-SA 4.0).
 * Estimates: band depths and leans, glass set-backs, soffit depths, the
 * prow layer heights, the screen size, the roof logo size (read off the
 * aerial photo).
 * Placement: elevation 2.5 in the catalog. Mapterhorn dips about 2.5 m
 *   inside the drum (the bowl), and the map puts y = 0 at the lowest ground
 *   under the footprint, which would sink the arena below the drawn streets;
 *   2.5 m puts z = 0 back on Terry Francois Blvd, within a few centimetres of
 *   where the one-model block (elevation 2.6, a lower minimum) put it, so the
 *   arena meets the towers and Thrive City as before.
 * Materials (five of the kit's six): chase-white for the drum and the roof
 *   membrane; window for the glass; metal for the bronze soffits; chase-grey
 *   for joints and the sign letters (charcoal by day, unlit at night); neon
 *   for the Chase octagon.
 * Doubts: the drum's panel pattern and the octagon logo are simplified; no
 * night photo was found, so the lit glass and the blue signage are a guess.
 */
import { type Part, type V3 } from './mesh'
import { Pen, strokes } from './lettering'
import { D2R, R, deg, box, NE_TIP, SE_TIP, gTop, gAt, G_Z0, G_Z1, G_LEAN, newParts, mats, save, triArea, facing, column, quadPlane, type Parts, type XY } from './sf-chase-center-kit'

/** A smooth table in degrees → value, wrapping. */
function table(pts: [number, number][]) {
  return (t: number) => {
    const d = deg(t)
    for (let i = 0; i < pts.length - 1; i++) {
      const [a, va] = pts[i], [b, vb] = pts[i + 1]
      if (d >= a && d <= b) { const u = (d - a) / (b - a), w = (1 - Math.cos(Math.PI * u)) / 2; return va + (vb - va) * w }
    }
    return pts[0][1]
  }
}
// The prows: how far the rim band stands out from the drum (lidar).
function PROW(t: number) {
  const d = deg(t)
  if (d >= NE_TIP - 1e-6 && d <= 105) return 15 * Math.pow(1 - (d - NE_TIP) / (105 - NE_TIP), 1.4)
  if (d >= 312 - 1e-6) return 16.5 * Math.pow(1 - (d - 312) / 48, 1.4)
  return 0
}
// Top of the lowest (widest) white band, rising on the north-west (lidar ledges).
const Z_C = table([[0, 19], [43, 20], [70, 21], [100, 23], [120, 25], [160, 25.5], [184, 24], [210, 21.5], [240, 19.5], [270, 18.5], [300, 18.5], [330, 19], [360, 19]])
const TOP = 37.4

type Prof = { pts: [number, number][]; mats: Part[] } // (offset from R, z) bottom to top; a material per segment

/** The detail roof's rings: (fraction of the way out to the gutter, height). */
const DETAIL_ROOF_RINGS: [number, number][] = [[1, 38.1], [0.8, 39.6], [0.58, 40.6], [0.33, 41.3], [0, 41.6]]
const P = (t: number, o: number, z: number): V3 => { const r = R(t) + o; return [r * Math.cos(t), r * Math.sin(t), z] }
function nOut(t: number): [number, number] {
  const e = 0.004, a = P(t - e, 0, 0), b = P(t + e, 0, 0)
  const tx = b[0] - a[0], ty = b[1] - a[1], l = Math.hypot(tx, ty)
  return [ty / l, -tx / l]
}

// ───────────────────────────── build ─────────────────────────────
export function build(p: Parts, detail: boolean) {
  const { white, glass, bronze, grey, neon } = p
  const roof = white // the roof membrane reads as the same pale finish

  // ── the drum: profiles round it, sector by sector ──
  const zA = 32.5
  /** The side profile (white bands), with the prow folded in by e. */
  function side(t: number): Prof {
    const e = PROW(t), f = Math.min(1, e / 4)
    const zAp = zA + (21 - zA) * f
    const zB = Math.min(Z_C(t) + 6.5, 29.5, zAp - 2.5)
    const zC = Math.min(Z_C(t), zB - 3)
    const Dd = 2.0, Cc = 1.3, Bb = 0.6, Ln = 0.6, g = 0.45, gi = 0.3 // each band leans in 0.6 m from its foot
    const eo = e + 0.5 * f
    const pts: [number, number][] = [
      [-4, 0], [-4, 6.8], [Dd + Ln, 7.6], [Dd, zC - g], [Cc - gi, zC - g], [Cc - gi, zC], [Cc + Ln, zC], [Cc, zB - g], [Bb - gi, zB - g], [Bb - gi, zB],
      [Bb + Ln, zB], [Bb, zAp - g * (1 - f)], [-gi * (1 - f) + Bb * f, zAp - g * (1 - f)], [-gi * (1 - f) + Bb * f, zAp],
      [eo * 0.6 * f, zAp + 1.0 * f], [eo, zAp + 2.0 * f], [eo, zAp + 6.5 * f], [e - 2.5 * f, zAp + 6.5 * f], [e - 2.5 * f, zAp + 11.5 * f], [e, zAp + 11.5 * f], [e, TOP],
    ]
    const mats = [glass, bronze, white, grey, grey, white, white, grey, grey, white, white, grey, grey, bronze, bronze, white, white, glass, white, white]
    return { pts, mats }
  }
  /** The bay-side glass front: a leaning glass wall nearly to the rim, a row of columns in a dark recess above it, a deep bronze soffit. */
  // (its glass, gTop and gAt, is in the kit: the podium's terrace meets it)
  const REC = 4.2, REC_Z = 26.4
  /** The soffit's height at offset o, from the recess's top out to the rim. */
  const soffitZ = (t: number, o: number) => { const e = PROW(t), f = Math.min(1, e / 4), o0 = gTop(t) - REC, o1 = e + 0.5 * f, z1 = 32.2 - 3.4 * f; return REC_Z + ((z1 - REC_Z) * (o - o0)) / (o1 - o0) }
  function east(t: number): Prof {
    const e = PROW(t), f = Math.min(1, e / 4), eo = e + 0.5 * f, gt = gTop(t), gb = gt - G_LEAN, zS = 32.2 - 3.4 * f
    const pts: [number, number][] = [[gb - 2.2, 0], [gb - 2.2, 6.2], [gb, 6.4], [gb, G_Z0], [gt, G_Z1], [gt, G_Z1 + 0.8], [gt - REC, G_Z1 + 0.8], [gt - REC, REC_Z], [eo, zS],
      [eo, zS + 2.4 * f], [e - 2.5 * f, zS + 2.4 * f], [e - 2.5 * f, zS + 5.2 * f], [e, zS + 5.2 * f], [e, TOP]]
    const mats = [glass, white, white, glass, white, white, grey, bronze, white, white, glass, white, white]
    return { pts, mats }
  }
  /** The Thrive City glass front, under a sign band. */
  function west(): Prof {
    const zB = 29, g = 0.45, gi = 0.3
    const pts: [number, number][] = [[-1.5, 0], [-1.5, 21], [1.4, 21.5], [1.4, zB - g], [0.8 - gi, zB - g], [0.8 - gi, zB], [0.8, zB], [0.8, zA - g], [-gi, zA - g], [-gi, zA], [0, zA], [0, TOP]]
    const mats = [glass, bronze, white, grey, grey, white, white, grey, grey, white, white]
    return { pts, mats }
  }
  /** The roof, from the rim inward to the middle. */
  function roofProf(t: number): Prof {
    const e = PROW(t), r = R(t) - 15
    const rings: [number, number][] = detail ? DETAIL_ROOF_RINGS : [[1, 38.1], [0.62, 40.3], [0.3, 41.3], [0, 41.6]]
    const pts: [number, number][] = [[e, TOP], [-2, TOP], [-2, 36.1], [-13, 36.1], [-13, 34.1], [-15, 34.1], [-15, 38.1], ...rings.slice(1).map(([k, z]) => [r * k - R(t), z] as [number, number])]
    const mats = [white, white, roof, grey, roof, white, ...rings.slice(1).map(() => roof)]
    return { pts, mats }
  }
  const SECTORS: { a0: number; a1: number; f: (t: number) => Prof }[] = [
    { a0: SE_TIP, a1: NE_TIP, f: east },
    { a0: NE_TIP, a1: 122, f: side },
    { a0: 122, a1: 186, f: west },
    { a0: 186, a1: 360 + SE_TIP, f: side },
  ]
  const step = detail ? 2.5 : 7.5
  const stations: { t: number; s: Prof; r: Prof }[][] = SECTORS.map(({ a0, a1, f }) => {
    const n = Math.max(1, Math.ceil((a1 - a0) / step))
    return Array.from({ length: n + 1 }, (_, i) => { const t = (a0 + ((a1 - a0) * i) / n) * D2R; return { t, s: f(t), r: roofProf(t) } })
  })
  // strips between neighbouring stations: smooth round the drum, flat across the profile
  function strips(list: { t: number; p: Prof }[]) {
    for (let i = 0; i < list.length - 1; i++) {
      const A = list[i], B = list[i + 1]
      const na = nOut(A.t), nb = nOut(B.t)
      for (let k = 0; k < A.p.pts.length - 1; k++) {
        const [o0, z0] = A.p.pts[k], [o1, z1] = A.p.pts[k + 1], [p0, w0] = B.p.pts[k], [p1, w1] = B.p.pts[k + 1]
        const la = Math.hypot(o1 - o0, z1 - z0), lb = Math.hypot(p1 - p0, w1 - w0)
        if (la < 1e-4 && lb < 1e-4) continue
        const sn = (d0: number, dz: number, n: [number, number]): V3 => {
          const l = Math.hypot(d0, dz) || 1, no = dz / l, nz = -d0 / l
          return [no * n[0], no * n[1], nz]
        }
        const nA = la > 1e-4 ? sn(o1 - o0, z1 - z0, na) : sn(p1 - p0, w1 - w0, na)
        const nB = lb > 1e-4 ? sn(p1 - p0, w1 - w0, nb) : sn(o1 - o0, z1 - z0, nb)
        const a = P(A.t, o0, z0), b = P(B.t, p0, w0), c = P(B.t, p1, w1), d = P(A.t, o1, z1)
        const part = A.p.mats[k]
        if (triArea(a, b, c) > 1e-6) part.tri(a, b, c, undefined, undefined, undefined, [nA, nB, nB])
        if (triArea(a, c, d) > 1e-6) part.tri(a, c, d, undefined, undefined, undefined, [nA, nB, nA])
      }
    }
  }
  for (const list of stations) {
    strips(list.map(({ t, s }) => ({ t, p: s })))
    strips(list.map(({ t, r }) => ({ t, p: r })))
  }
  // end walls where one sector's profile meets the next's
  for (let k = 0; k < stations.length; k++) {
    const A = stations[k][stations[k].length - 1], B = stations[(k + 1) % stations.length][0]
    endWall(A.t, A.s, B.s)
  }
  function endWall(t: number, A: Prof, B: Prof) {
    const tang: V3 = [-Math.sin(t), Math.cos(t), 0] // toward the next sector
    const at = (p: Prof, z: number, up: boolean) => {
      for (let i = 0; i < p.pts.length - 1; i++) {
        const [o0, z0] = p.pts[i], [o1, z1] = p.pts[i + 1]
        if (z1 - z0 < 1e-6) continue
        if (up ? z >= z0 - 1e-6 && z < z1 - 1e-6 : z > z0 + 1e-6 && z <= z1 + 1e-6) return { o: o0 + ((o1 - o0) * (z - z0)) / (z1 - z0), m: p.mats[i] }
      }
      return { o: p.pts[up ? 0 : p.pts.length - 1][0], m: p.mats[p.mats.length - 1] }
    }
    const zs = [...new Set([...A.pts, ...B.pts].map((q) => +q[1].toFixed(4)))].sort((x, y) => x - y)
    for (let i = 0; i < zs.length - 1; i++) {
      const za = zs[i], zz = zs[i + 1]
      const a0 = at(A, za, true), a1 = at(A, zz, false), b0 = at(B, za, true), b1 = at(B, zz, false)
      const am = (a0.o + a1.o) / 2, bm = (b0.o + b1.o) / 2
      if (Math.abs(am - bm) < 1e-3) continue
      const outA = am > bm, m0 = outA ? a0.m : b0.m, part = m0 === bronze ? white : m0
      const want: V3 = outA ? tang : [-tang[0], -tang[1], 0]
      const q = [P(t, a0.o, za), P(t, b0.o, za), P(t, b1.o, zz), P(t, a1.o, zz)]
      facing(part, q[0], q[1], q[2], want)
      facing(part, q[0], q[2], q[3], want)
    }
  }

  // columns under the east rim, from the glass top to the soffit
  for (let a = -40; a <= 38; a += detail ? 6.5 : 13) {
    const t = a * D2R, o = gTop(t) - 1.4, c = P(t, o, 0)
    column(white, [c[0], c[1]], 0.75, G_Z1 + 0.8, soffitZ(t, o) + 0.1, detail ? 10 : 6)
  }
  // the big screen in front of the west glass
  {
    const t = 175 * D2R, c = P(t, 4.8, 0), rot = t + Math.PI / 2
    box(white, [c[0], c[1], 12.5], 12.4, 0.6, 7.2, rot, white)
    const n: V3 = [Math.cos(t), Math.sin(t), 0], u: V3 = [-Math.sin(t), Math.cos(t), 0], o: V3 = [c[0] + n[0] * 0.62, c[1] + n[1] * 0.62, 0]
    quadPlane(glass, o, u, n, -11.7, 11.7, 6.0, 19.0)
    for (const s of [-8, 8]) { const p = [c[0] + u[0] * s - n[0] * 1.6, c[1] + u[1] * s - n[1] * 1.6] as XY; column(grey, p, 0.5, 0, 5.4, 6) }
  }

  // ── detail: glazing lines on the glass fronts, signs, roof lettering, panels ──
  if (detail) {
    // east glass: transoms every 3.6 m, mullions every 2.5 deg
    const eo = (z: number, t: number) => gAt(t, z) + 0.06
    const E0 = (SE_TIP + 0.5) * D2R, E1 = (NE_TIP - 0.5) * D2R
    for (let z = G_Z0 + 3.4; z < G_Z1 - 0.5; z += 3.4) arcBand(white, E0, E1, (t) => eo(z, t), z - 0.12, z + 0.12, 64)
    for (let a = SE_TIP + 2.5; a < NE_TIP; a += 2.5) vLine(white, a * D2R, (z) => eo(z, a * D2R), G_Z0, G_Z1, 0.12)
    for (let a = SE_TIP + 2.5; a < NE_TIP; a += 5) { const t = a * D2R, c = P(t, gTop(t) - G_LEAN - 1.4, 0); column(white, [c[0], c[1]], 0.35, 0, 6.3, 8) }
    const wo = () => -1.5 + 0.06
    const W0 = 122 * D2R, W1 = 186 * D2R
    for (let z = 4.2; z < 21; z += 4.2) arcBand(roof, W0, W1, wo, z - 0.12, z + 0.12, 32)
    for (let a = 124; a < 186; a += 2.5) vLine(roof, a * D2R, wo, 0, 21, 0.12)
    // the signs: CHASE (octagon) CENTER, on the bay-side glass and on the west band
    sign(3 * D2R, 19.6, 3.4, (z, t) => eo(z, t) + 0.05)
    sign(160 * D2R, 25.2, 3.3, () => 1.45)
    // the roof lettering, read from the south
    roofWords(grey)
    // the drum's staggered panels: rows of panels tipped out at the top, so they catch the light
    drumPanels([[NE_TIP + 1, 121], [187, 359 + SE_TIP]])
  }

  function drumPanels(ranges: [number, number][]) {
    let seed = 7
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    const faces = [2, 6, 10] // the D, C and B bands in side()'s profile
    for (const [d0, d1] of ranges) for (const fi of faces) for (const [s0, s1] of [[0.1, 0.46], [0.54, 0.9]]) {
      let a = d0 + rnd() * 4
      while (a < d1) {
        const len = 3 + rnd() * 4, b = Math.min(d1, a + len)
        if (b - a > 1.2) panel(a, b, fi, s0, s1)
        a = b + 1.5 + rnd() * 3.5
      }
    }
    function panel(a: number, b: number, fi: number, s0: number, s1: number) {
      const n = Math.max(1, Math.ceil((b - a) / 2.5))
      const at = (deg_: number, s: number, out: number): V3 => {
        const t = deg_ * D2R, q = side(t).pts, [o0, z0] = q[fi], [o1, z1] = q[fi + 1]
        if (z1 - z0 < 1.5) return P(t, o0, z0)
        return P(t, o0 + (o1 - o0) * s + out, z0 + (z1 - z0) * s)
      }
      const lo = 0.3, hi = 0.7
      for (let i = 0; i < n; i++) {
        const u = a + ((b - a) * i) / n, v = a + ((b - a) * (i + 1)) / n, nu = nOut(u * D2R), want: V3 = [nu[0], nu[1], 0.3]
        const A = at(u, s0, lo), B = at(v, s0, lo), C = at(v, s1, hi), D = at(u, s1, hi)
        facing(white, A, B, C, want); facing(white, A, C, D, want)
        const C0 = at(v, s1, 0), D0 = at(u, s1, 0)
        facing(white, D0, C0, C, [0, 0, 1]); facing(white, D0, C, D, [0, 0, 1])
        const A0 = at(u, s0, 0), B0 = at(v, s0, 0)
        facing(white, A0, B0, B, [0, 0, -1]); facing(white, A0, B, A, [0, 0, -1])
      }
      for (const [d, sgn] of [[a, -1], [b, 1]] as [number, number][]) {
        const t = d * D2R, tg: V3 = [-Math.sin(t) * sgn, Math.cos(t) * sgn, 0]
        facing(white, at(d, s0, 0), at(d, s1, 0), at(d, s1, hi), tg); facing(white, at(d, s0, 0), at(d, s1, hi), at(d, s0, lo), tg)
      }
    }
  }
  /** A horizontal band along the drum between angles, at offset o(t). */
  function arcBand(part: Part, t0: number, t1: number, o: (t: number) => number, z0: number, z1: number, n: number) {
    for (let i = 0; i < n; i++) {
      const a = t0 + ((t1 - t0) * i) / n, b = t0 + ((t1 - t0) * (i + 1)) / n
      const na = nOut(a), nb = nOut(b)
      const NA: V3 = [na[0], na[1], 0], NB: V3 = [nb[0], nb[1], 0]
      part.tri(P(a, o(a), z0), P(b, o(b), z0), P(b, o(b), z1), undefined, undefined, undefined, [NA, NB, NB])
      part.tri(P(a, o(a), z0), P(b, o(b), z1), P(a, o(a), z1), undefined, undefined, undefined, [NA, NB, NA])
    }
  }
  /** A vertical mullion on a leaning glass face, offset o(z). */
  function vLine(part: Part, t: number, o: (z: number) => number, z0: number, z1: number, hw: number) {
    const r = R(t), dt = hw / r
    const a = P(t - dt, o(z0), z0), b = P(t + dt, o(z0), z0), c = P(t + dt, o(z1), z1), d = P(t - dt, o(z1), z1)
    const n = nOut(t), want: V3 = [n[0], n[1], 0]
    facing(part, a, b, c, want); facing(part, a, c, d, want)
  }
  /** CHASE (octagon) CENTER: charcoal letters, the octagon in Chase blue (lit at night). */
  function sign(tc: number, zc: number, cap: number, o: (z: number, t: number) => number) {
    const pen = new Pen(), logo = new Pen()
    const w1 = word(pen, 'CHASE', 0)
    const oc = w1 + 0.42 + 0.5
    logo.circle([oc, 0.5], 0.36, 0.36, 8)
    const total = word(pen, 'CENTER', oc + 0.42 + 0.5)
    const r = R(tc)
    // Each letter follows the face at its own angle: the bay-side glass is
    // flatter than the rim, so it stands further out toward the sign's ends,
    // and an offset taken only at the centre buried the last letters.
    const place = (u: number, v: number, w: number): V3 => {
      const z = zc + (v - 0.5) * cap
      let oo = o(z, tc) + w, t = tc
      for (let k = 0; k < 3; k++) { t = tc + ((u - total / 2) * cap) / (r + oo); oo = o(z, t) + w }
      return P(t, oo, z)
    }
    strokes(grey, pen.paths, { width: 0.2, depth: 0.12, place })
    strokes(neon, logo.paths, { width: 0.34, depth: 0.16, place })
  }
  function roofWords(part: Part) {
    // read from the south-south-east, as the aerial shows them
    const cap = 9, rot = 12 * D2R, cs = Math.cos(rot), sn = Math.sin(rot)
    const dome = (x: number, y: number) => {
      // the roof as built: straight between the detail model's rings (a
      // smooth curve sank the logo where the rings stand above it)
      const t = Math.atan2(y, x), rr = Math.hypot(x, y) / (R(t) - 15)
      const rings = DETAIL_ROOF_RINGS
      if (rr >= 1) return 38.1
      for (let i = 0; i < rings.length - 1; i++) {
        const [k0, z0] = rings[i], [k1, z1] = rings[i + 1]
        if (rr <= k0 && rr >= k1) return z0 + ((k0 - rr) / (k0 - k1)) * (z1 - z0)
      }
      return 41.6
    }
    const on = (x0: number, y0: number, w: number): V3 => { const x = x0 * cs - y0 * sn, y = x0 * sn + y0 * cs; return [x, y, dome(x, y) + 0.12 + w] }
    for (const [text, vy] of [['CHASE', 2], ['CENTER', -12.5]] as [string, number][]) {
      const pen = new Pen(), w = word(pen, text, 0)
      strokes(part, pen.paths, { width: 0.2, depth: 0.03, place: (u, v, ww) => on((u - w / 2) * cap, vy + v * cap, ww) })
    }
    // the octagon: a broad ring round a square hole
    const pen = new Pen()
    const oct: [number, number][] = Array.from({ length: 9 }, (_, i) => [0.95 * Math.cos(((i + 0.5) * Math.PI) / 4), 0.95 * Math.sin(((i + 0.5) * Math.PI) / 4)])
    pen.moveTo(oct[0]); for (const q of oct.slice(1)) pen.lineTo(q)
    strokes(part, pen.paths, { width: 0.75, depth: 0.03, place: (u, v, ww) => on(u * cap, 24.5 + v * cap, ww) })
  }
}

/**
 * The sign's letters as centre-lines, cap height 1, in a wide geometric
 * sans like Chase's wordmark. Returns the advance past the last letter.
 */
function word(pen: Pen, text: string, x0: number) {
  let x = x0
  for (const ch of text) {
    const X = (u: number) => x + u
    switch (ch) {
      case 'C': pen.moveTo([X(0.72), 0.82]).arc([X(0.42), 0.5], 1.42 * Math.PI, 10); break
      case 'H': pen.moveTo([X(0), 0]).lineTo([X(0), 1]); pen.moveTo([X(0.7), 0]).lineTo([X(0.7), 1]); pen.moveTo([X(0), 0.5]).lineTo([X(0.7), 0.5]); break
      case 'A': pen.moveTo([X(0), 0]).lineTo([X(0.38), 1]).lineTo([X(0.76), 0]); pen.moveTo([X(0.15), 0.34]).lineTo([X(0.61), 0.34]); break
      case 'S': pen.moveTo([X(0.68), 0.84]).cubicTo([X(0.6), 1.02], [X(0.04), 1.04], [X(0.05), 0.74], 5).cubicTo([X(0.06), 0.5], [X(0.68), 0.56], [X(0.68), 0.26], 5).cubicTo([X(0.68), -0.04], [X(0.08), -0.03], [X(0.0), 0.16], 5); break
      case 'E': pen.moveTo([X(0.64), 1]).lineTo([X(0), 1]).lineTo([X(0), 0]).lineTo([X(0.64), 0]); pen.moveTo([X(0), 0.5]).lineTo([X(0.55), 0.5]); break
      case 'N': pen.moveTo([X(0), 0]).lineTo([X(0), 1]).lineTo([X(0.7), 0]).lineTo([X(0.7), 1]); break
      case 'T': pen.moveTo([X(0), 1]).lineTo([X(0.72), 1]); pen.moveTo([X(0.36), 1]).lineTo([X(0.36), 0]); break
      case 'R': pen.moveTo([X(0), 0]).lineTo([X(0), 1]).lineTo([X(0.42), 1]).arc([X(0.42), 0.75], -Math.PI, 6).lineTo([X(0), 0.5]); pen.moveTo([X(0.34), 0.5]).lineTo([X(0.7), 0]); break
    }
    x += ({ C: 0.84, H: 0.7, A: 0.76, S: 0.68, E: 0.64, N: 0.7, T: 0.72, R: 0.7 } as Record<string, number>)[ch] + 0.34
  }
  return x - 0.34
}

if (import.meta.main) {
  const opts = { name: 'Chase Center', origin: [0, 0] as XY, elevation: 2.5, height: 41.6 }
  for (const detail of [false, true]) {
    const p = newParts()
    build(p, detail)
    if (detail) await save('sf-chase-center.detail.glb', mats(p), { ...opts, maxTris: 40_000, maxBytes: 1_536_000 })
    else await save('sf-chase-center.glb', mats(p), { ...opts, maxTris: 6500, maxBytes: 250_000 })
  }
}
