/**
 * Wasserturm Neumühle, Schwerin (Am Wasserturm): the brick-Gothic water
 * tower inscribed "Erbauet 1880" (other sources: built 1889, in service
 * 1890; unresolved), by the Berlin architect
 * Henry Gill, built by Carl Benduhn, on the highest natural ground of the
 * city. A round brick shaft on a polygonal fieldstone base, with four flat
 * full-height bays (Risalite) at the diagonals; the one to the south-east
 * holds the door in a brick portal, a relief, three pointed windows, the
 * inscription and a frieze of blind lancets. Over the shaft a gallery ring
 * on little arches marks where the Intze tank starts: it is round between
 * the bays, on grey brackets, and runs straight across each bay on
 * pilasters. Above it stands the tank storey with an oculus in each bay and
 * pointed windows between them, then a battlemented parapet, its slotted
 * merlons standing before a yellow brick wall, round a flat deck with a
 * hatch house. Each bay rises through it into a stepped gable whose narrow
 * middle pinnacle is pierced by two open lancets.
 * Original procedural geometry, CC0-1.0.
 *   bun generators/schwerin-wasserturm-neumuehle.ts
 * Writes models/schwerin-wasserturm-neumuehle.glb (Low) and
 * models/schwerin-wasserturm-neumuehle.detail.glb (High).
 *
 * Frame: x east, y north, z up, metres, bearing 316: the model's -y (the
 * door bay) faces true 136 (south-east); the four bays face the model's
 * axes. Origin = area centroid of OSM way/91610780, 11.3733522 E,
 * 53.6316835 N. y = 0 is the lowest ground under the footprint, on the
 * west side; the door sill is at 0.55 and the grass mound against the
 * north-east (model east) side rises to about 2.4, so the base there runs
 * into it. Elevation 0.
 *
 * Sources
 * - OSM way/91610780 (outline, an octagon 9.7 m across: too small;
 *   height 22.5) and its building:parts 219021710 (brick ring 15-16 m),
 *   219021711 (stone base, 2 m), 219021712 (brick from 2 m).
 * - Published: de.wikipedia "Wasserturm Schwerin-Neumühle": height 22.5 m,
 *   diameter 11.50 m, Intze tank 2 x 175 m3, polygonal fieldstone base,
 *   pointed windows, blind niches, round-arch frieze at the tank, crown of
 *   battlements; renovated 1990-91, 2000 and 2003.
 * - © GeoBasis-DE/M-V: DOM1 1 m surface model (WCS
 *   https://www.geodaten-mv.de/dienste/dom_wcs), DGM1 bare earth (WCS
 *   https://www.geodaten-mv.de/dienste/dgm_wcs) and the 20 cm digital
 *   orthophoto (WMS https://www.geodaten-mv.de/dienste/adv_dop). The DOM
 *   shows the round crown, the deck at 19.3, the rim at about 20.0 and four
 *   high points at the diagonals (the gables, read low in 1 m cells), which
 *   fix the bays' directions; the orthophoto shows the round plan, the
 *   deck and the mound to the north-east.
 * - Photos (Wikimedia Commons), all of the south-east (door) side:
 *   w1 "Schwerin Neumuehle Wasserturm-01.jpg", Radler59, CC BY-SA 4.0 (2021)
 *   w2 "Schwerin Neumuehle Wasserturm.jpg", Oberlausitzerin64, CC BY-SA 4.0 (2016)
 *   w6 "Wasserturm Schwerin Neumuehle-2.jpg", Backslash, CC BY-SA 3.0 (2009,
 *      square on: the main scale, 74 px/m)
 *   w7 "Wasserturm Schwerin Neumuehle.jpg", Niteshift, CC BY 2.5 (2007)
 *   w3 "Wasserturm Neumühle Sockel.jpg", Niteshift, CC BY-SA 3.0 (the base)
 *   w5 "Wasserturm Schwerin Neumuehle c.jpg", Niteshift, public domain
 *      (the deck, parapet and a pierced merlon)
 *
 * Published: total height 22.5 (to the pinnacles), diameter 11.5 (the bays
 * at the foot of the shaft are 11.2 apart here, the gallery ring 12.4).
 * Measured (DOM, model z = DOM - 85.3): deck 19.3, hatch house 21.3.
 * From w6 (scaled to the total height, corrected for the view from below):
 * fieldstone to 3.3, cornice 11.75-12.3, gallery arches springing at 13.2,
 * gallery top 14.8, frieze 17.0, foot of the merlons 18.05, merlons 19.9
 * (coping 20.1), gable shoulders 20.1 (20.55), pinnacles 22.1 (22.5); bays 4.9 wide.
 * Counted: 6 blind lancets over the inscription, 5 gallery arches across a
 * bay, 3 merlons between bays, 2 slots in each.
 * Estimated: the radii of the round parts, from the photos' proportions.
 * Invented / unphotographed: the north-east, north-west and south-west
 * bays (model east, north and west) copy the door bay without the door,
 * relief and inscription; the round parts behind repeat those seen beside
 * the door bay. No licensed photo shows those sides.
 * Left out: the radio mast on the deck, railings, the stair up the mound,
 * the lettering.
 * Colours from the sunlit photos: warm red brick 0x9e5a43, dark green glazed
 * brick in bands and hoods and the green door 0x3f4c43, grey fieldstone base
 * and gallery brackets 0x8e8a84, light stone for thin copings and panels 0xcdc6b8, yellow brick
 * in the blind lancets 0xd8bf86.
 * Night: windows glow. No floodlighting in the licensed evidence.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { makeKit, writeModel, face, poly, type XY, type Face } from './schwerin-staatstheater'

// ===== Levels and radii ======================================================
const BASE = 3.3, R_BASE = 5.75, D_BASE = 5.95 // fieldstone base: round part, bays
const R_SHAFT = 5.45, D_LOW = 5.6 // brick shaft and the lower bays' faces
const COR0 = 11.75, COR1 = 12.3 // the cornice under the gallery
const SPR = 13.2, GAL1 = 14.8, R_GAL = 6.2 // gallery: arch springing, top, corner radius
const R_TANK = 5.3, D_UP = 5.5 // tank storey and the upper bays' faces
const FRZ = 17.0, R_PAR = 5.45, SILL_P = 18.05 // frieze, parapet wall, foot of the merlons
const R_YEL = 5.2, YEL1 = 19.7, R_IN = 4.9, DECK = 19.3 // yellow wall behind the merlons, deck
const MER1 = 19.9, MER_CAP = 20.1, R_MER = 5.5
const SHOULDER = 20.1, SH_CAP = 20.55, PIN = 22.1, PIN_CAP = 22.5 // gables
const HALF = 2.45, PIN_H = 0.92 // half widths of a bay and of its middle pinnacle
const SILL = 0.55 // the door sill (map terrain in front of the door)

/** A face through c facing dir, s running from c itself. */
const centred = (c: XY, dir: XY): Face => face(c, [c[0] - dir[1], c[1] + dir[0]])
const rad = (deg: number) => (deg * Math.PI) / 180
/** Corners of the round parts in one quadrant: the facets are centred on the windows (45 and 45 +- 8.5 deg); between quadrants a chord runs hidden inside the bay. */
const QUAD = [22, 32.25, 40.75, 49.25, 57.75, 68]
const RING = [0, 90, 180, 270].flatMap((q: number) => QUAD.map((a: number) => rad(q + a)))
const FACET = Math.cos(rad(4.25)) // a window facet's distance at its centre, over its radius

export function buildTower(detail: boolean) {
  const K = makeKit(detail)
  const brick = new Part(), glazed = new Part(), field = new Part(), light = new Part(), yellow = new Part(), win = new Part()
  /** A face at compass angle a (degrees from +x, counter-clockwise) at distance d; s runs from its centre. */
  const at = (aDeg: number, d: number): Face => {
    const dir: XY = [Math.cos(rad(aDeg)), Math.sin(rad(aDeg))]
    return centred([dir[0] * d, dir[1] * d], dir)
  }
  /** Outline of a pointed (equilateral) head over w at c, from the right springing over the apex to the left one. */
  const pointed = (c: number, w: number, spring: number, n = detail ? 5 : 2): XY[] => {
    const pts: XY[] = []
    for (let i = 0; i <= n; i++) pts.push([c - w / 2 + w * Math.cos((Math.PI / 3) * (i / n)), spring + w * Math.sin((Math.PI / 3) * (i / n))])
    for (let i = n - 1; i >= 0; i--) pts.push([c + w / 2 - w * Math.cos((Math.PI / 3) * (i / n)), spring + w * Math.sin((Math.PI / 3) * (i / n))])
    return pts
  }
  /** Outline of a flat segmental head, rise h. */
  const segmental = (c: number, w: number, spring: number, h: number, n = detail ? 6 : 4): XY[] => {
    const r = (w * w / 4 + h * h) / (2 * h), a = Math.asin(w / 2 / r)
    return Array.from({ length: n + 1 }, (_: unknown, i: number): XY => { const t = a - (2 * a * i) / n; return [c + r * Math.sin(t), spring + h - r + r * Math.cos(t)] })
  }
  const pane = (part: Part, F: Face, c: number, w: number, h0: number, head: XY[], d = 0.07) =>
    poly(part, [F.P(c - w / 2, h0, d), F.P(c + w / 2, h0, d), ...head.map(([s, h]: XY) => F.P(s, h, d))], F.N)
  const lancet = (part: Part, F: Face, c: number, w: number, h0: number, spring: number, d = 0.07) => pane(part, F, c, w, h0, pointed(c, w, spring), d)
  /** A band of dark brick round a head: `inner` its lower outline, b wide, d proud. */
  const hood = (F: Face, inner: XY[], c: number, spring: number, b: number, d = 0.13, part = glazed) => {
    const m = spring - 0.05, out = inner.map(([s, h]: XY): XY => { const l = Math.hypot(s - c, h - m) || 1; return [s + ((s - c) / l) * b, h + ((h - m) / l) * b] })
    for (let i = 0; i < inner.length - 1; i++) {
      const p = inner[i], q = inner[i + 1], P = out[i], Q = out[i + 1]
      poly(part, [p, P, Q, q].map(([s, h]: XY) => F.P(s, h, d)), F.N)
      const o = (u: XY, v: XY, g: number, e: number) => {
        const n: V3 = [(v[1] - u[1]) * F.t[0] * g, (v[1] - u[1]) * F.t[1] * g, -(v[0] - u[0]) * g]
        poly(part, [F.P(u[0], u[1], 0), F.P(v[0], v[1], 0), F.P(v[0], v[1], e), F.P(u[0], u[1], e)], n)
      }
      o(P, Q, 1, d); o(p, q, -1, d)
    }
    for (const i of [0, inner.length - 1]) poly(part, [F.P(...inner[i], 0), F.P(...out[i], 0), F.P(...out[i], d), F.P(...inner[i], d)], [0, 0, -1])
  }
  /** A wall s0..s1, z0..z1, d0..d1 pierced by a pointed opening w wide at c from z0 up. */
  const pierced = (part: Part, F: Face, s0: number, s1: number, c: number, w: number, z0: number, spring: number, z1: number, d0: number, d1: number) => {
    const head = pointed(c, w, spring)
    const cut: XY[] = [[c + w / 2, z0], ...head, [c - w / 2, z0]]
    const ring: XY[] = [[s0, z0], [c - w / 2, z0], ...[...head].reverse(), [c + w / 2, z0], [s1, z0], [s1, z1], [s0, z1]]
    K.fpoly(part, F, ring, d1, 1)
    K.fpoly(part, F, ring, d0, -1)
    for (let i = 0; i < cut.length - 1; i++) {
      const [u, v] = [cut[i], cut[i + 1]]
      poly(part, [F.P(u[0], u[1], d0), F.P(v[0], v[1], d0), F.P(v[0], v[1], d1), F.P(u[0], u[1], d1)], [-(v[1] - u[1]) * F.t[0], -(v[1] - u[1]) * F.t[1], v[0] - u[0]])
    }
  }
  /** A turned surface over the ring's corners: profile [r, z] bottom to top, faces out of the axis. */
  const turn = (part: Part, prof: [number, number][]) => {
    const n = RING.length
    for (let k = 0; k < prof.length - 1; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
      const P = (r: number, z: number, i: number): V3 => [r * Math.cos(RING[i % n]), r * Math.sin(RING[i % n]), z]
      for (let i = 0; i < n; i++) {
        const A = P(1, 0, i), B = P(1, 0, i + 1), l = Math.hypot(A[0] + B[0], A[1] + B[1])
        const out: V3 = [((A[0] + B[0]) / l) * (z1 - z0), ((A[1] + B[1]) / l) * (z1 - z0), -(r1 - r0)]
        if (r1 < 1e-6) poly(part, [P(r0, z0, i), P(r0, z0, i + 1), P(0, z1, i)], out)
        else poly(part, [P(r0, z0, i), P(r0, z0, i + 1), P(r1, z1, i + 1), P(r1, z1, i)], out)
      }
    }
  }

  // ===== The round parts ======================================================
  turn(field, [[R_BASE, 0], [R_BASE, BASE], [R_BASE + 0.12, BASE], [R_BASE + 0.12, BASE + 0.12], [R_SHAFT - 0.05, BASE + 0.35]])
  turn(brick, [[R_SHAFT, BASE + 0.3], [R_SHAFT, COR0]])
  turn(brick, [[R_SHAFT, COR0], [R_SHAFT + 0.25, COR0 + 0.2], [R_SHAFT + 0.25, COR0 + 0.3]])
  turn(glazed, [[R_SHAFT + 0.25, COR0 + 0.3], [R_SHAFT, COR1]])
  turn(brick, [[R_SHAFT, COR1], [R_SHAFT, SPR + 0.55]])
  turn(brick, [[R_TANK, GAL1 - 0.1], [R_TANK, FRZ], [R_PAR, FRZ], [R_PAR, FRZ + 0.55]])
  turn(glazed, [[R_PAR, FRZ + 0.55], [R_PAR + 0.12, FRZ + 0.62], [R_PAR + 0.12, FRZ + 0.75], [R_PAR, FRZ + 0.85]])
  turn(brick, [[R_PAR, FRZ + 0.85], [R_PAR, SILL_P - 0.1]])
  turn(glazed, [[R_PAR, SILL_P - 0.1], [R_YEL, SILL_P + 0.1]]) // glazed slopes at the foot of the crenels
  turn(yellow, [[R_YEL, SILL_P + 0.1], [R_YEL, YEL1]])
  turn(light, [[R_YEL + 0.06, YEL1], [R_YEL + 0.06, YEL1 + 0.12], [R_IN, YEL1 + 0.12]])
  turn(light, [[R_YEL, YEL1], [R_YEL + 0.06, YEL1]])
  turn(yellow, [[R_IN, YEL1 + 0.12], [R_IN, DECK]])
  turn(field, [[R_IN, DECK], [0, DECK]]) // the deck, weathered grey
  // the hatch house on the deck (orthophoto; 21.3 in the surface model)
  K.fbox(field, at(270, 1.1), -0.9, 0.9, DECK, 21.2, -1.8, 0, 'b')
  K.fbox(light, at(270, 1.1), -0.98, 0.98, 21.2, 21.32, -1.88, 0.08)

  // ===== Gallery: an arcade round the tank, flat across the bays ==============
  {
    const a0 = (Math.asin(HALF / R_GAL) * 180) / Math.PI, n = 5
    const arch = (F: Face, W: number, depth: number, e0 = 0, e1 = 0) => { // e0, e1: how far the coping runs on at its ends
      K.archHead(brick, F, 0, W * 0.74, W, SPR, GAL1 - 0.12, -depth, 0, detail ? 8 : 4)
      K.fbox(glazed, F, -W / 2 - e0, W / 2 + e1, GAL1 - 0.12, GAL1, -depth, 0.07, 'k')
      if (detail) {
        const w = W * 0.74, ring = Array.from({ length: 9 }, (_: unknown, i: number): XY => [(w / 2) * Math.cos((Math.PI * i) / 8), SPR + (w / 2) * Math.sin((Math.PI * i) / 8)])
        hood(F, ring, 0, SPR, 0.1, 0.07)
      }
      for (const s of detail ? [-0.25, 0.25] : [0]) K.fbox(glazed, F, s * W - 0.06, s * W + 0.06, 13.9, GAL1 - 0.2, 0, 0.07, 'k')
    }
    for (const q of [0, 90, 180, 270]) {
      const step = (90 - 2 * a0) / n
      for (let i = 0; i < n; i++) arch(at(q + a0 + step * (i + 0.5), R_GAL * Math.cos(rad(step / 2))), 2 * R_GAL * Math.sin(rad(step / 2)), 0.95)
      // concrete brackets under the round part, between the arches
      for (let i = 0; i <= n; i++) {
        const F = at(q + a0 + step * i + (i === 0 ? 1.6 : i === n ? -1.6 : 0), 0), hw = 0.17
        const pr: XY[] = [[5.3, SPR], [6.17, SPR], [6.17, SPR - 0.2]]
        for (const t of detail ? [20, 45, 70] : [45]) pr.push([5.42 + 0.72 * Math.cos(rad(t)), SPR - 0.2 - 0.65 * Math.sin(rad(t))])
        pr.push([5.3, SPR - 0.85])
        for (const g of [-1, 1]) poly(field, pr.map(([d, z]: XY) => F.P(g * hw, z, d)), [F.t[0] * g, F.t[1] * g, 0])
        for (let k = 0; k < pr.length - 1; k++) {
          const [u, v] = [pr[k], pr[k + 1]], m: XY = [v[1] - u[1], -(v[0] - u[0])] // out of the profile (listed clockwise)
          poly(field, [F.P(-hw, u[1], u[0]), F.P(hw, u[1], u[0]), F.P(hw, v[1], v[0]), F.P(-hw, v[1], v[0])], [-m[0] * F.N[0], -m[0] * F.N[1], -m[1]])
        }
      }
      // the bay's part: five arches on brick pilasters, in the bay's plane
      const d = R_GAL * Math.cos(rad(a0)), W = (2 * HALF) / n, dir = at(q, d)
      for (let i = 0; i < n; i++) {
        const o = -HALF + W * (i + 0.5), F = centred([dir.a[0] + dir.t[0] * o, dir.a[1] + dir.t[1] * o], dir.o)
        arch(F, W, 0.4, i === 0 ? 0.04 : 0, i === n - 1 ? 0.04 : 0)
      }
      for (let i = 0; i <= n; i++) {
        const s = Math.min(Math.max(-HALF + W * i, -HALF + 0.12), HALF - 0.12)
        K.fbox(brick, dir, s - 0.12, s + 0.12, COR1 - 0.1, SPR, -0.3, -0.01, 'ktb')
      }
      for (let i = 0; i < n; i++) K.fbox(yellow, dir, -HALF + W * (i + 0.5) - 0.3, -HALF + W * (i + 0.5) + 0.3, SPR - 0.05, SPR + 0.2, -0.3, -0.12, 'k')
    }
    // the gallery's flat top between the arcade and the tank storey
    turn(brick, [[R_GAL - 0.35, GAL1 - 0.1], [R_TANK - 0.1, GAL1 - 0.1]])
  }

  // ===== The four bays =========================================================
  const bay = (aDeg: number, door: boolean) => {
    const F = at(aDeg, D_LOW), back = -(D_LOW - 4.6)
    // the fieldstone foot: whole under three bays, two piers beside the door
    const B = at(aDeg, D_BASE), bw = HALF + 0.2
    for (const [s0, s1] of (door ? [[-bw, -1.6], [1.6, bw]] : [[-bw, bw]]) as [number, number][]) {
      K.fbox(field, B, s0, s1, 0, BASE, -1.3, 0, 'kb')
      K.fbox(field, B, s0 - (s0 === -bw ? 0.1 : 0), s1 + (s1 === bw ? 0.1 : 0), BASE, BASE + 0.25, -1.3, 0.1, 'k')
    }
    // lower bay: brick, its field framed by lisenes, to the glazed cornice
    K.fbox(brick, F, -HALF, HALF, door ? 0 : BASE + 0.1, COR0 + 0.3, back, 0, 'kb')
    for (const g of [-1, 1]) K.fbox(brick, F, g < 0 ? -HALF : HALF - 0.57, g < 0 ? -HALF + 0.57 : HALF, BASE + 0.25, COR0, 0, 0.12, 'kb')
    K.fbox(brick, F, -HALF + 0.57, HALF - 0.57, 11.35, COR0, 0, 0.12, 'klr')
    K.fbox(brick, F, -HALF - 0.12, HALF + 0.12, COR0, COR0 + 0.3, back, 0.26, 'k')
    {
      const s = HALF + 0.12, P = F.P, z0 = COR0 + 0.3
      poly(glazed, [P(-s, z0, 0.26), P(s, z0, 0.26), P(HALF, COR1, -0.12), P(-HALF, COR1, -0.12)], [F.N[0], F.N[1], 1])
      for (const g of [-1, 1]) poly(glazed, [P(g * s, z0, 0.26), P(g * s, z0, back), P(g * HALF, COR1, back), P(g * HALF, COR1, -0.12)], [F.t[0] * g, F.t[1] * g, 0.3])
    }
    if (door) {
      const D = at(aDeg, D_LOW + 0.16) // the brick portal between the stone piers
      K.fbox(brick, D, -1.6, 1.6, 0, 4.1, -0.3, 0, 'kb')
      const head = segmental(0, 1.4, 2.72, 0.32)
      pane(glazed, D, 0, 1.4, SILL, head)
      hood(D, head, 0, 2.0, 0.3, 0.13)
      K.fbox(light, D, -0.85, 0.85, 0, SILL, 0, 0.32, 'kb') // the step
      for (const g of [-1, 1]) {
        K.fbox(field, D, g < 0 ? -1.6 : 0.85, g < 0 ? -0.85 : 1.6, 0, 1.0, 0, 0.14, 'kb')
        K.fbox(yellow, D, g * 1.25 - 0.07, g * 1.25 + 0.07, 1.25, 3.85, 0, 0.07, 'k')
        K.fbox(glazed, D, g * 1.23 - 0.37, g * 1.23 + 0.37, 4.1, 4.55, -0.2, 0.08, 'k')
        if (detail) {
          // the leaves' glazed upper panels and the frame between them
          pane(win, D, g * 0.34, 0.46, 1.75, [[g * 0.34 + 0.23, 2.72], [g * 0.34 - 0.23, 2.72]], 0.13)
          K.fbox(glazed, D, g * 0.34 - 0.23, g * 0.34 + 0.23, 0.75, 1.5, 0.07, 0.12, 'k')
        }
      }
      K.fbox(light, F, -0.43, 0.43, 3.95, 4.62, 0, 0.24, 'kb') // the relief
      K.fbox(glazed, F, -0.58, 0.58, 4.75, 5.18, 0, 0.16, 'k')
      K.fbox(light, F, -1.63, 1.63, 8.39, 9.2, 0, 0.09, 'k') // the inscription panel
      if (detail) K.fbox(light, F, -1.45, 1.45, 8.53, 9.06, 0.09, 0.13, 'k')
    }
    // three pointed windows over a glazed band
    K.fbox(glazed, F, -HALF + 0.57, HALF - 0.57, 5.42, 5.62, 0, 0.1, 'k')
    for (const [c, w, sp] of [[0, 0.52, 7.2], [-0.92, 0.4, 6.92], [0.92, 0.4, 6.92]] as V3[]) {
      lancet(win, F, c, w, 5.9, sp)
      K.fbox(glazed, F, c - w / 2 - 0.05, c + w / 2 + 0.05, 5.78, 5.9, 0, 0.12, 'k')
      if (detail) hood(F, pointed(c, w, sp), c, sp, 0.16)
    }
    // six blind lancets in yellow brick
    for (let k = 0; k < 6; k++) {
      const c = (k - 2.5) * 0.62
      lancet(yellow, F, c, 0.3, 9.9, 10.85)
      if (detail) {
        hood(F, pointed(c, 0.3, 10.85), c, 10.85, 0.1)
        if (k < 5) { K.fbox(brick, F, c + 0.2, c + 0.42, 9.75, 10.8, 0, 0.13, 'k'); K.fbox(glazed, F, c + 0.24, c + 0.38, 9.6, 9.75, 0, 0.1, 'k') }
      }
    }

    // upper bay: a flat wall, stepped at the top, its middle pierced
    const G = at(aDeg, D_UP), T = 0.62
    K.fbox(brick, G, -HALF, HALF, COR1 - 0.2, 18.2, -1.0, 0, 'ktb')
    for (const g of [-1, 1]) {
      const [s0, s1] = g < 0 ? [-HALF, -PIN_H] : [PIN_H, HALF]
      K.fbox(brick, G, s0, s1, 18.2, SHOULDER, -T, 0, g < 0 ? 'rtb' : 'ltb')
      K.fbox(light, G, g < 0 ? s0 - 0.08 : s0, g < 0 ? s1 : s1 + 0.08, SHOULDER, SH_CAP, -T - 0.08, 0.08, '')
    }
    const Z = 19.45, pr = 0.13 // sill of the open lancets; the pinnacle stands proud of the bay
    K.fbox(brick, G, -PIN_H, PIN_H, 17.3, Z, -T, pr, '')
    for (const g of [-1, 1]) {
      pierced(brick, G, g < 0 ? -PIN_H : 0, g < 0 ? 0 : PIN_H, g * 0.4, 0.34, Z, 20.9, PIN, -T, pr)
      const s = g * PIN_H
      poly(brick, [G.P(s, Z, -T), G.P(s, Z, pr), G.P(s, PIN, pr), G.P(s, PIN, -T)], [G.t[0] * g, G.t[1] * g, 0])
      K.fbox(glazed, G, g * 0.4 - 0.22, g * 0.4 + 0.22, Z - 0.12, Z, pr, pr + 0.1, 'k')
      // the closed yellow pair under them
      const Y = at(aDeg, D_UP + pr)
      lancet(yellow, Y, g * 0.4, 0.42, 17.42, 18.4)
      if (detail) { hood(Y, pointed(g * 0.4, 0.34, 20.9), g * 0.4, 20.9, 0.14); hood(Y, pointed(g * 0.4, 0.42, 18.4), g * 0.4, 18.4, 0.12) }
      // tall blind lancets in pairs either side of the oculus, a rosette over each pair
      for (const h of [-0.2, 0.2]) lancet(yellow, G, g * 1.6 + h, 0.2, 15.1, 18.25)
      K.disc(glazed, G, g * 1.6, 18.85, 0.2, 0.07, detail ? 12 : 8)
      K.fbox(glazed, G, g * 1.6 - 0.4, g * 1.6 + 0.4, 14.95, 15.1, 0, 0.12, 'k')
      if (detail) hood(G, pointed(g * 1.6, 0.76, 18.85), g * 1.6, 18.85, 0.13)
    }
    if (detail) for (const s of [-0.8, 0, 0.8]) K.fbox(glazed, G, s - 0.1, s + 0.1, 17.1, 17.3, 0, 0.12, 'kt')
    K.fbox(light, G, -PIN_H - 0.06, PIN_H + 0.06, PIN, PIN_CAP, -T - 0.08, pr + 0.08, '')
    // the oculus in its brick ring
    K.disc(win, G, 0, 15.85, 0.62, 0.07, detail ? 16 : 10)
    K.discRing(brick, G, 0, 15.85, 0.62, 0.94, 0.14, detail ? 16 : 9, true)
  }
  bay(270, true) // model south: the door bay, true south-east
  bay(0, false)
  bay(90, false)
  bay(180, false)

  // ===== Windows on the round parts ===========================================
  for (const a of [45, 135, 225, 315]) {
    const F = at(a, R_SHAFT * FACET)
    // a tall window under a flat arch, on a glazed sill
    const head = segmental(0, 1.0, 6.25, 0.2)
    pane(win, F, 0, 1.0, 4.1, head)
    K.fbox(glazed, F, -0.6, 0.6, 3.75, 4.1, -0.05, 0.13, 'k')
    if (detail) {
      hood(F, head, 0, 5.3, 0.2)
      K.fbox(glazed, F, -0.05, 0.05, 4.1, 6.4, 0, 0.13, 'kb')
      for (const g of [-1, 1]) K.fbox(glazed, F, g < 0 ? -0.5 : 0.05, g < 0 ? -0.05 : 0.5, 5.55, 5.65, 0, 0.13, 'k')
    }
    // three pointed windows, one to a facet, over a glazed slope and a pale tile frieze
    for (const [da, w, sp] of [[0, 0.46, 9.45], [-8.5, 0.4, 9.0], [8.5, 0.4, 9.0]] as V3[]) {
      const G = at(a + da, R_SHAFT * FACET), hw = R_SHAFT * Math.sin(rad(4.25)) + 0.02
      lancet(win, G, 0, w, 8.27, sp)
      if (detail) hood(G, pointed(0, w, sp), 0, sp, 0.14)
      K.fbox(glazed, G, -hw, hw, 7.95, 8.2, 0, 0.13, 'k')
      K.fbox(light, G, -hw, hw, 7.77, 7.95, 0, 0.08, 'kt')
      if (detail) K.fbox(brick, G, -hw, hw, 10.75, 10.9, 0, 0.1, 'k')
    }
    // a small window in the base
    K.pane(win, at(a, R_BASE * FACET), 0, 0.75, 0.95, 2.28, 0.07)
    // the tank storey's pointed window stands on the gallery
    const T = at(a, R_TANK * FACET)
    lancet(win, T, 0, 1.15, GAL1, 15.15, 0.09)
    if (detail) {
      hood(T, pointed(0, 1.15, 15.15), 0, 15.15, 0.18, 0.15)
      K.fbox(glazed, T, -0.04, 0.04, GAL1, 16.05, 0, 0.15, 'kb')
    }

    // ===== Merlons, a pair of slots in each ====================================
    for (const da of [-12.5, 0, 12.5]) {
      const M = at(a + da, R_MER), dep = R_MER - R_YEL + 0.1, w = 0.42
      K.fbox(brick, M, -w, w, SILL_P - 0.1, MER1, -dep, 0, 'tb')
      K.fbox(light, M, -w - 0.05, w + 0.05, MER1, MER_CAP, -dep - 0.05, 0.07, '')
      for (const s of [-0.18, 0.18]) lancet(yellow, M, s, 0.17, SILL_P + 0.1, 19.4)
    }

    // ===== The frieze under the parapet: pointed drops =========================
    if (detail) for (let i = 0; i < 9; i++) {
      const D = at(a + ((i + 0.5) / 9 - 0.5) * 34, R_TANK * 0.985), o = R_PAR - R_TANK * 0.985 - 0.03
      K.fbox(brick, D, -0.09, 0.09, FRZ - 0.55, FRZ, 0, o, 'kt')
      K.fbox(yellow, at(a + ((i + 0.5) / 9 - 0.5) * 34 + 1.9, R_PAR * 0.997), -0.1, 0.1, FRZ + 0.12, FRZ + 0.42, 0, 0.07, 'k')
    }
  }

  return { brick, glazed, field, light, yellow, win }
}

if (import.meta.main) {
  const BRICK = finish('brick-red', 0x9e5a43)
  const GLAZED = finish('brick-glazed-green', 0x3f4c43)
  const FIELD = finish('fieldstone', 0x8e8a84)
  const LIGHT = finish('stone-light', 0xcdc6b8)
  const YELLOW = finish('brick-yellow', 0xd8bf86)
  for (const detail of [false, true]) {
    const m = buildTower(detail)
    writeModel(`models/schwerin-wasserturm-neumuehle${detail ? '.detail' : ''}.glb`, 'schwerin-wasserturm-neumuehle', [
      { part: m.brick, material: BRICK },
      { part: m.glazed, material: GLAZED },
      { part: m.field, material: FIELD },
      { part: m.light, material: LIGHT },
      { part: m.yellow, material: YELLOW },
      { part: m.win, material: PALETTE.window },
    ])
  }
}
