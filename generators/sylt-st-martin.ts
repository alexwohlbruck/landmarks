/**
 * St. Martin, Morsum, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-st-martin.ts
 *
 * Small towerless Romanesque church: whitewashed walls on granite ashlar, a
 * slate nave roof, lead on the choir and the round apse, and the red-tiled
 * porch of 1793 (renewed 1933, now the vestry) on the south side. The wooden
 * belfry in the churchyard stands apart: sylt-st-martin-glockenturm.ts.
 * Walls, roofs and reliefs come from the kit in sylt-st-severin.ts.
 *
 * Map frame: x along the church towards the east end, y to its left (north
 * side), z up, metres. Bearing 9.41. Anchor 8.4329 54.8678; y = 0 is the ground
 * at the walls, level within 0.2 m on the map's terrain.
 *
 * Measured, (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0,
 * https://geodaten.schleswig-holstein.de: 0.2 m surface model (2024), 1 m bare
 * earth, aerial photo and LoD2 roof forms. Ridge and eaves of nave
 * (11.07 / 5.95), choir (9.05 / 4.65), apse (7.35 / 4.2) and porch
 * (4.95 / 2.35), roof plan, skylights. The walls stand about 0.25 m inside the
 * roof edges; the LoD2 outline is over a metre narrower than the nave roof in
 * the aerial and was not used for widths.
 * From photos, by fitting a camera to measured corners: openings, friezes,
 * granite, iron anchors and dates (+-0.2 m), and the porch's depth (5.2 m south
 * of the axis, +-0.4 m: trees hide it from above).
 * Published (https://de.wikipedia.org/wiki/St._Martin_(Morsum)): materials,
 * slate of 1895 on the nave, friezes, the dates and the sundial of 1759.
 *
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 * - Morsum_St._Martin_Sylt_(1).jpg, Morsum_St._Martin_Sylt_(2).jpg, Morsum_St._Martin_(4).jpg, Wikiwal, CC BY-SA 4.0: south-east, a door, north side
 * - Morsum_Kirche.jpg and Morsum_Kirche_Vorhaus.jpg, Uwe Barghaan, CC BY 3.0: north-east, south side
 * - Martinskirche_Morsum.jpg, Holger Weinandt, CC BY-SA 3.0 de: north-west
 *
 * Doubts: the nave's south wall is half hidden by a tree in the only photo of
 * it; its two brick-framed windows, door and small window are placed from that
 * photo (+-0.5 m), and a further window behind the porch is not known. The
 * chimney of the 2006 and 2008 photos is gone in 2018 and 2024 and is left out.
 * The small white shed west of the church stands apart and is not modelled.
 */
import { Part } from './mesh'
import { finish, PALETTE } from './palette'
import { archBand, type Face, flat, gable, GRANITE, halfCone, hatch, lattice, type Layer, LEAD, outline, type Opening, rect, relief, ribs, type Roof, roofTop, round, span, stroke, type UZ, wall, WHITE, write } from './sylt-st-severin'

const NAVE = { x0: -18, x1: 0, y: 3.35, h: 4.7 }
const NR: Roof = { axis: 'x', at: 3.35, from: -18.15, to: 0.15, ridge: 11.07, half: 4.95, eaves: 5.95, t: 0.2 }
const CHOIR = { x0: -0.1, x1: 6.15, y: 3.65, h: 4.1 }
const CR: Roof = { axis: 'x', at: 3.65, from: -0.05, to: 6.3, ridge: 9.05, half: 4.32, eaves: 4.65, t: 0.2 }
const APSE = { x: 6.1, y: 3.65, r: 3.35 }
const HALL = { x0: -4.2, x1: 2.45, y0: -5.2 }
const HR: Roof = { axis: 'y', at: -0.87, from: -5.3, to: -0.35, ridge: 4.95, half: 3.45, eaves: 2.35, t: 0.18 }

function build(detail: boolean): Layer[] {
  const white = new Part(), slate = new Part(), lead = new Part(), tile = new Part(), granite = new Part(), glass = new Part()
  const N = detail ? 10 : 8
  const all = (part: Part) => [{ part, to: () => 1e6 }]
  const under = (r: Roof, b: number) => roofTop(r, b) - r.t * 0.5
  const inset = (P: Face, d: number): Face => (u, z, q = 0) => P(u, z, d + q)
  const slit = (u: number, z0: number, z1: number, w = 0.95): Opening => ({ u, w, z0, z1, head: 'round', n: N, fill: glass, depth: 0.4, back: { w: w * 0.6, z0: z0 + 0.15, z1: z1 - 0.22 }, reveal: white })
  /** A small window with its white frame, set in the wall. */
  const small = (u: number, z0: number, w = 0.7, h = 0.55): Opening => ({ u, w, z0, z1: z0 + h, head: 'flat', fill: glass, depth: 0.12, reveal: white })
  const casement = (P: Face, u: number, w: number, z0: number, h: number) => {
    // a white frame all round, a little proud of the wall, and four panes
    const F = inset(P, 0.12), f = 0.075, x0 = u - w / 2, x1 = u + w / 2, z1 = z0 + h
    for (const q of [rect(x0, x0 + f, z0, z1), rect(x1 - f, x1, z0, z1), rect(x0 + f, x1 - f, z0, z0 + f), rect(x0 + f, x1 - f, z1 - f, z1)]) relief(white, F, q, 0.16)
    relief(white, F, rect(u - 0.03, u + 0.03, z0 + f, z1 - f), 0.1)
    for (const [a, b] of [[x0 + f, u - 0.03], [u + 0.03, x1 - f]]) relief(white, F, rect(a, b, z0 + h / 2 - 0.03, z0 + h / 2 + 0.03), 0.1)
  }
  /** A door under a stone tympanum and a round brick arch. */
  const portal = (u: number): Opening => ({ u, w: 1.45, z0: 0.12, z1: 2.55, head: 'round', n: N, fill: granite, depth: 0.28, reveal: granite })
  const leaf = (P: Face, u: number) => { relief(slate, inset(P, 0.28), rect(u - 0.45, u + 0.45, 0.12, 1.8), 0.07); archBand(tile, P, u, 1.82, 0.73, 1.05, 0.07, N) }

  // Nave
  const n0 = NAVE.y - NAVE.h, n1 = NAVE.y + NAVE.h
  const nS = flat(0, n0, 1, 0), nN = flat(0, n1, -1, 0), nE = flat(NAVE.x1, n0, 0, 1), nW = flat(NAVE.x0, n1, 0, -1)
  const nTop = () => under(NR, NAVE.h), nPeak = (u: number) => under(NR, u - NAVE.h)
  const stone = (z: (u: number) => number) => [{ part: granite, to: z }, { part: white, to: () => 1e6 }]
  const winN = [3.2, 8, 12.4], doorN = 14.2
  wall(nN, [0, 0.7, -NAVE.x0], nTop, stone((u) => (u < 0.7 ? 3 : 2.1)), [...winN.map((u) => slit(u, 2.8, 4.55)), portal(doorN), small(16.3, 1, 0.6, 0.66)])
  leaf(nN, doorN); casement(nN, 16.3, 0.6, 1, 0.66)
  // South: the same door towards the west end, two windows whose brick jambs are left bare
  const winS = [-10.8, -7.4], doorS = -12.9
  wall(nS, [NAVE.x0, NAVE.x1], nTop, stone(() => 2.1), [...winS.map((u) => ({ ...slit(u, 2.8, 4.65, 1.15), reveal: tile })), portal(doorS), small(-15.2, 1, 0.6, 0.66)])
  for (const u of winS) archBand(tile, nS, u, 4.075, 0.575, 0.78, 0.07, N)
  leaf(nS, doorS); casement(nS, -15.2, 0.6, 1, 0.66)
  wall(nE, [0, NAVE.h, 2 * NAVE.h - 0.6, 2 * NAVE.h], nPeak, stone((u) => (u > 2 * NAVE.h - 0.6 ? 3 : 0.6)))
  wall(nW, [0, NAVE.h, 2 * NAVE.h], nPeak, stone(() => 2.0))
  // Iron wall anchors on the west gable: A 1711 and a lily
  const w = detail ? 0.1 : 0.16, iron = (pts: UZ[]) => { for (let i = 0; i < pts.length - 1; i++) stroke(slate, nW, pts[i], pts[i + 1], w, 0.07) }
  const g = NAVE.h
  iron([[g - 3.5, 4.65], [g - 3.2, 5.85], [g - 2.9, 4.65]]); iron([[g - 3.4, 5.05], [g - 3, 5.05]])
  for (const u of [-1.6, 1.7, 3.15]) iron([[g + u, 4.65], [g + u, 5.85]])
  iron([[g - 0.3, 5.8], [g + 0.3, 5.8], [g + 0.12, 4.65]])
  iron([[g, 7.7], [g, 8.95]])
  if (detail) for (const s of [-1, 1]) for (const [z, r] of [[8.5, 0.17], [8.1, 0.17]]) archBand(slate, nW, g + s * 0.22, z, r - 0.09, r, 0.07, 8, s > 0 ? -180 : 0, s > 0 ? 150 : 330)
  else iron([[g - 0.35, 8.3], [g + 0.35, 8.3]])
  if (detail) { iron([[g, 9.9], [g, 10.45]]); iron([[g - 0.2, 10.2], [g + 0.2, 10.2]]) }
  gable(slate, NR)

  // Choir
  const c0 = CHOIR.y - CHOIR.h, c1 = CHOIR.y + CHOIR.h
  const cS = flat(0, c0, 1, 0), cN = flat(0, c1, -1, 0), cE = flat(CHOIR.x1, c0, 0, 1)
  const cTop = () => under(CR, CHOIR.h), cPeak = (u: number) => under(CR, u - CHOIR.h)
  wall(cS, [CHOIR.x0, CHOIR.x1 - 0.5, CHOIR.x1], cTop, stone((u) => (u > CHOIR.x1 - 0.5 ? 3 : 0.6)), [1.65, 4.3].map((u) => slit(u, 2.95, 4.05, 0.72)))
  wall(cN, [-CHOIR.x1, -CHOIR.x1 + 0.5, -CHOIR.x0], cTop, stone((u) => (u < -CHOIR.x1 + 0.5 ? 1.9 : 0.6)), [-4.35, -2.1].map((u) => slit(u, 2.65, 3.75, 0.7)))
  wall(cE, [0, 0.5, CHOIR.h, 2 * CHOIR.h - 0.5, 2 * CHOIR.h], cPeak, stone((u) => (u < 0.5 ? 3 : u > 2 * CHOIR.h - 0.5 ? 1.9 : 0.6)))
  gable(lead, CR)

  // Apse
  const A = APSE, aP = round(A.x, A.y, A.r), arc = (A.r * Math.PI) / 2, facets = detail ? 24 : 16
  wall(aP, span(-arc, arc, (2 * arc) / facets), () => 4.12, stone(() => 0.6), [slit(0, 1.85, 2.95, 0.72), slit(-3.4, 1.85, 2.95, 0.72), slit(3.4, 1.85, 2.95, 0.72)])
  halfCone(lead, A.x, A.y, 3.65, A.r, 4.2, 7.35, 0.18, detail ? 24 : 16, detail ? { w: 0.13, high: 0.07 } : undefined)

  // Porch of 1793, now the vestry
  const H = HALL, hS = flat(0, H.y0, 1, 0), hE = flat(H.x1, 0, 0, 1), hW = flat(H.x0, 0, 0, -1)
  const door = (u: number): Opening => ({ u, w: 0.85, z0: 0.12, z1: 2.1, head: 'round', n: N, fill: slate, depth: 0.25, reveal: white })
  wall(hS, [H.x0, HR.at, H.x1], (u) => under(HR, u - HR.at), all(white), [door(-2.05), small(0.6, 1.3, 0.85, 0.65)]); casement(hS, 0.6, 0.85, 1.3, 0.65)
  wall(hE, [H.y0, c0 + 0.1], () => under(HR, H.x1 - HR.at), all(white), [door(-4), small(-2, 1.35, 0.75, 0.5)]); casement(hE, -2, 0.75, 1.35, 0.5)
  wall(hW, [-n0 - 0.1, -H.y0], () => under(HR, H.x0 - HR.at), all(white))
  gable(tile, HR)
  relief(slate, hS, rect(-1.2, -0.54, 3.3, 3.95), 0.08)
  if (detail) {
    const f = (pts: UZ[]) => { for (let i = 0; i < pts.length - 1; i++) stroke(slate, hS, pts[i], pts[i + 1], 0.06, 0.06) }
    const three = (u: number, z: number) => { archBand(slate, hS, u, z + 0.33, 0.05, 0.11, 0.06, 6, -90, 170); archBand(slate, hS, u, z + 0.11, 0.05, 0.11, 0.06, 6, -170, 90) }
    const nine = (u: number, z: number) => { archBand(slate, hS, u, z + 0.33, 0.05, 0.11, 0.06, 8, 0, 360); f([[u + 0.09, z + 0.3], [u + 0.02, z]]) }
    f([[-1.82, 3.35], [-1.82, 3.85]]); f([[-1.62, 3.82], [-1.36, 3.82], [-1.48, 3.35]]); nine(-0.32, 3.4); three(-0.02, 3.4)
    f([[-2.5, 2.55], [-2.5, 2.95]]); nine(-1.4, 2.55); three(-0.1, 2.55); three(1.2, 2.55)
    // white friezes under the lead roofs
    lattice(white, cS, 0.4, 5.55, 4.1, 4.4, 12, 0.07, 0.06, 0.08); lattice(white, cN, -5.55, -0.4, 4.1, 4.4, 12, 0.07, 0.06, 0.08)
    for (const u of span(-arc + 0.2, arc - 0.2, 0.36)) relief(white, aP, rect(u - 0.09, u + 0.09, 3.7, 3.98), 0.06)
    for (const [a, b] of span(-arc, arc, (2 * arc) / 24).map((u, i, s) => [u, s[i + 1]]).filter((s) => s[1] !== undefined)) relief(white, aP, rect(a, b, 3.42, 3.52), 0.06)
    ribs(lead, CR, span(0.6, 6.1, 0.75), 0.13, 0.07)
    ribs(tile, HR, span(HR.from + 0.12, HR.to, 0.36), 0.2, 0.06)
    for (const x of [-14.3, -8.8, -3.5]) for (const s of [-1.7, 1.75]) hatch(lead, slate, NR, x, s, 0.5, 0.75, 0.13)
  }
  return [
    { part: white, material: WHITE }, { part: slate, material: finish('slate', 0x6d757d) }, { part: lead, material: LEAD },
    { part: tile, material: finish('roof-tile', 0xc4704f) }, { part: granite, material: GRANITE }, { part: glass, material: PALETTE.window },
  ]
}
if (import.meta.main) for (const detail of [false, true]) await write('sylt-st-martin', 'St. Martin, Morsum', detail, build(detail), { bearing: 9.41, elevation: 0, height: 11.1 })
