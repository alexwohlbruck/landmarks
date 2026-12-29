/**
 * Berliner Fernsehturm (Berlin TV Tower), Alexanderplatz: procedural, CC0-1.0.
 * bun generators/berlin-fernsehturm.ts
 *
 * Also holds a few helpers the other Berlin models import (`lathe`, `face`,
 * `flat`, `fan`, `ribbedDome`), so this generator is merged first. Its own
 * build runs only under `import.meta.main`.
 *
 * Map frame: x east, y north, z up, metres; bearing 0 (the tower is round).
 * The origin is the tower's axis, the centre of the OSM outline way/556435241
 * (a 30 m circle), 13.409421 52.520820; y = 0 is the floor of the sunken
 * court the shaft's foot stands in, the lowest ground under the footprint.
 * Mapterhorn terrain (tools/terrain.ts grid, 8 m steps, checked again in
 * 2026) reads 0 to 1.2 m round the shaft's foot against 2.2 to 2.6 m on the
 * plaza and the streets round the pavilion: a court about 2.3 m deep, as the
 * photos from above show it. So the pavilion is built from G = 2.5 m and its
 * walls run down to y = 0, into the ground. The south-west entrance court
 * between the two falling fans rises in steps to the terrace (3 to 5 m in
 * the terrain); the walls facing it are plain glass with no slab band.
 *
 * Published (German Wikipedia, "Berliner Fernsehturm", and the facts it cites):
 * - 368 m to the antenna tip (since the 1997 new antenna top, from 327 m).
 * - visible base: 32 m across at ground, a 20 m hyperbolically tapering
 *   frustum; then the shaft, 248.78 m to the Turmkorb, tapering from 16 to
 *   9 m; the shaft continues above the sphere to 250 m, where a 16 m
 *   reinforced-concrete plate carries the antenna.
 * - the sphere: 32 m across, its skin of over 1000 stainless-steel pyramids;
 *   observation deck at 203 m, revolving restaurant at 207 m; two rescue
 *   platforms projecting 1.6 m round the shaft at 188 and 191 m.
 * - the antenna carrier: 118 m long, 4 m across at the base, tapering to
 *   under 2 m; obstruction lights on it at 267, 303 and 329 m (its galleries).
 * - the pavilion ("Umbauung", 1969-72, Walter Herzog, Heinz Aust and
 *   Rolf Heider): hexagonal geometry, folded concrete roofs (Faltwerk).
 * The cross of light the sun draws on the sphere comes from the pyramids;
 * here every pyramid is four flat-shaded facets so the sphere glints in a
 * grid, not a smooth ball.
 *
 * OSM: outline way/556435241 (368 m); parts way/397891642 (shaft, to 205),
 * way/96880470 (foot, 10 m), way/326772329 (sphere, 205-235),
 * way/230818931 (Turmkorb, 235-256), way/96880477 and way/304987172-176
 * (antenna sections, white and red); the pavilion relation/4065109 and its
 * parts way/217537046-052, way/231808734, and the folded roof tips
 * way/26037204, -206, -210, -212, -215, -216, -218, way/1553929789,
 * -936311 to -936314.
 * Their plans are used as drawn (rounded to 0.1 m), about the new anchor.
 *
 * Heights, measured off photos (scaled from the sphere's published 32 m):
 * - "Fernsehturm (Berlin).jpg" (Gzen92, telephoto, near orthographic):
 *   sphere top hidden by the Turmkorb's foot ring at about 225-227 m, so the
 *   sphere's centre is put at 211 m (195-227 m); the window band from 203.5
 *   to 210.5 m with a rail between deck and restaurant rows; the Turmkorb
 *   15 m across, 20 m tall, under the 16 m plate; the antenna's red and
 *   white bands, read pixel by pixel down its axis (the band list below is
 *   those pixel rows turned into heights: 9.5 px per metre, 250 m at the
 *   plate, 368 m at the tip), its galleries at 257, 267, 302 and 327 m.
 * - "Berliner Fernsehturm (Detailansicht).jpg" (Thomas Wolf): the window
 *   rows, the rescue rings and the antenna's base drum.
 * - "Fernsehturm Berlin 01.jpg" (H. Zell, from below): the pyramids'
 *   pattern above and below the window band, the rings under the sphere.
 * Pavilion heights from OSM (wings 8 and 10 m; the tips: 8 m roof edge
 * rising to 12 m, and fans falling to the ground), over G. The south sail
 * was checked against "Berlin fernsehturm pavillon.jpg" with renders from
 * the photo's spot (on the line from the sail's west corner through its
 * tip, about 26 m out, eye 1.6 m over the plaza, its left edge then upright
 * as in the photo): there the model's tip already stands a little higher
 * against the eave than the photo's (2.5 against 2.2 eave heights), so the
 * 12 m stays; the photo's steep look is perspective.
 * The pavilion's facade, from that photo and "Fernsehturm-Berlin-2015.jpg":
 * a ground floor glazed behind white columns on the roof line, a white
 * terrace band at the first floor (3.4-4.6 m), upper glazing set back under
 * the roof, a white fascia that runs straight and level along the eave
 * (the street photos show no teeth above it, so the folds' ridges reach the
 * eave and their valleys dip 1.2 m behind the fascia); the folded roofs grey (the 2013 view from the
 * Park Inn and the aerials), the fans, sails, walkways and the entrance
 * block's flat roofs white.
 *
 * Estimated: the pyramids are drawn larger than real (40 round by 13 rows
 * above the windows and 8 below in the detail model, 20 by 8 and 5 in the
 * low one) so they read at map scale; the window mullions every 4.5 degrees
 * (18 in the low model); the Turmkorb drawn as a grey drum with floor rings
 * and 16 posts (the real one is an open frame round the equipment); the
 * roof folds' pitch (4.5 m, 6 m in the low model) and depth (1.2 m),
 * from the architectural model photo and the aerials; the fans' and sails'
 * six folds, 1.6 and 1.2 m deep, and their 0.45 m thickness; the recess of
 * the ground floor (1.8 m) and of the upper glazing (1.1 m); the column
 * spacing (about 7 m); the inner block way/231808734 drawn flat at 8 m; the
 * walkways way/217537050/051 at 6 m; the shaft's small round windows (three
 * lines, one every 17 m, 1.1 m across, in the detail model, grey, since
 * they are not lit at night).
 * Left out: the window-cleaning gantry, the antenna's dishes and ladders, the
 * red dots on the terrace band, the stairs' treads, the court's paving.
 *
 * Night: the shaft and the underside of the sphere are floodlit white
 * (`_FLOODLIGHT`), the window band is `window` and glows; the antenna's red
 * obstruction lights are left out (no seventh material); the pavilion's
 * glazing is `window` and glows, its white concrete stays unlit.
 *
 * Photos (evidence, Wikimedia Commons):
 * - "Berliner Fernsehturm June 2023 01.jpg", ArildV, CC BY-SA 4.0 (from the west, whole tower)
 *   https://commons.wikimedia.org/wiki/File:Berliner_Fernsehturm_June_2023_01.jpg
 * - "Berliner Fernsehturm November 2013.jpg", Arild Vågen, CC BY-SA 3.0
 *   https://commons.wikimedia.org/wiki/File:Berliner_Fernsehturm_November_2013.jpg
 * - "Fernsehturm Berlin 01.jpg", H. Zell, CC BY-SA 3.0 (sphere from below)
 *   https://commons.wikimedia.org/wiki/File:Fernsehturm_Berlin_01.jpg
 * - "Fernsehturm (Berlin).jpg", Gzen92, CC BY-SA 4.0 (sphere, Turmkorb, antenna)
 *   https://commons.wikimedia.org/wiki/File:Fernsehturm_(Berlin).jpg
 * - "Berliner Fernsehturm (Detailansicht).jpg", Thomas Wolf (foto-tw.de), CC BY-SA 3.0 de
 *   https://commons.wikimedia.org/wiki/File:Berliner_Fernsehturm_(Detailansicht).jpg
 * - "Architekturmodell des Umbauung des Berliner Fernsehturms.jpg", G. Stapenbeck (VEB IHB Berlin), CC BY-SA 4.0
 *   https://commons.wikimedia.org/wiki/File:Architekturmodell_des_Umbauung_des_Berliner_Fernsehturms.jpg
 * - "2002-07-Umbauung-Fernsehturm-Faltwerk.jpg", Gunnar Klack, CC BY-SA 4.0 (a fan reaching the ground)
 *   https://commons.wikimedia.org/wiki/File:2002-07-Umbauung-Fernsehturm-Faltwerk.jpg
 * - "Pavillon Fernsehturm Berlin.jpg", Conbrio, CC BY-SA 3.0 (a rising roof tip)
 *   https://commons.wikimedia.org/wiki/File:Pavillon_Fernsehturm_Berlin.jpg
 * - "Am Fernsehturm - panoramio.jpg", Uli Herrmann, CC BY-SA 3.0 (from the pavilion terrace)
 *   https://commons.wikimedia.org/wiki/File:Am_Fernsehturm_-_panoramio.jpg
 * - "Berliner Fernsehturm at night 1.JPG", Pudelek (Marcin Szala), CC BY-SA 3.0 (night)
 *   https://commons.wikimedia.org/wiki/File:Berliner_Fernsehturm_at_night_1.JPG
 * - "Fernsehturm-Berlin-2015.jpg", Tuxyso, CC BY-SA 3.0 (the south-west entrance and its fans)
 *   https://commons.wikimedia.org/wiki/File:Fernsehturm-Berlin-2015.jpg
 * - "Berlin fernsehturm pavillon.jpg", Dieter Brügmann, CC BY-SA 3.0 (the south sail, the facade)
 *   https://commons.wikimedia.org/wiki/File:Berlin_fernsehturm_pavillon.jpg
 * - "Fernsehturm und Pavillon Berlin.jpg", Conbrio, CC BY-SA 3.0 (a sail, the shaft's windows)
 *   https://commons.wikimedia.org/wiki/File:Fernsehturm_und_Pavillon_Berlin.jpg
 * - "FernsehturmBerlinLuftbild.jpg", Benjamin Janecke (Rectifier99), CC BY-SA 3.0 (aerial, the roofs' colours)
 *   https://commons.wikimedia.org/wiki/File:FernsehturmBerlinLuftbild.jpg
 * - "Luftbild Fernsehturm Berlin 2019.jpg", PolizeiBerlin, CC BY-SA 4.0 (aerial)
 *   https://commons.wikimedia.org/wiki/File:Luftbild_Fernsehturm_Berlin_2019.jpg
 * - "Luftbild Berlin-Mitte 01.jpg", Olaf Tausch, CC BY 3.0 (the whole tower from far, its colours)
 *   https://commons.wikimedia.org/wiki/File:Luftbild_Berlin-Mitte_01.jpg
 * Look-only: none.
 */
import { Part, cross, sub, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { capPoly, ccw, type XY } from './atl-flatiron-building'

const TAU = Math.PI * 2
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const unit = (a: V3): V3 => mul(a, 1 / (Math.hypot(...a) || 1))

// ──────────────────────────────── shared kit ────────────────────────────────

/** A quad whose winding is chosen so it faces along its normals. */
export function face(p: Part, P: V3[], N: V3[]) {
  const f = cross(sub(P[1], P[0]), sub(P[2], P[0]))
  const avg = N.reduce(add, [0, 0, 0] as V3)
  const [a, b, c, d] = dot(f, avg) >= 0 ? [0, 1, 2, 3] : [0, 3, 2, 1]
  p.tri(P[a], P[b], P[c], undefined, undefined, undefined, [N[a], N[b], N[c]])
  p.tri(P[a], P[c], P[d], undefined, undefined, undefined, [N[a], N[c], N[d]])
}
/** A flat quad facing `n`. */
export const flat = (p: Part, P: V3[], n: V3) => face(p, P, [n, n, n, n])
/** A flat triangle facing `n`. */
export function flatTri(p: Part, a: V3, b: V3, c: V3, n: V3) {
  const f = cross(sub(b, a), sub(c, a))
  if (dot(f, n) >= 0) p.tri(a, b, c)
  else p.tri(a, c, b)
}
/** Both sides of a thin plate triangle. */
export function plate(p: Part, a: V3, b: V3, c: V3) {
  p.tri(a, b, c)
  p.tri(a, c, b)
}

/**
 * A surface of revolution about the vertical axis through `c`, from a profile
 * of [r, z] points whose left-hand side is the outside (walls go up, roofs
 * go inward). Bands meeting at under `smooth` degrees shade smooth. `pick`
 * chooses each band's part (or null to skip it). `phase` turns the segments.
 */
export function lathe(profile: [number, number][], pick: (band: number) => Part | null, k: number, smooth = 40, c: XY = [0, 0], phase = 0) {
  const bandN = profile.slice(0, -1).map(([r0, z0], b) => {
    const [r1, z1] = profile[b + 1]
    const er = r1 - r0, ez = z1 - z0, l = Math.hypot(er, ez) || 1
    return [ez / l, -er / l] as [number, number]
  })
  const cosLim = Math.cos((smooth * Math.PI) / 180)
  const vn = (b: number, end: 0 | 1): [number, number] => {
    const own = bandN[b], other = bandN[b + (end ? 1 : -1)]
    if (!other || own[0] * other[0] + own[1] * other[1] < cosLim) return own
    const s = [own[0] + other[0], own[1] + other[1]], l = Math.hypot(s[0], s[1])
    return [s[0] / l, s[1] / l]
  }
  const P = (r: number, a: number, z: number): V3 => [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a), z]
  for (let b = 0; b < profile.length - 1; b++) {
    const part = pick(b)
    if (!part) continue
    const [r0, z0] = profile[b], [r1, z1] = profile[b + 1]
    if (r0 === 0 && r1 === 0) continue
    const n0 = vn(b, 0), n1 = vn(b, 1)
    const N = (n: [number, number], a: number): V3 => unit([n[0] * Math.cos(a), n[0] * Math.sin(a), n[1]])
    for (let s = 0; s < k; s++) {
      const a0 = phase + (s / k) * TAU, a1 = phase + ((s + 1) / k) * TAU
      const q = [P(r0, a0, z0), P(r0, a1, z0), P(r1, a1, z1), P(r1, a0, z1)]
      const nn = [N(n0, a0), N(n0, a1), N(n1, a1), N(n1, a0)]
      if (r0 === 0) p3(part, q[0], q[2], q[3], nn[0], nn[2], nn[3])
      else if (r1 === 0) p3(part, q[0], q[1], q[2], nn[0], nn[1], nn[2])
      else face(part, q, nn)
    }
  }
}
const p3 = (p: Part, a: V3, b: V3, c: V3, na: V3, nb: V3, nc: V3) => p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])

/**
 * A folded plate fanning out from an apex to a base edge a-b: the base is cut
 * into `n` pieces and every other point lifted by `depth` (along `up`), so
 * the folds radiate from the apex, as the Fernsehturm pavilion's roof tips
 * and fans do. Drawn on both sides.
 */
export function fan(p: Part, apex: V3, a: V3, b: V3, n: number, depth: number, up: V3 = [0, 0, 1]) {
  const pts: V3[] = []
  for (let i = 0; i <= n; i++) {
    const t = i / n
    const q: V3 = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
    pts.push(i % 2 ? add(q, mul(up, depth)) : q)
  }
  for (let i = 0; i < n; i++) plate(p, apex, pts[i], pts[i + 1])
}

/**
 * A ribbed dome: a lathe of `profile` with `ribs` raised ribs on it, each a
 * strip `w` wide standing `h` proud of the surface, from profile point
 * `from` to `to`. Ribs go in `ribPart`.
 */
export function ribbedDome(shell: Part, ribPart: Part, profile: [number, number][], k: number, ribs: number, w: number, h: number, c: XY = [0, 0], from = 0, to = profile.length - 1, phase = 0) {
  lathe(profile, () => shell, k, 50, c, phase)
  for (let i = 0; i < ribs; i++) {
    const a = phase + (i / ribs) * TAU
    const d: V3 = [Math.cos(a), Math.sin(a), 0], e: V3 = [-Math.sin(a), Math.cos(a), 0]
    for (let j = from; j < to; j++) {
      const [r0, z0] = profile[j], [r1, z1] = profile[j + 1]
      // Outward normal of the profile segment, in the rib's plane.
      const er = r1 - r0, ez = z1 - z0, l = Math.hypot(er, ez) || 1
      const nr = ez / l, nz = -er / l
      const hw0 = Math.min(w / 2, Math.max(0.05, r0 * 0.7 * Math.PI / ribs)), hw1 = Math.min(w / 2, Math.max(0.05, r1 * 0.7 * Math.PI / ribs))
      const at = (r: number, z: number, s: number, o: number): V3 => [c[0] + d[0] * (r + nr * o) + e[0] * s, c[1] + d[1] * (r + nr * o) + e[1] * s, z + nz * o]
      const n: V3 = unit([d[0] * nr, d[1] * nr, nz])
      // Top face and two sides.
      flat(ribPart, [at(r0, z0, -hw0, h), at(r0, z0, hw0, h), at(r1, z1, hw1, h), at(r1, z1, -hw1, h)], n)
      flat(ribPart, [at(r0, z0, hw0, 0), at(r1, z1, hw1, 0), at(r1, z1, hw1, h), at(r0, z0, hw0, h)], e)
      flat(ribPart, [at(r0, z0, -hw0, 0), at(r0, z0, -hw0, h), at(r1, z1, -hw1, h), at(r1, z1, -hw1, 0)], mul(e, -1))
    }
  }
}

// ──────────────────────────────── the tower ────────────────────────────────

if (import.meta.main) {
  await build(true)
  await build(false)
}

/** The low model (map budget) or, with low = false, the detail model. */
async function build(low: boolean) {
  const { save } = await import('./atl-flatiron-building')
  const { writeGlb } = await import('./mesh')

  const concrete = new Part() // shaft, foot, plate: grey-beige exposed concrete
  const steel = new Part()    // the sphere's stainless pyramids, galleries' undersides
  const win = new Part()      // the sphere's window band, the pavilion's glazing
  const red = new Part()      // the antenna's red bands
  const white = new Part()    // antenna's white bands, galleries, the pavilion's white concrete (fascias, fans, sails, flat roofs)
  const dark = new Part()     // the Turmkorb's equipment drum, the pavilion's grey roofs

  // ── Shaft: the foot's hyperbolic frustum, then a straight taper 16 → 9 m ──
  const K = low ? 20 : 40
  const shaftR = (z: number) => (z <= 20 ? 8 + 8 * ((20 - z) / 20) ** 2 : 8 - (3.5 * (z - 20)) / 230)
  const footZ = low ? [0, 3, 7, 12, 20] : [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20]
  const shaft: [number, number][] = [...footZ.map((z) => [shaftR(z), z] as [number, number]), [shaftR(100), 100], [shaftR(188), 188]]
  lathe(shaft, () => concrete, K, 30)
  // The two rescue platforms at 188 and 191 m, 1.6 m out.
  for (const z of [188, 191]) {
    const r = shaftR(z)
    lathe([[r, z - 0.35], [r + 1.6, z - 0.35], [r + 1.6, z + 0.35], [r, z + 0.35]], (b) => (b === 1 ? white : concrete), K, 10)
  }
  lathe([[shaftR(188), 188], [shaftR(198), 198]], () => concrete, K, 30)
  if (!low) {
    // The shaft's small round windows (stairs and lift shafts), in three
    // lines up the shaft, as the photos from the foot show them
    // ("Fernsehturm-Berlin-2015.jpg", the 2002 view up the shaft). Their
    // spacing is estimated; each is a flush octagon on its shaft facet.
    for (let line = 0; line < 3; line++) {
      const s = 3 + line * Math.round(K / 3), a = ((s + 0.5) / K) * TAU
      const d: V3 = [Math.cos(a), Math.sin(a), 0], e: V3 = [-Math.sin(a), Math.cos(a), 0]
      for (let z = 30 + line * 6; z < 180; z += 17) {
        const r = shaftR(z) * Math.cos(Math.PI / K) + 0.04, rad = 0.55
        const c: V3 = [d[0] * r, d[1] * r, z]
        const pt = (k: number): V3 => add(c, add(mul(e, rad * Math.cos((k / 8) * TAU)), [0, 0, rad * Math.sin((k / 8) * TAU)]))
        for (let k = 0; k < 8; k++) flatTri(dark, c, pt(k), pt(k + 1), d)
      }
    }
  }

  // ── The sphere: centre 211 m, radius 16 ──
  const ZC = 211, R = 16, NA = low ? 20 : 40
  const sp = (lat: number, lon: number, r = R): V3 => [r * Math.cos(lat) * Math.cos(lon), r * Math.cos(lat) * Math.sin(lon), ZC + r * Math.sin(lat)]
  const deg = Math.PI / 180
  /** A row of pyramids between two latitudes: each panel is four flat facets meeting at a raised centre. */
  function pyramids(lat0: number, lat1: number, rows: number, h: number, off = 0) {
    for (let r = 0; r < rows; r++) {
      const la = lat0 + ((lat1 - lat0) * r) / rows, lb = lat0 + ((lat1 - lat0) * (r + 1)) / rows
      for (let s = 0; s < NA; s++) {
        const o0 = ((s + off) / NA) * TAU, o1 = ((s + 1 + off) / NA) * TAU
        const q = [sp(la, o0), sp(la, o1), sp(lb, o1), sp(lb, o0)]
        const cm = sp((la + lb) / 2, (o0 + o1) / 2, R + h)
        for (let i = 0; i < 4; i++) {
          const a = q[i], b = q[(i + 1) % 4]
          flatTri(steel, a, b, cm, unit([cm[0], cm[1], cm[2] - ZC]))
        }
      }
    }
  }
  const latWinTop = Math.asin(-0.5 / R), latWinBot = Math.asin(-7.5 / R), latRail = Math.asin(-4 / R)
  const latTop = Math.acos(7.1 / R), latBot = -Math.acos(5.5 / R)
  pyramids(0, latTop, low ? 8 : 13, low ? 0.95 : 0.7)
  pyramids(latWinBot, latBot, low ? 5 : 8, low ? 0.95 : 0.7, 0.5)
  // Steel rims above, between and below the window rows, a little proud.
  const rim = (la: number, lb: number, out: number) => {
    for (let s = 0; s < NA; s++) {
      const o0 = (s / NA) * TAU, o1 = ((s + 1) / NA) * TAU
      const N = (la: number, lo: number): V3 => unit([Math.cos(la) * Math.cos(lo), Math.cos(la) * Math.sin(lo), Math.sin(la)])
      face(steel, [sp(la, o0, R + out), sp(la, o1, R + out), sp(lb, o1, R + out), sp(lb, o0, R + out)], [N(la, o0), N(la, o1), N(lb, o1), N(lb, o0)])
    }
  }
  rim(latWinTop, 0, 0.2)
  rim(latRail - 0.6 * deg, latRail + 0.6 * deg, 0.25)
  rim(latWinBot - 0.9 * deg, latWinBot, 0.2)
  // The window rows: steel posts with the glass between, two panes per segment.
  for (const [la, lb] of [[latWinBot, latRail - 0.6 * deg], [latRail + 0.6 * deg, latWinTop]]) {
    const NW = low ? NA : NA * 2
    for (let s = 0; s < NW; s++) {
      const o0 = (s / NW) * TAU, o1 = ((s + 1) / NW) * TAU, g = (o1 - o0) * 0.12
      const N = (lo: number): V3 => [Math.cos(lo), Math.sin(lo), 0]
      flat(steel, [sp(la, o0, R - 0.25), sp(la, o0 + g, R - 0.25), sp(lb, o0 + g, R - 0.25), sp(lb, o0, R - 0.25)], N(o0))
      flat(steel, [sp(la, o1 - g, R - 0.25), sp(la, o1, R - 0.25), sp(lb, o1, R - 0.25), sp(lb, o1 - g, R - 0.25)], N(o1))
      face(win, [sp(la, o0 + g, R - 0.4), sp(la, o1 - g, R - 0.4), sp(lb, o1 - g, R - 0.4), sp(lb, o0 + g, R - 0.4)], [N(o0 + g), N(o1 - g), N(o1 - g), N(o0 + g)])
      // The posts' sides, so the panes read as set in (detail only).
      if (!low) flat(steel, [sp(la, o0 + g, R - 0.4), sp(lb, o0 + g, R - 0.4), sp(lb, o0 + g, R - 0.25), sp(la, o0 + g, R - 0.25)], [-Math.sin(o0 + g), Math.cos(o0 + g), 0])
    }
  }
  // Collars where the sphere meets the shaft below and the Turmkorb above.
  const zBot = ZC + R * Math.sin(latBot), zTop = ZC + R * Math.sin(latTop)
  lathe([[shaftR(198), 196.5], [5.9, 196.5], [5.9, zBot + 0.4], [0, zBot + 0.4]], (b) => (b === 2 ? null : white), K, 20)

  // ── The Turmkorb: a dark drum in a frame of floor rings and posts, under the plate ──
  const TK0 = zTop - 0.3, TK1 = 247.6
  lathe([[7.6, TK0], [7.6, TK0 + 1.4], [6.4, TK0 + 1.4]], () => white, K, 20)
  lathe([[6.4, TK0 + 1.4], [6.4, TK1]], () => dark, K, 20)
  const rings = low ? [TK0 + 5.5, TK0 + 9.8, TK0 + 14.1] : [TK0 + 4.7, TK0 + 8.0, TK0 + 11.3, TK0 + 14.6, TK0 + 17.9]
  for (const z of rings) lathe(low ? [[7.4, z - 0.35], [7.4, z + 0.35], [6.4, z + 0.35]] : [[6.4, z - 0.35], [7.4, z - 0.35], [7.4, z + 0.35], [6.4, z + 0.35]], (b) => (b === (low ? 0 : 1) ? white : steel), K, 10)
  const NP = low ? 12 : 16
  for (let i = 0; i < NP; i++) {
    const a = ((i + 0.5) / NP) * TAU, d: V3 = [Math.cos(a), Math.sin(a), 0], e: V3 = [-Math.sin(a), Math.cos(a), 0]
    const P = (u: number, v: number, z: number): V3 => [d[0] * u + e[0] * v, d[1] * u + e[1] * v, z]
    // In the low model the rings' facets come within 1 cm of 7.3 m, so the posts sit just inside them.
    const z0 = TK0 + 1.4, z1 = TK1, w = 0.22, PO = low ? 7.15 : 7.3
    flat(steel, [P(PO, -w, z0), P(PO, w, z0), P(PO, w, z1), P(PO, -w, z1)], d)
    flat(steel, [P(6.4, w, z0), P(6.4, w, z1), P(PO, w, z1), P(PO, w, z0)], e)
    flat(steel, [P(6.4, -w, z0), P(PO, -w, z0), P(PO, -w, z1), P(6.4, -w, z1)], mul(e, -1))
  }
  // The 16 m plate, with a bevelled rim.
  lathe([[6.4, TK1], [7.7, TK1], [8.0, TK1 + 0.4], [8.0, 249.4], [7.7, 250], [2.9, 250]], (b) => (b === 0 ? steel : concrete), K, 30)

  // ── The antenna carrier: 250 → 368 m, red and white ──
  // Band edges read down the antenna's axis in "Fernsehturm (Berlin).jpg":
  // [photo row, colour below it]; h = 250 + (1190 - row) * 118 / 1120.
  const BANDS: [number, 'R' | 'W'][] = [[70, 'R'], [126, 'W'], [176, 'R'], [224, 'W'], [273, 'R'], [320, 'W'], [370, 'R'], [418, 'W'], [477, 'R'], [537, 'W'], [593, 'R'], [652, 'W'], [709, 'R'], [756, 'W'], [812, 'R'], [867, 'W'], [930, 'R'], [984, 'W'], [1034, 'R'], [1105, 'W'], [1163, 'R'], [1190, 'R']]
  const hOf = (row: number) => 250 + ((1190 - row) * 118) / 1120
  // Radius: the base drum 2.7 m, the carrier 2.0 → 1.6 m to the 1997 top at
  // 327 m, which is 1.0 → 0.8 m.
  const antR = (z: number) => (z < 256.8 ? 2.7 - (z - 250) * 0.06 : z < 326.6 ? 2.0 - ((z - 256.8) * 0.4) / 69.8 : 1.0 - ((z - 326.6) * 0.2) / 41.4)
  const AK = low ? 8 : 20
  for (let i = BANDS.length - 1; i > 0; i--) {
    const z0 = hOf(BANDS[i][0]), z1 = hOf(BANDS[i - 1][0]), col = BANDS[i - 1][1]
    const zs = [z0, ...[256.8, 326.6].filter((z) => z > z0 && z < z1), z1]
    const prof: [number, number][] = []
    for (const z of zs) {
      if (z === 256.8 || z === 326.6) prof.push([antR(z - 0.01), z], [antR(z + 0.01), z])
      else prof.push([antR(z), z])
    }
    lathe(prof, () => (col === 'R' ? red : white), AK, 30)
  }
  lathe([[antR(368), 368], [0, 368]], () => red, AK)
  // Galleries: rings of grating round the carrier.
  for (const [z, r] of [[256.8, 3.6], [266.9, 3.0], [302.0, 2.7], [326.6, 2.3]] as [number, number][]) {
    lathe([[antR(z), z - 0.3], [r, z - 0.3], [r, z + 0.5], [antR(z), z + 0.5]], (b) => (b === 0 ? steel : white), AK, 10)
  }

  // ── The pavilion ("Umbauung"), from OSM about the anchor, on ground G ──
  // Each wing: a recessed, glazed ground floor behind the line of the roof
  // (white columns on that line in the detail model), a white slab band at
  // the first floor (the terrace parapet with its red dots, here plain), the
  // upper glazing set back under the roof, and a straight white fascia with
  // the grey folded roof dipping behind it ("Berlin fernsehturm pavillon.jpg";
  // the 2013 view from the Park Inn shows the folded roofs grey and the fans
  // white).
  const G = 2.5
  type Wing = { ring: XY[]; h: number; dir?: XY; facade?: boolean }
  const axis = (a: XY, b: XY): XY => {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1])
    return [(b[0] - a[0]) / l, (b[1] - a[1]) / l]
  }
  const wings: Wing[] = [
    // West wing (way/217537047's west arm), folds across its length.
    { ring: [[-66.0, -16.3], [-70.6, 15.9], [-73.2, 35.0], [-60.2, 45.2], [-44.3, 39.0], [-42.8, 22.9], [-41.8, 15.3], [-43.0, -23.4], [-44.8, -24.8]], h: 8, dir: axis([-66.0, -16.3], [-73.2, 35.0]), facade: true },
    // South wing (its south arm).
    { ring: [[-32.4, -57.5], [-35.1, -37.0], [-33.0, -35.4], [-27.4, -30.9], [3.9, -43.7], [7.7, -45.2], [10.4, -46.3], [27.5, -53.1], [29.6, -68.9], [14.8, -80.8], [6.6, -77.3], [-1.6, -73.8], [-2.3, -69.4], [-14.1, -64.8]], h: 8, dir: axis([-32.4, -57.5], [27.5, -53.1]), facade: true },
    // The block between them (way/231808734), the glazed south-west entrance hall, flat.
    { ring: [[3.9, -43.7], [-27.4, -30.9], [-33.0, -35.4], [-41.8, -32.3], [-43.0, -23.4], [-41.8, 15.3], [-35.3, 12.3], [-29.1, 9.3], [-25.3, -19.5], [2.2, -30.1], [3.1, -36.4]], h: 8 },
    // North-east wing: the 10 m hall (way/217537046) and its two 8 m arms.
    { ring: [[18.4, 44.1], [21.2, 27.6], [22.1, 21.9], [22.5, 18.7], [25.9, 17.3], [31.8, 14.7], [47.1, 7.7], [43.7, 30.9], [43.9, 34.0], [40.8, 34.7]], h: 10, dir: axis([18.4, 44.1], [40.8, 34.7]), facade: true },
    { ring: [[-1.2, 38.3], [13.4, 49.7], [21.5, 46.4], [37.5, 38.7], [40.8, 34.7], [27.5, 24.6], [21.2, 27.6], [4.6, 35.4]], h: 8, dir: axis([-1.2, 38.3], [37.5, 38.7]), facade: true },
    { ring: [[30.5, 20.8], [31.8, 14.7], [35.9, -4.9], [37.0, -10.3], [51.7, 0.9], [50.1, 10.0], [47.0, 27.7], [43.7, 30.9]], h: 8, dir: axis([37.0, -10.3], [47.0, 27.7]), facade: true },
    // Walkways round the court (way/217537050, way/217537051), flat.
    { ring: [[35.9, -4.9], [37.0, -10.3], [3.1, -36.4], [2.2, -30.1]], h: 6 },
    { ring: [[-35.3, 12.3], [-1.2, 38.3], [4.6, 35.4], [-7.2, 26.2], [-29.1, 9.3]], h: 6 },
  ].map((w) => ({ ...w, ring: ccw(w.ring as XY[]) }))
  // The glass bridge from the north-east hall to the tower's foot, 7-10 m (way/217537052).
  const bridge = ccw([[8.8, 12.2], [5.4, 9.0], [9.0, 5.6], [13.0, 7.8], [25.9, 17.3], [22.5, 18.7], [22.1, 21.9], [14.1, 15.8]])
  const insideRing = (q: XY, ring: XY[]) => {
    let c = false
    for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
      const [xi, yi] = ring[i], [xj, yj] = ring[j]
      if ((yi > q[1]) !== (yj > q[1]) && q[0] < ((xj - xi) * (q[1] - yi)) / (yj - yi) + xi) c = !c
    }
    return c
  }
  /** The ring moved inward by d (mitred corners). */
  const insetRing = (ring: XY[], d: number): XY[] =>
    ring.map((p, i) => {
      const a = ring[(i - 1 + ring.length) % ring.length], b = ring[(i + 1) % ring.length]
      const n1 = axis(a, p), n2 = axis(p, b)
      // Inward normals of a counter-clockwise ring: the left-hand side.
      const l1: XY = [-n1[1], n1[0]], l2: XY = [-n2[1], n2[0]]
      const k = d / (1 + l1[0] * l2[0] + l1[1] * l2[1])
      return [p[0] + (l1[0] + l2[0]) * k, p[1] + (l1[1] + l2[1]) * k]
    })
  /** Keep the part of a polygon where f >= 0 (Sutherland-Hodgman). */
  function clip(poly: XY[], f: (p: XY) => number): XY[] {
    const out: XY[] = []
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length], fa = f(a), fb = f(b)
      if (fa >= 0) out.push(a)
      if ((fa >= 0) !== (fb >= 0)) {
        const t = fa / (fa - fb)
        out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t])
      }
    }
    return out
  }
  const V = (p: XY, z: number): V3 => [p[0], p[1], z]
  /** A vertical quad from p to q between heights z0 and z1, facing n. */
  const wall = (part: Part, p: XY, q: XY, z0: number, z1: number, n: XY) => flat(part, [V(p, z0), V(q, z0), V(q, z1), V(p, z1)], [n[0], n[1], 0])
  const pitch = low ? 6 : 4.5, depth = 1.2
  const courtCorners: XY[] = [[-44.8, -24.8], [-43.0, -23.4], [-66.0, -16.3], [-35.1, -37.0], [-33.0, -35.4], [-32.4, -57.5]]
  const court = (p: XY) => courtCorners.some((q) => Math.hypot(q[0] - p[0], q[1] - p[1]) < 0.05)
  const Z1 = G + 3.4, Z2 = G + 4.6 // the first-floor slab band
  for (const w of wings) {
    const { ring, dir } = w, zTop = G + w.h, zf = zTop - 1.5
    const sOf = (p: XY) => (dir ? p[0] * dir[0] + p[1] * dir[1] : 0)
    const zOf = (p: XY) => {
      if (!dir) return zTop
      const t = sOf(p) / pitch, f = t - Math.floor(t)
      // Ridges at the eave's height, valleys below it, behind the fascia.
      return zTop - depth * Math.abs(2 * f - 1)
    }
    const cuts = (s0: number, s1: number) => {
      if (!dir) return []
      const out: number[] = [], st = pitch / 2
      for (let k = Math.ceil(Math.min(s0, s1) / st); k * st < Math.max(s0, s1); k++) out.push(k * st)
      return out
    }
    const inA = insetRing(ring, 1.8), inB = insetRing(ring, 1.1)
    for (let i = 0; i < ring.length; i++) {
      const j = (i + 1) % ring.length, a = ring[i], b = ring[j]
      const t = axis(a, b), n: XY = [t[1], -t[0]] // outward
      const probe: XY = [(a[0] + b[0]) / 2 + n[0] * 0.6, (a[1] + b[1]) / 2 + n[1] * 0.6]
      const next = wings.find((o) => o !== w && insideRing(probe, o.ring))
      const zLow = next ? G + next.h : insideRing(probe, bridge) ? G + 10 : -1
      // The fascia: a straight white band to the eave, as the street photos
      // show it; the folds dip behind it (and a plain inner face, so the
      // roof's valleys do not look through it from above).
      const P = (u: number): XY => [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]
      const fz = zLow >= 0 ? Math.max(zf, zLow) : zf
      if (zTop > fz + 0.01) {
        wall(white, a, b, fz, zTop, n)
        if (dir) wall(white, b, a, Math.max(fz, zTop - depth - 0.05), zTop, [-n[0], -n[1]])
      }
      if (zLow >= 0) {
        // Against another wing: close the recesses behind the shared wall.
        if (w.facade) {
          wall(win, inA[i], inA[j], 0, Z2, n)
          wall(win, inB[i], inB[j], Z1, zf, n)
        }
        continue
      }
      // The south-west entrance court between the two falling fans rises in
      // steps to a terrace at about the first floor (Mapterhorn reads it 3 to
      // 5 m over the plaza; "Fernsehturm-Berlin-2015.jpg"), so the walls
      // facing it are plain glass down into it, with no slab band to bury.
      if (!w.facade || (court(a) && court(b))) {
        wall(win, a, b, 0, zf, n)
        continue
      }
      wall(win, inA[i], inA[j], 0, Z1, n)
      flat(white, [V(a, Z1), V(b, Z1), V(inA[j], Z1), V(inA[i], Z1)], [0, 0, -1])
      wall(white, a, b, Z1, Z2, n)
      flat(white, [V(a, Z2), V(b, Z2), V(inB[j], Z2), V(inB[i], Z2)], [0, 0, 1])
      wall(win, inB[i], inB[j], Z2, zf, n)
      flat(white, [V(a, zf), V(b, zf), V(inB[j], zf), V(inB[i], zf)], [0, 0, -1])
      if (!low) {
        // The terrace's railing on the slab band: a white rail on posts.
        {
          const L = Math.hypot(b[0] - a[0], b[1] - a[1]), RH = Z2 + 1.0
          const ri = (p: XY, k: number): XY => [p[0] - n[0] * k, p[1] - n[1] * k]
          flat(white, [V(ri(a, 0.05), RH), V(ri(b, 0.05), RH), V(ri(b, 0.05), RH - 0.12), V(ri(a, 0.05), RH - 0.12)], [n[0], n[1], 0])
          flat(white, [V(ri(a, 0.05), RH), V(ri(a, 0.17), RH), V(ri(b, 0.17), RH), V(ri(b, 0.05), RH)], [0, 0, 1])
          const m = Math.max(1, Math.round(L / 3.5))
          for (let c = 1; c < m; c++) {
            const p = P(c / m), q0: XY = [p[0] - t[0] * 0.05, p[1] - t[1] * 0.05], q1: XY = [p[0] + t[0] * 0.05, p[1] + t[1] * 0.05]
            wall(white, ri(q0, 0.05), ri(q1, 0.05), Z2, RH - 0.12, n)
            wall(white, ri(q1, 0.05), ri(q1, 0.15), Z2, RH - 0.12, t)
            wall(white, ri(q0, 0.15), ri(q0, 0.05), Z2, RH - 0.12, [-t[0], -t[1]])
          }
        }
        // Columns on the roof line, about every 7 m, carrying the slab.
        const L = Math.hypot(b[0] - a[0], b[1] - a[1]), m = Math.max(1, Math.round(L / 7))
        for (let c = 0; c <= m; c++) {
          if ((c === 0 || c === m) && L < 4) continue
          const u = Math.min(Math.max(c / m, 0.35 / L), 1 - 0.35 / L), p = P(u), o = 0.32
          const q = (du: number, dn: number): XY => [p[0] + t[0] * du - n[0] * (0.35 + dn), p[1] + t[1] * du - n[1] * (0.35 + dn)]
          const box: XY[] = [q(-o, -o), q(o, -o), q(o, o), q(-o, o)]
          const nn: XY[] = [n, t, [-n[0], -n[1]], [-t[0], -t[1]]]
          for (let e = 0; e < 4; e++) wall(white, box[e], box[(e + 1) % 4], 0, Z1, nn[e])
        }
      }
    }
    // The roof, in strips between the folds so each strip is one plane.
    const ss = ring.map(sOf)
    const bounds = [-Infinity, ...cuts(Math.min(...ss), Math.max(...ss)), Infinity]
    for (let k = 0; k < bounds.length - 1; k++) {
      const poly = clip(clip(ring, (p) => sOf(p) - bounds[k]), (p) => bounds[k + 1] - sOf(p))
      if (poly.length < 3) continue
      const tmp = new Part()
      capPoly(tmp, poly, 0, true)
      for (let i = 0; i < tmp.pos.length; i += 9) {
        // Parts are stored in glTF order (x, z, -y); back to plan.
        const tri = [0, 3, 6].map((o) => [tmp.pos[i + o], -tmp.pos[i + o + 2]] as XY)
        flatTri(dir ? dark : white, V(tri[0], zOf(tri[0])), V(tri[1], zOf(tri[1])), V(tri[2], zOf(tri[2])), [0, 0, 1])
      }
    }
  }
  {
    const ring = bridge
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length], t = axis(a, b), n: XY = [t[1], -t[0]]
      wall(win, a, b, G + 7, G + 9.4, n)
      wall(white, a, b, G + 9.4, G + 10, n)
    }
    capPoly(white, ring, G + 10, true)
    capPoly(white, ring, G + 7, false)
  }

  /**
   * A folded concrete slab fanning from an apex to a base edge a-b: the base
   * cut into n (even) pieces, every other point lifted by `dep`, the slab
   * `thick` deep, with its edges closed, so it reads as a solid fan of folds
   * from the street and from above.
   */
  function foldSlab(apex: V3, a: V3, b: V3, n: number, dep: number, thick: number) {
    const pts: V3[] = []
    for (let i = 0; i <= n; i++) {
      const u = i / n
      const q: V3 = [a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u]
      pts.push(i % 2 ? add(q, [0, 0, dep]) : q)
    }
    const dn = (p: V3): V3 => [p[0], p[1], p[2] - thick]
    const mid = mul(add(a, b), 0.5)
    for (let i = 0; i < n; i++) {
      flatTri(white, apex, pts[i], pts[i + 1], [0, 0, 1])
      flatTri(white, dn(apex), dn(pts[i]), dn(pts[i + 1]), [0, 0, -1])
      // The base edge, facing away from the apex.
      const o = sub(mul(add(pts[i], pts[i + 1]), 0.5), apex)
      flat(white, [pts[i], pts[i + 1], dn(pts[i + 1]), dn(pts[i])], unit([o[0], o[1], 0]))
    }
    for (const p of [pts[0], pts[n]]) {
      const e = sub(p, apex), s = unit([e[1], -e[0], 0])
      const away = dot(s, sub(p, mid)) >= 0 ? s : mul(s, -1)
      flat(white, [apex, p, dn(p), dn(apex)], away)
    }
  }
  // The roof tips. Fans falling to the ground off the wings' ends (OSM
  // skillions from 0 or 2 m up to the eave; the two in the south-west meet
  // the plaza, which stands about 0.8 m higher there, on a low plinth), and
  // four rising sails (8 → 12 m; the view of the south sail in "Berlin
  // fernsehturm pavillon.jpg", matched by a render from the same spot, puts
  // its tip at 12 m too). Under each sail the stair (OSM, 0 → 4 m) is drawn
  // as a plain white flight from the plaza up to the terrace, open beneath,
  // as the photo shows it, not as a solid block.
  const T = (p: XY, z: number): V3 => [p[0], p[1], G + z]
  const F = low ? 6 : 6, D = 1.6, TH = 0.45
  foldSlab(T([66.9, 22.4], 2), T([43.7, 30.9], 10), T([47.1, 7.7], 10), F, D, TH)
  foldSlab(T([37.3, 58.2], 2), T([18.4, 44.1], 10), T([40.8, 34.7], 10), F, D, TH)
  for (const [apex, a, b] of [[[-64.4, -39.7], [-44.8, -24.8], [-67.7, -15.6]], [[-54.3, -52.0], [-35.1, -37.0], [-32.0, -60.6]]] as [XY, XY, XY][]) {
    foldSlab(T(apex, 1.2), T(a, 8), T(b, 8), F, D, TH)
    // The plinth the fan's point rests on.
    const e = axis(apex, [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]), s: XY = [e[1], -e[0]], r = 0.9
    // Kept inside the fan's OSM outline: it starts at the point and runs 1.8 m in.
    const c: XY = [apex[0] + e[0] * (r + 0.2), apex[1] + e[1] * (r + 0.2)]
    const box: XY[] = [[c[0] - e[0] * r - s[0] * 0.25, c[1] - e[1] * r - s[1] * 0.25], [c[0] + e[0] * r - s[0] * 0.8, c[1] + e[1] * r - s[1] * 0.8], [c[0] + e[0] * r + s[0] * 0.8, c[1] + e[1] * r + s[1] * 0.8], [c[0] - e[0] * r + s[0] * 0.25, c[1] - e[1] * r + s[1] * 0.25]]
    const ring = ccw(box)
    for (let i = 0; i < 4; i++) {
      const p = ring[i], q = ring[(i + 1) % 4], t = axis(p, q)
      wall(white, p, q, 0, G + 1.0, [t[1], -t[0]])
    }
    capPoly(white, ring, G + 1.0, true)
  }
  for (const [apex, a, b] of [[[-46.4, 56.3], [-60.2, 45.2], [-44.3, 39.0]], [[41.6, -58.8], [27.5, -53.1], [29.6, -68.9]], [[-88.6, 23.3], [-70.6, 15.9], [-73.2, 35.0]], [[0.7, -91.1], [14.8, -80.8], [-1.6, -73.8]]] as [XY, XY, XY][]) {
    foldSlab(T(apex, 12), T(a, 8), T(b, 8), F, 1.2, TH)
    foldSlab(T(apex, 0.15), T(a, 4.4), T(b, 4.4), 2, 0, 0.5)
  }

  // ── Output ──
  // Colours from the daylight photos, pulled to the palette's lightness:
  // the shaft's pale grey-sand concrete (warm in the west photo's evening
  // light, pale grey in the others), the sphere's bright stainless steel
  // (light silver, lower roughness so the facets glint), the antenna's
  // signal red-orange, and one mid grey for the Turmkorb's equipment drum
  // and the pavilion's folded roofs (grey roofing in the 2013 view from above).
  const shaftLit = (p: V3, n: V3) => (p[2] > 252 ? 0 : n[2] > 0.8 ? 0.3 : p[2] < 20 ? 0.6 : 0.9)
  const sphereLit = (p: V3, n: V3) => (p[2] > 229 ? 0 : p[2] < ZC - 7 ? 1 : n[2] > 0.6 ? 0.2 : 0.45)
  const parts = [
    { part: concrete, material: { ...finish('tv-concrete', 0xdbd6cb), floodlight: shaftLit } },
    { part: steel, material: { ...finish('tv-sphere-steel', 0xd3d7db, 0.3, 1), floodlight: sphereLit } },
    { part: win, material: PALETTE.window },
    { part: red, material: finish('tv-antenna-red', 0xd2603f) },
    { part: white, material: finish('tv-white', 0xf3f1ec) },
    { part: dark, material: finish('tv-roof', 0x939ba2) },
  ]
  const extras = { bearing: 0, elevation: 0, height: 368 }
  if (process.env.DEBUG) console.log(parts.map((p) => `${p.material.name}: ${p.part.triangles}`).join(', '))
  if (low) return save('berlin-fernsehturm', 'Berliner Fernsehturm', parts, extras, 6500)
  const tris = parts.reduce((n, p) => n + p.part.triangles, 0)
  const glb = writeGlb('Berliner Fernsehturm', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor', ...extras })
  if (tris > 40000 || glb.length > 1_500_000) throw new Error(`detail over budget: ${tris} triangles, ${glb.length} bytes`)
  const out = new URL('../models/berlin-fernsehturm.detail.glb', import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(parts.map((p) => `${p.material.name}: ${p.part.triangles}`).join(', '))
  console.log(`${out}: ${tris} triangles, ${glb.length} bytes`)
}
