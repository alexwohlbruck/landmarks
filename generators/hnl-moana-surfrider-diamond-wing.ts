/**
 * Moana Surfrider, Diamond Wing (the 1950s Sheraton annex, OSM way/372462745
 * "Moana Surfrider Annex", nine levels, height 30), 2365 Kalākaua Avenue,
 * Waikīkī, Honolulu — original procedural geometry, CC0-1.0, no textures.
 *   bun generators/hnl-moana-surfrider-diamond-wing.ts
 * writes models/hnl-moana-surfrider-diamond-wing.glb and .detail.glb. The
 * helpers come from hnl-moana-surfrider.ts and hnl-royal-hawaiian-hotel.ts.
 *
 * Its own model: the wing stands 4 m from the historic Moana's Diamond Head
 * wing, joined only by a one-storey link (way/1115323585, drawn and
 * replaced with hnl-moana-surfrider).
 *
 * Frame: the Moana's frame (x toward bearing 134.3, Diamond Head; y toward
 * 44.3, the avenue), shifted to this wing's anchor; catalog bearing 44.3.
 * Anchor = area centroid of OSM way/372462745: -157.8261355, 21.2761541,
 * which is (93.72, 17.83) in the Moana frame. Coordinates below are written
 * in the Moana frame and shifted by that offset.
 *
 * Identity: a long, plain mid-century slab in beige, its long faces a grid
 * of piers with a recessed balcony on every floor, a set-back roof storey
 * and a stair tower rising above it; a two-storey greige building with
 * arched upper windows and a hip roof along the avenue in front of it; a
 * one-storey lanai along the beach.
 *
 * Evidence
 * - OSM: the outline and its parts way/1115323582 (nine levels, 30 m),
 *   1115323583 (one level, the beach side) and 1115323584 (one level, the
 *   avenue side). Here the OSM and the lidar agree to about 1 m on the
 *   avenue face; the slab's ocean face lies 4 m further makai in the lidar.
 * - Lidar: USGS 3DEP / NOAA HI_NOAAMauiOahu_2_B20 (2020 collection), 1 m.
 *   Base (y = 0): the lowest ground under the footprint, NAVD88 2.6 m.
 *   Measured above y = 0: slab x 67.2..120.5, y 6..26.5, its edge 28.1
 *   and its roof 29.2; stair tower x 80..85.5, y 13..28.5, 33.2; a plant
 *   room x 67.5..73, y 13.5..21, 31.1; the avenue building y 26.5..33,
 *   5.9-6.1 (its hip roof); the beach lanai y 3..6, 4.6-5.6.
 * - Photo: Moana Surfrider, A Westin Resort & Spa, Waikiki Beach (1).jpg,
 *   Peaceray, CC BY-SA 3.0 (its right edge: the slab's avenue face behind
 *   the two-storey building)
 *   https://commons.wikimedia.org/wiki/File:Moana_Surfrider,_A_Westin_Resort_%26_Spa,_Waikiki_Beach_(1).jpg
 *   and w_lemay's Moana Hotel ... -52273152896 and -52273644195, CC BY-SA
 *   2.0 (the avenue building's Ewa end, at their right edge)
 *   https://commons.wikimedia.org/wiki/File:Moana_Hotel,_Kalakaua_Avenue,_Waikiki,_Honolulu,_HI_-_52273152896.jpg
 *   https://commons.wikimedia.org/wiki/File:Moana_Hotel,_Kalakaua_Avenue,_Waikiki,_Honolulu,_HI_-_52273644195.jpg
 * - USGS NAIP (public domain): the plan.
 * - Colours: the slab beige, drawn #d9cfba (Peaceray's photo, in shade);
 *   the avenue building the Moana's greige #d9d7c6 and its roof #a29e92,
 *   as hnl-moana-surfrider.
 * Estimated: a 5.0 m ground floor and eight storeys of 2.9 m (OSM levels
 * against the lidar roof); the pier pitch (4 m) and balcony depth from the
 * one photo.
 * Doubts: only the avenue face is photographed, from afar; the beach face
 * is drawn like it (balconies on both long faces are usual for the type),
 * and the ends are drawn plain with a column of windows.
 * Low model: all the massing, piers, balcony slabs and fronts as bands,
 * windows grouped two storeys to a panel. Detail adds windows per storey,
 * the avenue building's string course and eave brackets.
 * Night: windows glow; no floodlight.
 */
import { Part, writeGlb } from './mesh'
import { PALETTE, finish } from './palette'
import { cap } from './chi-aon-center'
import { faces, fbox, panel, archPanel, hip, spaced } from './hnl-royal-hawaiian-hotel'
import { blk, eave, flatTop, rail, wins } from './hnl-moana-surfrider'

const ID = 'hnl-moana-surfrider-diamond-wing'
const ANCHOR: [number, number] = [21.2761541, -157.8261355]
const BEARING = 44.3
const OX = 93.72, OY = 17.83

type D = { wall: Part; low: Part; trim: Part; roof: Part; win: Part }

function build(det: boolean): D {
  const d: D = { wall: new Part(), low: new Part(), trim: new Part(), roof: new Part(), win: new Part() }
  const m = { wall: d.wall, trim: d.trim, roof: d.roof, win: d.win, door: d.win }
  const lo = { wall: d.low, trim: d.trim, roof: d.roof, win: d.win, door: d.win }
  const X0 = 67.2 - OX, X1 = 120.5 - OX, Y0 = 6.0 - OY, Y1 = 26.5 - OY
  const GF = 5.0, FL = 2.9, NF = 8, EDGE = 28.1, ROOF = 29.2
  // the slab: a dark balcony recess behind piers on the long faces
  const BD = 1.5
  blk(d.win, X0 + 0.3, X1 - 0.3, Y0 + BD, Y1 - BD, GF, EDGE, 'EW')
  blk(d.wall, X0, X1, Y0 + BD, Y1 - BD, 0, GF, 'EW')
  const fs = faces(X0, X1, Y0, Y1)
  for (const k of ['N', 'S'] as const) {
    const { f, L } = fs[k]
    const nb = Math.round(L / 4.0)
    for (let i = 0; i <= nb; i++) {
      const s = (i * L) / nb
      fbox(d.wall, f, Math.max(0, s - 0.3), Math.min(L, s + 0.3), -BD, 0.1, GF, EDGE, 'b')
    }
    for (let j = 0; j < NF; j++) {
      const z = GF + j * FL
      // the slab and rail stop 0.06 m inside the end walls, which hide their ends
      fbox(d.trim, f, 0.06, L - 0.06, -BD, 0, z - 0.25, z, det ? '' : 'kt')
      rail(m, f, 0.06, L - 0.06, z, 0, false, 1.0) // solid fronts in both models, as the photo shows
    }
    fbox(d.wall, f, -0.1, L + 0.1, -BD, 0.2, EDGE - 0.9, EDGE, 'b') // the top band
    for (const s of spaced(0.6, L - 0.6, 4.0)) panel(d.win, faces(X0, X1, Y0 + BD, Y1 - BD)[k].f, s - 1.4, s + 1.4, 0.6, 4.0) // ground glass
  }
  for (const k of ['E', 'W'] as const) {
    const { f, L } = fs[k]
    face2(d.wall, f, L, EDGE)
    wins(m, f, [L / 2 - 2.5, L / 2 + 2.5], 1.2, GF, FL, NF, det, 0.8, 2.3)
  }
  // the set-back roof storey, the plant room and the stair tower
  blk(d.wall, X0 + 1.5, X1 - 1.5, Y0 + 3.0, Y1 - 2.0, EDGE, ROOF)
  cap(d.roof, [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]], EDGE + 0.06) // over the slab's own top
  flatTop(m, X0 + 1.5, X1 - 1.5, Y0 + 3.0, Y1 - 2.0, ROOF, 0.3)
  blk(d.wall, 67.5 - OX, 73.0 - OX, 13.5 - OY, 21.0 - OY, ROOF, 31.1)
  flatTop(m, 67.5 - OX, 73.0 - OX, 13.5 - OY, 21.0 - OY, 31.1, 0.2)
  blk(d.wall, 80.0 - OX, 85.5 - OX, 13.0 - OY, 28.5 - OY, 0, 33.2)
  flatTop(m, 80.0 - OX, 85.5 - OX, 13.0 - OY, 28.5 - OY, 33.2, 0.3)
  {
    const g = faces(80.0 - OX, 85.5 - OX, 13.0 - OY, 28.5 - OY).N
    for (let j = 0; j < NF; j += det ? 1 : 2) panel(d.win, g.f, 2.2, 3.3, GF + j * FL + 0.6, GF + (j + (det ? 1 : 2)) * FL - 0.6)
  }
  // the two-storey avenue building with a hip roof
  const A0 = 26.5 - OY, A1 = 33.0 - OY, AE = 5.0
  blk(d.low, X0, X1, A0, A1, 0, AE, 'S')
  eave(d.trim, X0, X1, A0, A1, AE + 0.25, 0.7, 0.3)
  hip(d.roof, X0, X1, A0, A1, AE + 0.25, 6.3 - AE - 0.25, 0.7)
  const an = faces(X0, X1, A0, A1)
  for (const s of spaced(1.0, an.N.L - 1.0, 3.6)) {
    archPanel(d.win, an.N.f, s, 1.0, 3.1, 4.0, 0.05, det ? 8 : 4)
    panel(d.win, an.N.f, s - 0.9, s + 0.9, 0.6, 2.2)
  }
  for (const k of ['E', 'W'] as const) for (const s of spaced(0.8, an[k].L - 0.8, 3.2)) archPanel(d.win, an[k].f, s, 1.0, 3.1, 4.0, 0.05, det ? 8 : 4)
  if (det) for (const k of ['N', 'E', 'W'] as const) {
    const { f, L } = an[k]
    fbox(d.trim, f, -0.1, L + 0.1, 0, 0.35, 2.5, 2.8, 'b') // string course
    for (const s of spaced(0.3, L - 0.3, 1.5)) fbox(d.trim, f, s - 0.08, s + 0.08, 0, 0.6, AE - 0.4, AE, 'b')
  }
  // the beach lanai
  blk(d.low, X0, X1, 3.0 - OY, Y0, 0, 4.8, 'N')
  flatTop(lo, X0, X1, 3.0 - OY, Y0, 4.8, 0.3, d.trim)
  rail(lo, faces(X0, X1, 3.0 - OY, Y0).S.f, 0, X1 - X0, 4.8, 0, det, 0.9)
  for (const s of spaced(0.5, X1 - X0 - 0.5, 3.0)) panel(d.win, faces(X0, X1, 3.0 - OY, Y0).S.f, s - 1.1, s + 1.1, 0.5, 3.5)
  return d
}
/** A plain end wall. */
function face2(p: Part, f: ReturnType<typeof faces>['E']['f'], L: number, z: number) {
  fbox(p, f, 0, L, -0.3, 0.02, 0, z, 'bk')
}

function write(d: D, det: boolean) {
  const parts = [
    { part: d.wall, material: finish('dw-beige', 0xd9cfba) },
    { part: d.low, material: finish('moana-greige', 0xd9d7c6) },
    { part: d.trim, material: { ...PALETTE.trim, color: 0xf4f3ec } },
    { part: d.roof, material: { ...PALETTE.roof, color: 0xa29e92 } },
    { part: d.win, material: PALETTE.window },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Moana Surfrider Diamond Wing', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: 33.2 })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) for (const det of [false, true]) write(build(det), det)
