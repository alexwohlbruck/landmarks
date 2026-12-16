/**
 * King Abdulaziz International Airport (JED), Jeddah: the new Terminal 1
 * (opened 2019; built by Saudi Binladin Group, Aviation Week 2011)
 * — the lens-shaped copper shell over the main hall, the long central
 * pier, the two piers off the hall and the three-armed satellite, with
 * their jet bridges — procedural, CC0-1.0, no textures.
 *
 *   bun generators/jeddah-kaia-terminal-1.ts
 *
 * Writes models/jeddah-kaia-terminal-1.glb (low) and .detail.glb (finer
 * vault sections, the piers' waving eaves, mullions, jet-bridge legs,
 * cabs, drive columns and rotundas). Exports the JED colours, which
 * jeddah-kaia-control-tower.ts imports; importing this file builds nothing.
 *
 * Map frame: x east, y north, z up, metres, bearing 0 (the arms run every
 * way, so the frame is not turned). Anchor = area centroid of OSM
 * relation/20056128 (outer way/270974692 less the courtyard
 * way/872868875): 39.171654, 21.666012. y = 0 is the apron; the airport
 * is flat (no lidar here; Mapterhorn has only z12 tiles, relief 2-10 m of
 * noise over a flat apron).
 *
 * Identity (Sentinel-2, aerial and ground photos): a huge copper-orange
 * lens over the main hall, its rim low along the long sides and sweeping
 * up at the tips; long narrow copper-roofed piers, a shallow vault with a
 * thick fascia and a deep overhang over glass walls, their eaves and
 * ceilings waving; the satellite's three arms meeting in a raised centre;
 * grey jet bridges every 50-70 m; a garden courtyard in the triangle
 * between the central pier, the east pier and the hall.
 *
 * Evidence
 * - OSM: relation/20056128 (aeroway=terminal, building=yes, "صالة 1",
 *   Terminal 1): outer way/270974692, inner way/872868875 (leisure=park,
 *   the courtyard, left open); way/872868876 (building, shop=mall) inside
 *   the satellite. OSM draws the jet bridges as spikes on the outline: the
 *   generator takes each spike off the outline and builds a jet bridge on
 *   it (43 of them).
 * - Published: 810,000 m2, 46 gates, 94 boarding bridges ("transferable
 *   pedestrian tunnels"), opened 2019 (Arab News, "Jeddah's new airport
 *   terminal: Saudi Arabia's latest landmark", 2019,
 *   https://www.arabnews.com/node/1559406). No roof heights are published
 *   anywhere found.
 * - Photos (Wikimedia Commons, EVIDENCE):
 *   King_Abdul_Aziz_International_Airport-_South_Terminal_and_Terminal_1_(2020-02-16).jpeg,
 *     Amineshaker, CC BY-SA 4.0 (from a departing aircraft, west: the
 *     whole plan, the hall's shell standing over the piers, the colours);
 *   JED-Outside-Terminal1.jpg, Tweenet, CC BY-SA 4.0 (the landside front:
 *     the thick curved copper fascia, the deep pale soffit, tall glass);
 *   Jeddah_airport_terminal.jpg, Just MRT, CC BY 4.0 (the shell's rim
 *     sweeping up over a glass end wall on a grey panel base);
 *   Flyadeal_A320_(HZ-FAB)_parked_at_Jeddah_Airport.jpg, Elyas4320,
 *     CC BY-SA 4.0 (a pier across the apron: copper roof, thick fascia,
 *     dark glass, jet bridges; heights scaled from the bridges);
 *   King_Abdulaziz_International_Airport_in_2022.01/.02/.03.jpg, CAPTAIN
 *     RAJU, CC BY-SA 4.0 (gate-lounge interiors: the waving ceiling on
 *     white tree columns, the airside glass wall).
 *   Leaving King Abdulaziz International Airport (Flickr 53971835483),
 *     Bernard DUPONT, CC BY-SA 2.0 (night: the airside glass lit under the
 *     roof's waving edge).
 * - Plan and roof colour: Sentinel-2 cloudless 2025 (EOX, s2maps.eu,
 *   contains modified Copernicus Sentinel data), LOOK-ONLY under its
 *   CC BY-NC-SA 4.0 licence; it confirms the OSM plan, the hall's ellipse
 *   and the hub's raised centre, nothing is traced from it.
 * - Colours: roof copper-orange #c8865a (aerial #c47a48, sunlit fascia
 *   #d99a6a, pulled to the palette); soffits pale #e4ddd1; walls pale warm
 *   grey; glass blue-grey; jet bridges light grey.
 *
 * Measured (from OSM): every wall line, the pier half-widths (rays from
 *   each centreline station to the outline), the hall's ellipse (fitted to
 *   the bulb's outline: centre (180, -445), 232 x 118 m, axis 18.8 deg
 *   north of east, within 8 m of every outline point).
 * Estimated: all heights, photo-scaled from jet bridges (about 8 m to
 *   their roofs) and people: pier eaves 16 m, crests 21-23 m; the
 *   satellite's centre 29 m; the hall's rim 21 m along the sides, 49 m at
 *   the tips (drawn bold: the hall-end photo's steep sweep); the shell a
 *   saddle, only 5 m over the side rim at the centre (26 m), so from the
 *   curb little rises behind the fascia (landside photo);
 *   the overhangs (3.5 m on the piers, about 11 m on the hall's sides and
 *   30 m at its tips, the tips' edges rising a further 6.5 m into prows)
 *   and fascias (3.2 m on the piers, 5.5 m round the hall, a shade darker
 *   than the roof, as in the photos); the hall's facade (one dark glass
 *   wall under the soffit with bold dark fins every 12 m, 1.4 m wide, 1.6
 *   m deep, leaning 2.4 m out: the landside photo's slanted columns); jet
 *   bridges 4.2 m wide, 4 m tall, with a 6 m cab at the aircraft end;
 *   the eave waves (1.1 m, every
 *   48 m: the interior photos' ceiling bays; detail model only, the low
 *   model's stations are too far apart to carry them); the glazing (from
 *   3.6 m to under the fascia on the piers); jet-bridge floor 4.6 m.
 * Left out: the curb's tent canopies and the landside roads (outside the
 *   outline), the Haramain station and the garages, rooftop plant (none
 *   seen), signage.
 * Doubts: no open photo shows the hall's roof profile whole, so its
 *   crest and the rim's sweep are estimates; the satellite's raised
 *   centre is read from Sentinel-2 only. OSM maps no jet bridges on the
 *   central pier's east face, though aircraft stand there; none are drawn
 *   there. Mapillary could not be searched (no access token here).
 * Terrain: the map's terrain here is coarse z12 data with 2-10 m of bumps
 *   over what is a flat apron, so two jet bridges (at the east pier's tip
 *   and on the north-east arm near the satellite) sit up to 2.4 m into it.
 *   They are left at their real height over the apron.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { finish, windowVariant } from './palette'
import { clean, capHoles, walls, cap, area, lathe, type XY } from './clt-terminal'
import { surface, panelRow, mullions, bandRow, writeModel, len2 } from './la-lax-tom-bradley-terminal'

export const ANCHOR = { lng: 39.171654, lat: 21.666012 }
export const BEARING = 0

// ---------------------------------------------------------------------------
// Colours (daylight photos, pulled to the palette's lightness)

export const JED = {
  /** The copper-orange roof metal (aerial #c47a48, sunlit fascia #d99a6a). */
  roof: finish('jed-roof-copper', 0xc8865a),
  /** Soffits, fascia undersides and the curb front's pale panels. */
  soffit: finish('jed-soffit', 0xe4ddd1),
  /** The fascias: the same copper in shade, a step darker (photos). */
  fascia: finish('jed-fascia-copper', 0xab6c45),
  /** Walls, panel bases and the jet bridges: pale neutral grey. */
  wall: finish('jed-wall', 0xd3d0ca),
  /** Facade glass: dark blue-grey (photos: the glass reads dark under the soffits), lit at night. */
  window: windowVariant(2, 0x6a8194),
  /** The hall's slanted facade fins: dark grey steel. */
  fin: finish('jed-fin', 0x5b6168),
}

type Parts = { roof: Part; fascia: Part; soffit: Part; wall: Part; win: Part; fin: Part; metal: Part }
const newParts = (): Parts => { const wall = new Part(); return { roof: new Part(), fascia: new Part(), soffit: new Part(), wall, win: new Part(), fin: new Part(), metal: wall } }
const materials = (P: Parts): Array<{ part: Part; material: MaterialSpec }> => [
  { part: P.roof, material: JED.roof },
  { part: P.soffit, material: JED.soffit },
  { part: P.fascia, material: JED.fascia },
  { part: P.wall, material: JED.wall },
  { part: P.win, material: JED.window },
  { part: P.fin, material: JED.fin },
]

// ---------------------------------------------------------------------------
// Geometry helpers

const sub2 = (a: XY, b: XY): XY => [a[0] - b[0], a[1] - b[1]]
const mid = (a: XY, b: XY): XY => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]
const unit = (v: XY): XY => { const l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l] }

/**
 * Split the OSM outline into the body and the jet bridges: OSM draws each
 * bridge as a narrow spike (2 to 4 points out and back) on the outline.
 * A spike is a run that leaves a point and comes back within `gap` metres
 * of it after reaching at least `reach` metres out.
 */
export function splitStubs(ring: XY[], gap = 10, reach = 12): { body: XY[]; bridges: { line: XY[]; w: number }[] } {
  const n = ring.length, drop = new Set<number>(), bridges: { line: XY[]; w: number }[] = []
  for (let i = 0; i < n; i++) {
    if (drop.has(i)) continue
    for (let k = 3; k <= 5; k++) {
      const j = (i + k) % n, a = ring[i], b = ring[j], w = len2(a, b)
      if (w > gap || w < 2) continue
      const inner = Array.from({ length: k - 1 }, (_, q) => ring[(i + 1 + q) % n])
      const out = Math.max(...inner.map((p) => len2(p, mid(a, b))))
      if (out < reach) continue
      const line: XY[] = [mid(a, b)]
      for (let q = 0; q < Math.floor(inner.length / 2); q++) line.push(mid(inner[q], inner[inner.length - 1 - q]))
      if (inner.length % 2) line.push(inner[(inner.length - 1) / 2])
      bridges.push({ line, w })
      inner.forEach((_, q) => drop.add((i + 1 + q) % n))
      break
    }
  }
  return { body: clean(ring.filter((_, i) => !drop.has(i)), 0.3), bridges }
}

/** Distance from p along unit d to the first crossing of any ring edge (Infinity if none). */
function ray(p: XY, d: XY, rings: XY[][]): number {
  let best = Infinity
  for (const r of rings) for (let i = 0; i < r.length; i++) {
    const a = r[i], b = r[(i + 1) % r.length], e = sub2(b, a)
    const den = d[0] * e[1] - d[1] * e[0]
    if (Math.abs(den) < 1e-9) continue
    const w = sub2(a, p), t = (w[0] * e[1] - w[1] * e[0]) / den, u = (w[0] * d[1] - w[1] * d[0]) / den
    if (t > 0.5 && u >= 0 && u <= 1) best = Math.min(best, t)
  }
  return best
}

/** Resample a polyline every `step` metres (ends kept). */
function resample(pl: XY[], step: number): { p: XY; s: number }[] {
  const L: number[] = [0]
  for (let i = 1; i < pl.length; i++) L.push(L[i - 1] + len2(pl[i - 1], pl[i]))
  const total = L.at(-1)!, n = Math.max(2, Math.round(total / step)), out: { p: XY; s: number }[] = []
  for (let k = 0; k <= n; k++) {
    const s = (total * k) / n
    let i = 1; while (i < pl.length - 1 && L[i] < s) i++
    const t = (s - L[i - 1]) / (L[i] - L[i - 1] || 1)
    out.push({ p: [pl[i - 1][0] + (pl[i][0] - pl[i - 1][0]) * t, pl[i - 1][1] + (pl[i][1] - pl[i - 1][1]) * t], s })
  }
  return out
}

// ---------------------------------------------------------------------------
// Pier roofs: a shallow copper vault swept along each pier's centreline,
// its half-width read from the outline on each side at every station, with
// an overhang past the wall and a waving eave.

type Arm = { name: string; line: XY[]; ze: number; zc: number; dmax: number; tipOpen?: boolean }
type Station = { c: XY; n: XY; s: number; dl: number; dr: number }
type Band = Arm & { st: Station[] }

const OH = 3.5 // side overhang past the glass wall (photos)
const FD = 3.2 // fascia depth: a thick copper band (photos: about a quarter of the eave height)
const WAVE = { amp: 1.1, len: 48 } // the eave's waves (interior ceiling and fascia, photos)

/** Vault profile: height at distance s from the crest line, half-width d, arc length a. */
function prof(b: Arm, s: number, d: number, a: number, waves: boolean) {
  const q = s / d
  const w = waves ? WAVE.amp * Math.min(1, q) * Math.sin((2 * Math.PI * a) / WAVE.len) : 0
  return b.zc - (b.zc - b.ze) * q * q + w
}

function makeBand(arm: Arm, rings: XY[][], step: number): Band {
  const pts = resample(arm.line, step)
  const st: Station[] = pts.map(({ p, s }, k) => {
    const a = pts[Math.max(0, k - 1)].p, b = pts[Math.min(pts.length - 1, k + 1)].p
    const t = unit(sub2(b, a)), n: XY = [-t[1], t[0]]
    const dl = Math.max(0.6 * arm.dmax, Math.min(arm.dmax, ray(p, n, rings))), dr = Math.max(0.6 * arm.dmax, Math.min(arm.dmax, ray(p, [-n[0], -n[1]], rings)))
    return { c: p, n, s, dl, dr }
  })
  // smooth the half-widths a little (outline kinks, the cut-off jet bridges)
  for (const key of ['dl', 'dr'] as const) {
    const v = st.map((x) => x[key])
    st.forEach((x, k) => { if (k > 0 && k < st.length - 1) x[key] = (v[k - 1] + 2 * v[k] + v[k + 1]) / 4 })
  }
  return { ...arm, st }
}

/** Roof height of a band over (x, y), or null outside it. */
function bandZ(b: Band, p: XY, waves: boolean): number | null {
  let best: number | null = null, bestS = Infinity
  for (let k = 0; k < b.st.length - 1; k++) {
    const A = b.st[k], B = b.st[k + 1], e = sub2(B.c, A.c), L2 = e[0] * e[0] + e[1] * e[1]
    const t = ((p[0] - A.c[0]) * e[0] + (p[1] - A.c[1]) * e[1]) / L2
    if (t < -0.01 || t > 1.01) continue
    if (hallPolar(A.c).rho < 0.97 && hallPolar(B.c).rho < 0.97) continue
    const tt = Math.max(0, Math.min(1, t)), q: XY = [A.c[0] + e[0] * tt, A.c[1] + e[1] * tt]
    const v = sub2(p, q), s = Math.hypot(v[0], v[1]), left = e[0] * v[1] - e[1] * v[0] > 0
    const d = left ? A.dl + (B.dl - A.dl) * tt : A.dr + (B.dr - A.dr) * tt
    if (s > d + OH || s >= bestS) continue
    bestS = s; best = prof(b, s, d, A.s + (B.s - A.s) * tt, waves)
  }
  return best
}

/**
 * Cross-section samples per side as fractions of the half-width d: the crest,
 * `inner` points, the wall line (1) and the overhang's edge (past 1). The wall
 * line is a sample so the glass wall meets the roof exactly.
 */
function bandGeom(P: Parts, b: Band, inner: number[], waves: boolean) {
  const K = b.st.length - 1, Q = [0, ...inner, 1], m = Q.length // samples per side incl. crest and wall; +1 edge
  const nu = 2 * m // columns: left edge .. crest .. right edge
  const sOf = (q: number, d: number) => (q > 1 ? d + OH : q * d)
  // column i: 0 = left overhang edge, m = crest, nu = right overhang edge
  const at = (k: number, i: number, drop = 0): V3 => {
    const S = b.st[k], side = i <= m ? 1 : -1, j = Math.abs(m - i) // j = 0 crest .. m edge
    const d = side > 0 ? S.dl : S.dr, s = j === m ? d + OH : sOf(Q[j], d)
    return [S.c[0] + S.n[0] * s * side, S.c[1] + S.n[1] * s * side, prof(b, s, d, S.s, waves) - drop]
  }
  // where a pier runs under the hall's shell, the shell is the roof: skip those stretches
  const under = (k: number) => hallPolar(b.st[k].c).rho < 0.97
  const runs: [number, number][] = []
  for (let k = 0; k < K; k++) {
    if (under(k) && under(k + 1)) continue
    if (runs.length && runs.at(-1)![1] === k) runs.at(-1)![1] = k + 1; else runs.push([k, k + 1])
  }
  for (const [k0, k1] of runs) {
    surface(P.roof, (u, v) => at(k0 + Math.round(v * (k1 - k0)), Math.round(u * nu)), nu, k1 - k0)
    for (let k = k0; k < k1; k++) {
      // fascias: left edge faces left, right edge faces right
      const L0 = at(k, 0), L1 = at(k + 1, 0), R0 = at(k, nu), R1 = at(k + 1, nu)
      P.fascia.quad([L1[0], L1[1], L1[2] - FD], [L0[0], L0[1], L0[2] - FD], L0, L1)
      P.fascia.quad([R0[0], R0[1], R0[2] - FD], [R1[0], R1[1], R1[2] - FD], R1, R0)
      // soffits under the overhang (edge to wall line), facing down
      const l0 = at(k, 0, FD), l1 = at(k + 1, 0, FD), lw0 = at(k, 1, FD), lw1 = at(k + 1, 1, FD)
      P.soffit.quad(l0, l1, lw1, lw0)
      const r0 = at(k, nu, FD), r1 = at(k + 1, nu, FD), rw0 = at(k, nu - 1, FD), rw1 = at(k + 1, nu - 1, FD)
      P.soffit.quad(rw0, rw1, r1, r0)
    }
    // end ribs: the fascia across each end of the run
    for (const [k, sgn] of [[k0, -1], [k1, 1]] as [number, number][]) {
      for (let i = 0; i < nu; i++) {
        const a = at(k, i), c = at(k, i + 1)
        const q: [V3, V3, V3, V3] = [[a[0], a[1], a[2] - FD], [c[0], c[1], c[2] - FD], c, a]
        if (sgn > 0) P.fascia.quad(q[0], q[1], q[2], q[3]); else P.fascia.quad(q[1], q[0], q[3], q[2])
      }
    }
  }
}

// ---------------------------------------------------------------------------
// The main hall: a lens-shaped copper shell over the landside hall, its rim
// low along the long sides and swept up at the two tips where the piers
// come in, with a deep overhang and a thick fascia.

export const HALL = { c: [180, -445] as XY, a: 232, b: 118, rot: (18.8 * Math.PI) / 180, crest: 5, side: 21, tip: 49, fd: 5.5 }
const tipness = (th: number) => Math.pow(Math.abs(Math.cos(th)), 4)
/** The rim over the wall line: low along the sides, swept steeply up at the tips. */
const hallRim = (th: number) => HALL.side + (HALL.tip - HALL.side) * tipness(th)
/** The overhang's reach (as a fraction of the radius): about 11 m on the sides, 30 m at the tips. */
const hallOh = (th: number) => 1.09 + 0.04 * Math.cos(th) ** 2
const hallXY = (rho: number, th: number): XY => {
  const x = HALL.a * rho * Math.cos(th), y = HALL.b * rho * Math.sin(th), c = Math.cos(HALL.rot), s = Math.sin(HALL.rot)
  return [HALL.c[0] + x * c - y * s, HALL.c[1] + x * s + y * c]
}
const hallZ = (rho: number, th: number) => {
  const zr = hallRim(th)
  // a saddle: low across the middle (only HALL.crest over the side rim),
  // sweeping up along the long axis toward the tips' prows
  if (rho <= 1) { const x = rho * Math.cos(th); return HALL.side + (HALL.tip - HALL.side) * x ** 4 + HALL.crest * (1 - rho * rho) }
  // past the wall the sides dip a little; the tips keep rising into a prow
  return zr + (9 * tipness(th) - 2.5) * Math.min(1, (rho - 1) / (hallOh(th) - 1))
}
/** The soffit's height under the overhang (walls past the ellipse stop under it). */
const hallSoffit = (rho: number, th: number) => { const t = Math.min(1, (rho - 1) / (hallOh(th) - 1)); return hallZ(1, th) - 0.6 + t * (hallZ(hallOh(th), th) - HALL.fd - hallZ(1, th) + 0.6) }
function hallPolar(p: XY): { rho: number; th: number } {
  const v = sub2(p, HALL.c), c = Math.cos(-HALL.rot), s = Math.sin(-HALL.rot)
  const x = (v[0] * c - v[1] * s) / HALL.a, y = (v[0] * s + v[1] * c) / HALL.b
  return { rho: Math.hypot(x, y), th: Math.atan2(y, x) }
}

/**
 * Close a swept roof's centre with a small fan lit straight up. A ring of
 * radius 0 would leave the centre vertex with no normal (the map drew it as
 * a dark hole in the roof), so the surfaces start at a ring a metre or less
 * across and this closes it.
 */
function capCentre(part: Part, centre: V3, ring: (th: number) => V3, nth: number) {
  const up: V3 = [0, 0, 1]
  for (let i = 0; i < nth; i++) part.tri(centre, ring((2 * Math.PI * i) / nth), ring((2 * Math.PI * (i + 1)) / nth), undefined, undefined, undefined, [up, up, up])
}
const EYE = 0.004 // the innermost ring, as a fraction of the radius

function hallGeom(P: Parts, nth: number, rhos: number[]) {
  const R = [...rhos.map((r) => Math.max(EYE, r)), 1, -1] // -1: the overhang's edge, hallOh(th)
  const rr = (k: number, th: number) => (R[k] < 0 ? hallOh(th) : R[k])
  const F = (u: number, v: number): V3 => { const th = 2 * Math.PI * u, rho = rr(Math.round(v * (R.length - 1)), th); const p = hallXY(rho, th); return [p[0], p[1], hallZ(rho, th)] }
  surface(P.roof, F, nth, R.length - 1)
  capCentre(P.roof, [HALL.c[0], HALL.c[1], hallZ(0, 0)], (th) => { const p = hallXY(R[0], th); return [p[0], p[1], hallZ(R[0], th)] }, nth)
  const FDH = HALL.fd
  for (let i = 0; i < nth; i++) {
    const t0 = (2 * Math.PI * i) / nth, t1 = (2 * Math.PI * (i + 1)) / nth
    const a = hallXY(hallOh(t0), t0), b = hallXY(hallOh(t1), t1), za = hallZ(hallOh(t0), t0), zb = hallZ(hallOh(t1), t1)
    // the deep fascia band round the rim
    P.fascia.quad([a[0], a[1], za - FDH], [b[0], b[1], zb - FDH], [b[0], b[1], zb], [a[0], a[1], za])
    // the pale soffit, rising from the fascia's foot back to the top of the wall
    const wa = hallXY(1, t0), wb = hallXY(1, t1)
    P.soffit.quad([wa[0], wa[1], hallZ(1, t0) - 0.6], [wb[0], wb[1], hallZ(1, t1) - 0.6], [b[0], b[1], zb - FDH], [a[0], a[1], za - FDH])
  }
}

// ---------------------------------------------------------------------------
// The satellite hub: a low copper dome where the three satellite arms meet
// (Sentinel-2 shows the crests converging on a raised centre).

const HUB = { c: [-160, 462] as XY, r: 62, z0: 15, z1: 29 }
const hubZ = (p: XY, clamp = false) => { let q = len2(p, HUB.c) / HUB.r; if (q > 1 + 1e-6 && !clamp) return null; q = Math.min(1, q); return HUB.z0 + (HUB.z1 - HUB.z0) * (1 - q * q) }
function hubGeom(P: Parts, nth: number) {
  const R = [EYE, 0.4, 0.7, 1]
  const at = (q: number, th: number): V3 => { const p: XY = [HUB.c[0] + HUB.r * q * Math.cos(th), HUB.c[1] + HUB.r * q * Math.sin(th)]; return [p[0], p[1], hubZ(p, true)!] }
  surface(P.roof, (u, v) => at(R[Math.round(v * 3)], 2 * Math.PI * u), nth, 3)
  capCentre(P.roof, [HUB.c[0], HUB.c[1], HUB.z1], (th) => at(R[0], th), nth)
}

// ---------------------------------------------------------------------------

/** Centrelines (hand-placed on the outline), tip first. Heights photo-estimated. */
const ARMS: Arm[] = [
  { name: 'west', line: [[-692, 530], [-600, 513], [-500, 497], [-400, 481], [-300, 470], [-200, 463], [-160, 462]], ze: 16, zc: 23, dmax: 30 },
  { name: 'north-east', line: [[178, 857], [46, 694], [-30, 600], [-90, 520], [-160, 462]], ze: 16, zc: 23, dmax: 30 },
  { name: 'south-west', line: [[-190, -657], [-120, -575], [-60, -500], [-10, -410], [24, -300], [34, -200], [25, -100], [0, 0], [-36, 100], [-92, 250], [-118, 300], [-150, 400], [-160, 462]], ze: 16, zc: 22, dmax: 42 },
  { name: 'east', line: [[578, -373], [500, -362], [400, -344], [300, -312], [220, -265], [140, -195], [80, -125], [25, -100]], ze: 16, zc: 21, dmax: 25 },
]

const FLOOR = 4.6 // jet-bridge floor over the apron (photo: about 2/3 of a jet bridge's top)

function jetBridge(P: Parts, line: XY[], w: number, detail: boolean) {
  const H = 4.0, W = 4.2
  const leg = (a: XY, b: XY, ww: number, z0: number, h: number) => {
    const L = len2(a, b); if (L < 0.8) return
    const u = unit(sub2(b, a)), n: XY = [-u[1] * ww / 2, u[0] * ww / 2]
    let r: XY[] = [[a[0] - n[0], a[1] - n[1]], [b[0] - n[0], b[1] - n[1]], [b[0] + n[0], b[1] + n[1]], [a[0] + n[0], a[1] + n[1]]]
    if (area(r) < 0) r = r.reverse()
    walls(P.metal, r, z0, z0 + h); cap(P.metal, r, z0 + h); if (detail) cap(P.metal, r, z0, false)
  }
  const a = line.at(-2)!, b = line.at(-1)!, u = unit(sub2(b, a))
  // the cab at the aircraft end, wider and taller: what reads at map scale
  const cab = () => leg([b[0] - u[0] * 4, b[1] - u[1] * 4], [b[0] + u[0] * 0.4, b[1] + u[1] * 0.4], W + 1.8, FLOOR - 0.4, H + 0.9)
  if (!detail) { leg(line[0], [b[0] - u[0] * 4, b[1] - u[1] * 4], W, FLOOR, H); cab(); return }
  for (let i = 0; i < line.length - 1; i++) leg(line[i], line[i + 1], W, FLOOR, H)
  cab()
  // the drive column under the outer leg
  const c: XY = [b[0] - u[0] * 6, b[1] - u[1] * 6]
  walls(P.metal, [[c[0] - 0.6, c[1] - 0.6], [c[0] + 0.6, c[1] - 0.6], [c[0] + 0.6, c[1] + 0.6], [c[0] - 0.6, c[1] + 0.6]], 0, FLOOR)
  // a rotunda at each bend
  for (let i = 1; i < line.length - 1; i++) lathe(P.metal, line[i][0], line[i][1], [[0.01, FLOOR - 0.2], [W * 0.8, FLOOR - 0.2], [W * 0.8, FLOOR + H + 0.2], [0.01, FLOOR + H + 0.2]], 10)
}

/**
 * The hall's facade along a->b (outside to the right): one broad dark glass
 * plane from 1 m to under the soffit, and bold dark fins every bay, 1.4 m
 * wide, standing 1.6 m proud at the foot and leaning out 2.4 m toward the top
 * (the landside photo's slanted columns).
 */
function hallFacade(P: Parts, a: XY, b: XY, top: number, detail: boolean, H: (p: XY) => number) {
  const L = len2(a, b); if (L < 4 || top < 8) return
  const u: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], n: XY = [u[1], -u[0]]
  const at = (s: number, o: number, z: number): V3 => [a[0] + u[0] * s + n[0] * o, a[1] + u[1] * s + n[1] * o, z]
  P.win.quad(at(0.3, 0.08, 1.0), at(L - 0.3, 0.08, 1.0), at(L - 0.3, 0.08, top), at(0.3, 0.08, top))
  const bay = detail ? 9 : 12, k = Math.max(1, Math.round(L / bay))
  for (let i = 0; i < k; i++) {
    const s = (L * (i + 0.5)) / k, w = 0.7
    const o0 = 0.1, o1 = 1.7, lean = 2.4 // foot depth, then the lean
    const tip = at(s, o1 + lean, 0), zt = Math.min(top - 1.5, H([tip[0], tip[1]]) - 1.0) // kept under the soffit
    const A = at(s - w, o0, 0), B = at(s + w, o0, 0), C = at(s + w, o1, 0), D = at(s - w, o1, 0)
    const A2 = at(s - w, o0 + lean, zt), B2 = at(s + w, o0 + lean, zt), C2 = at(s + w, o1 + lean, zt), D2 = at(s - w, o1 + lean, zt)
    P.fin.quad(D, C, C2, D2) // front
    P.fin.quad(A, D, D2, A2) // side toward a
    P.fin.quad(C, B, B2, C2) // side toward b
    if (detail) P.fin.quad(D2, C2, B2, A2) // top
  }
}

export function build(detail: boolean) {
  const P = newParts()
  const { body, bridges } = splitStubs(OUTLINE)
  const court = clean(COURT, 0.3)
  const rings = [body, court]
  const HALL_RINGS = detail ? [0, 0.2, 0.35, 0.5, 0.62, 0.72, 0.8, 0.87, 0.93, 0.97] : [0, 0.4, 0.65, 0.85, 0.95]
  // the shell as drawn (straight between its rings), so walls under it stop under it
  const hallDrawn = (rho: number, th: number) => {
    const R = [...HALL_RINGS, 1]
    let i = 1; while (i < R.length - 1 && R[i] < rho) i++
    const t = (rho - R[i - 1]) / (R[i] - R[i - 1])
    return hallZ(R[i - 1], th) + (hallZ(R[i], th) - hallZ(R[i - 1], th)) * Math.min(1, Math.max(0, t)) - 0.4
  }
  const waves = detail // the pier eaves' waves need more stations than the low model can carry
  const bands = ARMS.map((a) => makeBand(a, rings, detail ? 4 : 22))
  const H = (p: XY) => {
    let z = CAP
    for (const b of bands) { const v = bandZ(b, p, waves); if (v !== null) z = Math.max(z, v) }
    const { rho, th } = hallPolar(p); if (rho <= hallOh(th)) z = Math.max(z, rho > 1 ? hallSoffit(rho, th) : hallDrawn(rho, th))
    const h = hubZ(p); if (h !== null) z = Math.max(z, h)
    return z
  }
  // roofs
  for (const b of bands) bandGeom(P, b, detail ? [0.3, 0.55, 0.75, 0.9] : [0.6], waves)
  hallGeom(P, detail ? 96 : 36, HALL_RINGS)
  hubGeom(P, detail ? 32 : 14)
  // a flat roof at the glazing's top under everything: closes any gap the
  // swept roofs leave in the junctions' corners
  capHoles(P.roof, body, [court], CAP)
  // walls: glazed above a pale base, their tops following the roof
  const seg = detail ? 6 : 28
  for (const ring of [body, court]) {
    const r = ring === court ? court.slice().reverse() : ring // the court's walls face into the court
    for (let i = 0; i < r.length; i++) {
      const a = r[i], b = r[(i + 1) % r.length], L = len2(a, b), n = Math.max(1, Math.ceil(L / seg))
      for (let k = 0; k < n; k++) {
        const p: XY = [a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n], q: XY = [a[0] + ((b[0] - a[0]) * (k + 1)) / n, a[1] + ((b[1] - a[1]) * (k + 1)) / n]
        const zp = H(p) - 0.3, zq = H(q) - 0.3
        P.wall.quad([p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], zq], [p[0], p[1], zp])
      }
      // glazing: broad bays between piers, from over the apron service level up to under the soffit
      const top = Math.min(H(a), H(b), H(mid(a, b))) - FD - 0.6
      const inHall = ring !== court && hallPolar(mid(a, b)).rho < 1.15 && top > 15
      if (L < (inHall ? 3 : 9) || top < 7) continue
      if (inHall) {
        // the hall: tall dark glazing between bold slanted fins
        const hTop = Math.min(H(a), H(b)) - 1.2
        hallFacade(P, a, b, hTop, detail, H)
      } else {
        panelRow(P.win, a, b, 3.6, top, { bay: detail ? 8 : 26, gap: 1.6, end: 1.2 })
        if (detail) { mullions(P.soffit, a, b, 4.8, top, 2.4, 0.16, 0.12); bandRow(P.soffit, a, b, 3.8, 4.4, 0.1) }
      }
    }
  }
  for (const { line, w } of bridges) jetBridge(P, line, w, detail)
  return { parts: materials(P), bridges: bridges.length }
}

const CAP = 11.6

/** OSM way/270974692 (outer of relation/20056128) in this frame. */
export const OUTLINE: XY[] = [[158.4,869.2],[175.6,854.6],[176.9,856.4],[160.1,895.2],[149.5,904.7],[153.8,909.6],[165.9,899.0],[184.6,854.4],[180.8,850.3],[198.1,835.6],[112.6,733.3],[136.3,714.9],[131.3,708.6],[107.6,727.1],[66.5,678.0],[88.8,658.1],[84.9,653.4],[61.8,672.5],[9.9,608.9],[38.0,589.2],[34.4,584.2],[6.4,603.1],[-14.2,573.2],[-36.3,533.7],[0.8,516.7],[-1.1,510.9],[-39.4,527.5],[-58.6,480.0],[-71.3,424.4],[-31.7,418.8],[-32.2,412.5],[-72.9,417.8],[-77.5,364.5],[-75.9,310.2],[-34.2,314.9],[-33.3,308.0],[-72.3,303.3],[59.9,-55.8],[92.9,-40.0],[95.7,-45.8],[62.7,-61.5],[82.3,-116.4],[96.0,-136.2],[121.8,-116.7],[126.4,-122.6],[100.6,-142.1],[145.7,-195.9],[169.1,-214.0],[189.4,-190.9],[193.7,-194.6],[173.3,-217.7],[217.8,-250.4],[264.8,-278.9],[279.0,-250.6],[284.6,-253.4],[270.4,-281.6],[308.8,-298.6],[354.7,-314.3],[362.9,-285.1],[369.0,-286.8],[361.0,-316.0],[396.6,-324.9],[442.2,-332.6],[447.1,-302.6],[454.0,-303.7],[449.1,-333.7],[513.7,-345.2],[519.1,-314.0],[525.2,-315.0],[519.8,-346.2],[575.9,-355.7],[574.9,-368.8],[582.3,-369.4],[588.2,-327.4],[595.2,-328.4],[588.4,-376.3],[576.9,-375.4],[574.9,-393.8],[404.3,-365.1],[358.2,-356.5],[351.4,-365.8],[370.8,-374.7],[382.5,-386.6],[389.8,-405.4],[385.6,-422.0],[338.5,-474.7],[308.0,-501.5],[298.8,-507.4],[260.4,-533.4],[203.2,-558.4],[114.5,-573.7],[69.6,-577.9],[-0.6,-570.7],[-13.5,-566.8],[-25.0,-557.7],[-32.0,-545.7],[-34.1,-531.2],[-26.5,-508.4],[-39.3,-506.7],[-72.7,-549.2],[-175.6,-670.0],[-205.0,-644.0],[-171.2,-601.0],[-195.5,-581.5],[-190.5,-575.3],[-166.1,-594.9],[-124.7,-545.5],[-148.3,-526.8],[-144.0,-521.5],[-120.5,-540.1],[-69.9,-475.2],[-95.0,-459.0],[-90.8,-452.6],[-65.7,-468.8],[-42.5,-429.5],[-24.0,-389.8],[-51.6,-378.5],[-48.9,-372.0],[-21.4,-383.3],[-4.8,-333.6],[6.5,-278.6],[-22.7,-273.7],[-21.7,-267.7],[7.5,-272.5],[11.9,-222.6],[11.3,-173.5],[-18.1,-175.1],[-18.4,-169.1],[11.0,-167.4],[5.5,-128.0],[-6.3,-87.9],[-47.8,-97.2],[-49.4,-90.4],[-7.8,-81.1],[-38.4,3.8],[-74.7,-9.7],[-77.1,-3.4],[-40.7,10.1],[-59.0,53.4],[-51.9,55.3],[-58.0,73.2],[-64.5,71.1],[-73.2,96.7],[-108.9,83.5],[-111.0,88.7],[-75.8,102.2],[-107.4,189.2],[-143.9,175.2],[-146.5,181.9],[-110.0,195.8],[-131.8,251.5],[-145.0,276.7],[-177.5,256.1],[-181.0,261.5],[-148.5,282.1],[-182.8,328.4],[-213.3,355.2],[-239.0,327.2],[-245.0,332.7],[-219.3,360.6],[-272.8,400.1],[-316.0,422.6],[-332.2,389.4],[-338.5,392.4],[-322.3,425.7],[-366.0,442.8],[-397.3,452.2],[-404.5,422.2],[-413.6,424.3],[-406.4,454.4],[-487.0,468.3],[-491.2,441.9],[-498.0,442.9],[-493.8,469.4],[-557.6,480.3],[-561.8,453.2],[-569.1,454.4],[-564.8,481.4],[-629.5,492.4],[-633.5,464.9],[-640.3,465.8],[-636.3,493.4],[-695.2,505.8],[-686.1,528.6],[-681.9,527.5],[-682.4,531.0],[-685.3,533.4],[-684.3,555.9],[-670.9,551.1],[-665.2,583.1],[-659.3,582.1],[-664.9,550.1],[-600.1,539.2],[-594.8,570.9],[-588.7,569.9],[-594.0,538.2],[-529.5,527.4],[-523.3,559.5],[-517.3,558.4],[-523.5,526.3],[-440.5,512.4],[-435.6,544.1],[-428.1,543.0],[-433.0,511.2],[-374.6,503.4],[-326.2,503.1],[-327.9,546.2],[-320.0,546.5],[-318.3,503.3],[-275.0,507.9],[-230.4,518.2],[-244.1,568.4],[-236.6,570.4],[-222.9,520.2],[-173.9,537.9],[-117.6,568.7],[-146.6,612.2],[-138.8,617.3],[-109.9,573.8],[-71.1,602.1],[-41.5,630.5],[-65.6,654.4],[-59.8,660.1],[-35.7,636.2],[-2.3,676.3],[27.9,712.3],[5.1,731.4],[9.5,736.6],[32.2,717.4],[79.8,774.4],[56.6,794.1],[61.1,799.4],[84.3,779.6],[126.2,829.5],[102.4,851.1],[107.1,856.2],[131.0,834.7]]
/** OSM way/872868875 (inner: the garden courtyard). */
export const COURT: XY[] = [[223.0,-296.3],[219.8,-303.0],[209.7,-315.2],[192.3,-321.2],[144.3,-330.3],[91.5,-352.6],[68.3,-364.4],[52.0,-371.6],[34.1,-368.9],[48.9,-301.8],[57.0,-230.4],[56.1,-154.1],[57.9,-144.7],[64.9,-145.5],[134.3,-228.1]]

if (import.meta.main) {
  const o = { bearing: BEARING, height: 55.5 }
  const low = build(false)
  console.log(`jet bridges from the outline: ${low.bridges}`)
  await writeModel('jeddah-kaia-terminal-1.glb', 'King Abdulaziz International Airport Terminal 1', low.parts, { ...o, maxTris: 6500, maxBytes: 250_000 })
  await writeModel('jeddah-kaia-terminal-1.detail.glb', 'King Abdulaziz International Airport Terminal 1', build(true).parts, { ...o, maxTris: 40_000, maxBytes: 1536 * 1024 })
}
