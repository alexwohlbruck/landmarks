/**
 * Deichtorhallen, south hall (Haus der Photographie), Deichtorstraße 2,
 * Hamburg-Altstadt: the smaller of the two former wholesale market halls
 * of 1911-14, a cross-shaped brick hall with a lantern over the crossing,
 * home of the Haus der Photographie since 2005 (closed for renovation since
 * 2023, under scaffold in the 2024 orthophoto and in 2025 photos):
 * original procedural geometry, CC0-1.0.
 * bun generators/hamburg-deichtorhallen-sued.ts
 * Writes models/hamburg-deichtorhallen-sued.glb (Low) and
 * models/hamburg-deichtorhallen-sued.detail.glb (High).
 * Uses the geometry kit exported by generators/hamburg-deichtorhallen-nord.ts.
 *
 * Model frame: x along the nave (x+ = east-south-east, bearing 116.4, the
 * railway side; x- = west-north-west, the Deichtorplatz front with
 * HAUS DER PHOTOGRAPHIE), y along the transept (y+ = north-north-east,
 * towards the north hall; y- = the Oberhafen quay), z up, metres; catalog
 * bearing 26.4 (the outline's short walls run at 26.4 / 206.4 deg).
 * Origin = the area centroid of the OSM outline way/23191264, 10.0062133 E,
 * 53.5463141 N. The main block is built about its own centre and shifted
 * by (-0.93, -0.60) m to that origin.
 *
 * What makes it the south Deichtorhalle, and how each is drawn
 * 1. A cross plan: a high gabled nave (ridge along x) crossed by an equally
 *    high transept, with four lower gabled corner pavilions, all under
 *    dark grey slate with bell-cast (mansard-like) feet.
 * 2. The square lantern over the crossing: a dark bronze-copper body with
 *    three windows a side under a flared skirt and a tall pyramid.
 * 3. Brick gables with stepped ("staircase") glazing: the two big nave
 *    gables flush with the x fronts, the four pavilion gables and the two
 *    set-back transept gables on the y fronts; white coping and white
 *    kneeler caps.
 * 4. The y fronts: two pavilion gables with big green doors under copper
 *    canopies, the low glazed-roof middle between them with the transept
 *    gable behind.
 * 5. The west front: the white-pilastered entrance bay with four tall
 *    lights under a copper canopy, big doors either side.
 * Detail model adds: the mullions and transoms of every stepped window,
 *   white window frames, the entrance pilasters, the lantern's louvres and
 *   corner posts, ridge caps, a brick plinth course, canopy brackets.
 * Left out: the lettering, the reliefs on the entrance pilasters, banners,
 *   the 2023-26 scaffold.
 *
 * Sources
 * - OSM, (c) OpenStreetMap contributors, ODbL: outline way/23191264 and
 *   parts 800391426 (nave, 17 m, gabled), 800391420 (transept, 17 m),
 *   800391424/425 (corner pavilions, 12 m), 800391421 (low middle, 10 m),
 *   800391422/423 (skillion strips beside the nave, covered here by the
 *   pavilions and the low middle), 800391419 (the 7 m pyramid-roofed annex
 *   in the outline's east notch). OSM's height=5 on the outline is wrong.
 * - LGV Hamburg orthophoto 2019 (DOP Zeitreihe belaubt), Freie und
 *   Hansestadt Hamburg, LGV, Datenlizenz Deutschland Namensnennung 2.0
 *   (dl-de/by-2-0), https://geodienste.hamburg.de/wms_dop_zeitreihe_belaubt :
 *   the cross roof plan, the lantern, the skylights over the low middles,
 *   roof colours. The 2024 image shows the hall under scaffold, so the roof
 *   plan and colours are taken from 2019 and the 2013-2017 photos. The LGV
 *   LoD2-DE service timed out on every request during this build.
 * - Photos (Wikimedia Commons), opened and compared:
 *   "2013-06-08 Highflyer HP L4664", "L4671", "L4672", Alchemist-hp,
 *     CC BY-SA 3.0 (from the balloon, north-west: the whole cross plan,
 *     lantern, gables, roofs)
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Highflyer_HP_L4664.JPG
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Highflyer_HP_L4671.JPG
 *     https://commons.wikimedia.org/wiki/File:2013-06-08_Highflyer_HP_L4672.JPG
 *   "Hamburg-deichtorhallen-von-stockmeyerstraße-aus", Roland.h.bueb,
 *     CC BY-SA 4.0 (quay front, frontal from across the Oberhafen: the
 *     height scale)
 *     https://commons.wikimedia.org/wiki/File:Hamburg-deichtorhallen-von-stockmeyerstra%C3%9Fe-aus.JPG
 *   "Hamburg Deichtorhallen", Doris Antony, CC BY-SA 4.0 (west front and a
 *     pavilion gable: door heights, lantern)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_Deichtorhallen.jpg
 *   "Hamburg, die Deichtorhallen", Dguendel, CC BY 4.0 (west front from the
 *     Zollkanal)
 *     https://commons.wikimedia.org/wiki/File:Hamburg,_die_Deichtorhallen.JPG
 *   "Haus der Photographie, Deichtorhallen Hamburg, Südteil, eingerüstet-
 *     9115", Raimond Spekking, CC BY-SA 4.0 (2025, from above: lantern
 *     colours, roof plan)
 *     https://commons.wikimedia.org/wiki/File:Haus_der_Photographie,_Deichtorhallen_Hamburg,_S%C3%BCdteil,_eingerüstet-9115.jpg
 *   "Walking Around Hamburg (44495672525)", Daniel from Glasgow, CC BY 2.0
 *     (west front)
 * - Look-only: none.
 *
 * Measured / published / estimated
 * - Plan: OSM, checked on the 2019 orthophoto. Main block x +-23.1,
 *   y +-25.65; nave y +-11.5; transept x +-6.7, y +-15.7; pavilions
 *   x 8.3..22.5 (OSM 21.7; the nave gable stands 0.6 m proud of them in the
 *   photos, where OSM has 1.4 m); low middles x +-8.3.
 * - Heights: estimated, LoD2 being unavailable. All heights here are above
 *   the facade datum (LIFT, below); add 2.8 m for heights above y = 0. Door height 4.0 m as the
 *   scale (Doris Antony photo) and the Stockmeyerstraße photo (pavilion width 13.4 m): pavilion eaves 5.4, apex 12.0 (OSM 12), low middle eaves 5.6
 *   and roof 6.4 at the transept (OSM 10; the Stockmeyerstraße photo shows
 *   the transept glazing starting just over a nearly flat low roof);
 *   nave and transept ridges 16.5 (photo 15.8, OSM 17); the Stockmeyerstraße
 *   photo, scaled by the 13.4 m pavilion width: lantern windows 0.4-1.5 m
 *   over the ridge, body top 1.7, skirt to 3.3, pyramid apex 6.8 m over
 *   the ridge (23.3), body 6.3 m square.
 *   Stepped glazing heights read from the same photos.
 * - Datum: the map's terrain falls about 3 m across the footprint, from the
 *   plaza (north) to the quay (south); the real ground round the hall is
 *   flat (it stands level on the quay wall in the Stockmeyerstraße photo).
 *   Facades are drawn on a datum LIFT = 2.8 m above the lowest terrain
 *   point, with plain brick below, which on the quay side reads like the
 *   quay wall. Elevation 0.
 * - Colours from the daylight photos (2011-2017): dark red-brown clinker
 *   brick, dark grey slate, dark bronze copper lantern and canopies, white
 *   coping and kneelers, green doors (drawn in the copper material, six
 *   material cap). The roofs are being re-laid in the current renovation,
 *   so their colour may change.
 * - Unphotographed: the east (railway) front; drawn like the west front.
 *   The annex is seen only from above.
 * - Night: the stepped glazing and windows are `window`; skylights `glass`.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { D, arcPts, box, coping, extrude, hipRoof, mirrorProfile, poly, shift, wallFace, type WallFace, type XY } from './hamburg-deichtorhallen-nord'

const L = 2.8 // facade datum above the lowest terrain point
const z = (h: number) => h + L
const lift = (p: XY[]): XY[] => p.map(([u, h]) => [u, h === 0 ? 0 : h + L])

const XE = 23.1, YE = 25.65
const RIDGE = 16.5
const NAVE_H: XY[] = [[11.5, 0], [11.5, 9.2], [11.1, 10.2], [10.3, 10.9], [9.2, 11.3], [0, RIDGE]]
const TRAN_H: XY[] = [[6.7, 0], [6.7, 9.6], [6.4, 10.6], [5.8, 11.4], [5.0, 12.0], [0, RIDGE]]
const PAV_H: XY[] = [[7.1, 0], [7.1, 5.4], [6.9, 6.7], [6.3, 7.8], [5.4, 8.5], [4.6, 8.8], [0, 12.0]]
const NAVE = lift(mirrorProfile(NAVE_H)), TRAN = lift(mirrorProfile(TRAN_H)), PAV = lift(mirrorProfile(PAV_H))
const PAV_X = 15.4, PAV_IN = 6.0, TY = 15.7, MID = 8.3, MID_EAVE = 5.6, MID_TOP = 6.4

function build(detail: boolean) {
  const brick = new Part(), trim = new Part(), slate = new Part(), copper = new Part(), win = new Part(), glass = new Part()

  // ----- masses -----------------------------------------------------------------
  extrude(NAVE, 'x', 0, -XE, XE, brick, slate)
  extrude(TRAN, 'y', 0, -TY, TY, brick, slate)
  for (const sx of [-1, 1]) for (const sy of [-1, 1]) {
    const a = sy * PAV_IN, b = sy * YE
    extrude(PAV, 'y', sx * PAV_X, Math.min(a, b), Math.max(a, b), brick, slate)
  }
  // The low middles between the pavilions, in front of the transept gables.
  for (const sy of [-1, 1]) {
    const P = (x: number, u: number, h: number): V3 => [x, sy * u, h]
    const prof: XY[] = [[11.5, 0], [YE, 0], [YE, z(MID_EAVE)], [TY, z(MID_TOP)], [11.5, z(MID_TOP)]]
    for (let i = 0; i < prof.length; i++) {
      const [u0, h0] = prof[i], [u1, h1] = prof[(i + 1) % prof.length]
      if (h0 === 0 && h1 === 0) continue
      const vertical = Math.abs(u1 - u0) < 1e-6
      poly(vertical ? brick : slate, [P(-MID, u0, h0), P(MID, u0, h0), P(MID, u1, h1), P(-MID, u1, h1)], [0, sy * (h1 - h0), -(u1 - u0)])
    }
    for (const sx of [-1, 1]) poly(brick, prof.map(([u, h]) => P(sx * MID, u, h)), [sx, 0, 0])
    // glazed ridge lights on the low roof, ridges across the front: two
    // long ones on the plaza side (Highflyer photos), three short ones at
    // the front on the quay side (Stockmeyerstrasse photo)
    const roofZ = (u: number) => z(MID_EAVE + ((MID_TOP - MID_EAVE) * (YE - u)) / (YE - TY))
    for (const xc of sy > 0 ? [-3.4, 3.4] : [-3.3, 0, 3.3]) {
      const u0 = sy > 0 ? 17.0 : 21.2, u1 = 24.6, w = sy > 0 ? 2.6 : 2.3, h = sy > 0 ? 0.95 : 1.0
      const b = (x: number, u: number): V3 => [x, sy * u, roofZ(u) - 0.1]
      const r = (u: number): V3 => [xc, sy * u, roofZ(u) + h]
      poly(glass, [b(xc - w / 2, u0), b(xc - w / 2, u1), r(u1), r(u0)], [-1, 0, 1])
      poly(glass, [b(xc + w / 2, u0), b(xc + w / 2, u1), r(u1), r(u0)], [1, 0, 1])
      poly(glass, [b(xc - w / 2, u0), b(xc + w / 2, u0), r(u0)], [0, -sy, 0.3])
      poly(glass, [b(xc - w / 2, u1), b(xc + w / 2, u1), r(u1)], [0, sy, 0.3])
    }
  }
  // The annex in the outline's notch (OSM 800391419), seen only from above.
  {
    const x0 = PAV_X + 7.1, x1 = 31.1, y0 = 15.1, y1 = 25.5, top = z(4.8)
    box(brick, x0, x1, y0, y1, 0, top, '-z +z -x')
    hipRoof(slate, x0, x1, y0, y1, top, z(7.0), false)
    const f = wallFace('x+', x1)
    for (const s of [17.4, 20.3, 23.2]) f.rect(win, s - 0.8, s + 0.8, z(1.2), z(3.8))
  }

  // ----- the lantern over the crossing ----------------------------------------------
  {
    const sq = (h: number, zz: number): V3[] => [[-h, -h, zz], [h, -h, zz], [h, h, zz], [-h, h, zz]]
    const B = 3.15, top = z(RIDGE + 1.7)
    copper.loft([sq(B, z(14.0)), sq(B, top)])
    copper.loft([sq(B, top), sq(3.75, top + 0.2), sq(2.8, z(RIDGE + 3.3)), sq(0.06, z(RIDGE + 6.8))])
    copper.cap(sq(0.06, z(RIDGE + 6.8)), true)
    for (const [side, at] of [['x+', B], ['x-', -B], ['y+', B], ['y-', -B]] as ['x+' | 'x-' | 'y+' | 'y-', number][]) {
      const f = wallFace(side, at)
      for (const s of [-1.9, 0, 1.9]) {
        if (detail && s === 0) {
          for (let k = 0; k < 4; k++) f.rect(trim, -0.65, 0.65, z(RIDGE + 0.5) + k * 0.28, z(RIDGE + 0.63) + k * 0.28)
          continue
        }
        f.rect(win, s - 0.65, s + 0.65, z(RIDGE + 0.4), z(RIDGE + 1.5))
      }
      if (detail) for (const s of [-B + 0.18, B - 0.18]) f.rect(trim, s - 0.12, s + 0.12, z(RIDGE + 0.2), top - 0.05)
    }
  }

  // ----- stepped glazing ------------------------------------------------------------
  /** Columns of glazing on face f centred on sc, bottom h0, tops from the middle outward. */
  function stepped(f: WallFace, sc: number, w: number, h0: number, tops: number[]) {
    const n = tops.length
    for (let k = -(n - 1); k <= n - 1; k++) {
      const s = sc + k * w, top = tops[Math.abs(k)]
      if (detail) f.rect(trim, s - w / 2, s + w / 2, h0 - 0.12, top + 0.12)
      f.rect(win, s - w / 2 + 0.07, s + w / 2 - 0.07, h0, top, detail ? 2 * D : D)
      if (detail) {
        f.rect(copper, s - 0.05, s + 0.05, h0, top, 3 * D)
        for (let h = h0 + 1.3; h < top - 0.3; h += 1.3) f.rect(copper, s - w / 2 + 0.07, s + w / 2 - 0.07, h - 0.05, h + 0.05, 3 * D)
      }
    }
  }

  // ----- the nave gables (x fronts) ------------------------------------------------------
  for (const sx of [-1, 1]) {
    const f = wallFace(sx > 0 ? 'x+' : 'x-', sx * XE)
    coping(f, trim, NAVE, 0, 0.5)
    for (const u of [-1, 1]) f.block(trim, u * 11.5 - 0.6 * u - 0.45, u * 11.5 - 0.6 * u + 0.45, z(8.6), z(9.2), 0.25)
    f.block(trim, -10.9, 10.9, z(5.2), z(5.6), 0.16)
    stepped(f, 0, 1.5, z(5.85), [z(14.6), z(14.0), z(13.3), z(12.6), z(11.8), z(11.0)])
    // entrance bay: white pilasters, four tall lights, copper canopy over
    f.block(trim, -3.0, 3.0, 0, z(4.7), 0.1)
    const g = wallFace(sx > 0 ? 'x+' : 'x-', sx * (XE + 0.1))
    for (const s of [-2.1, -0.7, 0.7, 2.1]) g.rect(win, s - 0.5, s + 0.5, z(0.6), z(4.3))
    if (detail) for (const s of [-2.8, -1.4, 0, 1.4, 2.8]) g.block(trim, s - 0.17, s + 0.17, z(0.3), z(4.6), 0.18)
    f.block(copper, -3.4, 3.4, z(4.75), z(5.15), 1.1)
    // doors either side
    for (const s of [-7.3, 7.3]) {
      f.rect(copper, s - 1.8, s + 1.8, z(0), z(4.1), detail ? 0.14 : D)
      if (detail) f.block(trim, s - 2.0, s + 2.0, z(4.2), z(4.45), 0.14)
    }
    if (detail) f.block(brick, -11.4, -3.1, 0, z(0.5), 0.08), f.block(brick, 3.1, 11.4, 0, z(0.5), 0.08)
    // the pavilions' side walls beside the gable (x = +-22.5)
    const h = wallFace(sx > 0 ? 'x+' : 'x-', sx * (PAV_X + 7.1))
    for (const sy of [-1, 1]) {
      h.block(trim, sy * 11.55, sy * (YE - 0.02), z(5.0), z(5.4), 0.16)
      for (const s of [16.4, 18.9, 21.4]) {
        if (detail) h.rect(trim, sy * s - 1.05, sy * s + 1.05, z(0.85), z(4.35))
        h.rect(win, sy * s - 0.9, sy * s + 0.9, z(1.0), z(4.2), detail ? 2 * D : D)
      }
    }
  }

  // ----- the y fronts ------------------------------------------------------------------
  for (const sy of [-1, 1]) {
    const f = wallFace(sy > 0 ? 'y+' : 'y-', sy * YE)
    for (const sx of [-1, 1]) {
      const xc = sx * PAV_X
      coping(f, trim, PAV, xc, 0.4)
      for (const u of [-1, 1]) f.block(trim, xc + u * 6.65 - 0.45, xc + u * 6.65 + 0.45, z(4.9), z(5.5), 0.22)
      f.block(trim, xc - 6.4, xc + 6.4, z(4.2), z(4.55), 0.16)
      stepped(f, xc, 1.08, z(4.75), [z(10.3), z(9.8), z(9.3), z(8.6), z(7.9)])
      f.rect(copper, xc - 2.8, xc + 2.8, z(0), z(3.6), detail ? 0.14 : D)
      f.block(copper, xc - 3.4, xc + 3.4, z(3.75), z(4.05), 1.0)
      if (detail) {
        f.block(brick, xc - 7.0, xc - 2.9, 0, z(0.5), 0.08)
        f.block(brick, xc + 2.9, xc + 7.0, 0, z(0.5), 0.08)
      }
    }
    // the low middle front
    f.block(trim, -MID + 0.02, MID - 0.02, z(MID_EAVE - 0.4), z(MID_EAVE), 0.16)
    f.rect(copper, -2.75, 2.75, z(0), z(3.7), detail ? 0.14 : D)
    f.rect(trim, -2.6, 2.6, z(4.2), z(4.9))
    if (detail) for (const s of [-5.6, 5.6]) f.rect(trim, s - 1.2, s + 1.2, z(1.6), z(3.8))
    // the transept gable behind
    const t = wallFace(sy > 0 ? 'y+' : 'y-', sy * TY)
    coping(t, trim, TRAN, 0, 0.45)
    stepped(t, 0, 1.1, z(MID_TOP + 0.5), [z(14.0), z(13.5), z(12.9), z(12.0), z(10.6)])
  }

  // ----- ridge caps (detail) -----------------------------------------------------------
  if (detail) {
    const w = 0.16, hz = z(RIDGE)
    for (const [a, b] of [[-XE, -3.2], [3.2, XE]]) {
      poly(slate, [[a, -w, hz - 0.12], [b, -w, hz - 0.12], [b, 0, hz + 0.12], [a, 0, hz + 0.12]], [0, -1, 1])
      poly(slate, [[a, w, hz - 0.12], [b, w, hz - 0.12], [b, 0, hz + 0.12], [a, 0, hz + 0.12]], [0, 1, 1])
      poly(slate, [[-w, a, hz - 0.12], [-w, b, hz - 0.12], [0, b, hz + 0.12], [0, a, hz + 0.12]].map(([x, y, q]): V3 => [x, Math.max(-TY, Math.min(TY, y)), q]), [-1, 0, 1])
      poly(slate, [[w, a, hz - 0.12], [w, b, hz - 0.12], [0, b, hz + 0.12], [0, a, hz + 0.12]].map(([x, y, q]): V3 => [x, Math.max(-TY, Math.min(TY, y)), q]), [1, 0, 1])
    }
  }

  const parts = { brick, trim, slate, copper, win, glass }
  for (const p of Object.values(parts)) shift(p, -0.93, -0.6)
  return parts
}

// ===== Materials ============================================================
if (import.meta.main) {
  for (const detail of [false, true]) {
    const m = build(detail)
    const parts = [
      { part: m.brick, material: finish('dth-brick-dark', 0x8f4d3e) as MaterialSpec },
      { part: m.trim, material: { ...PALETTE.trim } },
      { part: m.slate, material: finish('dth-slate', 0x5f5856) },
      { part: m.copper, material: finish('dth-bronze', 0x5d5249, 0.7) },
      { part: m.win, material: { ...PALETTE.window } },
      { part: m.glass, material: { ...PALETTE.glass } },
    ]
    const name = detail ? 'hamburg-deichtorhallen-sued.detail' : 'hamburg-deichtorhallen-sued'
    const glb = writeGlb('hamburg-deichtorhallen-sued', parts)
    await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
    console.log(`${name} ${parts.reduce((k, p) => k + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
  }
}
