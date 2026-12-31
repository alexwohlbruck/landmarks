/**
 * Christiansborg Palace, Copenhagen: Thorvald Jørgensen's third palace
 * (1907-28), seat of the Danish parliament, with what survives of the first
 * one (the riding ground's wings and the Marble Bridge pavilions, 1730s-40s)
 * and of the second (C. F. Hansen's chapel and links, 1820s).
 *
 * Scope: OSM way/25992657 is one outline round the palace, both riding-ground
 * wings (the Court Theatre is in the chapel-side one), the two Marble Bridge
 * pavilions and the links. The Palace Chapel (way/25521086) joins it above
 * ground by the two-storey archway building way/25994919, seen in the aerial
 * and in Prins Jørgens Gård 02 and 03. So all of it is this one model.
 * Thorvaldsens Museum, the buildings behind the library-side links and the
 * Marble Bridge itself stand apart or are not buildings: left out.
 *
 * Frame: x = azimuth 57.2 (the front, Christiansborg Slotsplads), y = azimuth
 * 327.2 (the chapel side, Prins Jørgens Gård), z up. Built mirrored about the
 * tower's axis; the real wings differ by a few decimetres.
 *
 * Photos measured or compared:
 *  - Christiansborg Folketinget, Danish Parliament - Dji Mavic Pro 2 drone (50021309063).jpg, Kristoffer Trolle, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Christiansborg_Folketinget,_Danish_Parliament_-_Dji_Mavic_Pro_2_drone_(50021309063).jpg
 *  - Christiansborg Palace (aerial view).jpg, Bob Collowan, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Christiansborg_Palace_(aerial_view).jpg
 *  - Christiansborg Slot Copenhagen 2014 01.jpg, Julian Herzog, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Christiansborg_Slot_Copenhagen_2014_01.jpg
 *  - Christiansborg Slot from west Copenhagen Denmark.jpg, Jebulon, CC0
 *    https://commons.wikimedia.org/wiki/File:Christiansborg_Slot_from_west_Copenhagen_Denmark.jpg
 *  - Christiansborg Palace 2017-08-16.jpg, Colin, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Christiansborg_Palace_2017-08-16.jpg
 *  - Prins Jørgens Gård 02.jpg, Leif Jørgensen, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Prins_J%C3%B8rgens_G%C3%A5rd_02.jpg
 *  - Prins Jørgens Gård 1.jpg, Leif Jørgensen, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Prins_J%C3%B8rgens_G%C3%A5rd_1.jpg
 *  - Prins Jørgens Gård 03.jpg, Leif Jørgensen, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Prins_J%C3%B8rgens_G%C3%A5rd_03.jpg
 *  - Prins Jørgens Gård set fra Højesteret.JPG, TorbenTT, CC0
 *    https://commons.wikimedia.org/wiki/File:Prins_J%C3%B8rgens_G%C3%A5rd_set_fra_H%C3%B8jesteret.JPG
 *  - Christiansborg Slot spire Copenhagen Denmark.jpg, Jebulon, CC0
 *    https://commons.wikimedia.org/wiki/File:Christiansborg_Slot_spire_Copenhagen_Denmark.jpg
 *  - 201121 Christiansborg tage 750A5474 (50641924447).jpg, News Oresund, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:201121_Christiansborg_tage_750A5474_(50641924447).jpg
 *  - Christiansborg Ridebane fra Tårnet.jpg, Stig Nygaard from Copenhagen, Denmark, CC BY 2.0
 *    https://commons.wikimedia.org/wiki/File:Christiansborg_Ridebane_fra_T%C3%A5rnet.jpg
 *  - Rigsdagsgården 01.jpg, Leif Jørgensen, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Rigsdagsg%C3%A5rden_01.jpg
 *  - Rigsdagsgården 02.jpg, Leif Jørgensen, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Rigsdagsg%C3%A5rden_02.jpg
 *  - Rigsdagsgården 03.jpg, Leif Jørgensen, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Rigsdagsg%C3%A5rden_03.jpg
 *  - Kopenhagen (DK), Christiansborg -- 2017 -- 1483.jpg, Dietmar Rabich, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Kopenhagen_(DK),_Christiansborg_--_2017_--_1483.jpg
 *  - ChrBorg-facade-nov-2012.JPG, Heje, CC BY 3.0
 *    https://commons.wikimedia.org/wiki/File:ChrBorg-facade-nov-2012.JPG
 *  - Christiansborg Slot by night - Christiansborg Palace by night (april 2022).jpg, JakobSR, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Christiansborg_Slot_by_night_-_Christiansborg_Palace_by_night_(april_2022).jpg
 *  - Christiansborg Marmor bridge gate.jpg, Guillaume Baviere from Uppsala, Sweden, CC BY-SA 2.0
 *    https://commons.wikimedia.org/wiki/File:Christiansborg_Marmor_bridge_gate.jpg
 *  - Teatermuseet Christiansborg.jpg, Nico-dk, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:Teatermuseet_Christiansborg.jpg
 *  - Palais de Christiansborg vu du pont Prinsens Bro.jpg, Wikisquack, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Palais_de_Christiansborg_vu_du_pont_Prinsens_Bro.jpg
 *  - Christiansborg set fra Nybrogade.jpeg, Orf3us, CC BY 4.0
 *    https://commons.wikimedia.org/wiki/File:Christiansborg_set_fra_Nybrogade.jpeg
 *  - City Circle Line being built - Gammel Strand.jpg, Dragør Luftfoto, CC BY-SA 3.0
 *    https://commons.wikimedia.org/wiki/File:City_Circle_Line_being_built_-_Gammel_Strand.jpg
 *  - Christiansborg Slotskirke.jpg, Thomas Dahlstrøm Nielsen, CC BY-SA 4.0
 *    https://commons.wikimedia.org/wiki/File:Christiansborg_Slotskirke.jpg
 *  - Christiansborg Palace (tower height), Wikipedia contributors, CC BY-SA 4.0
 *    https://en.wikipedia.org/wiki/Christiansborg_Palace
 * Plan: OpenStreetMap contributors, ODbL.
 *
 * Published: tower 106 m, tallest in the city (Wikipedia, above; OSM agrees).
 * From OSM: plan, eaves 25.9, chimney places, wing, link and chapel heights,
 *   the levels of the tower's stages and crowns.
 * Measured on the photos: storeys, window rows and spacing, roof break 31.7
 *   and ridge 39.3 (OSM 38.6), chimney tops 40.8, the tower's profile, portals.
 * Estimated: depth of mouldings, the arcade rhythm of the two wings next to
 *   the palace (trees hide it), the fourth arch of the archive link, court
 *   dormers.
 * Doubt: cameras fitted to the aerial and drone photos without using the 106
 *   put the tip at 98 to 102 m and the eaves at 24.8 to 25.1. The ratio agrees with
 *   106 to 25.9, so the published height is kept.
 * Not shown by any photo, so kept plain: the yard face of the Marble Bridge
 *   galleries' back wall, the link ends against the neighbours, the hall ends
 *   above the lower wings, the lower storey behind the riding-ground arcades.
 * Simplified: the ground-floor ashlar on the chapel side is a little paler
 *   than the rest and is drawn as the same granite; the halls' slate lower
 *   slopes share the palace's dark copper; carved ornament is left out.
 * Ground: the yard is about 1.9 m above the lowest ground under the model, so
 *   the walls run down that far; heights in the code count from the yard.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, Wall, arched, arc, face, figure, grow, ngon, profile, prism, rectRing, ship, turned, up } from './copenhagen-rosenborg'

/** Everything mirrors about this line, the tower's axis. */
const CY = 1.55
/** The palace yard stands this far above the lowest ground under the model. */
const G = 1.9, B = -G

type Head = 'flat' | 'arch' | 'seg'

function build(D: boolean) {
  const granite = new Part(), stone = new Part(), brown = new Part(), green = new Part(), gold = new Part(), win = new Part()
  const q = D ? 8 : 4

  // -------------------------------------------------------------- helpers
  /** A wall given on the chapel side (Y from the axis), mirrored for s = −1; the outside stays outside. */
  const mk = (s: number, x0: number, Y0: number, x1: number, Y1: number) =>
    s > 0 ? new Wall([x0, CY + Y0], [x1, CY + Y1]) : new Wall([x1, CY - Y1], [x0, CY - Y0])
  const my = (s: number, Y: number) => CY + s * Y
  /** Points in order for the chapel side, turned counter-clockwise for the other. */
  const ring = (s: number, pts: XY[]): XY[] => {
    const r = pts.map(([x, Y]) => [x, my(s, Y)] as XY)
    return s > 0 ? r : r.reverse()
  }
  const box = (p: Part, x0: number, y0: number, x1: number, y1: number, z0: number, z1: number, top = true) => {
    const r = rectRing(Math.min(x0, x1), Math.min(y0, y1), Math.max(x0, x1), Math.max(y0, y1))
    prism(p, r, z0, z1, top ? p : null)
  }
  const headed = (u: number, hw: number, z0: number, z1: number, h: Head, n = q): XY[] => {
    if (h === 'flat') return [[u - hw, z0], [u + hw, z0], [u + hw, z1], [u - hw, z1]]
    if (h === 'arch') return arched(u, hw, z0, z1 - hw, n)
    const rise = hw * 0.45, r = (hw * hw + rise * rise) / (2 * rise), a = (Math.asin(hw / r) * 180) / Math.PI
    return [[u - hw, z0], [u + hw, z0], ...arc(u, z1 - r, r, 90 - a, 90 + a, 3)]
  }
  /** A white-framed window: pale frame, slate lights, and close up its mullion and transom. */
  function light(w: Wall, u: number, z0: number, z1: number, hw: number, h: Head = 'flat', d = 0, bars = 2) {
    if (!D) {
      w.poly(win, headed(u, hw, z0, z1, h === 'arch' ? h : 'flat'), d + 0.06)
      return
    }
    if (!bars) { w.poly(win, headed(u, hw - 0.1, z0, z1, h), d + 0.07); return }
    w.poly(stone, headed(u, hw, z0, z1, h), d + 0.05)
    w.poly(win, headed(u, hw - 0.17, z0 + 0.17, z1 - 0.17, h), d + 0.09)
    if (bars < 2) return
    w.rect(stone, u - 0.09, u + 0.09, z0 + 0.1, z1 - 0.12, d + 0.13)
    if (z1 - z0 > 2.2) {
      const t = h === 'arch' ? z1 - hw : z0 + (z1 - z0) * 0.6
      w.rect(stone, u - hw + 0.1, u + hw - 0.1, t - 0.09, t + 0.09, d + 0.13)
      if (z1 - z0 > 5) w.rect(stone, u - hw + 0.1, u + hw - 0.1, z0 + 2.2, z0 + 2.38, d + 0.13)
    }
  }
  /** A solid on a wall without its underside, which starts the outline. */
  function ledge(p: Part, w: Wall, pts: XY[], d0: number, d1: number) {
    w.poly(p, pts, d1)
    for (let i = 1; i < pts.length; i++) {
      const a = pts[i], b = pts[(i + 1) % pts.length]
      p.quad(w.at(a[0], a[1], d0), w.at(b[0], b[1], d0), w.at(b[0], b[1], d1), w.at(a[0], a[1], d1))
    }
  }
  const shelf = (p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number) => ledge(p, w, [[u0, z0], [u1, z0], [u1, z1], [u0, z1]], d0, d1)
  /** The back of something standing free on a wall, at depth d. */
  const rear = (p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d: number) =>
    face(p, [w.at(u0, z0, d), w.at(u1, z0, d), w.at(u1, z1, d), w.at(u0, z1, d)], [-w.n[0], -w.n[1], 0])
  /** The top and back of a parapet whose front is the wall itself. */
  const parapet = (p: Part, w: Wall, z0: number, z1: number, t = 0.35) => {
    rear(p, w, 0, w.L, z0, z1, -t)
    face(p, [w.at(0, z1), w.at(w.L, z1), w.at(w.L, z1, -t), w.at(0, z1, -t)], [0, 0, 1])
  }
  /** A moulding over or under a window, close up only. */
  function hood(p: Part, w: Wall, u: number, z: number, hw: number, kind: 'bar' | 'seg' | 'gable', d = 0.4, d0 = 0) {
    if (!D) return
    if (kind === 'bar') shelf(p, w, u - hw, u + hw, z, z + 0.3, d0, d0 + d)
    else if (kind === 'gable') ledge(p, w, [[u - hw, z], [u + hw, z], [u, z + hw * 0.5]], d0, d0 + d)
    else {
      const rise = hw * 0.55, r = (hw * hw + rise * rise) / (2 * rise), a = (Math.asin(hw / r) * 180) / Math.PI
      ledge(p, w, [[u - hw, z - 0.2], [u + hw, z - 0.2], ...arc(u, z + rise - r, r, 90 - a, 90 + a, 2)], d0, d0 + d)
    }
  }
  /** One bay of an open arcade: the wall round an arch, and the arch's reveal, `t` deep. */
  function bay(p: Part, w: Wall, u0: number, u1: number, uc: number, hw: number, z0: number, spring: number, z1: number, t: number, inner = p, n = 5) {
    w.rect(p, u0, uc - hw, z0, z1); w.rect(p, uc + hw, u1, z0, z1)
    const a = arc(uc, spring, hw, 180, 0, n)
    for (let i = 0; i < n; i++) w.poly(p, [a[i], a[i + 1], [a[i + 1][0], z1], [a[i][0], z1]])
    if (t <= 0) return
    const path: XY[] = [[uc - hw, z0], ...a, [uc + hw, z0]]
    for (let i = 0; i < path.length - 1; i++) {
      const [a0, b0] = [path[i], path[i + 1]]
      face(inner, [w.at(a0[0], a0[1]), w.at(b0[0], b0[1]), w.at(b0[0], b0[1], -t), w.at(a0[0], a0[1], -t)],
        [w.t[0] * (b0[1] - a0[1]), w.t[1] * (b0[1] - a0[1]), -(b0[0] - a0[0])])
    }
  }
  const at = (p: XY, z: number): V3 => [p[0], p[1], z]
  function urn(p: Part, x: number, y: number, z: number, h: number, r: number) {
    if (D) turned(p, x, y, [[z, r * 0.55], [z + h * 0.3, r * 0.95], [z + h * 0.62, r], [z + h * 0.74, r * 0.55], [z + h, r * 0.12]], 6, false)
    else { const b = ngon(x, y, r, 4); b.forEach((c, i) => p.tri(at(c, z), at(b[(i + 1) % 4], z), [x, y, z + h])) }
  }
  const ball = (p: Part, x: number, y: number, z: number, r: number, n = 8) => {
    if (!D) { const b = ngon(x, y, r * 0.8, 4); b.forEach((c, i) => { const e = b[(i + 1) % 4]; p.tri(at(c, z), at(e, z), [x, y, z + r]); p.tri(at(e, z), at(c, z), [x, y, z - r]) }); return }
    turned(p, x, y, [-90, -45, 0, 45, 90].map((a) => [z + r * Math.sin((a * Math.PI) / 180), r * Math.cos((a * Math.PI) / 180)] as XY), n, true)
  }
  /** A balustrade between two points of a wall: solid from afar, a rail on balusters close up. */
  function balustrade(p: Part, w: Wall, u0: number, u1: number, z: number, h: number, d0: number, d1: number) {
    if (!D) { shelf(p, w, u0, u1, z, z + h, d0, d1); rear(p, w, u0, u1, z, z + h, d0); return }
    shelf(p, w, u0, u1, z, z + h * 0.22, d0, d1); rear(p, w, u0, u1, z, z + h * 0.22, d0); rear(p, w, u0, u1, z + h * 0.8, z + h, d0)
    w.box(p, u0, u1, z + h * 0.8, z + h, d0, d1)
    const n = Math.max(2, Math.round((u1 - u0) / 1.4))
    for (let i = 0; i < n; i++) {
      const u = u0 + ((i + 0.5) * (u1 - u0)) / n, dm = (d0 + d1) / 2
      w.rect(p, u - 0.2, u + 0.2, z + h * 0.22, z + h * 0.8, dm + 0.05)
      face(p, [w.at(u - 0.15, z + h * 0.22, dm - 0.05), w.at(u + 0.15, z + h * 0.22, dm - 0.05), w.at(u + 0.15, z + h * 0.8, dm - 0.05), w.at(u - 0.15, z + h * 0.8, dm - 0.05)], [-w.n[0], -w.n[1], 0])
    }
  }
  const resample = (pts: XY[], n: number): XY[] => {
    const L = [0]
    for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]))
    return Array.from({ length: n + 1 }, (_, k) => {
      const t = (k / n) * L[L.length - 1]
      let i = 1
      while (i < pts.length - 1 && L[i] < t) i++
      const f = (t - L[i - 1]) / (L[i] - L[i - 1])
      return [pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * f, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * f]
    })
  }

  // -------------------------------------------------------------- the palace
  const EAVE = 25.9, BREAK = 31.7, RIDGE = 39.3
  // One side of the plan, from the front's middle round to the tower: x, and distance from the axis.
  const BOW: XY[] = !D ? [[127.5, 33.85], [129.6, 40.6], [129.6, 46.6], [127.5, 52.6]] : [[127.5, 33.85], [128.5, 36.3], [129.6, 41.2], [129.5, 46.8], [128.5, 51], [127.5, 52.6]]
  const HALF: XY[] = [...BOW, [127.5, 57.75], [6.5, 57.75], [6.5, 28.3], [22.5, 28.3], [22.5, 19.35], [41.3, 19.35], [41.3, 34.45], [100.5, 34.45]]
  const ROOF: XY[] = [...BOW, [127.5, 57.75], [6.5, 57.75], [6.5, 28.3], [22.5, 28.3], [22.5, 34.45], [100.5, 34.45]]
  const full = (h: XY[]): XY[] => [...ring(1, h), ...h.map(([x, Y]) => [x, my(-1, Y)] as XY).reverse()]
  const plan = full(HALF)
  profile(granite, plan, D
    ? [[B, 0.25], [1.9, 0.25], [2.1, 0.1], [8.9, 0.1], [9.15, 0.4], [9.7, 0], [24.6, 0], [25, 0.2], [25.4, 0.6], [EAVE, 0.7]]
    : [[B, 0.15], [9.4, 0], [25, 0], [EAVE, 0.7]])

  /** The storeys of one window column. `g` picks the ground floor's shape. */
  function column(w: Wall, u: number, g: 'arch' | 'seg' | 'tall' | 'two', big: 'seg' | 'bar' | 'gable' | 'great' | 'none' = 'bar', quiet = false, hw = 1.0) {
    const d = 0.1
    if (!D && quiet) { /* the yard's ground floor is left to the detail model */ }
    else if (g === 'two') {
      light(w, u, 3.4, 5.2, hw, 'flat', d, 1)
      if (D) { light(w, u, 6.1, 7.6, hw, 'seg', d, 0) }
    } else light(w, u, 3.8, 7.2, hw, g === 'tall' ? 'flat' : g, d, 1)
    if (D) w.rect(win, u - hw * 0.9, u + hw * 0.9, 0.45, 1.5, 0.29)
    if (big === 'great') {
      light(w, u, 10.8, 17.1, hw * 1.22, 'arch')
      if (D) { w.solid(granite, [[u - 0.9, 17.5], [u + 0.9, 17.5], [u + 0.6, 18.9], [u - 0.6, 18.9]], 0, 0.3) }
    } else {
      light(w, u, 10.8, 14.9, hw)
      if (big !== 'none') hood(granite, w, u, big === 'seg' ? 15.6 : 15.7, hw + 0.55, big, 0.45)
      if (D) light(w, u, 17.5, 18.9, hw * 0.88, 'flat', 0, 0)
    }
    if (D || !quiet || w.L > 100) light(w, u, 20.4, 23.5, hw, 'flat', 0, 1)
  }
  /** A dormer standing out of the steep lower roof. */
  function dormer(w: Wall, u: number, round: boolean, hw = 0.75) {
    const z0 = 27.7, z1 = 30.1, f = -0.62, b = -2.0
    if (!D) {
      // Flush with the slope from afar.
      face(win, [w.at(u - hw, 28, -0.62), w.at(u + hw, 28, -0.62), w.at(u + hw, 30.2, -1.48), w.at(u - hw, 30.2, -1.48)], [w.n[0], w.n[1], 0.4])
      return
    }
    const H = hw + 0.25
    const o: XY[] = round ? headed(u, H, z0, z1 + 0.45, 'arch', 4) : [[u - H, z0], [u + H, z0], [u + H, z1], [u, z1 + 0.45], [u - H, z1]]
    ledge(brown, w, o, b, f)
    w.poly(win, round ? headed(u, hw - 0.05, z0 + 0.35, z1 + 0.15, 'arch', 4) : headed(u, hw - 0.05, z0 + 0.35, z1 - 0.1, 'flat'), f + 0.05)
  }
  const SIDE = [...Array(13).keys()].map((k) => 5.6 + 4.36 * k)
  for (const s of [1, -1]) {
    // The front: fifteen even bays, then an end pavilion with a shallow bow.
    const front = mk(s, 127.5, 0, 127.5, 33.85)
    for (const Y of [2.15, 6.5, 10.85, 15, 19.15, 23.3, 27.4, 31.9]) {
      const u = front.uy(my(s, Y))
      if (Y < 3) { light(front, u, 20.4, 23.5, 1); continue }
      column(front, u, 'seg', 'seg')
    }
    const bows = BOW.slice(0, -1).map((p, i) => mk(s, p[0], p[1], BOW[i + 1][0], BOW[i + 1][1]))
    for (const i of D ? [1, 2, 3] : [0, 1, 2]) column(bows[i], bows[i].L / 2, 'seg', 'great')
    const frontEnd = mk(s, 127.5, 52.6, 127.5, 57.75)
    column(frontEnd, frontEnd.uy(my(s, 54.9)), 'seg', 'seg')
    for (const Y of D ? [6.1, 12.2, 18.3, 24.4] : [12.2, 24.4]) dormer(front, front.uy(my(s, Y)), true)
    if (s > 0) dormer(front, front.uy(CY + 0.8), true)
    if (D) for (const i of [1, 2, 3]) dormer(bows[i], bows[i].L / 2, true)
    // Giant pilasters on the pavilion.
    const strips: [Wall, number][] = [[front, my(s, 29.8)], [front, my(s, 33.2)], [frontEnd, my(s, 53.1)], [frontEnd, my(s, 56.9)]]
    if (D) {
      for (const [w, y] of strips) shelf(granite, w, w.uy(y) - 0.6, w.uy(y) + 0.6, 9.7, 24.7, 0, 0.25)
      for (const w of [bows[1], bows[2]]) w.box(granite, w.L - 0.65, w.L, 9.7, 24.7, 0, 0.28)
      for (const w of [bows[2], bows[3]]) w.box(granite, 0, 0.65, 9.7, 24.7, 0, 0.28)
    }
    // The attic wall over it, with its urns.
    const top = [mk(s, 127.5, 28.7, 127.5, 33.85), ...bows, frontEnd]
    for (const w of top) if (D) w.box(granite, 0, w.L, EAVE, 27.3, -0.5, 0.3)
    else { w.rect(granite, 0, w.L, EAVE - 0.3, 27.3, 0.3); face(granite, [w.at(0, 27.3, 0.3), w.at(w.L, 27.3, 0.3), w.at(w.L, 28, -1), w.at(0, 28, -1)], [0, 0, 1]) }
    for (const [x, Y] of [[127.6, 29.3], [127.6, 34.2], [127.6, 52], [127.3, 57.1]] as XY[]) urn(granite, x, my(s, Y), 27.3, 2.7, 0.75)

    // The long flank.
    const flank = mk(s, 127.5, 57.75, 6.5, 57.75)
    for (const [n, o] of SIDE.entries()) for (const t of [-1, 1]) {
      const x = 67 + t * o
      // The links stand against the wall here, up to 14 m.
      const hid = (x > 107.5 && x < 123) || (s > 0 ? x > 12.4 && x < 26.8 : x > 11.6 && x < 22.4)
      const u = flank.ux(x)
      if (hid) {
        if (D) light(flank, u, 17.5, 18.9, 0.88, 'flat', 0, 0)
        light(flank, u, 20.4, 23.5, 1, 'flat', 0, 1)
      } else column(flank, u, s > 0 ? 'tall' : 'two', s > 0 ? 'bar' : 'seg', true)
      if (o < 57 && (D || n % 2)) dormer(flank, u, false)
    }
    dormer(flank, flank.ux(67), false)

    // The end towards the riding ground.
    const end = mk(s, 6.5, 57.75, 6.5, 28.3)
    for (const [k, Y] of [53.4, 48.1, 43.02, 37.95, 32.6].entries())
      column(end, end.uy(my(s, Y)), 'seg', k % 4 ? 'great' : 'bar')
    const eu = (Y: number) => end.uy(my(s, Y))
    const [e0, e1] = [eu(52.2), eu(33.85)].sort((a, b) => a - b)
    end.box(granite, e0, e1, EAVE, 27.8, -0.6, 0.35)
    for (const Y of [50.7, 45.6, 40.5, 35.4]) {
      if (D) shelf(granite, end, eu(Y) - 0.75, eu(Y) + 0.75, 9.7, 25.2, 0, 0.35)
      const p = end.at(eu(Y), 0, 0)
      urn(granite, p[0], p[1], 27.8, 2.7, 0.85)
    }
    if (D) for (const Y of [56.7, 29.4]) shelf(granite, end, eu(Y) - 0.7, eu(Y) + 0.7, 9.7, 24.7, 0, 0.25)
    for (const Y of [48.1, 43.02, 37.95]) dormer(end, eu(Y), true)
    const inner = mk(s, 6.5, 28.3, 22.5, 28.3)
    for (const x of [9.8, 14.4, 19]) { column(inner, inner.ux(x), 'seg', 'bar'); dormer(inner, inner.ux(x), false) }

    // The low corner block with its flat roof.
    const pw = mk(s, 22.5, 28.3, 22.5, 19.35), pi = mk(s, 22.5, 19.35, 41.3, 19.35), pe = mk(s, 41.3, 19.35, 41.3, 34.45)
    column(pw, pw.uy(my(s, 23.4)), 'seg', 'bar')
    for (const x of [27, 31.9, 36.8]) column(pi, pi.ux(x), 'tall', 'bar')
    for (const Y of [22.9, 27, 31.1]) column(pe, pe.uy(my(s, Y)), 'tall', 'bar')
    granite.cap(up(ring(s, [[21.8, 18.65], [42, 18.65], [42, 34.45], [21.8, 34.45]]), EAVE), true)
    for (const w of [pw, pi, pe]) balustrade(granite, w, 0, w.L, EAVE, 1.5, -0.5, 0.15)
    for (const x of [22.8, 41]) urn(granite, x, my(s, 19.7), 27.4, 3, 0.85)

    // The courtyard.
    const cs = mk(s, 41.3, 34.45, 100.5, 34.45), cf = mk(s, 100.5, 34.45, 100.5, 9)
    for (let k = 0; k < 13; k++) {
      const u = cs.ux(45.1 + 4.33 * k)
      column(cs, u, 'tall', 'bar', true); if (D) dormer(cs, u, true)
    }
    for (const Y of [14.4, 19.1, 25.2, 30]) { column(cf, cf.uy(my(s, Y)), 'tall', 'bar', true); if (D) dormer(cf, cf.uy(my(s, Y)), true) }

    // The screen across the yard's mouth: rusticated piers with trophies, iron between them.
    if (D) for (const [Y, r, h, t] of [[3.2, 1, 3.8, 3.4], [8.7, 0.65, 3.6, 2.3], [14, 0.65, 3.6, 2.3], [18.6, 0.65, 3.6, 2.3]]) {
      box(granite, 22.3 - r, my(s, Y) - r, 22.3 + r, my(s, Y) + r, B, h)
      urn(granite, 22.3, my(s, Y), h, t, r * 0.95)
    }
    if (D) for (const [a, b] of [[4.2, 8.05], [9.35, 13.35], [14.65, 17.95]]) {
      for (const z of [0.4, 2.3]) box(brown, 22.22, my(s, a), 22.38, my(s, b), z, z + 0.14)
      for (let k = 1; k < 7; k++) { const y = my(s, a + ((b - a) * k) / 7); box(brown, 22.25, y - 0.05, 22.35, y + 0.05, 0, 2.9, false) }
    }
  }

  // The roof: a flared steep lower slope, then the flat hips.
  const roof = full(ROOF), IN = 2.4
  profile(brown, roof, D ? [[EAVE, 0.75], [26.7, -0.05], [27.9, -0.75], [29.8, -1.6], [BREAK, -IN]] : [[EAVE, 0.75], [27.6, -0.6], [BREAK, -IN]])
  const brk = grow(roof, -IN)
  if (D) for (let i = 0; i < roof.length; i++) {
    // A pale moulding along the break.
    const g0 = grow(roof, -IN + 0.22), j = (i + 1) % roof.length
    face(granite, [at(brk[i], BREAK + 0.03), at(g0[i], BREAK + 0.12), at(g0[j], BREAK + 0.12), at(brk[j], BREAK + 0.03)], [0, 0, 1])
    face(granite, [at(g0[i], BREAK - 0.2), at(g0[j], BREAK - 0.2), at(g0[j], BREAK + 0.12), at(g0[i], BREAK + 0.12)], [roof[j][1] - roof[i][1], roof[i][0] - roof[j][0], 0])
  }
  const RW = 47.1, RX = 114, BX = 15.5
  for (const s of [1, -1]) {
    const P = (x: number, Y: number, z: number): V3 => [x, my(s, Y), z]
    const o = (x: number, Y: number): V3 => [x, s * Y, 1.4]
    face(brown, [P(8.9, 55.35, BREAK), P(125.1, 55.35, BREAK), P(RX, RW, RIDGE), P(BX, RW, RIDGE)], o(0, 1))
    face(brown, [P(8.9, 30.7, BREAK), P(8.9, 55.35, BREAK), P(BX, RW, RIDGE), P(BX, 38.9, RIDGE)], o(-1, 0))
    face(brown, [P(8.9, 30.7, BREAK), P(20.1, 30.7, BREAK), P(BX, 38.9, RIDGE)], o(0, -1))
    face(brown, [P(20.1, 30.7, BREAK), P(20.1, 36.85, BREAK), P(BX, RW, RIDGE), P(BX, 38.9, RIDGE)], o(1, 0))
    face(brown, [P(20.1, 36.85, BREAK), P(102.9, 36.85, BREAK), P(RX, RW, RIDGE), P(BX, RW, RIDGE)], o(0, -1))
    face(brown, [P(102.9, 0, BREAK), P(102.9, 36.85, BREAK), P(RX, RW, RIDGE), P(RX, 0, RIDGE)], o(-1, 0))
    // The front slope takes up the bow in its lower third.
    const bow = BOW.map(([x, Y]) => [x - IN, Y] as XY)
    const line: XY[] = [[125.1, 0], ...bow, [125.1, 55.35]]
    const zm = 34.4, tm = (zm - BREAK) / (RIDGE - BREAK), xm = 125.1 - tm * 11.1, km = (55.35 - tm * (55.35 - RW)) / 55.35
    for (let i = 0; i < line.length - 1; i++) {
      const [a, b] = [line[i], line[i + 1]]
      face(brown, [P(a[0], a[1], BREAK), P(b[0], b[1], BREAK), P(xm, b[1] * km, zm), P(xm, a[1] * km, zm)], o(1, 0))
    }
    face(brown, [P(xm, 0, zm), P(xm, 55.35 * km, zm), P(RX, RW, RIDGE), P(RX, 0, RIDGE)], o(1, 0))
  }
  for (const [x, y] of ([[16, 44.6], [28.4, 49], [40.9, 48.6], [53.8, 48.8], [67.5, 48.7], [80.8, 48.7], [94, 48.8], [106.9, 48.8], [117.2, 45], [117.1, 33.9], [117.2, 20.8], [117.2, 8],
    [117.3, -4.7], [117.2, -16.8], [117.4, -29.6], [117.3, -41.2], [104.5, -45.2], [92.7, -45.5], [80, -45.4], [67, -45.5], [54.1, -45.6], [41.4, -45.6], [28.7, -45.5], [16.2, -41.6]] as XY[]).filter((_, i) => D || i % 2 === 0 || i > 7 && i < 16)) {
    const hx = x > 116.9 || x < 17 ? 1.05 : 1.1, hy = 1.15
    box(brown, x - hx, y - hy, x + hx, y + hy, 36, D ? 40.2 : 40.7, !D)
    if (D) { prism(brown, rectRing(x - hx - 0.18, y - hy - 0.18, x + hx + 0.18, y + hy + 0.18), 40.2, 40.8); brown.cap(up(rectRing(x - hx - 0.18, y - hy - 0.18, x + hx + 0.18, y + hy + 0.18), 40.2), false) }
  }
  if (D) for (const y of [-40, -27.7, -15.9, -4, 7.9, 20, 32.2, 43.4]) {
    // Eyebrow lights on the front slope.
    const w = new Wall([121.6, y - 1.2], [121.6, y + 1.2])
    w.solid(brown, arc(1.2, 34.1, 0.85, 0, 180, 4), -2.2, 0)
    w.poly(win, arc(1.2, 34.2, 0.55, 0, 180, 4), 0.05)
  }

  // The front's middle: a columned porch with a balcony, and the pedimented window over it.
  {
    const w = new Wall([127.5, CY - 20], [127.5, CY + 20]), c = 20
    shelf(granite, w, c - 9.1, c + 9.1, B, 9.3, 0, 0.7)
    for (const t of [-1, 1]) {
      const u = c + t * 6.5
      light(w, u, 3.8, 7.2, 1, 'seg', 0.7)
      if (D) w.poly(brown, arched(u, 0.6, B, 1.6), 0.76)
      if (D) for (const k of [2.75, 3.85]) turned(granite, 129.5, CY + t * k, [[1, 0.48], [1.4, 0.42], [7.5, 0.36], [8.1, 0.52]], 8, true)
      shelf(granite, w, c + t * 3.3 - 1.15, c + t * 3.3 + 1.15, B, D ? 1 : 8.1, 0.7, 2.7)
    }
    w.box(granite, c - 4.5, c + 4.5, 8.1, 9.5, 0.7, 2.8)
    w.poly(granite, arched(c, 1.85, B, 5.9), 0.8)
    w.poly(brown, arched(c, 1.45, B, 5.9), 0.88)
    if (D) for (const z of [5.75]) w.box(granite, c - 1.45, c + 1.45, z, z + 0.22, 0.88, 1)
    balustrade(granite, w, c - 9.1, c - 4.5, 9.5, 1.15, 0.3, 0.9); balustrade(granite, w, c + 4.5, c + 9.1, 9.5, 1.15, 0.3, 0.9)
    balustrade(granite, w, c - 4.5, c + 4.5, 9.5, 1.15, 2.3, 2.8)
    if (D) for (const t of [-1, 1]) w.box(granite, c + t * 4.5 - 0.3, c + t * 4.5 + 0.3, 9.5, 10.65, 0.3, 2.8)
    for (const t of [-1, 1]) for (const k of D ? [2.6, 4.4, 8.9] : [4.4, 8.9]) { const p = w.at(c + t * k, 0, k > 8 ? 0.6 : 2.5); urn(granite, p[0], p[1], 10.65, 1.7, 0.6) }
    light(w, c, 10.8, 15.2, 1.15, 'flat', 0.12)
    if (D) for (const t of [-1, 1]) w.box(granite, c + t * 2 - 0.55, c + t * 2 + 0.55, 9.6, 16, 0, 0.9)
    w.box(granite, c - 2.8, c + 2.8, 16, 16.9, 0, 1.1)
    w.solid(granite, [[c - 3, 16.9], [c + 3, 16.9], ...arc(c, 16.1, 3.1, 22, 158, D ? 6 : 3)], 0, 1)
    if (D) w.box(granite, c - 0.9, c + 0.9, 18.6, 20.2, 0, 0.6)
  }
  // The parliament's entrance on the library side: a boldly rusticated porch, balcony, stair and terraces.
  {
    const w = mk(-1, 127.5, 57.75, 6.5, 57.75), c = w.ux(67)
    shelf(granite, w, c - 5.6, c + 5.6, B, 9.2, 0, 2)
    w.rect(brown, c - 1.5, c + 1.5, 1.9, 7, 2.08)
    if (D) {
      w.box(granite, c - 1.95, c - 1.5, 1.9, 7.4, 2, 2.3); w.box(granite, c + 1.5, c + 1.95, 1.9, 7.4, 2, 2.3); w.box(granite, c - 1.95, c + 1.95, 7, 7.6, 2, 2.4)
      for (const k of [-4.9, -2.7, 2.7, 4.9]) for (let z = 1.9; z < 6; z += 1.4) w.box(granite, c + k - 0.6, c + k + 0.6, z, z + 1, 2, 2.35)
      for (const k of [-4.9, -2.7, 2.7, 4.9]) w.solid(granite, [[c + k - 0.55, 6.1], [c + k + 0.55, 6.1], [c + k + 0.7, 8.6], [c + k - 0.7, 8.6]], 2, 2.7)
    }
    balustrade(granite, w, c - 5.8, c + 5.8, 9.2, 1.4, 1.6, 2.2)
    for (const k of [-5.6, -2.6, 2.6, 5.6]) { const p = w.at(c + k, 0, 1.9); urn(granite, p[0], p[1], 10.6, 1.5, 0.65) }
    light(w, c, 10.8, 15.4, 1.05, 'flat', 0.12)
    if (D) for (const t of [-1, 1]) w.box(granite, c + t * 1.9 - 0.4, c + t * 1.9 + 0.4, 9.6, 19.4, 0, 0.6)
    w.box(granite, c - 2.6, c + 2.6, 16, 16.8, 0, 0.9)
    if (D) balustrade(granite, w, c - 2.6, c + 2.6, 19.4, 1.1, 0.3, 0.9)
    light(w, c, 20.6, 23.6, 1.05, 'flat', 0.1)
    // Terraces and the fanned stair.
    for (const t of [-1, 1]) {
      const [a, b] = [c + t * 5.2, c + t * 13].sort((x, y) => x - y)
      shelf(granite, w, a, b, B, 1.9, 0, 5.2)
      if (D) balustrade(granite, w, a, b, 1.9, 1, 4.7, 5.2)
    }
    const steps = D ? 5 : 2
    for (let i = 0; i < steps; i++) {
      const z = 1.9 - (1.9 * i) / steps, r = 5.2 + (4.8 * i) / steps
      const pts: XY[] = arc(0, 0, r, 180, 360, D ? 8 : 4).map(([a, b]) => { const p = w.at(c - a, 0, -b); return [p[0], p[1]] })
      const rr = pts.reverse()
      const ccw = rr.reduce((q2, p, k) => { const n = rr[(k + 1) % rr.length]; return q2 + p[0] * n[1] - n[0] * p[1] }, 0) > 0 ? rr : [...rr].reverse()
      prism(granite, ccw, B, z)
    }
  }
  // The gate to the palace's chapel-side court.
  {
    const w = mk(1, 127.5, 57.75, 6.5, 57.75), c = w.ux(67)
    shelf(stone, w, c - 3.4, c + 3.4, B, 9.4, 0.1, 0.8)
    w.poly(granite, arched(c, 1.85, B, 5.2), 0.86)
    w.poly(brown, arched(c, 1.5, B, 5.2), 0.92)
    light(w, c, 10.8, 14.9, 1.05, 'flat', 0.05)
    if (D) { w.poly(win, arc(c, 5.3, 1.25, 0, 180, 8), 0.97); for (const t of [-1, 1]) w.box(stone, c + t * 1.55 - 0.3, c + t * 1.55 + 0.3, 9.7, 15.3, 0, 0.5) }
    w.solid(stone, [[c - 2.2, 15.3], [c + 2.2, 15.3], [c, 16.6]], 0, 0.7)
    light(w, c, 20.4, 23.5, 1)
    if (D) light(w, c, 17.5, 18.9, 0.88, 'flat', 0, 0)
  }

  // -------------------------------------------------------------- the tower
  {
    const X = 102.35, Y = CY
    const sq = (h: number) => rectRing(X - h, Y - h, X + h, Y + h)
    /** An eight-cornered ring: a square of half-width h with its corners cut by t. */
    const oct = (h: number, t: number): XY[] => [[X - h + t, Y - h], [X + h - t, Y - h], [X + h, Y - h + t], [X + h, Y + h - t], [X + h - t, Y + h], [X - h + t, Y + h], [X - h, Y + h - t], [X - h, Y - h + t]]
    const O = 0.586
    const stack = (p: Part, L: [number, number, number][], cap = false) => {
      p.loft(L.map(([z, h, t]) => up(oct(h, t), z)))
      const l = L[L.length - 1]
      if (cap) p.cap(up(oct(l[1], l[2]), l[0]), true)
    }
    // Stone shaft.
    granite.loft((D
      ? [[B, 9.7], [8.6, 9.7], [9.2, 9.9], [9.8, 9.3], [25.3, 9.2], [25.6, 9.4], [26, 9.2], [36.5, 9.2], [36.8, 9.45], [37.6, 9.45], [38.3, 9.35], [40, 9.5], [40.2, 10], [40.9, 10.25], [40.9, 9.45], [42.6, 9.45]]
      : [[B, 9.7], [9, 9.7], [9.6, 9.25], [37.8, 9.2], [40.3, 9.6], [40.9, 10.2], [40.9, 9.45], [42.6, 9.45]]).map(([z, h]) => up(sq(h), z)))
    granite.cap(up(sq(9.45), 42.6), true)
    for (const [k, w] of [new Wall([X - 9.2, Y + 9.2], [X - 9.2, Y - 9.2]), new Wall([X - 9.2, Y - 9.2], [X + 9.2, Y - 9.2]), new Wall([X + 9.2, Y - 9.2], [X + 9.2, Y + 9.2]), new Wall([X + 9.2, Y + 9.2], [X - 9.2, Y + 9.2])].entries()) {
      const c = 9.2
      if (D) {
        for (let i = 0; i < 7; i++) shelf(granite, w, 1.2 + i * 2.67 - 0.45, 1.2 + i * 2.67 + 0.45, 38.4, 40.1, 0.1, 0.65)
        for (const t of [-1, 1]) for (const m of [5.2, 7.9]) shelf(granite, w, c + t * m - 0.85, c + t * m + 0.85, k ? 33 : 9.8, 36.6, 0, 0.22)
        w.rect(green, c - 4.4, c + 4.4, 41.3, 42.3, 0.3)
        for (let i = 0; i < 12; i++) w.rect(granite, c - 4.4 + (i + 0.5) * 0.733 - 0.16, c - 4.4 + (i + 0.5) * 0.733 + 0.16, 41.3, 42.3, 0.36)
      } else w.rect(green, c - 4.4, c + 4.4, 41.4, 42.2, 0.3)
      if (k === 0) {
        // Yard side: the great door, the balcony window, and two more over it.
        w.poly(stone, arched(c, 1.75, 0, 4.9), 0.55); w.poly(brown, arched(c, 1.35, 0, 4.9), 0.62)
        if (D) { w.box(granite, c - 3.4, c + 3.4, 7.4, 8.4, 0.4, 1.4); w.solid(granite, [[c - 1, 6.3], [c + 1, 6.3], [c + 0.7, 7.8], [c - 0.7, 7.8]], 0.5, 1) }
        balustrade(granite, w, c - 3, c + 3, 9.2, 1.1, 0.7, 1.4)
        light(w, c, 10.6, 14.9, 1.15, 'flat', 0.1); hood(granite, w, c, 15.6, 2.3, 'seg', 0.6)
        light(w, c, 20.9, 23.6, 1.05, 'flat', 0.04); if (D) balustrade(granite, w, c - 1.8, c + 1.8, 19.9, 0.95, 0.3, 0.8)
      }
      light(w, c, 27.9, 32, 1.3)
      if (D) { w.poly(granite, arc(c, 33, 2.1, 0, 180, 8), 0.12); w.solid(granite, arc(c, 33, 1.6, 0, 180, 8), 0, 0.3); w.box(granite, c - 2.1, c + 2.1, 32.4, 32.85, 0, 0.35) }
      else w.poly(stone, arc(c, 33, 1.5, 0, 180, 4), 0.06)
    }
    // Copper: the stepped foot.
    green.loft([up(sq(8.1), 42.6), up(sq(8), 43.2)])
    brown.loft((D ? [[43.2, 8], [43.5, 8.05], [44, 8.05], [44.4, 7.8], [44.4, 7.5], [44.9, 7.55], [45.4, 7.3], [45.7, 7.0], [46.1, 6.9]] : [[43.2, 8], [44.2, 7.9], [44.6, 7.4], [46.1, 6.9]]).map(([z, h]) => up(sq(h), z)))
    brown.cap(up(sq(6.9), 46.1), true)
    // The great belfry stage: cut corners, paired pilasters, one open arch a side.
    const h = 6.6, t = 1.35
    const body = oct(h, t)
    for (let i = 0; i < 8; i++) {
      const w = new Wall(body[i], body[(i + 1) % 8])
      if (i % 2) { w.rect(brown, 0, w.L, 46.1, 58.2); continue }
      const c = w.L / 2
      if (D) { bay(brown, w, 0, w.L, c, 1.45, 46.1, 52.8, 58.2, 0.8, brown, 8); w.poly(win, arched(c, 1.45, 46.1, 52.8, 8), -0.78) }
      else { w.rect(brown, 0, w.L, 46.1, 58.2); w.poly(win, arched(c, 1.45, 46.6, 52.8, 5), 0.06) }
      if (D) {
        for (const m of [-4.55, -3, 3, 4.55]) { shelf(brown, w, c + m - 0.55, c + m + 0.55, 46.1, 56.1, 0, 0.22); w.box(brown, c + m - 0.68, c + m + 0.68, 56.1, 57.2, 0, 0.36) }
        const a = arc(c, 52.8, 1.85, 0, 180, 8), b = arc(c, 52.8, 1.45, 0, 180, 8)
        for (let k = 0; k < 8; k++) w.poly(brown, [b[k], a[k], a[k + 1], b[k + 1]], 0.2)
        balustrade(brown, w, c - 1.45, c + 1.45, 46.1, 1.4, -0.35, -0.1)
        w.solid(brown, [[c - 1, 54.9], [c + 1, 54.9], [c + 1.1, 56.4], [c + 0.5, 57.7], [c - 0.5, 57.7], [c - 1.1, 56.4]], 0.05, 0.5)
      }
    }
    stack(brown, D
      ? [[58.1, 6.55, 1.35], [58.3, 6.9, 1.4], [58.9, 6.9, 1.4], [59.4, 7.4, 1.45], [60, 7.6, 1.5], [60.05, 7, 1.6], [60.6, 6.4, 1.9], [61.4, 5.95, 2.4], [62.4, 5.75, 3], [63.4, 5.7, 5.7 * O], [63.6, 6.05, 6.05 * O], [64, 6.05, 6.05 * O]]
      : [[58.1, 6.55, 1.35], [60, 7.6, 1.5], [60.05, 6.9, 1.6], [61.6, 5.9, 2.6], [64, 5.95, 5.95 * O]])
    // The onion.
    stack(brown, (D
      ? [[64, 6.05], [64.7, 6.15], [65.7, 6.3], [66.6, 6.2], [67.4, 5.8], [68, 5.2], [68.5, 4.75], [70.9, 4.55], [71.2, 4.75], [71.5, 4.75]]
      : [[64, 6.05], [65.7, 6.3], [67.1, 6], [68.4, 4.75], [71.5, 4.7]]).map(([z, r]) => [z, r, r * O] as [number, number, number]), true)
    for (const [k, c] of [[1, 1], [1, -1], [-1, 1], [-1, -1]].entries()) {
      void k
      urn(brown, X + c[0] * 6.35, Y + c[1] * 6.35, 60, 3.6, 0.75)
      ball(brown, X + c[0] * 7, Y + c[1] * 7, 45.4, 1.05)
    }
    const faces = (r: number) => { const o = oct(r, r * O); return o.map((p, i) => new Wall(p, o[(i + 1) % 8])) }
    if (D) {
      faces(6.3).forEach((w) => { const c = w.L / 2; w.solid(brown, ngonAt(c, 65.9, 0.95, 6), -0.6, 0.22); w.poly(win, ngonAt(c, 65.9, 0.55, 6), 0.27) })
      faces(6).forEach((w, i) => { if (i % 2 === 0) { const c = w.L / 2; w.solid(brown, arched(c, 0.95, 60.4, 61.9, 4), -0.4, 0.5); w.poly(win, arched(c, 0.55, 60.8, 61.8, 4), 0.55) } })
    }
    // The open lantern with its eight figures.
    const lh = 3.85
    faces(lh).forEach((w) => {
      const c = w.L / 2
      if (D) { bay(brown, w, 0, w.L, c, 0.8, 71.5, 75.4, 77, 0.45); w.poly(win, arched(c, 0.8, 71.5, 75.4, 6), -0.44) }
      else { w.rect(brown, 0, w.L, 71.5, 77); w.poly(win, arched(c, 0.85, 71.8, 75.3, 3), 0.06) }
      if (D) { w.box(brown, 0.02, 0.4, 71.5, 76.4, 0, 0.12); w.box(brown, w.L - 0.4, w.L - 0.02, 71.5, 76.4, 0, 0.12); balustrade(brown, w, c - 0.8, c + 0.8, 71.5, 0.9, -0.25, -0.05) }
    })
    for (let i = 0; i < 8; i++) {
      const a = ((i + 0.5) * Math.PI) / 4, r = 4.95, x = X + r * Math.cos(a), y = Y + r * Math.sin(a)
      if (D) turned(brown, x, y, [[67.6, 0.7], [71.3, 0.7]], 4)
      if (D) brown.cap(up(ngon(x, y, 0.7, 4), 71.3), true)
      if (D) turned(brown, x, y, [[71.3, 0.58], [73, 0.38], [74.2, 0.58], [74.4, 0.22], [74.7, 0.32], [75, 0]], 5)
      else urn(brown, x, y, 67.3, 7.9, 0.8)
    }
    stack(brown, (D
      ? [[76.9, 3.84], [77.3, 4], [77.7, 4.35], [78.2, 4.5], [78.25, 3.85], [79, 3.95], [80, 3.85], [80.8, 3.45], [81.5, 2.95], [81.9, 3.2], [82.4, 3.35], [82.45, 2.5], [83.8, 2.35], [86.2, 2.3], [86.4, 2.75], [87.1, 2.85], [87.8, 2.75], [88.3, 2.3], [88.9, 2.35], [89.2, 2.15], [89.5, 2.1]]
      : [[76.9, 3.84], [78.2, 4.5], [78.25, 3.9], [80, 3.9], [82.4, 3], [82.45, 2.4], [86.2, 2.3], [86.5, 2.8], [89.5, 2.1]]).map(([z, r]) => [z, r, r * O] as [number, number, number]))
    if (D) faces(3.15).forEach((w) => balustrade(brown, w, 0, w.L, 82.45, 1.3, -0.12, 0.08))
    for (let i = 0; i < 8; i++) { const a = ((i + 0.5) * Math.PI) / 4; ball(gold, X + 2.75 * Math.cos(a), Y + 2.75 * Math.sin(a), 85.1, 0.73, 7) }
    // Three open crowns, one over another.
    const crown = (z: number, r0: number, r1: number, hh: number) => {
      const n = r1 > 2 ? 8 : 6
      turned(green, X, Y, [[z, r0], [z + hh * 0.22, r0 * 1.06], [z + hh * 0.5, r0 * 1.0]], n)
      green.cap(up(ngon(X, Y, r0, n), z + hh * 0.5), true)
      green.cap(up(ngon(X, Y, r0, n), z), false)
      for (let i = 0; i < n; i++) {
        const a = ((i + 0.5) * Math.PI * 2) / n, tx = -Math.sin(a), ty = Math.cos(a), b = r1 * 0.27
        const path: XY[] = D && r1 < 2 ? [[r0, 0.3], [r1, 0.7], [r1 * 0.75, 1], [r1 * 0.2, 0.75]] : D ? [[r0, 0.3], [r1, 0.65], [r1 * 0.88, 1], [r1 * 0.5, 0.95], [r1 * 0.16, 0.72]] : [[r0, 0.3], [r1, 0.75], [r1 * 0.78, 1], [r1 * 0.2, 0.7]]
        const th = r1 * 0.13
        const tube = path.map(([r, k], j) => {
          const p = path[Math.max(0, j - 1)], m = path[Math.min(path.length - 1, j + 1)]
          let dr = m[0] - p[0], dz = (m[1] - p[1]) * hh
          const l = Math.hypot(dr, dz); dr /= l; dz /= l
          const zc = z + k * hh, P2 = (o: number, s: number): V3 => { const rr = r + dz * o; return [X + rr * Math.cos(a) + tx * s, Y + rr * Math.sin(a) + ty * s, zc - dr * o] }
          return [P2(-th, -b), P2(-th, b), P2(th, b), P2(th, -b)]
        })
        for (let j = 0; j < tube.length - 1; j++) for (let k = 0; k < 4; k++) {
          const l = (k + 1) % 4, e = [tube[j][k], tube[j][l], tube[j + 1][l], tube[j + 1][k]]
          const mid = tube[j].map((v, i) => v.map((c, a2) => (c + tube[j + 1][i][a2]) / 8)).reduce((x, y) => [x[0] + y[0], x[1] + y[1], x[2] + y[2]])
          const f = e.reduce((x, y) => [x[0] + y[0] / 4, x[1] + y[1] / 4, x[2] + y[2] / 4], [0, 0, 0])
          face(green, e, [f[0] - mid[0], f[1] - mid[1], f[2] - mid[2]])
        }
      }
    }
    if (D) { crown(89.5, 2.12, 2.6, 3.2); crown(94.9, 0.75, 1.4, 2.3); crown(98.5, 0.6, 1.1, 1.9) }
    else {
      turned(green, X, Y, [[89.5, 2.12], [91.8, 2.65], [92.6, 2.2], [92.2, 0.5]], 8)
      turned(green, X, Y, [[94.8, 0.5], [96.5, 1.5], [97.2, 1.2], [97, 0.3]], 6)
      turned(green, X, Y, [[98.4, 0.4], [99.8, 1.15], [100.4, 0.9], [100.2, 0.25]], 6)
    }
    turned(green, X, Y, D ? [[91, 0.42], [98, 0.3], [103, 0.2], [106, 0.12]] : [[91, 0.42], [106, 0.14]], D ? 6 : 4)
    ball(green, X, Y, 93.6, D ? 0.75 : 0.8); if (D) { ball(green, X, Y, 97.8, 0.42); ball(green, X, Y, 101, 0.4) }
    box(green, X - 0.13, Y - 0.75, X + 0.13, Y + 0.75, 104.7, 105); green.cap(up(rectRing(X - 0.13, Y - 0.75, X + 0.13, Y + 0.75), 104.7), false)
    const vane = new Wall([X, Y - 3], [X, Y + 3])
    vane.solid(green, [[3.1, 101.6], [5, 101.4], [5, 103], [3.1, 103.3]], -0.06, 0.06)
    face(green, [[X - 0.06, Y + 0.1, 101.6], [X - 0.06, Y + 2, 101.4], [X - 0.06, Y + 2, 103], [X - 0.06, Y + 0.1, 103.3]], [-1, 0, 0])
    if (D) vane.solid(green, [[1.5, 102.9], [2.9, 102.3], [2.9, 102.7], [1.5, 103.4]], -0.08, 0.08); if (D) face(green, ([[1.5, 102.9], [2.9, 102.3], [2.9, 102.7], [1.5, 103.4]] as XY[]).map(([u, z]) => vane.at(u, z, -0.08)), [-1, 0, 0])
  }

  // -------------------------------------------------------------- the riding ground's wings
  const AZ = 6.6, TOP = 7.5, SPR = 3.85 // the arcade's cornice, its parapet, the arches' springing
  /** A run of arcade along `w`, n even bays between u0 and u1. */
  function arcade(w: Wall, u0: number, u1: number, n: number, back = false, depth = 0.8) {
    const p = (u1 - u0) / n, hw = Math.min(1.6, p * 0.35)
    if (D && u0 > 0.01) w.rect(stone, 0, u0, B, AZ)
    if (D && u1 < w.L - 0.01) w.rect(stone, u1, w.L, B, AZ)
    for (let i = 0; i < n; i++) {
      const c = u0 + (i + 0.5) * p
      if (D) {
        bay(stone, w, c - p / 2, c + p / 2, c, hw, B, SPR, AZ, depth, granite)
        // Seen from behind through the arches round the corner.
        if (back) { rear(stone, w, c - p / 2, c - hw, B, AZ, -depth); rear(stone, w, c + hw, c + p / 2, B, AZ, -depth); rear(stone, w, c - hw, c + hw, SPR + hw, AZ, -depth) }
      } else w.poly(granite, arched(c, hw, B, SPR, 3), 0.06)
    }
    if (D) { shelf(stone, w, 0, w.L, AZ, TOP, -0.3, 0.22); rear(stone, w, 0, w.L, 6.85, TOP, -0.3) } else { w.rect(stone, 0, w.L, B, TOP); parapet(stone, w, 6.85, TOP) }
  }
  const outerArc: XY[] = [[-104, 85.6], [-112.5, 84.6], [-120.7, 82.2], [-129.3, 77.6], [-136.3, 70.7], [-141.5, 62], [-145.1, 52.9], [-146.4, 42.2]]
  const innerArc: XY[] = [[-104, 60.4], [-106.3, 64.2], [-108.9, 65.8], [-113.6, 66.8], [-119.1, 64.7], [-123.9, 60.9], [-127.8, 55.3], [-130.5, 48.8], [-131.2, 40.6]]
  const frontArc: XY[] = [[-107.1, 59.4], [-109.5, 62], [-112.3, 63], [-115.2, 62.7], [-119.9, 59.2], [-124.1, 54.2], [-126.3, 48.6], [-127.8, 42.9], [-128, 37]]
  for (const s of [1, -1]) {
    const M = (p: XY): XY => [p[0], my(s, p[1])]
    const chain = (pts: XY[], rev = false) => pts.slice(0, -1).map((p, i) => rev ? mk(s, pts[i + 1][0], pts[i + 1][1], p[0], p[1]) : mk(s, p[0], p[1], pts[i + 1][0], pts[i + 1][1]))
    // ---- the hall: Court Theatre on the chapel side, riding school on the other
    const X0 = -104, X1 = -37.7, Y0 = 60.4, Y1 = 85.6, H = 14
    const hall = ring(s, [[X0, Y0], [X1, Y0], [X1, Y1], [X0, Y1]])
    profile(stone, hall, D ? [[B, 0.12], [1, 0.12], [1.1, 0], [H - 0.7, 0], [H - 0.3, 0.45], [H, 0.5]] : [[B, 0], [H - 0.5, 0], [H, 0.5]])
    profile(brown, hall, D ? [[H, 0.6], [15.1, -0.6], [17, -1.7], [19.6, -2.7]] : [[H, 0.6], [15.3, -0.8], [19.6, -2.7]])
    const hb = grow(hall, -2.7), rx0 = -90.6, rx1 = -51.6, yr = my(s, 73)
    {
      const xs = [X0 + 2.7, X1 - 2.7], lo = Math.min(...hb.map((p) => p[1])), hi = Math.max(...hb.map((p) => p[1]))
      const Z = 19.6, R = 25.3
      face(green, [[xs[0], lo, Z], [xs[1], lo, Z], [rx1, yr, R], [rx0, yr, R]], [0, -1, 1]); face(green, [[xs[0], hi, Z], [xs[1], hi, Z], [rx1, yr, R], [rx0, yr, R]], [0, 1, 1])
      face(green, [[xs[0], lo, Z], [xs[0], hi, Z], [rx0, yr, R]], [-1, 0, 1]); face(green, [[xs[1], lo, Z], [xs[1], hi, Z], [rx1, yr, R]], [1, 0, 1])
      for (const x of [-91.4, -51.8]) box(s > 0 ? green : stone, x - 0.85, yr - 0.8, x + 0.85, yr + 0.8, 24.2, 27)
    }
    const hi = mk(s, X0, Y0, X1, Y0), ho = mk(s, X1, Y1, X0, Y1)
    if (D) hi.rect(granite, 0, hi.L, B, 6.9, 0.05) // the walk behind the arches, in shade
    const HX = [-98.9, -94.4, -89.9, -85.4, -80.9, -76.4, -70.8, -65.2, -60.7, -56.2, -51.7, -47.2, -42.7]
    for (const [k, x] of HX.entries()) {
      light(hi, hi.ux(x), 8, 10.9, 0.8, 'flat', 0, 1); hood(stone, hi, hi.ux(x), 11.5, 1.2, 'seg', 0.3)
      light(ho, ho.ux(x), 7.7, 10.9, 0.85, 'flat', 0, 1); hood(stone, ho, ho.ux(x), 11.5, 1.25, 'seg', 0.3)
      if (k === 6) { ho.poly(granite, arched(ho.ux(x), 1.35, B, 3.9), 0.06); if (D) { ho.poly(win, arc(ho.ux(x), 3.95, 1.1, 0, 180, 8), 0.1) } }
      else if (D) light(ho, ho.ux(x), 2.4, s > 0 ? 5.5 : 4.3, 0.85, 'flat', 0.02, 1)
    }
    if (D) {
      ho.box(stone, 0, ho.L, 6.6, 6.9, 0, 0.15)
      for (const x of [-92.2, -83.2, -74.5, -67, -58.5, -49.5]) {
        const u = hi.ux(x), hw = 0.55
        ledge(brown, hi, [[u - hw - 0.2, 15], [u + hw + 0.2, 15], [u + hw + 0.2, 16.9], [u, 17.3], [u - hw - 0.2, 16.9]], -2.2, -0.45)
        hi.rect(win, u - hw, u + hw, 15.4, 16.7, -0.4)
      }
    }
    // Its arcade, fifteen arches, with the terrace on top.
    const af = mk(s, -107.1, 57.1, -34.5, 57.1)
    arcade(af, af.L * 0.008, af.L * 0.992, 15)
    const e0 = mk(s, -107.1, 59.4, -107.1, 57.1); if (D) { e0.rect(stone, 0, e0.L, B, AZ); rear(stone, e0, 0, e0.L, B, AZ, -0.8); shelf(stone, e0, 0, e0.L, AZ, TOP, -0.3, 0.22); rear(stone, e0, 0, e0.L, 6.85, TOP, -0.3) } else { e0.rect(stone, 0, e0.L, B, TOP); parapet(stone, e0, 6.85, TOP) }
    // ---- the wing on towards the palace
    const EX = 13.5
    const sideArc: XY[] = !D ? [[-34.5, 57.1], [-33.6, 63.4], [-28, 66.2]] : [[-34.5, 57.1], [-34.5, 60.6], [-33.4, 63.4], [-31, 65.4], [-28, 66.2]]
    for (const [i, w] of chain(sideArc).entries()) arcade(w, 0, w.L, 1, i < 2)
    const as = mk(s, -28, 66.2, EX, 66.2)
    arcade(as, 0, as.L, 9)
    const upIn: XY[] = [[-37.7, 62], [-36, 66.4], [-33.4, 68.8], [-30.3, 69.8]]
    if (D) for (const w of chain(upIn)) w.rect(stone, 0, w.L, B, 10.6)
    else { const w = mk(s, -37.7, 62, -30.3, 69.8); w.rect(stone, 0, w.L, B, 10.6) }
    const si = mk(s, -30.3, 69.8, EX, 69.8), so = mk(s, EX, Y1 - 0.1, X1, Y1 - 0.1)
    si.rect(stone, 0, si.L, B, 10.6); if (D) si.rect(granite, 0, si.L, B, 6.9, 0.05); so.rect(stone, 0, so.L, B, 10.6)
    for (let i = 0; i < 9; i++) if (D) light(si, si.ux(-26 + 4.5 * i), 8.1, 9.8, 0.75, 'flat', 0, 1)
    for (let i = 0; i < 11; i++) {
      const u = so.ux(-34.2 + 4.45 * i)
      light(so, u, 7.5, 9.7, 0.8, 'flat', 0, 1)
      if (i === 5) so.poly(granite, arched(u, 1.1, B, 4), 0.06); else if (D) light(so, u, 3.7, 5.1, 0.8, 'flat', 0, 0)
    }
    // Low gabled roof.
    {
      const P = (x: number, Y: number, z: number): V3 => [x, my(s, Y), z], ym = 77.6
      face(green, [P(-37.7, Y1 + 0.35, 10.6), P(EX, Y1 + 0.35, 10.6), P(EX, ym, 13.5), P(-37.7, ym, 13.5)], [0, s, 1.2])
      face(green, [P(-30.3, 69.4, 10.6), P(EX, 69.4, 10.6), P(EX, ym, 13.5), P(-37.7, ym, 13.5), P(-37.7, 62, 10.6)].slice(0, 4), [0, -s, 1.2])
      face(green, [P(-37.7, 61.8, 10.6), P(-30.3, 69.4, 10.6), P(-37.7, ym, 13.5)], [1, -s, 2])
      face(stone, [P(EX, 69.4, 10.6), P(EX, Y1 + 0.35, 10.6), P(EX, ym, 13.5)], [1, 0, 0])
      if (D) { so.box(stone, 0, so.L, 10.2, 10.6, 0, 0.35); si.box(stone, 0, si.L, 10.2, 10.6, 0, 0.35); so.box(stone, 0, so.L, 6.6, 6.9, 0, 0.14) }
      // Terraces over the arcades.
      face(stone, [P(-107.1, 57.1, 6.9), P(-34.5, 57.1, 6.9), P(-34.5, 60.4, 6.9), P(-107.1, 60.4, 6.9)], [0, 0, 1])
      const tf = sideArc.slice(1), tb: XY[] = D ? [[-37.7, 60.6], upIn[1], upIn[2], [-28, 69.8]] : [[-37.7, 60.6], [-28, 69.8]]
      if (!D) face(stone, [P(-34.5, 57.1, 6.9), P(-33.6, 63.4, 6.9), P(-37.7, 60.6, 6.9)], [0, 0, 1])
      for (let i = 0; i < tf.length - 1; i++) face(stone, [P(tf[i][0], tf[i][1], 6.9), P(tf[i + 1][0], tf[i + 1][1], 6.9), P(tb[i + 1][0], tb[i + 1][1], 6.9), P(tb[i][0], tb[i][1], 6.9)], [0, 0, 1])
      face(stone, [P(-28, 66.2, 6.9), P(EX, 66.2, 6.9), P(EX, 69.8, 6.9), P(-28, 69.8, 6.9)], [0, 0, 1])
      for (const x of [-29.9, -20, 3.4]) if (s > 0 || x > 0) box(stone, x - 0.55, my(s, 77.7) - 0.7, x + 0.55, my(s, 77.7) + 0.7, 12.8, 15.4)
    }
    // ---- the quadrant
    const no = D ? 13 : 9, ni = D ? 8 : 6, OA = resample(outerArc, no), IA = resample(innerArc, ni), FA = resample(frontArc, ni)
    for (const [i, w] of chain(OA).entries()) {
      w.rect(stone, 0, w.L, B, 10.6)
      const u = w.L / 2
      light(w, u, 7.2, 9.6, 0.8, 'flat', 0, 1)
      if (i === (D ? 7 : 5)) { w.poly(granite, arched(u, 1.35, B, 4.3), 0.06); if (D) w.poly(win, arc(u, 4.35, 1.1, 0, 180, 8), 0.1) } else if (D) light(w, u, 3.8, 5.2, 0.8, 'flat', 0, 0)
      if (D) {
        // The string course runs on round the bend, so its pieces need no ends.
        w.rect(stone, 0, w.L, 6.5, 6.8, 0.14)
        for (const [z, o] of [[6.5, -1], [6.8, 1]]) face(stone, [w.at(0, z), w.at(w.L, z), w.at(w.L, z, 0.14), w.at(0, z, 0.14)], [0, 0, o])
        w.box(stone, 0, w.L, 10.2, 10.6, 0, 0.4)
      }
    }
    for (const w of chain(IA, true)) {
      w.rect(stone, 0, w.L, B, 10.6)
      if (D) w.rect(granite, 0, w.L, B, 6.9, 0.05)
      if (D) light(w, w.L / 2, 7.9, 9.8, 0.75, 'flat', 0, 1)
      if (D) w.box(stone, 0, w.L, 10.2, 10.6, 0, 0.35)
    }
    for (const [i, w] of chain(FA, true).entries()) arcade(w, 0, w.L, 1, i < 2 || i > ni - 3)
    for (let i = 0; i < ni; i++) face(stone, [FA[i], FA[i + 1], IA[i + 1], IA[i]].map((p) => at(M(p), 6.9)), [0, 0, 1])
    {
      const n = D ? 13 : 6, a = resample(outerArc, n), b = resample(innerArc, n)
      const g = (p: XY, c: XY, d: number): XY => { const l = Math.hypot(p[0] - c[0], p[1] - c[1]); return [p[0] + ((p[0] - c[0]) * d) / l, p[1] + ((p[1] - c[1]) * d) / l] }
      const m = a.map((p, i) => [(p[0] + b[i][0]) / 2, (p[1] + b[i][1]) / 2] as XY)
      m[n] = [m[n][0] + 0.2, m[n][1] + (D ? 3.5 : 5.5)]
      for (let i = 0; i < n; i++) {
        face(green, [at(M(g(a[i], b[i], 0.4)), 10.6), at(M(g(a[i + 1], b[i + 1], 0.4)), 10.6), at(M(m[i + 1]), 13.4), at(M(m[i]), 13.4)], [0, 0, 1])
        face(green, [at(M(g(b[i], a[i], 0.35)), 10.6), at(M(g(b[i + 1], a[i + 1], 0.35)), 10.6), at(M(m[i + 1]), 13.4), at(M(m[i]), 13.4)], [0, 0, 1])
      }
      face(green, [at(M(g(a[n], b[n], 0.4)), 10.6), at(M(g(b[n], a[n], 0.35)), 10.6), at(M(m[n]), 13.4)], [0, -s, 1])
      const w = mk(s, -146.4, 42.2, -131.2, 40.6)
      w.rect(stone, 0, w.L, B, 10.6)
      for (const u of [11.6, 13.6]) if (D) light(w, u - 0.6, 8, 9.8, 0.7)
      const c = M([-112.4 + (s < 0 ? -1.8 : 0), 75.2])
      box(stone, c[0] - 0.6, c[1] - 0.7, c[0] + 0.6, c[1] + 0.7, 12.8, 15.4)
      if (s < 0) { const c2 = M([-136.2, 55.4]); box(stone, c2[0] - 0.7, c2[1] - 0.6, c2[0] + 0.7, c2[1] + 0.6, 12.8, 15.4) }
    }
    // ---- the low gallery along the canal
    const cw = mk(s, -151.1, 42.2, -151.1, 10.8)
    cw.rect(stone, 0, cw.L, B, 7.7); parapet(stone, cw, 6.95, 7.7)
    for (let i = 0; i < 7; i++) {
      const u = cw.uy(my(s, 39.8 - 4.1 * i))
      light(cw, u, 2.3, 5.5, 0.92)
      if (D) { shelf(stone, cw, u - 1.3, u + 1.3, 5.8, 6.05, 0, 0.2); if (i < 6) cw.box(stone, u + (s > 0 ? 1 : -1) * 2.05 - 0.4, u + (s > 0 ? 1 : -1) * 2.05 + 0.4, 1, 6.3, 0, 0.12) }
    }
    if (D) { cw.box(stone, 0, cw.L, 6.4, 6.8, 0, 0.35); shelf(stone, cw, 0, cw.L, B, 1, 0, 0.14) }
    const cn = mk(s, -146.4, 42.2, -151.1, 42.2); cn.rect(stone, 0, 4.7, B, 7.7); parapet(stone, cn, 6.95, 7.7)
    const ag = mk(s, -136.2, 14, -136.2, 37)
    arcade(ag, 0, ag.L, 5); if (D) rear(stone, ag, s > 0 ? ag.L - 0.7 : 0, s > 0 ? ag.L : 0.7, B, AZ, -0.8) // the corner pier
    const ar = mk(s, -136.2, 37, -128, 37); arcade(ar, ar.ux(-134.8), ar.ux(-129.6) < ar.ux(-134.8) ? ar.ux(-134.8) + 0.001 : ar.ux(-129.6), 1, true)
    if (D) for (const [a, b] of [[-136.2, -134.8], [-129.6, -128]]) rear(stone, ar, ar.ux(a), ar.ux(b), B, AZ, -0.8)
    const ab = mk(s, -144.9, 13, -136.2, 14); arcade(ab, ab.L - (s > 0 ? 5 : ab.L), s > 0 ? ab.L : 5, 1, true)
    const bg = mk(s, -140.6, 14, -140.6, 41); bg.rect(D ? granite : stone, 0, bg.L, B, 7)
    for (const w of [mk(s, -145, 10.8, -144.9, 13)]) { w.rect(stone, 0, w.L, B, 7.5); parapet(stone, w, 6.95, 7.5) }
    face(stone, [[-151.1, 10.8], [-145, 10.8], [-144.9, 13], [-136.2, 14], [-136.2, 37], [-128, 37], [-131.2, 41], [-151.1, 42.2]].slice(0, 2).concat([[-144.9, 13], [-144.9, 42.2], [-151.1, 42.2]]).map((p) => at(M(p as XY), 7)), [0, 0, 1])
    face(stone, ([[-144.9, 13], [-136.2, 14], [-136.2, 41.5], [-144.9, 42]] as XY[]).map((p) => at(M(p), 7)), [0, 0, 1])
    face(stone, ([[-136.2, 37], [-128, 37], [-131.2, 41], [-136.2, 41.4]] as XY[]).map((p) => at(M(p), 7)), [0, 0, 1])
    // Its low copper roof behind the parapet.
    {
      const r = ring(s, [[-150.3, 14.6], [-140.7, 14.6], [-140.7, 40], [-150.3, 40]]), lo = Math.min(...r.map((p) => p[1])), hiY = Math.max(...r.map((p) => p[1]))
      const Z = 7.15, R = 8.3
      face(green, [[-150.3, lo, Z], [-150.3, hiY, Z], [-145.5, hiY - 4, R], [-145.5, lo + 4, R]], [-1, 0, 2]); face(green, [[-140.7, lo, Z], [-140.7, hiY, Z], [-145.5, hiY - 4, R], [-145.5, lo + 4, R]], [1, 0, 2])
      face(green, [[-150.3, lo, Z], [-140.7, lo, Z], [-145.5, lo + 4, R]], [0, -1, 2]); face(green, [[-150.3, hiY, Z], [-140.7, hiY, Z], [-145.5, hiY - 4, R]], [0, 1, 2])
    }
    // ---- the Marble Bridge pavilion
    const pv = ring(s, [[-151.2, 4.4], [-145, 4.4], [-145, 10.8], [-151.2, 10.8]]), px = -148.1, py = my(s, 7.6)
    const pwalls = [mk(s, -145, 4.4, -145, 10.8), mk(s, -151.2, 10.8, -151.2, 4.4)]
    for (const [i, w] of pwalls.entries()) {
      if (D) bay(stone, w, 0, w.L, w.L / 2, 1.15, B, 3.5, 6.4, i ? 0 : 6.2)
      else { w.rect(stone, 0, w.L, B, 6.4); w.poly(granite, arched(w.L / 2, 1.15, B, 3.5, 5), 0.06) }
      if (D) for (const m of [-2.35, 2.35]) w.box(stone, w.L / 2 + m - 0.5, w.L / 2 + m + 0.5, 1.1, 6.1, 0, 0.16)
      if (D) w.solid(stone, [[w.L / 2 - 0.7, 4.85], [w.L / 2 + 0.7, 4.85], [w.L / 2 + 0.3, 5.7], [w.L / 2 - 0.3, 5.7]], 0, 0.25)
    }
    for (const w of [mk(s, -151.2, 4.4, -145, 4.4), mk(s, -145, 10.8, -151.2, 10.8)]) w.rect(stone, 0, w.L, B, 6.4)
    profile(stone, pv, D ? [[6.2, 0], [6.35, 0.15], [6.6, 0.4], [6.85, 0.45], [6.9, 0.05], [7.7, 0.05], [7.75, -0.35], [8.2, -1.1], [8.8, -1.6], [9.4, -1.9]] : [[6.3, 0], [6.8, 0.4], [6.85, 0], [7.7, 0], [8.3, -1.2], [9.4, -1.9]], true)
    // Reclining and seated figures round a cartouche, under a gilt crown.
    if (D) {
      for (const f of [-1, 1]) {
        turned(granite, px + f * 1.2, py + 1.1, [[9, 0.55], [9.9, 0.4], [10.5, 0.4], [10.7, 0.2], [11.15, 0]], 5)
        turned(granite, px + f * 1.2, py - 1.1, [[9, 0.55], [9.9, 0.4], [10.5, 0.4], [10.7, 0.2], [11.15, 0]], 5)
        for (const g of [-1, 1]) box(granite, px + f * 1.75 - 0.35, py + g * 1.75 - 0.35, px + f * 1.75 + 0.35, py + g * 1.75 + 0.35, 8.2, 8.9)
      }
      turned(granite, px, py, [[8.2, 2.1], [9.4, 1.6], [10.9, 1.05], [11.5, 0.4]], 6)
    } else turned(granite, px, py, [[8.4, 2], [11.5, 0.5]], 5)
    turned(gold, px, py, D ? [[11.4, 0.4], [11.8, 0.6], [12.1, 0.42], [12.4, 0]] : [[11.4, 0.7], [12.4, 0]], D ? 8 : 5)
  }

  // -------------------------------------------------------------- the links
  /** The arched link either side of the front: C. F. Hansen's pale fronts, five bays, an arch, five bays. */
  function link(y0: number, y1: number, roofPart: Part) {
    const x0 = 108.6, x1 = 121.9, c = (y0 + y1) / 2, P = 13.4
    for (const [i, w] of [new Wall([x1, y0], [x1, y1]), new Wall([x0, y1], [x0, y0])].entries()) {
      const u = w.uy(c)
      if (D) bay(stone, w, 0, w.L, u, 2.2, B, 6.5, P, i ? 0 : x1 - x0, stone, 10)
      else { w.rect(stone, 0, w.L, B, P); w.poly(granite, arched(u, 2.2, B, 6.5, 6), 0.06) }
      if (D) light(w, u, 10.8, 12.1, 0.85)
      for (const t of [-1, 1]) for (let k = 0; k < 5; k++) {
        const v = u + t * (4.4 + 3.42 * k)
        if (D || !i) light(w, v, 4.6, 8.1, 0.85, 'flat', 0, 1)
        if (D) { light(w, v, 10.8, 12.1, 0.85, 'flat', 0, 0); w.rect(win, v - 0.7, v + 0.7, 0.8, 1.6, 0.05) }
              }
      if (D) { w.box(stone, 0, w.L, 9.7, 10, 0, 0.12); w.box(stone, 0, w.L, 12.8, 13.2, 0, 0.4) }
      if (D) { w.box(stone, 0, w.L, 13.2, 14.1, -0.4, 0.15); rear(stone, w, 0, w.L, 13.4, 14.1, -0.4); rear(stone, w, u - 5, u + 5, 14.1, 14.6, -0.4) } else w.rect(granite, 0, w.L, 12.8, 13.3, 0.08)
      if (D) w.box(stone, u - 5, u + 5, 14.1, 14.6, -0.4, 0.15)
    }
    const xm = (x0 + x1) / 2, ov = D ? -0.3 : 0.2, ez = D ? 13.6 : 13.4
    face(roofPart, [[x1 + ov, y0, ez], [x1 + ov, y1, ez], [xm, y1, 16.2], [xm, y0, 16.2]], [1, 0, 2])
    face(roofPart, [[x0 - ov, y0, ez], [x0 - ov, y1, ez], [xm, y1, 16.2], [xm, y0, 16.2]], [-1, 0, 2])
    if (y0 < 0) face(stone, [[x0, y0, 13.4], [x1, y0, 13.4], [x1 - 0.3, y0, 14.1], [xm, y0, 16.2], [x0 + 0.3, y0, 14.1]], [0, -1, 0])
    if (y0 < 0) face(stone, [[x0, y0, B], [x1, y0, B], [x1, y0, 13.4], [x0, y0, 13.4]], [0, -1, 0])
    if (D) for (const t of [-1, 1]) box(brown, xm - 0.6, c + t * 12 - 0.8, xm + 0.6, c + t * 12 + 0.8, 15, 17.2)
  }
  link(-95.75, -56.1, granite)
  link(59.35, 100.2, green)

  // The arched link to the National Archives, on the library side.
  {
    const x0 = 12.6, x1 = 21.4, y0 = -95.8, y1 = -56.1, Z = 13.5
    const e = new Wall([x1, y0], [x1, y1]), w = new Wall([x0, y1], [x0, y0])
    const cuts = [-84.4, -77.5, -70.6, -63.7]
    if (D) {
      e.rect(stone, 0, e.uy(-87.85), B, Z)
      for (const [i, y] of cuts.entries()) bay(stone, e, e.uy(y) - 3.45, i === 3 ? e.L : e.uy(y) + 3.45, e.uy(y), 2.1, B, 8, Z, i === 3 ? x1 - x0 : 3, stone, 10)
      for (const y of cuts.slice(0, 3)) e.poly(granite, arched(e.uy(y), 2.1, B, 8, 10), -2.98)
      bay(stone, w, 0, 11, w.uy(-63.7), 2.1, B, 8, Z, 0, stone, 10); w.rect(stone, 11, w.L, B, Z)
    } else { e.rect(stone, 0, e.L, B, Z); w.rect(stone, 0, w.L, B, Z); for (const y of cuts) e.poly(granite, arched(e.uy(y), 2.1, B, 8, 5), 0.06); w.poly(granite, arched(w.uy(-63.7), 2.1, B, 8, 5), 0.06) }
    for (const y of cuts) light(e, e.uy(y), 11.1, 12.2, 0.75)
    new Wall([x0, y0], [x1, y0]).rect(stone, 0, x1 - x0, B, Z)
    granite.cap(up(rectRing(x0, y0, x1, y1), Z), true)
    if (D) for (const v of [e, w]) { v.box(stone, 0, v.L, 12.7, Z + 0.4, -0.4, 0.25); rear(stone, v, 0, v.L, Z, Z + 0.4, -0.4) }
  }
  // Chapel side: the link and the Supreme Court's temple-fronted entrance.
  {
    box(stone, 13.4, 59.3, 25.8, 71.5, B, 14, false)
    granite.cap(up(rectRing(13.4, 59.3, 25.8, 71.5), 14), true)
    const e = new Wall([25.8, 59.3], [25.8, 71.2]), w = new Wall([13.4, 68], [13.4, 59.3])
    for (const v of [e, w]) {
      for (const f of v === e ? [0.2, 0.5, 0.8] : [0.3, 0.7]) { light(v, v.L * f, 5.1, 8.6, 0.85); light(v, v.L * f, 10, 12.2, 0.8); if (D && v === e) light(v, v.L * f, 0.7, 1.7, 0.8) }
      if (D) { v.box(stone, 0, v.L, 9.2, 9.5, 0, 0.12); v.box(stone, 0, v.L, 13, 13.4, 0, 0.35) }
    }
    const blk = rectRing(13.5, 71.1, 29, 87)
    profile(stone, blk, [[B, 0], [14.1, 0], [14.6, 0.5], [15, 0.5]])
    face(granite, up(grow(blk, 0.5), 15), [0, 0, 1])
    const f = new Wall([29, 73.7], [29, 85.3]), c = f.L / 2
    shelf(granite, f, c - 5.6, c + 5.6, B, 2, 0, 2)
    f.box(stone, c - 5.6, c - 2.2, 2, 12, 0, 1); f.box(stone, c + 2.2, c + 5.6, 2, 12, 0, 1)
    f.box(stone, c - 5.8, c + 5.8, 12, 13.4, 0, 1.9)
    f.solid(stone, [[c - 6, 13.4], [c + 6, 13.4], [c, 15.4]], 0, 2.1)
    f.poly(brown, arched(c, 2, 2, 8.6, D ? 10 : 4), 0.1)
    f.poly(win, arc(c, 8.7, D ? 1.6 : 1.8, 0, 180, D ? 10 : 4), 0.16)
    for (const k of [-4.7, -2.9, 2.9, 4.7]) turned(stone, 30.5, f.at(c + k, 0)[1], D ? [[2, 0.55], [2.3, 0.5], [11.2, 0.42], [11.4, 0.6], [12, 0.6]] : [[2, 0.5], [12, 0.45]], D ? 10 : 6, true)
    if (D) for (let i = 0; i < 3; i++) shelf(granite, f, c - 3.4, c + 3.4, B, 1.4 - i * 0.52, 2, 2.5 + i * 0.6)
    else shelf(granite, f, c - 3.4, c + 3.4, B, 1, 2, 3.4)
  }

  // -------------------------------------------------------------- the Palace Chapel
  {
    const x0 = 65.5, x1 = 127.8, y0 = 100, y1 = 128.4, H = 20.4, body = rectRing(x0, y0, x1, y1), XC = 98.7
    profile(stone, body, D ? [[B, 0.15], [1.2, 0.15], [1.3, 0], [18.4, 0], [18.6, 0.18], [19.4, 0.18], [H, 0.5], [20.7, 1], [21.3, 1.05]] : [[B, 0], [19.4, 0], [20.7, 1], [21.3, 1.05]])
    const [S, E, N, W] = [new Wall([x0, y0], [x1, y0]), new Wall([x1, y0], [x1, y1]), new Wall([x1, y1], [x0, y1]), new Wall([x0, y1], [x0, y0])]
    // The Greek-key course between the storeys.
    for (const w of [S, E, N, W]) { if (D) w.box(stone, 0, w.L, 13.3, 14, 0, 0.16); w.rect(granite, 0, w.L, 13.35, 13.75, D ? 0.2 : 0.05) }
    for (const w of [S, N]) {
      const u = (o: number) => w.ux(XC + o)
      for (const o of [-27.8, -23.6, -19.4, -14.1, -9.4, 9.4, 14.1, 19.4, 23.5, 27.4]) { light(w, u(o), 15.4, 18.6 - 0.2, 0.9); hood(stone, w, u(o), 18.5, 1.2, 'bar', 0.3) }
      w.poly(stone, arc(u(0), 14.5, 3.5, 0, 180, D ? 12 : 6), 0.06); w.poly(win, arc(u(0), 14.6, 3.1, 0, 180, D ? 12 : 6), 0.1)
      if (D) for (const k of [-1.5, 0, 1.5]) w.rect(stone, u(0) + k - 0.08, u(0) + k + 0.08, 14.6, 14.6 + Math.sqrt(3.1 ** 2 - k * k) - 0.05, 0.14)
      if (D) w.rect(stone, u(0) - 2.8, u(0) + 2.8, 15.85, 16, 0.14)
      const low = w === N ? [-27.8, -23.6, -19.4, -12.4, -4.1, 0, 4.1, 12.4, 19.4, 23.5, 27.4] : [-27.8, -23.6, -19.4, -13, -8, -3, 2, 7, 27.4]
      for (const o of low) { light(w, u(o), 4.3, 7.8, 0.95); hood(stone, w, u(o), 8.4, 1.35, Math.abs(o) > 12 && Math.abs(o) < 13.5 ? 'gable' : 'bar', 0.35) }
    }
    for (const f of [0.22, 0.5, 0.78]) { light(W, W.L * f, 15.4, 18.4, 0.9); if (D) light(W, W.L * f, 10.6, 11.8, 0.8) }
    light(W, W.L * 0.78, 4.3, 7.8, 0.95)
    W.poly(granite, arched(W.L * 0.3, 1, B, 4.2), 0.06); hood(stone, W, W.L * 0.3, 7.4, 1.8, 'gable', 0.6)
    // Hipped roof, lead grey, and the dome on its drum.
    const o = 1.05, Z = 21.3, R = 23.9, ym = (y0 + y1) / 2, rx: XY = [79.5, 113.8]
    face(granite, [[x0 - o, y0 - o, Z], [x1 + o, y0 - o, Z], [rx[1], ym, R], [rx[0], ym, R]], [0, -1, 5]); face(granite, [[x0 - o, y1 + o, Z], [x1 + o, y1 + o, Z], [rx[1], ym, R], [rx[0], ym, R]], [0, 1, 5])
    face(granite, [[x0 - o, y0 - o, Z], [x0 - o, y1 + o, Z], [rx[0], ym, R]], [-1, 0, 5]); face(granite, [[x1 + o, y0 - o, Z], [x1 + o, y1 + o, Z], [rx[1], ym, R]], [1, 0, 5])
    const n = D ? 20 : 12, dx = 99.7, dy = 115.4
    turned(stone, dx, dy, [[21.4, 10.6], [26, 10.6]], n, true)
    turned(brown, dx, dy, D ? [[25.9, 10.7], [26.4, 11.5], [26.9, 11.4], [27, 10.4]] : [[25.9, 10.7], [26.6, 11.5], [27, 10.2]], n)
    turned(brown, dx, dy, (D ? [0, 18, 36, 54, 70, 82] : [0, 30, 58, 82]).map((a) => { const r = (a * Math.PI) / 180; return [26.9 + 5 * Math.sin(r) + 0.0, 10.45 * Math.cos(r)] as XY }), n, true)
    turned(green, dx, dy, [[31.8, 1.7], [32.6, 0]], D ? 12 : 6)
    // The Ionic portico on the square.
    const c = E.uy(114.4)
    shelf(stone, E, c - 7.4, c + 7.4, B, 0.9, 0, 5.2)
    if (D) for (let i = 0; i < 3; i++) shelf(granite, E, c - 7.9 - 0.4 * i, c + 7.9 + 0.4 * i, B, 0.6 - 0.25 * i, 0, 5.6 + 0.4 * i)
    else shelf(granite, E, c - 8.4, c + 8.4, B, 0.4, 0, 6.2)
    for (const k of [-6.5, -2.3, 2.3, 6.5]) {
      const p = E.at(c + k, 0, 4.1)
      turned(stone, p[0], p[1], D ? [[0.9, 0.95], [1.25, 0.85], [1.4, 0.78], [6, 0.74], [10, 0.64]] : [[0.9, 0.85], [10, 0.7]], D ? 8 : 5, true)
      if (D) box(stone, p[0] - 0.8, p[1] - 1, p[0] + 0.8, p[1] + 1, 10, 10.7)
    }
    E.box(stone, c - 7.3, c + 7.3, D ? 10.7 : 10, 12.4, 0, 5); stone.quad(E.at(c - 7.3, 10.5, 0), E.at(c - 7.3, 10.5, 5), E.at(c + 7.3, 10.5, 5), E.at(c + 7.3, 10.5, 0))
    const ap = 15.7
    E.solid(stone, [[c - 7.8, 12.4], [c + 7.8, 12.4], [c, ap]], 0, 5.3, granite)
    if (D) E.box(stone, c - 7.8, c + 7.8, 12.3, 12.75, 4.9, 5.7)
    E.rect(brown, c - 1.3, c + 1.3, 0.9, 6.4, 0.08)
    if (D) { E.box(stone, c - 1.9, c - 1.3, 0.9, 6.9, 0, 0.3); E.box(stone, c + 1.3, c + 1.9, 0.9, 6.9, 0, 0.3); E.box(stone, c - 2.2, c + 2.2, 6.9, 7.4, 0, 0.6); E.poly(win, arc(c, 8.5, 1, 0, 180, 8), 0.08); for (const k of [-4.4, 4.4]) E.poly(granite, arched(c + k, 0.7, 1.6, 4.2), 0.06) }
  }

  // Stand everything on the lowest ground.
  for (const p of [granite, stone, brown, green, gold, win]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += G

  // Floodlit at night: the tower, most of all its upper stages, and the front, faintly.
  const wash = (p: V3, n: V3) => {
    const z = p[2] - G, r = Math.hypot(p[0] - 102.35, p[1] - CY), side = n[2] > 0.7 ? 0.3 : 1
    if (r < 15 && z > 42) return 0.7 * side
    if (p[0] > 126 && z < 26.5 && p[1] < 61 && p[1] > -58) return (0.5 - 0.012 * z) * side
    return 0
  }
  const file = D ? 'copenhagen-christiansborg.detail' : 'copenhagen-christiansborg'
  ship('Christiansborg Palace', file, [
    { part: granite, material: { ...finish('christiansborg-granite', 0x9c8e7c), floodlight: wash } },
    { part: stone, material: PALETTE.stone },
    { part: brown, material: { ...finish('christiansborg-copper', 0x6e574d), floodlight: wash } },
    { part: green, material: { ...finish('christiansborg-verdigris', 0x86b8a0), floodlight: wash } },
    { part: gold, material: { ...finish('christiansborg-gilt', 0xe0b040), floodlight: wash } },
    { part: win, material: { ...PALETTE.window, color: D ? 0x7b8fa0 : 0x9fb1be } },
  ], { bearing: 327.2, osm: 'way/25992657', height: 106 }, D ? 40000 : 8000, D ? 1_500_000 : 256_000)
}
/** A regular polygon in a wall's own (u, z). */
function ngonAt(u: number, z: number, r: number, n: number): XY[] {
  return Array.from({ length: n }, (_, i) => { const a = ((i + 0.5) * 2 * Math.PI) / n; return [u + r * 0.85 * Math.cos(a), z + r * Math.sin(a)] })
}

if (import.meta.main) { build(false); build(true) }
