/**
 * Børsen (the Old Stock Exchange), Copenhagen — procedural, CC0-1.0, no
 * textures. Writes the low model and the detail model.
 * bun generators/copenhagen-borsen.ts
 *
 * THE STATE BEFORE THE FIRE. On 16 April 2024 the spire, the roof and about half
 * of the building burned; it is being rebuilt. This model shows the complete
 * building as it stood until that day, from photos taken in 2009–2022 only.
 *
 * Christian IV's exchange of 1619–1640: a brick range 128 m long and 21 m
 * wide with sandstone bands and herms, 39 bays a side, a scrolled gable at each
 * end, nine crossing roofs that each end in a gable on both long sides (18: one
 * wide in the middle, four narrow on either hand), and over the middle a copper
 * drum that carries four dragons, heads down, their tails twisted into a spire
 * with three globes and three crowns.
 *
 * Map frame: x = model east, y = model north, z up, metres. Placed at bearing
 * 22.55°, across the outline's long walls: +y is the quay front (Børsgade);
 * −y faces Slotsholmsgade; −x is the west end with the ramp, facing
 * Christiansborg; +x is the harbour end. Anchor 12.584026, 55.6755172.
 *
 * Evidence
 * - OSM way/25466204 (outline, 127.8 × 20.6 m). Its extent is still the
 *   pre-fire one: it agrees with the published 128 × 21 m and with the photos.
 *   Parts are mapped for the eastern half only; the western part way/383204250 is
 *   now tagged destroyed:building:part. The parts' eaves (11.2 and 14.9) are too
 *   high against every photo and are not used. Walls way/391031659 and
 *   way/391031660 give the plan of the ramp's parapets.
 * - Published (en. and da.wikipedia, "Børsen"): built 1619–1640, Lorenz and
 *   Hans van Steenwinckel; 128 × 21 m; spire 56 m; the fire.
 * - Photos, all Wikimedia Commons, all EVIDENCE, all from before the fire:
 *   - Jebulon, "Børsen Copenhagen Denmark.jpg", CC0 — the quay front from the north-west; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:B%C3%B8rsen_Copenhagen_Denmark.jpg
 *   - Suicasmo, "Børsen from Christiansborg Palace 20180721-4.jpg", CC BY-SA 4.0 — from above, west; camera fitted; roofs, ramp.
 *     https://commons.wikimedia.org/wiki/File:B%C3%B8rsen_from_Christiansborg_Palace_20180721-4.jpg
 *   - Leif Jørgensen, "Børsen 2020 02.jpg", CC BY-SA 4.0 — the east end; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:B%C3%B8rsen_2020_02.jpg
 *   - Leif Jørgensen, "Børsen 2020 01.jpg", CC BY-SA 4.0 — from the north-east; quay-side lucarnes.
 *     https://commons.wikimedia.org/wiki/File:B%C3%B8rsen_2020_01.jpg
 *   - JEK, "Børsen vest 2009.jpg", CC BY-SA 3.0 — the west front and ramp.
 *     https://commons.wikimedia.org/wiki/File:B%C3%B8rsen_vest_2009.jpg
 *   - Canonmanden, "Børsen Slotsholmsgade.jpg", CC BY-SA 3.0 — the bays of the south side.
 *     https://commons.wikimedia.org/wiki/File:B%C3%B8rsen_Slotsholmsgade.jpg
 *   - FrDr, "Børsen, København 2014 c.jpg", CC BY-SA 4.0 — the south side: dormers, second chimney.
 *     https://commons.wikimedia.org/wiki/File:B%C3%B8rsen,_K%C3%B8benhavn_2014_c.jpg
 *   - Colin, "Børsen from canal 2017-08-16 1.jpg", CC BY-SA 4.0 — from the canal, north.
 *     https://commons.wikimedia.org/wiki/File:B%C3%B8rsen_from_canal_2017-08-16_1.jpg
 *   - Colin, "Børsen from canal 2017-08-16 3.jpg", CC BY-SA 4.0 — drum, dragons and tails close up.
 *     https://commons.wikimedia.org/wiki/File:B%C3%B8rsen_from_canal_2017-08-16_3.jpg
 *   - Kmtextor, "Copenhagen-børsen-spire.jpg", CC BY-SA 4.0 — the spire.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen-b%C3%B8rsen-spire.jpg
 *   - Jakub Hałun, "Børsen, Copenhagen, 20220618 1344 7157.jpg", CC BY-SA 4.0 — the whole quay front, north-west.
 *     https://commons.wikimedia.org/wiki/File:B%C3%B8rsen,_Copenhagen,_20220618_1344_7157.jpg
 *   - Jules Verne Times Two, "Børsen at night, Copenhagen, Denmark (PPL3-Altered) julesvernex2.jpg", CC BY-SA 4.0 — night: walls and drum floodlit.
 *     https://commons.wikimedia.org/wiki/File:B%C3%B8rsen_at_night,_Copenhagen,_Denmark_(PPL3-Altered)_julesvernex2.jpg
 *
 * Measured with cameras fitted to three photos (Jebulon, Suicasmo and
 * Jørgensen's east end) on the OSM plan, residuals a few pixels, metres over the
 * lowest pavement: plinth 1.6, string course 5.35, eaves 8.95, narrow gables
 * 17.9 and the wide one 19.1 to the finial, end gable cornices 12.3, 15.4 and
 * 17.95, statue 20.6, drum ledge 21.6–21.9, belfry cornice 26.4, the places of
 * all gables, the spire 0.6 east of the plan's middle. Bays, doors at every
 * second bay, window lights and lucarnes counted on photos.
 *
 * The spire tip measures 53.5–54.5 m; the published 56 m is used, so everything
 * over the belfry is stretched by 5 %. The 56 may count from sea level.
 *
 * Estimated: depths of herms, portals and dormers; the colour of clean stone
 * (most of it is weathered dark); twist of the tails, about 2.4 right-handed
 * turns; ridge chimneys and ventilator to about 0.5 m.
 *
 * Simplified: herms are plain tapered pilasters, carved friezes and strapwork
 * flat bands, cartouches plain plates, dragons are bent limbs with no scales or
 * jaw. All roofs one green, though some slopes were newer and brown or grey.
 * Left out: downpipes, wall ties, inscriptions, flagpoles on the drum, roof
 * hatches, the statues beside the ramp. The low model drops window lights to
 * strips or single panes, scrolls to straight slopes, and herms to strips.
 *
 * Doubts: the harbour half of the south side is hidden by trees in most photos,
 * so its lucarnes follow the western half's.
 *
 * Raised on purpose: the ramp lies 0.15 to 0.2 m over its measured height. The
 * lidar terrain (Mapterhorn) holds the ramp itself, 3.4 m up at the steps and
 * 2.2 m at its foot, and the viewer's Map view draws that terrain as it is, so at
 * the measured height it covers the ramp. Once
 * https://github.com/alexwohlbruck/landmarks/issues/332 is solved, the ramp
 * can go back to it: 3.39, 3.05, 2.53 and 2.23 in `zs`, after the terrace.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Wall, arc, arched, face, figure, profile, prism, rectRing, ship, up, wallsOf, type XY } from './copenhagen-rosenborg'

function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), copper = new Part(), lead = new Part(), gold = new Part(), win = new Part()
  const q = detail ? 6 : 4

  // ---- levels (metres over the lowest pavement) and plan
  const E = 63.9, N = 10.3
  const PL = 1.6, F0 = 4.72, F1 = 5.2, ST = 5.4, A0 = 8.25, EAVE = 8.95
  const RIDGE = 16.45, RY = 10.65, slope = (RIDGE - EAVE) / RY
  const roofY = (z: number) => RY - (z - EAVE) / slope
  const BAY = 3.17
  const body = rectRing(-E, -N, E, N), [S, EW, NW, WW] = wallsOf(body)

  const quad = (w: Wall, p: Part, u: number, hw: number, z0: number, z1: number, d: number) => w.rect(p, u - hw, u + hw, z0, z1, d)
  const box = (w: Wall, p: Part, u: number, hw: number, z0: number, z1: number, d0: number, d1: number) => {
    if (detail) { w.box(p, u - hw, u + hw, z0, z1, d0, d1); return }
    // From afar: the front, the sides and the top, which is all that shows.
    const [a, b, A, B] = [u - hw, u + hw, d0, d1]
    w.rect(p, a, b, z0, z1, B)
    if (B - A < 0.15) { p.quad(w.at(a, z1, B), w.at(b, z1, B), w.at(b, z1, A), w.at(a, z1, A)); return } // a plate
    p.quad(w.at(a, z0, A), w.at(a, z0, B), w.at(a, z1, B), w.at(a, z1, A)); p.quad(w.at(b, z0, B), w.at(b, z0, A), w.at(b, z1, A), w.at(b, z1, B)); p.quad(w.at(a, z1, B), w.at(b, z1, B), w.at(b, z1, A), w.at(a, z1, A))
  }
  /** A ball, as on every gable: a faceted globe, or a diamond from afar. */
  function ball(p: Part, x: number, y: number, z: number, r: number) {
    const n = detail ? 6 : 4, lev: XY[] = detail ? [[-0.55, 0.84], [0.55, 0.84]] : [[0, 1.15]]
    const pt = (l: XY, i: number): V3 => { const a = ((i % n) * 2 * Math.PI) / n; return [x + r * l[1] * Math.cos(a), y + r * l[1] * Math.sin(a), z + r * l[0]] }
    for (let i = 0; i < n; i++) {
      p.tri([x, y, z - r], pt(lev[0], i + 1), pt(lev[0], i)); p.tri(pt(lev[lev.length - 1], i), pt(lev[lev.length - 1], i + 1), [x, y, z + r])
      if (detail) p.quad(pt(lev[0], i), pt(lev[0], i + 1), pt(lev[1], i + 1), pt(lev[1], i))
    }
  }
  /**
   * A curved gable: (z, half-width) from the bottom up. Sandstone, with the
   * brick field laid inside its rim, closed behind, below and on top.
   */
  function crest(w: Wall, uc: number, prof: XY[], thick: number, rim: number) {
    const m = prof.length
    const dir = (k: number): XY => { const a = prof[Math.max(0, k)], b = prof[Math.min(m - 1, k + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, -(b[1] - a[1]) / l] }
    for (let k = 0; k < m - 1; k++) {
      const [z0, h0] = prof[k], [z1, h1] = prof[k + 1]
      const [no, nu] = dir(k), P = k > 0 ? dir(k - 1) : dir(k), Q = k < m - 2 ? dir(k + 1) : dir(k)
      const soft = (o: XY): XY => (o[0] * no + o[1] * nu > (detail ? 0.75 : 0.45) ? [(o[0] + no) / 2, (o[1] + nu) / 2] : [no, nu])
      const A = soft(P), B = soft(Q)
      for (const s of [-1, 1]) {
        const N3 = (a: XY): V3 => norm([w.t[0] * s * a[0], w.t[1] * s * a[0], a[1]])
        const p = [w.at(uc + s * h0, z0), w.at(uc + s * h1, z1), w.at(uc + s * h1, z1, -thick), w.at(uc + s * h0, z0, -thick)], a = N3(A), b = N3(B)
        stone.tri(p[0], p[1], p[2], undefined, undefined, undefined, [a, b, b]); stone.tri(p[0], p[2], p[3], undefined, undefined, undefined, [a, b, a])
      }
      if (z1 - z0 < 1e-6) continue
      face(stone, [w.at(uc - h0, z0, -thick), w.at(uc + h0, z0, -thick), w.at(uc + h1, z1, -thick), w.at(uc - h1, z1, -thick)], [-w.n[0], -w.n[1], 0])
      const a = h0 - rim, b = h1 - rim
      // The rim and the brick lie side by side in one plane, so neither covers the other; from afar the brick is a plate on the stone.
      if (!detail) {
        w.poly(stone, [[uc - h0, z0], [uc + h0, z0], [uc + h1, z1], [uc - h1, z1]])
        if (Math.min(a, b) > 0.3) w.poly(brick, [[uc - a, z0], [uc + a, z0], [uc + b, z1], [uc - b, z1]], 0.05)
      } else if (Math.min(a, b) > 0.3) {
        w.poly(brick, [[uc - a, z0], [uc + a, z0], [uc + b, z1], [uc - b, z1]])
        for (const s of [-1, 1]) w.poly(stone, [[uc + s * a, z0], [uc + s * h0, z0], [uc + s * h1, z1], [uc + s * b, z1]])
      } else w.poly(stone, [[uc - h0, z0], [uc + h0, z0], [uc + h1, z1], [uc - h1, z1]])
    }
    if (prof[0][0] > EAVE) { const [z, h] = prof[0]; face(stone, [w.at(uc - h, z), w.at(uc + h, z), w.at(uc + h, z, -thick), w.at(uc - h, z, -thick)], [0, 0, -1]) }
    const [zt, ht] = prof[m - 1]
    if (ht > 0) face(stone, [w.at(uc - ht, zt), w.at(uc + ht, zt), w.at(uc + ht, zt, -thick), w.at(uc - ht, zt, -thick)], [0, 0, 1])
  }
  /** Stone-framed lights: `cols` by `rows`, in a flush frame. */
  function lights(w: Wall, u: number, hw: number, z0: number, z1: number, cols: number, rows: number) {
    const f = 0.14
    quad(w, stone, u, hw + f, z0 - 0.06, z1 + f, 0.055)
    const d = detail ? 0.085 : 0.105, m = 0.07
    const cw = (2 * hw - (cols - 1) * 2 * m) / cols
    if (!detail) { for (let c = 0; c < cols; c++) { const a = u - hw + c * (cw + 2 * m); w.rect(win, a, a + cw, z0, z1, d) } return }
    quad(w, win, u, hw, z0, z1, d)
    for (let c = 1; c < cols; c++) { const a = u - hw + c * (cw + 2 * m) - m; quad(w, stone, a, m, z0, z1, d + 0.03) }
    for (let r = 1; r < rows; r++) { const z = z0 + ((z1 - z0) * r) / rows; w.rect(stone, u - hw, u + hw, z - m, z + m, d + 0.03) }
  }
  /** The triangular pediment over every ground-floor window. */
  function pediment(w: Wall, u: number, hw: number, z: number, h: number) {
    const t: XY[] = [[u - hw, z], [u + hw, z], [u, z + h]]
    if (!detail) { w.poly(stone, t, 0.09); return }
    w.solid(stone, t, 0, 0.26)
  }
  function archWin(w: Wall, u: number, hw: number, z0: number, zt: number, d = 0, f = 0.17) {
    if (detail) w.poly(stone, arched(u, hw + f, z0 - f * 0.7, zt - hw, q), d + 0.06)
    w.poly(win, arched(u, hw, z0, zt - hw, q), d + 0.09)
    if (detail && hw > 0.35) {
      quad(w, stone, u, 0.04, z0, zt - 0.12, d + 0.12)
      quad(w, stone, u, hw, zt - hw - 0.04, zt - hw + 0.04, d + 0.12)
      quad(w, stone, u, 0.12, zt - 0.04, zt + f + 0.16, d + 0.14)
    }
  }
  /** A herm: tapering shaft, bust and head. A flat pilaster from afar. */
  function herm(w: Wall, u: number, z0: number, z1: number, hw = 0.24) {
    const H = z1 - z0, k = hw / 0.24
    if (!detail) { quad(w, stone, u, hw, z0, z1, 0.1); return }
    const P = [[0, 0.2, 0.15], [0.6, 0.17, 0.14], [0.78, 0.25, 0.26], [1, 0.19, 0.22]].map(([t, h, d]) => [z0 + H * t, h * k, d])
    for (let i = 0; i < 3; i++) {
      const [za, ha, da] = P[i], [zb, hb, db] = P[i + 1]
      const L = [w.at(u - ha, za, da), w.at(u + ha, za, da), w.at(u + hb, zb, db), w.at(u - hb, zb, db)], B = [w.at(u - ha, za), w.at(u + ha, za), w.at(u + hb, zb), w.at(u - hb, zb)]
      stone.quad(L[0], L[1], L[2], L[3]); stone.quad(L[1], B[1], B[2], L[2]); stone.quad(B[0], L[0], L[3], B[3])
    }
  }

  // ---- the long block
  brick.loft([up(body, 0), up(body, EAVE)])
  profile(lead, body, detail ? [[0, 0.16], [PL - 0.18, 0.16]] : [[0, 0.12], [PL, 0.12], [PL + 0.05, 0]])
  if (detail) profile(stone, body, [[PL - 0.18, 0.2], [PL - 0.06, 0.2], [PL + 0.06, 0]])
  // Frieze and sill course between the storeys, entablature under the eave.
  profile(stone, body, detail ? [[F0, 0], [F0, 0.05], [F1, 0.05], [F1 + 0.08, 0.24], [ST - 0.06, 0.24], [ST, 0]] : [[F0, 0.05], [F1, 0.05], [F1 + 0.08, 0.2], [ST, 0.2], [ST + 0.02, 0]])
  profile(stone, body, detail ? [[A0, 0], [A0, 0.05], [EAVE - 0.24, 0.05], [EAVE - 0.14, 0.26], [EAVE, 0.3]] : [[A0, 0.05], [EAVE - 0.22, 0.05], [EAVE - 0.12, 0.28], [EAVE, 0.3]])
  for (const w of [S, EW, NW, WW]) for (const z of detail ? [2.72, 3.58, 6.33, 7.28] : [2.72, 6.33, 7.28]) w.rect(stone, 0, w.L, z - 0.075, z + 0.075, detail ? 0.03 : 0.05)
  if (detail) for (const [i, w] of [S, EW, NW, WW].entries()) for (const e of [0, 1]) {
    for (let k = 0; k < 11; k++) {
      const z = [1.7, 2.2, 2.75, 3.3, 3.85, 4.35, 5.45, 5.95, 6.5, 7.05, 7.6][k], l = (k + i) % 2 ? 0.75 : 0.45
      w.rect(stone, e ? w.L - l : -0.045, e ? w.L + 0.045 : l, z, z + 0.4, 0.045)
    }
  }
  for (const w of [S, NW]) {
    for (let k = -19; k <= 19; k++) {
      const u = w.ux(k * BAY), door = Math.abs(k) % 2 === 1
      if (detail) lights(w, u, 0.52, ST + 0.06, A0 - 0.12, 2, 3)
      else { quad(w, stone, u, 0.68, ST, A0, 0.055); quad(w, win, u, 0.5, ST + 0.12, A0 - 0.12, 0.105) }
      if (detail) lights(w, u, door ? 0.44 : 0.52, door ? 2.82 : 1.95, 3.52, 2, door ? 1 : 2)
      else { quad(w, win, u, 0.5, door ? 2.86 : 1.95, 3.52, 0.1) }
      pediment(w, u, 0.95, 3.68, 0.52)
      if (door) {
        // The office doors: round arches in stone, down to the pavement.
        if (detail) w.poly(stone, arched(u, 0.76, 0, 1.75, q), 0.2)
        w.poly(win, detail ? arched(u, 0.5, 0, 1.75, q) : arched(u, 0.6, 0, 1.75, 3), detail ? 0.23 : 0.15)
        if (detail) { quad(w, stone, u, 0.05, 0, 2.2, 0.26); quad(w, stone, u, 0.5, 1.7, 1.8, 0.26) }
      }
    }
    for (let k = -20; k < 20; k++) {
      const u = w.ux((k + 0.5) * BAY)
      if (detail) { herm(w, u, 1.75, F0, 0.22); herm(w, u, ST, A0, 0.22); quad(w, stone, u, 0.2, F0 + 0.04, F1 - 0.02, 0.09) }
      else quad(w, stone, u, 0.22, PL, A0, 0.05)
    }
  }

  // ---- the roof: one long ridge crossed by nine roofs running gable to gable
  const G = 0.7
  for (const s of [-1, 1]) {
    face(copper, [[-E + G, s * RY, EAVE], [E - G, s * RY, EAVE], [E - G, 0, RIDGE], [-E + G, 0, RIDGE]], [0, s, 1])
    face(copper, [[-E + G, s * RY, EAVE], [E - G, s * RY, EAVE], [E - G, s * RY, EAVE - 0.12], [-E + G, s * RY, EAVE - 0.12]], [0, s, 0])
  }
  const narrow: XY[] = detail
    ? [[12.35, 2.1], [12.6, 2.35], [13.0, 2.34], [13.35, 1.95], [13.42, 1.6], [14.18, 1.6], [14.2, 1.15], [14.7, 1.22], [15.1, 1.12], [15.4, 0.7], [16.5, 0.66], [16.5, 0.92], [16.66, 0.92], [16.95, 0.64], [17.2, 0.3], [17.5, 0.1]]
    : [[12.35, 2.15], [12.75, 2.42], [13.4, 1.65], [15.2, 0.85], [16.6, 0.8], [17.85, 0]]
  const wide: XY[] = detail
    ? [[12.1, 4.75], [12.35, 5.02], [12.75, 5.02], [13.1, 4.5], [13.15, 3.75], [13.4, 3.4], [14.0, 3.2], [14.4, 2.7], [14.5, 2.4], [15.2, 2.45], [15.2, 1.7], [15.6, 1.88], [16.1, 1.8], [16.5, 1.3], [16.65, 0.8], [17.85, 0.72], [17.85, 1.0], [18.02, 1.0], [18.3, 0.66], [18.55, 0.3], [18.8, 0.1]]
    : [[12.1, 4.85], [12.6, 5.1], [13.15, 4.0], [14.3, 2.6], [15.2, 2.5], [15.3, 1.85], [15.9, 1.85], [16.6, 0.85], [17.9, 0.8], [19.1, 0]]
  for (const x of [-53.9, -41.1, -28.5, -16, 0, 16, 28.5, 41.1, 53.9]) {
    const big = x === 0, h = big ? 5.08 : 1.88, top = big ? 12.1 : 12.35, zr = big ? 15.7 : 16.5, o = big ? 5.35 : 2.15
    const yb = 9.95
    for (const s of [-1, 1]) {
      // Crossing roof, its cheeks and the eave's shadow line.
      face(copper, [[x + s * o, -yb, top - 0.1], [x + s * o, yb, top - 0.1], [x, yb, zr], [x, -yb, zr]], [s, 0, 1])
      if (detail) face(lead, [[x + s * o, -yb, top - 0.1], [x + s * o, yb, top - 0.1], [x + s * o, yb, top - 0.24], [x + s * o, -yb, top - 0.24]], [s, 0, 0])
      for (const e of [-1, 1]) {
        const yc = roofY(top - 0.1)
        face(copper, [[x + s * h, e * 9.3, EAVE + 0.8], [x + s * h, e * 9.3, top - 0.1], [x + s * h, e * yc, top - 0.1]], [s, 0, 0])
        if (detail) face(copper, [[x + s * h, e * yb, top - 0.1], [x + s * o, e * yb, top - 0.1], [x + s * o, e * yc, top - 0.1], [x + s * h, e * yc, top - 0.1]], [0, 0, -1])
      }
    }
    for (const w of [S, NW]) {
      const u = w.ux(x), d0 = -1, up1 = detail ? 0 : 0.03 // the copper cheeks start here
      // The lower stage, a brick block with banded stone corners.
      const pts: XY[] = [[u - h, EAVE - 0.05], [u + h, EAVE - 0.05], [u + h, top], [u - h, top]]
      w.poly(brick, pts, 0.04)
      const bz = !detail ? [] : big ? [9.9, 10.75, 11.4] : [9.95, 10.8]
      for (const z of bz) w.rect(stone, u - h, u + h, z - 0.07, z + 0.07, 0.075)
      for (const e of [-1, 1]) {
        const side = e < 0 ? new Wall(xy(w, u - h, d0), xy(w, u - h, 0.04)) : new Wall(xy(w, u + h, 0.04), xy(w, u + h, d0))
        side.rect(brick, 0, side.L, EAVE - 0.05, top)
        if (detail) for (const z of [9.3, 10.1, 10.9, 11.6]) side.rect(stone, 0, side.L, z, z + 0.36, 0.03)
      }
      if (detail) quad(w, stone, u, h, top - 0.55, top - 0.12, 0.08), box(w, stone, u, h + 0.26, top - 0.12, top + 0.02, d0 * 0.4, 0.28)
      else quad(w, stone, u, h + 0.1, top - 0.45, top, 0.09)
      const v = new Wall(xy(w, 0, 0.04), xy(w, w.L, 0.04))
      crest(v, u, big ? wide : narrow, 0.55, detail ? 0.2 : 0.26)
      if (big) {
        archWin(v, u, 0.44, 9.95, 11.5); archWin(v, u, 0.44, 12.95, 14.75, up1)
        for (const e of [-1, 1]) {
          lights(v, u + e * 2.35, 0.42, 9.85, 11.0, 2, 2); if (detail) pediment(v, u + e * 2.35, 0.75, 11.12, 0.38)
          if (detail) { for (const p of [1.15, 3.6, 4.75]) herm(v, u + e * p, EAVE, 11.55, 0.2); herm(v, u + e * 1.35, 12.2, 14.9, 0.2); quad(v, stone, u + e * 3.2, 0.1, 12.3, 13.4, 0.05) }
          const b = v.at(u + e * 2.45, 15.42, -0.27); if (detail) ball(stone, b[0], b[1], 15.42, detail ? 0.2 : 0.26)
          if (detail) scroll(v, u + e * 4.3, 12.62, 0.4)
        }
        box(v, stone, u, 2.6, 14.95, 15.2, 0, detail ? 0.2 : 0.1)
        quad(v, stone, u, 0.32, 15.5, 16.5, detail ? 0.05 : 0.1)
        if (detail) for (const z of [12.75, 13.7]) quad(v, stone, u, z < 13 ? 4.9 : 3.1, z - 0.06, z + 0.06, 0.03)
      } else {
        archWin(v, u, detail ? 0.42 : 0.46, 9.95, 11.5); archWin(v, u, detail ? 0.42 : 0.46, 12.98, 14.65, up1)
        if (detail) for (const e of [-1, 1]) {
          herm(v, u + e * 1.62, EAVE, top - 0.55, 0.21)
          v.poly(stone, [[u + e * 1.0 - 0.24, 11.2], [u + e * 1.0, 10.88], [u + e * 1.0 + 0.24, 11.2], [u + e * 1.0, 11.52]], 0.06)
          scroll(v, u + e * 1.75, 12.88, 0.36)
          const b = v.at(u + e * 1.68, 14.42, -0.27); ball(stone, b[0], b[1], 14.42, 0.2)
        }
        if (detail) { quad(v, stone, u, 0.9, 13.5, 13.62, 0.03); quad(v, stone, u, 0.24, 15.3, 16.1, 0.05); box(v, stone, u, 0.92, 16.5, 16.66, 0, 0.14) }
      }
      if (detail) { const f = v.at(u, 0, -0.27); ball(stone, f[0], f[1], big ? 18.95 : 17.68, 0.2) }
    }
  }
  function xy(w: Wall, u: number, d: number): XY { const p = w.at(u, 0, d); return [p[0], p[1]] }
  /** The eye of a stone volute. */
  function scroll(w: Wall, u: number, z: number, r: number) {
    w.poly(stone, arc(u, z, r * 0.75, 0, 360, 8).slice(0, 8), 0.075)
    if (r > 0.3) w.poly(brick, arc(u, z, r * 0.36, 0, 360, 6).slice(0, 6), 0.11)
  }
  // The little copper lucarnes between the gables.
  for (const x of [58.9, 47.5, 34.8, 22.25, 12.0]) for (const sx of [-1, 1]) for (const w of [S, NW]) {
    const s = w === S ? -1 : 1, cx = x * sx, yf = 8.95
    const r = (hx: number, y0: number, y1: number, z: number): V3[] => up(rectRing(cx - hx, Math.min(s * y0, s * y1), cx + hx, Math.max(s * y0, s * y1)), z)
    const v = new Wall([w.a[0], s * yf], [w.b[0], s * yf])
    if (w === NW && cx > 0 && x < 50) {
      // On the quay side the harbour half has only low flat-topped ones.
      const u = v.ux(cx)
      copper.quad(v.at(u - 0.7, 10.6), v.at(u + 0.7, 10.6), v.at(u + 0.7, 11.0, -1.4), v.at(u - 0.7, 11.0, -1.4))
      v.rect(copper, u - 0.6, u + 0.6, 9.9, 10.6); v.rect(win, u - 0.42, u + 0.42, 10.1, 10.5, detail ? 0.03 : 0.06)
      for (const e of [-1, 1]) face(copper, [v.at(u + e * 0.6, 10.0), v.at(u + e * 0.6, 10.6), v.at(u + e * 0.6, 10.95, -1.35)], [e, 0, 0])
      continue
    }
    if (detail) copper.loft([r(0.62, 7.5, yf, 9.9), r(0.62, 7.5, yf, 11.05)])
    else v.rect(copper, v.ux(cx) - 0.6, v.ux(cx) + 0.6, 10, 11.05)
    v.rect(win, v.ux(cx) - 0.38, v.ux(cx) + 0.38, 10.25, 10.95, detail ? 0.03 : 0.06)
    if (detail) copper.loft([r(1.0, 6.9, yf + 0.3, 11.0), r(0.66, 7.2, yf, 11.4), r(0.3, 7.6, 8.35, 11.95), r(0.02, 7.95, 8.0, 12.7)])
    else { const b = r(1.05, 6.7, yf + 0.3, 11.0), tip: V3 = [cx, s * 8.1, 12.3]; for (let i = 0; i < 4; i++) copper.tri(b[i], b[(i + 1) % 4], tip) }
    if (detail) copper.cap(r(1.0, 6.9, yf + 0.3, 11.0), false)
  }
  // Two brick chimneys on the ridge.
  for (const x of [-22, 34.5]) {
    const c = rectRing(x - 0.5, -0.5, x + 0.5, 0.5)
    prism(brick, c, 15.8, 18.5)
    if (detail) profile(stone, c, [[18.35, 0], [18.42, 0.1], [18.6, 0.1]], true)
  }
  {
    const c = (h: number) => rectRing(-51 - h, -h, -51 + h, h)
    copper.loft([up(c(0.42), 16), up(c(0.42), 17.3)])
    copper.loft([up(c(0.75), 17.3), up(c(0.4), 17.65), up(c(0.1), 18.1), up(c(0.02), 18.5)])
  }

  // ---- the two end gables, the same composition
  const endL: XY[] = detail
    ? [[8.95, 10.35], [9.15, 10.55], [9.5, 10.62], [9.85, 10.45], [10.05, 10.05], [10.12, 9.5], [10.3, 9.1], [10.7, 8.75], [11.2, 8.5], [11.35, 8.15], [12.0, 8.15], [12.0, 8.5], [12.3, 8.5], [12.3, 7.25], [12.5, 7.2], [12.62, 6.9], [12.62, 6.2], [12.75, 5.9], [13.15, 5.75], [13.5, 5.35], [13.68, 4.8], [13.68, 4.6], [15.1, 4.6], [15.1, 4.9], [15.4, 4.9], [15.4, 4.15], [15.6, 4.1], [15.72, 3.8], [15.72, 3.1], [15.85, 2.85], [16.15, 2.7], [16.4, 2.35], [16.52, 1.85], [16.52, 1.75], [17.65, 1.75], [17.65, 2.02], [17.95, 2.02]]
    : [[8.95, 10.4], [9.6, 10.6], [10.12, 9.6], [11.3, 8.2], [12.3, 8.4], [12.3, 7.2], [12.65, 6.0], [13.65, 4.65], [15.4, 4.8], [15.4, 4.1], [15.75, 2.9], [16.5, 1.8], [17.95, 1.95]]
  for (const w of [WW, EW]) {
    const c = N, west = w === WW
    crest(w, c, endL, G, detail ? 0.26 : 0.34)
    face(stone, [w.at(-0.3, EAVE, 0.3), w.at(w.L + 0.3, EAVE, 0.3), w.at(w.L + 0.3, EAVE, -G), w.at(-0.3, EAVE, -G)], [0, 0, 1]) // top of the entablature
    // Cornices at each stage, stone courses between them.
    for (const [z0, z1, h, d] of [[12.0, 12.3, 8.55, 0.26], [15.1, 15.4, 4.95, 0.26], [17.68, 17.95, 2.08, 0.26]]) {
      if (detail) { w.rect(stone, c - h + 0.35, c + h - 0.35, z0 - 0.35, z0, 0.05); box(w, stone, c, h, z0 + 0.08, z1, 0, d); box(w, stone, c, h - 0.12, z0 - 0.05, z0 + 0.08, 0, d * 0.5) }
      else box(w, stone, c, h, z0 - 0.1, z1, 0, 0.16)
    }
    for (const [z, h] of [[9.75, 8.1], [10.6, 8.1], [13.05, 4.6], [13.9, 4.6], [16.3, 1.75]]) if (detail || h > 5) w.rect(stone, c - h, c + h, z - 0.075, z + 0.075, detail ? 0.06 : 0.1)
    for (const e of [-1, 1]) {
      const U = (y: number) => c + e * y
      for (const y of [4.55, 8.25]) { herm(w, U(y), 1.75, F0, 0.26); herm(w, U(y), ST, A0, 0.26) }
      herm(w, U(4.55), EAVE, 11.65, 0.24); herm(w, U(7.95), EAVE, 11.65, 0.24)
      herm(w, U(1.55), 12.3, 14.75, 0.22); herm(w, U(4.35), 12.3, 14.75, 0.22)
      if (detail) herm(w, U(1.55), 15.4, 17.33, 0.2)
      // Three-light windows; the ground-floor pair under pediments.
      lights(w, U(6.35), 0.88, ST + 0.05, A0 - 0.08, 3, 3)
      lights(w, U(6.35), 0.82, 1.95, 3.52, 3, 2)
      pediment(w, U(6.35), 1.25, 3.68, 0.62)
      // Medallions and tablets.
      w.poly(stone, arc(U(6.3), 10.45, 0.78, 0, 360, detail ? 14 : 8).slice(0, detail ? 14 : 8), detail ? 0.06 : 0.1)
      if (detail) w.poly(stone, [[U(6.3) - 0.75, 9.1], [U(6.3) + 0.75, 9.1], [U(6.3) + 0.3, 9.8], [U(6.3) - 0.3, 9.8]], 0.06)
      quad(w, stone, U(3.0), 0.68, 13.15, 13.85, detail ? 0.075 : 0.1)
      if (detail) {
        quad(w, stone, U(3.0), 0.42, 13.02, 13.98, 0.065)
        w.solid(stone, arc(U(6.3), 10.45, 0.5, 0, 360, 12).slice(0, 12), 0, 0.16)
        scroll(w, U(9.75), 9.5, 0.42); scroll(w, U(6.85), 12.45, 0.14); scroll(w, U(3.7), 15.55, 0.14)
        for (const y of [5.15, 7.55]) w.solid(stone, [[U(y) - 0.12, 5.5], [U(y) + 0.12, 5.5], [U(y) + 0.06, 6.3], [U(y) - 0.06, 6.3]], 0, 0.08)
        quad(w, stone, U(6.35), 0.85, F0 + 0.08, F1 - 0.06, 0.08)
      }
      // Ball finials, and the arched stone piers standing at the outer ends of the first stage.
      const at = (y: number, z: number, d: number) => w.at(U(y), z, d)
      let b = at(9.6, 10.45, -0.3); if (detail) turnedBox(b[0], b[1], 10.0, 10.3, 0.2); ball(stone, b[0], b[1], 10.5, 0.27)
      b = at(4.5, 15.7, -0.3); ball(stone, b[0], b[1], 15.68, 0.26)
      b = at(8.2, 12.5, -0.1); if (detail) ball(stone, b[0], b[1], 12.55, 0.25)
      // Only the west end has the piers: the 2020 photo of the harbour end shows none.
      if (west) {
      const pc = at(7.65, 0, -1.0), pr = rectRing(pc[0] - 0.45, pc[1] - 0.5, pc[0] + 0.45, pc[1] + 0.5)
      brick.loft([up(pr, 11.2), up(pr, 13.75)])
      profile(stone, pr, detail ? [[13.62, 0], [13.75, 0.14], [13.95, 0.14]] : [[13.6, 0.04], [13.95, 0.12]], true)
      if (detail) for (const z of [12.4, 13.0]) profile(stone, pr, [[z, 0.03], [z + 0.2, 0.03]])
      const v = new Wall([pc[0] - w.t[0] * 0.5 + w.n[0] * 0.2, pc[1] - w.t[1] * 0.5 + w.n[1] * 0.2], [pc[0] + w.t[0] * 0.5 + w.n[0] * 0.2, pc[1] + w.t[1] * 0.5 + w.n[1] * 0.2])
      if (detail) {
        const O = arc(0.5, 13.95, 0.45, 0, 180, 8), I = arc(0.5, 13.95, 0.3, 0, 180, 8)
        for (let k = 0; k < 8; k++) v.solid(stone, [O[k], O[k + 1], I[k + 1], I[k]], -0.4, 0)
        for (let k = 0; k < 8; k++) face(stone, [v.at(I[k][0], I[k][1], -0.4), v.at(O[k][0], O[k][1], -0.4), v.at(O[k + 1][0], O[k + 1][1], -0.4), v.at(I[k + 1][0], I[k + 1][1], -0.4)], [-w.n[0], -w.n[1], 0])
        ball(stone, pc[0], pc[1], 14.55, 0.17)
      }
      }
      // The two halves of the broken pediment on top.
      const horn: XY[] = (detail ? [[0.72, 17.95], [2.0, 17.95], [1.95, 18.25], [1.7, 18.55], [1.3, 18.74], [0.72, 18.8]] : [[0.72, 17.95], [2.0, 17.95], [1.8, 18.5], [0.72, 18.8]]).map(([y, z]) => [U(y), z] as XY)
      w.solid(stone, horn, -0.55, 0.1)
      face(stone, horn.map(([u, z]) => w.at(u, z, -0.55)), [-w.n[0], -w.n[1], 0])
      w.poly(brick, [[U(0.95), 17.98], [U(1.72), 17.98], [U(1.5), 18.35], [U(0.95), 18.52]], detail ? 0.13 : 0.15)
    }
    box(w, stone, c, 0.85, 15.95, 17.0, 0, detail ? 0.13 : 0.11)
    if (detail) { box(w, stone, c, 0.5, 15.8, 17.2, 0, 0.1); w.poly(stone, arc(c, 15.85, 0.75, 180, 360, 8), 0.06); w.poly(brick, arc(c, 15.8, 0.55, 180, 360, 8), 0.09) }
    // Pedestal and the lead figure: Mercury on the west, Neptune on the east.
    w.solid(stone, [[c - 0.55, 17.95], [c + 0.55, 17.95], [c + 0.32, 18.6], [c - 0.32, 18.6]], -0.7, 0.1)
    face(stone, [w.at(c - 0.55, 17.95, -0.7), w.at(c + 0.55, 17.95, -0.7), w.at(c + 0.32, 18.6, -0.7), w.at(c - 0.32, 18.6, -0.7)], [-w.n[0], -w.n[1], 0])
    { const f = w.at(c, 0, -0.3); prism(stone, rectRing(f[0] - 0.35, f[1] - 0.35, f[0] + 0.35, f[1] + 0.35), 18.3, 18.65); if (detail) figure(lead, f[0], f[1], 18.65, 1.95); else lead.loft(([[18.65, 0.3], [19.6, 0.2], [20.1, 0.32], [20.25, 0.12], [20.62, 0.1]] as XY[]).map(([z, h]) => up(rectRing(f[0] - h, f[1] - h, f[0] + h, f[1] + h), z))) }

    // ---- the portal: two storeys of columns round an arch and an inscription
    const D = 0.75, base = west ? 4.35 : 4.7
    // The stone back plate and arch.
    box(w, stone, c, 3.25, base, 8.95, 0, 0.18)
    w.poly(stone, arched(c, 1.32, base, 6.85, q), 0.24)
    w.poly(win, arched(c, 1.04, base, 6.85, q + 2), 0.28)
    if (detail) { quad(w, stone, c, 0.05, base, 7.8, 0.32); quad(w, stone, c, 1.04, 6.78, 6.9, 0.32); box(w, stone, c, 0.2, 7.85, 8.3, 0.18, 0.4) }
    const col = (y: number, z0: number, z1: number, r: number, p: Part) => {
      const o = w.at(c + y, 0, 0.18 + r * 1.35), n = detail ? 6 : 4
      const rg = (R: number, z: number): V3[] => Array.from({ length: n }, (_, i) => { const a = ((i + 0.5) * 2 * Math.PI) / n; return [o[0] + R * Math.cos(a), o[1] + R * Math.sin(a), z] })
      if (detail) { p.loft([rg(r * 1.02, z0 + 0.12), rg(r * 0.86, z1 - 0.12)]); stone.loft([rg(r * 1.3, z0), rg(r, z0 + 0.16)]); stone.loft([rg(r * 0.86, z1 - 0.2), rg(r * 1.3, z1)]) }
      else { const A = rg(r * 1.1, z0), B = rg(r * 1.1, z1); for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; if (((A[i][0] + A[j][0]) / 2 - o[0]) * w.n[0] > -0.01) p.quad(A[i], A[j], B[j], B[i]) } } // the rear stands against the wall
    }
    for (const e of [-1, 1]) {
      for (const [y, p] of [[2.85, stone], [1.72, west ? lead : stone]] as [number, Part][]) {
        if (detail) box(w, stone, c + e * y, 0.36, base, 5.42, 0.18, D)
        col(e * y, detail ? 5.42 : base, 8.3, detail ? 0.22 : 0.27, p)
        box(w, stone, c + e * y, 0.34, 8.3, 8.95, 0.18, D)
      }
      col(e * 1.62, 10.0, 11.75, 0.17, west ? lead : stone)
      box(w, stone, c + e * 1.62, 0.27, 9.2, 10.0, 0.1, 0.62)
      const b = w.at(c + e * 2.85, 9.6, 0.45); if (detail) ball(stone, b[0], b[1], 9.62, 0.24)
      if (detail) { w.solid(stone, [[c + e * 2.0 - 0.12, 9.2], [c + e * 2.0 + 0.12, 9.2], [c + e * 2.0 + 0.1, 10.7], [c + e * 2.0 - 0.1, 10.7]], 0, 0.14); w.poly(lead, arched(c + e * 2.28, 0.2, 5.6, 7.0, 6), 0.215) }
      if (detail) { const p = w.at(c + e * 1.62, 0, 0.35), sq = (h: number) => rectRing(p[0] - h, p[1] - h, p[0] + h, p[1] + h); stone.loft([up(sq(0.16), 12.3), up(sq(0.12), 12.55), up(sq(0.02), 13.5)]) }
    }
    box(w, stone, c, 3.32, 8.92, 9.2, 0, D + 0.1)
    box(w, stone, c, 1.75, 9.2, 11.75, 0, 0.14)
    box(w, stone, c, 1.95, 11.75, 12.05, 0, detail ? 0.5 : 0.6); box(w, stone, c, 2.05, 12.05, 12.25, 0, 0.66)
    box(w, lead, c, 0.98, 10.25, 11.6, 0.14, 0.18)
    // The royal arms in their segmental hood, and the ball on it.
    const hood = arc(c, 12.25, 0.98, 0, 180, detail ? 10 : 5)
    w.solid(stone, hood, 0, 0.5)
    if (detail) { w.poly(gold, [[c - 0.24, 12.75], [c + 0.24, 12.75], [c + 0.3, 13.02], [c - 0.3, 13.02]], 0.53); w.poly(lead, [[c - 0.26, 12.35], [c + 0.26, 12.35], [c + 0.26, 12.72], [c - 0.26, 12.72]], 0.53) }
    { const b = w.at(c, 13.5, 0.25); ball(stone, b[0], b[1], 13.55, 0.27) }
    if (!west) {
      // Harbour end: the stone ground storey with the oak door, a grille above it.
      box(w, stone, c, 3.45, 0, 4.35, 0, 0.62); box(w, stone, c, 3.6, 4.35, 4.7, 0, 0.95)
      quad(w, brick, c, 0.98, 0.25, 3.62, 0.66)
      if (detail) {
        for (const e of [-1, 1]) for (const y of [2.95, 1.75]) box(w, stone, c + e * y, 0.26, 0.1, 4.2, 0.62, 0.78)
        quad(w, stone, c, 0.03, 0.25, 2.7, 0.69); quad(w, stone, c, 0.98, 2.72, 2.84, 0.69)
        box(w, lead, c, 1.2, 0, 0.42, 0.62, 1.1)
        for (let k = -7; k <= 7; k++) quad(w, lead, c + k * 0.17, 0.035, 4.7, 5.6, 0.62)
        quad(w, lead, c, 1.25, 5.55, 5.65, 0.63)
      }
    }
  }
  function turnedBox(x: number, y: number, z0: number, z1: number, h: number) { prism(stone, rectRing(x - h, y - h, x + h, y + h), z0, z1) }

  // ---- the west ramp: terrace, five steps, curved parapets (plan from OSM's walls)
  {
    const nW: XY[] = [[-70.45, 2.6], [-73.5, 3.2], [-77.7, 4.4], [-84.2, 7.2], [-90.1, 10.4]]
    const sW: XY[] = [[-70.95, -2.4], [-73.8, -3.2], [-77.5, -4.5], [-84.2, -7.6], [-90.6, -11.3]]
    const zs = [4.35, 3.55, 3.2, 2.7, 2.4]
    const T = rectRing(-70.6, -3.95, -63.9, 3.95)
    prism(stone, T, 0, 4.35)
    if (detail) profile(stone, T, [[4.1, 0], [4.18, 0.12], [4.35, 0.12]], true)
    lead.cap(up(rectRing(-71.2, -2.45, -64.6, 2.65), 4.4), true)
    // Steps from the terrace down to the ramp.
    const n = 5, drop = 0.75, run = 1.9
    if (!detail) face(lead, [[-71.2, -3, 4.4], [-71.2, 3, 4.4], [-73.1, 3.1, 3.6], [-73.1, -3.1, 3.6]], [0, 0, 1])
    else for (let k = 0; k < n; k++) {
      const x0 = -71.2 - (run * k) / n, x1 = x0 - run / n, z1 = 4.35 - (drop * (k + 1)) / n, z0 = k ? 4.35 - (drop * k) / n : 4.4
      face(lead, [[x0, -3, z0], [x0, 3, z0], [x0, 3, z1], [x0, -3, z1]], [-1, 0, 0])
      face(lead, [[x0, -3, z1], [x0, 3, z1], [x1, 3.1, z1], [x1, -3.1, z1]], [0, 0, 1])
    }
    face(lead, [[-73.09, -3.1, 3.6], [-73.6, -3.15, 3.55], [-73.5, 3.2, 3.55], [-73.09, 3.1, 3.6]], [0, 0, 1])
    // A short slope takes it down to the ground as the viewer fills it in under the model.
    const [A, B] = [nW[4], sW[4]], C: V3 = [A[0] - 2.6, A[1], 1.68], D: V3 = [B[0] - 2.6, B[1], 1.68], C0: V3 = [C[0], C[1], 0], D0: V3 = [D[0], D[1], 0]
    face(lead, [[...A, zs[4]], [...B, zs[4]], D, C], [-0.3, 0, 1]); face(lead, [C, D, D0, C0], [-1, 0, 0])
    face(stone, [[...A, zs[4]], [...A, 0], C0, C], [0, 1, 0]); face(stone, [[...B, zs[4]], [...B, 0], D0, D], [0, -1, 0])
    for (let k = 1; k < 4; k++) face(lead, [[nW[k][0], nW[k][1], zs[k]], [sW[k][0], sW[k][1], zs[k]], [sW[k + 1][0], sW[k + 1][1], zs[k + 1]], [nW[k + 1][0], nW[k + 1][1], zs[k + 1]]], [0, 0, 1])
    for (const [P, s] of [[nW, 1], [sW, -1]] as [XY[], number][]) for (let k = 0; k < 4; k++) {
      const t = 0.42, off = (i: number): XY => { const a = P[Math.max(0, i - 1)], b = P[Math.min(4, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [P[i][0] + (s * (b[1] - a[1]) * t) / l * 1, P[i][1] + (s * -(b[0] - a[0]) * t) / l] }
      const [a, b] = [P[k], P[k + 1]], [c, d] = [off(k), off(k + 1)], ha = zs[k] + 0.75, hb = zs[k + 1] + 0.75
      face(stone, [[c[0], c[1], 0], [d[0], d[1], 0], [d[0], d[1], hb], [c[0], c[1], ha]], [0, s, 0])
      face(stone, [[a[0], a[1], 0], [b[0], b[1], 0], [b[0], b[1], hb], [a[0], a[1], ha]], [0, -s, 0])
      face(stone, [[a[0], a[1], ha], [b[0], b[1], hb], [d[0], d[1], hb], [c[0], c[1], ha]], [0, 0, 1])
      if (k === 3) face(stone, [[b[0], b[1], 0], [d[0], d[1], 0], [d[0], d[1], hb], [b[0], b[1], hb]], [-1, 0, 0])
      if (k === 0) face(stone, [[a[0], a[1], 4.35], [c[0], c[1], 4.35], [c[0], c[1], ha], [a[0], a[1], ha]], [1, 0, 0])
    }
    const tw = wallsOf(T)
    for (const w of [tw[0], tw[2]]) {
      const u = w.ux(-68)
      w.poly(stone, arched(u, 0.72, 0, 1.75, q), 0.05); w.poly(win, arched(u, 0.48, 0, 1.75, q), detail ? 0.08 : 0.1)
      if (detail) {
        // Wrought-iron rail along the terrace sides.
        const r = new Wall([w.a[0], w.a[1] - w.n[1] * 0.15], [w.b[0], w.b[1] - w.n[1] * 0.15])
        for (let k = 0; k <= 10; k++) { const x = 0.1 + (k * (r.L - 0.2)) / 10; r.solid(lead, [[x - 0.035, 4.35], [x + 0.035, 4.35], [x + 0.035, 5.3], [x - 0.035, 5.3]], -0.05, 0); face(lead, [r.at(x - 0.035, 4.35, -0.05), r.at(x + 0.035, 4.35, -0.05), r.at(x + 0.035, 5.3, -0.05), r.at(x - 0.035, 5.3, -0.05)], [-r.n[0], -r.n[1], 0]) }
        for (const z of [4.55, 5.3]) { r.box(lead, 0, r.L, z, z + 0.08, -0.06, 0); face(lead, [r.at(0, z, -0.06), r.at(r.L, z, -0.06), r.at(r.L, z + 0.08, -0.06), r.at(0, z + 0.08, -0.06)], [-r.n[0], -r.n[1], 0]) }
      }
    }
  }

  // ---- the spire: copper octagon, open belfry, four dragons and their tails
  const X = 0.6
  const oct = (R: number): XY[] => Array.from({ length: 8 }, (_, i) => [X + R * Math.cos((i * Math.PI) / 4), R * Math.sin((i * Math.PI) / 4)])
  const L0 = 21.35, L1 = 21.9, O1 = 25.45, C0 = 25.95, C1 = 26.5
  copper.loft([up(oct(3.5), 13), up(oct(3.5), L0)])
  copper.loft([up(oct(3.5), L0 - 0.1), up(oct(3.92), L0 + 0.3), up(oct(3.92), L1 - 0.1), up(oct(3.45), L1)])
  copper.cap(up(oct(3.5), L1), true)
  for (const w of wallsOf(oct(3.5))) {
    const m = w.L / 2
    if (detail) {
      // Blind two-lobed panels between corner strips.
      for (const e of [0, 1]) w.box(copper, e ? w.L - 0.26 : 0, e ? w.L : 0.26, 14, 20.6, 0, 0.16)
      w.box(copper, 0, w.L, 20.75, L0, 0, 0.16)
      for (const e of [-1, 1]) {
        const A = arc(m + e * 0.54, 20.2, 0.54, 180, 0, 6)
        for (let k = 0; k < 6; k++) w.poly(copper, [A[k], A[k + 1], [A[k + 1][0], 20.75], [A[k][0], 20.75]], 0.16)
      }
    }
    // Belfry piers: one at each corner, a baluster between.
    const both = (pts: XY[], t: number) => { w.solid(copper, pts, -t, 0); face(copper, pts.map(([u, z]) => w.at(u, z, -t)), [-w.n[0], -w.n[1], 0]) }
if (detail) for (const e of [0, 1]) { const a = e ? w.L - 0.34 : 0; both([[a, L1], [a + 0.34, L1], [a + 0.34, O1], [a, O1]], 0.25) }
    if (detail) {
      const P: XY[] = [[L1, 0.17], [L1 + 1.0, 0.17], [L1 + 1.35, 0.25], [L1 + 2.0, 0.13], [L1 + 2.9, 0.2], [L1 + 3.15, 0.2], [O1, 0.42]]
      for (let k = 0; k < P.length - 1; k++) both([[m - P[k][1], P[k][0]], [m + P[k][1], P[k][0]], [m + P[k + 1][1], P[k + 1][0]], [m - P[k + 1][1], P[k + 1][0]]], 0.2)
      both([[0.3, L1 + 1.0], [w.L - 0.3, L1 + 1.0], [w.L - 0.3, L1 + 1.12], [0.3, L1 + 1.12]], 0.1)
    } else for (const u of [0.02, m]) { const h = 0.2, k = [w.at(u - h, 0, 0), w.at(u + h, 0, 0), w.at(u + h, 0, -2 * h + 0.1), w.at(u - h, 0, -2 * h + 0.1)].map((v) => [v[0], v[1]] as XY); copper.loft([up(k, L1), up(k, O1)]) }
  }
  copper.loft([up(oct(3.5), O1), up(oct(3.5), C0), up(oct(4.0), C1 - 0.15), up(oct(4.0), C1)])
  lead.cap(up(oct(3.5), O1), false)
  // Above the belfry the photo-scaled heights are stretched to the published 56 m.
  const K = (56 - C1) / (54.55 - C1), Z = (z: number) => C1 + (z - C1) * K
  lead.loft([up(oct(4.0), C1), up(oct(2.6), Z(27.0)), up(oct(1.65), Z(28.1)), up(oct(0.9), Z(30.6))])
  /** A tube along points with radii, in the vertical plane at angle `a`. */
  function limb(a: number, pts: [number, number, number, number][], n: number, flat = 1) {
    // pts: distance out, sideways, height, radius
    const c = Math.cos(a), s = Math.sin(a)
    const P = pts.map(([r, t, z]) => [X + c * r - s * t, s * r + c * t, Z(z)] as V3)
    const rings = P.map((p, i) => {
      const A = P[Math.max(0, i - 1)], B = P[Math.min(P.length - 1, i + 1)]
      const d = norm([B[0] - A[0], B[1] - A[1], B[2] - A[2]]), side = norm([-s, c, 0]), nn = norm(crossv(d, side)), sd = crossv(nn, d)
      return Array.from({ length: n }, (_, k) => { const b = (k * 2 * Math.PI) / n, R = pts[i][3]; return [0, 1, 2].map((j) => p[j] + R * (Math.cos(b) * sd[j] * flat + Math.sin(b) * nn[j])) as V3 })
    })
    for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < n; k++) {
      const l = (k + 1) % n, mid = [0, 1, 2].map((j) => (P[i][j] + P[i + 1][j]) / 2)
      const qd = [rings[i][k], rings[i][l], rings[i + 1][l], rings[i + 1][k]]
      const out = [0, 1, 2].map((j) => (qd[0][j] + qd[1][j] + qd[2][j] + qd[3][j]) / 4 - mid[j]) as V3
      face(lead, [qd[0], qd[1], qd[2]], out); face(lead, [qd[0], qd[2], qd[3]], out)
    }
    const last = rings[rings.length - 1], dir = [0, 1, 2].map((j) => P[P.length - 1][j] - P[P.length - 2][j]) as V3
    face(lead, last, dir)
  }
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2
    limb(a, detail
      ? [[0.7, 0, 31.9, 0.5], [1.3, 0, 31.0, 0.85], [1.75, 0, 30.2, 0.88], [2.15, 0, 29.3, 0.66], [2.6, 0, 28.4, 0.7], [3.05, 0, 27.75, 0.68], [3.45, 0, 27.55, 0.42], [3.8, 0, 27.55, 0.55], [4.3, 0, 27.25, 0.4], [4.85, 0, 27.05, 0.24]]
      : [[0.8, 0, 31.4, 0.6], [1.7, 0, 30.2, 0.85], [2.9, 0, 27.9, 0.66], [4.75, 0, 27.0, 0.3]], detail ? 7 : 4)
    if (detail) for (const e of [-1, 1]) {
      limb(a, [[2.6, e * 0.4, 28.3, 0.36], [2.95, e * 1.05, 27.75, 0.3], [3.1, e * 1.2, 27.05, 0.22], [3.55, e * 1.2, 26.75, 0.26]], 5)
      limb(a, [[1.35, e * 0.5, 30.8, 0.5], [1.85, e * 0.95, 29.8, 0.36], [1.75, e * 0.85, 28.9, 0.22], [2.1, e * 0.85, 28.4, 0.24]], 5)
    }
  }
  // The tails: four strands making just over two right-handed turns.
  {
    const R = (z: number) => { const t: XY[] = [[30.2, 1.42], [31, 1.4], [34, 1.26], [37, 1.02], [40.4, 0.78], [44, 0.54], [46.9, 0.24]]; for (let i = 1; i < t.length; i++) if (z <= t[i][0]) return t[i - 1][1] + ((t[i][1] - t[i - 1][1]) * (z - t[i - 1][0])) / (t[i][0] - t[i - 1][0]); return 0.24 }
    const n = detail ? 4 : 2, m = detail ? 48 : 16, z0 = 30.2, z1 = 46.9, TURNS = 2.4
    // A strand is a quarter of the section, a round back between two creases;
    // its normals lean out to either side so that each tail reads as a rope.
    const at = (st: number, i: number, k: number): [V3, V3] => {
      const t = i / n, z = z0 + ((z1 - z0) * k) / m
      const a = ((st + t) * Math.PI) / 2 + (TURNS * 2 * Math.PI * k) / m, r = R(z) * (0.64 + 0.4 * Math.pow(Math.sin(Math.PI * t), 0.8))
      const l = a + (t - 0.5) * 2.1, up_ = -2.4 * (t - 0.5)
      return [[X + r * Math.cos(a), r * Math.sin(a), Z(z)], norm([Math.cos(l), Math.sin(l), up_])]
    }
    for (let st = 0; st < 4; st++) for (let k = 0; k < m; k++) for (let i = 0; i < n; i++) {
      const [a, na] = at(st, i, k), [b, nb] = at(st, i + 1, k), [c, nc] = at(st, i + 1, k + 1), [d, nd] = at(st, i, k + 1)
      lead.tri(a, b, d, undefined, undefined, undefined, [na, nb, nd]); lead.tri(b, c, d, undefined, undefined, undefined, [nb, nc, nd])
    }
  }
  // Rod, three globes and three crowns, vane and tip.
  const rod = (r0: number, r1: number, z0: number, z1: number) => { const s = (r: number, z: number) => up(rectRing(X - r, -r, X + r, r), z); lead.loft([s(r0, z0), s(r1, z1)]) }
  rod(0.12, 0.05, Z(46.7), 56)
  for (const [z, crown] of [[48.1, 0], [49.2, 1], [50.3, 0], [51.05, 1], [51.85, 0], [52.55, 1]]) {
    if (!crown || !detail) ball(gold, X, 0, Z(z), detail ? 0.33 : 0.36)
    else {
      const rg = (r: number, zz: number): V3[] => Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return [X + r * Math.cos(a), r * Math.sin(a), zz] })
      gold.loft([rg(0.05, Z(z) - 0.22), rg(0.26, Z(z) - 0.2), rg(0.27, Z(z)), rg(0.4, Z(z) + 0.22), rg(0.05, Z(z) + 0.16)])
    }
  }
  { const z = Z(53.35), t = detail ? 0.18 : 0.24; for (const s of [-1, 1]) face(gold, [[X, 0, z - t], [X + 1.05, 0, z - t], [X + 1.05, 0, z + t], [X, 0, z + t]], [0, s, 0]) }

  // The quay front, the ends and the belfry are floodlit after dark, warmest low down.
  const wash = (p: V3, n: V3) => (p[2] > 26.6 ? 0.18 : p[2] > 17 && Math.hypot(p[0] - X, p[1]) < 4.2 ? 0.6 : Math.abs(n[2]) > 0.5 ? 0.12 : 0.6 - 0.018 * p[2])
  ship('Børsen', detail ? 'copenhagen-borsen.detail' : 'copenhagen-borsen', [
    { part: brick, material: { ...finish('borsen-brick', 0xb9674e), floodlight: wash } },
    { part: stone, material: { ...finish('borsen-sandstone', 0xd6c8ae), floodlight: wash } },
    { part: copper, material: { ...finish('borsen-copper', 0x93c9ae), floodlight: wash } },
    { part: lead, material: { ...finish('borsen-lead', 0xb0aca6), floodlight: wash } },
    { part: gold, material: finish('borsen-gold', 0xdcb64c) },
    { part: win, material: PALETTE.window },
  ], { bearing: 22.55, osm: 'way/25466204', height: 56 }, detail ? 40000 : 8000, detail ? 1_500_000 : 250_000)
}
const norm = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const crossv = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]

if (import.meta.main) { build(false); build(true) }
