/**
 * Propsteikirche St. Johannes Baptist, Dortmund: the former Dominican church, a steep-roofed Gothic hall with a lower
 * choir, a stair turret, a cloister walk and a slender metal bell turret.
 *
 * Frame: x east, y north, z up here (written as +X, -Z, +Y). Plan coordinates count from 7.46283, 51.51361 in the church's
 * own turned frame (bearing 2.8, from the long walls of OSM way/139708537); OX, OY move the origin to the outline's
 * centroid, 7.462757, 51.513603. Heights count from 86.7 m above sea level, the map's lowest ground under the church; the
 * street is at 0.1 (north-east) to 1.3 (west), the cloister garth at 1.4, the ground south of the choir near 2.
 *
 * MEASURED (3D laser points, DOM, LoD2, Geobasis NRW, dl-de/zero-2-0): nave ridge 36.6, eaves 21.05, kink of the slope
 *   22.35; choir ridge 31.2; cloister roof 5.75 to 9.4; stair turret eaves 23.8 and apex 25.6; bell turret's place, width
 *   and height to the lantern; wall planes. Plan: OSM (openstreetmap.org, ODbL). CONFLICT: OSM draws the bell turret
 *   about 4 m too far east; the laser points and the photos agree on x -4.75.
 * PUBLISHED (German Wikipedia, "Propsteikirche St. Johannes Baptist"): choir church 1331 to 1353, nave begun 1404 and
 *   consecrated 1458, rebuilt 1947 to 1964, steel bell turret 1954, its ball, cross and cock 2005 (about 7 m together).
 * READ FROM PHOTOS with fitted cameras: windows, slits, strings, buttress stages, rose, portal, lantern, onion, needle, cock.
 * ESTIMATED: depths of reveals and niches; the count (10) and pitch of the cloister walk's windows (8 are visible); the
 *   exact lines of the tracery; the profile of the choir's lower south side, which the monastery's wing hides. The rose's ring has about 48 slits (counted from their spacing).
 * SHARED WALLS stand on their measured lines, because the model covers little of the buildings that stay on the map (3.4%
 *   of way/698257010, 3.1% of way/503324950). One exception: the west front is at x -26.9, the line shared with the Forum's link
 *   (way/503324952), for a measured -27.2, and the stair turret moves 0.3 m east with it. The heads of the choir's two
 *   hidden buttresses (x 7.8 and 13.6, from z 13.5) stand over the monastery's roof (way/698257010) as they really do.
 * LEFT TO THE MAP: the monastery's wings, way/503324950, joined to the choir's south wall and the cloister walk, and the
 *   Forum's one-storey link at the west front. DRAWN though not in OSM: the arcaded wall west of the garth.
 * LEFT OUT: ivy on the choir (seasonal), the mixed stone colours and joints, snow guards, lightning rods, lamps, planting.
 *
 * COLOURS from sunlit photos. NIGHT: windows glow; no night photo was found, so there is no floodlighting.
 *
 * Photos (Wikimedia Commons):
 *   Dortmund 2010-02-12 – Die Türme der Kath. Propsteikirche St. Johannes Baptist und der Evangelischen Stadtkirche St. Petri - panoramio.jpg
 *     https://commons.wikimedia.org/wiki/File:Dortmund_2010-02-12_%E2%80%93_Die_T%C3%BCrme_der_Kath._Propsteikirche_St._Johannes_Baptist_und_der_Evangelischen_Stadtkirche_St._Petri_-_panoramio.jpg
 *     Edgar El, CC BY 3.0
 *   Dortmund 2010-02-12 – Kath. Propsteikirche St. Johannes Baptist - Ostansicht - panoramio.jpg
 *     https://commons.wikimedia.org/wiki/File:Dortmund_2010-02-12_%E2%80%93_Kath._Propsteikirche_St._Johannes_Baptist_-_Ostansicht_-_panoramio.jpg
 *     Edgar El, CC BY 3.0
 *   Dortmund Propstekirche von Reinoldi 8048 201709.jpg (east from the tower of St. Reinoldi, fitted camera: roofs, bell turret)
 *     https://commons.wikimedia.org/wiki/File:Dortmund_Propstekirche_von_Reinoldi_8048_201709.jpg
 *     Matthias Nonnenmacher, CC BY-SA 4.0
 *   Dortmund St.Johann Baptist 1310977.jpg (east, fitted camera: choir)
 *     https://commons.wikimedia.org/wiki/File:Dortmund_St.Johann_Baptist_1310977.jpg
 *     Ermell, CC BY-SA 4.0
 *   IMG 1191-Propsteikirche-vom-Hansaplatz.jpg
 *     https://commons.wikimedia.org/wiki/File:IMG_1191-Propsteikirche-vom-Hansaplatz.jpg
 *     Mathias Bigge, CC BY-SA 2.5
 *   IMG 2992-Propsteikirche-06.JPG (west from above, fitted camera: gable, bell turret)
 *     https://commons.wikimedia.org/wiki/File:IMG_2992-Propsteikirche-06.JPG
 *     Mathias Bigge, CC BY-SA 2.5
 *   Katholische Propsteikirche zu Dortmund.jpg
 *     https://commons.wikimedia.org/wiki/File:Katholische_Propsteikirche_zu_Dortmund.jpg
 *     Lucas Kaufmann, CC BY-SA 3.0 de
 *   NRW, Dortmund, Altstadt - Propsteikirche St-Johann Baptist 01.jpg (south-west, fitted camera: arcade wall)
 *     https://commons.wikimedia.org/wiki/File:NRW,_Dortmund,_Altstadt_-_Propsteikirche_St-Johann_Baptist_01.jpg
 *     Островский Александр, Киев, CC BY-SA 3.0
 *   NRW, Dortmund, Altstadt - Propsteikirche St-Johann Baptist 03.jpg (cloister walk)
 *     https://commons.wikimedia.org/wiki/File:NRW,_Dortmund,_Altstadt_-_Propsteikirche_St-Johann_Baptist_03.jpg
 *     Островский Александр, Киев, CC BY-SA 3.0
 *   Probsteikirche Dortmund.jpg
 *     https://commons.wikimedia.org/wiki/File:Probsteikirche_Dortmund.jpg
 *     Lucas Kaufmann, CC BY-SA 4.0
 *   Propsteichor.jpg
 *     https://commons.wikimedia.org/wiki/File:Propsteichor.jpg
 *     Abbatissa, CC BY 3.0
 *   Propsteikirche Dortmund 01.jpg (south-west, fitted camera: west front, slits, link)
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche_Dortmund_01.jpg
 *     H.Helmlechner, CC BY-SA 4.0
 *   Propsteikirche Dortmund 02.jpg (north-east, fitted camera: choir, north side)
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche_Dortmund_02.jpg
 *     H.Helmlechner, CC BY-SA 4.0
 *   Propsteikirche Dortmund 2018.jpg
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche_Dortmund_2018.jpg
 *     Unukorno, CC BY 4.0
 *   Propsteikirche Dortmund Turm 2018.jpg
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche_Dortmund_Turm_2018.jpg
 *     Unukorno, CC BY 4.0
 *   Propsteikirche und Propsteihof Dortmund.jpg
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche_und_Propsteihof_Dortmund.jpg
 *     Tbachner (assumed by Commons), Public domain
 *   Propsteikirche, Dortmund 2006.jpg (south-west, fitted camera: stair turret, south windows, arcade, colours)
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche,_Dortmund_2006.jpg
 *     Mathias Bigge, CC BY-SA 2.5
 *   Propsteikirche--Dortmund-0003 Kopie.jpg
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche--Dortmund-0003_Kopie.jpg
 *     Mbdortmund, CC BY-SA 2.5
 *   Propsteikirche--Dortmund-0005.JPG
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche--Dortmund-0005.JPG
 *     Mbdortmund, CC BY-SA 2.5
 *   Propsteikirche--Dortmund-0018.JPG (north portal)
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche--Dortmund-0018.JPG
 *     Mbdortmund, CC BY-SA 2.5
 *   Propsteikirche-Dortmund-0007.JPG
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche-Dortmund-0007.JPG
 *     Mbdortmund, CC BY-SA 2.5
 *   Propsteikirche-Dortmund-Innenraum-Blick-zum-Chor-2026.jpg (inside: window tracery)
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche-Dortmund-Innenraum-Blick-zum-Chor-2026.jpg
 *     Tuxyso, CC BY-SA 4.0
 *   Propsteikirche-Dortmund-Innenraum-Blick-zur-Orgel-2026.jpg (inside: window tracery)
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche-Dortmund-Innenraum-Blick-zur-Orgel-2026.jpg
 *     Tuxyso, CC BY-SA 4.0
 *   Propsteikirche-Dortmund-Westfassade-Dachreiter-2026.jpg (south-west, newest, fitted camera: state in 2026)
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche-Dortmund-Westfassade-Dachreiter-2026.jpg
 *     Tuxyso, CC BY-SA 4.0
 *   St. Johannes Baptist (Propsteikirche Dortmund) Dortmund-1809.jpg
 *     https://commons.wikimedia.org/wiki/File:St._Johannes_Baptist_(Propsteikirche_Dortmund)_Dortmund-1809.jpg
 *     Creosoph, CC BY-SA 4.0
 *   Überblick südliche Innenstadt.jpg
 *     https://commons.wikimedia.org/wiki/File:%C3%9Cberblick_s%C3%BCdliche_Innenstadt.jpg
 *     DortmunderWestfront, CC BY-SA 3.0
 *   Dortmund Propsteikirche Innenansicht.jpg
 *     https://commons.wikimedia.org/wiki/File:Dortmund_Propsteikirche_Innenansicht.jpg
 *     Mabit1, CC BY-SA 4.0
 *   IMG 2486-Propsteikirche-Grundriss-1894.jpg
 *     https://commons.wikimedia.org/wiki/File:IMG_2486-Propsteikirche-Grundriss-1894.jpg
 *     Albert Ludorff, Public domain
 *   PropsteiInnen.jpg
 *     https://commons.wikimedia.org/wiki/File:PropsteiInnen.jpg
 *     Abbatissa, CC BY 3.0
 *   Propsteikirche--Dortmund-0010.JPG
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche--Dortmund-0010.JPG
 *     Mbdortmund, CC BY-SA 2.5
 *   Propsteikirche--Dortmund-0019.JPG
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche--Dortmund-0019.JPG
 *     Mbdortmund, CC BY-SA 2.5
 *   Propsteikirche-Dortmund-0008.JPG
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche-Dortmund-0008.JPG
 *     Mbdortmund, CC BY-SA 2.5
 *   Propsteikirche-Westseite-1894-IMG 2501.jpg
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche-Westseite-1894-IMG_2501.jpg
 *     Albert Ludorff, Public domain
 *   Dortmund 2010-02-12 – Kath. Propsteikirche St. Johannes Baptist - panoramio.jpg
 *     https://commons.wikimedia.org/wiki/File:Dortmund_2010-02-12_%E2%80%93_Kath._Propsteikirche_St._Johannes_Baptist_-_panoramio.jpg
 *     Edgar El, CC BY 3.0
 *   Propsteikirche Dortmund Kreuzgang.jpg
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche_Dortmund_Kreuzgang.jpg
 *     H.Helmlechner, CC BY-SA 4.0
 *   Propsteikirche--Dortmund-0008 Kopie.jpg
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche--Dortmund-0008_Kopie.jpg
 *     Mbdortmund, CC BY-SA 2.5
 *   Propsteikirche--Dortmund-0012.JPG
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche--Dortmund-0012.JPG
 *     Mbdortmund, CC BY-SA 2.5
 *   Propsteikirche--Dortmund-0013 Kopie.jpg
 *     https://commons.wikimedia.org/wiki/File:Propsteikirche--Dortmund-0013_Kopie.jpg
 *     Mbdortmund, CC BY-SA 2.5
 * Looked at only, nothing taken from them (GFDL 1.2, Mbdortmund):
 *   Dortmund-0008-City-a 1 Propsteikirche.jpg
 *   Dortmund-0009-City Propsteikirche.jpg
 *   Dortmund-0022-City 1a.jpg
 *   Dortmund-0040-City-Propsteikirche.jpg
 *   Dortmund-0041-Citya.jpg
 *   Dortmund-101013-18541-Propsteikirche-Turm-cor.jpg
 */
import { Part } from './mesh'
import { finish, PALETTE } from './palette'
import {
  arch, archHalf, at, bar, blind, box, buttress, dormer, edgeFace, ext, facetLoft, faceAt, facing, grow, ledge, lid, PANEL, plane, poly, post, prism, rect,
  relief, rim, ring, saveModel, shift, strip, disc,
  type Cut, type Face, type Kit, type XY,
} from './dortmund-reinoldikirche'
import type { V3 } from './mesh'

const ID = 'dortmund-propsteikirche'
const OX = -5.02, OY = -1.06 // the outline's centroid, 7.462757, 51.513603
const LIFT = 0
const E = 0, N = 90, W = 180, S = -90

// nave
const XW = -26.9, XE = 2.55, YS = -10.95, YN = 10.55
const ZR = 36.6, ZE = 21.05, ZK = 22.35, YK = 9.9 // ridge, eaves' edge, and the kink where the slope eases towards the eaves
// choir
const YC = 1.2, H = 5.8, XR = 20.9, CR = 31.2
const CH: XY[] = [[XE, YC - H], [23, YC - H], [26.65, YC - 2.5], [26.65, YC + 2.5], [23, YC + H], [XE, YC + H]]
const BAYS = [5.1, 10.7, 16.28, 21.05], CBUT = [7.8, 13.6, 18.97]
// bell turret
const TX = -4.75, TY = -0.12
/** The onion and needle: [height, circumradius], read off two long-lens photos. */
const ONION: XY[] = [[53.55, 1.55], [53.8, 1.32], [54.3, 1.24], [54.9, 1.45], [55.5, 1.66], [56.1, 1.72], [56.7, 1.62], [57.2, 1.4], [57.6, 1.1], [57.85, 0.8]]
const NEEDLE: XY[] = [[57.85, 0.76], [60, 0.59], [63, 0.36], [65.5, 0.19]]

type Mats = { stone: Part; pale: Part; slate: Part; zinc: Part; brown: Part; win: Part }

export function build(D: boolean): Mats {
  const M: Mats = { stone: new Part(), pale: new Part(), slate: new Part(), zinc: new Part(), brown: new Part(), win: new Part() }
  const { stone, pale, slate, zinc, brown, win } = M
  const K: Kit = { D, wall: stone, trace: pale, win, dark: brown, roof: slate }
  const fN = faceAt(0, YN, N), fS = faceAt(0, YS, S), fW = faceAt(XW, 0, W), fE = faceAt(XE, 0, E)

  // ---------------------------------------------------------------- helpers of this church
  type Win = { c: number; hw: number; z0: number; zt: number; slope: number; head: 'net' | 'rose' }
  /** A four-light window: splayed reveal, steep sill, mullions and a head of flowing tracery ('net') or a foiled circle ('rose'). */
  const window4 = (f: Face, o: Win): Cut[] => {
    const { c, hw, z0, zt } = o, zs = zt - hw * 1.5, n = D ? 7 : 4, ins = D ? 0.34 : 0, w = hw - ins, top = zt - ins * 1.25, zg = z0
    const d0 = D ? -0.54 : PANEL, d1 = D ? -0.36 : 2 * PANEL, h = (z: number) => archHalf(w, zs, top, z) - (D ? 0 : 0.02)
    const cl = ([u, z]: XY): XY => [Math.max(c - h(z), Math.min(c + h(z), u)), z]
    const B = (a: XY, b: XY, t: number) => bar(stone, f, a, b, t, d0, d1, false)
    const L = (p: XY[], t: number, closed = false) => strip(stone, f, closed ? p : p.map(cl), t, d0, d1, closed)
    const st = w / 2, rise = top - zs
    if (!D) {
      plane(win, f, arch(c, hw, z0, zs, zt, n), PANEL)
      B([c, z0], [c, zs + 0.1], 0.2)
      for (const s of [-1, 1]) {
        B([c + s * st, z0], [c + s * st, zs - 0.2], 0.14)
        L([[c, zs + 0.05], [c + s * st, zs + rise * 0.42], [c + s * w, zs]], 0.18)
      }
      L(disc(c, zs + rise * 0.55, w * 0.32, 8), 0.18, true)
      return []
    }
    for (const u of [c - st, c, c + st]) B([u, zg], [u, zs - 0.25], 0.15)
    for (let i = 0; i < 4; i++) { // the lights' cusped heads
      const u = c - w + st * (i + 0.5), a = st / 2, z = zs - 0.55
      L([[u - a, z - 0.1], [u - a * 0.86, z + 0.16], [u - a * 0.42, z + 0.24], [u - a * 0.36, z + 0.42], [u, z + 0.6], [u + a * 0.36, z + 0.42], [u + a * 0.42, z + 0.24], [u + a * 0.86, z + 0.16], [u + a, z - 0.1]], 0.12)
    }
    for (const z of Array.from({ length: Math.max(1, Math.round((zs - 0.6 - zg) / 1.55) - 1) }, (_: unknown, i: number) => zg + 1.55 * (i + 1))) B([c - w, z], [c + w, z], 0.07) // saddle bars
    if (o.head === 'rose') {
      const cz = zs + rise * 0.47, r = w * 0.56
      L(disc(c, cz, r, 16), 0.15, true); L(disc(c, cz, r * 0.52, 12), 0.14, true)
      for (let i = 0; i < 8; i++) { const a = (Math.PI * 2 * (i + 0.5)) / 8; B([c + r * 0.52 * Math.cos(a), cz + r * 0.52 * Math.sin(a)], [c + r * Math.cos(a), cz + r * Math.sin(a)], 0.11) }
      for (const s of [-1, 1]) { L(disc(c + s * w * 0.73, zs + rise * 0.13, w * 0.17, 8), 0.12, true); L([[c, cz - r], [c + s * st, zs + rise * 0.0 + 0.1], [c + s * w * 0.98, zs + 0.02]], 0.13) }
    } else {
      // net tracery: quatrefoils in two, one, two and one, held by swinging bars; sizes as fractions of the light's half width
      const k = w / 1.4, P = (u: number, z: number): XY => [c + u * k, top - z * k]
      const foil = (u: number, z: number, r: number) => L(Array.from({ length: 16 }, (_: unknown, i: number): XY => { const a = (Math.PI * i) / 8, q = r * (0.5 + 0.5 * Math.pow(Math.abs(Math.cos(2 * a)), 0.7)); return P(u + q * Math.cos(a), z - q * Math.sin(a)) }), 0.08, true)
      foil(0, 1.55, 0.4); foil(0, 0.5, 0.28)
      for (const s of [-1, 1]) {
        foil(s * 0.76, 2.12, 0.4); foil(s * 0.56, 1.0, 0.33)
        L(disc(P(s * 1.08, 0)[0], P(0, 1.52)[1], 0.13 * k, 8), 0.09, true)
        L([P(0, 2.75), P(s * 0.14, 2.4), P(s * 0.3, 2.1), P(s * 0.46, 1.8), P(s * 0.5, 1.5), P(s * 0.34, 1.2), P(s * 0.12, 0.95), P(0, 0.82)], 0.13)
        L([P(s * 0.46, 1.8), P(s * 0.62, 1.64), P(s * 0.86, 1.62), P(s * 1.1, 1.78), P(s * 1.36, 2.2)], 0.12)
        L([P(s * 0.5, 1.5), P(s * 0.74, 1.4), P(s * 0.96, 1.22), P(s * 1.1, 1.02)], 0.1)
        L([P(s * 0.12, 0.95), P(s * 0.3, 0.7), P(s * 0.5, 0.52)], 0.1)
      }
    }
    const zb = z0 - o.slope
    ext(stone, f, [[-0.27, zb], [0.05, zb], [0.05, zb + 0.08], [-0.52, z0], [-0.52, zb]].slice(0, 4) as XY[], c - hw + 0.001, c + hw - 0.001, [0, 3], 'lr') // the steep sill
    return [{ p: arch(c, hw, zb, zs, zt, n), d: -0.27, in: [{ p: arch(c, w, z0, zs, top, n), d: -0.54, m: win }] }]
  }
  /** A slit: a real recess in the detail model, a flat dark panel in the low one. */
  const slit = (f: Face, u: number, z: number, h = 1.35, w = 0.42): Cut[] => {
    if (!D) { plane(brown, f, rect(u - w / 2 - 0.05, u + w / 2 + 0.05, z - h / 2, z + h / 2), PANEL); return [] }
    return [{ p: rect(u - w / 2, u + w / 2, z - h / 2, z + h / 2), d: -0.24, m: brown, side: stone }]
  }
  const course = (f: Face, u0: number, u1: number, z: number, d = 0.16, h = 0.26, m: Part = stone) => ledge(m, f, u0, u1, z, d, h)
  /** A long roof body with eased eaves: `sec` is its upper line from one eaves' edge over the ridge to the other, in (d, z) of face f. */
  const shell = (f: Face, top: XY[], u0: number, u1: number, th: number, soffit: XY = [1.1, 1.1]) => { // soffit: how far it runs in from each edge
    const n = top.length
    for (let i = 0; i + 1 < n; i++) { const a = top[i], b = top[i + 1]; slate.quad(at(f, u0, a[1], a[0]), at(f, u1, a[1], a[0]), at(f, u1, b[1], b[0]), at(f, u0, b[1], b[0])) }
    for (const i of [0, n - 1]) { // fascia and soffit
      const a = top[i], s = i ? -1 : 1, q: XY[] = [[a[0], a[1] - th], [a[0], a[1]]], far = i ? -99 : 99
      facing(slate, [at(f, u0, q[0][1], q[0][0]), at(f, u1, q[0][1], q[0][0]), at(f, u1, q[1][1], q[1][0]), at(f, u0, q[1][1], q[1][0])], at(f, 0, a[1], far))
      if (soffit[i ? 1 : 0] > 0) facing(slate, [at(f, u0, a[1] - th, a[0]), at(f, u1, a[1] - th, a[0]), at(f, u1, a[1] - th, a[0] - s * soffit[i ? 1 : 0]), at(f, u0, a[1] - th, a[0] - s * soffit[i ? 1 : 0])], at(f, 0, -99, a[0]))
    }
  }

  // ================================================================ NAVE
  {
    const wall = 21.0 // walls run up behind the eaves
    // north: three tall windows, the middle one shorter over the portal
    const pc = 11.9, portalCuts: Cut[] = []
    {
      const z0 = 1.25, zs = 4.75
      const doors: Cut[] = [-1, 1].map((s: number): Cut => ({ p: rect(pc + s * 0.74 - 0.57, pc + s * 0.74 + 0.57, z0, 4.3), d: D ? -1.0 : -0.75, m: brown }))
      const inner: Cut = { p: arch(pc, 1.42, z0, zs, 6.95, D ? 7 : 4), d: D ? -0.78 : -0.5, m: pale, in: doors }
      if (!D) portalCuts.push({ p: arch(pc, 1.95, z0, zs, 7.75, 4), d: -0.25, m: pale, in: [inner] })
      else {
        portalCuts.push({ p: arch(pc, 1.98, z0, zs, 7.8, 7), d: -0.2, m: pale, in: [{ p: arch(pc, 1.78, z0, zs, 7.5, 7), d: -0.4, m: pale, in: [{ p: arch(pc, 1.6, z0, zs, 7.22, 7), d: -0.6, m: pale, in: [inner] }] }] })
        const T = (p: XY[], t = 0.11, c = false) => strip(pale, fN, p, t, -0.8, -0.64, c)
        bar(pale, fN, [pc - 1.41, 4.62], [pc + 1.41, 4.62], 0.18, -0.8, -0.6)
        const lobe = (u: number, z: number, a0: number) => T(Array.from({ length: 9 }, (_: unknown, i: number): XY => { const a = a0 + ((i - 4) * Math.PI) / 6.2; return [pc + u + 0.31 * Math.cos(a), z + 0.31 * Math.sin(a)] }), 0.1)
        T(disc(pc, 5.76, 0.2, 12), 0.1, true)
        lobe(0, 6.2, Math.PI / 2); lobe(0.44, 5.76, 0); lobe(-0.44, 5.76, Math.PI); T([[pc - 0.24, 5.52], [pc - 0.3, 5.28], [pc, 4.98], [pc + 0.3, 5.28], [pc + 0.24, 5.52]], 0.1)
        for (const s of [-1, 1]) { // flowing bars from the pier, and a mouchette each side
          T([[pc, 4.72], [pc + s * 0.16, 5.0], [pc + s * 0.5, 5.32], [pc + s * 0.8, 5.55], [pc + s * 1.0, 5.95]], 0.11)
          T([[pc + s * 0.06, 4.78], [pc + s * 0.45, 4.92], [pc + s * 0.62, 5.16], [pc + s * 0.86, 5.36], [pc + s * 1.1, 5.22], [pc + s * 1.14, 4.98], [pc + s * 1.36, 4.8]], 0.1)
          T([[pc + s * 0.8, 5.55], [pc + s * 1.0, 5.5], [pc + s * 1.22, 5.4]], 0.09)
        }
        for (const s of [-1, 1]) for (let k = 0; k < 9; k++) { const u = pc + s * 0.74, z = 1.55 + 0.29 * k, q = k < 5 ? 0.22 : -0.22; strip(brown, fN, k < 5 ? [[u - 0.46, z], [u, z + q], [u + 0.46, z]] : [[u - 0.46, z + 0.3], [u, z + 0.3 + q], [u + 0.46, z + 0.3]], 0.07, -1.02, -0.92) } // chevron boarding
        strip(pale, fN, arch(pc, 2.1, z0 + 0.02, zs, 7.98, 7).slice(1).concat([[pc - 2.1, z0 + 0.02]]), 0.22, 0, 0.07)
      }
      for (const [i, d] of [[0, 1.05], [1, 0.72], [2, 0.38]] as XY[]) box(pale, fN, pc - 1.75 - d * 0.75, pc + 1.75 + d * 0.75, i ? 0.8 + 0.15 * i : 0, 0.8 + 0.15 * (i + 1), 0, d, 'b')
    }
    const nw = [21.05, 2.5].flatMap((c: number) => window4(fN, { c, hw: 1.8, z0: 5.6, zt: 20.3, slope: 0.85, head: 'net' }))
    const wm = window4(fN, { c: pc, hw: 1.8, z0: 9.45, zt: 20.3, slope: 1.1, head: 'net' })
    relief(stone, fN, rect(-XE, -XW, 0, wall), 0, [...nw, ...wm, ...portalCuts])
    // south: three shorter windows high over the cloister walk
    relief(stone, fS, rect(XW + 0.4, XE, 0, wall), 0, [-21.15, -11.85, -3.0].flatMap((c: number) => window4(fS, { c, hw: 1.7, z0: 13.45, zt: 20.25, slope: 0.6, head: 'net' })))
    // gables
    const g = (z: number) => (z < ZK ? YK + 0.15 : ((ZR - z) / (ZR - ZK)) * YK)
    const on = (y: number) => ZR - ((ZR - ZK) / YK) * y // the slope's height above y
    const low = (y: number, e: number) => ZE + ((e - y) / (e - YK)) * (ZK - ZE) - 0.1 // just under the eased slope at the walls
    // the west wall ends where the stair turret begins, 8.35 m south of the axis
    const slits: Cut[] = [...[-4.95, -1.65, 1.65, 4.95].map((u: number): XY => [u, 23.15]), ...[-3.3, 0, 3.3].map((u: number): XY => [u, 26.7]), ...[-1.65, 1.65].map((u: number): XY => [u, 30.4]), [0, 34.1] as XY].flatMap(([u, z]: XY) => slit(fW, u + 0.1, z))
    const rc = -0.75, rz = 14.3, R = 3.55
    relief(stone, fW, [[-YN, 0], [8.35, 0], [8.35, on(8.35) - 0.1], [0, ZR - 0.1], [-YK, ZK - 0.1], [-YN, low(YN, 11.35)]], 0, [...slits, ...(D ? [{ p: disc(rc, rz, R, 32, 0), d: -0.3, side: pale, in: [{ p: disc(rc, rz, R - 0.12, 32, 0), d: -0.5, m: win }] } as Cut] : [])])
    { // the wheel window: 16 spokes, an arcaded ring, 16 lobes
      const d0 = D ? -0.52 : PANEL, d1 = D ? -0.3 : 2 * PANEL, m = D ? 32 : 16, P = (q: number, a: number): XY => [rc + q * Math.cos(a), rz + q * Math.sin(a)]
      if (!D) plane(win, fW, disc(rc, rz, R, 16, 0), PANEL)
      const o = (r: number, t: number, k = m) => strip(stone, fW, disc(rc, rz, r, k, 0), t, d0, d1, true)
      const n = D ? 16 : 12
      if (D) { o(0.42, 0.2, 12); o(2.2, 0.2); o(2.86, 0.16) } else { o(0.45, 0.24, 6); o(2.5, 0.42); o(3.36, 0.2) }
      for (let i = 0; i < n; i++) {
        const a = (2 * Math.PI * (i + 0.5)) / n
        bar(stone, fW, P(D ? 0.5 : 0.5, a), P(D ? 2.12 : 2.3, a), D ? 0.14 : 0.2, d0, d1, false)
        if (D) strip(stone, fW, [-1, -0.75, 0, 0.75, 1].map((t: number): XY => P(2.92 + 0.47 * Math.sqrt(1 - t * t * 0.98), a + (Math.PI / n) + (t * Math.PI) / n)), 0.13, d0, d1)
        else bar(stone, fW, P(2.7, a), P(3.45, a), 0.2, d0, d1, false)
      }
      if (D) for (let i = 0; i < 48; i++) { const a = (2 * Math.PI * i) / 48; bar(stone, fW, P(2.28, a), P(2.8, a), 0.12, d0, d1 - 0.03, false) }
      strip(stone, fW, disc(rc, rz, R + 0.32, D ? 32 : 16, 0), D ? 0.62 : 0.3, 0, D ? 0.06 : 0.14, true) // voussoirs
    }
    for (const z of [21.35, 25.0, 28.75, 32.4]) { const h = z < 22 ? 0 : g(z) - 0.12; course(fW, z < 22 ? -YN + 0.02 : -h, Math.min(8.33, z < 22 ? 99 : h), z, 0.2, D ? 0.32 : 0.4) }
    // the pale verges under the slates
    for (const f of [fW, fE]) for (const s of [-1, 1]) {
      const y = f === fW && s > 0 ? 8.3 : YK, p: XY[] = [[s * y, on(y) - 0.42], [0, ZR - 0.45]]
      if (D) bar(pale, f, p[0], p[1], 0.3, 0, 0.1, false)
    }
    relief(stone, fE, [[YS, 0], [YN, 0], [YN, low(YN, 11.35)], [YK, ZK - 0.1], [0, ZR - 0.1], [-YK, ZK - 0.1], [YS, low(-YS, 11.4)]], 0, slit(fE, 0, 33.9, 1.5))
    stone.quad(at(fW, 8.35, 0, -0.15), at(fW, 8.35, on(8.35) - 0.1, -0.15), at(fW, 8.35, on(8.35) - 0.1), at(fW, 8.35, 0))
    const top: XY[] = [[11.4, ZE], [YK, ZK], [0, ZR], [-YK, ZK], [-11.35, ZE]], x0 = XW - 0.16, x1 = XE + 0.16
    const cut: XY[] = [[8.6, on(8.6)], ...top.slice(2)] // over the turret the slates stop short
    // the soffits end just inside the walls: past them they would show from above at the gables' overhang
    shell(faceAt(0, 0, S), top, -23.1, x1, 0.28, [11.4 + YS, 11.35 - YN])
    shell(faceAt(0, 0, S), cut, XW, -23.1, 0.28, [0.27, 11.35 - YN]); shell(faceAt(0, 0, S), cut, x0, XW, 0.28, [0, 11.35 - YN])
    // the roof's own thickness over the gables
    for (const [f, d] of [[fW, 0.16], [fE, 0.16]] as [Face, number][]) for (let i = 0; i < (f === fW ? 3 : 4); i++) {
      const flip = f === fW ? 1 : -1, t = f === fW ? cut : top, a = t[i], b = t[i + 1], u = (q: XY) => q[0] * flip
      const q: V3[] = [at(f, u(a), a[1], d), at(f, u(b), b[1], d), at(f, u(b), b[1] - 0.28, d), at(f, u(a), a[1] - 0.28, d)]
      facing(slate, q, at(f, 0, 25, 99))
      facing(slate, [at(f, u(a), a[1] - 0.28, d), at(f, u(b), b[1] - 0.28, d), at(f, u(b), b[1] - 0.28, -0.05), at(f, u(a), a[1] - 0.28, -0.05)], at(f, 0, 0, 0))
    }
    for (const [f, s, w, e] of [[fW, -1, YN, 11.35], [fE, 1, YN, 11.35], [fE, -1, -YS, 11.4]] as [Face, number, number, number][]) // the eaves' ends beside the gables
    {
      const zi = ZE + ((e - w) / (e - YK)) * (ZK - ZE), d = 0.16
      facing(slate, [at(f, s * w, ZE - 0.28, d), at(f, s * e, ZE - 0.28, d), at(f, s * e, ZE, d), at(f, s * w, zi, d)], at(f, 0, ZE, 99))
      facing(slate, [at(f, s * w, ZE - 0.28, 0), at(f, s * w, ZE - 0.28, d), at(f, s * w, zi, d), at(f, s * w, zi, 0)], at(f, 0, ZE, 0))
    }
    // buttresses; the two northern ones are pierced by the pavement
    for (const x of [-16.53, -7.15]) buttress(K,  fS, x, 1.05, [[1.85, 12.9], [1.68, 18.6]], 20.7, 6)
    for (const x of [-16.5, -7.2]) {
      buttress(K,  fN, -x, 1.15, [[1.98, 4.75], [1.82, 15.1], [1.65, 19.0]], 20.8, 4.1)
      const hw = 0.575, prof: XY[] = [[0, 0], [2.12, 0], [2.12, 4.1], [0, 4.1]], hole = arch(0.62, 0.5, 0, 3.05, 3.8, D ? 6 : 4)
      for (const s of [E, W]) { // both flanks, u measured outwards from the wall
        const f = faceAt(x + (s === E ? hw : -hw), YN, s), k = s === E ? 1 : -1
        plane(stone, f, k > 0 ? prof : [[-2.12, 0], [0, 0], [0, 4.1], [-2.12, 4.1]], 0, [k > 0 ? hole : arch(-0.62, 0.5, 0, 3.05, 3.8, D ? 6 : 4)])
      }
      const f = faceAt(x + hw, YN, E)
      for (let i = 0; i < hole.length; i++) { const a = hole[i], b = hole[(i + 1) % hole.length]; if (a[1] < 0.001 && b[1] < 0.001) continue; facing(stone, [at(f, a[0], a[1]), at(f, b[0], b[1]), at(f, b[0], b[1], -2 * hw), at(f, a[0], a[1], -2 * hw)], at(f, 0.62, 2.2, -hw)) }
      const t = faceAt(x, YN, N)
      plane(stone, t, rect(-hw, hw, 0, 4.1), 2.12)
      facing(stone, [at(t, -hw, 4.1, 2.12), at(t, hw, 4.1, 2.12), at(t, hw, 4.1, 0), at(t, -hw, 4.1, 0)], at(t, 0, 99, 1))
    }
    // string courses under the windows
    const seg = (f: Face, a: number, b: number, z: number) => course(f, a, b, z, 0.15, D ? 0.24 : 0.34)
    for (const [a, b] of [[-XE, 6.6], [7.8, pc - 2.3], [pc + 2.3, 15.9], [17.1, -XW]] as XY[]) seg(fN, a, b, 4.55)
    if (D) { for (const s of [-1, 1]) box(stone, fN, pc + s * 2.38 - 0.09, pc + s * 2.38 + 0.09, 4.5, 8.25, 0, 0.14); box(stone, fN, pc - 2.47, pc + 2.47, 8.05, 8.24, 0, 0.2) }
    ext(zinc, fN, [[0, 8.24], [0.34, 8.24], [0.34, 8.32], [0.075, 9.0], [0, 9.0]], pc - 2.55, pc + 2.55, [4]) // copper weathering over the portal
    for (const [a, b] of [[-23.05, -17.06], [-16.0, -7.68], [-6.62, XE]] as XY[]) seg(fS, a, b, 12.75)
    if (D) { course(fW, -YN + 0.01, -7.5, 4.65, 0.14, 0.22); course(fE, 7.1, YN - 0.01, 15.0, 0.14, 0.22) }
    if (D) for (const [x, y] of [[XW + 0.25, YN + 0.16], [XE - 0.25, YN + 0.16]] as XY[]) post(zinc, x, y, 0.07, 0.07, 0, 20.9, 0, '')
    if (D) for (const x of [-17.3, -7.95]) post(zinc, x, YS - 0.16, 0.07, 0.07, 9.0, 20.9, 0, '')
    // dormers
    const up = faceAt(0, -5.1, S), lo = faceAt(0, -9.45, S), un = faceAt(0, 5.2, N), ln = faceAt(0, 9.5, N)
    const zAt = (y: number) => ZR - ((ZR - ZK) / YK) * y
    for (const x of [-17.15, -7.8]) { dormer(K, up, x, zAt(5.1) + 0.05, 0.75, 0.55, 1.3); dormer(K, un, -x, zAt(5.2) + 0.05, 0.75, 0.55, 1.3) }
    for (const x of [-21.15, -12.4, -2.75]) { dormer(K, lo, x, zAt(9.45) + 0.05, 0.95, 0.75, 1.6); dormer(K, ln, -x, zAt(9.5) + 0.05, 0.95, 0.75, 1.6) }
  }

  // ================================================================ STAIR TURRET at the south-west corner
  {
    const cx = -24.9, cy = -11.5, a = 1.9, h = a * Math.tan(Math.PI / 8), yb = -8.3, ze = 23.75
    const oct: XY[] = [[cx - h, cy - a], [cx + h, cy - a], [cx + a, cy - h], [cx + a, yb], [cx - a, yb], [cx - a, cy - h]]
    const west = [22.0, 17.2, 12.0, 6.85], south = [18.7, 13.9, 8.5]
    oct.forEach((p: XY, i: number) => {
      if (i === 3) return
      const f = edgeFace(p, oct[(i + 1) % 6]), l = f.half
      // the west face runs on under the roof; its slits sit in the octagon's own side
      const cuts = i === 4 ? west.flatMap((z: number) => slit(f, l - h + (-0) + 0, z, 1.05, 0.34)) : i === 0 ? south.flatMap((z: number) => slit(f, 0, z, 1.05, 0.34)) : []
      relief(stone, f, rect(-l, l, 0, ze - 0.1), 0, cuts)
    })
    const e = grow(oct, [0.32, 0.32, 0.32, 0, 0.32, 0.32]), ap: V3 = [cx, cy + 0.2, 25.6], bk: V3 = [cx, yb + 1.2, 25.6]
    const lift = (p: XY, z: number): V3 => [p[0], p[1], z]
    facing(slate, [[cx - a - 0.32, yb, ze - 0.24], [cx + a + 0.32, yb, ze - 0.24], [cx + a + 0.32, yb, ze], [cx, yb, 25.6], [cx - a - 0.32, yb, ze]], [cx, 99, ze]) // where it runs into the nave's roof
    e.forEach((p: XY, i: number) => {
      const q = e[(i + 1) % 6], r = oct[i], s = oct[(i + 1) % 6]
      if (i === 3) return
      const up: V3 = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2, 99]
      if (i === 2) facing(slate, [lift(p, ze), lift(q, ze), bk, ap], up)
      else if (i === 4) facing(slate, [lift(p, ze), lift(q, ze), ap, bk], up)
      else facing(slate, [lift(p, ze), lift(q, ze), ap], up)
      slate.quad(lift(p, ze - 0.24), lift(q, ze - 0.24), lift(q, ze), lift(p, ze))
      facing(slate, [lift(r, ze - 0.24), lift(s, ze - 0.24), lift(q, ze - 0.24), lift(p, ze - 0.24)], [cx, cy, -99])
    })
  }

  // ================================================================ CLOISTER WALK along the south wall, and the arcaded wall west of the garth
  {
    const f = faceAt(0, -15.1, S), x0 = -25.9, x1 = 2.35, zw = 9.4, ze = 5.75, za = 5.95
    const cs = Array.from({ length: 10 }, (_: unknown, i: number) => -0.9 - 2.45 * i), n = D ? 6 : 3
    const cuts: Cut[] = []
    cs.forEach((c: number, i: number) => {
      const z0 = i === 5 ? 1.45 : 2.1
      if (D) {
        cuts.push({ p: arch(c, 0.72, z0, 4.05, 5.2, n), d: -0.2, m: pale, in: [{ p: arch(c, 0.58, z0, 4.05, 5.0, n), d: -0.42, m: win }] })
        for (const [p, q] of [[[c, z0], [c, 4.05]], [[c - 0.58, 4.05], [c + 0.58, 4.05]]] as XY[][]) bar(brown, f, p, q, 0.1, -0.42, -0.34, false)
        if (i === 5) for (const s of [-1, 1]) plane(brown, f, rect(c + s * 0.29 - 0.23, c + s * 0.29 + 0.23, z0 + 0.02, 2.7), -0.34)
      } else plane(win, f, arch(c, 0.65, z0, 4.05, 5.15, n), PANEL)
    })
    relief(pale, f, rect(x0, x1, 0, ze - 0.05), 0, cuts)
    // west end, rising with the roof beside the stair turret
    const fw = faceAt(x0, 0, W), u0 = 11.6, zc = 6.28 // a coping over the slates
    facing(pale, [at(fw, 15.1, za, 0), at(fw, 15.1, zc, 0), at(fw, 15.1, zc, -0.4), at(fw, 15.1, za - 0.3, -0.4)], at(fw, 99, 6, 0))
    plane(pale, fw, [[u0, 0], [15.1, 0], [15.1, zc], [u0, 9.35]], 0)
    facing(pale, [at(fw, 15.1, zc, 0), at(fw, u0, 9.35, 0), at(fw, u0, 9.35, -0.4), at(fw, 15.1, zc, -0.4)], at(fw, 13, 99, 0))
    facing(pale, [at(fw, 15.1, zc, -0.4), at(fw, u0, 9.35, -0.4), at(fw, u0, 7.5, -0.4), at(fw, 15.1, 5, -0.4)], at(fw, 13, 7, -99))
    // roof: a lean-to, hipped at the east end where the monastery's wing adjoins
    const a: V3 = [x0 + 0.3, YS + 0.05, zw], b: V3 = [-2.5, YS + 0.05, zw], c: V3 = [1.6, -15.5, ze], d: V3 = [x0 + 0.3, -15.5, ze], e: V3 = [1.6, YS + 0.05, ze]
    facing(brown, [d, c, b, a], [-12, -20, 99]); facing(brown, [c, e, b], [20, -13, 99])
    brown.quad([d[0], -15.5, ze - 0.22], [1.6, -15.5, ze - 0.22], c, d)
    facing(brown, [[d[0], -15.5, ze - 0.22], [1.6, -15.5, ze - 0.22], [1.6, -15.05, ze - 0.22], [d[0], -15.05, ze - 0.22]], [0, 0, -99])
    facing(brown, [[d[0], -15.5, ze - 0.22], d, [d[0], -15.05, ze + 0.4], [d[0], -15.05, ze - 0.22]], [-99, -15, 5])
    facing(brown, [[1.6, -15.5, ze], [x1, -15.5, ze], [x1, YS, ze], [1.6, YS, ze]], [0, 0, 99]); brown.quad([1.6, -15.5, ze - 0.22], [x1, -15.5, ze - 0.22], [x1, -15.5, ze], [1.6, -15.5, ze])
    facing(brown, [[1.6, -15.5, ze - 0.22], [x1, -15.5, ze - 0.22], [x1, -15.05, ze - 0.22], [1.6, -15.05, ze - 0.22]], [0, 0, -99])
    const fe = faceAt(x1, 0, E)
    plane(pale, fe, [[-15.1, 0], [YS, 0], [YS, ze - 0.22], [-15.1, ze - 0.22]], 0)
    facing(brown, [[x1, -15.5, ze - 0.22], [x1, -15.5, ze], [x1, YS, ze], [x1, YS, ze - 0.22]], [99, -13, 5])
    // the arcaded wall: seven open arches, the fourth a gate
    const aw = faceAt(-25.9, 0, W), ae = faceAt(-24.95, 0, E), y0 = 15.1, y1 = 32.9, th = 0.95
    const arcs = Array.from({ length: 7 }, (_: unknown, i: number) => ({ c: 18.1 + 2.08 * i, z0: i === 3 ? 0 : 2.0 }))
    const A = (c: number, z0: number) => arch(c, 0.6, z0, 4.0, 5.2, D ? 6 : 3)
    plane(pale, aw, rect(y0, y1, 0, za), 0, arcs.map(({ c, z0 }: { c: number; z0: number }) => A(c, z0)))
    plane(pale, ae, rect(-y1, -15.05, 0, za), 0, arcs.map(({ c, z0 }: { c: number; z0: number }) => A(-c, z0)))
    for (const { c, z0 } of arcs) {
      const p = A(c, z0)
      p.forEach((s: XY, i: number) => { const t = p[(i + 1) % p.length]; if (s[1] === 0 && t[1] === 0) return; facing(pale, [at(aw, s[0], s[1]), at(aw, t[0], t[1]), at(aw, t[0], t[1], -th), at(aw, s[0], s[1], -th)], at(aw, c, 3.2, -th / 2)) })
      if (D) { // the iron grilles
        const zb = z0 || 1.5
        for (const u of [-0.36, -0.12, 0.12, 0.36]) { const q = at(aw, c + u, 0, -0.5); post(zinc, q[0], q[1], 0.03, 0.03, z0 ? zb - 0.02 : 0, 4.0 + 1.2 * (1 - Math.pow(Math.abs(u) / 0.6, 1.5)) - 0.02, 0, '') }
        for (const z of [zb + 0.75, 4.0]) { const q = at(aw, c, 0, -0.5); post(zinc, q[0], q[1], 0.045, 0.58, z, z + 0.07, 0) }
      }
    }
    const cap: XY[] = [[-25.9, -y1], [-24.95, -y1], [-24.95, -15.05], [-25.9, -15.05]], o: XY[] = [[-25.98, -y1], [-24.87, -y1], [-24.87, -15.1], [-25.98, -15.1]]
    if (D) { prism(pale, o, za, za + 0.12); lid(pale, o, za + 0.12); lid(pale, o, za, false) } else lid(pale, cap, za)
    pale.quad([-25.9, -y1, 0], [-24.95, -y1, 0], [-24.95, -y1, za], [-25.9, -y1, za]) // its south end
  }

  // ================================================================ CHOIR
  {
    const zw = 21.1
    // two of the southern bays show only their heads over the monastery's roof
    CH.forEach((p: XY, i: number) => {
      if (i === 5) return
      const f = edgeFace(p, CH[i + 1]), cuts: Cut[] = []
      const o = (c: number, z0 = 5.05): Win => ({ c, hw: 1.6, z0, zt: 20.3, slope: z0 > 9 ? 0.2 : 0.5, head: 'rose' })
      if (i === 0) BAYS.forEach((x: number, k: number) => cuts.push(...window4(f, { ...o(x - f.x, k < 2 ? 16.6 : 5.05), head: 'net' })))
      else if (i === 4) BAYS.forEach((x: number) => cuts.push(...window4(f, { ...o(f.x - x), head: 'net' })))
      else cuts.push(...window4(f, { ...o(0), head: i === 2 ? 'rose' : 'net' }))
      relief(stone, f, rect(-f.half, f.half, 0, zw), 0, cuts)
      if (D) {
        const cut = i === 0 ? [XE, 15.0] : null // the wing hides the wall's foot here
        ledge(stone, f, cut ? cut[1] - f.x : -f.half - 0.05, f.half + 0.05, 4.4, 0.16, 0.24)
        ext(stone, f, [[0, 0], [0.16, 0], [0.16, 1.15], [0, 1.4]], cut ? cut[1] - f.x : -f.half - 0.06, f.half + 0.06, [0, 3])
      }
    })
    // buttresses
    const side: XY[] = D ? [[1.78, 4.0], [1.58, 11.0], [1.52, 15.2], [1.42, 18.8]] : [[1.65, 4.2], [1.5, 18.8]], end: XY[] = D ? [[1.8, 4.3], [1.6, 11.1], [1.5, 16.2], [1.4, 19.6]] : [[1.65, 4.3], [1.5, 19.6]]
    for (const x of CBUT) {
      buttress(K,  faceAt(x, YC + H, N), 0, 0.95, side, 20.5)
      if (x > 15) buttress(K,  faceAt(x, YC - H, S), 0, 0.95, side, 20.5)
      else { // over the monastery's roof only their heads are seen
        const f = faceAt(x, YC - H, S); buttress(K,  f, 0, 0.95, [[1.42, 18.8]], 20.5, 13.5)
        facing(stone, [at(f, -0.475, 13.5, 0), at(f, 0.475, 13.5, 0), at(f, 0.475, 13.5, 1.42), at(f, -0.475, 13.5, 1.42)], at(f, 0, 0, 0.7))
      }
    }
    for (const [i, a] of [[1, -69], [2, -24], [3, 24], [4, 69]] as XY[]) buttress(K,  shift(faceAt(CH[i][0], CH[i][1], a), 0, -0.25), 0, 0.95, end.map(([d, z]: XY): XY => [d + 0.25, z]), 20.9) // set into the corner
    // roof
    const ov = [0.45, 0.45, 0.45, 0.45, 0.45, 0], e = grow(CH, ov), k = grow(CH, ov.map((v: number) => (v ? -0.65 : 0))), top: V3[] = [[XE, YC, CR], [XR, YC, CR], [XR, YC, CR], [XR, YC, CR], [XR, YC, CR], [XE, YC, CR]]
    const zk = 22.35
    for (let i = 0; i < 5; i++) {
      const j = i + 1, up: V3 = [e[i][0], e[i][1], 99], A: V3 = [...e[i], ZE + 0.05] as V3, B: V3 = [...e[j], ZE + 0.05] as V3, a: V3 = [...k[i], zk] as V3, b: V3 = [...k[j], zk] as V3
      facing(slate, [A, B, b, a], up); facing(slate, i === 0 || i === 4 ? [a, b, top[j], top[i]] : [a, b, top[i]], up)
      const lo = (v: V3): V3 => [v[0], v[1], ZE - 0.2]
      slate.quad(lo(A), lo(B), B, A)
      facing(slate, [lo(A), lo(B), [...CH[j], ZE - 0.2] as V3, [...CH[i], ZE - 0.2] as V3], [10, 0, -99])
    }
    const zAt = (y: number) => CR - ((CR - zk) / (H - 0.65)) * y
    for (const x of [8.6, 16.4]) { dormer(K, faceAt(x, YC - 4.7, S), 0, zAt(4.7) + 0.05, 0.9, 0.7, 1.3); dormer(K, faceAt(x, YC + 4.7, N), 0, zAt(4.7) + 0.05, 0.9, 0.7, 1.3) }
    dormer(K, faceAt(XR + 4.55, YC, E), 0, zAt(4.65) + 0.05, 0.95, 0.75, 1.3)
  }

  // ================================================================ BELL TURRET
  {
    const o = (r: number, z: number) => ring(TX, TY, r, 8, 22.5, z), R = 3.04, ap = R * Math.cos(Math.PI / 8), hf = R * Math.sin(Math.PI / 8)
    zinc.loft([o(R, 32.0), o(R, 36.95)])
    zinc.loft([o(R, 36.95), o(3.3, 37.12), o(3.3, 37.34), o(R, 37.5)])
    for (let i = 0; i < 8; i++) {
      const f = shift(faceAt(TX, TY, 45 * i), 0, ap), w = 0.56, z0 = 37.75, cuts: Cut[] = [], heads: XY[] = [[44.85, 45.75], [46.15, 47.05]]
      if (D) {
        cuts.push({ p: rect(-w, w, z0, 44.35), d: -0.4, m: brown, side: brown })
        for (const [a, b] of heads) cuts.push({ p: arch(0, w, a, a + 0.3, b, 6), d: -0.4, m: brown, side: zinc })
        for (let j = 0; j < 14; j++) { const z = z0 + 0.12 + j * 0.46; facing(brown, [at(f, -w, z, -0.08), at(f, w, z, -0.08), at(f, w, z + 0.2, -0.3), at(f, -w, z + 0.2, -0.3)], at(f, 0, z + 9, 9)); facing(brown, [at(f, -w, z - 0.06, -0.08), at(f, w, z - 0.06, -0.08), at(f, w, z + 0.14, -0.3), at(f, -w, z + 0.14, -0.3)], at(f, 0, z - 9, 0)); facing(brown, [at(f, -w, z - 0.06, -0.08), at(f, w, z - 0.06, -0.08), at(f, w, z, -0.08), at(f, -w, z, -0.08)], at(f, 0, z, 9)) }
        for (const s of [-1, 1]) box(zinc, f, s > 0 ? hf - 0.26 : -hf, s > 0 ? hf : -hf + 0.26, 37.45, 47.6, 0, 0.09, 'tb')
      } else {
        plane(brown, f, rect(-w, w, z0, 44.35), PANEL)
        for (const [a, b] of heads) plane(brown, f, arch(0, w, a, a + 0.3, b, 3), PANEL)
      }
      relief(zinc, f, rect(-hf, hf, 37.45, 47.55), 0, cuts)
    }
    zinc.loft([o(R, 47.5), o(3.32, 47.65), o(3.32, 47.95), o(1.75, 48.75), o(0.3, 48.95)]); zinc.cap(o(0.3, 48.95), true)
    // the open lantern
    for (let i = 0; i < 8; i++) { const a = ((22.5 + 45 * i) * Math.PI) / 180; post(zinc, TX + 1.46 * Math.cos(a), TY + 1.46 * Math.sin(a), D ? 0.15 : 0.17, D ? 0.15 : 0.17, 48.7, 53.0, 22.5 + 45 * i, '') }
    zinc.cap(o(1.66, 52.75), false); zinc.loft([o(1.66, 52.75), o(1.66, 53.15), o(1.88, 53.3), o(1.88, 53.5), o(1.5, 53.6)])
    facetLoft(zinc, TX, TY, D ? ONION : ONION.filter((_: XY, i: number) => i % 2 === 0 || i === 9)); facetLoft(zinc, TX, TY, D ? NEEDLE : [NEEDLE[0], NEEDLE[3]])
    const n = D ? 12 : 6, q = (r: number, z: number) => ring(TX, TY, r, n, 0, z), rows = D ? 6 : 4
    facetLoft(zinc, TX, TY, Array.from({ length: rows + 1 }, (_: unknown, i: number): XY => { const a = (-0.42 + (0.92 * i) / rows) * Math.PI; return [66 + 0.52 * Math.sin(a), Math.max(0.02, 0.52 * Math.cos(a))] }), n, 0); void q
    const t = D ? 0.05 : 0.1
    post(zinc, TX, TY, t, t, 66.4, 71.3, 0, 't')
    post(zinc, TX, TY, t, 0.66, 68.3, 68.3 + 2 * t + 0.04, 0)
    if (D) for (const s of [-1, 1]) post(zinc, TX, TY + s * 0.17, 0.035, 0.035, 67.0, 69.0, 0)
    // the cock, seen broadside from east and west
    const f = faceAt(TX, TY, W), cock: XY[] = D ? [[-0.1, 69.5], [0.25, 69.55], [0.42, 69.8], [0.8, 69.75], [0.72, 70.3], [0.45, 70.35], [0.3, 70.05], [-0.15, 70.05], [-0.3, 70.4], [-0.45, 70.75], [-0.62, 70.7], [-0.6, 70.3], [-0.45, 69.8]] : [[-0.2, 69.5], [0.45, 69.6], [0.75, 70.3], [0.3, 70.05], [-0.2, 70.05], [-0.55, 70.75], [-0.5, 69.8]]
    const h = 0.06
    plane(zinc, f, cock, h); { const g = faceAt(TX, TY, E); plane(zinc, g, cock.map(([u, z]: XY): XY => [-u, z]).reverse(), h) }
    rim(zinc, f, cock, -h, h)
  }
  void blind
  return M
}

if (import.meta.main) for (const D of [false, true]) {
  const m = build(D)
  saveModel(D ? `${ID}.detail` : ID, 'Propsteikirche St. Johannes Baptist, Dortmund', [
    [m.stone, finish('ruhr-sandstone', 0xbba47d)],
    [m.pale, finish('pale-ashlar', 0xd8c6a4)],
    [m.slate, finish('slate', 0x656464)],
    [m.zinc, finish('zinc-grey', 0x838d8c)],
    [m.brown, finish('brown-tile', 0x4e4541)],
    [m.win, PALETTE.window],
  ], OX, OY, LIFT)
}
