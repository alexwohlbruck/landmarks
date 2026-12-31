/**
 * Winston Tower, 301 North Main Street, Winston-Salem, NC (Cameron Associates,
 * Albert B. Cameron, 1963-66; the former Wachovia Building). An International
 * Style slab of bronze-tinted glass and pale opaque bands behind thin steel
 * mullions, with a deep metal crown floating over a recessed observation deck.
 * The crown read WINSTON TOWER until at least January 2023 and carries the
 * sign of Truliant, which bought the naming rights in 2021, in photos from
 * February 2025 on.
 *
 * WHICH BUILDING: OSM way/599961953 (21 levels, 200 West 2nd Street) is the
 * BB&T Financial Center, not this tower. Winston Tower is way/601147638, which
 * has no name in OSM, with part way/1110367965 (29 levels, 125 m). It fills the
 * block between Main, Church, West 3rd and West 4th Streets, as the National
 * Register nomination says, with the Reynolds Building across 4th Street.
 *
 * SOURCES
 * - OSM: the outline and part above, for the position and bearing (352.25).
 * - National Register nomination, "Wachovia Building", Laura A. W. Phillips,
 *   2000 (https://files.nc.gov/ncdcr/nr/FY2615.pdf): plan 83 x 200 ft; bays of
 *   8 ft; glass 9 ft 3 in and bands 3 ft 9 in high; mullions standing 8 in
 *   proud, doubled on the lowest glass storey; seven posts and glass recessed
 *   10 ft on Main Street, repeated under the crown; cast-stone base; a plain
 *   cast-stone annex of four levels, 28 ft deep, on the Church Street side.
 *   Its bridge over Church Street is gone from the current orthophoto and OSM.
 * - USGS lidar, USGS_LPC_NC_Phase4_Forsyth_2017_LAS_2019 (flown 2017), 0.5 m
 *   grid: slab, annex, the low deck on Church Street, roof plant and masts.
 * - NC OneMap latest orthophoto (services.nconemap.gov; "NC OneMap terms: free
 *   and unrestricted use"): roof plant, the signs, the lower roofs.
 * - Published: 410 ft (125 m), 29 floors, listed 2001; Truliant's naming
 *   rights (https://en.wikipedia.org/wiki/Winston_Tower). By lidar the crown
 *   is 120 m over Church Street and the plant on the roof reaches 126 m.
 * - Photos, all Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...):
 *   "Top of the Winston Tower, Winston-Salem, 2025-03-01.jpg", Cbaile19, CC0:
 *     crown, fins, bands. The sign is drawn from this one.
 *   "Winston Tower, Winston-Salem, 2025-02-28-1.jpg", Cbaile19, CC0: west face.
 *   "Winston Tower & the Reynolds Building.jpg", Candeadly, CC BY 4.0: east
 *     and north faces, masts and roof plant.
 *   "Buildings in downtown Winston-Salem, North Carolina.jpg", Indy beetle,
 *     CC0: west and south faces, lobby.
 *   "2009-04-24 Winston Tower.jpg", Ildar Sagdejev, CC BY-SA 4.0.
 *   "Winston Tower (31723861485).jpg", Paul Sableman, CC BY 2.0: from above.
 *   "Downtown Winston-Salem (31577007532).jpg", Paul Sableman, CC BY 2.0:
 *     west face down to the street.
 *   "Top of the Winston Tower at night, Winston-Salem, 2025-03-01.jpg",
 *     Cbaile19, CC0: the lit sign and the violet band under the crown.
 *
 * FRAME: heights below are lidar metres over 276.2 m, lowered by BASE, the
 * ground on Church Street, one storey below the plaza on Main Street.
 *
 * MEASURED: all blocks and heights. PUBLISHED: bay, storey and post counts.
 * FROM PHOTOS: crown and recess heights (scaled to a storey), the sign,
 * colours. ESTIMATED: masts as plain tapered posts (they are lattice), and the
 * band of windows on Church Street: no open photo shows that side, so the
 * annex and the deck are otherwise plain. The lidar slab is 1 m or so larger
 * than OSM's and is used. Night: the letters are white when lit and the band
 * under the crown violet; both share one blue here, to keep to six materials.
 * The sign is lettered because it is what the tower is known by today.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'

type XY = [number, number]
type Mat = 'glass' | 'spandrel' | 'trim' | 'crown' | 'blue' | 'sun'

const ANCHOR = { lng: -80.2435417, lat: 36.0982142, bearing: 352.25 }
const BASE = 3
/** The slab in plan, and the two lower blocks east of it. */
const W = -24.9, E = 3, S = -31.5, N = 30.4
const MID = { e: 11.6, s: -30.5, n: 28.8, h: 27.8 }, LOW = { e: 25.1, s: -31.3, n: 30.1, h: 9.3 }
/** Main Street's plaza, the underside of the glass, its top, and the foot of its taller top band. */
const STREET = 8.6, SOFFIT = 14.2, TOP = 116.2, CAP = 114.1
/** 25 storeys of 13 ft: 9 ft 3 in of glass and a 3 ft 9 in band. */
const FLOORS = 25, FLOOR = 3.96, BAND = 1.14
/** Posts on a long and a short side, in the lobby and under the crown alike. */
const POSTS = [7, 3]
const CROWN: XY = [118, 123]

function build(detail: boolean) {
  const P: Record<Mat, Part> = { glass: new Part(), spandrel: new Part(), trim: new Part(), crown: new Part(), blue: new Part(), sun: new Part() }
  const Z = (h: number) => Math.max(0, h - BASE)
  const rect = (x0: number, x1: number, y0: number, y1: number, h: number): V3[] => [[x0, y0, Z(h)], [x1, y0, Z(h)], [x1, y1, Z(h)], [x0, y1, Z(h)]]
  const box = (m: Mat, x0: number, x1: number, y0: number, y1: number, h0: number, h1: number, o: { top?: Mat | null; foot?: boolean } = {}) => {
    P[m].loft([rect(x0, x1, y0, y1, h0), rect(x0, x1, y0, y1, h1)])
    if (o.top !== null) P[o.top ?? m].cap(rect(x0, x1, y0, y1, h1), true)
    if (o.foot) P[m].cap(rect(x0, x1, y0, y1, h0), false)
  }
  /** A block with a parapet round a sunk roof. */
  const block = (m: Mat, x0: number, x1: number, y0: number, y1: number, h0: number, h1: number, rim: number, sink: number, roof: Mat) => {
    const r = (d: number, h: number) => rect(x0 + d, x1 - d, y0 + d, y1 - d, h)
    P[m].loft([r(0, h0), r(0, h1 - 0.2), r(0.15, h1), r(rim, h1), r(rim, h1 - sink)])
    P[roof].cap(r(rim, h1 - sink), true)
  }

  /** The slab's four faces seen from outside: u from the left edge, `out` off the wall. */
  type Face = { len: number; p: (u: number, h: number, out?: number) => V3; from: number }
  const faces: Record<'south' | 'east' | 'north' | 'west', Face> = {
    south: { len: E - W, p: (u, h, o = 0) => [W + u, S - o, Z(h)], from: SOFFIT },
    east: { len: N - S, p: (u, h, o = 0) => [E + o, S + u, Z(h)], from: SOFFIT },
    north: { len: E - W, p: (u, h, o = 0) => [E - u, N + o, Z(h)], from: SOFFIT },
    west: { len: N - S, p: (u, h, o = 0) => [W - o, N - u, Z(h)], from: SOFFIT },
  }
  const panel = (m: Mat, f: Face, u0: number, u1: number, h0: number, h1: number, out: number) => P[m].quad(f.p(u0, h0, out), f.p(u1, h0, out), f.p(u1, h1, out), f.p(u0, h1, out))
  const bar = (m: Mat, f: Face, u0: number, u1: number, h0: number, h1: number, out: number) => {
    panel(m, f, u0, u1, h0, h1, out)
    P[m].quad(f.p(u0, h0), f.p(u0, h0, out), f.p(u0, h1, out), f.p(u0, h1))
    P[m].quad(f.p(u1, h0, out), f.p(u1, h0), f.p(u1, h1), f.p(u1, h1, out))
    P[m].quad(f.p(u0, h1, out), f.p(u1, h1, out), f.p(u1, h1), f.p(u0, h1))
    P[m].quad(f.p(u0, h0), f.p(u1, h0), f.p(u1, h0, out), f.p(u0, h0, out))
  }

  // ---- The slab: one skin of glass with spandrels and fins in front of it.
  P.glass.loft([rect(W, E, S, N, SOFFIT), rect(W, E, S, N, TOP)])
  P.crown.cap(rect(W, E, S, N, TOP), true)
  for (const [name, f] of Object.entries(faces)) {
    const long = f.len > 40, fins = long ? 26 : 11, pitch = f.len / fins
    // East of the slab the middle block hides the lowest storeys.
    const foot = name === 'east' ? MID.h : SOFFIT
    bar('trim', f, 0, f.len, SOFFIT - 0.9, SOFFIT, 0.12)
    const band = (h0: number, h1: number) => { if (h1 > foot) panel('spandrel', f, 0, f.len, h0, h1, 0.06) }
    // The real band is a quarter of a storey; the low model takes every other one, deeper.
    for (let i = 1; i < FLOORS; i += detail ? 1 : 2) {
      const h = CAP - (detail ? i : i + 1) * FLOOR, half = detail ? BAND / 2 : 0.8
      if (h - half > SOFFIT + 1) band(h - half, h + half)
    }
    band(CAP, TOP)
    if (foot === SOFFIT) band(SOFFIT, CAP - FLOORS * FLOOR + BAND / 2)
    const step = detail ? 1 : 2, w = detail ? 0.11 : 0.18
    for (let i = 0; i < fins; i += step) {
      const u = (i + (detail ? 0.5 : fins % 2 ? 0.5 : 1)) * pitch
      bar('trim', f, u - w, u + w, foot === SOFFIT ? SOFFIT : foot, TOP + 0.35, detail ? 0.32 : 0.3)
    }
    // The lowest storey has a mullion between each pair of fins as well.
    if (detail && foot === SOFFIT) for (let i = 0; i < fins - 1; i++) bar('trim', f, (i + 1) * pitch - 0.09, (i + 1) * pitch + 0.09, SOFFIT, CAP - (FLOORS - 1) * FLOOR, 0.25)
  }

  // ---- The recessed top storey, with white posts and the lit band, under the crown.
  {
    const d = 1.9
    box('crown', W + d, E - d, S + d, N - d, TOP, CROWN[0], { top: null })
    P.blue.loft([rect(W + d - 0.08, E - d + 0.08, S + d - 0.08, N - d + 0.08, CROWN[0] - 0.75), rect(W + d - 0.08, E - d + 0.08, S + d - 0.08, N - d + 0.08, CROWN[0] - 0.2)])
    for (const f of Object.values(faces)) {
      const n = POSTS[f.len > 40 ? 0 : 1], gap = f.len / n
      for (let i = 0; i < n; i++) {
        const u = (i + 0.5) * gap, r = detail ? 0.32 : 0.4, at = (a: number, o: number): XY => { const q = f.p(a, 0, o); return [q[0], q[1]] }
        const a = at(u - r, -0.45), b = at(u + r, -0.45 - 2 * r)
        box('trim', Math.min(a[0], b[0]), Math.max(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[1], b[1]), TOP, CROWN[0], { top: null })
      }
    }
    const o = 0.25
    block('crown', W - o, E + o, S - o, N + o, CROWN[0], CROWN[1], 0.7, 0.9, 'crown')
    P.crown.cap(rect(W - o, E + o, S - o, N + o, CROWN[0]), false)
    // White edges along the top and bottom of the band.
    if (detail) for (const f of Object.values(faces)) for (const h of [CROWN[0], CROWN[1] - 0.45]) {
      const g: Face = { ...f, p: (u, z, out = 0) => f.p(u, z, out + o) }
      bar('trim', g, -o, f.len + o, h, h + 0.25, 0.1)
    }
  }

  // ---- Roof plant and masts, from the lidar.
  {
    const deck = CROWN[1] - 0.9
    box('crown', -22, -6.2, -7.6, 2.2, deck, 126, {})
    box('crown', -13.2, -8.6, 6.8, 16.8, deck, 129.2)
    box('crown', -13.2, -8.6, -19, -9.2, deck, 129.2)
    const mast = (x: number, y: number, r: number, h: number) => {
      const lo = rect(x - r, x + r, y - r, y + r, deck), hi = rect(x - r * 0.45, x + r * 0.45, y - r * 0.45, y + r * 0.45, h)
      P.trim.loft([lo, hi])
      P.trim.cap(hi, true)
    }
    mast(-7.2, -24, 0.75, 143)
    mast(-3.8, 12.5, 0.7, 137.5)
    if (detail) {
      mast(-14, 14, 0.4, 131)
      for (const h of [138.4, 141.4]) box('trim', -9, -5.4, -24.12, -23.88, h, h + 0.25, { foot: true })
      box('trim', -5.4, -2.2, 12.4, 12.6, 135.6, 135.85, { foot: true })
      for (const [x, y] of [[-11, 9.4], [-11, 14.2], [-11, -11.8], [-11, -16.4]]) box('crown', x - 1.6, x + 1.6, y - 1.6, y + 1.6, 129.2, 129.9)
    }
  }

  // ---- The sign on both long faces: heavy sans capitals and a rising sun behind them.
  const T = 3.35, K = 1.02, c = K / 2, t = T - c
  const letter = (f: (p: Pen) => Pen) => f(new Pen())
  const n = detail ? 5 : 3
  const word: [number, Pen][] = [
    [0, letter((p) => p.moveTo([0, t]).lineTo([2.7, t]).moveTo([1.35, t - c]).lineTo([1.35, 0]))],
    [4.35, letter((p) => p.moveTo([c, 0]).lineTo([c, T]).moveTo([2 * c, t]).lineTo([1.5, t]).arc([1.5, t - 0.72], -Math.PI, n + 1).lineTo([2 * c, t - 1.44]).moveTo([1.35, t - 1.6]).lineTo([2.35, 0]))],
    [8.6, letter((p) => p.moveTo([c, T]).lineTo([c, 1.45]).arc([c + 1, 1.5], Math.PI, n + 2).lineTo([c + 2, T]))],
    [13.3, letter((p) => p.moveTo([c, T]).lineTo([c, 0]).moveTo([2 * c, c]).lineTo([2.4, c]))],
    [17.4, letter((p) => p.moveTo([c, T]).lineTo([c, 0]))],
    [25.3, letter((p) => p.moveTo([c, 0]).lineTo([c, T]).moveTo([c + 0.35, T - 0.75]).lineTo([2.75 - 0.35, 0.75]).moveTo([2.75, 0]).lineTo([2.75, T]))],
    [30.2, letter((p) => p.moveTo([0, t]).lineTo([2.7, t]).moveTo([1.35, t - c]).lineTo([1.35, 0]))],
  ]
  /** The A's two broad legs, which taper to a blunt apex, and its bar. */
  const LEGS: XY[][] = [[[0, 0], [1.12, 0], [2.2, T], [1.15, T]], [[2.43, 0], [3.55, 0], [2.4, T], [1.35, T]], [[0.9, 0.55], [2.65, 0.55], [2.4, 1.35], [1.15, 1.35]]]
  for (const f of [faces.west, faces.east]) {
    const left = 14.6, foot = CROWN[0] + 0.85, off = 0.25
    const place = (u: number, v: number, w: number): V3 => f.p(left + u, foot + v, off + w)
    for (const [u, pen] of word) strokes(P.blue, new Pen().add(pen, u).paths, { lines: [], width: K, depth: 0.75, place })
    for (const leg of LEGS) {
      const at = (w: number) => leg.map(([a, b]) => place(20 + a, b, w))
      P.blue.cap(at(0.75), true)
      P.blue.loft([at(0), at(0.75)])
    }
    // The sun stands behind the letters on the roof edge: a crescent and ten
    // rays, swinging down over the band at its right end.
    const cu = 8.2, cv = 120.9 - foot
    const slab = (pts: XY[]) => {
      const front = pts.map(([a, b]) => place(a, b, 0.4)), back = pts.map(([a, b]) => place(a, b, 0.08))
      P.sun.cap(front, true)
      P.sun.cap(back, false)
      P.sun.loft([back, front])
    }
    const pol = (r: number, a: number): XY => [cu + r * Math.cos((a * Math.PI) / 180), cv + r * Math.sin((a * Math.PI) / 180)]
    const LEFT = 142, SPAN = 15.8
    for (let i = 0; i < 10; i++) {
      const a1 = LEFT - i * SPAN, a0 = a1 - SPAN, thick = 0.25 + i * 0.12
      const reach = [9, 9.5, 10, 10.4, 10.6, 10.6, 10.3, 9.7, 8.9, 8][i]
      if (thick > 0) slab([pol(5.5 - thick, a0), pol(5.5, a0), pol(5.5, a1), pol(5.5 - thick, a1)])
      slab([pol(5.4, a0 + 0.8), pol(reach, (a0 + a1) / 2 - 1), pol(5.4, a1 - 0.8)])
    }
  }

  // ---- Below the slab. Main Street is on the uphill, west side: a lobby set
  // back behind white posts. The street sides run down to the low east blocks.
  {
    const back = 3.05
    P.trim.loft([rect(W + back, E, S, N, STREET - 5.6), rect(W + back, E, S, N, STREET)])
    box('glass', W + back, E, S + 0.6, N - 0.6, STREET, SOFFIT - 0.9, { top: null })
    P.trim.cap(rect(W + back, E, S, N, STREET), true)
    // The pavement under the overhang and its retaining wall down the slope.
    box('trim', W, W + back, S, N, BASE, STREET - 0.05)
    P.trim.cap(rect(W, E, S, N, SOFFIT - 0.9), false)
    for (let i = 0; i < POSTS[0]; i++) {
      const y = S + ((N - S) * (i + 0.5)) / POSTS[0], r = 0.45
      box('trim', W + 0.15, W + 0.15 + 2 * r, y - r, y + r, STREET - 0.1, SOFFIT - 0.9, { top: null })
    }
    // Solid ends on the side streets.
    for (const [y0, y1] of [[S, S + 0.65], [N - 0.65, N]]) box('trim', W + 9, E, y0, y1, STREET, SOFFIT - 0.9, { top: null })
    // The lobby's glazing bars.
    if (detail) for (let y = S + 3; y < N - 1; y += 4.42) box('trim', W + back - 0.25, W + back, y - 0.15, y + 0.15, STREET, SOFFIT - 0.9, { top: null })
  }
  block('trim', E - 0.5, MID.e, MID.s, MID.n, BASE, MID.h, 0.5, 0.8, 'crown')
  block('trim', MID.e - 0.5, LOW.e, LOW.s, LOW.n, BASE, LOW.h, 0.5, 0.8, 'crown')
  {
    const f = (u: number, h: number): V3 => [LOW.e + 0.05, LOW.s + u, Z(h)]
    const n = detail ? 14 : 7, gap = (LOW.n - LOW.s) / n
    for (let i = 0; i < n; i++) P.glass.quad(f((i + 0.15) * gap, 4.6), f((i + 0.85) * gap, 4.6), f((i + 0.85) * gap, 7.6), f((i + 0.15) * gap, 7.6))
  }
  P.crown.cap([[W, S, 0], [LOW.e, LOW.s, 0], [LOW.e, LOW.n, 0], [W, N, 0]], false)

  // Glass #6d7274 in shade and #8f8d86 reflecting cloud; spandrels #b5c7bd;
  // crown #b9b7b3. The sign's blue is #274e93, its yellow #e0b92c.
  const swatch: Record<Mat, { name: string; color: number; roughness?: number }> = {
    glass: { ...PALETTE.window, color: 0x707a80 },
    spandrel: finish('spandrel-green', 0xcfdfd6),
    trim: finish('white-metal', 0xf4f2ec),
    crown: finish('crown-metal', 0xc3c4c3),
    blue: finish('neon-truliant-blue', 0x3d55b0),
    sun: finish('neon-truliant-sun', 0xeabf2f),
  }
  return (Object.keys(P) as Mat[]).map((m) => ({ part: P[m], material: swatch[m] }))
}

for (const detail of [false, true]) {
  const parts = build(detail)
  if (process.env.STATS) for (const { part, material } of parts) console.log(material.name, part.triangles)
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  const glb = writeGlb('Winston Tower', parts, {
    license: 'CC0-1.0', bearing: ANCHOR.bearing, elevation: 0, anchor: [ANCHOR.lat, ANCHOR.lng], height: 140,
    frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  })
  const [maxTriangles, maxBytes] = detail ? [40000, 1.5e6] : [6500, 250_000]
  const out = new URL(`../models/wsnc-winston-tower${detail ? '.detail' : ''}.glb`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${(glb.length / 1024).toFixed(0)} KiB`)
  if (triangles > maxTriangles || glb.length > maxBytes) throw new Error(`over budget: ${triangles} triangles, ${glb.length} bytes`)
}
