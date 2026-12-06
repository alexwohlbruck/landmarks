/**
 * Moana Surfrider (the Moana Hotel, "First Lady of Waikīkī"), 2365 Kalākaua
 * Avenue, Waikīkī, Honolulu: the 1901 Moana (Oliver G. Traphagen; Colonial
 * Revival / Beaux-Arts), its 1918 wings, and the Surfrider tower (1969)
 * joined to it by a two-storey podium — original procedural geometry,
 * CC0-1.0, no textures.
 *   bun generators/hnl-moana-surfrider.ts
 * writes models/hnl-moana-surfrider.glb and .detail.glb.
 *
 * One model, not two: OSM maps the historic building and the tower as one
 * building (way/49427658 "Moana Hotel") with building:parts for the tower
 * (way/372462743), the historic block (way/372462744) and the two-storey
 * podium between them (way/1115323587); the lidar shows the podium
 * running unbroken from the tower's Diamond Head face to the historic Ewa
 * wing. They meet above ground, so they stay together. The 1950s Diamond
 * Wing (way/372462745, "Moana Surfrider Annex", nine levels) is a separate
 * OSM building beyond a 4 m gap crossed by a one-storey link
 * (way/1115323585); it is its own model, hnl-moana-surfrider-diamond-wing.
 * The link is drawn here (lidar 6.6 m over x 63.5..67.2) and replaced, as
 * are the one-storey beach parts way/1115323590 and 1115323591 under the
 * tower's canopy at its ocean end.
 *
 * Replaces: way/49427658, 372462743, 372462744, 1115323587, 1115323588
 * (under the Banyan Veranda), 1115323589 (the one-storey block by the
 * Diamond Head wing), 1115323585, 1115323590, 1115323591.
 *
 * Frame: x toward bearing 134.3 (Diamond Head, along Kalākaua Avenue and the
 * beach), y toward bearing 44.3 (mauka, the avenue); catalog bearing 44.3.
 * Anchor = area centroid of OSM way/49427658: -157.8269022, 21.2766307.
 * The ocean is -y.
 *
 * Identity, in order: the pale greige clapboard historic building, white
 * trim, dark grey hip roofs with deep bracketed eaves; the tiered centre
 * pavilion on the avenue (a storey of six arched windows under a wide
 * eave, a hip roof and a lantern with the flag); the two-storey
 * porte-cochère with four giant Corinthian columns and a balustraded
 * terrace; the seven-storey 1918 wings at either end, taller than the
 * four-storey centre, with hip roofs, arched top-floor windows and stacked
 * balcony bays; the ground-floor arcade along the avenue; the stacked
 * lanai verandas on the ocean face over the Banyan Veranda; the white
 * 21-storey Surfrider tower on the Ewa side with its balcony bands and
 * heavy overhanging roof canopy.
 *
 * Evidence
 * - OSM: the outline and parts above. The OSM outline lies about 4 m
 *   makai of the lidar and NAIP throughout (both wing ends, the porte-
 *   cochère, the tower's mauka end); the massing follows the lidar.
 * - Lidar: USGS 3DEP / NOAA HI_NOAAMauiOahu_2_B20 (2020 collection), 1 m,
 *   read in this frame. Base (y = 0): the lowest ground under the
 *   footprint, NAVD88 2.1 m at the tower's ocean end; the avenue lies
 *   0.3-0.7 m higher. Measured above y = 0:
 *   Ewa wing x -13..1, y -11..40.5, eaves 24.3, ridge 28.3;
 *   Diamond Head wing x 48.4..63.5, y -24.5..41, eaves 24.4, ridge 28.4;
 *   centre block x 1..48.4, y 7.5..28.5, eaves 16.5 on both faces, roof
 *   rising to a flat deck at 24.2 over y 15..19;
 *   centre pavilion x 19..32, eaves 23.5, ridge 27.1, its lantern
 *   x 24..28.5, y 10..18, 29.2; porte-cochère x 20..30.5, y 29..39,
 *   terrace 9.8, balustrade 10.9; Banyan Veranda y 0.5..7.5, deck 6.4,
 *   rail 7.2; a one-storey block x 44..48.4, y -23..0.5, 6.3;
 *   podium x -20..-11, y -31..-11 at 9.6 and x -20..-13 up to y 28 at
 *   12.5; tower x -47..-19 (canopy) by y -48..23, canopy 60.3, roof 62.9,
 *   penthouses 69.3 (x -43..-34, y -11..-2) and 65.4 (x -37..-25,
 *   y -2..4).
 * - Published: opened 11 March 1901, Oliver G. Traphagen; wings 1918;
 *   Surfrider tower 1969 (21 storeys); NRHP 1972 (Wikipedia "Moana
 *   Surfrider Hotel").
 * - USGS NAIP (public domain): plan, roof colours.
 * - Colours sampled from w_lemay's daylight photos: clapboard in light
 *   shade #c4c3b2 to #c7c7b4, drawn #d9d7c6 (pulled to the palette's
 *   lightness); trim and columns white #f4f3ec; shingle roofs #515443 to
 *   #5b5f5f (NAIP #6b7276 to #7b8181); from the avenue the roofs
 *   barely show and read pale, so they are drawn a warm grey #a29e92 to
 *   keep them from dominating; the tower white #efeee8.
 *
 * Photos (evidence):
 *  - Moana Hotel, Kalakaua Avenue, Waikiki, Honolulu, HI (and -52272164307,
 *    -52272164682, -52272184392), w_lemay, CC BY-SA 2.0 (the avenue front
 *    square-on; with the tower; the Ewa wing corner; the Diamond Head wing)
 *    https://commons.wikimedia.org/wiki/File:Moana_Hotel,_Kalakaua_Avenue,_Waikiki,_Honolulu,_HI.jpg
 *    https://commons.wikimedia.org/wiki/File:Moana_Hotel,_Kalakaua_Avenue,_Waikiki,_Honolulu,_HI_-_52272164307.jpg
 *    https://commons.wikimedia.org/wiki/File:Moana_Hotel,_Kalakaua_Avenue,_Waikiki,_Honolulu,_HI_-_52272164682.jpg
 *    https://commons.wikimedia.org/wiki/File:Moana_Hotel,_Kalakaua_Avenue,_Waikiki,_Honolulu,_HI_-_52272184392.jpg
 *  - Moana Surfrider, A Westin Resort & Spa, Waikiki Beach.jpg,
 *    DestinationFearFan, CC BY-SA 4.0 (the avenue front with the tower)
 *    https://commons.wikimedia.org/wiki/File:Moana_Surfrider,_A_Westin_Resort_%26_Spa,_Waikiki_Beach.jpg
 *  - Moana Hotel - panoramio.jpg, Thomas Tunsch, CC BY-SA 4.0, and Moana
 *    Surfrider Hotel (15144186718).jpg, Jeremy from Sydney, CC BY 2.0 (the
 *    ocean face: lanais and the pavilion from the Banyan Court)
 *    https://commons.wikimedia.org/wiki/File:Moana_Hotel_-_panoramio.jpg
 *    https://commons.wikimedia.org/wiki/File:Moana_Surfrider_Hotel_(15144186718).jpg
 *  - Moana 2.jpg, Ajtnk, public domain (the Diamond Head wing's ocean end
 *    from the tower) https://commons.wikimedia.org/wiki/File:Moana_2.jpg
 *  - Moana surfrider.JPG, moore, CC BY-SA 3.0; Moana Surfrider, A Westin
 *    Resort & Spa, Waikiki Beach (1).jpg, Peaceray, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Moana_surfrider.JPG
 *    https://commons.wikimedia.org/wiki/File:Moana_Surfrider,_A_Westin_Resort_%26_Spa,_Waikiki_Beach_(1).jpg
 *  - Moana-Hotel-porte-cochere.JPG, public domain (the columns)
 *    https://commons.wikimedia.org/wiki/File:Moana-Hotel-porte-cochere.JPG
 * No commercial imagery.
 *
 * Estimated: storey heights (the centre: ground 6.0 m, then 3.5 m; the
 * wings: ground 4.5 m, then 3.3 m) from the lidar eaves and the photo
 * storey counts; window bays (3.4-3.6 m) and the arcade (3.6 m) counted
 * from w_lemay's square-on front; the tower's 18 balcony floors of 2.7 m
 * over a 9.6 m base from the lidar canopy and the photos.
 *
 * Low model: all the massing, the hip roofs and eaves; the pavilion as a
 * tiered stack (the main block with portholes, a deep white eave, a
 * narrower storey of arched windows, a second deep white eave and hip
 * roof, the white lantern with its own eave and roof, the flagpole); the
 * porte-cochère columns and terrace, the ground arcade, the lanai floors
 * and rails as bands, the veranda piers, windows grouped two storeys to a
 * panel; the tower as white balcony slabs and fronts on every floor over a
 * dark recess, two solid piers on each end,
 * and a canopy whose soffit flares 3 m out to a thin white edge, the roof
 * storey and penthouses. Detail model adds: windows per storey, rails on
 * posts on the lanais, veranda, porte-cochère and balcony bays, round
 * veranda columns, the columns' bases and capitals, eave brackets and
 * string courses, pedimented windows, the dormers, the tower's screens
 * every 3.6 m and its roof screen.
 * Left out: the Banyan tree (no trees), the clapboard, window joinery,
 * the lettering, the beach umbrellas.
 * Night: windows glow, the porte-cochère arch is the lit entrance, the
 * historic walls are floodlit (the dusk photos), the tower is not.
 *
 * Doubts: the lantern sits where the lidar puts it, on the ocean half of
 * the pavilion roof; from the avenue it reads as centred. The tower's
 * ocean end and Ewa face are drawn like the faces the photos show. The
 * dormers on the centre roof are placed from the attic windows in the
 * photos, not counted. The Banyan tree in the court is not modelled.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, lathe, walls, type XY } from './chi-aon-center'
import { face, faces, fbox, box, panel, archPanel, disc, slab, hip, spaced, storeys, bays, frame, P, N, type F } from './hnl-royal-hawaiian-hotel'

const ID = 'hnl-moana-surfrider'
const ANCHOR: [number, number] = [21.2766307, -157.8269022]
const BEARING = 44.3

export type M = { wall: Part; trim: Part; roof: Part; win: Part; door: Part }
export const mats = (): M => ({ wall: new Part(), trim: new Part(), roof: new Part(), win: new Part(), door: new Part() })

/** Plain walls round a rectangle from z0 to z1; faces listed in `open` (S E N W) are left off. */
export function blk(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, open = '') {
  const fs = faces(x0, x1, y0, y1)
  for (const k of ['S', 'E', 'N', 'W'] as const) {
    if (open.includes(k)) continue
    const { f, L } = fs[k]
    face(p, [P(f, 0, 0, z0), P(f, L, 0, z0), P(f, L, 0, z1), P(f, 0, 0, z1)], N(f, 0, 1, 0))
  }
}
/** A flat eave slab round a rectangle at z, `ov` beyond the walls and `t` thick. */
export function eave(p: Part, x0: number, x1: number, y0: number, y1: number, z: number, ov: number, t = 0.35) {
  box(p, x0 - ov, x1 + ov, y0 - ov, y1 + ov, z - t, z, '')
}
/** A flat roof: cap at z with a low parapet lip. */
export function flatTop(m: M, x0: number, x1: number, y0: number, y1: number, z: number, lip = 0.4, top: Part = m.roof) {
  const fs = faces(x0, x1, y0, y1)
  for (const k of ['S', 'E', 'N', 'W'] as const) fbox(m.trim, fs[k].f, -0.1, fs[k].L + 0.1, -0.3, 0.1, z - 0.2, z + lip, 'b')
  cap(top, [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z)
}
/** Windows on a facade: bays at `cs`, w wide, the storeys from z0 every h. */
export function wins(m: M, f: F, cs: number[], w: number, z0: number, h: number, n: number, det: boolean, sill = 0.9, head = 2.5) {
  bays(m.win, f, cs, w, storeys(z0, h, n, det, 2, sill, head))
}
/** A balustrade along a facade from s0 to s1 at z: a rail on posts (detail) or a solid band (low). */
export function rail(m: M, f: F, s0: number, s1: number, z: number, o: number, det: boolean, h = 1.0) {
  if (!det) { fbox(m.trim, f, s0, s1, o - 0.12, o, z, z + h, 'b'); return }
  fbox(m.trim, f, s0, s1, o - 0.18, o, z + h - 0.14, z + h, '')
  fbox(m.trim, f, s0, s1, o - 0.14, o - 0.02, z, z + 0.12, 'bt')
  for (const s of spaced(s0, s1, 0.9)) fbox(m.trim, f, s - 0.05, s + 0.05, o - 0.12, o - 0.04, z + 0.12, z + h - 0.14, 'tb')
}
/** A round column at (x, y) from z0 to z1 with a base and capital. */
export function column(p: Part, x: number, y: number, r: number, z0: number, z1: number, det: boolean) {
  const prof: XY[] = det
    ? [[r * 1.35, z0], [r * 1.35, z0 + 0.35], [r, z0 + 0.5], [r * 0.86, z1 - 0.9], [r * 1.3, z1 - 0.35], [r * 1.4, z1], [0.01, z1]]
    : [[r * 1.2, z0], [r, z0 + 0.4], [r * 0.88, z1 - 0.6], [r * 1.3, z1], [0.01, z1]]
  lathe(p, x, y, prof, det ? 12 : 6)
}

// -- the 1918 wings: seven storeys, hip roofs, stacked balcony bays ----------
const W_GF = 4.5, W_FH = 3.3, W_EAVE = 24.3
function wing(m: M, x0: number, x1: number, y0: number, y1: number, ridge: number, inner: 'E' | 'W', det: boolean) {
  blk(m.wall, x0, x1, y0, y1, 0, W_EAVE)
  eave(m.trim, x0, x1, y0, y1, W_EAVE + 0.35, 1.2)
  if (det) for (const k of ['S', 'E', 'N', 'W'] as const) {
    const { f, L } = faces(x0, x1, y0, y1)[k]
    fbox(m.trim, f, -0.15, L + 0.15, 0, 0.25, W_GF - 0.4, W_GF, 'b') // string course over the ground floor
    for (const s of spaced(0.4, L - 0.4, 1.6)) fbox(m.trim, f, s - 0.12, s + 0.12, 0, 1.1, W_EAVE - 0.6, W_EAVE, 'b') // eave brackets
  }
  hip(m.roof, x0, x1, y0, y1, W_EAVE + 0.35, ridge - W_EAVE - 0.35, 1.2)
  const fs = faces(x0, x1, y0, y1)
  const w = x1 - x0
  // the avenue end: a stacked balcony bay in the middle, arched windows each side, a ground arcade
  for (const k of ['N', 'S'] as const) {
    const { f, L } = fs[k]
    const c = L / 2
    if (k === 'S') { wins(m, f, [c - 4.6, c - 1.6, c + 1.6, c + 4.6], 1.3, W_GF, W_FH, 6, det); continue }
    fbox(m.wall, f, c - 2.2, c + 2.2, 0, 1.3, W_GF, W_EAVE - 0.4, 'b')
    for (let i = 0; i < 6; i += det ? 1 : 2) {
      const z = W_GF + i * W_FH
      panel(m.win, f, c - 1.6, c + 1.6, z + 0.15, z + (det ? 2.6 : W_FH + 2.6), 1.35)
      if (det) rail(m, f, c - 2.2, c + 2.2, z, 1.42, det)
    }
    if (!det) for (let i = 0; i < 6; i += 2) fbox(m.trim, f, c - 2.3, c + 2.3, 1.2, 1.45, W_GF + i * W_FH - 0.1, W_GF + i * W_FH + 0.9, 'b')
    const side = [c - 4.6, c + 4.6].filter((s) => s > 1 && s < L - 1)
    wins(m, f, side, 1.3, W_GF, W_FH, 5, det)
    for (const s of side) archPanel(m.win, f, s, 1.3, W_GF + 5 * W_FH + 0.9, W_GF + 5 * W_FH + 2.0, 0.05, det ? 8 : 4)
    if (k === 'N') for (const s of spaced(0.8, L - 0.8, 3.6)) archPanel(m.win, f, s, 2.6, 0.4, 2.8, 0.05, det ? 8 : 4)
  }
  // long faces: windows in bays, arched on the top floor
  for (const k of ['E', 'W'] as const) {
    const { f, L } = fs[k]
    const cs = spaced(1.0, L - 1.0, 3.4)
    const lo = k === inner ? 1 : 0 // the inner face's ground floor is under the lanais and the court
    wins(m, f, cs, 1.3, W_GF, W_FH, 5, det)
    for (const s of cs) archPanel(m.win, f, s, 1.3, W_GF + 5 * W_FH + 0.9, W_GF + 5 * W_FH + 2.0, 0.05, det ? 8 : 4)
    if (!lo) for (const s of cs) panel(m.win, f, s - 0.8, s + 0.8, 0.8, 3.4)
  }
  void w
}

// -- the 1901 centre block --------------------------------------------------
const C0 = 1.0, C1 = 48.4 // between the wings
const CY_SEA = 7.5, CY_LANAI = 10.5, CY_ST = 28.5
const C_GF = 6.0, C_FH = 3.5, C_EAVE = 16.5, C_DECK = 24.2
function centre(m: M, det: boolean) {
  // ground storey to the veranda line, the upper storeys behind the lanais
  blk(m.wall, C0, C1, CY_SEA, CY_ST, 0, C_GF, 'EW')
  blk(m.wall, C0, C1, CY_LANAI, CY_ST, C_GF, C_EAVE, 'EW')
  box(m.trim, C0, C1, CY_SEA - 0.05, CY_LANAI, C_GF - 0.3, C_GF, 'b') // the lanai floor, its edge just proud of the wall
  // the roof: eaves at 16.5 both sides, rising to a flat deck at 24.2
  const prof: XY[] = [[CY_SEA - 1.0, C_EAVE], [CY_ST + 1.0, C_EAVE], [19.0, C_DECK], [15.0, C_DECK]]
  slab(m.roof, frame([C0, 0], [0, 1]), prof, 0, C1 - C0)
  eave(m.trim, C0, C1, CY_SEA, CY_ST, C_EAVE + 0.1, 1.0, 0.45)
  // ocean face: two storeys of lanais with rails and posts over the Banyan Veranda
  const sea = faces(C0, C1, CY_SEA, CY_ST).S
  const seaIn = faces(C0, C1, CY_LANAI, CY_ST).S
  for (const z of [C_GF, C_GF + C_FH, C_GF + 2 * C_FH]) {
    if (z > C_GF) fbox(m.trim, sea.f, 0, sea.L, -3.0, 0, z - 0.3, z, 'b')
    rail(m, sea.f, 0.2, sea.L - 0.2, z, 0, det)
    wins(m, seaIn.f, spaced(0.8, seaIn.L - 0.8, 3.6), 1.5, z, C_FH, 1, true, 0.2, 2.6)
  }
  for (const s of spaced(0, sea.L, det ? 3.6 : 7.2)) fbox(m.trim, sea.f, s - 0.15, s + 0.15, -0.3, 0, C_GF, C_EAVE, 'b')
  // avenue face: the ground arcade, a balcony rail over it, windows above
  const st = faces(C0, C1, CY_SEA, CY_ST).N
  const arcs = spaced(0.8, st.L - 0.8, 3.6).filter((s) => s < st.L - 32.0 + 0.8 || s > st.L - 18.0 - 0.8)
  for (const s of arcs) archPanel(m.win, st.f, s, 2.7, 0.5, 3.6, 0.05, det ? 8 : 4)
  fbox(m.trim, st.f, 0, st.L, 0, 1.4, C_GF - 0.3, C_GF, 'b')
  rail(m, st.f, 0, st.L, C_GF, 1.4, det)
  const up = spaced(0.8, st.L - 0.8, 3.4).filter((s) => s < st.L - 32.0 || s > st.L - 19.0)
  wins(m, st.f, up, 1.3, C_GF, C_FH, 3, det, 0.6, 2.5)
  // attic dormers on both roof slopes
  if (det) for (const [y, dir] of [[CY_SEA + 1.2, -1], [CY_ST - 1.2, 1]] as const) {
    for (const x of spaced(C0 + 1, C1 - 1, 5.4)) {
      if (x > 18 && x < 33) continue
      const y0 = dir < 0 ? y : y - 2.4, y1 = dir < 0 ? y + 2.4 : y
      blk(m.wall, x - 0.9, x + 0.9, y0, y1, C_EAVE + 0.5, C_EAVE + 2.4)
      panel(m.win, faces(x - 0.9, x + 0.9, y0, y1)[dir < 0 ? 'S' : 'N'].f, 0.35, 1.45, C_EAVE + 0.9, C_EAVE + 2.1)
      hip(m.roof, x - 0.9, x + 0.9, y0, y1, C_EAVE + 2.4, 0.6, 0.2)
    }
  }
  // the one-storey link toward the Diamond Wing (OSM way/1115323585), lidar 6.6
  blk(m.wall, 63.5, 67.2, 13.0, 37.0, 0, 6.6, 'W')
  flatTop(m, 63.5, 67.2, 13.0, 37.0, 6.6, 0.3)
  // the one-storey block on the Diamond Head wing's Ewa side, toward the sea
  blk(m.wall, 44.0, C1, -23.0, 0.5, 0, 6.0, 'E')
  flatTop(m, 44.0, C1, -23.0, 0.5, 6.0, 0.3)
  for (const s of spaced(0.5, 23.0, 3.6)) panel(m.win, faces(44.0, C1, -23.0, 0.5).W.f, s - 1.2, s + 1.2, 0.8, 3.6)
}

// -- the Banyan Veranda -----------------------------------------------------
function veranda(m: M, det: boolean) {
  const y0 = 0.5, y1 = CY_SEA
  box(m.trim, C0, 44.0, y0, y1, 5.7, 6.4, 't') // its top is the roof cap, drawn once
  cap(m.roof, [[C0, y0], [44.0, y0], [44.0, y1], [C0, y1]], 6.4)
  const fs = faces(C0, 44.0, y0, y1)
  rail(m, fs.S.f, 0, fs.S.L, 6.4, 0, det, 0.85)
  rail(m, fs.W.f, 0, fs.W.L, 6.4, 0, det, 0.85)
  for (const s of spaced(0, fs.S.L, det ? 3.0 : 6.0)) {
    const [x, y] = P(fs.S.f, s, -0.3, 0)
    if (det) column(m.trim, x, y, 0.22, 0, 5.7, true)
    else box(m.trim, x - 0.2, x + 0.2, y - 0.2, y + 0.2, 0, 5.7)
  }
  // the dim veranda behind the columns
  panel(m.win, faces(C0, C1, CY_SEA, CY_ST).S.f, 0.5, 43.0 - C0, 0.6, 4.6, 0.04)
}

// -- the centre pavilion, lantern and porte-cochère -------------------------
const PX0 = 19.0, PX1 = 32.0, PY1 = 29.0
const T1_EAVE = 17.4, T2_EAVE = 23.5 // the tops of the two white eaves (lidar: 23.5)
const T2X0 = 20.6, T2X1 = 30.4, T2Y0 = 12.0, T2Y1 = 27.4 // the arched storey
function pavilion(m: M, det: boolean) {
  // tier 1: the pavilion walls up to the main eave, portholes in the top band
  blk(m.wall, PX0, PX1, CY_ST, PY1, 0, C_EAVE, 'S')
  blk(m.wall, PX0, PX1, CY_LANAI, PY1, C_EAVE - 2.0, C_EAVE + 0.6)
  for (const k of ['N', 'S'] as const) {
    const { f, L } = faces(PX0, PX1, CY_LANAI, PY1)[k]
    for (const s of spaced(2.0, L - 2.0, 2.4)) disc(m.win, f, s, C_EAVE - 1.5, 0.45, 0.06, det ? 10 : 6) // portholes
  }
  // the first deep white eave
  eave(m.trim, PX0, PX1, CY_LANAI, PY1, T1_EAVE, 1.8, 0.9)
  // tier 2: the narrower storey of arched windows, a balustrade along the eave in front
  const t2 = faces(T2X0, T2X1, T2Y0, T2Y1)
  blk(m.wall, T2X0, T2X1, T2Y0, T2Y1, T1_EAVE, T2_EAVE - 0.9)
  for (const k of ['N', 'S'] as const) {
    const { f, L } = t2[k]
    for (const s of spaced(0.9, L - 0.9, L / 6)) archPanel(m.win, f, s, 1.15, T1_EAVE + 0.9, T1_EAVE + 3.1, 0.05, det ? 8 : 4)
    const g = faces(PX0, PX1, CY_LANAI, PY1)[k]
    rail(m, g.f, 0.6, g.L - 0.6, T1_EAVE, 1.6, det, 0.9)
  }
  for (const k of ['E', 'W'] as const) {
    const { f, L } = t2[k]
    for (const s of spaced(1.0, L - 1.0, 2.6)) archPanel(m.win, f, s, 1.0, T1_EAVE + 0.9, T1_EAVE + 3.0, 0.05, det ? 8 : 4)
  }
  // the second deep white eave, with brackets in the detail model, and its hip roof
  eave(m.trim, PX0, PX1, CY_LANAI, PY1, T2_EAVE, 0.5, 0.9)
  if (det) for (const k of ['S', 'E', 'N', 'W'] as const) {
    const { f, L } = t2[k]
    for (const s of spaced(0.3, L - 0.3, 1.2)) fbox(m.trim, f, s - 0.1, s + 0.1, 0, 1.4, T2_EAVE - 1.6, T2_EAVE - 0.9, 'b')
  }
  hip(m.roof, PX0 + 0.2, PX1 - 0.2, CY_LANAI + 0.2, PY1 - 0.2, T2_EAVE, 27.1 - T2_EAVE, 0)
  // the avenue front of the pavilion: pedimented windows and the big arch behind the portico
  const front = faces(PX0, PX1, CY_ST, PY1).N
  bays(m.win, front.f, [2.6, 5.1, 7.9, 10.4], 1.1, [[C_GF + C_FH + 0.8, C_GF + C_FH + 2.9]], 0.05)
  if (det) for (const s of [2.6, 5.1, 7.9, 10.4]) {
    const z = C_GF + C_FH + 3.0
    slab(m.trim, front.f, [[s - 0.8, z], [s + 0.8, z], [s, z + 0.6]], 0, 0.2)
  }
  archPanel(m.door, front.f, 6.5, 6.0, 0.0, C_GF, 0.05, det ? 12 : 6)
  // tier 3: the lantern, white with dark louvres, its own eave and roof, and the flag
  const L0 = 23.75, L1 = 28.75, LY0 = 10.5, LY1 = 18.5
  blk(m.trim, L0, L1, LY0, LY1, 25.0, 28.4)
  eave(m.trim, L0, L1, LY0, LY1, 28.8, 0.8, 0.4)
  hip(m.roof, L0 - 0.8, L1 + 0.8, LY0 - 0.8, LY1 + 0.8, 28.8, 1.0, 0)
  for (const k of ['N', 'S', 'E', 'W'] as const) {
    const { f, L } = faces(L0, L1, LY0, LY1)[k]
    for (const s of spaced(0.4, L - 0.4, 1.3)) panel(m.win, f, s - 0.4, s + 0.4, 26.3, 27.9)
  }
  lathe(m.trim, (L0 + L1) / 2, (LY0 + LY1) / 2, det ? [[0.1, 29.6], [0.07, 38.0], [0.14, 38.1], [0.01, 38.3]] : [[0.16, 29.6], [0.12, 38.0], [0.01, 38.1]], det ? 6 : 4) // flagpole
  // the porte-cochère: four giant columns, a terrace with a balustrade
  const QX0 = 20.0, QX1 = 30.5, QY0 = PY1, QY1 = 39.0
  box(m.trim, QX0, QX1, QY0, QY1, 8.6, 9.8, 't') // its top is the roof cap, drawn once
  if (det) box(m.trim, QX0 - 0.15, QX1 + 0.15, QY0, QY1 + 0.15, 9.5, 9.75, 'b')
  cap(m.roof, [[QX0, QY0], [QX1, QY0], [QX1, QY1], [QX0, QY1]], 9.8)
  const q = faces(QX0, QX1, QY0, QY1)
  for (const k of ['N', 'E', 'W'] as const) rail(m, q[k].f, 0.1, q[k].L - 0.1, 9.8, 0, det, 1.1)
  for (const x of [20.7, 23.8, 26.7, 29.8]) column(m.trim, x, 38.3, 0.48, 0, 8.6, det)
  for (const x of [20.7, 29.8]) column(m.trim, x, 33.6, 0.48, 0, 8.6, det)
}

// -- the podium and the Surfrider tower --------------------------------------
const TX0 = -45.5, TX1 = -20.5, TY0 = -46.5, TY1 = 21.5
const T_BASE = 9.6, T_FL = 2.7, T_N = 18, T_TOP = 58.4, T_CAN = 60.4, T_ROOF = 62.9
function tower(m: M, det: boolean) {
  // podium
  blk(m.wall, -20.0, -11.0, -31.0, -11.0, 0, 9.6, '')
  flatTop(m, -20.0, -11.0, -31.0, -11.0, 9.6, 0.4, m.trim)
  blk(m.wall, -20.0, -13.0, -11.0, 28.0, 0, 12.5, 'E')
  flatTop(m, -20.0, -13.0, -11.0, 28.0, 12.5, 0.5, m.trim)
  for (const [f, L] of [[faces(-20.0, -11.0, -31.0, -11.0).S.f, 9.0], [faces(-20.0, -13.0, -11.0, 28.0).N.f, 7.0]] as const)
    for (const s of spaced(0.4, L - 0.4, 3.2)) panel(m.win, f, s - 1.2, s + 1.2, 0.6, 3.8)
  // the tower: a dark recess behind white balcony slabs on every face,
  // white lattice screens between the balconies, two solid piers on each end
  const fs = faces(TX0, TX1, TY0, TY1)
  const BD = 1.8, PR = 0.6 // recess depth behind the face line; balcony projection beyond it
  blk(m.win, TX0 + BD, TX1 - BD, TY0 + BD, TY1 - BD, T_BASE, T_TOP)
  blk(m.trim, TX0, TX1, TY0, TY1, 0, T_BASE)
  for (const k of ['S', 'E', 'N', 'W'] as const) {
    const { f, L } = fs[k]
    for (const s of spaced(0.6, L - 0.6, 3.6)) panel(m.win, f, s - 1.4, s + 1.4, 0.6, 4.2) // lobby glass
    for (let i = 0; i < T_N; i++) {
      const z = T_BASE + i * T_FL
      // the slab and its solid front, a band of white per floor
      fbox(m.trim, f, -PR, L + PR, -BD, PR, z - 0.3, z, det ? 'k' : 'kt')
      fbox(m.trim, f, -PR, L + PR, PR - 0.12, PR, z, z + 0.95, 'bk')
    }
    // the lattice screens between balconies
    const nb = det ? Math.round(L / 3.6) : 0 // the low model leaves them out, so the floors read as bands
    for (let i = 1; i < nb; i++) {
      const s = (i * L) / nb
      fbox(m.trim, f, s - 0.18, s + 0.18, -BD, 0.0, T_BASE, T_TOP, 'b')
    }
    // the corners
    fbox(m.trim, f, 0, 0.5, -BD, 0.0, T_BASE, T_TOP, 'b')
    // the ends: two solid piers (stairs and lifts) running up into the canopy
    if (k === 'N' || k === 'S') for (const c of [L / 2 - 5.0, L / 2 + 5.0]) fbox(m.trim, f, c - 1.6, c + 1.6, -BD, PR + 0.3, T_BASE, T_TOP, 'b')
  }
  // the big flared canopy: its soffit sloping out 3 m, a thin white edge, the roof storey behind a screen
  const ring = (o: number): XY[] => [[TX0 - o, TY0 - o], [TX1 + o, TY0 - o], [TX1 + o, TY1 + o], [TX0 - o, TY1 + o]]
  walls(m.trim, ring(PR), T_TOP - 1.4, T_CAN - 0.5, ring(3.2))
  walls(m.trim, ring(3.2), T_CAN - 0.5, T_CAN)
  cap(m.trim, ring(3.2), T_CAN)
  blk(m.trim, TX0 + 1.0, TX1 - 1.0, TY0 + 1.0, TY1 - 1.0, T_CAN, T_ROOF)
  if (det) for (const k of ['S', 'E', 'N', 'W'] as const) {
    const g = faces(TX0 + 1.0, TX1 - 1.0, TY0 + 1.0, TY1 - 1.0)[k]
    for (const s of spaced(0.4, g.L - 0.4, 0.9)) panel(m.win, g.f, s - 0.2, s + 0.2, T_CAN + 0.4, T_ROOF - 0.4)
  }
  cap(m.trim, [[TX0 + 1.0, TY0 + 1.0], [TX1 - 1.0, TY0 + 1.0], [TX1 - 1.0, TY1 - 1.0], [TX0 + 1.0, TY1 - 1.0]], T_ROOF) // white, as NAIP shows
  box(m.trim, -43.0, -34.0, -11.0, -2.0, T_ROOF, 69.3)
  box(m.trim, -37.0, -25.0, -2.0, 4.0, T_ROOF, 65.4)
  if (det) for (const k of ['S', 'E', 'N', 'W'] as const) {
    const g = faces(-43.0, -34.0, -11.0, -2.0)[k]
    for (const s of spaced(0.5, g.L - 0.5, 1.5)) panel(m.win, g.f, s - 0.3, s + 0.3, T_ROOF + 1.0, 68.4)
  }
}

function build(det: boolean): M {
  const m = mats()
  wing(m, -13.0, C0, -11.0, 40.5, 28.3, 'E', det)
  wing(m, C1, 63.5, -24.5, 41.0, 28.4, 'W', det)
  centre(m, det)
  veranda(m, det)
  pavilion(m, det)
  tower(m, det)
  return m
}

/** Floodlight: the historic front and the pavilion, not the tower. */
const lit = (p: V3, n: V3) => (n[2] > 0.8 ? 0.15 : p[0] > -12 ? Math.max(0, Math.min(1, p[2] / 25)) * (p[0] > 15 && p[0] < 36 ? 1 : 0.5) : 0)

function write(m: M, det: boolean) {
  const parts = [
    { part: m.wall, material: { ...finish('moana-greige', 0xd9d7c6), floodlight: lit } },
    { part: m.trim, material: { ...PALETTE.trim, color: 0xf4f3ec } },
    { part: m.roof, material: { ...PALETTE.roof, color: 0xa29e92 } },
    { part: m.win, material: PALETTE.window },
    { part: m.door, material: PALETTE.entrance },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Moana Surfrider', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: 69.3 })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [6500, 250_000]
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) for (const det of [false, true]) write(build(det), det)
