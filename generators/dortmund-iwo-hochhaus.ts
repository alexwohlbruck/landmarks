/**
 * IWO-Hochhaus, Dortmund (1964-66, Gustav Schulze; mirrored curtain wall of the
 * 1990s): an office slab on Königswall 16. Low and detail models.
 *
 * Frame: x east, y north, z up, metres; bearing 348. Origin 7.462161 E
 * 51.516866 N, the middle of the four corners of way/23718377. Heights are
 * given above sea level and lowered by DATUM (80.28 m, the lowest point of the
 * map's terrain under the footprint; the real street is at 81.3 to 82.5 m).
 *
 * Sources
 *  - OpenStreetMap, ODbL: way/23718377.
 *  - Geobasis NRW, dl-de/zero-2-0: DOM and DGM (1 m), true orthophoto, LoD2.
 *    https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - German Wikipedia, "IWO-Hochhaus": about 66 m, 19 floors, architect, dates.
 *    https://de.wikipedia.org/wiki/IWO-Hochhaus
 *  - Wikimedia Commons photos:
 *  - Dortmund IWO Hochhaus IMGP8248.jpg — Smial, CC BY-SA 2.0 de, 20 May 2007 (origina
 *    https://commons.wikimedia.org/wiki/File:Dortmund_IWO_Hochhaus_IMGP8248.jpg
 *  - Iwo hochhaus.jpg — Thorsten Bachner, Public domain, 2006-09
 *    https://commons.wikimedia.org/wiki/File:Iwo_hochhaus.jpg
 *  - IWO-Hochhaus by night.jpg — Sven2512, CC BY-SA 2.0 de, 2007-01-08
 *    https://commons.wikimedia.org/wiki/File:IWO-Hochhaus_by_night.jpg
 *  - Dortmund - Max-Von-Der-Grün-Platz.jpg — Fred Romero, CC BY 2.0, Taken on 21 August 2
 *    https://commons.wikimedia.org/wiki/File:Dortmund_-_Max-Von-Der-Gr%C3%BCn-Platz.jpg
 *  - NRW, Dortmund, Altstadt - St. Reinoldi 10.jpg — Островский Александр, Киев, CC BY-SA 3.0, 2009-09-19
 *    https://commons.wikimedia.org/wiki/File:NRW,_Dortmund,_Altstadt_-_St._Reinoldi_10.jpg
 *  - Platz der Deutschen Einheit.jpg — Lucas Kaufmann, CC BY-SA 4.0, 2016-04-26 16:45:26
 *    https://commons.wikimedia.org/wiki/File:Platz_der_Deutschen_Einheit.jpg
 *  - Max-von-der-Grün-Platz in Dortmund.jpg — MOs810, CC BY 4.0, 2025-09-16 08:39:23
 *    https://commons.wikimedia.org/wiki/File:Max-von-der-Gr%C3%BCn-Platz_in_Dortmund.jpg
 *  - RWE-IMG 2333.JPG — Mathias Bigge, CC BY-SA 3.0, 2007
 *    https://commons.wikimedia.org/wiki/File:RWE-IMG_2333.JPG
 *  - RWE-IMG 2334.JPG — Mathias Bigge, CC BY-SA 2.5, 2007
 *    https://commons.wikimedia.org/wiki/File:RWE-IMG_2334.JPG
 *
 * Measured: plan, 18.9 by 24.4 m, with a stone core between two slots on both
 *    ends (north from OSM and LoD2; south from LoD2, OSM draws only its western
 *    slot). The slots are 0.85 m deep in plan on the north side and up to 1.9 m
 *    on the south; the photos show open balconies behind that line, so both
 *    ends get a balcony line at 0.85 m and a dark back at 1.9 m. Parapet 144.8 m, roof 143.8, plant house 150.2, lower
 *    plant 146.7, chillers 146.5. That is 63.5 m to the parapet and 68.9 m to
 *    the plant house over the western street; the published "about 66 m" and
 *    the 66 m in OSM lie between the two.
 * Counted: five bays of three panes on the long sides, three panes in each
 *    end bay, 17 storeys over the arcade (night photo, one light a storey).
 * Fitted: soffit of the arcade at 89.0 m from the granite joints in the 2007
 *    photos and from the square panes, two rows to a storey (about 0.5 m).
 * Estimated: glazing and doors in the arcade (the middle bay is the lit one in
 *    the night photo), its depth of 1.4 m, that it turns the corner to the north
 *    bays (the 2007 photos only prove the west side), slabs and railings in the slots,
 *    size of the profiles, aerials and dishes, windows in the south base.
 * Not seen in any photo: the south base, and the east side below the roof of
 *    Freistuhl 17, which stands against it and is left to the map.
 * Sign: SIGNAL IDUNA with a blue disc on the west side of the plant house, as
 *    in photos of 2016-04-26 and 2025-09-16. The logo inside the disc is not
 *    drawn. The sign on the east side is only in a photo of 2009: left out, as
 *    are the car-hire signs of 2007 and the light strips of the 2007 night photo.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Pen, strokes } from './lettering'
import { type XY, type Face, at, bar, block, box, face, flat, grow, panel, poly } from './dortmund-opernhaus'
import { writeFileSync } from 'node:fs'

const DATUM = 80.28
const Z = (asl: number) => asl - DATUM

// ===== Plan: a rectangle with two slots beside a stone core on both ends =====
const X = 9.25, Y = 12, SLOT = 1.9, CORE = 0.35, ARCADE = 1.4
const A0 = -3.85, A1 = -2.45, B0 = 2.25, B1 = 3.65
/** Walls anticlockwise from the south-west corner; `w` and `n` set back the west side and the north bays. */
const outline = (w: number, n: number): XY[] => [
  [-X + w, -Y], [A0, -Y], [A0, -Y + SLOT], [A1, -Y + SLOT], [A1, -Y + CORE], [B0, -Y + CORE], [B0, -Y + SLOT], [B1, -Y + SLOT], [B1, -Y], [X, -Y],
  [X, Y - n], [B1, Y - n], [B1, Y - SLOT], [B0, Y - SLOT], [B0, Y - CORE], [A1, Y - CORE], [A1, Y - SLOT], [A0, Y - SLOT], [A0, Y - n], [-X + w, Y - n],
]
const BAYS = [0, 8, 9, 10, 18, 19], BACKS = [2, 6, 12, 16] // edges with glass, and the backs of the slots

const SLAB = 0.85 // the balcony line, behind the bays
const CHEEKS: Record<number, [number, boolean]> = { 1: [SLAB, true], 11: [SLAB, true], 5: [SLAB - CORE, true], 15: [SLAB - CORE, true], 3: [SLOT - SLAB, false], 13: [SLOT - SLAB, false], 7: [SLOT - SLAB, false], 17: [SLOT - SLAB, false] }

// ===== Heights ================================================================
const SOFFIT = Z(89), TOP = Z(144.5), PARAPET = Z(144.8), DECK = Z(143.8)
const STOREYS = 17, PITCH = (TOP - SOFFIT) / STOREYS
const NEXT = Z(93.9) // roof of the neighbour against the east side

export function build(detail: boolean) {
  const stone = new Part(), window = new Part(), frame = new Part(), roof = new Part(), trim = new Part(), blue = new Part()
  const up = outline(0, 0), low = outline(ARCADE, ARCADE), N = up.length, edge = (p: XY[], i: number) => face(p[i], p[(i + 1) % N])

  // ----- the closed body: shaft, soffit, base -----
  for (let i = 0; i < N; i++) {
    const F = edge(up, i), G = edge(low, i), glass = BAYS.includes(i)
    if (i === 9) { panel(stone, F, { s0: 0, s1: F.L, z0: SOFFIT, z1: NEXT }, 0); panel(window, F, { s0: 0, s1: F.L, z0: NEXT, z1: PARAPET }, 0) }
    // the slots: stone as far as the balcony line, dark behind it
    else if (CHEEKS[i]) { const [cut, first] = CHEEKS[i]; panel(first ? stone : frame, F, { s0: 0, s1: cut, z0: SOFFIT, z1: PARAPET }, 0); panel(first ? frame : stone, F, { s0: cut, s1: F.L, z0: SOFFIT, z1: PARAPET }, 0) }
    else panel(glass ? window : BACKS.includes(i) ? frame : stone, F, { s0: 0, s1: F.L, z0: SOFFIT, z1: PARAPET }, 0)
    panel(i === 19 || i === 10 || i === 18 ? window : BACKS.includes(i) ? frame : stone, G, { s0: 0, s1: G.L, z0: 0, z1: SOFFIT }, 0)
  }
  const under = (x0: number, x1: number, y0: number, y1: number) => poly(frame, [[x0, y0, SOFFIT], [x1, y0, SOFFIT], [x1, y1, SOFFIT], [x0, y1, SOFFIT]], [0, 0, -1])
  under(-X, -X + ARCADE, -Y, Y); under(-X + ARCADE, A0, Y - ARCADE, Y); under(B1, X, Y - ARCADE, Y)

  // ----- curtain wall: bay posts, mullions, transoms -----
  const bays = (i: number): number[] => { const L = edge(up, i).L, n = i === 9 || i === 19 ? 5 : 1; return Array.from({ length: n + 1 }, (_: unknown, k: number) => (L * k) / n) }
  for (const i of BAYS) {
    const F = edge(up, i), cut = bays(i), zb = i === 9 ? NEXT : SOFFIT - 0.12
    const from = i === 9 ? 2 : 0, hang = 'K' // the profiles hang a hand below the soffit, so they are closed all round
    for (let k = 0; k < cut.length; k++) {
      const s = cut[k], corner = (k === 0 && [0, 9, 10, 19].includes(i)) || (k === cut.length - 1 && [8, 9, 18, 19].includes(i))
      if (corner) continue
      if (k > 0 && k + 1 < cut.length) {
        if (detail) for (const o of [-0.17, 0.07]) box(frame, F, s + o, s + o + 0.1, zb, TOP, 0, 0.27, hang)
        box(frame, F, s - 0.16, s + 0.16, zb, TOP, 0, 0.18, hang)
      } else { const e = k === 0 ? 0 : -0.3; box(frame, F, s + e, s + e + 0.3, zb, TOP, 0, 0.24, hang) }
    }
    for (let k = 0; k + 1 < cut.length; k++) for (const t of [1 / 3, 2 / 3]) {
      const s = cut[k] + (cut[k + 1] - cut[k]) * t, w = detail ? 0.055 : 0.08
      box(frame, F, s - w, s + w, zb, TOP, 0, 0.14, hang)
    }
    // two rows of panes to a storey
    for (let r = from + (i === 9 ? 0 : 1); r < STOREYS; r++) {
      const z = SOFFIT + r * PITCH
      box(frame, F, 0, F.L, z - 0.05, z + 0.05, 0, 0.07, 'lr')
      if (detail) box(frame, F, 0, F.L, z + PITCH / 2 - 0.035, z + PITCH / 2 + 0.035, 0, 0.07, 'lr')
    }
    if (detail && i !== 9) box(frame, F, 0, F.L, SOFFIT + PITCH / 2 - 0.035, SOFFIT + PITCH / 2 + 0.035, 0, 0.07, 'lr')
    box(frame, F, 0, F.L, TOP, PARAPET, 0, 0.3)
  }
  for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const zb = x > 0 ? SOFFIT : SOFFIT - 0.12, a = 0.35, b = 0.3
    const xs = [x * (X - a), x * (X + b)].sort((p: number, q: number) => p - q), ys = [y * (Y - a), y * (Y + b)].sort((p: number, q: number) => p - q)
    block(frame, xs[0], xs[1], ys[0], ys[1], zb, PARAPET + 0.1)
    if (detail) for (const o of [0.02, 0.3]) {
      const u = x * (X - a + o), v = y * (Y - a + o)
      block(frame, Math.min(u, u + x * 0.1), Math.max(u, u + x * 0.1), y > 0 ? Y + b : -Y - b - 0.08, y > 0 ? Y + b + 0.08 : -Y - b, zb, PARAPET - 0.1)
      block(frame, x > 0 ? X + b : -X - b - 0.08, x > 0 ? X + b + 0.08 : -X - b, Math.min(v, v + y * 0.1), Math.max(v, v + y * 0.1), zb, PARAPET - 0.1)
    }
  }

  // ----- balcony slots beside the core -----
  for (const i of BACKS) {
    const F = edge(up, i)
    for (let r = 0; r <= STOREYS; r++) {
      const z = SOFFIT + r * PITCH - (r === STOREYS ? 0.2 : 0)
      box(frame, F, 0, F.L, z - 0.22, z, 0, SLOT - SLAB, 'lr')
      if (!detail || r === STOREYS) continue
      box(roof, F, 0, F.L, z + 1.0, z + 1.07, 0.93, 1, 'lrK')
      for (let k = 1; k < 7; k++) box(roof, F, (F.L * k) / 7 - 0.02, (F.L * k) / 7 + 0.02, z, z + 1.0, 0.945, 0.985, 'tbK')
    }
  }

  // ----- base: granite piers, set-back glazing, doors in the middle of the west side -----
  {
    const W = edge(low, 19), cut = Array.from({ length: 6 }, (_: unknown, k: number) => (W.L + ARCADE) * (k / 5) - ARCADE), g = Z(81.55)
    // piers run out to the line of the curtain wall; the northern one stands on the corner
    cut.forEach((s: number, k: number) => {
      const c = k === 0 ? -ARCADE + 0.02 : k === 5 ? W.L - 1 : s - 0.5
      box(stone, W, k === 0 ? -ARCADE + 0.03 : c, k === 0 ? -0.2 : c + 1, 0, SOFFIT, k === 0 ? -0.5 : 0, ARCADE - 0.03, k === 0 ? 'tK' : 't')
    })
    for (let k = 0; k < 5; k++) {
      const s0 = k === 0 ? 0 : cut[k] + 0.5, s1 = k === 4 ? W.L - 1 : cut[k + 1] - 0.5, door = k === 2
      box(frame, W, s0, s1, 0, g, 0, 0.12, 'lr')
      if (!door) box(trim, W, s0, s1, g + 2.45, g + 3.35, 0, 0.35, 'lr')
      else { box(trim, W, s0, s1, g + 2.6, g + 2.8, 0, 1, 'lr'); if (detail) for (const t of [0.25, 0.5, 0.75]) box(frame, W, s0 + (s1 - s0) * t - 0.05, s0 + (s1 - s0) * t + 0.05, g, g + 2.6, 0, 0.1, 'tb') }
      const zt = door ? g + 2.8 : g + 3.35
      for (const t of detail ? [1 / 3, 2 / 3] : [0.5]) box(frame, W, s0 + (s1 - s0) * t - 0.06, s0 + (s1 - s0) * t + 0.06, zt, SOFFIT, 0, 0.12, 'tb')
      box(frame, W, s0, s1, SOFFIT - 1.6, SOFFIT - 1.48, 0, 0.08, 'lr')
    }
    for (const i of [10, 18]) {
      const F = edge(low, i), sill = i === 10 ? Z(82.5) : g, end = i === 10 ? 0.02 : 0
      const q = i === 10 ? [[0.03, 1], [F.L - 1, F.L]] : [[0, 1]]
      for (const [a, b] of q) box(stone, F, a, b, 0, SOFFIT, 0, ARCADE - 0.03, 't')
      const s0 = 1, s1 = i === 10 ? F.L - 1 : F.L + end
      box(frame, F, s0, s1, 0, sill, 0, 0.12, i === 10 ? 'lr' : 'l')
      box(frame, F, s0, s1, Z(85), Z(85.4), 0, 0.1, i === 10 ? 'lr' : 'l')
      for (const t of [1 / 3, 2 / 3]) box(frame, F, s0 + (s1 - s0) * t - 0.06, s0 + (s1 - s0) * t + 0.06, Z(85.4), SOFFIT, 0, 0.12, 'tb')
    }
    // south side: a stone base with a band of windows in the west bay
    const F = edge(up, 0), G = edge(low, 0), off = F.L - G.L
    panel(window, G, { s0: 1.6 - off + 0.4, s1: G.L - 0.6, z0: Z(85.4), z1: Z(88.2) }, 0.06)
  }

  // ----- roof -----
  const inner = grow(up, -0.4)
  flat(roof, inner, DECK)
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, F = edge(up, i)
    poly(trim, [at(up[i], PARAPET), at(up[j], PARAPET), at(inner[j], PARAPET), at(inner[i], PARAPET)], [0, 0, 1])
    poly(stone, [at(inner[i], DECK), at(inner[j], DECK), at(inner[j], PARAPET), at(inner[i], PARAPET)], [-F.n[0], -F.n[1], 0])
  }
  const HOUSE = Z(150.2), x0 = -4.35, x1 = 4.5, y0 = -7.3, y1 = 9.8
  const hollow: XY[] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]], hin = grow(hollow, -0.3)
  for (let i = 0; i < 4; i++) {
    const j = (i + 1) % 4, F = face(hollow[i], hollow[j])
    panel(roof, F, { s0: 0, s1: F.L, z0: DECK, z1: HOUSE }, 0)
    poly(trim, [at(hollow[i], HOUSE), at(hollow[j], HOUSE), at(hin[j], HOUSE), at(hin[i], HOUSE)], [0, 0, 1])
    poly(roof, [at(hin[i], Z(148.8)), at(hin[j], Z(148.8)), at(hin[j], HOUSE), at(hin[i], HOUSE)], [-F.n[0], -F.n[1], 0])
    if (detail) for (let k = 0; k < 9; k++) box(roof, F, 0.1, F.L - 0.1, DECK + 1.1 + k * 0.58, DECK + 1.3 + k * 0.58, 0, 0.09)
  }
  flat(roof, hin, Z(148.8))
  // the open well at the south end, drawn as a dark hatch, and boxes on the plant roof
  block(frame, -1.1, 1.7, -6.2, -1.9, Z(148.8), Z(149.05), 'b')
  block(roof, -7.2, x0, -0.8, 9.2, DECK, Z(146.7), 'b'); block(roof, x1, 7.3, -0.4, 8.2, DECK, Z(146.7), 'b')
  for (const [a, b, c, e] of [[-7.2, -4.7, -9.3, -2.6], [4.9, 7.4, -9.2, -2.8]]) {
    block(trim, a, b, c, e, DECK, Z(146.5), 'b')
    if (detail) for (let i = 0; i < 5; i++) for (const t of [0.27, 0.73]) { const x = a + (b - a) * t, y = c + ((e - c) * (i + 0.5)) / 5; block(frame, x - 0.45, x + 0.45, y - 0.45, y + 0.45, Z(146.5), Z(146.62), 'b') }
  }
  // aerials and dishes on the corners of the plant house
  const w = detail ? 0.14 : 0.24
  for (const [x, y, t] of [[-3.9, 9.3, 155.4], [-3.9, 1.4, 154.8], [-3.9, -6.8, 154.6]]) bar(trim, [x, y, Z(148.7)], [x, y, Z(t)], w)
  if (detail) {
    const dish = (x: number, y: number, z: number, r: number, turn: number) => {
      const t: XY = [Math.cos(turn), Math.sin(turn)], F = face([x, y], [x + t[0], y + t[1]]), ring = Array.from({ length: 10 }, (_: unknown, k: number) => [r * Math.cos((k * Math.PI) / 5), r * Math.sin((k * Math.PI) / 5)] as XY)
      poly(trim, ring.map(([a, b]: XY) => F.P(a, z + b, 0.12)), [F.n[0], F.n[1], 0]); poly(trim, ring.map(([a, b]: XY) => F.P(a, z + b, -0.12)), [-F.n[0], -F.n[1], 0])
      ring.forEach(([a, b]: XY, k: number) => { const [c, e] = ring[(k + 1) % 10], m = (k + 0.5) * Math.PI / 5; poly(trim, [F.P(a, z + b, -0.12), F.P(c, z + e, -0.12), F.P(c, z + e, 0.12), F.P(a, z + b, 0.12)], [F.t[0] * Math.cos(m), F.t[1] * Math.cos(m), Math.sin(m)]) })
      bar(trim, [x, y, Z(148.7)], [x, y, z], 0.16)
    }
    dish(-3.4, 8.2, Z(151.5), 0.65, -Math.PI / 2); dish(3.6, -6.6, Z(151.6), 0.75, 0.6); dish(-3.5, -5.6, Z(151.7), 0.8, -Math.PI / 2); dish(3.7, 8.9, Z(151.4), 0.55, 2.2)
  }

  // ----- the sign on the west side of the plant house -----
  {
    const F = face([x0, y1], [x0, y0]), z = Z(147.9), cap = 1.55
    sign(trim, F, 'SIGNAL IDUNA', { s0: 2, z, width: 10.4, cap, stroke: detail ? 0.16 : 0.2, back: 0, front: 0.3 })
    const c = 13.6, r = 0.92, n = detail ? 16 : 10, pt = (k: number): XY => [c + r * Math.cos((2 * Math.PI * k) / n), z + cap / 2 + r * Math.sin((2 * Math.PI * k) / n)]
    poly(blue, Array.from({ length: n }, (_: unknown, k: number) => F.P(pt(k)[0], pt(k)[1], 0.3)), [F.n[0], F.n[1], 0])
    for (let k = 0; k < n; k++) { const [a, b] = pt(k), [e, d] = pt(k + 1), m = ((k + 0.5) * 2 * Math.PI) / n; poly(blue, [F.P(a, b, 0), F.P(e, d, 0), F.P(e, d, 0.3), F.P(a, b, 0.3)], [F.t[0] * Math.cos(m), F.t[1] * Math.cos(m), Math.sin(m)]) }
  }

  const specs: [Part, MaterialSpec][] = [
    [stone, finish('granite', 0xb9ad9f)],
    [window, { ...PALETTE.window, color: 0x93abbd }],
    [frame, finish('bronze', 0x57504d, 0.5)],
    [roof, { ...PALETTE.roof, color: 0x8b9294 }],
    [trim, { ...PALETTE.trim, color: 0xd9dbd8 }],
    [blue, finish('sign-blue', 0x3b62a8)],
  ]
  return specs
}

/** Block capitals for the sign; letters stand on `z`, from s0, squeezed to `width`. */
function sign(part: Part, F: Face, text: string, o: { s0: number; z: number; width: number; cap: number; stroke: number; back: number; front: number }) {
  const G: Record<string, [number, XY[][]]> = {
    S: [0.62, [[[0.6, 0.8], [0.47, 0.96], [0.16, 0.96], [0.03, 0.78], [0.14, 0.58], [0.5, 0.44], [0.6, 0.24], [0.46, 0.04], [0.14, 0.04], [0, 0.2]]]],
    I: [0.02, [[[0.01, 0], [0.01, 1]]]],
    G: [0.72, [[[0.7, 0.8], [0.55, 0.96], [0.2, 0.96], [0, 0.7], [0, 0.3], [0.2, 0.04], [0.55, 0.04], [0.7, 0.2], [0.7, 0.48], [0.4, 0.48]]]],
    N: [0.7, [[[0, 0], [0, 1], [0.7, 0], [0.7, 1]]]],
    A: [0.76, [[[0, 0], [0.38, 1], [0.76, 0]], [[0.14, 0.32], [0.62, 0.32]]]],
    L: [0.52, [[[0, 1], [0, 0.04], [0.52, 0.04]]]],
    D: [0.68, [[[0, 0.04], [0, 0.96], [0.36, 0.96], [0.68, 0.68], [0.68, 0.32], [0.36, 0.04], [0, 0.04]]]],
    U: [0.68, [[[0, 1], [0, 0.26], [0.2, 0.04], [0.48, 0.04], [0.68, 0.26], [0.68, 1]]]],
  }
  const pen = new Pen(); let x = 0
  for (const c of text) { if (c === ' ') { x += 0.3; continue } const [w, P] = G[c]; for (const p of P) p.forEach(([a, b]: XY, k: number) => { k ? pen.lineTo([x + a, b]) : pen.moveTo([x + a, b]) }); x += w + 0.34 }
  const k = o.width / (x - 0.34)
  strokes(part, pen.paths, { width: o.stroke, depth: o.front - o.back, place: (u: number, v: number, w: number): V3 => F.P(o.s0 + u * k, o.z + v * o.cap, o.back + w) })
}

if (import.meta.main) {
  for (const [file, detail] of [['dortmund-iwo-hochhaus.glb', false], ['dortmund-iwo-hochhaus.detail.glb', true]] as [string, boolean][]) {
    const parts = build(detail), glb = writeGlb('dortmund-iwo-hochhaus', parts.filter(([p]: [Part, MaterialSpec]) => p.triangles).map(([part, material]: [Part, MaterialSpec]) => ({ part, material })), { license: 'CC0-1.0' })
    writeFileSync(new URL(`../models/${file}`, import.meta.url), glb)
    console.log(file, parts.reduce((n: number, [p]: [Part, MaterialSpec]) => n + p.triangles, 0), 'triangles', glb.length, 'bytes')
  }
}
