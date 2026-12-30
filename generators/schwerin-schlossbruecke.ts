/**
 * Schlossbrücke (Schwerin): the five-arched stone bridge from the Alter
 * Garten to the castle island, over the northern link between the Burgsee
 * and the Schweriner See. Built 1844-45 to G. A. Demmler's design, its
 * horse-tamer groups (Rossebändiger, Christian Genschow) set up as the
 * bridge's city portal in 1876; rebuilt 1981-85 as a reinforced-concrete
 * slab with a vaulted underside, clad in the old stones. Original procedural
 * geometry, CC0-1.0.
 *
 *   bun generators/schwerin-schlossbruecke.ts
 *
 * Writes models/schwerin-schlossbruecke.glb (Low) and
 * models/schwerin-schlossbruecke.detail.glb (High).
 *
 * Frame: x across the bridge (+x north-east, the Schweriner See side), y
 * along it (+y north-west, the city end), z up, metres. Placed at bearing
 * 318.25 (the axis of Lennéstraße on the bridge, OSM way/23658439), anchor
 * 53.625338, 11.417469 (centroid of the man_made=bridge outline
 * way/677119759). z = 0 is the water (37.5 m a.s.l., DOM1 and Mapterhorn
 * agree), the lowest ground under the footprint; elevation 0.
 *
 * Seam: the model ends at the abutments: the city end at the horse-tamer
 * pedestals, the castle end at the two seat niches. The quay walls and their
 * balustrades on both banks are not part of it, nor is the castle
 * (schwerin-schloss, which leaves the bridge out).
 *
 * Bridge rules (docs/reference.md): the map draws Lennéstraße (way/23658439,
 * bridge=yes, sett) between the kerbs; the two sidewalks (way/677119755,
 * way/677119758) are the model's walkways, drawn as `path` at z 3.1 from the
 * kerbs (|x| 4.4, DOP) to the parapets, with stone kerb faces. Built to a roadway at z 3.0 (DOM1 on the deck 2.9-3.1 m over
 * the water; the banks at both ends 2.8-3.0 m); the masonry under the
 * roadway stops at z 2.45, more than 0.25 m under it, and nothing is drawn
 * across the roadway. Nothing stands on the terrain: everything runs down
 * to z 0, the ends into the banks.
 *
 * Sources
 * - OpenStreetMap (ODbL, © OpenStreetMap contributors): the bridge outline
 *   way/677119759 (man_made=bridge, bridge:structure=arch, start_date 1844,
 *   architect Demmler); the road and sidewalk ways; the eight street_lamp
 *   nodes on the parapets (11865708148, 11865715330, 11865671247,
 *   11865719644 on the north-east side, 11869766045, 11869771109,
 *   11869759167, 11869718223 on the south-west side), which give the pier
 *   spacing (9.07 m) and the parapet line (6.65 m either side of x -0.45).
 * - GeoBasis-DE/M-V (© GeoBasis-DE/M-V, attribution required): DOM1 surface
 *   and DGM1 terrain (https://www.geodaten-mv.de/dienste/dom_wcs, dgm_wcs),
 *   DOP 20 cm orthophoto (https://www.geodaten-mv.de/dienste/adv_dop), UTM33
 *   grid north, turned 2.88 degrees to true north here: deck and bank
 *   heights, the parapet lines (13.7-14 m apart outside), the horse-tamer
 *   pedestals at the city end.
 * - Mapterhorn terrain (tools/terrain.ts grid, bearing 318.25): water 0.0
 *   from y -20 to +19, banks 2.0-3.0 m.
 * - Published: German Wikipedia "Schlossbrücke (Schwerin)": five spans,
 *   9.25 m at the ends and 9.0 m inside (1844), 47.09 m long, 16.95 m wide;
 *   1984 rebuild 48.1 m long, 16.27 m wide; Rossebändiger set up as the
 *   bridge portal in 1876; a hippocamp at the castle end; candelabra lost in
 *   1949 and since renewed (photos).
 * - Photos, Wikimedia Commons (https://commons.wikimedia.org/wiki/File:<title>):
 *   "Castle bridge in Schwerin (1).jpg", Krzysztof Golik, CC BY-SA 4.0 - the
 *     whole north-east side: five arches, posts, eight candelabra, niches,
 *     horse tamers (heights scaled from it)
 *   "Schwerin - Schweriner Schloss and Schlossbrücke at golden hour.jpg",
 *     Benjamin Smith, CC BY-SA 4.0 - south-west side at the castle end
 *   "Schwerin Schlossbruecke.jpg", Radler59, CC BY-SA 4.0 - along the bridge
 *     from the city, horse tamers
 *   "2023 Schlossbrücke Schwerin.jpg", Klaus Bärwinkel, CC BY-SA 4.0 - south-
 *     west side from the Burgsee
 *   "Schwerin Schloss - Schlossbrücke 2 Laterne.jpg", Wolfgang Sauber,
 *     CC BY-SA 4.0 - a candelabrum and the parapet panels
 *   "Schwerin Schloss - Schlossbrücke 3 Hippokamp.jpg", Wolfgang Sauber,
 *     CC BY-SA 4.0 - the hippocamp on a niche
 *   "Schwerin, Sitznische auf der Schlossbrücke.jpg", Dguendel, CC BY 4.0 -
 *     a seat niche at the castle end
 *   "Schwerin castle (2).jpg", MOs810, CC BY 4.0 - candelabrum base, masks
 *   "Schwerin 2017 - Schlossbrücke - by-RaBoe 026.jpg" and "... 033.jpg",
 *     Ra Boe, CC BY-SA 3.0 de - south-west side, horse tamers
 *   "Relief auf Brückenpfeiler 01.jpg", Kritzolina, CC BY-SA 4.0 - mask relief
 *   "Schwerin am 25.2.2018 78.jpg", Christian Alexander Tietgen, CC BY 4.0 -
 *     parapet panels, arch rings from the deck
 *   "Schwerin Schlossbrücke 2010-01-10 006.jpg", Niteshift, CC BY 3.0 - arches
 *   "Schlossbruecke Schwerin 01 09.jpg", Хрюша, CC BY-SA 3.0 - south-west
 *     side, colour in sun
 *
 * Numbers
 * - Measured: pier centres at y -13.6, -4.53, 4.53, 13.6 (OSM lamps); the
 *   parapet line; deck 3.0 (DOM1); the outline's ends y -23.1 and 22.4.
 * - Estimated from the Golik photo (span 140 px against 9.07 m centres):
 *   piers 1.14 m, clear spans 7.9-8.0 m (the published 9.0 m spans are read
 *   as centre spacing), springing 0.4 m over the water, crown 2.0 m, arch
 *   ring 0.42 m, cornice 2.45-2.8 m, parapet top 4.0-4.13 m, candelabra to
 *   8.25 m, horse-tamer pedestals to 5.9 m and groups to about 8.8 m, seat
 *   niches 2.4 m over the pavement plus pediment and hippocamp to 6.8 m.
 * - Width: 13.9 m over the spandrel faces (DOP and the lamp nodes), less
 *   than the published 16.27 m, which may count the cornices and footings.
 * - Invented or simplified: the arch rise; the parapet panels (three per
 *   span) and their lozenges; the dentil band; the statues are posed masses
 *   (a rearing horse with its tamer; a couchant winged hippocamp with a
 *   coiled fish tail), their exact pose and which way they face are read
 *   loosely from the photos.
 *
 * Pedestals: DOM1 shows the pedestal + group spikes (to 8.0-8.5 m over the
 * water) at x 7.35 (north-east) and x -8.55 (south-west, 1.2 m further out,
 * as the DOP also shows); a terminal block carries the south-west parapet
 * out to its pedestal.
 *
 * Materials (six): sandstone (body), pale trim (cornice, coping, arch rings,
 * candelabra, and the statues, which are a shade paler in the photos), a dark
 * weathered stone-grey ('metal': the vault soffits and the pier faces inside
 * the openings, which read as shadow in every photo, and the lantern frames), path
 * (the sidewalks), translucent lantern glass,
 * lamp (the light inside each lantern, glowing at night). Night: the eight
 * candelabra glow; no floodlighting (no evidence photo shows it).
 *
 * Terrain check (tools/terrain.ts check, both with and without
 * --elevation 0.000001): the base never floats; it lists under 1 m² of
 * "buried tops": the arch rings' upper faces right at the springing on both
 * abutments and the masonry top under the roadway at the city end. The
 * quay walls are vertical in the photos; Mapterhorn's 2 m cells smear the
 * bank 2-3 m out over the water, so these sit under that soft edge, and the
 * masonry top is under the map's roadway anyway. Kept as built.
 *
 * Doubts: the horse tamers' orientation; whether the niches' hippocamps face
 * out or in; the south-west side of the castle-end abutment.
 */
import { writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { Part, writeGlb, cross, sub, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

// ===== Layout ===============================================================
const CX = -0.45 // centre line of the bridge, x
const W = 6.95 // half width over the spandrel faces
const ZS = 0.3 // arch springing
const ZC = 2.1 // arch crown (intrados)
const RING = 0.38 // arch ring depth
const ZB = 2.45 // top of the masonry under the roadway, bottom of the cornice
const ZCOR = 2.8 // top of the cornice, foot of the parapet
const ZPAR = 4.0 // parapet top, under the coping
const ZCOP = 4.13
const PAVE = 3.1 // sidewalk level
const KERB = 4.4 // kerb line, |x| (DOP: sidewalks about 2 m wide inside the parapets)
const Y0 = -23.2, Y1 = 23.2 // ends of the body
const PIERS = [-13.6, -4.53, 4.53, 13.6]
const HP = 0.57 // half pier
const ABUT0 = -22.2, ABUT1 = 22.2 // abutment faces
const SPANS: [number, number][] = [
  [ABUT0, PIERS[0] - HP],
  [PIERS[0] + HP, PIERS[1] - HP],
  [PIERS[1] + HP, PIERS[2] - HP],
  [PIERS[2] + HP, PIERS[3] - HP],
  [PIERS[3] + HP, ABUT1],
]
const POST = 0.5 // half length of a parapet post over a pier
const PED_Y = 23.7 // horse-tamer pedestals (city end)
/** Pedestal centre |x| per side: DOM1 spikes of pedestal + group at x 7.35 (NE) and -8.55 (SW); the SW one stands 1.2 m further out. */
const pedX = (s: number) => (s > 0 ? 7.35 : -8.55)
const NICHE_Y = -23.0 // seat niches (castle end)

// ===== Materials ============================================================
const M = {
  stone: finish('sandstone', 0xdccdb2) as MaterialSpec,
  trim: finish('trim', 0xe9dfca) as MaterialSpec,
  path: finish('path', 0xcfc8bb) as MaterialSpec,
  metal: finish('metal', 0x857c6e) as MaterialSpec, // dark weathered tone: arch soffits and lantern frames
  glass: { name: 'glass', color: 0xc4d6e0, roughness: 0.2, opacity: 0.35, doubleSided: true } as MaterialSpec,
  lamp: finish('lamp', 0x7a7f84) as MaterialSpec,
}

// ===== Geometry helpers =====================================================
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const scl = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const nrm = (a: V3): V3 => scl(a, 1 / (Math.hypot(a[0], a[1], a[2]) || 1))
const T = (p: V3): V3 => [p[0] + CX, p[1], p[2]]

/** A triangle wound to face `n`. */
function triN(p: Part, a: V3, b: V3, c: V3, n: V3) {
  const g = cross(sub(b, a), sub(c, a))
  if (dot(g, n) < 0) p.tri(T(a), T(c), T(b))
  else p.tri(T(a), T(b), T(c))
}
function quadN(p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) {
  triN(p, a, b, c, n)
  triN(p, a, c, d, n)
}
/** A convex polygon facing `n`. */
function polyN(p: Part, pts: V3[], n: V3) {
  for (let i = 1; i < pts.length - 1; i++) triN(p, pts[0], pts[i], pts[i + 1], n)
}
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = true) {
  const c = (x: number, y: number, z: number): V3 => [x, y, z]
  quadN(p, c(x0, y0, z1), c(x1, y0, z1), c(x1, y1, z1), c(x0, y1, z1), [0, 0, 1])
  if (bottom) quadN(p, c(x0, y0, z0), c(x1, y0, z0), c(x1, y1, z0), c(x0, y1, z0), [0, 0, -1])
  quadN(p, c(x0, y0, z0), c(x1, y0, z0), c(x1, y0, z1), c(x0, y0, z1), [0, -1, 0])
  quadN(p, c(x0, y1, z0), c(x1, y1, z0), c(x1, y1, z1), c(x0, y1, z1), [0, 1, 0])
  quadN(p, c(x0, y0, z0), c(x0, y1, z0), c(x0, y1, z1), c(x0, y0, z1), [-1, 0, 0])
  quadN(p, c(x1, y0, z0), c(x1, y1, z0), c(x1, y1, z1), c(x1, y0, z1), [1, 0, 0])
}
/** A box mirrored to both sides of the bridge (x given for the +x side). */
function box2(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, bottom = true) {
  box(p, x0, x1, y0, y1, z0, z1, bottom)
  box(p, -x1, -x0, y0, y1, z0, z1, bottom)
}
/** A closed convex solid from its faces (vertex lists); faces turned outward. */
function hull(p: Part, faces: V3[][]) {
  const all = faces.flat()
  const c = scl(all.reduce((s: V3, v: V3) => add(s, v), [0, 0, 0] as V3), 1 / all.length)
  for (const f of faces) {
    const fc = scl(f.reduce((s: V3, v: V3) => add(s, v), [0, 0, 0] as V3), 1 / f.length)
    polyN(p, f, sub(fc, c))
  }
}
/** A frustum between two points with an n-sided section, closed. */
function limb(p: Part, a: V3, b: V3, r0: number, r1: number, n = 4, rot = Math.PI / 4) {
  const ax = nrm(sub(b, a))
  const ref: V3 = Math.abs(ax[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
  const u = nrm(cross(ax, ref)), v = cross(ax, u)
  const ring = (c: V3, r: number) =>
    Array.from({ length: n }, (_: unknown, i: number): V3 => {
      const t = rot + (2 * Math.PI * i) / n
      return add(c, add(scl(u, r * Math.cos(t)), scl(v, r * Math.sin(t))))
    })
  const A = ring(a, r0), B = ring(b, r1)
  const faces: V3[][] = [A, B]
  for (let i = 0; i < n; i++) faces.push([A[i], A[(i + 1) % n], B[(i + 1) % n], B[i]])
  hull(p, faces)
}
/** A vertical frustum with a square or round section. */
function cyl(p: Part, x: number, y: number, z0: number, z1: number, r0: number, r1: number, n = 8, rot = Math.PI / 8) {
  limb(p, [x, y, z0], [x, y, z1], r0, r1, n, rot)
}
/** A lathe: stacked frustums through profile points (r, z), closed. */
function lathe(p: Part, x: number, y: number, prof: [number, number][], n: number, rot = Math.PI / 8) {
  const rings = prof.map(([r, z]: [number, number]) =>
    Array.from({ length: n }, (_: unknown, i: number): V3 => {
      const t = rot + (2 * Math.PI * i) / n
      return [x + r * Math.cos(t), y + r * Math.sin(t), z]
    }),
  )
  const c: V3 = [x, y, (prof[0][1] + prof[prof.length - 1][1]) / 2]
  for (let k = 0; k + 1 < rings.length; k++)
    for (let i = 0; i < n; i++) {
      const j = (i + 1) % n
      const a = rings[k][i], b = rings[k][j], d = rings[k + 1][i], e = rings[k + 1][j]
      const mid = scl(add(add(a, b), add(d, e)), 0.25)
      const out: V3 = [mid[0] - x, mid[1] - y, 0]
      const dz = prof[k][0] - prof[k + 1][0]
      const nn: V3 = add(nrm(out), [0, 0, dz])
      quadN(p, a, b, e, d, nn)
    }
  polyN(p, rings[0], [0, 0, -1])
  polyN(p, rings[rings.length - 1], [0, 0, 1])
  void c
}
/** An ellipsoid with axes u, v, w (scaled vectors). */
function ell(p: Part, c: V3, u: V3, v: V3, w: V3, nu = 6, nv = 4) {
  const pt = (i: number, j: number): V3 => {
    const th = (Math.PI * j) / nv - Math.PI / 2, ph = (2 * Math.PI * i) / nu
    return add(c, add(scl(w, Math.sin(th)), add(scl(u, Math.cos(th) * Math.cos(ph)), scl(v, Math.cos(th) * Math.sin(ph)))))
  }
  for (let j = 0; j < nv; j++)
    for (let i = 0; i < nu; i++) {
      const a = pt(i, j), b = pt(i + 1, j), d = pt(i, j + 1), e = pt(i + 1, j + 1)
      const m = scl(add(add(a, b), add(d, e)), 0.25)
      const out = sub(m, c)
      if (j === 0) triN(p, a, e, d, out)
      else if (j === nv - 1) triN(p, a, b, d, out)
      else quadN(p, a, b, e, d, out)
    }
}
/**
 * A wall extruded across x from xa to xb whose (y, z) section lies between
 * a bottom polyline (y increasing; equal y for vertical steps) and z = top.
 */
function strip(p: Part, bot: [number, number][], top: number, xa: number, xb: number, sides = true, topFace = true, under?: (ya: number, yb: number) => Part | undefined) {
  for (const [x, s] of [[xa, -1], [xb, 1]] as [number, number][]) {
    if (!sides) continue
    for (let k = 0; k + 1 < bot.length; k++) {
      const [ya, za] = bot[k], [yb, zb] = bot[k + 1]
      if (yb - ya < 1e-6) continue
      quadN(p, [x, ya, za], [x, yb, zb], [x, yb, top], [x, ya, top], [s, 0, 0])
    }
  }
  // Loop: bottom polyline, then the ends and the top.
  const loop: [number, number][] = [...bot, [bot[bot.length - 1][0], top], [bot[0][0], top]]
  for (let k = 0; k < loop.length; k++) {
    const [ya, za] = loop[k], [yb, zb] = loop[(k + 1) % loop.length]
    if (Math.hypot(yb - ya, zb - za) < 1e-6) continue
    if (!topFace && k === loop.length - 2) continue
    const n: V3 = [0, zb - za, -(yb - ya)]
    quadN((k < bot.length - 1 && under?.(ya, yb)) || p, [xa, ya, za], [xa, yb, zb], [xb, yb, zb], [xb, ya, za], n)
  }
}

// ===== The arches ===========================================================
function arc(ya: number, yb: number, n: number, zs = ZS, zc = ZC): [number, number][] {
  const s = yb - ya, f = zc - zs, R = (s * s / 4 + f * f) / (2 * f), ym = (ya + yb) / 2, zm = zc - R
  const a0 = Math.asin(s / 2 / R)
  return Array.from({ length: n + 1 }, (_: unknown, i: number): [number, number] => {
    const t = -a0 + (2 * a0 * i) / n
    return [ym + R * Math.sin(t), zm + R * Math.cos(t)]
  })
}
function archGeom(ya: number, yb: number) {
  const s = yb - ya, f = ZC - ZS, R = (s * s / 4 + f * f) / (2 * f)
  return { R, ym: (ya + yb) / 2, zm: ZC - R, a0: Math.asin(s / 2 / R) }
}

/** The bridge body: abutments, piers and vaults as one extruded solid. */
function body(p: Part, seg: number, dark: Part) {
  const bot: [number, number][] = [[Y0, 0]]
  for (const [ya, yb] of SPANS) {
    bot.push([ya, 0], [ya, ZS], ...arc(ya, yb, seg).slice(1, -1), [yb, ZS], [yb, 0])
  }
  bot.push([Y1, 0])
  // the vaults and the pier faces inside the openings in the dark tone
  const inSpan = (ya: number, yb: number) =>
    SPANS.some(([a, b]: [number, number]) => Math.min(ya, yb) >= a - 1e-6 && Math.max(ya, yb) <= b + 1e-6)
  strip(p, bot, ZB, -W, W, true, true, (ya: number, yb: number) => (inSpan(ya, yb) ? dark : undefined))
}

/** Arch rings standing proud of both faces. */
function rings(p: Part, seg: number, proud: number, depth: number, r0 = 0) {
  for (const [ya, yb] of SPANS) {
    const { R, ym, zm, a0 } = archGeom(ya, yb)
    for (const s of [-1, 1]) {
      const xa = s > 0 ? W : -W - proud, xb = s > 0 ? W + proud : -W
      for (let i = 0; i < seg; i++) {
        const t0 = -a0 + (2 * a0 * i) / seg, t1 = -a0 + (2 * a0 * (i + 1)) / seg
        const P = (t: number, r: number, x: number): V3 => [x, ym + r * Math.sin(t), zm + r * Math.cos(t)]
        const ri = R + r0, ro = R + r0 + depth
        const fx = s > 0 ? xb : xa
        // face
        quadN(p, P(t0, ri, fx), P(t1, ri, fx), P(t1, ro, fx), P(t0, ro, fx), [s, 0, 0])
        // back (hidden against the wall, closes the solid)
        const bx = s > 0 ? xa : xb
        quadN(p, P(t0, ri, bx), P(t1, ri, bx), P(t1, ro, bx), P(t0, ro, bx), [-s, 0, 0])
        // inner and outer curved faces
        const mi = (t0 + t1) / 2
        quadN(p, P(t0, ri, xa), P(t1, ri, xa), P(t1, ri, xb), P(t0, ri, xb), [0, -Math.sin(mi), -Math.cos(mi)])
        quadN(p, P(t0, ro, xa), P(t1, ro, xa), P(t1, ro, xb), P(t0, ro, xb), [0, Math.sin(mi), Math.cos(mi)])
      }
      for (const [t, sg] of [[-a0, -1], [a0, 1]] as [number, number][]) {
        const P = (r: number, x: number): V3 => [x, ym + r * Math.sin(t), zm + r * Math.cos(t)]
        const n: V3 = [0, sg * Math.cos(t), -sg * Math.sin(t)]
        quadN(p, P(R + r0, xa), P(R + r0 + depth, xa), P(R + r0 + depth, xb), P(R + r0, xb), n)
      }
    }
  }
}

// ===== Parapets, posts, cornice =============================================
/** Parapet stretches between posts and end features, y ranges. */
function parapetRuns(yEndCastle: number, yEndCity: number): [number, number][] {
  const runs: [number, number][] = []
  let y = yEndCastle
  for (const c of PIERS) {
    runs.push([y, c - POST])
    y = c + POST
  }
  runs.push([y, yEndCity])
  return runs
}
const CASTLE_END = NICHE_Y + 0.8 // parapet meets the niche
const CITY_END = PED_Y - 1.0 // parapet meets the pedestal

function deck(st: Part, tr: Part, detail: boolean) {
  // cornice, both sides
  box2(tr, W - 0.6, W + 0.22, NICHE_Y, Y1, ZB, ZCOR) // ends inside the niches
  if (detail) {
    // upper fillet of the cornice, a step out
    box2(tr, W - 0.6, W + 0.3, NICHE_Y, Y1, ZCOR - 0.12, ZCOR)
  }
  for (const [ya, yb] of parapetRuns(CASTLE_END, CITY_END)) {
    box2(st, W - 0.55, W - 0.05, ya, yb, ZCOR, ZPAR)
    box2(tr, W - 0.62, W + 0.02, ya, yb, ZPAR, ZCOP)
  }
  for (const c of PIERS) {
    box2(st, W - 0.72, W + 0.1, c - POST, c + POST, ZCOR, 4.3)
    box2(tr, W - 0.78, W + 0.16, c - POST - 0.06, c + POST + 0.06, 4.3, 4.42)
    // plinths at the water and pilasters on the pier faces
    box(st, -W - 0.15, W + 0.15, c - HP - 0.15, c + HP + 0.15, 0, 0.5)
    box2(st, W - 0.1, W + 0.2, c - 0.45, c + 0.45, 0.5, ZB)
  }
}

/** Raised panels and lozenges on both faces of the parapets (detail). */
function panels(st: Part, tr: Part) {
  for (const [ya, yb] of parapetRuns(CASTLE_END, CITY_END)) {
    const L = yb - ya, n = Math.max(1, Math.round(L / 2.7)), w = L / n
    for (let i = 0; i < n; i++) {
      const y0 = ya + i * w, y1 = y0 + w, ym = (y0 + y1) / 2
      // dividing pilaster strips between panels, both faces
      if (i > 0) {
        box2(st, W - 0.6, W + 0.02, y0 - 0.12, y0 + 0.12, ZCOR + 0.3, ZPAR)
      }
      // a raised elongated lozenge on each face
      const hl = w / 2 - 0.35, hz = 0.34, zm = (ZCOR + ZPAR) / 2 + 0.03
      for (const [xf, s] of [[W - 0.05, 1], [W - 0.55, -1], [-(W - 0.05), -1], [-(W - 0.55), 1]] as [number, number][]) {
        const x0 = xf - s * 0.08, x1 = xf + s * 0.07 // back sunk into the parapet
        const pts = (x: number): V3[] => [
          [x, ym - hl, zm],
          [x, ym - hl + 0.5, zm - hz],
          [x, ym + hl - 0.5, zm - hz],
          [x, ym + hl, zm],
          [x, ym + hl - 0.5, zm + hz],
          [x, ym - hl + 0.5, zm + hz],
        ]
        const A = pts(x0), B = pts(x1)
        const faces: V3[][] = [A, B]
        for (let k = 0; k < 6; k++) faces.push([A[k], A[(k + 1) % 6], B[(k + 1) % 6], B[k]])
        hull(tr, faces)
      }
    }
  }
}

/** Dentils under the cornice and mask cartouches on the pilaster heads (detail). */
function frieze(st: Part, tr: Part) {
  for (let y = ABUT0 + 0.3; y < ABUT1 - 0.1; y += 0.5) {
    if (PIERS.some((c: number) => Math.abs(y - c) < 0.62)) continue
    box2(tr, W, W + 0.12, y - 0.1, y + 0.1, ZB - 0.18, ZB)
  }
  for (const c of PIERS) {
    for (const s of [-1, 1]) {
      const x = s * (W + 0.2)
      box(st, s > 0 ? W + 0.2 : -W - 0.32, s > 0 ? W + 0.32 : -W - 0.2, c - 0.36, c + 0.36, 1.45, 2.2)
      ell(tr, [x + s * 0.12, c, 1.85], [0.1, 0, 0], [0, 0.24, 0], [0, 0, 0.28], 6, 4)
    }
  }
}

// ===== Candelabra ===========================================================
function candelabrum(st: Part, tr: Part, mt: Part, gl: Part, lp: Part, x: number, y: number, detail: boolean) {
  const n = detail ? 12 : 6
  box(tr, x - 0.3, x + 0.3, y - 0.3, y + 0.3, 4.42, 4.72)
  if (detail) {
    // volute and mask base: four scroll blocks round a core
    lathe(tr, x, y, [[0.27, 4.72], [0.3, 4.82], [0.2, 5.1], [0.17, 5.12]], n)
    for (let k = 0; k < 4; k++) {
      const a = (k * Math.PI) / 2
      const c: V3 = [x + 0.24 * Math.cos(a), y + 0.24 * Math.sin(a), 4.9]
      ell(tr, c, [0.1 * Math.cos(a), 0.1 * Math.sin(a), 0], [-0.14 * Math.sin(a), 0.14 * Math.cos(a), 0], [0, 0, 0.16], 6, 3)
    }
    // putti drum, vase, scaled shaft, capital
    lathe(tr, x, y, [[0.17, 5.12], [0.24, 5.2], [0.25, 5.45], [0.2, 5.55], [0.13, 5.62], [0.19, 5.75], [0.17, 5.92], [0.12, 6.0], [0.13, 6.05], [0.12, 6.95], [0.15, 7.0], [0.25, 7.12], [0.25, 7.16]], n)
  } else {
    lathe(tr, x, y, [[0.27, 4.72], [0.2, 5.1], [0.24, 5.3], [0.22, 5.55], [0.14, 5.75], [0.12, 6.95], [0.24, 7.16]], n)
  }
  // the lantern: metal base and roof, glass between, the light inside
  const g0 = 7.22, g1 = 7.82
  box(mt, x - 0.2, x + 0.2, y - 0.2, y + 0.2, 7.16, g0)
  if (detail) {
    for (const [dx, dy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]] as [number, number][])
      limb(mt, [x + dx * 0.2, y + dy * 0.2, g0], [x + dx * 0.29, y + dy * 0.29, g1], 0.025, 0.025, 4)
  }
  lathe(gl, x, y, [[0.27, g0 + 0.01], [0.39, g1 - 0.01]], 4, Math.PI / 4)
  lathe(mt, x, y, [[0.44, g1], [0.44, g1 + 0.05], [0.12, 8.12], [0.04, 8.16]], 4, Math.PI / 4)
  cyl(mt, x, y, 8.16, 8.3, 0.04, 0.01, 4)
  cyl(lp, x, y, 7.38, 7.62, 0.12, 0.12, detail ? 6 : 4)
}

// ===== Sculpture ============================================================
/** A rearing horse held by its tamer, on a top at z0, head toward d (+-1 in x). */
function horseTamer(p: Part, cx: number, cy: number, z0: number, d: number, detail: boolean) {
  const nu = detail ? 8 : 6, nv = detail ? 5 : 3, ls = detail ? 6 : 4
  const tilt = (32 * Math.PI) / 180
  const u: V3 = [d * Math.cos(tilt), 0, Math.sin(tilt)]
  const w: V3 = [-d * Math.sin(tilt), 0, Math.cos(tilt)]
  const c: V3 = [cx - d * 0.15, cy + 0.15, z0 + 1.45]
  // plinth slab of the group
  box(p, cx - 1.0, cx + 1.0, cy - 0.85, cy + 0.85, z0, z0 + 0.15)
  ell(p, c, scl(u, 0.95), [0, 0.34, 0], scl(w, 0.45), nu, nv)
  const at = (a: number, b: number, side: number): V3 => add(c, add(scl(u, a), add(scl(w, b), [0, side, 0])))
  // hind legs to the plinth, tail as the third support
  for (const s of [-0.17, 0.17]) {
    const hip = at(-0.6, -0.15, s), hock: V3 = [cx - d * 0.95, cy + 0.15 + s, z0 + 0.55]
    limb(p, hip, hock, 0.17, 0.09, ls)
    limb(p, hock, [cx - d * 0.75, cy + 0.15 + s, z0 + 0.15], 0.08, 0.07, ls)
  }
  limb(p, at(-0.92, 0.1, 0), [cx - d * 1.0, cy + 0.15, z0 + 0.15], 0.09, 0.13, ls)
  // neck and head, thrown up
  const neckTop = at(1.05, 0.55, 0)
  limb(p, at(0.55, 0.15, 0), neckTop, 0.3, 0.17, ls)
  limb(p, add(neckTop, [-d * 0.05, 0, 0.05]), add(neckTop, [d * 0.5, 0, -0.18]), 0.16, 0.1, ls)
  if (detail) {
    // mane along the neck, ears
    limb(p, at(0.55, 0.42, 0), add(neckTop, [-d * 0.05, 0, 0.12]), 0.06, 0.05, 4)
    limb(p, add(neckTop, [0, -0.06, 0.08]), add(neckTop, [-d * 0.03, -0.07, 0.24]), 0.03, 0.01, 4)
    limb(p, add(neckTop, [0, 0.06, 0.08]), add(neckTop, [-d * 0.03, 0.07, 0.24]), 0.03, 0.01, 4)
  }
  // front legs raised and folded
  for (const s of [-0.16, 0.16]) {
    const sh = at(0.65, -0.2, s), knee = add(sh, [d * 0.35, 0, -0.05 + (s > 0 ? 0.1 : 0)])
    limb(p, sh, knee, 0.12, 0.08, ls)
    limb(p, knee, add(knee, [d * 0.08, 0, -0.42]), 0.07, 0.06, ls)
  }
  // the tamer, on the bridge side of the horse, leaning back, one arm to the bridle
  const fy = cy - 0.6, fx = cx + d * 0.35
  const hips: V3 = [fx - d * 0.08, fy, z0 + 1.05]
  const shoulders: V3 = [fx - d * 0.3, fy + 0.02, z0 + 1.7]
  if (detail) {
    limb(p, [fx + d * 0.25, fy - 0.12, z0 + 0.15], add(hips, [0, -0.1, 0]), 0.11, 0.13, ls)
    limb(p, [fx - d * 0.35, fy + 0.1, z0 + 0.15], add(hips, [0, 0.1, 0]), 0.11, 0.13, ls)
  } else {
    limb(p, [fx, fy, z0 + 0.15], hips, 0.2, 0.22, ls)
  }
  limb(p, hips, shoulders, 0.2, 0.26, ls)
  ell(p, add(shoulders, [-d * 0.05, 0, 0.24]), [0.12, 0, 0], [0, 0.12, 0], [0, 0, 0.15], nu, nv)
  const bridle = add(neckTop, [d * 0.1, -0.12, -0.1])
  limb(p, add(shoulders, [0, 0.12, 0]), bridle, 0.08, 0.06, ls)
  if (detail) limb(p, add(shoulders, [0, -0.15, 0]), add(shoulders, [-d * 0.45, -0.3, -0.35]), 0.07, 0.06, ls)
}

/** A couchant winged hippocamp on a niche, long axis across, head toward d. */
function hippocamp(p: Part, cx: number, cy: number, z0: number, d: number, detail: boolean) {
  const nu = detail ? 8 : 6, nv = detail ? 4 : 3, ls = detail ? 6 : 4
  box(p, cx - 0.62, cx + 0.62, cy - 0.32, cy + 0.32, z0, z0 + 0.14)
  const b0 = z0 + 0.14
  ell(p, [cx + d * 0.05, cy, b0 + 0.25], [0.42, 0, 0], [0, 0.22, 0], [0, 0, 0.26], nu, nv)
  // neck and head
  const nt: V3 = [cx + d * 0.38, cy, b0 + 0.78]
  limb(p, [cx + d * 0.25, cy, b0 + 0.35], nt, 0.17, 0.11, ls)
  limb(p, nt, add(nt, [d * 0.3, 0, -0.06]), 0.1, 0.06, ls)
  // forelegs stretched forward on the plinth
  limb(p, [cx + d * 0.3, cy, b0 + 0.15], [cx + d * 0.62, cy, b0 + 0.06], 0.08, 0.06, ls)
  // fish tail coiled at the back, raised fin
  ell(p, [cx - d * 0.38, cy, b0 + 0.2], [0.2, 0, 0], [0, 0.14, 0], [0, 0, 0.2], nu, nv)
  limb(p, [cx - d * 0.45, cy, b0 + 0.3], [cx - d * 0.55, cy, b0 + 0.62], 0.07, 0.03, ls)
  if (detail) {
    limb(p, [cx - d * 0.55, cy, b0 + 0.62], [cx - d * 0.45, cy - 0.12, b0 + 0.8], 0.03, 0.02, 4)
    limb(p, [cx - d * 0.55, cy, b0 + 0.62], [cx - d * 0.68, cy + 0.12, b0 + 0.78], 0.03, 0.02, 4)
  }
  // a wing on each side, swept back and up
  for (const s of [-1, 1]) {
    const root: V3 = [cx + d * 0.12, cy + s * 0.18, b0 + 0.42]
    const tip: V3 = [cx - d * 0.3, cy + s * 0.3, b0 + 0.85]
    const back: V3 = [cx - d * 0.25, cy + s * 0.24, b0 + 0.4]
    const o: V3 = [0, s * 0.05, 0]
    hull(p, [
      [root, tip, back],
      [add(root, o), add(tip, o), add(back, o)],
      [root, tip, add(tip, o), add(root, o)],
      [tip, back, add(back, o), add(tip, o)],
      [back, root, add(root, o), add(back, o)],
    ])
  }
}

// ===== Ends =================================================================
/** The horse-tamer pedestal at the city end, side s. */
function pedestal(st: Part, tr: Part, s: number, detail: boolean) {
  const x = pedX(s), y = PED_Y
  box(st, x - 1.25, x + 1.25, y - 1.25, y + 1.25, 0, 3.3)
  box(tr, x - 1.2, x + 1.2, y - 1.2, y + 1.2, 3.3, 3.5)
  box(st, x - 1.05, x + 1.05, y - 1.05, y + 1.05, 3.5, 5.35)
  box(tr, x - 1.22, x + 1.22, y - 1.22, y + 1.22, 5.35, 5.7)
  box(st, x - 1.12, x + 1.12, y - 1.12, y + 1.12, 5.7, 5.9)
  if (s < 0) {
    // the south-west pedestal stands out past the parapet line: a terminal
    // block carries the parapet out to it
    box(st, -(W + 0.5), -(W - 0.55), CITY_END - 0.4, CITY_END + 0.01, 0, ZPAR)
    box(tr, -(W + 0.56), -(W - 0.62), CITY_END - 0.46, CITY_END + 0.01, ZPAR, ZCOP + 0.05)
  }
  if (detail) {
    // two square relief panels with a rosette on each face of the die
    for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as [number, number][]) {
      for (const k of [-1, 1]) {
        const along = k * 0.47
        const cxp = x + nx * 1.12 + (ny ? along : 0), cyp = y + ny * 1.12 + (nx ? along : 0)
        const hx = nx ? 0.07 : 0.4, hy = ny ? 0.07 : 0.4
        box(tr, cxp - hx, cxp + hx, cyp - hy, cyp + hy, 4.0, 4.8)
        ell(st, [cxp + nx * 0.07, cyp + ny * 0.07, 4.4], nx ? [0.07, 0, 0] : [0.24, 0, 0], ny ? [0, 0.07, 0] : [0, 0.24, 0], [0, 0, 0.24], 8, 4)
      }
    }
  }
}

/** The seat niche at the castle end, side s: opening toward the road. */
function niche(st: Part, tr: Part, s: number, detail: boolean) {
  const xo = W + 0.1, xi = W - 1.4 // outer and road faces (+x side)
  const xb = W - 0.6 // back of the recess
  const y0 = NICHE_Y - 0.8, y1 = NICHE_Y + 0.8
  const mx = (a: number, b: number): [number, number] => (s > 0 ? [a, b] : [-b, -a])
  const B = (a: number, b: number, ya: number, yb: number, za: number, zb: number, p = st, bottom = true) => {
    const [x0, x1] = mx(a, b)
    box(p, x0, x1, ya, yb, za, zb, bottom)
  }
  // below the pavement: full width beyond the body's end, only above the
  // masonry where it stands on the abutment (keeps clear of the arch ring)
  B(xi, xo, y0, Y0, 0, PAVE)
  B(xi, xo, Y0, y1, ZB, PAVE, st, false) // sits on the body's top
  B(xb, xo, y0, y1, PAVE, 5.5)
  B(xi, xb, y0, y0 + 0.35, PAVE, 5.5)
  B(xi, xb, y1 - 0.35, y1, PAVE, 5.5)
  B(xi + 0.15, xb, y0 + 0.35, y1 - 0.35, PAVE, PAVE + 0.45, tr)
  // arched head over the recess
  const ya = y0 + 0.35, yb = y1 - 0.35, r = (yb - ya) / 2, zsp = 4.65
  const bot: [number, number][] = [[ya, zsp]]
  const n = detail ? 10 : 6
  for (let i = 1; i < n; i++) {
    const t = Math.PI - (Math.PI * i) / n
    bot.push([NICHE_Y + r * Math.cos(t), zsp + r * Math.sin(t)])
  }
  bot.push([yb, zsp])
  const [hx0, hx1] = mx(xi, xb)
  strip(st, bot, 5.5, hx0, hx1)
  // entablature, pediment (ridge across the bridge), the hippocamp
  const [ex0, ex1] = mx(xi - 0.1, xo + 0.1)
  box(tr, ex0, ex1, y0 - 0.1, y1 + 0.1, 5.5, 5.82)
  const ped = (x: number): V3[] => [[x, y0 - 0.1, 5.82], [x, y1 + 0.1, 5.82], [x, NICHE_Y, 6.3]]
  const P0 = ped(ex0), P1 = ped(ex1)
  hull(tr, [P0, P1, [P0[0], P0[1], P1[1], P1[0]], [P0[1], P0[2], P1[2], P1[1]], [P0[2], P0[0], P1[0], P1[2]]])
  if (detail) {
    // pilasters framing the opening, a relief cartouche on the outer face
    const [px0, px1] = mx(xi - 0.08, xi)
    box(tr, px0, px1, y0, y0 + 0.3, PAVE, 4.65)
    box(tr, px0, px1, y1 - 0.3, y1, PAVE, 4.65)
    // relief cartouches on the faces toward and away from the bridge
    const [cx0, cx1] = mx(xi + 0.25, xo - 0.15)
    for (const [ya, yb, sy] of [[y1, y1 + 0.07, 1], [y0 - 0.07, y0, -1]] as [number, number, number][]) {
      box(tr, cx0, cx1, ya, yb, 4.4, 5.3)
      ell(st, [(cx0 + cx1) / 2, sy > 0 ? yb : ya, 4.85], [0.3, 0, 0], [0, 0.06, 0], [0, 0, 0.34], 8, 4)
    }
    // egg-and-dart frieze as a row of eggs under the entablature, road side
    for (let y = y0 + 0.1; y <= y1 - 0.05; y += 0.22) {
      const xr = s > 0 ? xi - 0.1 : -(xi - 0.1)
      ell(tr, [xr, y, 5.45], [0.06, 0, 0], [0, 0.08, 0], [0, 0, 0.1], 6, 3)
    }
  }
  const hx = s * (xi + xo) / 2
  return { hx, top: 6.2 }
}

/** Copy `src` into `dst`, scaled by k about the map-frame pivot (x, y, z). */
function scaledInto(dst: Part, src: Part, x: number, y: number, z: number, k: number) {
  const px = x + CX, py = z, pz = -y
  for (let i = 0; i < src.pos.length; i += 3) {
    dst.pos.push(px + k * (src.pos[i] - px), py + k * (src.pos[i + 1] - py), pz + k * (src.pos[i + 2] - pz))
  }
  dst.nrm.push(...src.nrm)
  dst.uv.push(...src.uv)
}
const GROUP_SCALE = 1.2 // the horse-tamer groups stand about 3.3 m (Golik photo)

// ===== Build ================================================================
function build(detail: boolean) {
  const st = new Part(), tr = new Part(), mt = new Part(), gl = new Part(), lp = new Part(), pa = new Part()
  const fig = tr // statues share the pale stone of the trim
  // the two sidewalks: the model's walkways (the road between the kerbs is the map's)
  for (const s of [-1, 1]) {
    const [x0, x1] = s > 0 ? [KERB, W - 0.55] : [-(W - 0.55), -KERB]
    const c = (x: number, y: number): V3 => [x, y, PAVE]
    quadN(pa, c(x0, CASTLE_END), c(x1, CASTLE_END), c(x1, CITY_END), c(x0, CITY_END), [0, 0, 1])
    quadN(st, [x0, CASTLE_END, ZCOR], [x1, CASTLE_END, ZCOR], [x1, CITY_END, ZCOR], [x0, CITY_END, ZCOR], [0, 0, -1])
    for (const x of [x0, x1]) quadN(st, [x, CASTLE_END, ZCOR], [x, CITY_END, ZCOR], [x, CITY_END, PAVE], [x, CASTLE_END, PAVE], [x === x0 ? -1 : 1, 0, 0])
    for (const y of [CASTLE_END, CITY_END]) quadN(st, [x0, y, ZCOR], [x1, y, ZCOR], [x1, y, PAVE], [x0, y, PAVE], [0, y === CITY_END ? 1 : -1, 0])
  }
  body(st, detail ? 16 : 10, mt)
  rings(tr, detail ? 16 : 10, 0.09, RING)
  if (detail) rings(tr, 16, 0.14, 0.12, RING) // outer moulding of the ring
  deck(st, tr, detail)
  if (detail) {
    panels(st, tr)
    frieze(st, tr)
  }
  for (const c of PIERS) for (const s of [-1, 1]) candelabrum(st, tr, mt, gl, lp, s * (W - 0.31), c, detail)
  for (const s of [-1, 1]) {
    pedestal(st, tr, s, detail)
    const g = new Part()
    horseTamer(g, pedX(s), PED_Y, 5.9, s, detail)
    scaledInto(fig, g, pedX(s), PED_Y, 5.9, GROUP_SCALE)
    const { hx, top } = niche(st, tr, s, detail)
    hippocamp(fig, hx, NICHE_Y, top, s, detail)
  }
  return [
    [st, M.stone],
    [tr, M.trim],
    [mt, M.metal],
    [gl, M.glass],
    [lp, M.lamp],
    [pa, M.path],
  ] as [Part, MaterialSpec][]
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const spec = build(detail)
    const bytes = writeGlb(
      'Schlossbrücke (Schwerin)',
      spec.filter(([p]: [Part, MaterialSpec]) => p.triangles).map(([part, material]: [Part, MaterialSpec]) => ({ part, material })),
    )
    const file = join(import.meta.dir, '..', 'models', `schwerin-schlossbruecke${detail ? '.detail' : ''}.glb`)
    writeFileSync(file, bytes)
    const tris = spec.reduce((s: number, [p]: [Part, MaterialSpec]) => s + p.triangles, 0)
    console.log(file, tris, 'triangles', bytes.length, 'bytes')
  }
}
