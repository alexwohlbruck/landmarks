/**
 * Copenhagen Central Station (Københavns Hovedbanegård), Heinrich Wenck,
 * opened 1911: red brick halls under two parallel slate roofs with twin
 * gables to both streets, a square clock tower over the main entrance, long
 * office wings on Bernstorffsgade and the six arches of the train shed.
 *
 * One model, shed included: the shed stands against the south wing along its
 * whole east side, touches the south-west pavilion, and six barrel-roofed
 * hoods and a low deck tie it to the hall wall above ground. Da. Wikipedia
 * says the same: small roofs were put between the platform roofs and the
 * finished station building.
 *
 * Frame: origin at the centroid of OSM way/91260821 (12.564979, 55.672762),
 * +y along the wings towards Vesterbrogade, +x to Bernstorffsgade; bearing
 * 328.93. Plan from OSM way/91260821, 25678722 and 91275428 (ODbL).
 *
 * Measured (from three aerial photos, 4, 243 and 264 below, whose cameras were
 * solved together against the OSM plan; about 0.3 m): spire tip 49.3, clock
 * 38.6, tower eave 24.6, hall ridges 27.5 and eaves 19.4, gable turrets 29.0,
 * pavilions 16.7 / 22.7, wings 17.7 / 22.9, round towers 22.5 / 29, shed crowns
 * 12.6 and roof lights 14.9; bay spacing 6.33; heights above the tracks.
 * Bays of the wings come from single street photos (about 0.5 m).
 * Published: architect, 1911, two timber halls and six arches (Wikipedia, en
 * and da). OSM's height tag of 20 m fits the hall eave, not the roof.
 * Estimated: depths of recesses, columns in the shed, doors behind the
 * porch and the arcade, the deck between shed and hall, the low windows of
 * the wing's court side, the vents by the hall, the rear sides of the
 * pavilions. Left plain because no photo shows them: the shed side of the
 * south wing and the wings' walls under the hall.
 * Left out: the railway emblem on its hexagonal board (the board is plain),
 * the digital display's text (a plain dark panel), shop awnings and signs,
 * the year stone's lettering, small roof vents.
 *
 * Ground: the tracks lie in a cutting, so y = 0 is the track level and every
 * wall runs down to it. Doors stand on the ground the map draws:
 * Banegårdspladsen 6.85, Bernstorffsgade 6.6 falling to 5.75 in the south,
 * Reventlowsgade 3.85. The terrain model dips falsely by 0.7 m before the
 * southern gable on Bernstorffsgade (the cutting bleeds into the street).
 *
 * Night: windows and the shed's end screens glow, the brick is not lit
 * (photos 260 "Kulturnatten", "Koebenhavns Hovedbanegaard", "Night-koebenhavn").
 *
 * Photos:
 *   202110 Hovedbanegården Copenhagen 50A8672 (51618207968) (News Oresund, CC BY 2.0)
 *     https://commons.wikimedia.org/wiki/File:202110_Hovedbaneg%C3%A5rden_Copenhagen_50A8672_(51618207968).jpg
 *   Copenhagen Central Station 2 (European Commission, CC BY 4.0)
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Central_Station_2.jpg
 *   København H 3 (Thue C. Leibrandt, CC BY-SA 3.0)
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_H_3.JPG
 *   Copenhagen Central Station birdseye view SE 2015 (Philaweb, CC BY-SA 3.0)
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Central_Station_birdseye_view_SE_2015.jpg
 *   Banegården i Kbh (Orf3us, CC BY-SA 4.0)
 *     https://commons.wikimedia.org/wiki/File:Baneg%C3%A5rden_i_Kbh.jpg
 *   København Station (5707074532) (Hugh Llewelyn, CC BY-SA 2.0)
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_Station_(5707074532).jpg
 *   Copenhagen Central Station - main entrance (Blake Handley, CC BY 2.0)
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Central_Station_-_main_entrance.jpg
 *   Copenhagen Central Station (Bernstorffgade) (Marco Zanferrari from Doha, Qatar, CC BY-SA 2.0)
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Central_Station_(Bernstorffgade).jpg
 *   Copenhagen Central Station - Bernstorffsgade (Blake Handley from Victoria, Canada, CC BY 2.0)
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Central_Station_-_Bernstorffsgade.jpg
 *   Copenhagen Central Station - northern side wing (Ramblersen, CC BY-SA 4.0)
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Central_Station_-_northern_side_wing.jpg
 *   Copenhagen Central Station - northern side wing, west side (Ramblersen, CC BY-SA 4.0)
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Central_Station_-_northern_side_wing,_west_side.jpg
 *   Copenhagen Central Station - southern side wing (Ramblersen, CC BY-SA 4.0)
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Central_Station_-_southern_side_wing.jpg
 *   Copenhagen Central Station - northern side wing extension (Ramblersen, CC BY-SA 4.0)
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Central_Station_-_northern_side_wing_extension.jpg
 *   Estacion central de Copenhague 01 (Alberto-g-rovi, CC BY 4.0)
 *     https://commons.wikimedia.org/wiki/File:Estacion_central_de_Copenhague_01.jpg
 *   Estacion central de Copenhague 03 (Alberto-g-rovi, CC BY 4.0)
 *     https://commons.wikimedia.org/wiki/File:Estacion_central_de_Copenhague_03.jpg
 *   Estacion central de Copenhague 05 (Alberto-g-rovi, CC BY 4.0)
 *     https://commons.wikimedia.org/wiki/File:Estacion_central_de_Copenhague_05.jpg
 *   Istedgade - Copenhagen Central Station (Doug Kerr from Albany, NY, United States, CC BY-SA 2.0)
 *     https://commons.wikimedia.org/wiki/File:Istedgade_-_Copenhagen_Central_Station.jpg
 *   Københavns Hovedbanegård fra Reventlowsgade (User:Nillerdk, CC BY-SA 3.0)
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavns_Hovedbaneg%C3%A5rd_fra_Reventlowsgade.jpg
 *   Reventlowsgade 07 (Ramblersen2, CC BY-SA 4.0)
 *     https://commons.wikimedia.org/wiki/File:Reventlowsgade_07.jpg
 *   Reventlowsgade 08 (Ramblersen2, CC BY-SA 4.0)
 *     https://commons.wikimedia.org/wiki/File:Reventlowsgade_08.jpg
 *   Volvo 8500 n°1031 Movia, Copenhagen (Kevin.B, CC BY-SA 4.0)
 *     https://commons.wikimedia.org/wiki/File:Volvo_8500_n%C2%B01031_Movia,_Copenhagen.jpg
 *   Kulturnatten 2023 - Udsigt fra Postbyen 01 (Leif Jørgensen, CC BY-SA 4.0)
 *     https://commons.wikimedia.org/wiki/File:Kulturnatten_2023_-_Udsigt_fra_Postbyen_01.jpg
 *   Koebenhavns Hovedbanegaard (Pejft, CC BY-SA 3.0)
 *     https://commons.wikimedia.org/wiki/File:Koebenhavns_Hovedbanegaard.JPG
 *   Night-koebenhavn (en:user:Rdo-ksj, CC BY-SA 3.0)
 *     https://commons.wikimedia.org/wiki/File:Night-koebenhavn.jpg
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, Wall, arc, arched, face, grow, ngon, prism, rectRing, ship, turned, up, wallsOf } from './copenhagen-rosenborg'

const GN = 6.85 // Banegårdspladsen, in front of the clock tower and in the station court
const GE = 6.6 // Bernstorffsgade at the hall and north wing
const GS = 6.3 // Bernstorffsgade at the main office door; it falls to 5.75 at the south end
const GW = 3.85 // Reventlowsgade
const BAY = 6.33 // the hall's bay, the same on both sides
const CX = -17 // axis of the clock tower

function build(detail: boolean) {
  const brick = new Part(), pale = new Part(), slate = new Part(), red = new Part(), sky = new Part(), win = new Part()
  const A = (n: number, m: number) => (detail ? n : m) // detail or low count

  // ---------------------------------------------------------------- shared pieces
  /** A window with its frame and glazing cross; `head` round or flat. */
  function pane(w: Wall, u: number, hw: number, z0: number, z1: number, head: 'flat' | 'arch' = 'flat', d = 0, bars: [number, number] = [1, 1]) {
    const f = 0.13, b = 0.06
    const shape = (g: number): XY[] => head === 'arch' ? arched(u, hw + g, z0 - g, z1 - hw, A(8, 4)) : [[u - hw - g, z0 - g], [u + hw + g, z0 - g], [u + hw + g, z1 + g], [u - hw - g, z1 + g]]
    if (!detail) { w.poly(win, shape(0), d + 0.06); return }
    w.poly(pale, shape(f), d + 0.05); w.poly(win, shape(0), d + 0.1)
    for (let i = 1; i <= bars[0]; i++) {
      const a = -hw + (2 * hw * i) / (bars[0] + 1), top = head === 'arch' ? z1 - hw + Math.sqrt(Math.max(0, hw * hw - a * a)) : z1
      w.rect(pale, u + a - b, u + a + b, z0, top - 0.02, d + 0.14)
    }
    for (let i = 1; i <= bars[1]; i++) { const z = z0 + ((head === 'arch' ? z1 - hw : z1) - z0) * i / (bars[1] + (head === 'arch' ? 0 : 1)); w.rect(pale, u - hw, u + hw, z - b, z + b, d + 0.14) }
  }
  /** `n` windows side by side, drawn as one panel from afar. */
  function group(w: Wall, u: number, n: number, z0: number, z1: number, hw = 0.5, step = 1.4, head: 'flat' | 'arch' = 'flat', bars: [number, number] = [1, 2]) {
    if (!detail) { w.rect(win, u - (n - 1) * step / 2 - hw, u + (n - 1) * step / 2 + hw, z0, z1, 0.06); return }
    for (let i = 0; i < n; i++) pane(w, u + (i - (n - 1) / 2) * step, hw, z0, z1, head, 0, bars)
  }
  const band = (p: Part, w: Wall, z0: number, z1: number, d = 0.12, a = 0, b = w.L) => detail ? w.box(p, a, b, z0, z1, 0, d) : w.rect(p, a, b, z0, z1, 0.05)
  /** Pale stones in a round brick arch. */
  function voussoirs(w: Wall, u: number, z: number, r0: number, r1: number, n: number, d = 0.05) {
    if (!detail) return
    for (let i = 0; i < n; i++) {
      const a = (180 * (i + 0.5)) / n, o = arc(u, z, r1, a - 24 / n, a + 24 / n, 1), q = arc(u, z, r0, a - 24 / n, a + 24 / n, 1)
      w.poly(pale, [o[0], o[1], q[1], q[0]], d)
    }
  }
  /** A flat arch ring on a wall. */
  function ring(p: Part, w: Wall, u: number, z: number, r0: number, r1: number, d: number, n = A(10, 6)) {
    const o = arc(u, z, r1, 0, 180, n), q = arc(u, z, r0, 0, 180, n)
    for (let i = 0; i < n; i++) w.poly(p, [o[i], o[i + 1], q[i + 1], q[i]], d)
  }
  /** The wall over a row of round arches, open below: us centres, r radius, spring to top. */
  function arcade(p: Part, w: Wall, us: number[], r: number, spring: number, top: number, thick: number, u0: number, u1: number, soffit = pale) {
    const n = A(8, 4)
    let last = u0
    for (const u of us) {
      if (u - r > last + 1e-6) w.rect(p, last, u - r, spring, top)
      const a = arc(u, spring, r, 180, 0, n)
      for (let i = 0; i < n; i++) {
        w.poly(p, [a[i], a[i + 1], [a[i + 1][0], top], [a[i][0], top]])
        if (detail && thick) face(soffit, [w.at(a[i][0], a[i][1], 0), w.at(a[i + 1][0], a[i + 1][1], 0), w.at(a[i + 1][0], a[i + 1][1], -thick), w.at(a[i][0], a[i][1], -thick)], [0, 0, -1])
      }
      last = u + r
    }
    if (u1 > last) w.rect(p, last, u1, spring, top)
  }
  /** A hipped or pyramidal roof on a rectangle, from an overhanging eave to a ridge or point. */
  function hip(x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, rx: number, ry: number, o = 0.5) {
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, e = grow(rectRing(x0, y0, x1, y1), o)
    if (detail) slate.loft([up(grow(e, -o + 0.02), z0 - 0.35), up(e, z0 - 0.15), up(e, z0)]); else slate.cap(up(e, z0), false)
    slate.loft([up(e, z0), up(rectRing(cx - rx, cy - ry, cx + rx, cy + ry), z1)])
  }
  /** Cornice blocks under an eave. */
  function dentils(w: Wall, z0: number, z1: number, step: number, d: number, p = pale, a = 0, b = w.L) {
    if (!detail) return
    const n = Math.round((b - a) / step)
    for (let i = 0; i < n; i++) { const u = a + ((i + 0.5) * (b - a)) / n; const a0 = u - step * 0.22, a1 = u + step * 0.22; w.rect(p, a0, a1, z0, z1, d); face(p, [w.at(a0, z0, 0), w.at(a1, z0, 0), w.at(a1, z0, d), w.at(a0, z0, d)], [0, 0, -1]) }
  }
  /** The back of something standing free on wall `w`, at depth d. */
  const rear = (p: Part, w: Wall, pts: XY[], d: number) => face(p, pts.map(([u, z]) => w.at(u, z, d)), [-w.n[0], -w.n[1], 0])
  const rearRect = (p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d: number) => rear(p, w, [[u0, z0], [u1, z0], [u1, z1], [u0, z1]], d)
  /** Sandstone balustrade: rail and plinth on square balusters. */
  function balustrade(w: Wall, z0: number, z1: number, posts: number) {
    if (!detail) { w.box(pale, 0, w.L, z0, z1, -0.35, 0.05); rearRect(pale, w, 0, w.L, z0, z1, -0.35); return }
    w.box(pale, 0, w.L, z0, z0 + 0.3, -0.3, 0.12); w.box(pale, 0, w.L, z1 - 0.22, z1, -0.3, 0.12)
    face(pale, [w.at(0, z0, -0.3), w.at(w.L, z0, -0.3), w.at(w.L, z0 + 0.3, -0.3), w.at(0, z0 + 0.3, -0.3)], [-w.n[0], -w.n[1], 0])
    rearRect(pale, w, 0, w.L, z1 - 0.22, z1, -0.3)
    const n = Math.round(w.L / 0.95)
    for (let i = 0; i < n; i++) { const u = ((i + 0.5) * w.L) / n; w.rect(pale, u - 0.24, u + 0.24, z0 + 0.3, z1 - 0.22, 0); face(pale, [w.at(u - 0.24, z0 + 0.3, -0.1), w.at(u + 0.24, z0 + 0.3, -0.1), w.at(u + 0.24, z1 - 0.22, -0.1), w.at(u - 0.24, z1 - 0.22, -0.1)], [-w.n[0], -w.n[1], 0]) }
    for (let i = 0; i <= posts; i++) { const u = (i * w.L) / posts; const a = Math.max(0, u - 0.4), b = Math.min(w.L, u + 0.4); w.box(pale, a, b, z0, z1 + 0.12, -0.35, 0.2); rearRect(pale, w, a, b, z0, z1 + 0.12, -0.35) }
  }
  /** A small turret: brick shaft, pale belfry with openings, square slate spire. */
  function turret(x: number, y: number, h: number, z0: number, zb: number, ze: number, tip: number, open: boolean) {
    const r = rectRing(x - h, y - h, x + h, y + h)
    brick.loft([up(r, z0), up(r, zb)])
    if (open) {
      const s = grow(r, -0.12)
      pale.loft(detail ? [up(grow(r, 0.02), zb), up(grow(r, 0.18), zb + 0.3), up(s, zb + 0.6), up(s, ze)] : [up(r, zb), up(r, ze)])
      for (const w of wallsOf(s)) { if (detail) for (const k of [-0.48, 0.48]) w.poly(slate, arched(w.L / 2 + k, 0.29, zb + 0.75, ze - 0.75, 5), 0.04); else w.rect(slate, w.L / 2 - 0.5, w.L / 2 + 0.5, zb + 0.6, ze - 0.5, 0.18) }
    } else {
      brick.loft([up(r, zb), up(r, ze)])
      if (detail) { pale.loft([up(grow(r, 0.02), zb - 0.15), up(grow(r, 0.14), zb), up(grow(r, 0.02), zb + 0.2)]); for (const w of wallsOf(r)) pane(w, w.L / 2, 0.28, zb + 0.6, zb + 1.6) }
    }
    if (detail) red.loft([up(grow(r, -0.05), ze - 0.25), up(grow(r, 0.2), ze), up(grow(r, 0.0), ze + 0.7), up(grow(r, -h + 0.08), tip - 0.5)])
    if (detail) turned(red, x, y, [[tip - 0.6, 0.08], [tip - 0.3, 0.2], [tip, 0.02]], 6)
    else { red.cap(up(grow(r, 0.18), ze), false); turned(red, x, y, [[ze, 1.88], [tip, 0.02]], 4) }
  }

  // ---------------------------------------------------------------- the two halls
  const XW = -82.9, XE = 59.8, YS = -26.5, YN = 29.9, YV = 1.7, EV = 19.4, RZ = 27.5
  const halls = [{ y0: YV, y1: YN }, { y0: YS, y1: YV }].map((h) => ({ ...h, c: (h.y0 + h.y1) / 2 }))
  const hN = new Wall([XE, YN], [XW, YN]), hS = new Wall([XW, YS], [XE, YS])
  hN.rect(brick, 0, hN.L, 0, EV); hS.rect(brick, 0, hS.L, 0, EV)
  for (const h of halls) for (const s of [-1, 1]) {
    const ye = s > 0 ? h.y1 : h.y0, outer = (s > 0) === (h.c > YV), o = outer ? 0.45 : 0, half = Math.abs(ye - h.c), k = (RZ - EV) / half
    face(slate, [[XW + 0.3, ye + s * o, EV - k * o], [XE - 0.3, ye + s * o, EV - k * o], [XE - 0.3, h.c, RZ], [XW + 0.3, h.c, RZ]], [0, s, 1])
    if (outer) face(slate, [[XW + 0.3, ye + s * o, EV - k * o], [XE - 0.3, ye + s * o, EV - k * o], [XE - 0.3, ye, EV - k * o - 0.25], [XW + 0.3, ye, EV - k * o - 0.25]], [0, s * 0.4, -1])
    // Skylights along both sides of each ridge, seventeen panels.
    // Low ones lie closer to the slope, so their open backs stay under the ridge.
    const P = (x: number, t: number, l: number): V3 => [x, h.c + s * t, RZ - k * t + l], lift = A(0.18, 0.08)
    for (let i = 0; i < 17; i += A(1, 2)) {
      const a = -67.4 + i * BAY, b = a + (detail || i === 16 ? 4.9 : 4.9 + BAY)
      if (s > 0 && h.c > YV && Math.abs((a + b) / 2 - CX) < 5) continue // under the tower roof
      face(sky, [P(a, 0.7, lift), P(b, 0.7, lift), P(b, 6.6, lift), P(a, 6.6, lift)], [0, s, 1])
      if (detail) {
        for (const [m, n] of [[a, -1], [b, 1]]) face(slate, [P(m, 0.7, 0), P(m, 6.6, 0), P(m, 6.6, 0.18), P(m, 0.7, 0.18)], [n, 0, 0])
        face(slate, [P(a, 6.6, 0), P(b, 6.6, 0), P(b, 6.6, 0.18), P(a, 6.6, 0.18)], [0, s, 0])
        face(slate, [P(a, 3.5, 0.24), P(b, 3.5, 0.24), P(b, 3.75, 0.24), P(a, 3.75, 0.24)], [0, s, 1])
        for (const f of [1.63, 3.27]) face(slate, [P(a + f - 0.06, 0.7, 0.22), P(a + f + 0.06, 0.7, 0.22), P(a + f + 0.06, 6.6, 0.22), P(a + f - 0.06, 6.6, 0.22)], [0, s, 1])
      }
    }
    if (s > 0 && detail) face(sky, [[XW, h.c + 0.3, RZ + 0.05], [XE, h.c + 0.3, RZ + 0.05], [XE, h.c - 0.3, RZ + 0.05], [XW, h.c - 0.3, RZ + 0.05]], [0, 0, 1])
  }
  // Clerestory over the aisles: piers with little slate-capped turrets, three lights to a bay.
  for (let k = 0; k < 7; k++) for (const s of [-1, 1]) {
    const x = CX + s * (18.9 + k * BAY), u = hN.ux(x)
    if (x < XW + 3 || x > 40) continue
    hN.box(brick, u - 0.55, u + 0.55, 14.8, 20.4, 0, 0.45); rearRect(brick, hN, u - 0.55, u + 0.55, 19.2, 20.4, 0)
    turned(slate, x, YN + 0.05, detail ? [[20.35, 0.72], [20.6, 0.72], [21.6, 0.03]] : [[20.35, 0.75], [21.6, 0.02]], 4)
    if (detail) hN.rect(slate, u - 0.22, u + 0.22, 19.6, 20.2, 0.5)
    const m = CX + s * (18.9 + (k + 0.5) * BAY)
    if (m > XW + 3 && m < 40) { group(hN, hN.ux(m), 3, 15.6, 17.3, 0.55, 1.45); band(pale, hN, 17.35, 17.6, 0.1, hN.ux(m) - 2.2, hN.ux(m) + 2.2) }
  }
  dentils(hN, 18.5, 18.95, 1.58, 0.25, brick); dentils(hS, 18.2, 18.7, 1.58, 0.25, brick)
  // Track side: the same lights, and round-headed windows under them.
  for (let k = 0; k < 18; k++) {
    const x = -72 + k * 6.35
    if (x > 39) continue
    if (k) { group(hS, hS.ux(x), 3, 15.2, 16.7, 0.55, 1.45); band(pale, hS, 16.75, 17.0, 0.1, hS.ux(x) - 2.2, hS.ux(x) + 2.2) }
    if (x > -71) pane(hS, hS.ux(x), 1.0, 8.6, 11.0, 'arch', 0, [2, 1])
  }

  // ---------------------------------------------------------------- the gabled street fronts
  for (const east of [true, false]) for (const h of halls) {
    const w = east ? new Wall([XE, h.y0], [XE, h.y1]) : new Wall([XW, h.y1], [XW, h.y0])
    const u = w.L / 2, zb = east ? 12.7 : 0, zt = RZ + 0.45, ze = EV + 0.45
    w.poly(brick, [[0, zb], [w.L, zb], [w.L, ze], [u, zt], [0, ze]])
    face(brick, [w.at(0, EV - 1, -0.6), w.at(w.L, EV - 1, -0.6), w.at(w.L, ze, -0.6), w.at(u, zt, -0.6), w.at(0, ze, -0.6)], [-w.n[0], -w.n[1], 0])
    const sl = (zt - ze) / u
    for (const s of [-1, 1]) {
      const p = (a: number, l: number): XY => [u + s * (u - a), ze + sl * a + l]
      w.solid(pale, s > 0 ? [p(0, -0.1), p(0, 0.22), p(u, 0.22), p(u, -0.1)] : [p(0, 0.22), p(0, -0.1), p(u, -0.1), p(u, 0.22)], -0.7, 0.32)
      rear(pale, w, [p(0, -0.1), p(0, 0.22), p(u, 0.22), p(u, -0.1)], -0.7)
      if (detail) w.solid(slate, s > 0 ? [p(0, -0.75), p(0, -0.1), p(u, -0.1), p(u, -0.75)] : [p(0, -0.1), p(0, -0.75), p(u, -0.75), p(u, -0.1)], 0, 0.2)
      // The stepped frieze of small arches with pale fields.
      const n = A(14, 7)
      for (let i = 0; i < n; i++) {
        const a = 1.6 + ((i + 0.5) * (u - 1.6)) / n, q = p(a, -1.95), r = A(0.33, 0.62)
        w.poly(pale, arc(q[0], q[1], r, 0, 180, A(5, 3)), 0.06)
        if (detail) { ring(brick, w, q[0], q[1], r, r + 0.14, 0.14, 5); w.rect(brick, q[0] + s * 0.47 - 0.09, q[0] + s * 0.47 + 0.09, q[1] - 0.75, q[1], 0.14) }
      }
    }
    // Three tall twin lights, the middle one highest.
    for (const [k, crown] of [[-5, 19.0], [0, 20.4], [5, 19.0]]) {
      const c = u + k, R = 1.72, hw = 0.68, sp = crown + 1.5 - R
      if (detail) {
        ring(slate, w, c, sp, R + 0.42, R + 0.56, 0.05, 12); voussoirs(w, c, sp, R, R + 0.42, 7, 0.06)
        w.poly(slate, arched(c, R, 13.95, sp, 10), 0.05); w.poly(brick, arched(c, R - 0.16, 12.6, sp, 10), 0.08)
        for (const s of [-1, 1]) {
          w.poly(slate, arched(c + s * 0.78, hw + 0.05, 14.1, crown - hw, 8), 0.12); w.poly(win, arched(c + s * 0.78, hw, 14.15, crown - hw, 8), 0.16)
          w.rect(slate, c + s * 0.78 - 0.05, c + s * 0.78 + 0.05, 14.15, crown - 0.02, 0.2)
          for (let z = 15.6; z < crown - 0.7; z += 1.5) w.rect(slate, c + s * 0.78 - hw, c + s * 0.78 + hw, z - 0.05, z + 0.05, 0.2)
          for (const e of [-0.42, -0.14, 0.14, 0.42]) w.poly(pale, arched(c + s * 0.78 + e, 0.1, 12.95, 13.6, 4), 0.12)
        }
      } else for (const s of [-1, 1]) w.poly(win, arched(c + s * 0.8, 0.66, 14.1, crown - 0.66, 4), 0.06)
      if (k) for (const z of A(1, 0) ? [14.0, 15.7, 17.4] : [15.7]) for (const s of [-1, 1]) w.rect(pale, c + s * 2.5 - (s * k < 0 ? 0.78 : 0.4), c + s * 2.5 + (s * k < 0 ? 0.78 : 0.4), z - 0.14, z + 0.14, 0.05)
    }
    band(pale, w, 12.35, 12.65, 0.22, u - 7.4, u + 7.4)
    for (const s of [-1, 1]) {
      const [a, b] = s < 0 ? [1.1, u - 7.4] : [u + 7.4, w.L - 1.1]
      w.rect(pale, a, b, 13.75, 14.0, 0.05); w.rect(pale, a, b, 12.65, 12.9, 0.05)
      const c = u + s * 9.9
      if (detail) { w.poly(slate, arc(c, 16.7, 0.98, 0, 360, 16).slice(0, 16), 0.05); w.poly(brick, arc(c, 16.7, 0.84, 0, 360, 16).slice(0, 16), 0.07) }
      w.poly(pale, arc(c, 16.7, A(0.62, 0.8), 0, 360, A(14, 8)).slice(0, -1), 0.1)
      if (detail) w.poly(slate, [[c - 0.26, 16.35], [c, 16.2], [c + 0.26, 16.35], [c + 0.34, 16.75], [c + 0.2, 17.1], [c - 0.2, 17.1], [c - 0.34, 16.75]], 0.13)
    }
    if (east) {
      // Bernstorffsgade: five open arches on granite pillars, doors behind them.
      const us = [-2, -1, 0, 1, 2].map((k) => u + k * 4.9), r = 1.75
      arcade(brick, w, us, r, 9.9, 12.7, 3, 0, w.L)
      for (let k = 0; k <= 5; k++) {
        const c = u + (k - 2.5) * 4.9, end = k === 0 || k === 5
        const a = k === 0 ? 0 : c - 0.7, b = k === 5 ? w.L : c + 0.7
        w.rect(end ? brick : pale, a, b, GE, 9.9)
        for (const e of [a, b]) if (e > 0.01 && e < w.L - 0.01) face(pale, [w.at(e, 0, 0), w.at(e, 0, -3), w.at(e, 9.9, -3), w.at(e, 9.9, 0)], [0, e === b ? 1 : -1, 0])
        if (!end && detail) { w.box(pale, a - 0.12, b + 0.12, 0, 7.6, 0, 0.3); w.box(pale, a - 0.1, b + 0.1, 9.35, 9.9, 0, 0.3); w.box(pale, a + 0.25, b - 0.25, 7.6, 9.35, 0, 0.2) }
        if (end && detail) for (const z of [8.1, 9.1]) w.rect(pale, a, b, z - 0.13, z + 0.13, 0.05)
      }
      const iw = new Wall([XE - 3, h.y0], [XE - 3, h.y1])
      iw.rect(brick, 0, iw.L, 0, 12.7)
      face(pale, [w.at(0, GE, 0), w.at(w.L, GE, 0), w.at(w.L, GE, -3), w.at(0, GE, -3)], [0, 0, 1])
      w.rect(pale, 0, w.L, 0, GE, 0)
      face(slate, [w.at(0, 12.6, 0), w.at(w.L, 12.6, 0), w.at(w.L, 12.6, -3), w.at(0, 12.6, -3)], [0, 0, -1])
      for (const c of us) {
        // Brown timber doors under a glazed round head.
        iw.poly(win, arched(c, 1.45, GE + 2.6, 9.9, A(8, 4)), 0.06); iw.rect(red, c - 1.45, c + 1.45, GE, GE + 2.6, 0.06)
        if (detail) { for (const s of [-1, 1]) iw.rect(win, c + s * 0.72 - 0.42, c + s * 0.72 + 0.42, GE + 0.9, GE + 2.3, 0.1); iw.rect(slate, c - 0.05, c + 0.05, GE, 11.3, 0.12); iw.rect(slate, c - 1.45, c + 1.45, GE + 2.5, GE + 2.7, 0.12) }
      }
      // The long canopy on brackets.
      const D = 3.1
      face(slate, [w.at(-0.3, 12.95, 0), w.at(w.L + 0.3, 12.95, 0), w.at(w.L + 0.3, 12.15, D), w.at(-0.3, 12.15, D)], [1, 0, 3])
      face(slate, [w.at(-0.3, 12.7, 0), w.at(w.L + 0.3, 12.7, 0), w.at(w.L + 0.3, 11.95, D), w.at(-0.3, 11.95, D)], [-1, 0, -3])
      w.rect(slate, -0.3, w.L + 0.3, 11.95, 12.15, D)
      for (const e of [-0.3, w.L + 0.3]) face(slate, [w.at(e, 12.7, 0), w.at(e, 11.95, D), w.at(e, 12.15, D), w.at(e, 12.95, 0)], [0, e < 0 ? -1 : 1, 0])
      if (detail) {
        for (let k = 0; k <= 5; k++) { const c = u + (k - 2.5) * 4.85; for (const s of [-1, 1]) face(slate, [w.at(c, 10.4, 0.05), w.at(c, 11.2, 0.4), w.at(c, 12.1, 2.4), w.at(c, 12.6, 0.05)], [0, s, 0]) }
        // Pale niches of the parapet band over the canopy.
        for (let i = 0; i < 26; i++) { const c = 1.7 + (i * (w.L - 3.4)) / 25; if (i % 4 !== 3) w.poly(pale, arched(c, 0.16, 13.05, 13.45, 4), 0.06) }
      }
    } else {
      // Reventlowsgade: triple office windows over a rock-faced basement storey.
      const ground = GW
      if (detail) { w.box(pale, 0, w.L, 0, 7.35, 0, 0.18); w.box(pale, 0, w.L, 7.35, 7.7, 0, 0.32) } else w.rect(pale, 0, w.L, 0, 7.6, 0.06)
      for (const z of A(1, 0) ? [8.0, 9.55, 10.2] : [9.95]) w.rect(pale, 0.05, w.L - 0.05, z - 0.13, z + 0.13, 0.04)
      for (const k of [-2, -1, 0, 1, 2]) {
        const c = u + k * 5
        group(w, c, 3, 8.15, 9.7, 0.52, 1.38, 'flat', [1, 1])
        if (detail) for (const s of [-1, 0, 1]) ring(slate, w, c + s * 1.38, 10.0, 0.5, 0.62, 0.05, 6)
        const g = detail ? 0.18 : 0.06, door = h.c < YV && k === 1
        if (Math.abs(k) === 2 && detail && (k < 0) === (h.c > YV)) continue
        if (door) { w.poly(red, arched(c, 1.3, ground, 5.0, A(8, 4)), g + 0.08); if (detail) { w.poly(win, arched(c, 1.05, 5.2, 5.3, 6), g + 0.12); w.rect(slate, c - 0.05, c + 0.05, ground, 6.2, g + 0.15) } }
        else pane(w, c, 1.3, ground + 0.7, 6.25, 'arch', g, [3, 1])
        if (detail) ring(slate, w, c, door ? 5.0 : 4.95, 1.75, 1.83, g + 0.03, 9)
      }
      if (h.c > YV) {
        // The plain board of the hexagonal railway sign over the north gable's middle.
        const c = u, z = 12.0, hex = (R: number): XY[] => [[c - R, z], [c - R / 2, z - R * 0.87], [c + R / 2, z - R * 0.87], [c + R, z], [c + R / 2, z + R * 0.87], [c - R / 2, z + R * 0.87]]
        w.solid(pale, hex(2.25), 0.05, 0.7); w.poly(red, hex(1.98), 0.75)
        if (detail) w.poly(slate, arc(u + 2.5, 9.0, 0.65, 0, 360, 14).slice(0, 14), 0.2)
      }
    }
  }
  // Turrets at the corners of the street fronts and between the gables.
  for (const x of [XW + 0.35, XE - 0.35]) for (const y of [YS + 0.75, YV, YN - 0.75]) {
    turret(x, y, 1.15, x < 0 ? 0 : 13.6, 21.4, 23.7, 29.0, true)
    const out = x < 0 ? -1 : 1, c = rectRing(x - 1.25, y - 1.25, x + 1.25, y + 1.25)
    if (detail) { pale.loft([up(grow(c, -0.35), 12.2), up(grow(c, -0.2), 13.2), up(c, 13.5), up(c, 14.6)]); pale.cap(up(c, 14.6), true); if (x > 0) pale.cap(up(grow(c, -0.35), 12.2), false) }
    else prism(pale, c, 12.6, 14.4)
    if (x < 0) prism(pale, rectRing(x - 1.32, y - 1.32, x + 1.32, y + 1.32), 0, 7.6)
    if (detail) for (const k of [-0.55, 0, 0.55]) { const w = out > 0 ? new Wall([x + 1.15, y - 1.15], [x + 1.15, y + 1.15]) : new Wall([x - 1.15, y + 1.15], [x - 1.15, y - 1.15]); w.rect(slate, 1.15 + k - 0.07, 1.15 + k + 0.07, 15.4, 20.4, 0.03) }
  }
  // The corner blocks' cheeks beside the open arcade, and its ends.
  for (const [y, s] of [[YS, -1], [YN, 1]]) face(brick, [[XE - 3, y, 0], [XE, y, 0], [XE, y, 13.6], [XE - 3, y, 13.6]], [0, s, 0])

  // ---------------------------------------------------------------- the aisles to Banegårdspladsen
  const YA = 44.1, TOP = 14.9
  for (const [x0, x1] of [[-72.8, -35.6], [1.6, 40.8]]) {
    const w = new Wall([x1, YA], [x0, YA])
    w.rect(brick, 0, w.L, 0, TOP)
    face(slate, [[x0 - 7, YA, TOP], [x1, YA, TOP], [x1, YN, TOP], [x0 - 7, YN, TOP]], [0, 0, 1])
    balustrade(w, TOP - 0.05, 16.1, 6)
    if (detail) { for (let i = 0; i < Math.round(w.L / 0.7); i++) w.poly(pale, arc((i + 0.5) * w.L / Math.round(w.L / 0.7), 14.3, 0.24, 0, 180, 4), 0.05); w.box(pale, 0, w.L, 14.6, 14.85, 0, 0.18) }
    w.rect(pale, 0, w.L, 0, GN + 0.45, 0.06)
    for (let k = 0; k < 6; k++) {
      const x = CX + (x0 < CX ? -1 : 1) * (21.7 + k * 6.28), u = w.ux(x), sp = 10.1
      if (detail) { w.poly(slate, arched(u, 2.36, GN + 0.45, sp, 12), 0.04); w.poly(brick, arched(u, 2.26, GN + 0.45, sp, 12), 0.08); voussoirs(w, u, sp, 1.6, 2.05, 7, 0.11) }
      pane(w, u, 1.48, GN + (x < CX ? 0.1 : 0.9), 11.7, 'arch', 0.07, [3, 2])
      if (detail) {
        for (const z of [8.5, 9.4]) for (const s of [-1, 1]) w.rect(pale, u + s * 2.35 - 0.75, u + s * 2.35 + 0.75, z - 0.12, z + 0.12, 0.12)
        // Pilaster and standing figure between the windows.
        if (k < 5) { const c = w.ux(CX + (x0 < CX ? -1 : 1) * (21.7 + (k + 0.5) * 6.28)); w.box(brick, c - 0.45, c + 0.45, GN, 11.2, 0, 0.35); w.box(pale, c - 0.5, c + 0.5, 11.2, 11.6, 0, 0.5); const q = w.at(c, 0, 0.28); turned(pale, q[0], q[1], [[11.6, 0.3], [12.6, 0.2], [13.2, 0.3], [13.4, 0.1], [13.65, 0.2], [13.9, 0.02]], 6); w.box(pale, c - 0.4, c + 0.4, 14.0, 14.5, 0, 0.55) }
      }
    }
  }

  /** A square brick pavilion under a steep slate pyramid. */
  function pavilion(x0: number, y0: number, x1: number, y1: number, sides: number[], base = 0) {
    const r = rectRing(x0, y0, x1, y1), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2, ws = wallsOf(r)
    brick.loft([up(r, 0), up(r, 16.7)])
    if (base) pale.loft([up(grow(r, 0.06), 0), up(grow(r, 0.06), base)])
    hip(x0, y0, x1, y1, 16.8, 22.7, 0.12, 0.12)
    turned(slate, cx, cy, detail ? [[22.4, 0.14], [23.3, 0.09], [23.5, 0.2], [23.9, 0.02]] : [[22.5, 0.12], [23.8, 0.02]], A(6, 4))
    if (detail) for (const i of sides) {
      // A small glazed gablet low on each slope.
      const w = ws[i], u = w.L / 2, z0 = 18.6, d = -(u - (u + 0.5) * (1 - (z0 - 16.8) / 5.9)) + 0.25
      w.poly(win, [[u - 0.4, z0], [u + 0.4, z0], [u, z0 + 0.5]], d)
      for (const s of [-1, 1]) face(slate, [w.at(u + s * 0.6, z0 - 0.05, d + 0.08), w.at(u, z0 + 0.7, d + 0.08), w.at(u, z0 + 0.7, d - 0.9)], [w.t[0] * s, w.t[1] * s, 0.8])
    }
    for (const i of sides) {
      const w = ws[i], u = w.L / 2
      group(w, u, 3, 14.95, 16.0, 0.32, 1.15, 'arch', [1, 1])
      band(pale, w, 13.7, 14.15, 0.14); dentils(w, 16.15, 16.45, 0.75, 0.3)
      if (detail) { w.rect(pale, u - 2.1, u + 2.1, 14.5, 14.72, 0.07); for (let k = 0; k < 9; k++) w.poly(brick, arc((k + 0.5) * w.L / 9, 13.7, 0.24, 0, 180, 4), 0.17) }
    }
    return ws
  }

  // ---------------------------------------------------------------- the clock tower
  {
    const CY = 38.35, H = 10.1, r = rectRing(CX - H, CY - H, CX + H, CY + H), ws = wallsOf(r)
    brick.loft([up(r, 0), up(r, 24.5)])
    ws.forEach((w, i) => {
      const u = w.L / 2
      // Shield frieze over an arch corbel table with pale fields.
      if (detail) {
        for (let k = 0; k < 14; k++) {
          const c = 1.35 + ((k + 0.5) * (w.L - 2.7)) / 14
          w.poly(pale, arc(c, 21.65, 0.44, 0, 180, 5), 0.06); ring(brick, w, c, 21.65, 0.44, 0.6, 0.14, 5)
          w.solid(pale, [[c + 0.42, 21.7], [c + 0.62, 20.9], [c + 0.82, 21.7]], 0, 0.18)
          w.poly(pale, [[c - 0.32, 23.75], [c - 0.32, 23.2], [c, 22.8], [c + 0.32, 23.2], [c + 0.32, 23.75]], 0.06); w.poly(brick, [[c - 0.16, 23.6], [c - 0.16, 23.25], [c, 23.05], [c + 0.16, 23.25], [c + 0.16, 23.6]], 0.09)
          w.rect(pale, c + 0.54, c + 0.7, 22.5, 24.1, 0.12)
        }
        w.box(pale, 1, w.L - 1, 22.35, 22.52, 0, 0.12); w.box(slate, 0.5, w.L - 0.5, 24.15, 24.5, 0, 0.35)
      } else { for (let k = 0; k < 9; k++) w.poly(pale, arc(2 + ((k + 0.5) * (w.L - 4)) / 9, 21.55, 0.72, 0, 180, 3), 0.06); w.rect(pale, 1.6, w.L - 1.6, 22.95, 23.6, 0.05) }
      if (i === 0) return // the side towards the hall is inside its roof
      // The great semicircular window with its five lights (east, front, west).
      const zc = 15.9, R0 = 3.75, R1 = 4.85
      ring(pale, w, u, zc, R0 + 0.35, R1, 0.14, A(16, 8))
      w.poly(pale, [[u - R1, 14.5], [u + R1, 14.5], [u + R1, zc], [u - R1, zc]], 0.1)
      w.poly(pale, arc(u, zc, R0 + 0.4, 0, 180, A(16, 8)), 0.1); w.poly(win, arc(u, zc, R0, 0, 180, A(16, 8)), 0.16)
      for (const k of A(1, 0) ? [-2.55, -1.53, -0.51, 0.51, 1.53, 2.55] : [-2.1, -0.7, 0.7, 2.1]) w.rect(pale, u + k - 0.11, u + k + 0.11, zc, zc + Math.sqrt(R0 * R0 - k * k) - 0.05, 0.22)
      if (detail) {
        for (let k = 0; k < 9; k++) w.poly(slate, arched(u - 3.6 + k * 0.9, 0.2, 14.75, 15.35, 4), 0.14)
        for (let k = 0; k < 13; k++) { const a = (180 * (k + 0.5)) / 13, o = arc(u, zc, R1 + 0.02, a - 6.3, a + 6.3, 1), q = arc(u, zc, R0 + 0.5, a - 6.3, a + 6.3, 1); w.poly(pale, [o[0], o[1], q[1], q[0]], 0.24) }
      }
      for (const s of [-1, 1]) { if (detail) w.poly(slate, arc(u + s * 6.1, 18.2, 0.98, 0, 360, 14).slice(0, 14), 0.05); w.poly(pale, arc(u + s * 6.1, 18.2, 0.72, 0, 360, A(12, 6)).slice(0, -1), 0.09); if (detail) w.poly(slate, arc(u + s * 6.1, 18.2, 0.36, 0, 360, 6).slice(0, 6), 0.12) }
    })
    // Roof: a tall pyramid, three gablets on each side and one above.
    const sq = (h: number, z: number) => up(rectRing(CX - h, CY - h, CX + h, CY + h), z), zr = 24.5, zt = 37.7
    slate.loft([sq(H + 0.25, zr), sq(8.7, zr + 2.05), sq(1.7, zt)])
    for (const w of ws) {
      const u = w.L / 2, back = (z: number) => -(H - (8.7 - ((z - 26.55) * 7) / 11.15))
      for (const k of [-3.9, 0, 3.9]) {
        const c = u + k, z0 = 26.0, d = back(z0) + 0.55
        if (detail) w.solid(slate, [[c - 0.5, z0], [c + 0.5, z0], [c + 0.5, z0 + 0.95], [c - 0.5, z0 + 0.95]], d - 1.4, d); else { w.rect(win, c - 0.5, c + 0.5, z0, z0 + 0.95, d); for (const s of [-1, 1]) face(slate, [w.at(c + s * 0.5, z0, d), w.at(c + s * 0.5, z0 + 0.95, d), w.at(c + s * 0.5, z0 + 0.95, d - 1.2)], [w.t[0] * s, w.t[1] * s, 0]) }
        const top = w.at(c, z0 + 2.0, d - 0.65)
        for (const [a, b] of [[[-0.68, 0.15], [0.68, 0.15]], [[0.68, 0.15], [0.68, -1.3]], [[-0.68, -1.3], [-0.68, 0.15]]] as [XY, XY][]) face(slate, [w.at(c + a[0], z0 + 0.95, d + a[1]), w.at(c + b[0], z0 + 0.95, d + b[1]), top], a[1] === b[1] ? [w.n[0], w.n[1], 0.6] : [w.t[0] * Math.sign(a[0]), w.t[1] * Math.sign(a[0]), 0.6])
        if (detail) pane(w, c, 0.34, z0 + 0.2, z0 + 0.8, 'flat', d)
      }
      if (detail) { const z0 = 32, d = back(z0) + 0.3; w.poly(win, [[u - 0.4, z0], [u + 0.4, z0], [u, z0 + 0.65]], d); face(slate, [w.at(u - 0.5, z0 - 0.05, d - 0.3), w.at(u + 0.5, z0 - 0.05, d + 0.1), w.at(u, z0 + 0.8, d + 0.05)], [0, 0, 1]) }
    }
    // Corner turrets on corbels.
    for (const x of [-9.7, 9.7]) for (const y of [-9.7, 9.7]) {
      turret(CX + x, CY + y, 1.15, 21.6, 24.2, 27.0, 31.3, false)
      const c = rectRing(CX + x - 1.15, CY + y - 1.15, CX + x + 1.15, CY + y + 1.15)
      pale.loft(detail ? [up(grow(c, -0.7), 19.9), up(grow(c, -0.3), 20.8), up(grow(c, 0.12), 21.3), up(grow(c, 0.12), 21.7)] : [up(grow(c, -0.6), 19.9), up(grow(c, 0.12), 21.7)]); pale.cap(up(grow(c, 0.12), 21.7), true)
    }
    // Lantern: clock stage, open belfry, spire and gilded vane.
    const oct = (z: number, a: number) => up(ngon(CX, CY, a), z)
    red.loft([oct(37.0, 1.75), oct(39.7, 1.7), oct(39.95, 1.9), oct(40.2, 1.6)])
    if (!detail) red.loft([oct(40.2, 1.6), oct(42, 1.6)])
    for (const w of wallsOf(ngon(CX, CY, 1.6))) {
      // Openings right through the belfry.
      const u = w.L / 2, hw = 0.36
      if (!detail) { w.rect(pale, u - hw, u + hw, 40.3, 41.7, 0.04); continue }
      for (const [a, b] of [[0, u - hw], [u + hw, w.L]]) { w.rect(red, a, b, 40.2, 42.0); face(red, [w.at(a, 40.2, -0.25), w.at(b, 40.2, -0.25), w.at(b, 42, -0.25), w.at(a, 42, -0.25)], [-w.n[0], -w.n[1], 0]) }
      w.rect(red, u - hw, u + hw, 41.6, 42); face(red, [w.at(u - hw, 41.6, -0.25), w.at(u + hw, 41.6, -0.25), w.at(u + hw, 42, -0.25), w.at(u - hw, 42, -0.25)], [-w.n[0], -w.n[1], 0])
    }
    red.cap(oct(40.2, 1.6), true)
    red.cap(oct(42.0, 1.62), false); red.loft([oct(42.0, 1.6), oct(42.15, 2.05), oct(43.0, 1.65), oct(48.4, 0.1)])
    turned(red, CX, CY, [[48.3, 0.1], [48.6, 0.2], [48.9, 0.06], [49.7, 0.04]], A(6, 4))
    for (const s of [-1, 1]) face(pale, [[CX - 0.75, CY, 49.1], [CX + 0.7, CY, 49.0], [CX + 0.85, CY, 49.45], [CX - 0.2, CY, 49.4], [CX - 0.8, CY, 49.65]], [0, s, 0])
    // Clock dials on the four main faces.
    for (const [nx, ny] of [[0, 1], [1, 0], [0, -1], [-1, 0]]) {
      const w = new Wall([CX + nx * 1.76 - ny * -1, CY + ny * 1.76 + nx * -1], [CX + nx * 1.76 + ny * -1, CY + ny * 1.76 - nx * -1]), u = w.L / 2
      w.poly(pale, arc(u, 38.55, 0.8, 0, 360, A(16, 8)).slice(0, -1), 0.04)
      if (detail) { w.poly(slate, arc(u, 38.55, 0.4, 0, 360, 10).slice(0, 10), 0.07); w.poly(pale, [[u - 0.05, 38.5], [u + 0.05, 38.5], [u + 0.05, 39.1], [u - 0.05, 39.1]], 0.1); w.poly(pale, [[u, 38.49], [u + 0.42, 38.3], [u + 0.42, 38.4], [u, 38.6]], 0.1) }
    }

    // The porch between two pavilions: six granite columns, seven brick arches.
    const F = 54.1, YP = 48.45
    for (const s of [-1, 1]) {
      const c = CX + s * 15.25, ws2 = pavilion(c - 3.5, 47.9, c + 3.5, 54.9, [0, 1, 2, 3].filter((i) => i !== 0 && i !== (s < 0 ? 1 : 3)), GN + 0.7)
      // Link back to the aisle front, under a balustrade.
      const lx0 = s < 0 ? c - 3.5 : CX + H, lx1 = s < 0 ? CX - H : c + 3.5
      face(slate, [[lx0, 43.9, TOP], [lx1, 43.9, TOP], [lx1, 48, TOP], [lx0, 48, TOP]], [0, 0, 1])
      face(slate, [[lx0, YN, TOP], [lx1, YN, TOP], [lx1, 43.9, TOP], [lx0, 43.9, TOP]], [0, 0, 1])
      const lw = s < 0 ? new Wall([lx0, 48], [lx0, YA]) : new Wall([lx1, YA], [lx1, 48])
      lw.rect(brick, 0, lw.L, 0, TOP); lw.rect(pale, 0, lw.L, 0, GN + 0.45, 0.06); balustrade(lw, TOP - 0.05, 16.1, 1); group(lw, lw.L / 2, 3, 8.2, 9.9, 0.42, 1.1)
      face(brick, [[s < 0 ? CX - H : CX + H, 47.9, 0], [s < 0 ? c + 3.5 : c - 3.5, 47.9, 0], [s < 0 ? c + 3.5 : c - 3.5, 47.9, TOP], [s < 0 ? CX - H : CX + H, 47.9, TOP]], [0, 1, 0])
      // Round-headed openings on the front and the outer side.
      for (const i of [2, s < 0 ? 3 : 1]) {
        const w = ws2[i], u = w.L / 2
        for (const z of [8.7, 9.7]) band(pale, w, z - 0.15, z + 0.15, 0.08)
        w.poly(brick, arched(u, 1.95, GN, 9.95, A(10, 5)), 0.1); voussoirs(w, u, 9.95, 1.3, 1.85, 5, 0.14)
        w.poly(slate, arched(u, 1.25, GN, 9.95, A(10, 5)), 0.13)
      }
    }
    const x0 = CX - 11.75, x1 = CX + 11.75, w = new Wall([x1, F], [x0, F]), us = Array.from({ length: 7 }, (_, k) => w.L / 2 + (k - 3) * 3.2)
    arcade(brick, w, us, 1.22, 9.75, 11.6, 0.6, 0, w.L, brick)
    // Its back, open under the same arches; from afar only the wall over their crowns.
    if (detail) arcade(brick, new Wall([x0, F - 0.6], [x1, F - 0.6]), us, 1.22, 9.75, 11.6, 0, 0, w.L, brick); else rearRect(brick, w, 0, w.L, 10.97, 11.6, -0.6)
    for (let k = 0; k < 6; k++) { const x = CX + (k - 2.5) * 3.2; turned(pale, x, F - 0.3, detail ? [[0, 0.42], [GN + 0.3, 0.42], [GN + 0.5, 0.3], [9.2, 0.27], [9.6, 0.42], [9.8, 0.42]] : [[0, 0.36], [9.8, 0.36]], A(8, 4)) }
    for (const s of [-1, 1]) w.box(brick, s < 0 ? 0 : w.L - 0.95, s < 0 ? 0.95 : w.L, 0, 9.8, -0.6, 0)
    face(slate, [[x0 - 0.1, YP, 14.35], [x1 + 0.1, YP, 14.35], [x1 + 0.1, 55.5, 11.7], [x0 - 0.1, 55.5, 11.7]], [0, 1, 2]); face(slate, [[x0, YP, 14.0], [x1, YP, 14.0], [x1, 55.5, 11.5], [x0, 55.5, 11.5]], [0, -1, -2])
    const e = new Wall([x1 + 0.1, 55.5], [x0 - 0.1, 55.5]); e.rect(slate, 0, e.L, 11.5, 11.7); if (detail) for (let i = 0, n = Math.round(e.L); i < n; i++) e.box(slate, ((i + 0.28) * e.L) / n, ((i + 0.72) * e.L) / n, 11.3, 11.6, -0.6, -0.1)
    // The doors behind it.
    const bw = new Wall([CX + H, YP], [CX - H, YP])
    for (let k = -2; k <= 2; k++) { const u = bw.L / 2 + k * 3.2; bw.poly(win, arched(u, 1.15, GN + 2.4, 9.9, A(8, 4)), 0.05); bw.rect(red, u - 1.15, u + 1.15, GN, GN + 2.4, 0.05); if (detail) { bw.rect(slate, u - 0.05, u + 0.05, GN, 11, 0.1); for (const s of [-1, 1]) bw.rect(win, u + s * 0.58 - 0.38, u + s * 0.58 + 0.38, GN + 0.8, GN + 2.2, 0.09) } }
    if (detail) { bw.solid(slate, [[bw.L / 2 - 2.7, 13.2], [bw.L / 2 + 2.7, 13.2], [bw.L / 2 + 2.7, 14.75], [bw.L / 2 - 2.7, 14.75]], 2.0, 2.9) }
  }

  // Corner pavilions on Reventlowsgade.
  {
    const nw = pavilion(-80.3, 36.6, -72.5, 44.4, [2, 3, 0], GN + 0.4)
    const w = nw[2], u = w.L / 2
    for (const z of [8.7, 9.7]) band(pale, w, z - 0.15, z + 0.15, 0.08)
    if (detail) voussoirs(w, u, 9.9, 1.4, 1.95, 5, 0.08)
    w.poly(win, arched(u, 1.3, 9.6, 9.9, A(9, 5)), 0.12); w.rect(red, u - 1.3, u + 1.3, 6.15, 9.5, 0.12)
    if (detail) { w.rect(pale, u - 1.35, u + 1.35, 9.45, 9.65, 0.16); w.rect(slate, u - 0.05, u + 0.05, 6.15, 9.45, 0.16); for (const s of [-1, 1]) w.rect(win, u + s * 0.65 - 0.38, u + s * 0.65 + 0.38, GN + 0.9, 9.2, 0.16) }
    group(nw[3], nw[3].L / 2, 3, 11.4, 12.6, 0.4, 1.0); group(nw[3], nw[3].L / 2, 3, 8.4, 9.9, 0.45, 1.2)
    const l = new Wall([-79.7, 36.7], [-79.7, YN]); l.rect(brick, 0, l.L, 0, 14.2); l.rect(pale, 0, l.L, 0, 7.6, 0.06); group(l, l.L / 2, 3, 11.4, 12.6, 0.4, 1.0); face(slate, [[-79.7, YN, 14.2], [-72, YN, 14.2], [-72, 37, 14.2], [-79.7, 37, 14.2]], [0, 0, 1])
    const sw = pavilion(-80, -35.2, -72.4, -28.6, [0, 1, 3], GW + 0.7)
    if (detail) for (const z of [9.6, 10.6]) for (const i of [0, 3]) sw[i].rect(pale, 0, sw[i].L, z - 0.12, z + 0.12, 0.05)
    group(sw[3], sw[3].L / 2, 3, 8.4, 9.9, 0.45, 1.2)
    const m = new Wall([-79.6, YS], [-79.6, -28.7]); m.rect(brick, 0, m.L, 0, 14.4); m.rect(pale, 0, m.L, 0, GW + 0.7, 0.06); face(brick, [[-72.6, YS, 0], [-72.6, -28.7, 0], [-72.6, -28.7, 14.4], [-72.6, YS, 14.4]], [1, 0, 0]); face(slate, [[-79.6, YS, 14.4], [-72.6, YS, 14.4], [-72.6, -28.7, 14.4], [-79.6, -28.7, 14.4]], [0, 0, 1])
  }

  // ---------------------------------------------------------------- the office wings on Bernstorffsgade
  const EW = 17.7, RW = 22.9, RX = 49
  const cornice = (w: Wall) => { band(pale, w, 16.75, 17.25, 0.14); dentils(w, 17.3, 17.6, 1.3, 0.4) }
  function chimney(y: number, x = RX, z = RW, wide = 1.3) {
    const r = rectRing(x - wide, y - 0.5, x + wide, y + 0.5)
    prism(brick, r, z - 2.2, z + 1.5, null); if (detail) { brick.loft([up(r, z + 1.0), up(grow(r, 0.12), z + 1.15), up(grow(r, 0.12), z + 1.5)]); for (const w of [wallsOf(r)[0], wallsOf(r)[2]]) for (let k = 0; k < 4; k++) w.poly(slate, arched((k + 0.5) * w.L / 4, 0.16, z + 0.45, z + 0.8, 3), 0.03) }
    if (!detail) { slate.cap(up(r, z + 1.5), true); return }
    slate.cap(up(grow(r, 0.16), z + 1.5), false); slate.loft([up(grow(r, 0.16), z + 1.5), up(grow(r, -0.3), z + 1.85)]); slate.cap(up(grow(r, -0.3), z + 1.85), true)
  }
  /** Paired roof lights on a slope between eave (x) and ridge. */
  function lights(xe: number, ys: number[], n = 2, t = 0.42) {
    if (!detail) return
    const s = Math.sign(xe - RX), P = (y: number, k: number): V3 => [xe + (RX - xe) * k, y, EW + (RW - EW) * k + 0.14]
    for (const y of ys) for (let i = 0; i < n; i++) { const a = y + (i - n / 2) * 1.05; face(pale, [P(a - 0.05, t - 0.02), P(a + 1.0, t - 0.02), P(a + 1.0, t + 0.2), P(a - 0.05, t + 0.2)], [s, 0, 1]); const Q = (p: V3): V3 => [p[0] + s * 0.03, p[1], p[2] + 0.04]; face(sky, [Q(P(a + 0.06, t)), Q(P(a + 0.89, t)), Q(P(a + 0.89, t + 0.18)), Q(P(a + 0.06, t + 0.18))], [s, 0, 1]) }
  }
  function roof(xa: number, xb: number, ya: number, yb: number, hipS: boolean, hipN: boolean) {
    const o = 0.55, S = ya - (hipS ? o : 0), N = yb + (hipN ? o : 0), rs = hipS ? ya + 8 : ya, rn = hipN ? yb - 8 : yb
    const a: V3 = [xa - o, S, EW], b: V3 = [xb + o, S, EW], c: V3 = [xb + o, N, EW], d: V3 = [xa - o, N, EW], e: V3 = [RX, rs, RW], f: V3 = [RX, rn, RW]
    face(slate, [b, c, f, e], [1, 0, 1]); face(slate, [d, a, e, f], [-1, 0, 1])
    if (hipS) face(slate, [a, b, e], [0, -1, 1]); if (hipN) face(slate, [c, d, f], [0, 1, 1])
    // Under the eaves.
    face(slate, [[xb, S, EW - 0.2], b, c, [xb, N, EW - 0.2]], [0.2, 0, -1]); face(slate, [[xa, S, EW - 0.2], a, d, [xa, N, EW - 0.2]], [-0.2, 0, -1])
    if (hipS) face(slate, [[xa, ya, EW - 0.2], [xb, ya, EW - 0.2], b, a], [0, -0.2, -1]); if (hipN) face(slate, [[xa, yb, EW - 0.2], [xb, yb, EW - 0.2], c, d], [0, 0.2, -1])
  }
  /** The projecting block with its own taller hipped roof. */
  function blockRoof(x0: number, x1: number, y0: number, y1: number) {
    const o = 0.55, e = rectRing(x0 - o, y0 - o, x1 + o, y1 + o), t = rectRing(RX - 0.05, (y0 + y1) / 2 - 1.2, RX + 0.6, (y0 + y1) / 2 + 1.2)
    slate.loft([up(rectRing(x0, y0, x1, y1), EW - 0.2), up(e, EW), up(t, RW + 0.7)]); slate.cap(up(t, RW + 0.7), true)
  }
  /** A round stair tower under a slate cone with a gilded finial. */
  function round(x: number, y: number, doorAt: number | null) {
    const n = A(16, 8), R = 2.55
    turned(brick, x, y, [[0, R], [22.0, R]], n, true)
    for (const [z, h] of (detail ? [[8.5, 0.15], [9.5, 0.15], [14.9, 0.2], [17.3, 0.25], [19.9, 0.12], [21.8, 0.35]] : [[17.3, 0.3], [21.7, 0.4]])) turned(pale, x, y, detail ? [[z - h, R + 0.02], [z - h, R + 0.08], [z + h, R + 0.08], [z + h, R + 0.02]] : [[z - h, R + 0.06], [z + h, R + 0.06]], n, false)
    turned(pale, x, y, [[22.0, R + 0.1], [22.5, R + 0.4]], n); turned(slate, x, y, [[22.45, R + 0.45], [22.6, R + 0.5], [23.4, R - 0.1], [28.6, 0.12]], n, true); turned(slate, x, y, [[28.4, 0.13], [29.0, 0.05], [29.6, 0.04]], 4)
    turned(pale, x, y, [[29.3, 0.05], [29.55, 0.3], [29.8, 0.3], [30.1, 0.03]], A(8, 4))
    const ws = wallsOf(ngon(x, y, R, A(12, 8)))
    for (const w of ws) if (w.n[0] > 0.3 && Math.abs(w.n[1]) < 0.95) { pane(w, w.L / 2, 0.4, 20.3, 21.4, 'flat', 0.05); if (!detail) continue; pane(w, w.L / 2, 0.42, 15.3, 16.7, 'flat', 0.05); if (doorAt === null) pane(w, w.L / 2, 0.42, 8.6, 10.5, 'flat', 0.05) }
    const f = new Wall([x + R - 0.05, y - 0.95], [x + R - 0.05, y + 0.95])
    if (doorAt !== null) { f.box(pale, -0.1, 2.0, doorAt, doorAt + 3.3, 0, 0.18); f.rect(red, 0.35, 1.55, doorAt, doorAt + 2.6, 0.24) }
  }

  // North wing, with the square head towards Vesterbrogade.
  {
    const xW = 40.7, xE = 56.9, B0 = 66.3, B1 = 82.3
    const e = new Wall([xE, YN], [xE, B0]), wC = new Wall([xW, B0], [xW, YA]), wH = new Wall([xW, YA], [xW, YN])
    const be = new Wall([57.6, B0], [57.6, B1]), bn = new Wall([57.6, B1], [xW - 0.25, B1]), bw = new Wall([xW - 0.25, B1], [xW - 0.25, B0]), bs = new Wall([xE - 0.1, B0], [57.6, B0])
    for (const w of [e, wC, wH, be, bn, bw, bs]) w.rect(brick, 0, w.L, 0, EW)
    face(brick, [[xW - 0.25, B0, 0], [xW, B0, 0], [xW, B0, EW], [xW - 0.25, B0, EW]], [0, -1, 0])
    for (const w of [e, wC, be, bn, bw]) {
      cornice(w); band(pale, w, 14.65, 14.95, 0.14)
      const g = w === e || w === be ? GE : GN
      w.rect(pale, 0, w.L, 0, g + 0.5, 0.05)
      if (detail) for (const z of [8.9, 10.6]) w.rect(pale, 0, w.L, z - 0.14, z + 0.14, 0.03)
    }
    const big = (w: Wall, y: number, g: number) => {
      const u = w.uy(y), sp = 10.7, hw = 1.5
      if (detail) { ring(slate, w, u, sp, hw + 0.62, hw + 0.72, 0.05); w.poly(brick, arched(u, hw + 0.55, g + 0.6, sp, 12), 0.06) }
      pane(w, u, hw, g + 1.75, sp + hw, 'arch', 0.07, [3, 2])
    }
    for (const y of [33.2, 39.6, 52, 56.2, 60.3, 64.2]) big(e, y, GE)
    for (const [y, n] of [[33, 2], [39.5, 3], [45, 2], [48, 1], [51.8, 3], [56.1, 3], [60.2, 3], [64, 3]]) group(e, e.uy(y), n, 15.1, 16.6, 0.45, 1.2)
    group(e, e.uy(45), 2, 12.2, 13.3, 0.42, 1.15); group(e, e.uy(48), 1, 12.2, 13.3, 0.42); group(e, e.uy(45), 2, 8.9, 10.5, 0.55, 1.35)
    door(e, e.uy(48.2), GE, false)
    for (const y of [47.8, 52, 56.2, 60.3, 64.2]) { big(wC, y, GN); group(wC, wC.uy(y), 3, 15.1, 16.6, 0.45, 1.2) }
    for (const y of [68.9, 71.8, 74.7]) group(be, be.uy(y), 2, 15.1, 16.6, 0.42, 1.1)
    group(be, be.uy(69.8), 2, 12.0, 13.1, 0.3, 0.85); door(be, be.uy(70), GE, true)
    for (const [w, y, g] of [[be, 73.9, GE], [bw, 76.5, GN]] as [Wall, number, number][]) {
      const u = w.uy(y); if (detail) { ring(slate, w, u, 10.9, 1.8, 1.9, 0.05); w.poly(brick, arched(u, 1.75, g, 10.9, 12), 0.09) }
      w.poly(win, arched(u, 1.2, g, 10.9, A(10, 4)), A(0.13, 0.1)); if (detail) { w.rect(slate, u - 1.2, u + 1.2, 10.3, 10.5, 0.17); w.rect(slate, u - 0.05, u + 0.05, g, 12.0, 0.17); for (const s of [-1, 1]) w.rect(slate, u + s * 1.16 - 0.05, u + s * 1.16 + 0.05, g, 10.9, 0.17) }
    }
    for (const y of [79.6, 76.9, 74, 70.3]) group(bw, bw.uy(y), 2, 15.1, 16.6, 0.42, 1.1)
    for (const y of [79.7, 71]) group(bw, bw.uy(y), 2, 12.0, 13.1, 0.3, 0.95)
    door(bw, bw.uy(71), GN, true); bw.rect(slate, bw.uy(80.5), bw.uy(79.2), GN, GN + 2.4, 0.1)
    for (const x of [44, 48.2, 51.6]) group(bn, bn.ux(x), 2, 15.1, 16.6, 0.42, 1.1)
    roof(xW, xE, YN, (B0 + B1) / 2, false, false); blockRoof(xW - 0.25, 57.6, B0, B1)
    // The gable parapet where the roof meets the hall.
    for (const s of [-1, 1]) face(brick, [[xW, YN + 0.05, EV - 1], [xE, YN + 0.05, EV - 1], [RX, YN + 0.05, RW + 0.5]], [0, s, 0])
    chimney(37.4); chimney(42.7); chimney(58.5); chimney(76.5, RX - 1.8, RW, 0.9)
    lights(xE + 0.55, [33.6, 37.5, 43.3, 46, 49.3, 53.4, 57.5, 61.3]); lights(xW - 0.55, [48, 52.5, 57, 61.5])
    round(55.15, 79.7, GE)
  }
  /** A door in a stone surround, with or without a small pediment. */
  function door(w: Wall, u: number, g: number, ped: boolean) {
    const top = g + 3.3
    w.box(pale, u - 1.05, u + 1.05, g, top, 0, 0.16); w.rect(red, u - 0.7, u + 0.7, g, g + 2.4, 0.2); w.rect(win, u - 0.7, u + 0.7, g + 2.45, g + 2.95, 0.2)
    if (detail) w.rect(slate, u - 0.04, u + 0.04, g, g + 2.4, 0.24)
    if (ped) w.solid(pale, [[u - 1.5, top], [u + 1.5, top], [u, top + 1.35]], 0, 0.35)
  }
  // South wing with its projecting block, the round tower and the 1925 extension.
  {
    const xW = 41, xE = 56.6, S = -142.2, Bs = -82.7, Bn = -68.1, Es = -131.2
    const n = new Wall([xE, Bn], [xE, YS]), b = new Wall([58.4, Bs], [58.4, Bn]), x = new Wall([xE, Es], [xE, Bs]), xb = new Wall([57.0, S], [57.0, Es]), s = new Wall([xW, S], [57.0, S])
    for (const w of [n, b, x, xb, s, new Wall([xE - 0.1, Bs], [58.4, Bs]), new Wall([58.4, Bn], [xE - 0.1, Bn]), new Wall([57.0, Es], [xE - 0.1, Es])]) w.rect(brick, 0, w.L, 0, EW)
    new Wall([xW, YS], [xW, S]).rect(brick, 0, YS - S, 0, EW)
    for (const w of [n, b]) {
      cornice(w); band(pale, w, 13.75, 14.0, 0.14); w.rect(pale, 0, w.L, 0, GE + 0.6, 0.05)
      if (detail) for (const z of [8.7, 9.8, 10.9, 14.75, 15.6]) w.rect(pale, 0, w.L, z - 0.13, z + 0.13, 0.03)
    }
    for (let k = 0; k < 12; k++) {
      const u = n.uy(-28.9 - k * 3.42)
      if (detail) for (const a of [-0.58, 0.58]) { ring(slate, n, u + a, 16.0, 0.42, 0.52, 0.05, 5); pane(n, u + a, 0.4, 14.2, 15.85, 'flat', 0, [1, 2]) } else n.rect(win, u - 0.98, u + 0.98, 14.2, 15.9, 0.06)
      group(n, u, 2, 8.5, 10.6, 0.55, 1.2, 'flat', [1, 2])
    }
    for (const [y, c] of [[-79.4, 1], [-75.4, 3], [-71.2, 1]]) { const u = b.uy(y); group(b, u, c, 14.25, 15.9, 0.42, 1.15, 'flat', [1, 2]); if (c === 1 && detail) { b.solid(pale, [[u - 0.85, 16.05], [u + 0.85, 16.05], [u, 16.65]], 0, 0.2); b.box(pale, u - 0.62, u + 0.62, 15.95, 16.05, 0, 0.12) } }
    for (const y of [-79.8, -70.7]) group(b, b.uy(y), 1, 8.6, 10.5, 0.5, 1)
    {
      // Main office door, timber and glass, with a flat canopy.
      const u = b.uy(-75.4); b.rect(red, u - 1.75, u + 1.75, GS, 10.6, 0.1); for (const s of [-1, 1]) { b.box(pale, u + s * 2.2 - 0.35, u + s * 2.2 + 0.35, GS, 8.6, 0, 0.5); if (detail) b.rect(win, u + s * 1.2 - 0.4, u + s * 1.2 + 0.4, GS + 1.2, 10.3, 0.14) }
      if (detail) { b.rect(win, u - 0.55, u - 0.08, GS + 1.3, 10.3, 0.14); b.rect(win, u + 0.08, u + 0.55, GS + 1.3, 10.3, 0.14); b.rect(slate, u - 0.04, u + 0.04, GS, 10.6, 0.17) }
      face(slate, [b.at(u - 4.2, 12.2, 0), b.at(u + 4.2, 12.2, 0), b.at(u + 4.2, 11.6, 1.9), b.at(u - 4.2, 11.6, 1.9)], [1, 0, 3]); face(slate, [b.at(u - 4.2, 11.9, 0), b.at(u + 4.2, 11.9, 0), b.at(u + 4.2, 11.4, 1.9), b.at(u - 4.2, 11.4, 1.9)], [-1, 0, -3]); b.rect(slate, u - 4.2, u + 4.2, 11.4, 11.6, 1.9)
      for (const s of [-1, 1]) face(slate, [b.at(u + s * 4.2, 11.9, 0), b.at(u + s * 4.2, 11.4, 1.9), b.at(u + s * 4.2, 11.6, 1.9), b.at(u + s * 4.2, 12.2, 0)], [0, s, 0])
    }
    for (const w of [x, xb, s]) { band(pale, w, 17.2, 17.4, 0.12); dentils(w, 17.4, 17.62, 1.3, 0.35); band(pale, w, 14.0, 14.2, 0.08); w.rect(pale, 0, w.L, GE + 0.75, GE + 0.95, 0.05) }
    const floors: XY[] = [[8.4, 10.3], [11.8, 13.7], [14.9, 16.8]]
    const bays: [Wall, number, boolean][] = [...[0, 1, 2].map((k) => [xb, xb.uy(-140 + k * 3.6), k === 1] as [Wall, number, boolean]), ...Array.from({ length: 13 }, (_, k) => [x, x.uy(-129.2 + k * 3.38), k === 6] as [Wall, number, boolean])]
    for (const [w, u, d] of bays) {
      if (detail) floors.forEach(([a, c], i) => { if (d && i === 0) return; pane(w, u, 0.68, a, c, 'flat', 0, [2, 2]) })
      else { w.rect(win, u - 0.72, u + 0.72, floors[1][0], floors[2][1], 0.06); if (!d) w.rect(win, u - 0.72, u + 0.72, floors[0][0], floors[0][1], 0.06) }
      if (d) { const g = w === x ? 6.1 : 5.75; w.box(pale, u - 1.0, u + 1.0, g, 10.4, 0, 0.12); w.rect(red, u - 0.7, u + 0.7, g, 10.0, 0.16) }
      if (!detail) w.rect(brick, u - 0.72, u + 0.72, 14.0, 14.5, 0.09)
    }
    for (const c of [44, 49, 54]) for (const f of floors.slice(1)) pane(s, s.ux(c), 0.68, f[0], f[1], 'flat', 0, [2, 2])
    roof(xW, xE, S, YS, true, false); blockRoof(xW, 58.4, Bs, Bn)
    if (detail) for (let k = 0; k < 8; k++) {
      // The row of eight roof lights over the main office door.
      const y = -75.4 + (k - 3.5) * 1.02, P = (a: number, t: number): V3 => [58.95 - (58.95 - 49.6) * t + 0.08, a, EW + (RW + 0.7 - EW) * t + 0.1]
      face(sky, [P(y - 0.42, 0.24), P(y + 0.42, 0.24), P(y + 0.42, 0.42), P(y - 0.42, 0.42)], [1, 0, 1])
    }
    for (const q of [-1, 1]) face(brick, [[xW, YS - 0.05, EV - 1], [xE, YS - 0.05, EV - 1], [RX, YS - 0.05, RW + 0.5]], [0, q, 0])
    for (const y of [-127.6, -119, -110, -100.4, -90.8, -63.5, -53, -43.5, -35]) chimney(y)
    lights(xE + 0.55, Array.from({ length: 10 }, (_, k) => -30.8 - k * 3.8)); lights(xE + 0.55, Array.from({ length: 13 }, (_, k) => -134.5 + k * 3.7)); lights(xW - 0.55, Array.from({ length: 11 }, (_, k) => -131 + k * 9))
    round(56.0, -84.5, null)
  }

  // ---------------------------------------------------------------- the train shed
  {
    const Y0 = -143.4, Y1 = -40, SP = 7.4, TOPZ = 12.6, P = 19.03, N = 6, X0 = -73.4, HW = P / 2, n = A(12, 8)
    const R = (HW * HW + (TOPZ - SP) ** 2) / (2 * (TOPZ - SP)), zc = TOPZ - R, half = (Math.asin(HW / R) * 180) / Math.PI
    const prof = (c: number, off = 0): XY[] => arc(c, zc, R - off, 90 + half, 90 - half, n)
    const zAt = (dx: number) => zc + Math.sqrt(R * R - dx * dx)
    const front = (p: Part, pts: XY[], y: number, s = -1) => face(p, pts.map(([x, z]) => [x, y, z] as V3), [0, s, 0])
    for (let k = 0; k < N; k++) {
      const c = X0 + (k + 0.5) * P, o = prof(c)
      for (let i = 0; i < n; i++) {
        const [a, b] = [o[i], o[i + 1]], nx = (a[0] + b[0]) / 2 - c, nz = (a[1] + b[1]) / 2 - zc
        const v: V3[] = [[a[0], Y0 - 0.07, a[1]], [b[0], Y0 - 0.07, b[1]], [b[0], Y1, b[1]], [a[0], Y1, a[1]]]
        const na = (q: XY): V3 => { const l = Math.hypot(q[0] - c, q[1] - zc); return [(q[0] - c) / l, 0, (q[1] - zc) / l] }
        slate.tri(v[0], v[1], v[2], undefined, undefined, undefined, [na(a), na(b), na(b)]); slate.tri(v[0], v[2], v[3], undefined, undefined, undefined, [na(a), na(b), na(a)])
        if (detail) face(red, v.map(([x, y, z]) => [x, y, z - 0.25] as V3), [-nx, 0, -nz])
      }
      if (!detail) face(red, [[c - HW, Y0, SP], [c + HW, Y0, SP], [c + HW, Y1, SP], [c - HW, Y1, SP]], [0, 0, -1])
      // End screens: red timber arch with white edges round a gridded lunette.
      const I = R - 1.05, ih = (Math.acos((SP - zc) / I) * 180) / Math.PI, inner = arc(c, zc, I, 90 + ih, 90 - ih, n)
      if (!detail) front(red, [...arc(c, zc, R, 90 + half, 90 - half, n)], Y1, 1)
      for (const [y, s] of detail ? [[Y0, -1], [Y1, 1]] : [[Y0, -1]]) {
        const iw = (Math.acos((SP - zc) / (I + 0.2)) * 180) / Math.PI
        // A little larger than the opening, so no slit shows round it.
        front(win, arc(c, zc, I + 0.2, 90 + iw, 90 - iw, n), y + s * -0.25, s)
        if (s > 0) { front(slate, [...inner].map(([x, z]) => [x, z] as XY), y - 0.5, -1); }
        const O = arc(c, zc, R, 90 + half, 90 - half, n), L = arc(c, zc, R - 0.2, 90 + half, 90 - half, n)
        for (let i = 0; i < n; i++) {
          front(red, [O[i], O[i + 1], inner[i + 1], inner[i]], y, s); if (detail && s < 0) front(red, [O[i], O[i + 1], inner[i + 1], inner[i]], y + 0.3, 1)
          if (s < 0) front(pale, [O[i], O[i + 1], L[i + 1], L[i]], y - 0.06)
          if (detail && s < 0) { const J = arc(c, zc, R - 0.42, 90 + half, 90 - half, n), K = arc(c, zc, R - 0.52, 90 + half, 90 - half, n); front(pale, [J[i], J[i + 1], K[i + 1], K[i]], y - 0.06) }
        }
        if (s > 0) continue
        const zi = (d: number) => zc + Math.sqrt(I * I - d * d), m = A(18, 6), wd = I * Math.sin((ih * Math.PI) / 180)
        for (let i = 1; i < m; i++) { const d = -wd + (2 * wd * i) / m, t = detail ? (i % 3 === 0 ? 0.09 : 0.045) : 0.11; if (zi(d) - SP > 0.3) front(pale, [[c + d - t, SP], [c + d + t, SP], [c + d + t, zi(d)], [c + d - t, zi(d)]], y + 0.2) }
        for (const z of A(1, 0) ? [8.45, 9.35, 10.25, 11.0] : [8.6]) { const q = Math.sqrt(Math.max(0, I * I - (z - zc) ** 2)); front(pale, [[c - q, z - A(0.05, 0.1)], [c + q, z - A(0.05, 0.1)], [c + q, z + A(0.05, 0.1)], [c - q, z + A(0.05, 0.1)]], y + 0.18) }
        if (detail) front(slate, [...inner], y - 0.3 + 0.8, 1)
      }
      // The raised roof light along each crown: red cheeks, roof panels between bars of slate.
      const M = 5.7, zf = 13.0, za = 14.9, y0 = Y0 + 2.2, y1 = Y1 - 2.4
      for (const s of [-1, 1]) {
        face(red, [[c + s * (M - 0.35), y0, zAt(M - 0.35) - 0.1], [c + s * (M - 0.35), y1, zAt(M - 0.35) - 0.1], [c + s * (M - 0.35), y1, zf], [c + s * (M - 0.35), y0, zf]], [s, 0, 0])
        face(slate, [[c + s * M, y0 - 0.36, zf], [c + s * M, y1 + 0.3, zf], [c, y1 + 0.3, za], [c, y0 - 0.36, za]], [s, 0, 2])
        face(red, [[c + s * M, y0 - 0.3, zf], [c + s * M, y1 + 0.3, zf], [c + s * (M - 0.4), y1 + 0.3, zf - 0.05], [c + s * (M - 0.4), y0 - 0.3, zf - 0.05]], [0, 0, -1])
        const G = (d: number, y: number): V3 => [c + s * d, y, zf + ((M - d) / M) * (za - zf) + 0.05]
        const cnt = A(17, 3), st = (y1 - y0) / cnt
        for (let i = 0; i < cnt; i++) face(sky, [G(M - 0.5, y0 + i * st + 0.5), G(M - 0.5, y0 + (i + 1) * st - 0.5), G(0.7, y0 + (i + 1) * st - 0.5), G(0.7, y0 + i * st + 0.5)], [s, 0, 2])
      }
      for (const [y, s] of [[y0, -1], [y1, 1]]) front(red, [[c - M + 0.35, zAt(M - 0.35) - 0.1], [c, TOPZ - 0.3], [c + M - 0.35, zAt(M - 0.35) - 0.1], [c + M - 0.35, zf], [c, za - 0.05], [c - M + 0.35, zf]], y, s)
      if (detail) for (const s of [-1, 1]) front(pale, [[c + s * M, zf - 0.22], [c + s * M, zf - 0.01], [c, za - 0.01], [c, za - 0.22]], y0 - 0.32)
      // Smoke hood linking the shed to the hall wall.
      const dx = c + 0.8, H = 2.7, hz = 14.0 - H, a = arc(dx, hz, H, 180, 0, A(10, 4))
      for (let i = 0; i < a.length - 1; i++) face(slate, [[a[i][0], Y1 - 2.2, a[i][1]], [a[i + 1][0], Y1 - 2.2, a[i + 1][1]], [a[i + 1][0], YS, a[i + 1][1]], [a[i][0], YS, a[i][1]]], [(a[i][0] + a[i + 1][0]) / 2 - dx, 0, (a[i][1] + a[i + 1][1]) / 2 - hz])
      for (const s of [-1, 1]) face(slate, [[dx + s * H, Y1 - 2.2, 8], [dx + s * H, YS, 8], [dx + s * H, YS, hz], [dx + s * H, Y1 - 2.2, hz]], [s, 0, 0])
      front(slate, [[dx - H, 8], [dx + H, 8], ...arc(dx, hz, H, 0, 180, A(10, 4))], Y1 - 2.2)
    }
    // Girder under the screens, and the columns down to the platforms.
    const XB = X0 + N * P
    for (const s of [-1, 1]) front(slate, [[-80, 6.7], [XB, 6.7], [XB, SP], [-80, SP]], s < 0 ? Y0 - 0.1 : Y0 + 0.5, s)
    face(slate, [[-80, Y0 - 0.1, SP], [XB, Y0 - 0.1, SP], [XB, Y0 + 0.5, SP], [-80, Y0 + 0.5, SP]], [0, 0, 1]); face(slate, [[-80, Y0 - 0.1, 6.7], [XB, Y0 - 0.1, 6.7], [XB, Y0 + 0.5, 6.7], [-80, Y0 + 0.5, 6.7]], [0, 0, -1])
    const cols = A(11, 2)
    for (let k = 0; k <= N; k++) for (let j = 0; j < cols; j++) {
      const x = X0 + k * P, y = Y0 + 0.4 + (j * (Y1 - Y0 - 4)) / (cols - (detail ? 0 : 0.6)), h = A(0.28, 0.4)
      slate.loft([up(rectRing(x - h, y - h, x + h, y + h), 0), up(rectRing(x - h, y - h, x + h, y + h), SP)])
      if (detail) for (const s of [-1, 1]) if (k + s * 0.5 > 0 && k + s * 0.5 < N) for (const q of [-1, 1]) face(red, [[x, y, SP - 2.0], [x + s * 2.0, y, zAt(HW - 2.0) - 0.3], [x, y, SP]], [0, q, 0])
    }
    // Low half bay against the brick wall on Reventlowsgade.
    const lean: XY[] = [[-80.35, 8.35], [-78.6, 9.35], [-76.6, 9.6], [-74.8, 8.9], [X0, SP]]
    for (let i = 0; i < 4; i++) { const [a, b] = [lean[i], lean[i + 1]], v: V3[] = [[a[0], Y0, a[1]], [b[0], Y0, b[1]], [b[0], -35, b[1]], [a[0], -35, a[1]]]; face(slate, v, [a[1] - b[1], 0, b[0] - a[0]]); face(red, v.map(([x, y, z]) => [x, y, z - 0.2] as V3), [b[1] - a[1], 0, a[0] - b[0]]); front(red, [a, b, [b[0], b[1] - 0.45], [a[0], a[1] - 0.45]], Y0 - 0.02) }
    front(win, [[-79.6, SP], [X0 - 0.3, SP], [-74.9, 8.4], [-76.6, 9.1], [-78.5, 8.85], [-79.6, 8.2]], Y0 + 0.1); front(slate, [[-79.6, SP], [X0 - 0.3, SP], [-74.9, 8.4], [-76.6, 9.1], [-78.5, 8.85], [-79.6, 8.2]], Y0 + 0.3, 1)
    face(slate, [[-80.35, Y0, 8.0], [-80.35, -35, 8.0], [-80.35, -35, 8.35], [-80.35, Y0, 8.35]], [-1, 0, 0])
    if (detail) for (const x of [-78.4, -77.2, -76, -74.8]) front(pale, [[x - 0.05, SP], [x + 0.05, SP], [x + 0.05, 8.4], [x - 0.05, 8.4]], Y0 + 0.06)
    const ww = new Wall([-80, -35], [-80, Y0]); ww.rect(brick, 0, ww.L, 0, 8.4); face(brick, [[-79.6, Y0, 0], [-79.6, -35, 0], [-79.6, -35, 8.4], [-79.6, Y0, 8.4]], [1, 0, 0]); front(brick, [[-80, 0], [-79.6, 0], [-79.6, 8.4], [-80, 8.4]], Y0)
    ww.rect(pale, 0, ww.L, 0, GW + 0.1, 0.04); if (detail) ww.box(pale, 0, ww.L, 8.0, 8.3, 0, 0.12)
    for (const y of [-45, -57.5, -69, -80.5, -118.5, -131]) {
      const u = ww.uy(y)
      if (detail) { ring(pale, ww, u, 5.6, 2.35, 2.5, 0.04, 10); ww.poly(pale, arc(u, 6.0, 0.86, 0, 360, 14).slice(0, 14), 0.05); ww.poly(win, arc(u, 6.0, 0.7, 0, 360, 14).slice(0, 14), 0.09); for (const t of [-0.22, 0.22]) { ww.rect(pale, u + t - 0.04, u + t + 0.04, 5.4, 6.6, 0.12); ww.rect(pale, u - 0.62, u + 0.62, 6 + t - 0.04, 6 + t + 0.04, 0.12) } }
      else ww.poly(win, arc(u, 6.0, 0.8, 0, 360, 8).slice(0, 8), 0.06)
    }
    ww.poly(red, arched(ww.uy(-51.3), 0.9, GW, 6.2, A(8, 4)), 0.08)
    // The low projecting store with five arched windows.
    const st = rectRing(-83.4, -112.2, -79.9, -92.4), sw = wallsOf(st)
    sw[3].rect(brick, 0, sw[3].L, 0, 7.0)
    for (const [y, s] of [[-112.2, -1], [-92.4, 1]]) front(brick, [[-83.4, 0], [-80, 0], [-80, 8.4], [-83.4, 7.0]], y, s)
    face(slate, [[-83.8, -112.6, 6.85], [-80, -112.6, 8.45], [-80, -92, 8.45], [-83.8, -92, 6.85]], [-1, 0, 2]); face(slate, [[-83.8, -112.6, 6.7], [-80, -112.6, 8.3], [-80, -92, 8.3], [-83.8, -92, 6.7]], [1, 0, -2]); new Wall([-83.8, -92], [-83.8, -112.6]).rect(slate, 0, 20.6, 6.7, 6.85)
    for (let k = 0; k < 5; k++) pane(sw[3], sw[3].L / 2 + (k - 2) * 2.1, 0.62, GW + 0.4, 6.35, 'arch', 0, [2, 2])
    if (detail) { const f = new Wall([-83.4, -112.2], [-80, -112.2]); ring(pale, f, 1.7, 5.6, 1.15, 1.35, 0.05); f.poly(slate, arched(1.7, 1.1, GW + 0.6, 5.6, 8), 0.05) }

    // Shed's north closing wall, the link deck to the hall and the ventilation shafts.
    for (const s of [-1, 1]) front(brick, [[-80, 0], [XB, 0], [XB, SP], [-80, SP]], s < 0 ? Y1 - 0.3 : Y1, s)
    face(slate, [[-80, Y1, 8.3], [XB, Y1, 8.3], [XB, YS, 8.3], [-80, YS, 8.3]], [0, 0, 1]); front(slate, [[-80, SP - 0.1], [XB, SP - 0.1], [XB, 8.3], [-80, 8.3]], Y1 - 0.02, -1)
    for (const x of [-20.5, 0.2, 18.3]) for (const d of A(1, 0) ? [-0.8, 0.8] : [0]) turned(slate, x + d, -28.6, [[8.2, A(0.55, 0.9)], [15.3, A(0.55, 0.9)], [15.3, 0.02]], A(8, 4))
  }

  ship('Copenhagen Central Station', detail ? 'copenhagen-central-station.detail' : 'copenhagen-central-station', [
    { part: brick, material: finish('station-brick', 0xa56e5c) },
    { part: pale, material: finish('station-sandstone', 0xcbbba1) },
    { part: slate, material: finish('station-slate', 0x686b70) },
    { part: red, material: finish('station-shed-red', 0x80493f) },
    { part: sky, material: { ...PALETTE.glass, color: 0x7e8786 } },
    { part: win, material: PALETTE.window },
  ], { bearing: 328.93, osm: 'way/91260821', height: 49.7 }, detail ? 40000 : 6500, detail ? 1_500_000 : 250_000)
}

if (import.meta.main) { build(false); build(true) }
