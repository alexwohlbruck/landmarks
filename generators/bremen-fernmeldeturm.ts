/**
 * Fernmeldeturm Bremen (Bremer Fernsehturm), Utbremer Ring, Bremen-Walle: the
 * telecommunications tower built from 1982 to 1986 to the pattern of the Kiel
 * tower by Gerhard Kreisel and Guenter H. Mueller; 235.7 m high, owned by
 * Deutsche Funkturm, not open to the public (German Wikipedia).
 *
 * Identity: a slim tapering concrete shaft; the wide saucer of the operations
 * pod with a dark cone below, a pale parapet, an open gallery and a flat roof;
 * three round platforms above it that shrink towards the top; then the steel
 * mast with its aerials and the red and white tip.
 *
 * Frame: x right (east), y forward (north), z up, metres, bearing 0. The origin
 * is the tower's axis. z 0 is the lowest map terrain at the foot and the ground
 * G = 0.25 m above it.
 *
 * Sources
 *  - OSM way/110900143 and its parts. (c) OpenStreetMap contributors, ODbL.
 *  - LoD2 building model (2026) and DOP20 orthophoto 2023, Landesamt
 *    GeoInformation Bremen, CC BY 4.0.
 *    https://gdi2.geo.bremen.de/inspire/download/LoD/data/LOD2_CITYGML_HB.zip
 *    https://geodienste.bremen.de/wms_dop20_2023
 *  - Photos on Wikimedia Commons (https://commons.wikimedia.org/wiki/File:...):
 *    Fernmeldeturm Bremen - panoramio.jpg (Bohao Zhao, CC BY 3.0, taken 1
 *    January 2014: all heights and radii); Bremer Fernsehturm.jpg (Ulli 2mecs,
 *    CC BY-SA 4.0, 22 November 2025: newest state); Bremen 15.JPG (Dr. Bernd
 *    Gross, CC BY-SA 3.0, 29 March 2014); Fernmeldeturm Bremen (1).jpg
 *    (HanFSolo, public domain, 22 November 2009: undersides); 3 010-2a
 *    Fernmeldeturm Bremen.jpg (Erwin.weidle, CC BY-SA 3.0, 1 February 2012:
 *    cone, lights, shaft); the panoramio photo of 17 November 2010 by Timur Y
 *    (CC BY 3.0).
 *
 * Look-only, not relied on: A.Savin (Free Art License), Lars Hader ("copyrighted
 * free use").
 *
 * Published: 235.70 m; pod 40 m across, 108.2 m up. Measured: top platform
 * 136.7 m and the foot building 3.1 m high (LoD2); radii of the platforms and
 * the pod (OSM, aerial). Scaled from the photo of 2014 between the tip and the
 * top platform, then checked against 2014 and 2025: every other height, the
 * colour bands, the taper of the shaft. Estimated: number of gallery posts,
 * the wall behind the gallery, aerials on the far side. Not shown by any open
 * photo, so kept plain: the round building at the foot, taken from the LoD2
 * model.
 *
 * Aerials: mast, platforms and dishes follow the photos of 2014; the outline of
 * the mast is the same in 2025. On the shaft, the phone aerials 45 m up show in
 * 2009, 2012 and 2025; the ring of aerials 26 m up follows November 2025. Their
 * places on the sides away from the camera are guessed.
 *
 * Night: no lights. None of the 18 files in the tower's Commons category (looked
 * up in December 2026) is a night photo, so red aviation lights are left out,
 * not guessed.
 *
 * Copyright: the dates of death of the architects are not known to us, so the
 * tower must be taken as protected. This is a simplified rendering of its
 * outside, which can be seen from public streets (section 59 UrhG). CC0 covers
 * only our modelling.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { face, makeKit, poly, save, type XY } from './bremen-baumwollboerse'

const G = 0.25 // ground at the foot above the lowest map terrain
const TIP = G + 235.7
const P: [number, number, number][] = [[12.5, 120.4, 2.95], [11.05, 128.6, 2.65], [9.55, 136.9, 2.4]] // the three platforms: radius, top, shaft radius at it

function build(detail: boolean) {
  const conc = new Part(), clad = new Part(), mast = new Part(), red = new Part(), steel = new Part(), glass = new Part()
  const { lathe: rawLathe, limb } = makeKit(detail, mast, glass, clad)
  type Prof = [number, number][]
  /** Turned about the tower's axis; heights count from the ground at the foot. */
  const turn = (part: Part, prof: Prof, n: number, o: { bottom?: boolean; top?: boolean; flat?: boolean } = {}) => rawLathe(part, 0, 0, prof.map(([r, z]: [number, number]): [number, number] => [r, z + G]), n, { top: false, ph: Math.PI / n, ...o })
  /** A closed ring of rectangular section. */
  const hoop = (part: Part, r0: number, r1: number, z0: number, z1: number, n: number) => turn(part, [[r0, z0], [r1, z0], [r1, z1], [r0, z1], ...(detail ? [[r0, z0]] as Prof : [])], n) // low rings all start inside a solid
  /** Compass azimuth in degrees to a unit vector. */
  const dir = (az: number): XY => [Math.sin((az * Math.PI) / 180), Math.cos((az * Math.PI) / 180)]
  /** An upright box facing outwards at azimuth az: radius r0..r1, width w, height z0..z1. */
  function post(part: Part, az: number, r0: number, r1: number, w: number, z0: number, z1: number, skip = '') {
    const [ux, uy] = dir(az), t: XY = [-uy, ux] // seen from outside, left to right
    const F = face([ux * r1 - (t[0] * w) / 2, uy * r1 - (t[1] * w) / 2], [ux * r1 + (t[0] * w) / 2, uy * r1 + (t[1] * w) / 2])
    makeKit(detail, mast, glass, clad).fbox(part, F, 0, w, z0 + G, z1 + G, r0 - r1, 0, skip)
  }
  const NB = detail ? 72 : 36, NS = detail ? 40 : 24, NM = detail ? 20 : 12

  // ===== the shaft ========================================================================
  const shaft: Prof = [[6.2, -G], [5.65, 8], [5.2, 18], [4.85, 32], [4.5, 49], [4.12, 72], [3.8, 95.3], [3.75, 99.7]]
  const rAt = (z: number) => { for (let i = 0; i < shaft.length - 1; i++) if (z <= shaft[i + 1][1]) { const t = (z - shaft[i][1]) / (shaft[i + 1][1] - shaft[i][1]); return shaft[i][0] + (shaft[i + 1][0] - shaft[i][0]) * t } return 3.75 }
  turn(conc, shaft, NS)
  // flare and stepped collar under the pod
  turn(conc, [[3.68, 99.3], [3.95, 99.95], [4.6, 100.45], [6.3, 100.8]], NB)
  turn(conc, [[6.3, 100.8], [6.3, 101.15], [7.9, 101.65], [8.3, 101.75], [8.3, 102.35]], NB)
  // rings of round air holes, eight to a ring
  const disc = (az: number, r: number, z: number, a: number, tilt = 0) => { // tilt: slope of the surface, dz per dr
    const [ux, uy] = dir(az), l = Math.hypot(1, tilt), n: V3 = tilt ? [(ux * tilt) / l, (uy * tilt) / l, -1 / l] : [ux, uy, 0]
    const e1: V3 = [-uy, ux, 0], e2: V3 = tilt ? [ux / l, uy / l, tilt / l] : [0, 0, 1], c: V3 = [ux * r + n[0] * 0.07, uy * r + n[1] * 0.07, z + G + n[2] * 0.07], m = detail ? 10 : 6
    const ring = Array.from({ length: m }, (_: unknown, i: number): V3 => { const p = a * Math.cos((2 * Math.PI * i) / m), q = a * Math.sin((2 * Math.PI * i) / m); return [c[0] + e1[0] * p + e2[0] * q, c[1] + e1[1] * p + e2[1] * q, c[2] + e1[2] * p + e2[2] * q] })
    poly(glass, ring, n)
  }
  if (detail) {
    for (const z of [94.2, 68, 41.5, 15]) for (let i = 0; i < 8; i++) { disc(22.5 + 45 * i, rAt(z), z, 0.36); if (z < 90) for (const s of [-1, 1]) disc(22.5 + 45 * i + (s * 0.45 * 57.3) / rAt(z), rAt(z + 1.6), z + 1.6, 0.13) }
    // small mobile-phone aerials strapped to the shaft
    for (const [az, z] of [[95, 45.6], [150, 45.6], [215, 45.6], [335, 45.6], [40, 26.5], [105, 26.5], [142, 26.5], [158, 26.5], [225, 26.5], [285, 26.5]]) { const r = rAt(z); post(steel, az, r - 0.1, r + 0.35, 0.12, z + 0.2, z + 0.4); post(steel, az, r - 0.1, r + 0.35, 0.12, z + 1.3, z + 1.5); post(mast, az, r + 0.35, r + 0.6, 0.38, z, z + 1.8) }
    hoop(steel, rAt(26.3) - 0.1, rAt(26.3) + 0.09, 26.1, 26.25, NS)
  }

  /** A walkway round the shaft: slab, brackets, and in the detail model a railing. */
  function walk(r0: number, r1: number, z: number, h: number, posts: number, n = NM, th = 0.22) {
    hoop(steel, r0, r1, z - th, z, n)
    if (!detail) return
    for (const q of [h, h * 0.5]) hoop(steel, r1 - 0.12, r1 - 0.02, z + q - 0.1, z + q, n)
    for (let i = 0; i < posts; i++) post(steel, (360 * (i + 0.5)) / posts, r1 - 0.12, r1 - 0.02, 0.1, z, z + h - 0.1, 'tb')
  }
  walk(3.6, 5.15, 95.3, 1.25, 20, NS)
  if (detail) for (let i = 0; i < 10; i++) { const [ux, uy] = dir(36 * i); limb(steel, [ux * 3.7, uy * 3.7, G + 94.2], [ux * 5.0, uy * 5.0, G + 95.1], 0.08, 0.08, 4) }

  // ===== the pod ==========================================================================
  // dark clad cone, pale parapet, open gallery, roof slab
  turn(clad, [[8.3, 102.35], [13.9, 104.15]], NB)
  turn(conc, [[13.9, 104.15], [13.9, 104.05], [14.9, 104.35], [14.9, 104.5]], NB) // pale ring that carries the lights
  turn(clad, [[14.9, 104.5], [18.4, 105.5]], NB)
  turn(conc, [[18.4, 105.5], [19.0, 107.75], [18.65, 107.75], [18.5, 106.6]], NB)
  hoop(clad, 15.3, 18.55, 106.4, 106.6, NB)
  turn(glass, [[15.6, 106.6], [15.6, 110.05]], NB)
  turn(clad, [[15.6, 110.05], [19.0, 110.05]], NB)
  turn(conc, [[19.0, 110.05], [19.75, 110.05], [20, 110.3], [20, 111.3], [19.7, 111.4], [16.6, 111.4], [16.4, 111.7], [2.8, 111.7]], NB)
  if (detail) {
    for (let i = 0; i < 30; i++) post(steel, 12 * i, 17.75, 18.0, 0.2, 106.6, 110.05, 'tb') // gallery posts
    for (let i = 0; i < 20; i++) post(steel, 18 * i + 9, 15.5, 15.75, 0.3, 106.6, 110.05, 'tbk') // piers of the round wall behind it
    hoop(mast, 15.5, 15.72, 106.6, 107.4, NB); hoop(mast, 18.72, 18.82, 108.35, 108.47, NB)
    for (let i = 0; i < 20; i++) post(mast, 18 * i, 18.72, 18.82, 0.1, 107.75, 108.35, 'tb')
    for (let i = 0; i < 24; i++) disc(15 * i, 14.4, 104.2, 0.27, 0.3) // lights in the cone
    for (let i = 0; i < 12; i++) disc(30 * i, 7.1, 101.4, 0.2, 0.31)
    // the open beams round the roof, dark between them
    for (let i = 0; i < 60; i++) { const a = 6 * i, q = (r: number, d: number): V3 => { const [x, y] = dir(a + d); return [x * r, y * r, G + 111.47] }; poly(clad, [q(17.3, -2), q(19.0, -2), q(19.0, 2), q(17.3, 2)], [0, 0, 1]) }
    hoop(conc, 12.6, 13.0, 111.6, 111.9, NB); hoop(conc, 8.4, 8.8, 111.6, 111.9, NS)
    for (const [az, r, l] of [[60, 9.8, 5], [68, 10.2, 5], [215, 9.6, 4], [222, 10.4, 4], [180, 14.5, 3]]) post(steel, az, r, r + 0.35, l, 111.7, 112.15, 'b')
  } else for (let i = 0; i < 20; i++) post(steel, 18 * i, 17.7, 18.0, 0.32, 106.6, 110.05, 'tb')

  // ===== upper shaft and platforms ========================================================
  let z0 = 111.6
  for (const [r, z, s] of P) {
    turn(conc, [[s, z0], [s, z - 2.45]], NS)
    turn(clad, [[s - 0.08, z - 2.74], [s + 1.4, z - 2.35], [r - 0.45, z - 1.2]], detail ? 60 : 30)
    turn(conc, [[r - 0.45, z - 1.2], [r - 0.05, z - 1.05], [r, z - 0.1], [r - 0.12, z], [r - 0.75, z], [r - 0.75, z - 0.2]], detail ? 60 : 30)
    turn(clad, [[r - 0.75, z - 0.2], [r - 1.45, z - 0.2]], detail ? 60 : 30) // dark gutter inside the rim
    turn(conc, [[r - 1.45, z - 0.2], [s - 0.4, z - 0.2]], detail ? 60 : 30)
    if (detail) {
      for (const az of [40, 130, 220, 310]) { post(steel, az, s - 0.1, s + 0.16, 0.45, z0, z - 2.75, 'tb'); for (let k = 0; k * 0.9 < z - z0 - 3.4; k++) post(steel, az, s + 0.1, s + 0.34, 0.95, z0 + 0.6 + k * 0.9, z0 + 0.7 + k * 0.9) } // cable ladders
      hoop(steel, r * 0.6, r * 0.6 + 0.12, z - 1.97, z - 1.75, 40)
    }
    z0 = z - 0.2
  }
  // dishes and rods, as on the photo of January 2014
  const dish = (az: number, r: number, z: number, a: number, part: Part) => { const [x, y] = dir(az), c = (q: number): V3 => [x * q, y * q, G + z]; limb(part, c(r), c(r + a * 0.55), a * 0.75, a, detail ? 14 : 8); post(steel, az, r - 0.25, r + 0.02, 0.2, z - a - 0.5, z + 0.1) }
  dish(38, 18.6, 113.1, 1.05, mast)
  if (detail) {
    dish(44, 18.1, 108.55, 0.9, mast); dish(150, 18.05, 108.6, 0.55, mast); dish(112, 18.05, 108.6, 0.45, mast); dish(262, 18.05, 108.6, 0.6, mast)
    dish(32, 8.4, 138.0, 0.5, mast); dish(246, 11.2, 121.6, 0.6, mast); dish(292, 9.8, 129.8, 0.6, mast)
    const rod = (az: number, r: number, z: number, h: number) => { const [x, y] = dir(az); limb(steel, [x * r, y * r, G + z - 0.05], [x * r, y * r, G + z + h], 0.09, 0.07, 5) }
    rod(40, 8.8, 136.9, 5); rod(217, 8.8, 136.9, 4.2); rod(66, 7, 120.4, 5); rod(217, 10.2, 128.6, 2.4); rod(214, 11.8, 120.4, 2); rod(30, 18.9, 111.3, 2.6)
    for (const [az, r, z] of [[217, 10.2, 131.0], [214, 11.8, 122.4]]) { const [x, y] = dir(az); limb(steel, [x * r - 1.5 * y, y * r + 1.5 * x, G + z], [x * r + 1.5 * y, y * r - 1.5 * x, G + z], 0.07, 0.07, 4) } // T-shaped aerials
  }

  // ===== the mast =========================================================================
  turn(mast, [[2.4, 136.7], [1.78, 159.6], [1.65, 169.6], [1.6, 179.0]], NM)
  for (const z of [148.6, 151.5, 154.4]) hoop(steel, 1.7, 2.2 - (z - 148) * 0.028, z - 0.13, z + 0.13, NM)
  // lower aerial basket
  hoop(steel, 2.1, 3.85, 139.9, 140.15, NM); hoop(steel, detail ? 3.6 : 2.1, 3.85, 142.3, 142.5, NM)
  for (let i = 0; i < (detail ? 12 : 6); i++) post(steel, (360 / (detail ? 12 : 6)) * i, 3.55, 3.85, detail ? 0.3 : 0.6, 140.1, 143.9)
  if (detail) { hoop(steel, 3.68, 3.8, 143.5, 143.65, NM); for (let i = 0; i < 6; i++) post(steel, 60 * i, 2.0, 3.6, 0.12, 142.3, 142.5) }
  // two tiers of flat panel aerials
  for (const [a, b, r] of [[159.9, 164.0, 2.87], [164.4, 168.5, 2.62]]) {
    for (let i = 0; i < 12; i++) if (detail || i % 2 === 0) post(mast, 30 * i, r - 0.25, r, detail ? 0.42 : 0.8, a, b)
    for (const z of [a + 0.5, b - 0.7]) hoop(steel, 1.5, r - 0.2, z, z + 0.2, NM)
  }
  walk(1.5, 2.95, 169.6, 2.3, 10); hoop(steel, 1.5, 2.25, 175.4, 175.65, NM)
  if (detail) { for (let i = 0; i < 6; i++) { const [x, y] = dir(60 * i + 30); limb(steel, [x * 2.85, y * 2.85, G + 171.8], [x * 1.7, y * 1.7, G + 173.2], 0.06, 0.06, 4) } for (const az of [35, 215]) { const [x, y] = dir(az); limb(steel, [x * 2.8, y * 2.8, G + 171.2], [x * 4.6, y * 4.6, G + 171.2], 0.07, 0.07, 4) } }
  // the long cylinder of transmitting aerials, ribbed with feeder pipes
  turn(mast, [[1.6, 179.0], [1.72, 179.05], [1.72, 204.6]], NM)
  for (const z of [179.1, 185.5, 191.8, 198.4]) hoop(steel, 1.6, 1.86, z - 0.14, z + 0.14, NM)
  if (detail) for (let i = 0; i < 10; i++) { post(i % 5 === 0 ? steel : mast, 36 * i, 1.6, 1.92, i % 5 === 0 ? 0.3 : 0.16, 179.24, 204.4, 'tbk') }
  if (detail) for (let k = 0; k < 14; k++) for (const az of [38, 218]) post(steel, az, 1.9, 2.3, 0.09, 180.2 + k * 1.75, 180.3 + k * 1.75) // rungs
  walk(1.5, 2.7, 204.7, 1.3, 10); turn(mast, [[1.55, 204.7], [1.45, 206.9]], NM); walk(1.05, 2.45, 207.0, 1.5, 10)
  turn(mast, [[1.12, 206.9], [0.95, 210.8], [0.8, 210.8]], NM); hoop(steel, 0.9, 1.35, 209.3, 209.5, NM)
  // red and white top
  const bands = [210.8, 215.8, 220.7, 225.6, 230.5, 235.0]
  for (let i = 0; i < 5; i++) turn(i % 2 ? mast : red, [[0.88, bands[i]], [0.88, bands[i + 1]]], NM, { top: i === 4 })
  if (detail) hoop(red, 1.35, 1.5, 235.45, TIP - G, NM)
  else turn(red, [[0.8, 234.9], [1.5, 234.9], [1.5, TIP - G]], NM, { top: true })
  if (detail) for (let i = 0; i < 6; i++) { const [x, y] = dir(60 * i); limb(red, [x * 0.8, y * 0.8, G + 234.9], [x * 1.42, y * 1.42, G + 235.55], 0.06, 0.06, 4) }

  // ===== the round building at the foot, open towards the south-west ======================
  const n = detail ? 28 : 14, A0 = -37, A1 = 151, R0 = 5.4, R1 = 10.2, h = 3.1
  const ring = (r: number, i: number, z: number): V3 => { const a = ((A0 + ((A1 - A0) * i) / n) * Math.PI) / 180; return [r * Math.cos(a), r * Math.sin(a), z] }
  for (let i = 0; i < n; i++) {
    const m = ring(1, i + 0.5, 0), out: V3 = [m[0], m[1], 0]
    poly(conc, [ring(R1, i, 0), ring(R1, i + 1, 0), ring(R1, i + 1, h - 0.45 + G), ring(R1, i, h - 0.45 + G)], out)
    poly(mast, [ring(R1 + 0.15, i, h - 0.45 + G), ring(R1 + 0.15, i + 1, h - 0.45 + G), ring(R1 + 0.15, i + 1, h + G), ring(R1 + 0.15, i, h + G)], out)
    poly(mast, [ring(R1, i, h - 0.45 + G), ring(R1, i + 1, h - 0.45 + G), ring(R1 + 0.15, i + 1, h - 0.45 + G), ring(R1 + 0.15, i, h - 0.45 + G)], [0, 0, -1])
    poly(clad, [ring(R0, i, h + G), ring(R0, i + 1, h + G), ring(R1 + 0.15, i + 1, h + G), ring(R1 + 0.15, i, h + G)], [0, 0, 1])
  }
  for (const [i, k] of [[0, -1], [n, 1]]) { const a = ((i ? A1 : A0) * Math.PI) / 180, out: V3 = [-Math.sin(a) * k, Math.cos(a) * k, 0]; poly(conc, [ring(R0, i, 0), ring(R1, i, 0), ring(R1, i, h - 0.45 + G), ring(R0, i, h - 0.45 + G)], out); poly(mast, [ring(R0, i, h - 0.45 + G), ring(R1 + 0.15, i, h - 0.45 + G), ring(R1 + 0.15, i, h + G), ring(R0, i, h + G)], out) }

  const S = (part: Part, material: MaterialSpec) => ({ part, material })
  return [S(conc, finish('concrete', 0xdedacf)), S(clad, finish('cladding-grey', 0x8d9391)), S(mast, finish('mast-white', 0xe9e7df)), S(red, finish('signal-red', 0xd0524a)), S(steel, finish('steel-dark', 0x676e74)), S(glass, { name: 'glass', color: 0x4a535a, roughness: 0.3 })]
}
if (import.meta.main) await save('bremen-fernmeldeturm', build)
