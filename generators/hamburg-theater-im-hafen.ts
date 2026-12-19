/**
 * Stage Theater im Hafen Hamburg (the "Lion King" theatre), Norderelbstraße 6
 * / Rohrweg, Steinwerder, on the south bank of the Elbe opposite the
 * Landungsbrücken: the 1994 musical tent (built for "Buddy"), rebuilt 2001
 * by Klaus Latuske for "Der König der Löwen". Original procedural geometry,
 * CC0-1.0.
 *
 *   bun generators/hamburg-theater-im-hafen.ts
 *
 * Writes models/hamburg-theater-im-hafen.glb (Low) and
 * models/hamburg-theater-im-hafen.detail.glb (High).
 *
 * Model frame: x along the arch span (true bearing 117), y along the row of
 * bays (true bearing 27, toward the river), z up, metres; catalog bearing 27
 * (the OSM east and west walls run at 27.0-27.1 deg true). Origin = the area
 * centroid of the OSM outline way/23511386, 9.973280 E, 53.539931 N.
 * Only this building: the Stage Theater an der Elbe next door is its own
 * OSM building (way/23366656) and is not modelled.
 *
 * What makes it the Theater im Hafen, and how each is drawn
 * 1. The yellow membrane tent: four pillowed bays between five steel arches
 *    plus a sloping hood at each end, all one closed solid: the membrane is
 *    a smooth parametric surface (elliptic arch section, each bay bulging
 *    0.8 m up and out between its arches), its eave runs down a vertical
 *    base wall built from the same boundary samples, so nothing gaps.
 *    COLOUR: yellow, not white. Every daylight photo 2015-2026 shows a
 *    lemon-yellow membrane (samples #cebb50 overcast to #e4d879 sunlit) and
 *    OSM tags roof:colour=#FACC2E on the tent part; the 2024 DOP's cream is
 *    washed out. The assignment's "white/pale" did not match the photos.
 * 2. Five grey steel truss arches standing on the membrane's valleys and
 *    running down to the ground as legs at both sides; the two end arches
 *    lean outward (crown 2.8 m N / 5.7 m S of their feet). Low: closed box
 *    bands. Detail: three chords with a zigzag web and A-frame legs.
 *    COUNT: five arches, four full bays, two end hoods: counted in the
 *    rotated 2024 DOP (trusses and their shadows), in the 2010 aerial
 *    (Kraasch, four inner arches + end arches) and from the side in the
 *    p5/p8 photos (five humps incl. the north hood); L1 (night, look-only)
 *    shows the same. The arches stand above the valleys between the
 *    convex bays (p8, p5 crops).
 * 3. The 25 m fly tower (Bühnenturm), a pale box rising out of the two
 *    southern bays, with the round lion-head logo on its north face,
 *    standing 2.8 m above its roof (neon, lit at night).
 * 4. The "Skyline" restaurant/foyer block on the river side: a two-storey
 *    glass box (the published 7 x 50 m glass facade) with rounded ends,
 *    on a row of round (slanted, detail) pilotis, with the recessed glazed
 *    entrance under it, and the "DER KÖNIG DER LÖWEN" letters on its roof.
 * 5. Plant boxes on the crowns of the 2nd and 3rd arches (p5, p8, DOP
 *    shadows); the flat-roofed back-of-house block to the south, which OSM
 *    includes in the same outline.
 * The sign: the letters are drawn as one plain box per word (STYLE.md:
 * signs that are not the landmark are plain boxes), in `window` so they
 * read dark by day, as the black letters do, and glow at night, as they do
 * (lit gold, L1). The lion head is not lettering and is drawn as its oval
 * disc in `neon-lion`.
 *
 * Evidence
 * - OSM way/23511386 (building=commercial, amenity=theatre, name "Stage
 *   Theater im Hafen Hamburg", wikidata Q835524), the whole outline:
 *   Skyline block + tent + back block; way/225251838 (building:part, the
 *   tent: levels 3, roof:shape round, roof:height 12, roof:colour #FACC2E).
 * - DOP: LGV Hamburg "DOP Zeitreihe belaubt" 2024, 20 cm true orthophoto,
 *   https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt, Freie und
 *   Hansestadt Hamburg, LGV, Datenlizenz Deutschland Namensnennung 2.0
 *   (dl-de/by-2-0). Rotated to bearing 27 it fits the OSM outline exactly;
 *   it gives the arch positions, the end-arch lean, the eave scallops, the
 *   fly tower plan, the sign position and the Skyline roof.
 * - LoD2-DE Hamburg (LGV, dl-de/by-2-0): the API timed out on five tries
 *   during this build (also for other builders); no LoD2 number was used.
 * - Published (de.wikipedia "Theater im Hafen Hamburg"): Bühnenturm 25 m;
 *   Skyline glass facade 7 x 50 m; opened 1994, rebuilt 2001.
 * - Photos (EVIDENCE), camera side in brackets:
 *   "Theater im Hafen" (Flickr 10213088015), room4graphics, CC BY 2.0 (N,
 *     river level; the main scale photo: foyer, arch, lion, sign);
 *   "Hamburg - Theater im Hafen Hamburg - 2016", Avda, CC BY-SA 3.0 (N,
 *     elevated; pilotis positions, sign span);
 *   "Hamburg 20260815 Elbphilharmonie Ausblick 04" and "...07",
 *     NutzerAusBerlin, CC0 (ENE, elevated; bays, trusses, east end);
 *   "Hamburg 20260815 Stage Theater im Hafen Hamburg", NutzerAusBerlin, CC0
 *     (NE; membrane colour, plant boxes);
 *   "Theater im Hafen Hamburg", Steven Lek, CC BY-SA 4.0 (NE; the five
 *     humps, the fly tower and lion);
 *   "König der Löwen, Theater im Hafen (Hamburg)", Olga Ernst, CC BY-SA 4.0
 *     (NE); "Theater am Hafen, WPAhoi, Hamburg (P1080252)", Matti Blume,
 *     CC BY-SA 4.0 (NNE, river level; heights);
 *   "Theater an der Elbe und Theater im Hafen Hamburg 2023-06-23", Strubbl,
 *     CC BY-SA 4.0 (N); "Blick auf die Theater", Klaus Bärwinkel, CC BY 3.0
 *     (NNW); "Hamburg, Hafen -- 2023 -- 6626-9", Dietmar Rabich,
 *     CC BY-SA 4.0 (NE, far);
 *   "RK 1009 9900 Theater im Hafen Steinwerder", Reinhard Kraasch,
 *     CC BY-SA 4.0 (2010 aerial; arch count, back block with windows);
 *   "Theater im Hafen 2 055", GeorgHH, public domain (2007, the rounded
 *     end of the Skyline block on slanted pilotis);
 *   "Eingang zum Theater - panoramio", hh oldman, CC BY 3.0 (the entrance
 *     under the Skyline block, slanted round columns).
 * - Look-only: "Stage Theater im Hafen Hamburg" (Flickr 6772910404), Stefan
 *   Jürgensen, CC BY-NC-ND 2.0 (night: membrane uplit hump by hump, lion
 *   and letters lit, Skyline glazing lit); "Hambourg - 21-12-2010 (42)"
 *   (Flickr 5308075864), louisvolant, CC BY-NC-SA 2.0 (N, winter). The
 *   night look rests on the look-only night photo.
 *
 * Numbers (h above y = 0, the lowest map ground under the footprint; the
 * real site is a level promenade)
 * - Plan: measured from OSM and the rotated DOP. Tent eave x = +-30.2 at
 *   the arch feet, +-31.0 mid-bay; arch feet y = 33.0, 18.4, 2.1, -13.6,
 *   -26.8; end-arch crowns at y = 35.8 and -32.5; north eave y = 45.3, south
 *   eave y = -41.9, corners chamfered as OSM. Skyline block x -24.2..23.7,
 *   y 45.7..58.2. Fly tower x -10.8..11.4, y -29.5..-15.8. Back block as
 *   the OSM outline south of y = -40.5.
 * - Membrane eave 4.5 m, arch valley at the crown 18.2 m, bay crest 19.0 m,
 *   truss top 19.8 m: estimated, scaled from the room4graphics and Blume
 *   river-level photos with the 47.9 m Skyline block as the scale bar
 *   (18.6-19.2 m and 18.3-20 m for the truss top), cross-checked against
 *   the elevated Avda photo (20-22 m) and OSM (3 levels + 12 m roof).
 * - Fly tower roof 25.0 m: published. It also scales to 24-26 m from the
 *   photos. Lion disc 7.0 x 6.8 m, centre 24.4 m: scaled from the same.
 * - Skyline block underside 4.8 m, roof 12.4 m: scaled (12.5 / 4.9 m) and
 *   matching the published 7 m glass facade; letters 2.4 m (scaled).
 * - Pilotis x positions: scaled from the Avda and room4graphics photos.
 * - Back block 8.5 m: estimated (two to three storeys in the 2010 aerial).
 * - Plant boxes 6 x 2.2 x 2 m: estimated from p5/p8.
 * Doubts
 * - No LoD2: every height is photo-scaled (+-1.5 m).
 * - The south and west sides have no usable photo (c10 is through trees);
 *   the back block's facades and the west base wall are kept plain.
 * - The base wall under the eave is drawn as glazing with cladding piers
 *   all round; photos show glazing on the north, east and west foyers,
 *   service fronts unknown on the south.
 * - Theater an der Elbe's "Musical Boulevard Hamburg" sign stands in front
 *   of the tent's west half but outside this outline: left out.
 */
import { Part, writeGlb, cross, sub, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const ID = 'hamburg-theater-im-hafen'

// ---- tent geometry ---------------------------------------------------------
const E = 4.5 // eave
const HV = 18.2 // membrane valley at the arch crown
const BULGE = 1.3 // bay crest above the valley line
const AXA = 30.2 // half span at the inner arch feet
const AXM = 31.0 // half span mid-bay (eave scallop)
/** Half span per arch: the end arches stand inside the chamfered corners. */
const AXS = [28.8, AXA, AXA, AXA, 29.2]
const YF = [33.0, 18.4, 2.1, -13.6, -26.8] // arch feet, north to south
const YC = [35.8, 18.4, 2.1, -13.6, -32.5] // arch crowns (end arches lean out)
const TRUSS = 1.6 // truss depth above the valley
const TW = 0.7 // truss half width

/** Piecewise-linear eave line of the end hoods from OSM, by |x|. */
function pw(pts: [number, number][], x: number) {
  x = Math.abs(x)
  for (let i = 0; i < pts.length - 1; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[i + 1]
    if (x <= x1) return y0 + ((y1 - y0) * (x - x0)) / (x1 - x0)
  }
  return pts[pts.length - 1][1]
}
const eaveN = (x: number) => pw([[0, 45.3], [17.6, 45.3], [29.0, 39.6], [30.9, 30.5], [40, 30.5]], x)
const eaveS = (x: number) => pw([[0, -41.9], [16.5, -41.9], [25.5, -38.8], [28.9, -36.2], [31.1, -27.6], [40, -27.6]], x)

const archY = (i: number, s: number) => YF[i] + (YC[i] - YF[i]) * s

/** A point on the membrane of bay k (between arch k and k+1). */
function bay(k: number, phi: number, t: number): V3 {
  const c = Math.cos(phi), s = Math.sin(phi), b = Math.sin(Math.PI * t)
  return [(AXS[k] + (AXS[k + 1] - AXS[k]) * t + (AXM - AXA) * b) * c, archY(k, s) + (archY(k + 1, s) - archY(k, s)) * t, E + (HV - E + BULGE * b) * s]
}
/** A point on an end hood: from arch 0 (north) or 4 (south) down to the eave. */
function hood(north: boolean, phi: number, u: number): V3 {
  const c = Math.cos(phi), s = Math.sin(phi)
  const x = AXS[north ? 0 : 4] * c, z0 = E + (HV - E) * s, y0 = archY(north ? 0 : 4, s)
  const D = north ? Math.max(0, eaveN(x) - y0) : Math.max(0, y0 - eaveS(x))
  const a = (u * Math.PI) / 2
  return [x, y0 + (north ? 1 : -1) * D * Math.sin(a), E + (z0 - E) * Math.cos(a)]
}

// ---- helpers --------------------------------------------------------------
const norm = (v: V3): V3 => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1
  return [v[0] / l, v[1] / l, v[2] / l]
}
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const area = (a: V3, b: V3, c: V3) => Math.hypot(...cross(sub(b, a), sub(c, a))) / 2

/** A triangle with a flat normal pointing along `out` (fixes the winding). */
function triOut(p: Part, a: V3, b: V3, c: V3, out: V3) {
  if (area(a, b, c) < 1e-5) return
  const n = norm(cross(sub(b, a), sub(c, a)))
  if (dot(n, out) < 0) p.tri(a, c, b)
  else p.tri(a, b, c)
}
function quadOut(p: Part, a: V3, b: V3, c: V3, d: V3, out: V3) {
  triOut(p, a, b, c, out)
  triOut(p, a, c, d, out)
}

/**
 * A smooth parametric sheet f(i, j) on a grid, normals by finite
 * differences, wound to face away from `inside(point)`.
 */
function sheet(p: Part, f: (u: number, v: number) => V3, us: number[], vs: number[], inside: (q: V3) => V3) {
  const P = us.map((u) => vs.map((v) => f(u, v)))
  const N = us.map((u, i) =>
    vs.map((v, j) => {
      const du = 1e-3, dv = 1e-3
      const a = sub(f(u + du, v), f(u - du, v)), b = sub(f(u, v + dv), f(u, v - dv))
      let n = norm(cross(a, b))
      if (!isFinite(n[0]) || Math.hypot(...n) < 0.5) n = norm(sub(P[i][j], inside(P[i][j])))
      if (dot(n, sub(P[i][j], inside(P[i][j]))) < 0) n = [-n[0], -n[1], -n[2]]
      return n
    }),
  )
  for (let i = 0; i < us.length - 1; i++)
    for (let j = 0; j < vs.length - 1; j++) {
      const q: [number, number][] = [[i, j], [i + 1, j], [i + 1, j + 1], [i, j + 1]]
      for (const [a, b, c] of [[0, 1, 2], [0, 2, 3]]) {
        const A = q[a], B = q[b], C = q[c]
        const pa = P[A[0]][A[1]], pb = P[B[0]][B[1]], pc = P[C[0]][C[1]]
        if (area(pa, pb, pc) < 1e-5) continue
        p.tri(pa, pb, pc, [0, 0], [0, 0], [0, 0], [N[A[0]][A[1]], N[B[0]][B[1]], N[C[0]][C[1]]])
      }
    }
}
const range = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)

/** Axis-aligned closed box (bottom optional). */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = false, top?: Part) {
  const c: V3 = [(x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2]
  const v = (x: number, y: number, z: number): V3 => [x, y, z]
  quadOut(p, v(x0, y0, z0), v(x1, y0, z0), v(x1, y0, z1), v(x0, y0, z1), [0, -1, 0])
  quadOut(p, v(x1, y1, z0), v(x0, y1, z0), v(x0, y1, z1), v(x1, y1, z1), [0, 1, 0])
  quadOut(p, v(x0, y1, z0), v(x0, y0, z0), v(x0, y0, z1), v(x0, y1, z1), [-1, 0, 0])
  quadOut(p, v(x1, y0, z0), v(x1, y1, z0), v(x1, y1, z1), v(x1, y0, z1), [1, 0, 0])
  quadOut(top ?? p, v(x0, y0, z1), v(x1, y0, z1), v(x1, y1, z1), v(x0, y1, z1), [0, 0, 1])
  if (bottom) quadOut(p, v(x0, y0, z0), v(x0, y1, z0), v(x1, y1, z0), v(x1, y0, z0), [0, 0, -1])
  void c
}

/** A closed tube along a path: sections are rings of 4 points, outward normals given per side. */
function tube(p: Part, secs: V3[][], caps = true) {
  for (let k = 0; k < secs.length - 1; k++) {
    const a = secs[k], b = secs[k + 1]
    const ca = a.reduce((s, q) => add(s, q, 0.25), [0, 0, 0] as V3)
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      const m: V3 = [(a[i][0] + a[j][0]) / 2, (a[i][1] + a[j][1]) / 2, (a[i][2] + a[j][2]) / 2]
      quadOut(p, a[i], a[j], b[j], b[i], sub(m, ca))
    }
  }
  if (caps) {
    for (const [s, nb] of [[secs[0], secs[1]], [secs[secs.length - 1], secs[secs.length - 2]]] as [V3[], V3[]][]) {
      const cs = s.reduce((q, r) => add(q, r, 0.25), [0, 0, 0] as V3), cn = nb.reduce((q, r) => add(q, r, 0.25), [0, 0, 0] as V3)
      quadOut(p, s[0], s[1], s[2], s[3], sub(cs, cn))
    }
  }
}

/** A straight closed square strut between two points. */
function strut(p: Part, a: V3, b: V3, w: number, up: V3 = [0, 0, 1]) {
  const t = norm(sub(b, a))
  let r = cross(t, up)
  if (Math.hypot(...r) < 1e-3) r = cross(t, [1, 0, 0])
  r = norm(r)
  const s = norm(cross(r, t))
  const ring = (c: V3): V3[] => [add(add(c, r, w / 2), s, w / 2), add(add(c, r, -w / 2), s, w / 2), add(add(c, r, -w / 2), s, -w / 2), add(add(c, r, w / 2), s, -w / 2)]
  tube(p, [ring(a), ring(b)])
}

/** A closed prism over a convex ring (CCW from the outward cap side `axis`). */
function prism(p: Part, ring: V3[], off: V3, sides?: Part, capBack = true) {
  const c = ring.reduce((s, q) => add(s, q, 1 / ring.length), [0, 0, 0] as V3)
  const front = ring.map((q) => add(q, off))
  const cf = add(c, off)
  for (let i = 0; i < ring.length; i++) {
    const j = (i + 1) % ring.length
    triOut(p, cf, front[i], front[j], off)
    if (capBack) triOut(p, c, ring[i], ring[j], [-off[0], -off[1], -off[2]])
    const m = add(add(ring[i], ring[j], 1), [0, 0, 0], 1).map((v) => v / 2) as V3
    quadOut(sides ?? p, ring[i], ring[j], front[j], front[i], sub(m, c))
  }
}

/** A vertical cylinder (closed top). */
function column(p: Part, x: number, y: number, r: number, z0: number, z1: number, n: number, lean: V3 = [0, 0, 0]) {
  const a: V3 = [x, y, z0], b: V3 = add([x, y, z1], lean)
  const t = norm(sub(b, a))
  // horizontal rings, so a leaning column still stands flat on y = 0
  const r1: V3 = [1, 0, 0], r2: V3 = [0, 1, 0]
  const ring = (c: V3) => range(0, 2 * Math.PI, n).slice(0, n).map((q) => add(add(c, r1, r * Math.cos(q)), r2, r * Math.sin(q)))
  const A = ring(a), B = ring(b)
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const out = sub(add(A[i], A[j]).map((v) => v / 2) as V3, a)
    quadOut(p, A[i], A[j], B[j], B[i], out)
    triOut(p, b, B[i], B[j], t)
  }
}

// ---- model ------------------------------------------------------------------
function build(detail: boolean) {
  const M = {
    membrane: new Part(),
    steel: new Part(),
    clad: new Part(),
    window: new Part(),
    roof: new Part(),
    lion: new Part(),
  }

  // -- membrane: four bays + two hoods ----------------------------------------
  const NPHI = detail ? 40 : 22
  const NT = detail ? 10 : 6
  const NU = detail ? 9 : 5
  const phis = range(0, Math.PI, NPHI)
  const ts = range(0, 1, NT)
  const us = range(0, 1, NU)
  for (let k = 0; k < 4; k++)
    sheet(M.membrane, (phi, t) => bay(k, phi, t), phis, ts, (q) => [0, q[1], E - 6])
  for (const north of [true, false]) {
    const y0 = archY(north ? 0 : 4, 1)
    sheet(M.membrane, (phi, u) => hood(north, phi, u), phis, us, (q) => [0, north ? y0 - 6 : y0 + 6, E - 6])
  }

  // -- eave loop (CCW from above), from the same samples ----------------------
  const loop: V3[] = []
  const push = (q: V3) => {
    const l = loop[loop.length - 1]
    if (!l || Math.hypot(l[0] - q[0], l[1] - q[1]) > 0.05) loop.push([q[0], q[1], E])
  }
  // east side, south hood edge then bays going north
  for (const u of [...us].reverse()) push(hood(false, 0, u))
  for (let k = 3; k >= 0; k--) for (const t of [...ts].reverse()) push(bay(k, 0, t))
  for (const u of us) push(hood(true, 0, u))
  for (const phi of phis) push(hood(true, phi, 1))
  for (const u of [...us].reverse()) push(hood(true, Math.PI, u))
  for (let k = 0; k < 4; k++) for (const t of ts) push(bay(k, Math.PI, t))
  for (const u of us) push(hood(false, Math.PI, u))
  for (const phi of [...phis].reverse()) push(hood(false, phi, 1))
  if (Math.hypot(loop[0][0] - loop[loop.length - 1][0], loop[0][1] - loop[loop.length - 1][1]) < 0.05) loop.pop()

  // base wall under the eave: cladding with a glazed band, 6 cm proud
  for (let i = 0; i < loop.length; i++) {
    const a = loop[i], b = loop[(i + 1) % loop.length]
    const d = sub(b, a), L = Math.hypot(d[0], d[1])
    const out: V3 = [d[1] / L, -d[0] / L, 0]
    quadOut(M.clad, [a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], E], [a[0], a[1], E], out)
    // glazing: skip behind the Skyline block's entrance box and where the back block stands
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2
    if (my > 44 && Math.abs(mx) < 22) continue
    if (my < -38 && Math.abs(mx) < 34) continue
    if (L < 0.8) continue
    const inset = Math.min(0.25, L * 0.1)
    const ta = add(a, d, inset / L), tb = add(b, d, -inset / L)
    const o = 0.06
    quadOut(M.window, [ta[0] + out[0] * o, ta[1] + out[1] * o, 0.5], [tb[0] + out[0] * o, tb[1] + out[1] * o, 0.5],
      [tb[0] + out[0] * o, tb[1] + out[1] * o, E - 0.7], [ta[0] + out[0] * o, ta[1] + out[1] * o, E - 0.7], out)
  }

  // -- truss arches ---------------------------------------------------------------
  /** Arch valley curve with its in-plane outward direction, ground to ground. */
  function archPath(i: number, n: number) {
    const pts: { p: V3; r: V3 }[] = []
    const AX = AXS[i]
    pts.push({ p: [AX, YF[i], 0], r: [1, 0, 0] })
    for (const phi of range(0, Math.PI, n)) {
      const c = Math.cos(phi), s = Math.sin(phi)
      const p: V3 = [AX * c, archY(i, s), E + (HV - E) * s]
      // implicit-ellipse gradient in x-z, tipped with the lean
      const g = norm([c / AX, 0, s / (HV - E)])
      pts.push({ p, r: g })
    }
    pts.push({ p: [-AX, YF[i], 0], r: [-1, 0, 0] })
    return pts
  }
  function section(p: V3, r: V3, prev: V3, next: V3, r0: number, r1: number, w: number): V3[] {
    const t = norm(sub(next, prev))
    let rr = sub(r, add([0, 0, 0], t, dot(r, t)))
    rr = norm(rr)
    const b = norm(cross(t, rr))
    return [add(add(p, rr, r0), b, -w), add(add(p, rr, r1), b, -w), add(add(p, rr, r1), b, w), add(add(p, rr, r0), b, w)]
  }
  const NA = detail ? 36 : 20
  for (let i = 0; i < 5; i++) {
    const path = archPath(i, NA)
    const at = (k: number) => path[Math.max(0, Math.min(path.length - 1, k))].p
    if (!detail) {
      const secs = path.map((q, k) => section(q.p, q.r, at(k - 1), at(k + 1), -0.3, TRUSS, TW))
      tube(M.steel, secs)
    } else {
      // three chords: bottom chord on the valley, two top chords; zigzag web
      const chord = (r0: number, r1: number, w0: number, w1: number, from = 1, to = path.length - 2) => {
        const secs: V3[][] = []
        for (let k = from; k <= to; k++) {
          const q = path[k]
          const t = norm(sub(at(k + 1), at(k - 1)))
          let rr = norm(sub(q.r, add([0, 0, 0], t, dot(q.r, t))))
          const b = norm(cross(t, rr))
          secs.push([add(add(q.p, rr, r0), b, w0), add(add(q.p, rr, r1), b, w0), add(add(q.p, rr, r1), b, w1), add(add(q.p, rr, r0), b, w1)])
        }
        tube(M.steel, secs)
      }
      const cw = 0.11
      chord(0.0, 0.3, -cw * 1.3, cw * 1.3)
      chord(TRUSS - 0.24, TRUSS, -TW, -TW + 0.24)
      chord(TRUSS - 0.24, TRUSS, TW - 0.24, TW)
      // web: every other sample, bottom chord to both top chords, plus top ties
      const pt = (k: number, r: number, w: number) => {
        const q = path[k]
        const t = norm(sub(at(k + 1), at(k - 1)))
        const rr = norm(sub(q.r, add([0, 0, 0], t, dot(q.r, t))))
        const b = norm(cross(t, rr))
        return add(add(q.p, rr, r), b, w)
      }
      for (let k = 1; k < path.length - 2; k++) {
        const bot = pt(k, 0.15, 0), topA = pt(k + 1, TRUSS - 0.12, -TW + 0.12), topB = pt(k + 1, TRUSS - 0.12, TW - 0.12)
        strut(M.steel, bot, topA, 0.1)
        strut(M.steel, bot, topB, 0.1)
        if (k % 2 === 0) strut(M.steel, pt(k, TRUSS - 0.12, -TW + 0.12), pt(k, TRUSS - 0.12, TW - 0.12), 0.1, [0, 0, 1])
      }
      // A-frame legs from each foot to the ground
      for (const sgn of [1, -1]) {
        const AX = AXS[i]
        const foot: V3 = [sgn * (AX + 0.8), YF[i], E + 0.2]
        for (const dy of [-2.2, 2.2]) strut(M.steel, foot, [sgn * (AX + 1.1), YF[i] + dy, 0.12], 0.3, [1, 0, 0])
        strut(M.steel, [sgn * (AX + 0.8), YF[i], E + 0.6], [sgn * (AX + 0.8), YF[i], 0], 0.36, [1, 0, 0])
      }
    }
  }
  // plant boxes on the crowns of arches 2 and 3
  for (const i of [1, 2]) {
    const zc = HV + TRUSS - 0.1
    if (detail) {
      for (const x of [-3.2, 0.2]) {
        box(M.steel, x, x + 3.0, YF[i] - 1.1, YF[i] + 1.1, zc, zc + 1.8)
        box(M.roof, x + 0.4, x + 2.6, YF[i] - 0.8, YF[i] + 0.8, zc + 1.8, zc + 2.1)
      }
    } else box(M.steel, -3.2, 3.2, YF[i] - 1.1, YF[i] + 1.1, zc, zc + 2.0)
  }

  // -- fly tower and lion ------------------------------------------------------------
  const FX0 = -10.8, FX1 = 11.4, FY0 = -29.5, FY1 = -15.8, FZ = 25.0
  box(M.clad, FX0, FX1, FY0, FY1, 13, FZ, false, M.roof)
  if (detail) {
    // parapet coping, roof vent strip and plant
    box(M.clad, FX0 + 6.5, FX1 - 6.5, -24.2, -21.2, FZ, FZ + 0.9, false, M.roof)
    box(M.steel, FX0 + 1.0, FX0 + 3.6, -27.8, -25.6, FZ, FZ + 1.6)
    box(M.steel, FX1 - 4.0, FX1 - 1.2, -19.2, -17.4, FZ, FZ + 1.4)
  }
  {
    const cx = 0.3, cz = 25.0, rx = 3.5, rz = 3.4, n = detail ? 28 : 16
    const ring: V3[] = range(0, 2 * Math.PI, n).slice(0, n).map((a) => [cx + rx * Math.cos(a), FY1 + 0.08, cz + rz * Math.sin(a)])
    prism(M.lion, ring, [0, 0.45, 0])
    if (detail) {
      // the raised face: a smaller oval 0.12 m proud of the disc, and the muzzle
      const inner: V3[] = range(0, 2 * Math.PI, 20).slice(0, 20).map((a) => [cx + 1.7 * Math.cos(a), FY1 + 0.53, cz - 0.2 + 2.2 * Math.sin(a)])
      prism(M.lion, inner, [0, 0.14, 0], undefined, false)
      const muzzle: V3[] = range(0, 2 * Math.PI, 12).slice(0, 12).map((a) => [cx + 0.8 * Math.cos(a), FY1 + 0.67, cz - 1.2 + 0.7 * Math.sin(a)])
      prism(M.lion, muzzle, [0, 0.14, 0], undefined, false)
    }
  }

  // -- Skyline block on pilotis ------------------------------------------------------
  const SX0 = -24.2, SX1 = 23.7, SY0 = 45.7, SY1 = 58.2, SZ0 = 4.8, SZ1 = 12.4, SR = 3.0
  const prof: [number, number][] = []
  const corner = (cx: number, cz: number, a0: number) => {
    const n = detail ? 8 : 4
    for (let i = 0; i <= n; i++) {
      const a = a0 + (i / n) * (Math.PI / 2)
      prof.push([cx + SR * Math.cos(a), cz + SR * Math.sin(a)])
    }
  }
  corner(SX1 - SR, SZ0 + SR, -Math.PI / 2) // bottom east
  corner(SX1 - SR, SZ1 - SR, 0) // top east
  corner(SX0 + SR, SZ1 - SR, Math.PI / 2) // top west
  corner(SX0 + SR, SZ0 + SR, Math.PI) // bottom west
  {
    const cxz: [number, number] = [(SX0 + SX1) / 2, (SZ0 + SZ1) / 2]
    for (let i = 0; i < prof.length; i++) {
      const [x0, z0] = prof[i], [x1, z1] = prof[(i + 1) % prof.length]
      const mx = (x0 + x1) / 2, mz = (z0 + z1) / 2
      const top = Math.abs(z0 - SZ1) < 1e-6 && Math.abs(z1 - SZ1) < 1e-6
      const part = top ? M.roof : M.steel
      const out: V3 = [mx - cxz[0], 0, mz - cxz[1]]
      if (top) out[0] = 0
      quadOut(part, [x0, SY0, z0], [x1, SY0, z1], [x1, SY1, z1], [x0, SY1, z0], out)
    }
    // end caps (convex polygons) front and back
    const c0: V3 = [cxz[0], SY0, cxz[1]], c1: V3 = [cxz[0], SY1, cxz[1]]
    for (let i = 0; i < prof.length; i++) {
      const [x0, z0] = prof[i], [x1, z1] = prof[(i + 1) % prof.length]
      triOut(M.steel, c1, [x0, SY1, z0], [x1, SY1, z1], [0, 1, 0])
      triOut(M.steel, c0, [x0, SY0, z0], [x1, SY0, z1], [0, -1, 0])
    }
  }
  // the glass front: two storeys of glass, panels per bay (low) or per bay and storey (detail)
  {
    const gx0 = SX0 + SR - 0.2, gx1 = SX1 - SR + 0.2, gz0 = SZ0 + 0.7, gz1 = SZ1 - 0.6
    const nb = 12, bw = (gx1 - gx0) / nb, y = SY1 + 0.06
    for (let i = 0; i < nb; i++) {
      const x0 = gx0 + i * bw + 0.12, x1 = gx0 + (i + 1) * bw - 0.12
      if (!detail) quadOut(M.window, [x0, y, gz0], [x1, y, gz0], [x1, y, gz1], [x0, y, gz1], [0, 1, 0])
      else {
        const zm = (gz0 + gz1) / 2
        quadOut(M.window, [x0, y, gz0], [x1, y, gz0], [x1, y, zm - 0.25], [x0, y, zm - 0.25], [0, 1, 0])
        quadOut(M.window, [x0, y, zm + 0.25], [x1, y, zm + 0.25], [x1, y, gz1], [x0, y, gz1], [0, 1, 0])
      }
    }
    if (detail) {
      // glass on the rounded ends' flat parts (the end faces of the profile) are not glazed; add the side windows on the ends
      for (const sx of [SX0, SX1]) {
        const o = sx < 0 ? -1 : 1, xx = sx + o * 0.06
        quadOut(M.window, [xx, SY1 - 1.0, SZ0 + SR], [xx, SY0 + 4.0, SZ0 + SR], [xx, SY0 + 4.0, SZ1 - SR], [xx, SY1 - 1.0, SZ1 - SR], [o, 0, 0])
      }
    }
  }
  // the entrance storey under it, and the pilotis
  box(M.clad, -21.0, 20.0, 46.0, 54.0, 0, SZ0 + 0.05)
  {
    const y = 54.06
    const bays = detail ? 10 : 5, w = 41 / bays
    for (let i = 0; i < bays; i++) {
      const x0 = -21 + i * w + 0.2, x1 = -21 + (i + 1) * w - 0.2
      quadOut(M.window, [x0, y, 0.1], [x1, y, 0.1], [x1, y, SZ0 - 0.6], [x0, y, SZ0 - 0.6], [0, 1, 0])
    }
  }
  for (const x of [-22.2, -15.5, -6.0, 4.2, 13.2, 20.2]) {
    if (detail) column(M.steel, x - 0.25 * Math.sign(x), 56.6, 0.42, 0, SZ0 + 0.1, 12, [0.5 * Math.sign(x), 0.4, 0])
    else column(M.steel, x, 56.6, 0.45, 0, SZ0 + 0.1, 8)
  }
  // the "DER KÖNIG DER LÖWEN" letters, a plain box per word
  for (const [x0, x1, h] of [[-12.4, -8.9, 2.5], [-8.4, 1.0, 3.0], [1.5, 4.9, 2.5], [5.4, 10.6, 3.0]] as const) {
    box(M.window, x0, x1, 57.0, 57.4, SZ1 - 0.1, SZ1 + h)
  }

  // -- back-of-house block (OSM outline south of the tent) ---------------------------
  const BZ = 8.5
  box(M.clad, -33.4, -25.8, -54.5, -40.6, 0, BZ, false, M.roof)
  box(M.clad, 26.7, 34.2, -54.5, -40.6, 0, BZ, false, M.roof)
  box(M.clad, -25.8, 26.7, -54.5, -46.2, 0, BZ, false, M.roof)
  box(M.clad, -16.3, 16.8, -46.2, -42.1, 0, BZ - 2.0, false, M.roof)
  if (detail) {
    // two rows of small windows on the south and end faces (2010 aerial)
    for (const z of [1.2, 4.8]) {
      for (let x = -31.5; x < 32.5; x += 3.2) quadOut(M.window, [x, -54.56, z], [x + 1.6, -54.56, z], [x + 1.6, -54.56, z + 1.5], [x, -54.56, z + 1.5], [0, -1, 0])
      for (const [sx, o] of [[-33.46, -1], [34.26, 1]] as const)
        for (let y = -53.0; y < -42; y += 3.2) quadOut(M.window, [sx, y + 1.6, z], [sx, y, z], [sx, y, z + 1.5], [sx, y + 1.6, z + 1.5], [o, 0, 0])
    }
  }
  return M
}

if (import.meta.main) {
  const lit = (p: V3, n: V3) => (n[2] > 0.97 ? 0.3 : 0.55 + 0.4 * Math.min(1, Math.max(0, (p[2] - E) / (HV - E))))
  for (const detail of [false, true]) {
    const M = build(detail)
    const mats: Array<{ part: Part; material: MaterialSpec }> = [
      { part: M.membrane, material: { ...finish('membrane', 0xe8cf5c), floodlight: lit } },
      { part: M.steel, material: finish('steel', 0xc3c7ca) },
      { part: M.clad, material: finish('cladding', 0xd3d0c8) },
      { part: M.window, material: PALETTE.window },
      { part: M.roof, material: PALETTE.roof },
      { part: M.lion, material: finish('neon-lion', 0xe2a42a) },
    ]
    const name = detail ? `${ID}.detail` : ID
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), writeGlb(ID, mats))
    console.log(name, Object.entries(M).map(([k, p]) => `${k}:${p.triangles}`).join(' '))
  }
}
