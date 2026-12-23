/**
 * Mühle am Wall (Herdentorswallmühle), Bremen: a gallery smock mill of 1833 with a
 * timber top of 1898, on a bastion of the old ramparts. Way 219407036, Q1609640.
 *
 *   bun generators/bremen-muehle-am-wall.ts      (kit from bremen-baumwollboerse.ts)
 *
 * Frame: placed with bearing 62; y runs to compass 62, x to 152. The door faces -y.
 *
 * Sources
 * - Plan: OpenStreetMap way 219407036 and its parts (ODbL facts only).
 * - Heights and plan of the annexe: LoD2 building model of Bremen, Landesamt
 *   GeoInformation Bremen, CC BY 4.0, https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 * - From above: DOP20 orthophoto 2023, Landesamt GeoInformation Bremen, CC BY 4.0,
 *   https://geodienste.bremen.de/wms_dop20_2023
 * - Dates, five storeys, four shuttered sails of 24 m diameter:
 *   https://de.wikipedia.org/wiki/Herdentorswallmühle
 * - Photos, https://commons.wikimedia.org/wiki/Category:Mühle_am_Wall
 *   Olga Ernst, CC BY-SA 4.0:
 *     Herdentorswallmühle, Bremen.jpg
 *     Herdentorswallmühle (Bremen).jpg
 *   QCA7, CC BY-SA 4.0:
 *     Mitte - Am Wall Windmill - 20200820175742.jpg
 *     Mitte - Am Wall Windmill - 20200820175713.jpg
 *   Ihsan Singin, CC BY-SA 4.0:
 *     Bremen.jpg
 *   Alvesgaspar, CC BY-SA 3.0:
 *     Bremen October 2012-10.jpg
 *   Ad Meskens, CC BY-SA 4.0:
 *     Bremen windmill Mühle am Wall 01.jpg
 *     Bremen windmill Mühle am Wall 02.jpg
 *   JoachimKohler-HB, CC BY-SA 4.0:
 *     Kappe der Wallmühle in Bremen (2014).jpg
 *     Bremen Wallmühle.JPG
 *   Godewind, CC BY-SA 3.0:
 *     Herdentorswallmühle G1 LfD1174.jpg
 *     Herdentorswallmühle G2 LfD1174.jpg
 *     Herdentorswallmühle G3 LfD1174.jpg
 *     Herdentorswallmühle G4 LfD1174.jpg
 *   Matthias Süßen, CC BY-SA 4.0:
 *     Mühle am Wall-Bremen-2024-msu-7941-.jpg
 *     Mühle am Wall-Bremen-2024-msu-7950-.jpg
 *     Mühle am Wall-Bremen-2024-msu-8342-.jpg
 *   Alexey Komarov, CC BY-SA 4.0:
 *     Mühle am Wall, Bremen, July, 2019.jpg
 *   Jfromaway, CC BY-SA 4.0:
 *     Muhle am Wall, Bremen.jpg
 *   Monika Hoerath, CC BY-SA 4.0:
 *     Bremen, Mühle am Wall.JPG
 *
 * Look-only: "HB 2016-0607 photo01 Wall windmill.jpg" (A.Savin, FAL). An early
 * draft was fitted against it. The base, gallery, window rows and smock were then
 * solved again without it, from "Herdentorswallmühle, Bremen.jpg" and the QCA7 photo
 * 20200820175742 with the scale taken from the OSM octagon (rms 7.5 px of 1568 and
 * 3.7 px of 1280); the constants below follow that to within 0.2 m. The cap, hub and
 * fantail are placed from the QCA7 photo with the same kind of camera.
 *
 * Position: the cap turns with the wind and the photos show several positions. This
 * is the one of 20 August 2020, seen in the QCA7 photo: sails to about compass 213,
 * south-south-west, fantail to the north-north-east. The heading is estimated by eye
 * from how narrow the sails look there, about +-10 degrees.
 *
 * Counted: 8 sides, 6 rows of windows in the clinker base with one at the gallery,
 * 2 staggered rows in the smock, 8 fantail blades, 5 railing bays to a side.
 *
 * Measured: outline (OSM); annexe eaves (LoD2); every height and radius of the mill
 * (the two photos named above, both cameras solved, about +-0.2 m).
 * Published: sail diameter.
 * Estimated: depth of reliefs, section of the timbers, sail pitch, the back of the
 * cap, the annexe's north-west rim, which no photo shows.
 * Simplified: slats and railing in bold bars; the shingles are a few courses in the
 * detail model only. Left out: brake ropes, fairy lights, parasols, timber shelter,
 * lettering, creepers, fences.
 *
 * Ground: z = 0 is the lowest map terrain under the plan. The mill stands on a knoll
 * and its terrace lies above that, so the whole mill is raised by LIFT and its walls
 * run down to z = 0.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type Face, type Open, type XY, makeKit, poly, rect, save, triangulate } from './bremen-baumwollboerse'
import { dropHidden } from './bremen-hidden'

const rad = (d: number) => (d * Math.PI) / 180
const T = Math.tan(rad(22.5)), C = Math.cos(rad(22.5))
const mix = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]

// Heights above z 0 (the lowest map ground under the annexe); the terrace is at G.
const G = 0.3
const LIFT = 0.45, FOOT = -LIFT // the whole mill is raised by LIFT at the end; plain walls run down to FOOT
const DECK = 12.6, RAIL = 13.6, SKIRT = 14.4
const B0 = 5.95, B1 = 4.87 // corner radius of the brick base at 0 and at the deck
const RG = 8.45 // corner radius of the gallery
const TOWER = 4.79 // brick storey over the gallery
const SMOCK: [number, number][] = [[SKIRT, 5.0], [15.35, 4.33], [16.3, 3.76], [18.55, 3.02], [21.45, 2.54]]
const SAIL_AZ = 151 // the sails face this way in the frame: compass 213, south-south-west
const CAP = -0.4 // the cap, fantail and sails are drawn on their own datum and set down by this

function build(detail: boolean) {
  const brick = new Part(), slate = new Part(), white = new Part(), red = new Part(), teal = new Part(), win = new Part()
  const K = makeKit(detail, white, win, teal), { fbox, limb, wall, flat, bar, shape, reveal } = K
  const dir = (az: number): XY => [Math.sin(rad(az)), Math.cos(rad(az))]
  /** Corner of an octagon with flat sides to the four sides of the frame. */
  const cor = (r: number, i: number, z: number): V3 => { const d = dir(22.5 + 45 * i); return [d[0] * r, d[1] * r, z] }
  const oct = (r: number, z: number): V3[] => Array.from({ length: 8 }, (_: unknown, i: number) => cor(r, i, z))
  /** One octagonal ring of faces between two levels. */
  function lift(part: Part, r0: number, z0: number, r1: number, z1: number) {
    const A = oct(r0, z0), B = oct(r1, z1)
    for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, d = dir(45 * (i + 1)); poly(part, [A[i], A[j], B[j], B[i]], [d[0] * (z1 - z0), d[1] * (z1 - z0), (r0 - r1) * C]) }
  }
  /** A battered wall frame on one side of the octagon; s is counted from its middle, d out of it. */
  function side(az: number, r0: number, z0: number, r1: number, z1: number, inset = 0): Face & { half: (h: number) => number } {
    const o = dir(az), t: XY = [-o[1], o[0]]
    const R = (h: number) => r0 + ((r1 - r0) * (h - z0)) / (z1 - z0)
    const P = (s: number, h: number, d = 0): V3 => { const a = R(h) * C - inset + d; return [o[0] * a + t[0] * s, o[1] * a + t[1] * s, h] }
    const N: V3 = [o[0], o[1], (r0 - r1) * C / (z1 - z0)]
    return { a: [0, 0], b: [0, 0], L: 0, t, o, P, N, half: (h: number) => (R(h) * C - inset) * T }
  }

  // ===== the brick base ==============================================================
  const STRIP = 0.18
  /** A little lead roof on two brackets over a window. */
  function hood(F: Face, s: number, w: number, h: number) {
    const a = s - w / 2 - 0.22, b = s + w / 2 + 0.22
    const q = [F.P(a, h + 0.14, -0.02), F.P(b, h + 0.14, -0.02), F.P(b, h, 0.42), F.P(a, h, 0.42)]
    const u = q.map((p: V3) => [p[0], p[1], p[2] - 0.09] as V3)
    poly(slate, q, [0, 0, 1]); poly(slate, u, [0, 0, -1])
    poly(slate, [u[3], u[2], q[2], q[3]], F.N); poly(slate, [u[0], u[3], q[3], q[0]], [-F.t[0], -F.t[1], 0]); poly(slate, [u[1], u[2], q[2], q[1]], [F.t[0], F.t[1], 0])
    if (detail) for (const x of [a + 0.1, b - 0.22]) fbox(brick, F, x, x + 0.12, h - 0.2, h - 0.03, 0, 0.26, 'k')
  }
  for (let i = 0; i < 8; i++) {
    const az = 45 * i, F = side(az, B0, 0, B1, DECK, STRIP), out = side(az, B0, 0, B1, DECK), top = DECK - 0.1
    const big = az === 0 || az === 180, west = az > 180
    const op: Open[] = []
    const W = (h0: number, h1: number, w: number, tr: number[]) => op.push({ s: 0, w, h0, h1, head: 'round', lights: 2, trans: tr, fr: detail ? 0.09 : 0.12, plain: true, dep: 0.16 })
    W(4.4, 5.8, 0.84, [4.9, 5.38]); W(6.9, 8.12, 0.82, [7.3, 7.71]); W(9.25, 10.2, 0.74, [9.83])
    op.push({ s: 0, w: 0.72, h0: 11.3, h1: 12.2, lights: 2, trans: [11.75], fr: 0.08, plain: true, dep: 0.14 })
    for (const [h, w] of [[5.98, 0.84], [8.3, 0.82], [10.38, 0.74]]) hood(F, 0, w, h)
    if (big) {
      const w = 2.34, sp = 2.15
      const o: Open = { s: 0, w, h0: G, h1: sp + w / 2, hs: sp, head: 'round', fr: 0, dep: 0.35, glass: detail ? 'none' : 'win' }
      op.push(o)
            if (detail) {
        flat(win, F, shape(o), -0.35)
        const k = -0.35
        // fanlight: rim, hub and spokes
        const pt = (r: number, a: number): XY => [r * Math.cos(rad(a)), sp + 0.09 + r * Math.sin(rad(a))]
        for (let a = 0; a < 180; a += 20) { bar(white, F, pt(w / 2 - 0.09, a), pt(w / 2 - 0.09, a + 20), 0.13, k, k + 0.12); if (a % 40 < 21) bar(white, F, pt(0.6, a), pt(0.6, a + 20), 0.06, k, k + 0.09, true) }
        for (const a of [30, 60, 90, 120, 150]) bar(white, F, pt(0.05, a), pt(w / 2 - 0.1, a), a === 90 ? 0.12 : 0.06, k, k + 0.1)
        flat(white, F, [pt(0.24, 0), pt(0.24, 45), pt(0.24, 90), pt(0.24, 135), pt(0.24, 180)], k + 0.13)
        fbox(white, F, -w / 2, w / 2, sp - 0.02, sp + 0.13, k, k + 0.14, 'klr')
        if (az === 180) {
          // the teal double door, planked, right leaf open onto the glazed inner door
          fbox(teal, F, -w / 2, w / 2, sp - 0.14, sp - 0.02, k, k + 0.16, 'klr')
          fbox(teal, F, -w / 2, 0.06, G, sp - 0.14, k, k + 0.1, 'klb')
          for (let j = 1; j < 6; j++) { const x = -w / 2 + (j * 1.2) / 6; fbox(teal, F, x - 0.02, x + 0.02, G, sp - 0.14, k + 0.1, k + 0.13, 'ktb') }
          fbox(teal, F, w / 2 - 0.16, w / 2 - 0.04, G, sp - 0.14, k, 0.55, 'b')
          fbox(white, F, 0.06, 0.14, G, sp - 0.14, k, k + 0.12, 'kb')
        } else {
          for (const x of [-w / 2 + 0.06, -0.4, 0.4, w / 2 - 0.06]) fbox(white, F, x - 0.06, x + 0.06, G, sp, k, k + 0.12, 'ktb')
          fbox(white, F, -w / 2, w / 2, G, G + 0.3, k, k + 0.1, 'klrb')
          for (const h of [1.1]) fbox(white, F, -w / 2, w / 2, h - 0.04, h + 0.04, k, k + 0.09, 'klr')
        }
      } else {
        if (az === 180) flat(teal, F, rect(-w / 2, 0.1, G, sp - 0.05), 0.14)
        flat(white, F, rect(-w / 2, w / 2, sp - 0.05, sp + 0.13), 0.2)
        flat(white, F, rect(-0.08, 0.08, sp + 0.13, sp + w / 2 - 0.08), 0.13)
        if (az === 0) for (const x of [-0.45, 0.45]) flat(white, F, rect(x - 0.06, x + 0.06, G, sp - 0.05), 0.13)
      }
      // the arch ring of standing bricks
      const n = detail ? 14 : 8
      for (let j = 0; j < n; j++) {
        const a = (180 * j) / n, b = (180 * (j + 1)) / n, r0 = w / 2 + 0.02, r1 = w / 2 + 0.56, q = (r: number, x: number): XY => [r * Math.cos(rad(x)), sp + r * Math.sin(rad(x))]
        const g = detail ? 1.2 : 0
        const z: XY[] = [q(r0, a + g), q(r1, a + g * 0.6), q(r1, b - g * 0.6), q(r0, b - g)]
        poly(brick, z.map(([s, h]: XY) => F.P(s, h, 0.09)), F.N)
        z.forEach((p: XY, m: number) => { if (!detail && m % 2 === 0) return; const p2 = z[(m + 1) % 4]; poly(brick, [F.P(p[0], p[1], 0), F.P(p2[0], p2[1], 0), F.P(p2[0], p2[1], 0.09), F.P(p[0], p[1], 0.09)], [F.t[0] * (p2[1] - p[1]), F.t[1] * (p2[1] - p[1]), -(p2[0] - p[0])]) })
      }
      if (az === 180) { fbox(slate, F, -2.2, 2.3, 3.92, 4.0, -0.02, 0.5); fbox(slate, F, -2.2, 2.3, 3.85, 4.01, 0.5, 0.62, '') }
    } else if (!west) {
      op.push({ s: 0, w: 0.98, h0: 1.05, h1: 2.65, head: 'round', lights: 2, trans: [1.6, 2.16], fr: detail ? 0.09 : 0.12, plain: true, dep: 0.16 })
      hood(F, 0, 0.98, 2.86)
      for (const g of [-1, 1]) {
        const x0 = g < 0 ? -1.17 : 0.65, S: XY[] = [[x0, 0.95], [x0 + 0.52, 0.95], [x0 + 0.52, g < 0 ? 2.62 : 2.2], ...(detail ? [[x0 + 0.26, 2.5]] as XY[] : []), [x0, g < 0 ? 2.2 : 2.62]]
        const q = detail ? S : [S[0], S[1], S[2], S[3]]
        K.plate(teal, F, q, 0, detail ? 0.08 : 0.07)
        if (detail) for (const h of [1.15, 1.95]) fbox(teal, F, x0 + 0.03, x0 + 0.49, h, h + 0.1, 0.08, 0.12)
      }
    }
    wall(brick, F, [[-F.half(FOOT), FOOT], [F.half(FOOT), FOOT], [F.half(top), top], [-F.half(top), top]], op, brick)
    // corner strips, meeting exactly on the corner
    for (const g of [-1, 1]) {
      const wS = 0.62, e0 = out.half(FOOT) * g, e1 = out.half(top) * g, i0 = (F.half(FOOT) - wS) * g, i1 = (F.half(top) - wS) * g
      poly(brick, [F.P(i0, FOOT, STRIP), F.P(e0, FOOT, STRIP), F.P(e1, top, STRIP), F.P(i1, top, STRIP)], F.N)
      poly(brick, [F.P(i0, FOOT, 0), F.P(i0, FOOT, STRIP), F.P(i1, top, STRIP), F.P(i1, top, 0)], [-F.t[0] * g, -F.t[1] * g, 0])
    }
    if (detail && az === 135) { const x = -F.half(6) + 0.95; limb(slate, F.P(x - 0.1, G, 0.12), F.P(x + 0.26, 12.3, 0.12), 0.05, 0.05, 5) }
  }

  // ===== the gallery ==================================================================
  poly(slate, oct(RG, DECK), [0, 0, 1]); poly(slate, oct(RG, DECK - 0.16), [0, 0, -1]); lift(slate, RG, DECK - 0.16, RG, DECK)
  for (let i = 0; i < 8; i++) {
    const az = 45 * i, o = dir(az), t: XY = [-o[1], o[0]], ap = RG * C, H = ap * T
    const E: Face = { a: [0, 0], b: [0, 0], L: 0, t, o, P: (s: number, h: number, d = 0): V3 => [o[0] * (ap + d) + t[0] * s, o[1] * (ap + d) + t[1] * s, h], N: [o[0], o[1], 0] }
    // carrying beam under the edge, joists under the boards
    fbox(slate, E, -H + 0.55, H - 0.55, DECK - 0.5, DECK - 0.16, -1.35, -1.05, 't')
    const nj = detail ? 7 : 3
    for (let j = 0; j < nj; j++) { const s = -H + 0.75 + ((2 * H - 1.5) * j) / (nj - 1), w = detail ? 0.08 : 0.14; fbox(slate, E, s - w, s + w, DECK - 0.36, DECK - 0.12, -(ap - B1 * C) - 0.1, 0.12) }
    // railing: six posts a side, crossed braces, a rail that runs past the corners
    const f = detail ? 0.06 : 0.09, d0 = -0.2, n = detail ? 5 : 3, x0 = -(ap + d0) * T
    fbox(slate, E, x0 - (detail ? 0.45 : 0), -x0 + (detail ? 0.45 : 0), RAIL - 0.12, RAIL, d0 - 0.07 + (i % 2) * 0.015, d0 + 0.07 + (i % 2) * 0.015, '')
    if (detail) fbox(slate, E, -H, H, DECK, DECK + 0.1, -0.12, 0.05, 'b')
    for (let j = 0; j < n; j++) {
      const a = x0 + ((-2 * x0) * j) / n, b = x0 + ((-2 * x0) * (j + 1)) / n
      fbox(slate, E, a - f, a + f, DECK, RAIL - 0.12, d0 - f, d0 + f, 'tb')
      limb(slate, E.P(a, DECK + 0.1, d0), E.P(b, RAIL - 0.12, d0), detail ? 0.045 : 0.07, detail ? 0.045 : 0.07, 4)
      limb(slate, E.P(b, DECK + 0.1, d0), E.P(a, RAIL - 0.12, d0), detail ? 0.045 : 0.07, detail ? 0.045 : 0.07, 4)
    }
    // struts: one straight up the corner, forking to the sides
    const foot = add(cor(B0 + ((B1 - B0) * 8) / DECK, i, 8.0), [0, 0, 0]), dz = dir(22.5 + az), head: V3 = [dz[0] * (RG - 0.45), dz[1] * (RG - 0.45), DECK - 0.2]
    const base: V3 = [foot[0] - dz[0] * 0.05, foot[1] - dz[1] * 0.05, foot[2]]
    limb(slate, base, head, 0.17, 0.15, 4)
    const fork = mix(base, head, 0.38)
    for (const g of [-1, 1]) { const m = 22.5 + az + g * 45, q = dir(m), c1: V3 = [q[0] * (RG - 1.25), q[1] * (RG - 1.25), DECK - 0.3], c0: V3 = [dz[0] * (RG - 1.25), dz[1] * (RG - 1.25), DECK - 0.3]; limb(slate, fork, mix(c0, c1, 0.34), 0.12, 0.11, 4) }
    // radial beam over the strut
    const rin: V3 = [dz[0] * (B1 - 0.2), dz[1] * (B1 - 0.2), DECK - 0.3], rout: V3 = [dz[0] * (RG + 0.12), dz[1] * (RG + 0.12), DECK - 0.3]
    limb(slate, rin, rout, 0.16, 0.16, 4)
  }

  // ===== the brick storey over it, and the smock ======================================
  for (let i = 0; i < 8; i++) {
    const az = 45 * i, F = side(az, TOWER, 0, TOWER, 1), h = F.half(0), z1 = SKIRT + 0.04, door = az % 180 === 0
    const op: Open[] = door ? [{ s: 0, w: 0.92, h0: DECK + 0.1, h1: 14.2, glass: 'none', fr: 0, dep: 0.12 }] : [{ s: 0, w: 0.56, h0: 12.95, h1: 14.2, lights: 2, trans: [13.37, 13.79], fr: 0.09, plain: true, dep: 0.12 }]
    if (door && !detail) op.length = 0
    wall(brick, F, [[-h, DECK - 0.05], [h, DECK - 0.05], [h, z1], [-h, z1]], op, brick)
    if (door) { flat(white, F, rect(-0.46, 0.46, DECK + 0.1, 14.2), detail ? -0.12 : 0.07); if (detail) { for (const x of [-0.23, 0, 0.23]) fbox(white, F, x - 0.02, x + 0.02, DECK + 0.1, 14.2, -0.12, -0.08, 'ktb'); reveal } }
  }
  lift(slate, 4.6, SKIRT + 0.02, 5.0, SKIRT)
  for (let k = 0; k < SMOCK.length - 1; k++) {
    const [z0, r0] = SMOCK[k], [z1, r1] = SMOCK[k + 1], n = detail ? Math.round((z1 - z0) / 0.42) : 1
    if (n === 1) { lift(slate, r0, z0, r1, z1); continue }
    // courses of slate, each lapping over the one below
    for (let j = 0; j < n; j++) {
      const a = j / n, b = (j + 1) / n, ra = r0 + (r1 - r0) * a, rb = r0 + (r1 - r0) * b, za = z0 + (z1 - z0) * a, zb = z0 + (z1 - z0) * b
      lift(slate, ra + (j || k ? 0.05 : 0), za, rb, zb)
      if (j < n - 1 || k < SMOCK.length - 2) lift(slate, rb, zb, rb + 0.05, zb)
    }
  }
  if (detail) { for (let i = 0; i < 8; i++) for (let k = 0; k < SMOCK.length - 1; k++) limb(slate, cor(SMOCK[k][1] - 0.02, i, SMOCK[k][0]), cor(SMOCK[k + 1][1] - 0.02, i, SMOCK[k + 1][0]), 0.1, 0.1, 6); for (let i = 0; i < 8; i++) limb(slate, cor(5.0, i, SKIRT), cor(5.0, i + 1, SKIRT), 0.07, 0.07, 5) }
  for (let i = 0; i < 8; i++) {
    const az = 45 * i, low = i % 2 === 0, k = low ? 2 : 3, [z0, r0] = SMOCK[k], [z1, r1] = SMOCK[k + 1], F = side(az, r0, z0, r1, z1)
    const [a, b] = low ? [17.06, 17.86] : [19.6, 20.4], w = 0.21
    // a small square window framed in white, standing a little out of the slate
    fbox(white, F, -w - 0.08, w + 0.08, a - 0.08, b + 0.08, -0.02, 0.13)
    flat(win, F, rect(-w, w, a, b), 0.19)
    if (detail) { for (const [p, q, r, s] of [[-w - 0.08, -w, a - 0.08, b + 0.08], [w, w + 0.08, a - 0.08, b + 0.08], [-w, w, b, b + 0.08], [-w, w, a - 0.08, a]]) fbox(white, F, p, q, r, s, 0.13, 0.26); fbox(white, F, -0.03, 0.03, a, b, 0.19, 0.24, 'ktb'); for (const h of [a + 0.29, a + 0.58]) fbox(white, F, -w, w, h - 0.03, h + 0.03, 0.19, 0.235, 'klr') }
    else { fbox(white, F, -w - 0.08, -w, a, b, 0.13, 0.24); fbox(white, F, w, w + 0.08, a, b, 0.13, 0.24); flat(white, F, rect(-0.05, 0.05, a, b), 0.255) }
  }
  // the painted band under the cap
  const Z = 21.8, all = [brick, slate, white, red, teal, win], from = all.map((p: Part) => p.pos.length)
  lift(red, 2.5, Z, 2.68, Z); lift(red, 2.68, Z, 2.68, Z + 0.1); lift(white, 2.66, Z + 0.1, 2.66, Z + 0.4); lift(red, 2.66, Z + 0.4, 2.8, Z + 0.4); lift(red, 2.8, Z + 0.4, 2.8, Z + 0.56); lift(red, 2.8, Z + 0.56, 2.6, Z + 0.58); lift(white, 2.62, Z + 0.56, 2.62, Z + 0.95)

  // ===== the cap: u forward along the shaft, v to its right seen from the front =======
  const f = dir(SAIL_AZ), rt: XY = [-f[1], f[0]]
  const U = (u: number, v: number, z: number): V3 => [f[0] * u + rt[0] * v, f[1] * u + rt[1] * v, z]
  const UN = (u: number, v: number, z: number): V3 => U(u, v, z)
  // stations: u, half width, eave, ridge
  const ST: [number, number, number, number][] = detail
    ? [[2.35, 2.45, 22.72, 25.55], [1.7, 2.78, 22.8, 25.6], [0.8, 3.0, 22.9, 25.52], [-0.2, 3.0, 22.95, 25.4], [-1.0, 2.85, 22.95, 25.2], [-1.8, 2.5, 22.93, 24.8], [-2.45, 2.0, 22.9, 24.35], [-2.8, 1.62, 22.9, 24.0]]
    : [[2.35, 2.45, 22.72, 25.55], [1.0, 2.98, 22.88, 25.55], [-0.6, 2.95, 22.95, 25.3], [-1.9, 2.4, 22.93, 24.7], [-2.8, 1.62, 22.9, 24.0]]
  const SEC: XY[] = detail ? [[1, 0], [0.985, 0.2], [0.93, 0.42], [0.81, 0.64], [0.62, 0.82], [0.38, 0.93], [0.16, 0.985], [0, 1]] : [[1, 0], [0.95, 0.38], [0.74, 0.72], [0.38, 0.93], [0, 1]]
  const prof: XY[] = [...SEC, ...SEC.slice(0, -1).reverse().map(([a, b]: XY) => [-a, b] as XY)]
  const grid = ST.map(([u, w, e, r]: [number, number, number, number]) => prof.map(([a, b]: XY) => U(u, a * w, e + (r - e) * b)))
  {
    const nrm = grid.map((row: V3[], i: number) => row.map((_: V3, j: number): V3 => {
      const p = grid[Math.min(i + 1, grid.length - 1)][j], q = grid[Math.max(i - 1, 0)][j], a = row[Math.min(j + 1, row.length - 1)], b = row[Math.max(j - 1, 0)]
      const s: V3 = [p[0] - q[0], p[1] - q[1], p[2] - q[2]], t: V3 = [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
      let n: V3 = [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]]
      const c = row[j], m = U(0, 0, 21.5); if (n[0] * (c[0] - m[0]) + n[1] * (c[1] - m[1]) + n[2] * (c[2] - m[2]) < 0) n = [-n[0], -n[1], -n[2]]
      const l = Math.hypot(...n); return [n[0] / l, n[1] / l, n[2] / l]
    }))
    const o = [0, 0]
    for (let i = 0; i < grid.length - 1; i++) for (let j = 0; j < prof.length - 1; j++) {
      const [a, b, c, d] = [grid[i][j], grid[i][j + 1], grid[i + 1][j + 1], grid[i + 1][j]], [na, nb, nc, nd] = [nrm[i][j], nrm[i][j + 1], nrm[i + 1][j + 1], nrm[i + 1][j]]
      slate.tri(a, b, c, o, o, o, [na, nb, nc]); slate.tri(a, c, d, o, o, o, [na, nc, nd])
    }
    // end walls and the white soffit down to the band
    const A = grid[0], Bk = grid[grid.length - 1], fo: V3 = [f[0], f[1], 0], bo: V3 = [-f[0], -f[1], 0]
    poly(white, A, fo); poly(white, Bk, bo)
    const loop: V3[] = [...grid.map((r: V3[]) => r[0]), ...[...grid].reverse().map((r: V3[]) => r[r.length - 1])]
    loop.forEach((p: V3, i: number) => {
      const q = loop[(i + 1) % loop.length], inn = (c: V3): V3 => { const l = Math.hypot(c[0], c[1]); return [(c[0] / l) * 2.2, (c[1] / l) * 2.2, Z + 0.8] }
      const a = inn(p), b = inn(q), m: V3 = [p[0] + q[0], p[1] + q[1], -4]
      poly(white, [p, q, b], m); poly(white, [p, b, a], m)
    })
    // verge boards round both ends
    for (const [row, u, s] of [[A, 2.35, 1], [Bk, -2.8, -1]] as [V3[], number, number][]) for (let j = 0; j < row.length - 1; j++) {
      const p = row[j], q = row[j + 1], e = (c: V3, k: number, d: number): V3 => { const cz = 22.9 + (row[(row.length - 1) / 2][2] - 22.9) * 0.4, v = c[0] * rt[0] + c[1] * rt[1]; const l = Math.hypot(v, c[2] - cz) || 1; return U(u + s * d, v + (v / l) * k, c[2] + ((c[2] - cz) / l) * k) }
      const t = 0.07, i2 = -0.16, D = 0.12
      poly(white, [e(p, i2, D), e(q, i2, D), e(q, t, D), e(p, t, D)], s > 0 ? fo : bo)
      const mid = e(mix(p, q, 0.5), 0, 0), hub = U(u, 0, 23.4), oo: V3 = [mid[0] - hub[0], mid[1] - hub[1], mid[2] - hub[2]]
      poly(white, [e(p, t, -0.12), e(q, t, -0.12), e(q, t, D), e(p, t, D)], oo)
      poly(white, [e(p, i2, 0), e(q, i2, 0), e(q, i2, D), e(p, i2, D)], [-oo[0], -oo[1], -oo[2]])
      poly(white, [e(p, t, -0.12), e(q, t, -0.12), e(q, -0.01, -0.12), e(p, -0.01, -0.12)], s > 0 ? bo : fo)
    }
    // the ends of the band where the eave stops
    for (const [row, u, s] of [[A, 2.35, 1], [Bk, -2.8, -1]] as [V3[], number, number][]) for (const g of [0, 1]) { const w = (g ? -1 : 1) * Math.abs(row[0][0] * rt[0] + row[0][1] * rt[1]), z = row[0][2]; poly(white, [U(u - s * 0.12, w * 0.93, z), U(u + s * 0.12, w * 0.93, z), U(u + s * 0.12, w * 1.03, z), U(u - s * 0.12, w * 1.03, z)], [0, 0, -1]) }
  }
  const FF: Face = { a: [0, 0], b: [0, 0], L: 0, t: rt, o: f, P: (s: number, h: number, d = 0): V3 => U(2.35 + d, s, h), N: [f[0], f[1], 0] }
  const RF: Face = { a: [0, 0], b: [0, 0], L: 0, t: [-rt[0], -rt[1]], o: [-f[0], -f[1]], P: (s: number, h: number, d = 0): V3 => U(-2.8 - d, -s, h), N: [-f[0], -f[1], 0] }
  // front: striped boarding, the beam the shaft lies on
  if (detail) for (let j = -6; j <= 6; j++) { const s = j * 0.32, h = 22.72 + 2.6 * Math.pow(Math.max(0, 1 - Math.pow(Math.abs(s) / 2.4, 2.4)), 0.55); if (Math.abs(j) > 0) flat(red, FF, rect(s - 0.055, s + 0.055, 23.4, Math.min(h, 25.3)), 0.07) }
  else for (const s of [-1.35, -0.7, 0.7, 1.35]) flat(red, FF, rect(s - 0.1, s + 0.1, 23.4, 25.0 - Math.abs(s) * 0.5), 0.07)
  fbox(red, FF, -2.0, 2.0, 23.05, 23.4, -0.02, 0.3); fbox(red, FF, -0.55, 0.55, 23.4, 24.6, -0.02, 0.22)
  // rafter ends under the eaves
  if (detail) for (const g of [-1, 1]) for (let j = 0; j < 8; j++) {
    const u = 1.9 - j * 0.55, k = (2.35 - u) / 5.15, w = u > 0.8 ? 2.78 + (1.7 - u) * 0.24 : u > -1 ? 2.95 : 2.95 - (-1 - u) * 0.52
    void k; limb(white, U(u * 0.8, g * (w - 0.95), Z + 0.72), U(u, g * (w - 0.1), 22.86), 0.09, 0.09, 4)
  }
  // rear: gallery platform, a little window, the trestle and the fantail
  fbox(red, RF, -1.3, 1.3, 22.85, 23.05, -0.3, 0.9, ''); fbox(red, RF, -1.3, 1.3, 23.05, 23.25, 0.8, 0.9, 'b'); for (const s of [-1.3, 1.2]) fbox(red, RF, s, s + 0.1, 23.05, 23.25, 0.02, 0.8, 'b')
  if (detail) { flat(win, RF, rect(-0.32, 0.32, 23.35, 23.75), 0.08); for (const [a, b, c, d] of [[-0.4, 0.4, 23.27, 23.35], [-0.4, 0.4, 23.75, 23.83], [-0.4, -0.32, 23.35, 23.75], [0.32, 0.4, 23.35, 23.75], [-0.03, 0.03, 23.35, 23.75]]) fbox(white, RF, a, b, c, d, 0, 0.13); for (const s of [-0.7, 0.7]) limb(white, U(-2.6, s, 22.6), U(-3.55, s, 22.88), 0.1, 0.08, 4) }
  const FU = -3.5, FZ = 27.3, n = detail ? 5 : 4, lr = detail ? 1 : 1.25
  for (const g of [-1, 1]) {
    const top = U(FU, g * 0.3, FZ)
    limb(red, U(-3.5, g * 1.1, 22.95), add(top, [0, 0, 0]), 0.1 * lr, 0.08 * lr, n)
    limb(red, U(-1.75, g * 0.95, 24.35), top, 0.11 * lr, 0.08 * lr, n)
    if (detail) { limb(red, U(-3.05, g * 1.05, 22.95), U(-3.45, g * 0.42, 26.3), 0.07, 0.06, 4); limb(red, U(-3.5, g * 1.05, 23.15), U(-3.5, -g * 0.52, 25.8), 0.05, 0.05, 4); limb(red, U(-2.47, g * 0.68, 25.63), U(-3.5, g * 0.72, 24.75), 0.05, 0.05, 4) }
  }
  if (detail) for (const [u, z, w] of [[-3.5, 24.9, 0.74], [-3.5, 26.1, 0.55], [-2.6, 25.8, 0.67]]) limb(red, U(u, -w, z), U(u, w, z), 0.06, 0.06, 4)
  limb(red, U(FU, -0.45, FZ), U(FU, 0.45, FZ), 0.14, 0.14, detail ? 8 : 6)
  for (let i = 0; i < 8; i++) {
    const a = rad(45 * i + 10), d = (r: number, s: number, v: number): V3 => U(FU + Math.sin(a) * r + Math.cos(a) * s, v, FZ + Math.cos(a) * r - Math.sin(a) * s)
    limb(red, d(0, 0, 0), d(1.0, 0, 0), 0.055 * lr, 0.05 * lr, 4)
    // a tapering white vane, turned out of the plane, with its red spine
    const p = [[0.72, 0.25], [0.72, -0.25], [1.8, -0.37], [1.8, 0.37]] as XY[], tw = 0.45, e = 0.035
    const k = Math.cos(tw), q = Math.sin(tw)
    const L = (g: number): V3[] => p.map(([r, s]: XY) => add(d(r, s * k - g * e * q, s * q + g * e * k), [0, 0, 0]))
    const X = L(1), Y = L(-1)
    const nn: V3 = (() => { const c = Math.cos(a), s = Math.sin(a); return add(U(-c * q, k, 0), [0, 0, s * q]) })()
    poly(white, X, nn); poly(white, Y, [-nn[0], -nn[1], -nn[2]])
    for (let j = 0; j < 4; j++) { const j2 = (j + 1) % 4, cm = mix(mix(X[0], X[2], 0.5), Y[0], 0), m = mix(X[j], X[j2], 0.5); poly(white, [X[j], X[j2], Y[j2], Y[j]], [m[0] - cm[0], m[1] - cm[1], m[2] - cm[2]]) }
    limb(red, d(0.7, 0, 0), d(1.82, 0, 0), 0.085 * lr, 0.08 * lr, 4)
    if (detail) { const b = a + Math.PI / 4, e2 = (t: number): V3 => U(FU + Math.sin(t) * 0.52, 0, FZ + Math.cos(t) * 0.52); limb(red, e2(a), e2(b), 0.035, 0.035, 4) }
  }
  // the two white booms that carry the control chains
  if (detail) { limb(white, U(-2.6, 0.3, 25.0), U(-5.8, 0.3, 25.3), 0.09, 0.07, 5); limb(white, U(-2.6, -0.7, 23.5), U(-8.0, -0.7, 23.25), 0.09, 0.06, 5); limb(red, U(-3.6, -0.7, 22.95), U(-5.8, -0.7, 22.3), 0.05, 0.04, 4) }

  // ===== the sails ====================================================================
  const tilt = rad(7), hub = U(3.8, 0, 24.3), HU = add(U(-Math.sin(tilt), 0, 0), [0, 0, Math.cos(tilt)]), HN = add(U(Math.cos(tilt), 0, 0), [0, 0, Math.sin(tilt)]), HR = U(0, 1, 0)
  limb(red, UN(1.6, 0, 24.16), add(hub, HN, 0.42), 0.34, 0.3, detail ? 8 : 6)
  for (let i = 0; i < 4; i++) {
    const a = rad(60 + 90 * i), b = add([HU[0] * Math.cos(a), HU[1] * Math.cos(a), HU[2] * Math.cos(a)], HR, Math.sin(a)), c = add([-HU[0] * Math.sin(a), -HU[1] * Math.sin(a), -HU[2] * Math.sin(a)], HR, Math.cos(a))
    const off = i % 2 ? 0.17 : -0.17 // the two stocks cross one before the other
    const pit = rad(20)
    /** r along the stock, w across it (clockwise seen from the front), d towards the front. */
    const Q = (r: number, w: number, d: number): V3 => add(add(add(add(hub, HN, off), b, r), c, w * Math.cos(pit) + d * Math.sin(pit)), HN, d * Math.cos(pit) - w * Math.sin(pit))
    /** A solid bar in the sail's own axes. */
    const box = (part: Part, r0: number, r1: number, w0: number, w1: number, d0: number, d1: number, taper = 1) => {
      const q = (r: number, w: number, d: number) => Q(r, r === r1 ? w * taper : w, r === r1 ? d * taper : d), ax = (x: V3): V3 => [x[0] - hub[0] - HN[0] * off, x[1] - hub[1] - HN[1] * off, x[2] - hub[2] - HN[2] * off]
      const eR = b, eW = ax(Q(0, 1, 0)), eD = ax(Q(0, 0, 1)), ng = (v: V3): V3 => [-v[0], -v[1], -v[2]]
      poly(part, [q(r0, w0, d1), q(r1, w0, d1), q(r1, w1, d1), q(r0, w1, d1)], eD); poly(part, [q(r0, w0, d0), q(r1, w0, d0), q(r1, w1, d0), q(r0, w1, d0)], ng(eD))
      poly(part, [q(r0, w1, d0), q(r1, w1, d0), q(r1, w1, d1), q(r0, w1, d1)], eW); poly(part, [q(r0, w0, d0), q(r1, w0, d0), q(r1, w0, d1), q(r0, w0, d1)], ng(eW))
      poly(part, [q(r1, w0, d0), q(r1, w1, d0), q(r1, w1, d1), q(r1, w0, d1)], eR); poly(part, [q(r0, w0, d0), q(r0, w1, d0), q(r0, w1, d1), q(r0, w0, d1)], ng(eR))
    }
    const S0 = 2.25, S1 = 11.75, WD = 1.62
    box(red, 0, 6.0, -0.19, 0.19, -0.19, 0.19); box(red, 6.0, 11.85, -0.17, 0.17, -0.16, 0.16, 0.62)
    // the shutters: bold white slats between the stock and the outer rail
    const N = detail ? 22 : 10, step = (S1 - S0) / N
    for (let j = 0; j < N; j++) { const r = S0 + step * j; box(white, r + 0.02, r + step * (detail ? 0.62 : 0.6), 0.1, WD, -0.025, 0.02) }
    box(white, S1 - 0.1, S1, 0.1, WD, -0.025, 0.02)
    box(red, S0 - 0.03, S1 + 0.03, WD - 0.05, WD + 0.08, -0.08, 0.06)
    // the leading side: a closed board, open for the last third where the brake flaps sit
    box(white, S0, 8.1, -0.56, -0.12, -0.025, 0.01); box(red, S0 - 0.02, S1, -0.66, -0.55, -0.08, 0.06)
    const M = detail ? 5 : 3
    for (let j = 1; j <= M; j++) { const r = 8.1 + ((S1 - 8.1) * j) / M; box(white, r - 0.12, r, -0.58, -0.1, -0.025, 0.01) }
    if (detail) { box(white, 8.1, S1 - 0.1, -0.36, -0.29, -0.025, 0.01); for (const r of [1.1, 3.1, 5.2]) box(red, r, r + 0.16, -0.25, 0.25, -0.25, 0.25) }
  }
  limb(red, add(hub, HN, -0.45), add(hub, HN, 0.55), 0.42, 0.36, 6)

  all.forEach((p: Part, k: number) => { for (let i = from[k] + 1; i < p.pos.length; i += 3) p.pos[i] += CAP })

  // ===== the café wing, a lean-to wrapped round the west half =========================
  {
    // outer rim anticlockwise seen from above would run the other way: listed clockwise from the door side
    const R: XY[] = [[-6.05, -13.45], [-14.05, -5.0], [-14.0, 6.4], [-5.6, 14.5]]
    // the end walls run on into the leaning brickwork, so no wedge opens between them
    const near = (az: number, q: XY): XY => { const d = dir(az), r = B0 - 0.12, p: XY = [d[0] * r, d[1] * r], l = Math.hypot(p[0] - q[0], p[1] - q[1]); return [p[0] + ((p[0] - q[0]) * 0.8) / l, p[1] + ((p[1] - q[1]) * 0.8) / l] }
    const W0 = near(202.5, R[0]), W1 = near(337.5, R[3])
    const HI = 4.33, LO = 3.0, OV = 0.18
    const dirTo = (p: XY, q: XY, k: number): XY => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [p[0] + ((q[0] - p[0]) * k) / l, p[1] + ((q[1] - p[1]) * k) / l] }
    const FL = 2.7, m0 = dirTo(W0, R[0], FL), m1 = dirTo(W1, R[3], FL)
    const k2 = dir(247.5), k3 = dir(292.5), I: XY[] = [m0, [k2[0] * 7.3, k2[1] * 7.3], [k3[0] * 7.3, k3[1] * 7.3], m1]
    const at = (p: XY, z: number): V3 => [p[0], p[1], z]
    // roof: flat against the mill, then sloping to the rim
    const inner: XY[] = [W0, [k2[0] * 4.9, k2[1] * 4.9], [k3[0] * 4.9, k3[1] * 4.9], W1]
    for (let i = 0; i < 3; i++) {
      poly(slate, [at(inner[i], HI), at(I[i], HI), at(I[i + 1], HI), at(inner[i + 1], HI)], [0, 0, 1])
      poly(slate, [at(I[i], HI), at(R[i], LO), at(R[i + 1], LO)], [0, 0, 1]); poly(slate, [at(I[i], HI), at(R[i + 1], LO), at(I[i + 1], HI)], [0, 0, 1])
      // corrugation
      if (detail) { const nr = 9; for (let j = 1; j < nr; j++) { const t = j / nr, p = mix(at(I[i], HI), at(I[i + 1], HI), t), q = mix(at(R[i], LO), at(R[i + 1], LO), t); const on = (x: V3, y: V3, u: number) => mix(x, y, u); void on; limb(slate, add(p, [0, 0, 0.0]), add(q, [0, 0, 0.0]), 0.055, 0.055, 4) } }
    }
    const wallTo = (p: XY, q: XY) => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), t: XY = [(q[0] - p[0]) / l, (q[1] - p[1]) / l], o: XY = [t[1], -t[0]]; const F: Face = { a: p, b: q, L: l, t, o, P: (s: number, h: number, d = 0): V3 => [p[0] + t[0] * s + o[0] * d, p[1] + t[1] * s + o[1] * d, h], N: [o[0], o[1], 0] }; return F }
    // outer walls: anticlockwise from above, so R runs backwards
    const ring: XY[] = [W1, R[3], R[2], R[1], R[0], W0]
    const FA: Face[] = []
    for (let i = 0; i < 5; i++) {
      const F = wallTo(ring[i], ring[i + 1]); FA.push(F)
      const gable = i === 0 || i === 4, br = i === 0 ? FL : F.L - FL
      const top = (s: number) => (!gable ? LO : i === 0 ? (s < br ? HI : HI + ((LO - HI) * (s - br)) / (F.L - br)) : s > br ? HI : LO + ((HI - LO) * s) / br)
      const outline: XY[] = gable ? [[0, FOOT], [F.L, FOOT], [F.L, top(F.L)], [br, HI], [0, top(0)]] : [[0, FOOT], [F.L, FOOT], [F.L, LO], [0, LO]]
      for (const t of triangulate(outline)) poly(slate, t.map(([s, h]: XY) => F.P(s, h)), F.N)
      // brick plinth and the pale fascia
      const x0 = i === 0 ? 0.6 : 0, x1 = i === 4 ? F.L - 0.6 : F.L
      fbox(brick, F, x0, x1, FOOT, G + 0.32, 0, 0.07)
      const seg: [number, number][] = gable ? (i === 0 ? [[0.3, br], [br, F.L]] : [[0, br], [br, F.L - 0.3]]) : [[0, F.L]]
      for (const [a, b] of seg) {
        const q = (s: number, e: number, d: number) => F.P(s, top(s) + e, d), e0 = -0.3, e1 = 0.1
        const aa = a === 0 && i > 0 ? -OV * 0.4 : a, bb = b === F.L && i < 4 ? F.L + OV * 0.4 : b, zt = (s: number, e: number, d: number): V3 => { const c = Math.min(b, Math.max(a, s)), z = top(c) + e; const v = F.P(s, z, d); return v }
        void q
        poly(white, [zt(aa, e0, OV), zt(bb, e0, OV), zt(bb, e1, OV), zt(aa, e1, OV)], F.N)
        poly(white, [zt(aa, e1, OV), zt(bb, e1, OV), zt(bb, e1, -0.05), zt(aa, e1, -0.05)], [0, 0, 1])
        poly(white, [zt(aa, e0, OV), zt(bb, e0, OV), zt(bb, e0, 0), zt(aa, e0, 0)], [0, 0, -1])
        poly(white, [zt(aa, e1, -0.05), zt(bb, e1, -0.05), zt(bb, -0.05, -0.05), zt(aa, -0.05, -0.05)], [-F.N[0], -F.N[1], 0])
        for (const [s, k] of [[aa, -1], [bb, 1]]) poly(white, [zt(s, e0, 0), zt(s, e0, OV), zt(s, e1, OV), zt(s, e1, -0.05), zt(s, -0.05, -0.05)], [F.t[0] * k, F.t[1] * k, 0])
      }
      if (detail) { // standing seams of the metal cladding
        const ns = Math.floor(F.L / 0.62)
        for (let j = 1; j < ns; j++) { const s = (F.L * j) / ns; if ((i === 0 && s < 9.4) || (i === 4 && s > F.L - 2.6)) continue; fbox(slate, F, s - 0.025, s + 0.025, G + 0.32, top(s) - 0.3, 0, 0.06, 'ktb') }
      }
    }
    // east end: the glazed bays towards the terrace; door-side: the glass strip by the mill
    const glaze = (F: Face, a: number, b: number, h0: number, h1: number, cols: number, tr: number[]) => {
      flat(win, F, rect(a, b, h0, h1), 0.07); const w = detail ? 0.05 : 0.07
      for (let j = 0; j <= cols; j++) { const s = a + ((b - a) * j) / cols; fbox(white, F, s - w, s + w, h0 - w, h1 + w, 0, 0.14) }
      for (const h of [h0, ...tr, h1]) for (let j = 0; j < cols; j++) fbox(white, F, a + ((b - a) * j) / cols + w, a + ((b - a) * (j + 1)) / cols - w, h - w, h + w, 0, 0.14, 'klr')
    }
    glaze(FA[0], 1.55, 3.8, G + 0.05 + 0.45, 3.85, 1, [2.7]); glaze(FA[0], 4.3, 7.7, 1.25, 2.95, detail ? 3 : 2, []); glaze(FA[0], 8.2, 9.2, 1.4, 2.5, 1, [])
    glaze(FA[4], FA[4].L - 2.4, FA[4].L - 1.35, G + 0.45, 3.8, 1, [2.5])
    // kitchen vents on the roof
    if (detail) {
      K.lathe(slate, -9.6, 3.6, [[0.2, 3.6], [0.2, 5.6]], 8); for (const [x, y] of [[-10.6, -1.5], [-7.2, 9.0]]) { K.lathe(slate, x, y, [[0.16, 3.4], [0.16, 4.35]], 8); K.lathe(slate, x, y, [[0.38, 4.35], [0.3, 4.55], [0.0, 4.62]], 8, { bottom: true }) }
    }
  }

  // up to the terrace on the map's ground (y is the height in the stored frame)
  for (const p of all) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += LIFT

  const S = (part: Part, material: MaterialSpec) => ({ part, material })
  return [S(brick, finish('clinker', 0x875b47)), S(slate, finish('slate-timber', 0x968e84)), S(white, finish('white-paint', 0xe8e3d9)), S(red, finish('mill-red', 0x9c3a3b)), S(teal, finish('door-teal', 0x3f7d84)), S(win, PALETTE.window)]
}
if (import.meta.main) await save('bremen-muehle-am-wall', (detail: boolean) => dropHidden(build(detail)))
