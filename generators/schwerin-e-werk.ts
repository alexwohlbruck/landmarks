/**
 * E-Werk Schwerin, Spieltordamm: the Städtisches Elektrizitätswerk of
 * 1904, a red-brick power station with cream plastered upper walls, now a
 * theatre and arts venue. Its front faces south-west across the street to
 * the Pfaffenteich: the machine hall's gable with three tall round-arched
 * windows under a raking gable edged with a corbel-arch frieze and a
 * central pier, a round corner turret with a tiled dome and a green copper
 * lantern on the left, a two-storey front wing and a gabled corner pavilion
 * beyond it, and on the right the square tower (brick below, plastered
 * above) with an octagonal stage, a tiled bell cap, a lantern and a spire,
 * beside the tall steep-roofed office block with its curved Dutch gable,
 * dormers and a ground-floor bay. Behind run the long machine hall, a lower
 * boiler-house aisle along its north-west side and lower office ranges and
 * an annex along the south-east.
 * Original procedural geometry, CC0-1.0.
 *   bun generators/schwerin-e-werk.ts
 * Writes models/schwerin-e-werk.glb (Low) and models/schwerin-e-werk.detail.glb (High).
 *
 * Frame: x across, y along the hall (bearing 40: model north points to
 * 40 deg, the street front faces 220 deg), z up, metres. Origin = area
 * centroid of OSM way/97670979, 11.4144658 E, 53.6363910 N. y = 0 is the
 * lowest map terrain under the footprint; model z = DGM/DOM height over
 * 37.5 m less 2.3. The street in front lies at about 0.8, the yard on the
 * south-east at 0.5, the north-west bank at 0.0-0.3.
 *
 * Sources
 * - OSM way/97670979 (outline, building=civic, amenity=theatre) and its
 *   building:parts 222943112 (turret), 222943113 / 222943131 (tower),
 *   222943114 (rest), 222943119 (hall gable), 222943120 (roof lantern),
 *   222943121 / 222943135 (office block), 222943125 (corner pavilion),
 *   222943128 (front wing), 222943136 (hall). The OSM heights (4-14 m) are
 *   too low; heights come from the DOM.
 * - © GeoBasis-DE/M-V: DOM1 1 m surface model, DGM1 bare earth, digital
 *   orthophoto. Read in the model frame (grid north 2.88 deg west of true).
 * - Photos (Wikimedia Commons):
 *   p4 "Historische E-Werk Schwerin.jpg", Silesia711, CC BY-SA 4.0 (front, key; tower 36 px/m)
 *   p1 "2023 Historisches E-Werk Schwerin.jpg", Bärwinkel, Klaus, CC BY-SA 4.0 (front and south-east side)
 *   p5 "Schwerin E Werk.jpg", Doris Antony, CC BY-SA 3.0 (front, close)
 *   p7 "Ex E-Werk Schwerin.jpg", Niteshift, CC BY 2.5 (front from the west)
 *   p3 "Städtisches Elektrizitätswerk Schwerin.JPG", Ashold, CC BY-SA 3.0 (north-west side)
 *   p2 "Schwerin - Städtisches Elektrizitätswerk - 20211121174340.jpeg", Jojoo64, CC BY-SA 4.0 (across the Pfaffenteich)
 *   p6 "E-Werk Schwerin (5407745529).jpg", Harald Hoyer, CC BY-SA 2.0 (night)
 *   p8 "Schwerin E-Werk Pfaffenteich Ziegelsee Blick vom Dom 2014-05-10 31.JPG", Niteshift, CC BY-SA 3.0 (roofs from the Dom)
 *
 * Measured (DOM, model z): hall ridge 14.2 at x = 4.3, eaves about 11;
 * tower cap and spire to 23.7 (photo: cornice 14.0, octagon to 16.6, skirt
 * 17.3, bell to 19.4, spire 24.1); office block ridge 19.4, Dutch gable
 * 19.6, eaves 11.0; lower office range 9.2-10.4; boiler aisle 8.2-9.7
 * (south) and 10.4-10.9 (north); west annex 10.2; front wing roof 10.0,
 * corner pavilion gable 11.6; turret lantern about 16.2; north-east annex 4.9.
 * From the photos: hall windows 2.1 m wide, sill 1.3, springing 6.4;
 * central pier to 14.4 with a gablet; round pier to 11.7.
 * Estimated: the office block's window rhythm on the south-east side, the
 * Dutch gable's outline, dormer sizes, the turret's dome profile.
 * Invented / plain: the north-east (rear) faces, the boiler aisle's
 * north-west windows (p3 shows tall arched windows there, partly hidden),
 * the lower office range and annex windows.
 * Left out: the separate service buildings (ways 97670994, 600469597), the
 * garden wall, signs, lamps and the stream.
 * Colours: red brick walls 0xa24b38, dark brown-red glazed tile roofs
 * 0x6e3a30 (darker than the brick, as every photo shows them; not the
 * batch's orange tile), cream plaster 0xe6d9bf, grey roofing on the hall and
 * aisles (orthophoto), copper green 0x6e9c86 on the turret lantern.
 * Night: windows glow (`window`).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { makeKit, writeModel, face, faceAt, poly, type XY, type Face } from './schwerin-staatstheater'

// ===== Levels (model z) ======================================================
const S = 0.8 // the street in front
// hall
const HX0 = -2.2, HX1 = 10.8, HY0 = -25.6, HY1 = 25.8, HXR = 4.3
const HE = 10.4, HR = 14.2
// tower
const TX0 = 10.8, TX1 = 14.9, TY0 = -24.9, TY1 = -20.8
const TC = 17.0, TCT = 17.4 // tower cornice
// office block
const OX0 = 10.8, OX1 = 18.7, OY0 = -24.9, OY1 = 4.0, OE = 12.4, OR = 19.6
// turret
const RX = -3.45, RY = -22.45, RR = 1.6, RT = 12.6

export function buildEWerk(detail: boolean) {
  const K = makeKit(detail)
  const brick = new Part(), plaster = new Part(), tile = new Part(), roof = new Part(), win = new Part(), copper = new Part()
  const ARC = detail ? 12 : 4

  const fE = (x: number, y0: number, y1: number) => face([x, y0], [x, y1])
  const fW = (x: number, y0: number, y1: number) => face([x, y1], [x, y0])
  const fS = (y: number, x0: number, x1: number) => face([x0, y], [x1, y])
  const fN = (y: number, x0: number, x1: number) => face([x1, y], [x0, y])

  /** A round-headed window; in detail a brick archivolt and a sill. */
  function arched(F: Face, s: number, w: number, sill: number, spring: number, d = 0.06, frame: Part | null = null) {
    K.archPane(win, F, s, w, sill, spring, d, ARC)
    if (frame) K.archBand(frame, F, s, w + 0.04, spring, 0.18, d + 0.06, detail ? 8 : 4)
    if (frame && detail) K.fbox(plaster, F, s - 0.08, s + 0.08, spring + w / 2 + 0.02, spring + w / 2 + 0.26, 0, d + 0.1, 'k')
    if (detail) {
      if (sill > 1.2) K.fbox(frame ?? brick, F, s - w / 2 - 0.1, s + w / 2 + 0.1, sill - 0.14, sill, 0, 0.12, 'k') // doors have none
      if (w > 1.2) {
        K.fbox(plaster, F, s - 0.05, s + 0.05, sill, spring + w / 2 - 0.05, d, d + 0.06, 'k')
        K.fbox(plaster, F, s - w / 2, s + w / 2, spring - 0.05, spring + 0.05, d, d + 0.06, 'k')
      }
    }
  }
  /** A square-headed window; in detail a brick frame on plaster. */
  function sq(F: Face, s: number, w: number, h0: number, h1: number, d = 0.06, frame = true) {
    K.pane(win, F, s, w, h0, h1, d)
    if (detail && frame) {
      K.fbox(brick, F, s - w / 2 - 0.16, s - w / 2 - 0.02, h0 - 0.12, h1 + 0.16, 0, d + 0.06, 'k')
      K.fbox(brick, F, s + w / 2 + 0.02, s + w / 2 + 0.16, h0 - 0.12, h1 + 0.16, 0, d + 0.06, 'k')
      K.fbox(brick, F, s - w / 2 - 0.02, s + w / 2 + 0.02, h1 + 0.02, h1 + 0.16, 0, d + 0.06, 'k')
      K.fbox(brick, F, s - w / 2 - 0.02, s + w / 2 + 0.02, h0 - 0.12, h0 - 0.02, 0, d + 0.06, 'k')
    }
  }
  /** A horizontal band on a face. */
  const bandF = (part: Part, F: Face, s0: number, s1: number, h0: number, h1: number, d = 0.1) => K.fbox(part, F, s0, s1, h0, h1, 0, d, 'k')
  /** Gable-roof slopes along y between x0 and x1 (ridge at xr), y0..y1. */
  function roofY(part: Part, x0: number, x1: number, xr: number, y0: number, y1: number, ze: number, zr: number) {
    poly(part, [[x0, y0, ze], [xr, y0, zr], [xr, y1, zr], [x0, y1, ze]], [-(zr - ze), 0, xr - x0])
    poly(part, [[xr, y0, zr], [x1, y0, ze], [x1, y1, ze], [xr, y1, zr]], [zr - ze, 0, x1 - xr])
  }
  /** Gable-roof slopes along x between y0 and y1 (ridge at yr), x0..x1. */
  function roofX(part: Part, y0: number, y1: number, yr: number, x0: number, x1: number, ze: number, zr: number) {
    poly(part, [[x0, y0, ze], [x1, y0, ze], [x1, yr, zr], [x0, yr, zr]], [0, -(zr - ze), yr - y0])
    poly(part, [[x0, yr, zr], [x1, yr, zr], [x1, y1, ze], [x0, y1, ze]], [0, zr - ze, y1 - yr])
  }
  /** A gable-roof profile z at x. */
  const prof = (x0: number, x1: number, xr: number, ze: number, zr: number) => (x: number) =>
    x <= xr ? ze + ((zr - ze) * (x - x0)) / (xr - x0) : ze + ((zr - ze) * (x1 - x)) / (x1 - xr)

  // ===== Machine hall =======================================================
  {
    const z = prof(HX0, HX1, HXR, HE, HR)
    const PAR = 0.35 // the gables stand this far over the roof
    // the side walls where the lower ranges leave them free
    K.fbox(brick, fE(HX1, HY0, TY0), 0, TY0 - HY0, 0, HE + PAR, -0.4, 0, 'kb')
    K.fbox(brick, fW(HX0, HY0, -24.2), 0, -24.2 - HY0, 0, HE + PAR, -0.4, 0, 'kb')
    poly(brick, [[HX1, OY1, 4.9], [HX1, HY1, 4.9], [HX1, HY1, HE], [HX1, OY1, HE]], [1, 0, 0])
    poly(brick, [[HX0, -24.2, 8.0], [HX0, HY1, 8.0], [HX0, HY1, HE], [HX0, -24.2, HE]], [-1, 0, 0])
    // the rear gable stands 0.1 proud of the aisle: its return down to the ground
    poly(brick, [[HX0, HY1 - 0.15, 0], [HX0, HY1, 0], [HX0, HY1, 8.0], [HX0, HY1 - 0.15, 8.0]], [-1, 0, 0])
    for (const [x, y0, y1, o] of [[HX1, HY1 - 0.4, HY1, 1], [HX0, HY1 - 0.4, HY1, -1]] as number[][]) poly(brick, [[x, y0, HE], [x, y1, HE], [x, y1, HE + PAR], [x, y0, HE + PAR]], [o, 0, 0])
    roofY(roof, HX0, HX1, HXR, HY0 + 0.4, HY1 - 0.4, HE, HR)
    for (const front of [true, false]) {
      const y = front ? HY0 : HY1
      const F = front ? fS(y, HX0, HX1) : fN(y, HX0, HX1)
      const xs = (s: number) => (front ? HX0 + s : HX1 - s)
      const L = HX1 - HX0
      // the gable wall to the coping line
      const n = 8, pts: XY[] = [[0, 0], [L, 0]]
      for (let i = n; i >= 0; i--) { const s = (L * i) / n; pts.push([s, z(xs(s)) + PAR]) }
      K.fpoly(front ? brick : brick, F, pts, 0)
      // the parapet's back above the roof
      for (let i = 0; i < n; i++) {
        const s0 = (L * i) / n, s1 = (L * (i + 1)) / n
        poly(brick, [F.P(s0, z(xs(s0)), -0.4), F.P(s1, z(xs(s1)), -0.4), F.P(s1, z(xs(s1)) + PAR, -0.4), F.P(s0, z(xs(s0)) + PAR, -0.4)], [-F.N[0], -F.N[1], 0])
      }
      // coping along the rakes, slightly proud
      for (const [s0, s1] of [[0, L / 2], [L / 2, L]] as XY[]) {
        const a = F.P(s0, z(xs(s0)) + PAR, 0.12), b = F.P(s1, z(xs(s1)) + PAR, 0.12)
        const a2 = F.P(s0, z(xs(s0)) + PAR, -0.45), b2 = F.P(s1, z(xs(s1)) + PAR, -0.45)
        const up: V3 = [0, 0, 0.25]
        const add = (p: V3): V3 => [p[0] + up[0], p[1] + up[1], p[2] + up[2]]
        poly(brick, [a, b, add(b), add(a)], F.N)
        poly(brick, [add(a), add(b), add(b2), add(a2)], [0, 0, 1])
        poly(brick, [a2, b2, add(b2), add(a2)], [-F.N[0], -F.N[1], 0])
        poly(brick, [a, b, F.P(s1, z(xs(s1)) + PAR, 0), F.P(s0, z(xs(s0)) + PAR, 0)], [0, 0, -1])
      }
      for (const s0 of [0, L]) {
        const h = z(xs(s0)) + PAR, g = s0 === 0 ? -1 : 1
        poly(brick, [F.P(s0, h, 0.12), F.P(s0, h + 0.25, 0.12), F.P(s0, h + 0.25, -0.45), F.P(s0, h, -0.45)], [F.t[0] * g, F.t[1] * g, 0])
      }
      if (front) {
        // brick below the impost, cream gable field above, framed by the rake
        const r = (s: number) => z(xs(s)) + PAR - 0.5
        // the cream field comes down between the window arches (p1, p4)
        K.fpoly(plaster, F, [[0.75, 7.4], [L - 0.75, 7.4], [L - 0.75, r(L - 0.75)], [L / 2, r(L / 2)], [0.75, r(0.75)]], 0.06)
        // three tall arched windows in recessed brick arches
        // (p4, p1: the middle one the tallest, all with white glazing bars)
        const WS = 1.6
        for (const [s, w, sp] of [[3.2, 2.1, 7.2], [6.5, 2.3, 7.6], [9.8, 2.1, 7.2]] as V3[]) {
          const na = detail ? 12 : 6
          K.archPane(win, F, s, w, WS, sp, 0.11, na)
          K.archBand(brick, F, s, w + 0.05, sp, 0.45, 0.18, na)
          K.fbox(brick, F, s - w / 2 - 0.45, s - w / 2 - 0.02, WS, sp, 0, 0.18, 'kt')
          K.fbox(brick, F, s + w / 2 + 0.02, s + w / 2 + 0.45, WS, sp, 0, 0.18, 'kt')
          K.fbox(brick, F, s - w / 2 - 0.45, s + w / 2 + 0.45, WS - 0.8, WS, 0, 0.18, 'k')
          K.fbox(plaster, F, s - w / 2 - 0.02, s + w / 2 + 0.02, WS - 0.12, WS, 0.18, 0.26, 'k')
          // glazing bars: a centre mullion and transoms (more in detail)
          const top = (u: number) => sp + Math.sqrt(Math.max(0, (w / 2) ** 2 - u * u)) - 0.05
          const ms = detail ? [-w / 3, 0, w / 3] : [0]
          for (const u of ms) K.fbox(plaster, F, s + u - 0.04, s + u + 0.04, WS, top(u), 0.11, 0.17, 'k')
          for (const h of detail ? [WS + 1.3, WS + 2.6, WS + 3.9, sp] : [sp]) {
            const segs = [s - w / 2, ...ms.map((u: number) => s + u), s + w / 2]
            for (let i = 0; i + 1 < segs.length; i++) K.fbox(plaster, F, segs[i] + (i ? 0.04 : 0), segs[i + 1] - (i + 2 < segs.length ? 0.04 : 0), h - 0.04, h + 0.04, 0.11, 0.17, 'k')
          }
          if (detail) {
            // a cream reveal inside the archivolt
            K.archBand(plaster, F, s, w - 0.16, sp, 0.1, 0.18, na)
          }
        }
        // the central pier with its plaque and gablet
        const PT = 15.6, PG = 16.2
        K.fbox(brick, F, 5.5, 7.5, 9.2, PT, 0, 0.3, 'k')
        poly(brick, [F.P(5.5, PT, 0.3), F.P(7.5, PT, 0.3), F.P(6.5, PG, 0.3)], F.N)
        poly(brick, [F.P(5.5, PT, 0.3), F.P(6.5, PG, 0.3), F.P(6.5, PG, -0.6), F.P(5.5, PT, -0.6)], [-F.t[0] * 0.6, -F.t[1] * 0.6, 1])
        poly(brick, [F.P(6.5, PG, 0.3), F.P(7.5, PT, 0.3), F.P(7.5, PT, -0.6), F.P(6.5, PG, -0.6)], [F.t[0] * 0.6, F.t[1] * 0.6, 1])
        poly(brick, [F.P(5.5, PT, -0.6), F.P(7.5, PT, -0.6), F.P(6.5, PG, -0.6)], [-F.N[0], -F.N[1], 0])
        K.fbox(brick, F, 5.5, 7.5, z(xs(5.5)), PT, -0.6, 0, 'ftb')
        K.fbox(plaster, F, 5.85, 7.15, 10.4, 14.6, 0.3, 0.36, 'k')
        // the round pier at the right
        for (const sp of [0.35, L - 0.35]) {
          const rp = F.P(sp, 0, 0.2), top = sp < 1 ? 11.6 : 12.4
          K.cyl(brick, rp[0], rp[1], 0.45, 0.45, 0, top, detail ? 10 : 6)
          K.lathe(brick, rp[0], rp[1], [[0.45, top], [0.6, top], [0.6, top + 0.3], [0.0, top + 1.0]], detail ? 10 : 6)
          if (detail) {
            for (const h of [4.0, 8.0]) K.lathe(brick, rp[0], rp[1], [[0.45, h], [0.53, h], [0.53, h + 0.2], [0.45, h + 0.2]], 10)
            K.lathe(plaster, rp[0], rp[1], [[0.04, top + 0.95], [0.08, top + 1.15], [0.0, top + 1.45]], 4)
          }
        }
        if (detail) {
          // corbel-arch frieze under the rakes
          // a stepped brick band under each rake with a corbel under every step
          for (let s = 1.0; s < L - 1.0; s += 0.55) {
            if (s > 5.2 && s < 7.8) continue
            const h = Math.min(z(xs(s - 0.27)), z(xs(s + 0.27))) + PAR - 0.5
            K.fbox(brick, F, s - 0.275, s + 0.275, h - 0.22, h, 0.06, 0.22, 'k')
            K.fbox(brick, F, s - 0.11, s + 0.11, h - 0.6, h - 0.22, 0.06, 0.16, 'kt')
            K.fbox(brick, F, s - 0.07, s + 0.07, h - 0.8, h - 0.6, 0.06, 0.12, 'kt')
          }
          // the lettering plaque's frame
          K.fbox(brick, F, 5.85, 7.15, 13.4, 13.55, 0.36, 0.42, 'k')
        }
      } else {
        // the rear: three arched windows and a round window (invented)
        for (const s of [3.2, 6.5, 9.8]) arched(F, s, 1.8, 2.0, 7.2)
        K.disc(win, F, L / 2, 11.2, 0.7, 0.06, detail ? 12 : 6)
        if (detail) {
          K.discRing(brick, F, L / 2, 11.2, 0.7, 0.95, 0.12, 12, true)
          // the same stepped band under the rakes as on the front
          for (let s = 1.0; s < L - 1.0; s += 0.55) {
            const h = Math.min(z(xs(s - 0.27)), z(xs(s + 0.27))) + PAR - 0.5
            K.fbox(brick, F, s - 0.275, s + 0.275, h - 0.22, h, 0, 0.16, 'k')
            K.fbox(brick, F, s - 0.11, s + 0.11, h - 0.6, h - 0.22, 0, 0.1, 'kt')
          }
        }
      }
    }
  }

  // ===== Turret at the hall's left corner ===================================
  {
    const n = detail ? 16 : 8
    // a corner, not a flat facet, towards the wing's front (no face in its plane)
    const tph = detail ? 0 : Math.PI / n
    K.lathe(brick, RX, RY, [[RR, 0], [RR, RT]], n, { ph: tph })
    K.lathe(plaster, RX, RY, [[RR, RT - 0.3], [RR + 0.15, RT - 0.3], [RR + 0.15, RT], [RR + 0.05, RT + 0.15]], n, { ph: tph })
    if (detail) for (let k = 0; k < n; k++) {
      const a = (2 * Math.PI * k + Math.PI) / n, cf = Math.cos(Math.PI / n), dr: XY = [Math.cos(a), Math.sin(a)]
      K.fbox(brick, faceAt([RX + dr[0] * RR * cf, RY + dr[1] * RR * cf], dr, 0.12), 0, 0.24, RT - 0.75, RT - 0.3, 0, 0.12, 'k')
    }
    const dome: [number, number][] = detail
      ? [[RR + 0.05, RT + 0.15], [RR + 0.02, 12.95], [RR - 0.08, 13.35], [1.4, 13.9], [1.2, 14.25], [1.0, 14.5], [0.72, 14.8], [0.5, 15.0], [0.4, 15.05]]
      : [[RR + 0.05, RT + 0.15], [RR, 13.2], [1.4, 13.9], [1.0, 14.5], [0.5, 15.0], [0.4, 15.05]]
    K.lathe(tile, RX, RY, dome, n, { ph: tph })
    if (detail) {
      // the dome's ribs (p1, p4): a raised strip over every other facet
      const cf = Math.cos(Math.PI / n), e = 0.07, hw = 0.07
      for (let k = 0; k < n; k += 2) {
        const a = (2 * Math.PI * k + Math.PI) / n, dr: XY = [Math.cos(a), Math.sin(a)], t: XY = [-dr[1], dr[0]]
        const P = (r: number, zz: number, out: number, side: number): V3 => [RX + dr[0] * (r * cf + out) + t[0] * side, RY + dr[1] * (r * cf + out) + t[1] * side, zz]
        for (let i = 0; i + 1 < dome.length - 1; i++) {
          const [ra, za] = dome[i], [rb, zb] = dome[i + 1]
          const nrm: V3 = [dr[0] * (zb - za), dr[1] * (zb - za), -(rb - ra)]
          poly(brick, [P(ra, za, e, -hw), P(ra, za, e, hw), P(rb, zb, e, hw), P(rb, zb, e, -hw)], nrm)
          for (const g of [-1, 1]) poly(brick, [P(ra, za, 0, g * hw), P(rb, zb, 0, g * hw), P(rb, zb, e, g * hw), P(ra, za, e, g * hw)], [t[0] * g, t[1] * g, 0])
        }
      }
    }
    K.lathe(copper, RX, RY, [[0.4, 15.05], [0.4, 15.8], [0.55, 15.95], [0.22, 16.6], [0.0, 17.4]], detail ? 8 : 6)
    if (detail) K.lathe(copper, RX, RY, [[0.05, 17.35], [0.05, 17.9], [0.0, 17.95]], 4)
    // slit windows towards the street
    const st = (2 * Math.PI) / n, ap = RR * Math.cos(Math.PI / n)
    const slits = detail ? [-3, -1, 1, 3].map((k: number) => -Math.PI / 2 + (k * Math.PI) / n) : [-Math.PI / 2 - st, -Math.PI / 2, -Math.PI / 2 + st]
    for (const a of slits) {
      const dir: XY = [Math.cos(a), Math.sin(a)]
      const F = faceAt([RX + dir[0] * ap, RY + dir[1] * ap], dir, 0.4)
      K.archPane(win, F, 0.4, 0.4, 10.4, 11.6, 0.06, ARC)
    }
  }

  // ===== Front wing and corner pavilion (left) ==============================
  {
    const x0 = -12.7, x1 = -2.2, y0 = -24.2, y1 = -19.8, zt = 9.9
    K.box(brick, x0, x1, y0, y1, 0, 4.8, 'tbwen')
    K.box(plaster, x0, x1, y0, y1, 4.8, zt, 'tbwen')
    poly(roof, [[x0, y0, zt], [x1, y0, zt], [x1, y1, zt], [x0, y1, zt]], [0, 0, 1])
    const F = fS(y0, x0, x1)
    bandF(brick, F, 0, F.L, 4.6, 4.9, 0.1)
    // the cornice standing as a low parapet over the flat roof
    K.fbox(brick, F, 0, F.L, 9.5, 10.3, 0, 0.25, 'k')
    if (detail) for (let t = 0.3; t < F.L - 3.5; t += 0.5) K.fbox(brick, F, t - 0.1, t + 0.1, 9.15, 9.5, 0, 0.16, 'kt')
    poly(brick, [[x0, y0, zt], [x1, y0, zt], [x1, y0, 10.3], [x0, y0, 10.3]], [0, 1, 0])
    const L = x1 - x0 - 3.3 // the turret covers the last 3.3 m
    const n = detail ? 4 : 3
    for (let i = 0; i < n; i++) {
      const s = (L * (i + 0.5)) / n
      arched(F, s, detail ? 1.1 : 1.4, 1.5, 3.6, 0.06, null)
      sq(F, s, detail ? 1.1 : 1.4, 6.0, 8.2)
    }

    // corner pavilion: brick, gable to the street, roof ridge along y
    const px0 = -16.9, px1 = -12.7, py0 = -24.6, py1 = -19.8, pe = 9.4, pr = 11.7, pxr = (px0 + px1) / 2
    K.box(brick, px0, px1, py0, py1, 0, pe, 'tbe')
    roofY(tile, px0 - 0.15, px1 + 0.15, pxr, py0 - 0.2, py1, pe - 0.1, pr + 0.05)
    for (const front of [true, false]) {
      const y = front ? py0 : py1
      const G = front ? fS(y, px0, px1) : fN(y, px0, px1)
      K.fpoly(brick, G, [[0, pe], [G.L, pe], [G.L, pe + 0.07], [G.L / 2, pr + 0.06], [0, pe + 0.07]], 0)
      if (front) {
        poly(tile, [[px0 - 0.15, py0 - 0.2, pe - 0.1], [pxr, py0 - 0.2, pr + 0.05], [pxr, py0, pr + 0.05], [px0 - 0.15, py0, pe - 0.1]], [(pr - pe) / (pxr - px0), 0, -1])
        poly(tile, [[pxr, py0 - 0.2, pr + 0.05], [px1 + 0.15, py0 - 0.2, pe - 0.1], [px1 + 0.15, py0, pe - 0.1], [pxr, py0, pr + 0.05]], [-(pr - pe) / (px1 - pxr), 0, -1])
        for (const s of [1.5, 2.7]) arched(G, s, 0.8, 1.5, 3.6)
        arched(G, G.L / 2, 1.5, 5.6, 7.8)
        K.fpoly(plaster, G, [[0.5, pe + 0.1], [G.L - 0.5, pe + 0.1], [G.L / 2, pr - 0.5]], 0.06)
        K.archPane(win, G, G.L / 2, 0.5, pe + 0.4, pe + 1.1, 0.12, ARC)
        if (detail) for (let t = 0.45; t < G.L - 0.3; t += 0.4) {
          const rz = (u: number) => pe + 0.07 + (pr - pe) * (1 - Math.abs(u - G.L / 2) / (G.L / 2))
          const h = Math.min(rz(t - 0.2), rz(t + 0.2)) - 0.12
          if (h < pe + 0.35) continue
          K.fbox(brick, G, t - 0.2, t + 0.2, h - 0.18, h, 0.06, 0.18, 'k')
          K.fbox(brick, G, t - 0.07, t + 0.07, h - 0.45, h - 0.18, 0.06, 0.14, 'kt')
        }
        bandF(plaster, G, 0, G.L, 4.6, 4.8, 0.1)
      }
    }
    poly(tile, [[px0 - 0.15, py0 - 0.2, pe - 0.1], [px0 - 0.15, py1, pe - 0.1], [px0, py1, pe - 0.1 + 0.15 * (pr - pe) / (pxr - px0)], [px0, py0 - 0.2, pe - 0.1 + 0.15 * (pr - pe) / (pxr - px0)]], [-0.3, 0, -1])
    // its east face where it stands proud of the wing, and the wing's end over its roof
    poly(brick, [[px1, py0, 0], [px1, -24.2, 0], [px1, -24.2, pe], [px1, py0, pe]], [1, 0, 0])
    poly(brick, [[px1, -24.2, pe - 0.1], [px1, py1, pe - 0.1], [px1, py1, 9.9], [px1, -24.2, 9.9]], [-1, 0, 0])
    const W = fW(px0, py0, py1)
    for (const s of [1.4, 3.4]) { arched(W, s, 0.8, 1.5, 3.6); arched(W, s, 0.8, 5.6, 7.6) }
  }

  // ===== Boiler-house aisle (north-west) =====================================
  {
    const x0 = -16.7, x1 = HX0
    // south part: lean-to 8.2 -> 9.7
    const ya = -19.8, yb = -1.0, zn = 11.2
    K.box(brick, x0, x1, ya, yb, 0, 8.2, 'tbsne')
    poly(roof, [[x0, ya, 8.2], [x1, ya, 9.7], [x1, yb, 9.7], [x0, yb, 8.2]], [-1.5, 0, x1 - x0])
    poly(brick, [[-12.7, ya, 8.2 + 1.5 * 4.0 / 14.5], [x1, ya, 9.7], [x1, ya, 9.9], [-12.7, ya, 9.9]], [0, 1, 0])
    // the roof lantern (OSM 222943120) and a chimney
    K.box(brick, -13.4, -8.1, -12.5, -7.2, 8.4, 10.2, 'bt')
    K.lathe(roof, -10.75, -9.85, [[3.75, 10.2], [0.0, 10.9]], 4, { ph: Math.PI / 4 })
    K.box(brick, -9.45, -8.55, -8.45, -7.55, 10.0, 15.6, 'b')
    K.box(brick, -9.55, -8.45, -8.55, -7.45, 15.3, 15.6, '')
    // north part: a flat roof, standing over the hall's eaves
    const yc = 25.7
    K.box(brick, x0, x1, yb, yc, 0, zn, 'tbs')
    poly(roof, [[x0, yb, zn], [x1, yb, zn], [x1, yc, zn], [x0, yc, zn]], [0, 0, 1])
    poly(brick, [[x0, yb, 8.2], [x1, yb, 9.7], [x1, yb, zn], [x0, yb, zn]], [0, -1, 0])
    // the west annex
    K.box(brick, -20.7, x0, -7.7, 9.2, 0, 10.6, 'bet')
    poly(roof, [[-20.7, -7.7, 10.6], [x0, -7.7, 10.6], [x0, 9.2, 10.6], [-20.7, 9.2, 10.6]], [0, 0, 1])
    poly(brick, [[x0, -7.7, 8.0], [x0, yb, 8.0], [x0, yb, 10.6], [x0, -7.7, 10.6]], [1, 0, 0])
    // tall arched windows on the north-west faces (p3)
    const Fs = fW(x0, ya, -7.7)
    for (let i = 0; i < 3; i++) arched(Fs, 2.0 + i * 4.0, 1.5, 1.6, 6.0)
    const Fa = fW(-20.7, -7.7, 9.2)
    for (let i = 0; i < 4; i++) arched(Fa, 2.1 + i * 4.2, 1.6, 1.6, 7.6)
    const Fn = fW(x0, 9.2, yc)
    for (let i = 0; i < 4; i++) arched(Fn, 2.0 + i * 4.1, 1.6, 1.6, 7.6)
    const Fr = fN(yc, x0, x1)
    for (let i = 0; i < 3; i++) arched(Fr, 2.4 + i * 4.8, 1.6, 1.6, 7.6)
    if (detail) {
      // pilaster strips between the windows and a corbel band under the eaves
      for (const [F, p0, step, k, top] of [[Fs, 4.0, 4.0, 2, 8.2], [Fa, 4.2, 4.2, 3, 10.6], [Fn, 4.05, 4.1, 3, 11.2], [Fr, 4.8, 4.8, 2, 11.2]] as [Face, number, number, number, number][]) {
        for (let i = 0; i < k; i++) K.fbox(brick, F, p0 + i * step - 0.3, p0 + i * step + 0.3, 0, top - 0.6, 0, 0.15, 'kt')
        for (let t = 0.25; t < F.L - 0.2; t += 0.6) K.fbox(brick, F, t - 0.12, t + 0.12, top - 0.75, top - 0.45, 0, 0.12, 'k')
        K.fbox(brick, F, 0, F.L, top - 0.45, top - 0.2, 0, 0.18, 'k')
      }
    }
  }

  // ===== Tower ===============================================================
  {
    const TB = 7.6 // brick below, plaster above
    K.box(brick, TX0, TX1, TY0, TY1, 0, TB, 'tw')
    K.box(plaster, TX0, TX1, TY0, TY1, TB, TCT, 'b')
    K.band(brick, [[TX0, TY0], [TX1, TY0], [TX1, TY1], [TX0, TY1]], 0, 0.25, TC, TCT, { top: brick })
    const F = fS(TY0, TX0, TX1), c = 2.05
    // front: door, paired windows, round windows
    arched(F, c, 1.1, S, 2.4)
    K.archBand(brick, F, c, 1.15, 2.4, 0.3, 0.14, ARC)
    for (const g of [-0.42, 0.42]) arched(F, c + g, 0.6, 4.4, 6.2)
    K.disc(win, F, c, 8.4, 0.6, 0.06, detail ? 12 : 8)
    K.discRing(brick, F, c, 8.4, 0.6, 0.85, 0.12, detail ? 12 : 8, true)
    for (const g of [-0.42, 0.42]) arched(F, c + g, 0.62, 10.3, 12.7, 0.06, brick)
    if (!detail) K.archBand(brick, F, c, 1.5, 12.7, 0.25, 0.12, 4)
    for (const G of [F, fW(TX0, TY0, TY1)]) {
      K.disc(win, G, c, 15.0, 0.45, 0.06, detail ? 12 : 8)
      K.discRing(brick, G, c, 15.0, 0.45, 0.65, 0.12, detail ? 12 : 8, true)
    }
    if (detail) {
      // brick quoins up the plastered corners, where the tower stands free
      const faces: [Face, number][] = [[F, TB], [fW(TX0, TY0, TY1), HE + 0.6], [fE(TX1, TY0, TY1), OE + 0.4]]
      for (const [G, z0] of faces) {
        let k = 0
        for (let h = Math.max(z0, TB) + 0.15; h + 0.3 < TC - 0.1; h += 0.6, k++) {
          const a = k % 2 ? 0.35 : 0.6
          K.fbox(brick, G, -0.07, a, h, h + 0.3, 0, 0.07, 'k')
          K.fbox(brick, G, G.L - a, G.L + 0.07, h, h + 0.3, 0, 0.07, 'k')
        }
      }
      // tracery on the paired windows: a colonette and a brick label over each pair
      for (const [h, t] of [[4.4, 6.2], [10.3, 12.7]]) {
        K.fbox(plaster, F, c - 0.1, c + 0.1, h, t + 0.1, 0, 0.18, 'k')
        K.archBand(brick, F, c, 1.5, t, 0.22, 0.22, 10)
        K.fbox(brick, F, c - 0.95, c + 0.95, h - 0.3, h - 0.14, 0, 0.14, 'k')
        for (const g of [-0.42, 0.42]) K.fbox(plaster, F, c + g - 0.3, c + g + 0.3, t - 0.03, t + 0.03, 0.06, 0.1, 'k')
      }
    }
    // octagonal stage, skirt roof, lantern, bell cap and spire
    const cx = (TX0 + TX1) / 2, cy = (TY0 + TY1) / 2
    const ph = Math.PI / 8
    K.lathe(plaster, cx, cy, [[1.85, TCT], [1.85, 19.9]], 8, { ph })
    K.lathe(brick, cx, cy, [[1.85, 19.75], [2.0, 19.75], [2.0, 20.1]], 8, { ph })
    K.lathe(tile, cx, cy, [[2.0, 20.1], [2.2, 20.1], [1.15, 20.9]], 8, { ph })
    K.lathe(win, cx, cy, [[1.05, 20.9], [1.05, 21.4]], 8, { ph })
    const bell = detail
      ? ([[1.05, 21.4], [1.15, 21.4], [1.25, 21.75], [1.3, 22.15], [1.22, 22.6], [0.98, 23.0], [0.58, 23.35], [0.3, 23.5]] as [number, number][])
      : ([[1.05, 21.4], [1.15, 21.4], [1.3, 22.15], [0.98, 23.0], [0.3, 23.5]] as [number, number][])
    K.lathe(tile, cx, cy, bell, 8, { ph })
    if (detail) {
      // ribs up the bell's corners, strips on the octagon's corners
      for (let k = 0; k < 8; k++) {
        const a = ph + (Math.PI / 4) * k, dr: XY = [Math.cos(a), Math.sin(a)], t: XY = [-dr[1], dr[0]], hw = 0.05, e = 0.06
        const P = (r: number, zz: number, out: number, side: number): V3 => [cx + dr[0] * (r + out) + t[0] * side, cy + dr[1] * (r + out) + t[1] * side, zz]
        for (let i = 1; i + 1 < bell.length; i++) {
          const [ra, za] = bell[i], [rb, zb] = bell[i + 1]
          poly(brick, [P(ra, za, e, -hw), P(ra, za, e, hw), P(rb, zb, e, hw), P(rb, zb, e, -hw)], [dr[0] * (zb - za), dr[1] * (zb - za), -(rb - ra)])
          for (const g of [-1, 1]) poly(brick, [P(ra, za, -0.02, g * hw), P(rb, zb, -0.02, g * hw), P(rb, zb, e, g * hw), P(ra, za, e, g * hw)], [t[0] * g, t[1] * g, 0])
        }
        const q = P(1.85, 0, 0, 0)
        K.box(brick, q[0] - 0.09, q[0] + 0.09, q[1] - 0.09, q[1] + 0.09, TCT, 19.75, 'tb')
      }
    }
    K.lathe(roof, cx, cy, [[0.3, 23.5], [0.22, 24.4], [0.12, 24.6], [0.0, 28.0]], detail ? 8 : 4, { ph })
    if (detail) {
      K.lathe(roof, cx, cy, [[0.001, 25.3], [0.22, 25.5], [0.0, 25.75]], 8)
      K.lathe(roof, cx, cy, [[0.001, 26.3], [0.16, 26.45], [0.0, 26.65]], 8)
    }
    // octagon windows
    for (let k = 0; k < 8; k++) {
      const a = (Math.PI / 4) * k, dir: XY = [Math.cos(a), Math.sin(a)]
      const r = 1.85 * Math.cos(Math.PI / 8), half = 1.85 * Math.sin(Math.PI / 8)
      const G = faceAt([cx + dir[0] * r, cy + dir[1] * r], dir, half)
      if (k % 2 === 0 || detail) K.archPane(win, G, half, 0.5, 18.0, 19.2, 0.06, ARC)
      if (detail) {
        K.archBand(brick, G, half, 0.54, 19.2, 0.14, 0.1, 8)
        K.fbox(brick, G, half - 0.34, half + 0.34, 17.85, 18.0, 0, 0.1, 'k')
      }
    }
  }

  // ===== Office block (right) ===============================================
  {
    // front part beside the tower, main part behind (the tower stands in its west corner)
    K.box(brick, TX1, OX1, OY0, TY1, 0, 5.6, 'tbwn')
    K.box(plaster, TX1, OX1, OY0, TY1, 5.6, OE, 'tbwn')
    K.box(brick, OX0, OX1, TY1, OY1, 0, 5.6, 'tbws')
    K.box(plaster, OX0, OX1, TY1, OY1, 5.6, OE, 'tbws')
    // its west wall over the hall's eaves
    poly(plaster, [[OX0, TY1, HE - 0.2], [OX0, OY1, HE - 0.2], [OX0, OY1, OE], [OX0, TY1, OE]], [-1, 0, 0])
    // the steep hipped roof
    const H = OR - OE
    K.loftRoof(tile, OX0, OX1 + 0.2, OY0, OY1 + 0.2, OE, H, { w: 3.95, e: 4.15, s: 4.0, n: 4.2 }, (t: number) => t, 1, null)
    const Fs = fS(OY0, TX1, OX1), Fe = fE(OX1, OY0, OY1), Fn = fN(OY1, OX0, OX1)
    // eave soffits under the overhang
    K.fbox(brick, Fe, 0, Fe.L + 0.2, OE - 0.35, OE, 0, 0.2, 'kt')
    K.fbox(brick, Fn, 0, Fn.L, OE - 0.35, OE, 0, 0.2, 'kt')
    for (const F of [Fs, Fe]) bandF(brick, F, 0, F.L, 5.5, 5.8, 0.12)
    // brick framing at the plastered corners (p1): strips in the low model, quoins in detail
    {
      const corners: [Face, number][] = [[Fs, Fs.L], [Fe, 0], [Fe, Fe.L], [Fn, 0]]
      for (const [F, at] of corners) {
        if (!detail) { K.fbox(brick, F, at === 0 ? -0.07 : at - 0.45, at === 0 ? 0.45 : at + 0.07, 5.8, OE - 0.35, 0, 0.07, 'kt'); continue }
        let k = 0
        for (let h = 5.95; h + 0.3 < OE - 0.4; h += 0.6, k++) {
          const a = k % 2 ? 0.3 : 0.55
          K.fbox(brick, F, at === 0 ? -0.07 : at - a, at === 0 ? a : at + 0.07, h, h + 0.3, 0, 0.07, 'k')
        }
      }
    }
    if (detail) {
      // brick corbels under the eaves, a string course under the upper windows
      for (const F of [Fs, Fe]) {
        // (not over a window's keystone)
        const keys = F === Fe ? [1.8, 12.4, 15.6, 18.8, 22.0, 25.4] : [Fs.L / 2 - 0.9, Fs.L / 2, Fs.L / 2 + 0.9]
        for (let t = 0.3; t < F.L - 0.2; t += 0.7) if ((F === Fs || t < 3.8 || t > 10.8) && keys.every((k: number) => Math.abs(k - t) > 0.3)) K.fbox(brick, F, t - 0.1, t + 0.1, OE - 0.65, OE - 0.35, 0, 0.16, 'k')
        bandF(brick, F, 0, F === Fe ? 4.0 : F.L, 9.45, 9.6, 0.1)
        if (F === Fe) bandF(brick, F, 10.6, F.L, 9.45, 9.6, 0.1)
      }
    }
    // the front: a ground-floor bay with three arched windows, windows above
    const c = Fs.L / 2
    K.fbox(brick, Fs, c - 1.6, c + 1.6, 0, 4.4, 0, 0.9, 'kt')
    K.fbox(brick, Fs, c - 1.75, c + 1.75, 4.4, 4.75, 0, 1.05, 'k')
    for (const g of [-1.0, 0, 1.0]) arched(Fs, c + g, 0.7, 1.4, 3.4, 0.96)
    if (detail) {
      // the balcony's cream parapet with small blind arches over the bay
      K.fbox(plaster, Fs, c - 1.75, c + 1.75, 4.75, 5.35, 0.85, 1.05)
      K.fbox(brick, Fs, c - 1.8, c + 1.8, 5.35, 5.45, 0.8, 1.1, 'k')
      for (let i = 0; i < 7; i++) K.archBand(brick, Fs, c - 1.5 + i * 0.5, 0.3, 4.95, 0.06, 1.1, 6)
    }
    for (const [h, t] of [[6.6, 8.4], [9.8, 11.3]]) for (const g of [-0.9, 0, 0.9]) arched(Fs, c + g, 0.6, h, t, 0.06, brick)
    // a wide dormer on the front hip, beside the tower
    {
      const xa = 15.1, xb = 17.1, ya = OY0 + 0.3, yb = ya + 1.6, z0 = 12.9, z1 = 15.0
      K.box(plaster, xa, xb, ya, yb, z0, z1, 'tbn')
      K.box(tile, xa - 0.1, xb + 0.1, ya - 0.15, yb, z1, z1 + 0.15, 'n')
      const G = fS(ya, xa, xb)
      for (const g of [-0.6, 0, 0.6]) K.pane(win, G, 1.0 + g, 0.45, 13.4, 14.6, 0.06)
    }
    // the Dutch gable on the south-east side near the front
    {
      const gy0 = 4.0, gy1 = 10.6, gs = 7.3, hw = 3.3
      const outline: XY[] = [[gy0, OE], [gy1, OE], [gy1, OE + 2.0], [gs + hw - 0.5, OE + 2.4], [gs + hw - 0.5, OE + 4.2], [gs + 1.4, OE + 5.4], [gs + 1.4, OE + 7.0], [gs + 0.7, OE + 7.6], [gs, OE + 8.2], [gs - 0.7, OE + 7.6], [gs - 1.4, OE + 7.0], [gs - 1.4, OE + 5.4], [gs - hw + 0.5, OE + 4.2], [gs - hw + 0.5, OE + 2.4], [gy0, OE + 2.0]]
      K.fpoly(plaster, Fe, outline, 0.3)
      K.fpoly(plaster, Fe, outline, -0.5, -1)
      for (let i = 1; i < outline.length; i++) {
        const [s0, h0] = outline[i], [s1, h1] = outline[(i + 1) % outline.length]
        if (i === outline.length - 1) {
          poly(plaster, [Fe.P(s0, h0, 0.3), Fe.P(s1, h1, 0.3), Fe.P(s1, h1, -0.5), Fe.P(s0, h0, -0.5)], [-Fe.t[0], -Fe.t[1], 0])
          break
        }
        poly(plaster, [Fe.P(s0, h0, 0.3), Fe.P(s1, h1, 0.3), Fe.P(s1, h1, -0.5), Fe.P(s0, h0, -0.5)], [Fe.t[0] * (h1 - h0), Fe.t[1] * (h1 - h0), -(s1 - s0)])
      }
      // the bay below it, brick then plaster
      K.fbox(brick, Fe, gy0, gy1, 0, 5.6, 0, 0.3, 'kt')
      K.fbox(plaster, Fe, gy0, gy1, 5.6, OE, 0, 0.3, 'ktb')
      K.fbox(brick, Fe, gy0, gy1, 5.5, 5.8, 0.3, 0.42, 'k')
      // a cross roof behind the gable, back to the main ridge
      const yc = OY0 + gs
      roofX(tile, yc - 2.8, yc + 2.8, yc, 14.75, OX1 - 0.5, OE + 2.4, OE + 7.1)
      // close the cross roof's eaves where they stand over the main slope
      const xm = OX1 + 0.2 - (2.4 / H) * 4.15, zm = OE + ((OX1 + 0.2 - (OX1 - 0.5)) / 4.15) * H
      for (const [ye, o] of [[yc - 2.8, -1], [yc + 2.8, 1]] as XY[]) poly(plaster, [[OX1 - 0.5, ye, OE + 2.4], [xm, ye, OE + 2.4], [OX1 - 0.5, ye, zm]], [0, o, 0])
      // pinnacles on the steps
      for (const [s, h] of [[gy0, OE + 2.0], [gy1, OE + 2.0], [gs - hw + 0.5, OE + 4.2], [gs + hw - 0.5, OE + 4.2], [gs - 1.4, OE + 7.0], [gs + 1.4, OE + 7.0]] as XY[]) {
        const p = Fe.P(s, 0, 0.36)
        K.box(brick, p[0] - 0.22, p[0] + 0.22, p[1] - 0.22, p[1] + 0.22, h - 0.3, h + 0.5, '')
        if (detail) K.lathe(plaster, p[0], p[1], [[0.18, h + 0.5], [0.0, h + 1.0]], 6)
      }
      // windows: two plastered storeys, the gable, the ground floor
      for (const [h, t] of [[6.6, 8.4], [9.8, 11.3]]) for (const g of [-1.6, 0, 1.6]) arched(Fe, gs + g, 0.7, h, t, 0.36, brick)
      for (const g of [-0.7, 0, 0.7]) arched(Fe, gs + g, 0.5, OE + 0.9, OE + 2.3, 0.36, brick)
      K.archPane(win, Fe, gs, 0.5, OE + 4.4, OE + 5.3, 0.36, ARC)
      for (const g of [-1.8, -0.6, 0.6, 1.8]) arched(Fe, gs + g, 0.8, 1.3, 3.6, 0.36)
    }
    // the rest of the south-east side
    for (const s of [1.0, 2.6, 12.0, 14.8, 17.6, 20.4, 23.2, 26.4]) arched(Fe, s, 0.8, 1.3, 3.6)
    for (const s of [1.8, 12.4, 15.6, 18.8, 22.0, 25.4]) for (const [h, t] of [[6.6, 8.4], [9.8, 11.3]]) arched(Fe, s, 0.75, h, t, 0.06, brick)
    // dormers with gablets on the south-east slope
    for (const s of [12.4, 15.6, 18.8, 22.0]) {
      const y = OY0 + s, xa = 17.0, xb = 18.4, z0 = OE + 0.85, z1 = 15.4, zp = 16.3
      K.box(plaster, xa, xb, y - 0.8, y + 0.8, z0, z1, 'tbw')
      poly(plaster, [[xb, y - 0.8, z1], [xb, y + 0.8, z1], [xb, y, zp]], [1, 0, 0])
      roofX(tile, y - 0.8, y + 0.8, y, xa - 0.6, xb, z1, zp)
      K.pane(win, fE(xb, y - 0.8, y + 0.8), 0.8, 0.9, 13.6, 14.8, 0.06)
    }
  }

  // ===== Lower ranges along the south-east ==================================
  {
    const x0 = OX0, x1 = 18.2, y0 = OY1, y1 = 20.5, ze = 9.2, zr = 10.3
    K.box(brick, x0, x1, y0, y1, 0, ze, 'tbsw')
    poly(roof, [[x0, y0, zr], [x1 + 0.15, y0, ze - 0.03], [x1 + 0.15, y1, ze - 0.03], [x0, y1, zr]], [(zr - ze) / (x1 - x0), 0, 1])
    poly(brick, [[x0, y1, ze], [x1, y1, ze], [x0, y1, zr]], [0, 1, 0])
    K.fbox(brick, fE(x1, y0, y1), 0, y1 - y0, ze - 0.3, ze - 0.03, 0, 0.15, 'kt')
    const Fe = fE(x1, y0, y1)
    for (let i = 0; i < 5; i++) { const s = 1.6 + i * 3.2; arched(Fe, s, 0.9, 1.3, 3.0); sq(Fe, s, 0.9, 4.6, 6.0); sq(Fe, s, 0.9, 7.0, 8.4) }
    bandF(plaster, Fe, 0, Fe.L, 4.0, 4.25, 0.1)
    if (detail) {
      // pilaster strips between the bays and corbels under the eaves
      for (let i = 0; i <= 5; i++) { const s = Math.min(Math.max(i * 3.2, 0.25), Fe.L - 0.25); K.fbox(brick, Fe, s - 0.25, s + 0.25, 0, 4.0, 0, 0.14, 'k'); K.fbox(brick, Fe, s - 0.25, s + 0.25, 4.25, ze - 0.6, 0, 0.14, 'k') }
      for (let t = 0.4; t < Fe.L - 0.3; t += 0.6) K.fbox(brick, Fe, t - 0.1, t + 0.1, ze - 0.6, ze - 0.3, 0, 0.12, 'k')
    }
    // the annex at the north-east end
    K.box(brick, OX0, 15.0, y1, HY1, 0, 4.9, 'swt')
    poly(roof, [[OX0, y1, 4.9], [15.0, y1, 4.9], [15.0, HY1, 4.9], [OX0, HY1, 4.9]], [0, 0, 1])
    const Fa = fN(HY1, OX0, 15.0)
    for (const s of [1.0, 2.6]) arched(Fa, s, 0.9, 1.3, 3.0)
    // the small porch on the south-east
    K.box(brick, x1, 20.0, 6.8, 8.8, 0, 3.2, 'wt')
    poly(roof, [[x1, 6.8, 3.2], [20.0, 6.8, 3.2], [20.0, 8.8, 3.2], [x1, 8.8, 3.2]], [0, 0, 1])
    arched(fE(20.0, 6.8, 8.8), 1.0, 1.0, S, 2.4)
  }

  return { brick, plaster, tile, roof, win, copper }
}

if (import.meta.main) {
  const BRICK = finish('brick-red', 0xa24b38)
  const PLASTER = finish('plaster-cream', 0xe6d9bf)
  const TILE = finish('roof-tile', 0x6e3a30)
  const ROOF = finish('roof-grey', 0x6b6f74)
  const COPPER = finish('copper-green', 0x6e9c86)
  for (const detail of [false, true]) {
    const m = buildEWerk(detail)
    writeModel(`models/schwerin-e-werk${detail ? '.detail' : ''}.glb`, 'schwerin-e-werk', [
      { part: m.brick, material: BRICK },
      { part: m.plaster, material: PLASTER },
      { part: m.tile, material: TILE },
      { part: m.roof, material: ROOF },
      { part: m.win, material: PALETTE.window },
      { part: m.copper, material: COPPER },
    ])
  }
}
