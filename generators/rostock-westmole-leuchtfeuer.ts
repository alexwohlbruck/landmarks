/**
 * Molenfeuer Westmole (Westmolenfeuer), the green and white pier-head light
 * at the head of the Warnemünde west pier, at the mouth of the Warnow,
 * Rostock: original procedural geometry, CC0-1.0, no textures.
 *   bun generators/rostock-westmole-leuchtfeuer.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-westmole-leuchtfeuer.glb, the low model;
 * - models/rostock-westmole-leuchtfeuer.detail.glb: the galleries' brackets
 *   one by one, the railings as rails on posts, the lantern's every
 *   mullion, the shaft's plate seams, the door's frame and plate, the
 *   hatch on the white shaft, the stair's handrail posts, the lamp arms'
 *   struts, the compass arms under the vane.
 *
 * Frame: x east, y north, z up, metres; bearing 0 (the tower is round; the
 * door and stair face south, toward the pier's root). Anchor lng 12.087256,
 * lat 54.186812, the centre of OSM way/205192343. z = 0 is the pier head's
 * walkway (the map's terrain draws the mole as ground at about 2 m, so
 * elevation is 0). The pier itself is not modelled.
 *
 * One structure: the steel pier-head light of 1998 (de.wikipedia: the
 * green-white steel tower moved in 1998 onto a new arm of the pier head;
 * light Iso.G.4s, 14 m over sea level, structure 12.5 m): a concrete drum
 * with a stair, a tapering green shaft, a green bracketed gallery with a
 * white railing, a white upper shaft, a white gallery with a green railing
 * and two lamp arms, a green lantern base, the glazed lantern and a green
 * dome with a vane.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/205192343 (building=
 *    tower, man_made=lighthouse, "Molenfeuer Westmole", height 14, a circle
 *    3.76 m across), node/9220487639 (the seamark: starboard lateral
 *    beacon, green, light 14 m), steps way/205192331 (10 steps, south).
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs): the walkway at 2.1-2.2 m,
 *    the drum and stair cells to 3.3-3.9 (the drum about 1.6 m tall), the
 *    top cell 16.2 m, so the dome 14.0 m over the walkway (the 1 m cells
 *    miss the mast); the tower stands about 1 m west of the OSM circle, as
 *    elsewhere in this batch.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop), the pier head's plan.
 *  - Published: de.wikipedia.org/wiki/Molenfeuer_Warnemünde: Feuerträger-
 *    höhe 12.5 m (West), Feuerhöhe 14 m, Iso.G.4s, range 6 nm, moved 1998.
 *  - Photos (Wikimedia Commons; licences read from the Commons API,
 *    extmetadata LicenseShortName):
 *    JoachimKohler-HB, "Leuchttürme an der Hafeneinfahrt von Warnemünde
 *      (Rostock).jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Leuchtt%C3%BCrme_an_der_Hafeneinfahrt_von_Warnem%C3%BCnde_(Rostock).jpg
 *      (from the west, far off and level: every stage is scaled from it,
 *      33.7 px/m from the drum top to the dome top = 12.4 m: drum 0-1.65,
 *      green shaft to 6.2 (radius 1.66 to 1.37), gallery deck 6.64-7.0
 *      (radius 2.4), railing to 8.0, white shaft to 9.85, deck 10.25-10.55
 *      (radius 1.94), railing to 11.5, lantern base to 11.92 (radius 1.2),
 *      glazing to 12.93, dome to 14.1, vane to 15.1);
 *    Lukas Beck, "Warnemünde Molenfeuer West.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Warnem%C3%BCnde_Molenfeuer_West.jpg
 *      (from the south: the stair, the door, the lamp arms, the hatch);
 *    Federal Waterways Engineering and Research Institute, "Molenfeuer
 *      Warnemünde (10436823433).jpg", CC BY 2.0,
 *      https://commons.wikimedia.org/wiki/File:Molenfeuer_Warnem%C3%BCnde_(10436823433).jpg
 *    Jonas Rogowski, "Molenfeuer in Warnemünde.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Molenfeuer_in_Warnem%C3%BCnde.jpg
 *    Gerd Eichmann, "Warnemuende-52-Molenfeuer-Faehre-2023-gje.jpg", CC BY-SA
 *      4.0, https://commons.wikimedia.org/wiki/File:Warnemuende-52-Molenfeuer-Faehre-2023-gje.jpg
 *    Lotse, "Rostock-Warnemünde, Westmole, 483-589.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock-Warnem%C3%BCnde,_Westmole,_483-589.jpg
 *      (from above: the pier head and the tower on it);
 *    Ubahnverleih, "Westmole Warnemünde bei Nacht mit Molenfeuer 01.jpg", CC
 *      BY-SA 4.0, https://commons.wikimedia.org/wiki/File:Westmole_Warnem%C3%BCnde_bei_Nacht_mit_Molenfeuer_01.jpg
 *      (night: the lantern bright green, the tower lit).
 *  No commercial imagery. No look-only sources.
 *
 * Colours: the green paint reads #2f9a55 in sunlit photos (pulled a little
 * lighter); the white #f1f1ec; the drum and stair grey concrete. The
 * lantern panes are `neon-westmole-light` so they glow green at night (the
 * light's colour); by day they read mid green-grey, lighter than the real
 * dark glazing, a trade-off so the light glows green at night (checked
 * against Ubahnverleih's night photo). The shafts carry
 * _FLOODLIGHT for the floodlight on the tower (OSM seamark light category).
 *
 * Doubts: the OSM circle (3.76 m) sits between the shaft's base (3.3 m in
 * the photos) and the drum (4.4 m); the photos are followed. The drum's
 * radius and the stair's length are estimated (the OSM steps line runs
 * 10 m, the photos show a short stair of ten steps). The vane and antenna
 * are thinner than drawn. The DOM under-reads the mast; its height is from
 * the photos.
 */
import { Part, type V3, type MaterialSpec } from './mesh'
import { finish } from './palette'
import { saveLods } from './rostock-rathaus'

type Layer = { part: Part; material: MaterialSpec }
type RZ = [number, number]
const D2R = Math.PI / 180

/** A smooth lathe through profile points (r, z), bottom to top, `n` around (after rostock-leuchtturm-warnemuende.ts). */
function lathe(p: Part, prof: RZ[], n: number, cx = 0, cy = 0) {
  for (let i = 0; i + 1 < prof.length; i++) {
    const [r0, z0] = prof[i], [r1, z1] = prof[i + 1]
    const dr = r1 - r0, dz = z1 - z0, l = Math.hypot(dr, dz) || 1
    const nr = dz / l, nz = -dr / l
    for (let k = 0; k < n; k++) {
      const a0 = (k / n) * 2 * Math.PI, a1 = ((k + 1) / n) * 2 * Math.PI
      const P = (r: number, z: number, a: number): V3 => [cx + r * Math.cos(a), cy + r * Math.sin(a), z]
      const N = (a: number): V3 => [nr * Math.cos(a), nr * Math.sin(a), nz]
      if (r0 > 1e-6) p.tri(P(r0, z0, a0), P(r0, z0, a1), P(r1, z1, a1), undefined, undefined, undefined, [N(a0), N(a1), N(a1)])
      if (r1 > 1e-6) p.tri(P(r0, z0, a0), P(r1, z1, a1), P(r1, z1, a0), undefined, undefined, undefined, [N(a0), N(a1), N(a0)])
    }
  }
}

/** A radial box at azimuth a (radians, from +x), r0..r1, z from zLow (inner) / zOutLow (outer) to zTop, half-width w. */
function bracket(p: Part, a: number, rIn: number, rOut: number, zTop: number, zLow: number, zOutLow: number, w: number) {
  const c = [Math.cos(a), Math.sin(a)], t = [-Math.sin(a), Math.cos(a)]
  const P = (r: number, s: number, z: number): V3 => [c[0] * r + t[0] * s, c[1] * r + t[1] * s, z]
  const L = [P(rIn, -w, zLow), P(rOut, -w, zOutLow), P(rOut, -w, zTop), P(rIn, -w, zTop)]
  const R = [P(rIn, w, zLow), P(rOut, w, zOutLow), P(rOut, w, zTop), P(rIn, w, zTop)]
  const f = (q: V3[], n: V3) => { for (let i = 1; i + 1 < q.length; i++) p.tri(q[0], q[i], q[i + 1], undefined, undefined, undefined, [n, n, n]) }
  f(L, [-t[0], -t[1], 0]); f(R, [t[0], t[1], 0])
  f([L[1], R[1], R[2], L[2]], [c[0], c[1], 0])
  f([L[3], L[2], R[2], R[3]], [0, 0, 1])
  f([R[0], L[0], L[3], R[3]], [-c[0], -c[1], 0]) // inner end
  const dz = zOutLow - zLow, dr = rOut - rIn, l = Math.hypot(dz, dr)
  f([L[0], R[0], R[1], L[1]], [(c[0] * dz) / l, (c[1] * dz) / l, -dr / l])
}

/** A railing: rails as thin rings, posts as small boxes, radius r, from z0 up h. */
function railing(p: Part, r: number, z0: number, h: number, posts: number, rails: number[], seg: number, w = 0.05) {
  for (const zr of rails) lathe(p, [[r - w, z0 + zr - w], [r + w, z0 + zr - w], [r + w, z0 + zr + w], [r - w, z0 + zr + w], [r - w, z0 + zr - w]], seg)
  for (let i = 0; i < posts; i++) bracket(p, (i / posts) * 2 * Math.PI + 0.1, r - w, r + w, z0 + h, z0, z0, w * 0.8)
}

/** A flat panel on the tower facing compass azimuth az, at radius r, outline (s, z). */
function onTower(p: Part, az: number, r: number, pts: [number, number][]) {
  const c: [number, number] = [Math.sin(az * D2R), Math.cos(az * D2R)], t: [number, number] = [c[1], -c[0]]
  const ring = pts.map(([s, z]) => [c[0] * r + t[0] * s, c[1] * r + t[1] * s, z] as V3)
  const n: V3 = [c[0], c[1], 0]
  for (let i = 1; i + 1 < ring.length; i++) p.tri(ring[0], ring[i], ring[i + 1], undefined, undefined, undefined, [n, n, n])
}

/** The same panel with a back 5 mm behind it: a flat panel's ends stand off the round shaft and show from the side. */
function onTower2(p: Part, az: number, r: number, pts: [number, number][]) {
  onTower(p, az, r, pts)
  onTower(p, az + 180, -(r - 0.005), pts.map(([s, z]) => [-s, z] as [number, number]).reverse())
}

/** An axis-aligned box. */
function box(p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number) {
  const q = (a: V3, b: V3, c: V3, d: V3, n: V3) => { p.tri(a, b, c, undefined, undefined, undefined, [n, n, n]); p.tri(a, c, d, undefined, undefined, undefined, [n, n, n]) }
  q([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1])
  q([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0])
  q([x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [0, 1, 0])
  q([x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [-1, 0, 0])
  q([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [1, 0, 0])
}

// heights over the pier head's walkway (see the header)
const PL = 1.65 // plinth top
const S1 = 6.2, G1 = 6.64, G1T = 7.0 // green shaft top, gallery 1 deck
const S2 = 9.85, G2 = 10.25, G2T = 10.55 // white shaft top, gallery 2 deck
const LG0 = 11.92, LG1 = 12.93, DOME = 14.1

function build(detail: boolean): Layer[] {
  const green = new Part(), white = new Part(), concrete = new Part(), glass = new Part(), dark = new Part()
  const N = detail ? 32 : 20

  // ------------------------------------------------------------ plinth and stair
  lathe(concrete, [[2.2, 0], [2.2, PL], [0, PL]], N)
  {
    // ten steps down to the walkway, south of the plinth (OSM way/205192331)
    const steps = 10, rise = PL / steps, tread = 0.28, hw = 1.0
    for (let i = 0; i < steps; i++) {
      const y1 = -1.9 - i * tread, y0 = y1 - tread
      box(concrete, -hw, i === steps - 1 ? y0 : y0, hw, y1, 0, PL - i * rise)
    }
    if (detail) for (const sx of [-1, 1]) {
      // handrails
      for (const y of [-2.0, -3.4, -4.6]) box(dark, sx * hw - 0.03, y - 0.03, sx * hw + 0.03, y + 0.03, PL - ((-1.9 - y) / tread) * rise, PL - ((-1.9 - y) / tread) * rise + 1.0)
    }
  }

  // ------------------------------------------------------------ green shaft and gallery 1
  lathe(green, [[1.66, PL], [1.66, PL + 0.15], [1.37, S1]], N)
  lathe(green, [[1.37, S1], [2.0, 6.45], [2.4, G1 - 0.05], [2.4, G1T], [0, G1T]], N)
  if (detail) {
    for (let i = 0; i < 12; i++) bracket(green, (i / 12) * 2 * Math.PI + 0.13, 1.3, 2.35, G1 - 0.05, 5.6, 6.5, 0.05)
    // the shaft's plate seams
    for (const z of [3.9, 5.1]) { const r = 1.66 - ((z - PL) / (S1 - PL)) * 0.29; lathe(green, [[r, z], [r + 0.03, z], [r + 0.03, z + 0.06], [r, z + 0.06]], N) }
  }
  railing(white, 2.33, G1T, 1.05, detail ? 24 : 10, detail ? [1.03, 0.55, 0.1] : [1.03], N, detail ? 0.04 : 0.06)

  // the door (south) and its plate
  const rAt = (z: number) => 1.66 - ((z - PL) / (S1 - PL)) * 0.29 + 0.03
  onTower2(green, 180, rAt(2.6) + 0.02, [[-0.45, PL + 0.1], [0.45, PL + 0.1], [0.45, PL + 2.0], [-0.45, PL + 2.0]])
  if (detail) {
    onTower2(dark, 180, rAt(2.6) + 0.05, [[-0.47, PL + 0.08], [-0.42, PL + 0.08], [-0.42, PL + 2.02], [-0.47, PL + 2.02]])
    onTower2(dark, 180, rAt(2.6) + 0.05, [[0.42, PL + 0.08], [0.47, PL + 0.08], [0.47, PL + 2.02], [0.42, PL + 2.02]])
    onTower2(white, 180, rAt(3.9) + 0.04, [[-0.22, PL + 2.25], [0.22, PL + 2.25], [0.22, PL + 2.55], [-0.22, PL + 2.55]])
  }

  // ------------------------------------------------------------ white shaft and gallery 2
  lathe(white, [[1.37, G1T], [1.37, S2]], N)
  lathe(white, [[1.37, S2], [1.7, 10.05], [1.94, G2 - 0.03], [1.94, G2T], [1.2, G2T]], N)
  if (detail) {
    for (let i = 0; i < 10; i++) bracket(white, (i / 10) * 2 * Math.PI + 0.3, 1.3, 1.9, G2 - 0.03, 9.3, 10.1, 0.05)
    // the hatch on the white shaft (south)
    onTower2(white, 180, 1.4, [[-0.3, 8.2], [0.3, 8.2], [0.3, 9.2], [-0.3, 9.2]])
    onTower2(dark, 180, 1.42, [[-0.32, 9.2], [0.32, 9.2], [0.32, 9.24], [-0.32, 9.24]])
  }
  railing(green, 1.88, G2T, 1.0, detail ? 20 : 8, detail ? [0.98, 0.5] : [0.98], N, detail ? 0.04 : 0.06)
  // the two lamp arms, east and west
  for (const sx of [-1, 1]) {
    box(green, sx > 0 ? 1.8 : -2.75, -0.06, sx > 0 ? 2.75 : -1.8, 0.06, 11.0, 11.12)
    if (detail) box(green, sx > 0 ? 1.8 : -2.4, -0.04, sx > 0 ? 2.4 : -1.8, 0.04, 10.6, 11.0)
    box(dark, sx * 2.75 - 0.12, -0.12, sx * 2.75 + 0.12, 0.12, 10.95, 11.2)
  }

  // ------------------------------------------------------------ lantern and dome
  lathe(green, [[1.2, G2T], [1.2, LG0]], N)
  {
    const n = 12, r = 1.16, hw = r * Math.tan(Math.PI / n)
    for (let i = 0; i < n; i++) onTower(glass, (i + 0.5) * (360 / n), r, [[-hw, LG0], [hw, LG0], [hw, LG1], [-hw, LG1]])
    for (let i = 0; i < n; i += detail ? 1 : 2) bracket(green, (i / n) * 2 * Math.PI, r - 0.05, r + 0.05, LG1, LG0, LG0, detail ? 0.04 : 0.06)
    // the floor and the roof ring inside the panes
    lathe(green, [[1.2, LG0], [r, LG0]], N)
  }
  lathe(green, [[1.16, LG1], [1.32, LG1], [1.32, LG1 + 0.12], [1.3, LG1 + 0.12]], N) // closed up to the dome's foot
  const nd = detail ? 8 : 6
  const D: RZ[] = Array.from({ length: nd }, (_, i) => { const t = (i / (nd - 1)) * (Math.PI / 2); return [1.3 * Math.cos(t), LG1 + 0.12 + (DOME - 0.12 - LG1 - 0.12) * Math.sin(t)] as RZ })
  lathe(green, D, N)
  lathe(green, [[0.22, DOME - 0.15], [0.22, DOME], [0, DOME + 0.05]], 8)
  // mast with the vane and the antenna
  lathe(dark, [[0.04, DOME], [0.03, DOME + 0.95], [0, DOME + 1.0]], 6)
  onTower(dark, 90, 0.01, [[0.03, DOME + 0.55], [0.6, DOME + 0.6], [0.6, DOME + 0.78], [0.03, DOME + 0.83]])
  onTower(dark, 270, 0.01, [[-0.6, DOME + 0.6], [-0.03, DOME + 0.55], [-0.03, DOME + 0.83], [-0.6, DOME + 0.78]])
  if (detail) for (const az of [0, 90]) {
    onTower(dark, az, 0.01, [[-0.35, DOME + 0.35], [0.35, DOME + 0.35], [0.35, DOME + 0.39], [-0.35, DOME + 0.39]])
    onTower(dark, az + 180, 0.01, [[-0.35, DOME + 0.35], [0.35, DOME + 0.35], [0.35, DOME + 0.39], [-0.35, DOME + 0.39]])
  }

  // floodlit at night (Ubahnverleih's night photo): the shafts and galleries, the lantern glows green
  const flood = (p: V3, n: V3) => (n[2] > 0.7 ? 0.3 : 0.9)
  return [
    { part: green, material: { ...finish('westmole-green', 0x2f9a55), floodlight: flood } },
    { part: white, material: { ...finish('westmole-white', 0xf1f1ec), floodlight: flood } },
    { part: concrete, material: finish('westmole-concrete', 0xb9b6ae) },
    { part: glass, material: finish('neon-westmole-light', 0x4f957d, 0.35) },
    { part: dark, material: finish('westmole-dark', 0x4a4f57) },
  ]
}

await saveLods('rostock-westmole-leuchtfeuer', 'Molenfeuer Westmole', build(false), build(true), {
  frame: 'x east, y north, z up; metres; bearing 0; origin on the pier head at the anchor',
  anchor: [54.186812, 12.087256],
  bearing: 0,
})
