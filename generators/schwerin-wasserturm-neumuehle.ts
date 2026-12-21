/**
 * Wasserturm Neumühle, Schwerin (Am Wasserturm): the brick-Gothic water
 * tower inscribed "Erbauet 1880" (other sources: built 1889, in service
 * 1890; unresolved), by the Berlin architect
 * Henry Gill, built by Carl Benduhn, on the highest natural ground of the
 * city. A round brick shaft, 11.5 m across, on a polygonal fieldstone base,
 * with four flat full-height bays (Risalite) at the diagonals; the one to
 * the south-east holds the door, a relief, three pointed windows, the
 * inscription and a frieze of blind lancets. Over the shaft a corbelled
 * gallery ring on brick brackets and deep little arches marks where the Intze
 * tank starts; above it the tank storey with an oculus in each bay, round
 * windows between them and a pointed-arch frieze, then a battlemented
 * parapet of slender merlons with thin copings and small pointed blind
 * arches, round a flat timber deck, each bay rising
 * through it into a stepped gable with a narrow middle pinnacle.
 * Original procedural geometry, CC0-1.0.
 *   bun generators/schwerin-wasserturm-neumuehle.ts
 * Writes models/schwerin-wasserturm-neumuehle.glb (Low) and
 * models/schwerin-wasserturm-neumuehle.detail.glb (High).
 *
 * Frame: x east, y north, z up, metres, bearing 316: the model's -y (the
 * door bay) faces true 136 (south-east); the four bays face the model's
 * axes. Origin = area centroid of OSM way/91610780, 11.3733522 E,
 * 53.6316835 N. y = 0 is the lowest ground under the footprint, on the
 * west side; the door sill is at 0.55 and the grass mound against the
 * north-east (model east) side rises to about 2.4, so the base there runs
 * into it. Elevation 0.
 *
 * Sources
 * - OSM way/91610780 (outline, an octagon 9.7 m across: too small;
 *   height 22.5) and its building:parts 219021710 (brick ring 15-16 m),
 *   219021711 (stone base, 2 m), 219021712 (brick from 2 m).
 * - Published: de.wikipedia "Wasserturm Schwerin-Neumühle": height 22.5 m,
 *   diameter 11.50 m, Intze tank 2 x 175 m3, polygonal fieldstone base,
 *   pointed windows, blind niches, round-arch frieze at the tank, crown of
 *   battlements; renovated 1990-91, 2000 and 2003.
 * - © GeoBasis-DE/M-V: DOM1 1 m surface model (WCS
 *   https://www.geodaten-mv.de/dienste/dom_wcs), DGM1 bare earth (WCS
 *   https://www.geodaten-mv.de/dienste/dgm_wcs) and the 20 cm digital
 *   orthophoto (WMS https://www.geodaten-mv.de/dienste/adv_dop). The DOM
 *   shows the round crown, the deck at 19.3, the rim at about 20.0 and four
 *   high points at the diagonals (the gables, read low in 1 m cells), which
 *   fix the bays' directions; the orthophoto shows the round plan, the
 *   deck and the mound to the north-east.
 * - Photos (Wikimedia Commons), all of the south-east (door) side:
 *   w1 "Schwerin Neumuehle Wasserturm-01.jpg", Radler59, CC BY-SA 4.0 (2021)
 *   w2 "Schwerin Neumuehle Wasserturm.jpg", Oberlausitzerin64, CC BY-SA 4.0 (2016)
 *   w6 "Wasserturm Schwerin Neumuehle-2.jpg", Backslash, CC BY-SA 3.0 (2009,
 *      square on: the main scale, 74 px/m)
 *   w7 "Wasserturm Schwerin Neumuehle.jpg", Niteshift, CC BY 2.5 (2007)
 *   w3 "Wasserturm Neumühle Sockel.jpg", Niteshift, CC BY-SA 3.0 (the base)
 *   w5 "Wasserturm Schwerin Neumuehle c.jpg", Niteshift, public domain
 *      (the deck, parapet and a pierced merlon)
 *
 * Published: total height 22.5 (to the pinnacles), diameter 11.5 (the
 * gallery ring). Measured (DOM, model z = DOM - 85.3): deck 19.3 (drawn at
 * 19.0 behind the parapet), rim 20.0. From w6 (scaled to these): base 3.0,
 * corbels 12.3-13.3, gallery 13.3-15.6, tank storey to 17.6, frieze 17.6-
 * 18.2, parapet to 19.9, merlons to 21.0, gable shoulders 21.4; the door
 * bay 4.4 wide, the door 1.6 x 3.0, the triple window, inscription and
 * lancet frieze. Counted: 6 blind lancets over the inscription, about 28
 * corbels round the gallery, 3 merlons between bays.
 * Estimated: the shaft radius (5.2) from the 11.5 m ring and the photos'
 * proportions; window sizes on the round parts.
 * Invented / unphotographed: the north-east, north-west and south-west
 * bays (model east, north and west) copy the door bay without the door,
 * relief and inscription; the round parts behind repeat those seen beside
 * the door bay. No licensed photo shows those sides.
 * Left out: the radio mast and the vent hut on the deck, railings, the
 * stair up the mound, the lettering.
 * Colours from the sunlit photos: brown-red brick 0x925845 (as elsewhere
 * in the batch), dark green glazed brick in bands, the shadowed arches of
 * the corbel table and the green door 0x3f4c43, grey fieldstone base
 * 0x8e8a84, light stone for thin copings and panels 0xcdc6b8, yellow brick
 * in the blind lancets 0xd8bf86.
 * Night: windows glow. No floodlighting in the licensed evidence.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { makeKit, writeModel, faceAt, poly, type XY, type Face } from './schwerin-staatstheater'

// ===== Levels and radii ======================================================
const BASE = 3.0, R_BASE = 5.55 // fieldstone base (16-gon, vertex radius)
const R_SHAFT = 5.2, SHAFT1 = 12.3 // brick shaft
const R_GAL = 5.75, GAL0 = 13.3, GAL1 = 15.6 // corbelled gallery ring
const R_TANK = 5.3, TANK1 = 17.6 // tank storey
const R_PAR = 5.42, FRZ1 = 18.2, PAR1 = 19.6 // frieze and parapet
const DECK = 18.7, R_IN = 5.0 // the deck and the parapet's inner face
const MER1 = 21.0, MER_CAP = 21.08 // merlons
const SHOULDER = 21.55, SH_CAP = 21.65, PIN = 22.4, PIN_CAP = 22.5 // gables
const BAY_W = 4.4, PIN_W = 1.8
const SILL = 0.55 // the door sill (map terrain in front of the door)

export function buildTower(detail: boolean) {
  const K = makeKit(detail)
  const brick = new Part(), glazed = new Part(), field = new Part(), light = new Part(), yellow = new Part(), win = new Part()
  const N = detail ? 32 : 24
  const PH = Math.PI / 4 - Math.PI / N // face centres on the diagonals and the axes
  const flat = (r: number) => r * Math.cos(Math.PI / N) // a face's distance at its centre
  /** A face on the shaft at compass angle a (degrees from +x, counter-clockwise), w wide, at distance d. */
  const at = (aDeg: number, d: number, w: number): Face => {
    const a = (aDeg * Math.PI) / 180, dir: XY = [Math.cos(a), Math.sin(a)]
    return faceAt([dir[0] * d, dir[1] * d], dir, w / 2)
  }
  /** A pointed (lancet) panel, apex angle from two arcs of radius w (equilateral). */
  const lancet = (part: Part, F: Face, s: number, w: number, h0: number, spring: number, d = 0.06) => {
    const n = detail ? 5 : 3, R = w
    const pts: V3[] = [F.P(s - w / 2, h0, d), F.P(s + w / 2, h0, d)]
    const rise = Math.sqrt(R * R - (w / 2) * (w / 2))
    for (let i = 0; i <= n; i++) { // right arc: centre at s - w/2
      const a = (Math.atan2(rise, w / 2) * i) / n
      pts.push(F.P(s - w / 2 + R * Math.cos(a), spring + R * Math.sin(a), d))
    }
    for (let i = n - 1; i > 0; i--) { // left arc: centre at s + w/2
      const a = (Math.atan2(rise, w / 2) * i) / n
      pts.push(F.P(s + w / 2 - R * Math.cos(a), spring + R * Math.sin(a), d))
    }
    poly(part, pts, F.N)
  }

  /** A turned surface without caps: profile [r, z] bottom to top, faces out of the axis. */
  const turn = (part: Part, prof: [number, number][], n: number) => {
    const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_: unknown, i: number): V3 => [r * Math.cos(PH + (2 * Math.PI * i) / n), r * Math.sin(PH + (2 * Math.PI * i) / n), z])
    for (let k = 0; k < prof.length - 1; k++) {
      const [r0, z0] = prof[k], [r1, z1] = prof[k + 1]
      const A = ring(r0, z0), B = ring(r1, z1)
      for (let i = 0; i < n; i++) {
        const j = (i + 1) % n
        const mx = (A[i][0] + A[j][0]) / 2, my = (A[i][1] + A[j][1]) / 2, ml = Math.hypot(mx, my)
        const out: V3 = [(mx / ml) * (z1 - z0), (my / ml) * (z1 - z0), -(r1 - r0)]
        if (r0 < 1e-6) poly(part, [A[i], B[j], B[i]], out)
        else if (r1 < 1e-6) poly(part, [A[i], A[j], B[i]], out)
        else poly(part, [A[i], A[j], B[j], B[i]], out)
      }
    }
  }

  // ===== The base ==============================================================
  K.lathe(field, 0, 0, [[R_BASE, 0], [R_BASE, BASE]], 16, { ph: PH })
  K.lathe(light, 0, 0, [[R_BASE - 0.05, BASE], [R_BASE + 0.1, BASE], [R_BASE + 0.1, BASE + 0.12], [R_SHAFT - 0.1, BASE + 0.4]], 16, { ph: PH })

  // ===== Shaft, gallery, tank storey, parapet: one turned profile =============
  turn(brick, [[R_SHAFT, BASE + 0.2], [R_SHAFT, SHAFT1]], N)
  turn(glazed, [[R_SHAFT, SHAFT1], [R_GAL, GAL0]], N) // the corbel table's shadowed underside
  turn(brick, [
    [R_GAL, GAL0], [R_GAL, GAL1],
    [R_TANK, GAL1], [R_TANK, TANK1], [R_PAR, TANK1], [R_PAR, PAR1],
    [R_IN, PAR1], [R_IN, DECK],
  ], N)
  turn(field, [[R_IN, DECK], [0, DECK]], N) // the timber deck, weathered grey
  // glazed bands: under the corbels, round the gallery's top, the frieze
  for (const [r, z0, z1] of [[R_SHAFT, SHAFT1 - 0.45, SHAFT1 - 0.15], [R_GAL, GAL1 - 0.35, GAL1], [R_PAR, FRZ1 - 0.1, FRZ1 + 0.15]] as [number, number, number][]) {
    turn(glazed, [[r + 0.04, z0 + 0.04], [r + 0.04, z1]], N)
  }
  // the pointed-arch frieze under the parapet stands proud
  turn(brick, [[R_PAR, TANK1 - 0.05], [R_PAR + 0.12, TANK1 - 0.05], [R_PAR + 0.12, FRZ1 - 0.1], [R_PAR, FRZ1 - 0.1]], N)
  // coping on the parapet
  turn(light, [[R_PAR, PAR1 - 0.04], [R_PAR + 0.04, PAR1 - 0.04], [R_PAR + 0.04, PAR1 + 0.08], [R_IN - 0.04, PAR1 + 0.08], [R_IN - 0.04, PAR1 - 0.04], [R_IN, PAR1 - 0.04]], N)

  // ===== Corbels under the gallery ============================================
  {
    const n = detail ? 28 : 24
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) / n) * 360
      // skip where a bay stands (its face carries the gallery itself)
      const F = at(a, flat(R_SHAFT), 0.5)
      const d1 = R_GAL - flat(R_SHAFT) - 0.02
      // a bracket: deep at the top, a sloped underside
      const P = (s: number, z: number, d: number) => F.P(s, z, d)
      const zb = SHAFT1 - 0.3, zt = GAL0
      const sL = 0.24, sR = 0.24
      poly(brick, [P(-sL, zt - 0.35, d1), P(sR, zt - 0.35, d1), P(sR, zt, d1), P(-sL, zt, d1)], F.N)
      poly(brick, [P(-sL, zb, 0.05), P(sR, zb, 0.05), P(sR, zt - 0.35, d1), P(-sL, zt - 0.35, d1)], [F.N[0], F.N[1], -0.9])
      poly(brick, [P(-sL, zb, 0.05), P(-sL, zt - 0.35, d1), P(-sL, zt, d1), P(-sL, zt, 0.0)], [-F.t[0], -F.t[1], 0])
      poly(brick, [P(sR, zb, 0.05), P(sR, zt, 0.0), P(sR, zt, d1), P(sR, zt - 0.35, d1)], [F.t[0], F.t[1], 0])
      {
        // the little arch between this bracket and the next, a brick apron under the ring
        const F2 = at(a + 180 / n, flat(R_GAL) - 0.02, 1.0)
        const span = (2 * Math.PI * R_GAL) / n - 0.4, r = span / 2
        const h = span / 2 + 0.05, base = GAL0 - 0.6
        const ring: XY[] = [[-h, GAL0 - 0.02], [-h, base]]
        for (let k = 6; k >= 0; k--) ring.push([r * Math.cos((Math.PI * k) / 6), base + r * 0.6 * Math.sin((Math.PI * k) / 6)])
        ring.push([h, base], [h, GAL0 - 0.02])
        K.fpoly(brick, F2, ring, 0.0, 1)
        K.fpoly(brick, F2, ring, -0.3, -1)
      }
    }
  }

  // ===== The four bays =========================================================
  const bay = (aDeg: number, door: boolean) => {
    const dLow = R_BASE + 0.02, dUp = R_PAR + 0.14
    const back = Math.sqrt(R_SHAFT * R_SHAFT - (BAY_W / 2) ** 2) - 0.1
    const F = at(aDeg, dLow, BAY_W), s0 = 0, s1 = BAY_W, c = BAY_W / 2
    const z0 = door ? 0 : BASE + 0.12
    // lower bay, under the gallery
    K.fbox(brick, F, s0, s1, z0, SHAFT1, -(dLow - back), 0, 'k')
    // lisenes at its edges (detail) and a glazed band at the top
    if (detail) for (const s of [0.3, BAY_W - 0.3]) K.fbox(brick, F, s - 0.3, s + 0.3, z0, SHAFT1 - 0.4, 0, 0.12, 'k')
    K.fbox(glazed, F, s0, s1, SHAFT1 - 0.45, SHAFT1 - 0.15, 0, 0.1, 'k')
    if (door) {
      // the door: round-headed, green, in a brick surround
      K.archPane(glazed, F, c, 1.6, SILL, SILL + 2.2, 0.05)
      if (detail) {
        K.archBand(brick, F, c, 1.6, SILL + 2.2, 0.35, 0.14)
        K.fbox(light, F, c - 1.1, c + 1.1, 0, SILL, 0, 0.3, 'k') // the step
      } else K.fbox(light, F, c - 1.1, c + 1.1, 0, SILL, 0, 0.25, 'k')
      // the relief over it, with glazed bricks either side
      K.fbox(light, F, c - 0.4, c + 0.4, 3.75, 4.55, 0, 0.08, 'k')
      K.fbox(glazed, F, c - 1.4, c - 0.6, 4.0, 4.3, 0, 0.06, 'k')
      K.fbox(glazed, F, c + 0.6, c + 1.4, 4.0, 4.3, 0, 0.06, 'k')
      K.fbox(glazed, F, c - 0.5, c + 0.5, 4.7, 5.0, 0, 0.06, 'k')
    }
    // three pointed windows on a glazed sill band
    K.fbox(glazed, F, c - 1.5, c + 1.5, 5.25, 5.45, 0, 0.08, 'k')
    lancet(win, F, c, 0.65, 5.5, 7.1)
    lancet(win, F, c - 0.95, 0.55, 5.5, 6.7)
    lancet(win, F, c + 0.95, 0.55, 5.5, 6.7)
    // the inscription panel (only on the door bay; the others plain)
    if (door) K.fbox(light, F, c - 1.55, c + 1.55, 8.35, 9.1, 0, 0.08, 'k')
    // six blind lancets in yellow brick
    for (let k = 0; k < 6; k++) {
      const s = c + (k - 2.5) * 0.62
      lancet(yellow, F, s, 0.34, 9.75, 10.9, 0.06)
      // the piers between the niches stand proud (detail)
      if (detail) K.fbox(brick, F, s + 0.17, s + 0.45, 9.6, 11.2, 0, 0.12, 'kb')
      if (detail && k === 0) K.fbox(brick, F, s - 0.45, s - 0.17, 9.6, 11.2, 0, 0.12, 'kb')
    }
    // upper bay: tank storey, parapet and the stepped gable
    const backU = Math.sqrt(R_IN * R_IN - (BAY_W / 2) ** 2) - 0.05
    const G = at(aDeg, dUp, BAY_W)
    K.fbox(brick, G, 0, BAY_W, GAL1, SHOULDER, -(dUp - backU), 0, '')
    K.fbox(light, G, -0.04, BAY_W + 0.04, SHOULDER, SH_CAP, -(dUp - backU) - 0.04, 0.05, '')
    K.fbox(brick, G, c - PIN_W / 2, c + PIN_W / 2, SH_CAP, PIN, -(dUp - backU), 0, 'b')
    K.fbox(light, G, c - PIN_W / 2 - 0.04, c + PIN_W / 2 + 0.04, PIN, PIN_CAP, -(dUp - backU) - 0.04, 0.05, '')
    // the oculus with a brick ring
    K.disc(win, G, c, 16.55, 0.62, 0.06, detail ? 16 : 10)
    if (detail) K.discRing(brick, G, c, 16.55, 0.62, 0.9, 0.12, 16)
    // tall blind lancets either side of it, two over it, two open ones in the pinnacle
    for (const g of [-1, 1]) lancet(yellow, G, c + g * 1.45, 0.42, 15.9, 19.6, 0.06)
    for (const g of [-1, 1]) lancet(yellow, G, c + g * 0.42, 0.5, 18.25, 19.4, 0.06)
    for (const g of [-1, 1]) lancet(glazed, G, c + g * 0.38, 0.4, 21.8, 22.0, 0.06)
    // glazed band across the bay at the deck
    K.fbox(glazed, G, -0.04, BAY_W + 0.04, FRZ1 - 0.1, FRZ1 + 0.15, 0, 0.14, 'k')
    if (detail) {
      // little blind rosettes high in the bay (w6), as discs
      for (const g of [-1, 1]) K.disc(yellow, G, c + g * 1.45, 20.35, 0.2, 0.05, 10)
      // lisenes
      for (const s of [0.25, BAY_W - 0.25]) K.fbox(brick, G, s - 0.25, s + 0.25, GAL1, SHOULDER, 0, 0.1, 'kb')
    }
  }
  bay(270, true) // model south: the door bay, true south-east
  bay(0, false)
  bay(90, false)
  bay(180, false)

  // ===== Windows on the round parts ===========================================
  for (const a of [45, 135, 225, 315]) {
    const F = at(a, flat(R_SHAFT), 2.4), c = 1.2
    // a tall round-headed window over a glazed sill (w6)
    K.archPane(win, F, c, 1.0, 4.4, 6.6, 0.05)
    K.fbox(glazed, F, c - 0.65, c + 0.65, 4.2, 4.4, 0, 0.1, 'k')
    // three pointed windows over a glazed band
    K.fbox(glazed, F, c - 1.1, c + 1.1, 7.75, 7.95, 0, 0.1, 'k')
    lancet(win, F, c, 0.45, 8.0, 9.5, 0.05)
    lancet(win, F, c - 0.7, 0.4, 8.0, 9.1, 0.05)
    lancet(win, F, c + 0.7, 0.4, 8.0, 9.1, 0.05)
    // a small window in the base (w6)
    const Fb = at(a, R_BASE * Math.cos(Math.PI / 16), 1.0)
    K.pane(win, Fb, 0.5, 0.7, 1.1, 2.2, 0.05)
    // round-headed window in the tank storey
    const T = at(a, flat(R_TANK), 1.2)
    K.archPane(win, T, 0.6, 0.85, 15.85, 16.8, 0.05)
    if (detail) {
      K.archBand(brick, F, c, 1.0, 6.6, 0.22, 0.1)
      K.archBand(brick, T, 0.6, 0.85, 16.8, 0.2, 0.1)
      // round windows split by a cross of bars
      K.fbox(light, F, c - 0.05, c + 0.05, 4.4, 7.05, 0, 0.09, 'kb')
      K.fbox(light, F, c - 0.5, c + 0.5, 5.8, 5.9, 0, 0.09, 'kb')
    }
  }

  // ===== Merlons ===============================================================
  for (let q = 0; q < 4; q++) for (let m = 0; m < 3; m++) {
    const a = q * 90 + 31 + m * 14
    const w = 0.95, dOut = R_PAR + 0.12, dep = dOut - R_IN + 0.02
    const F = at(a, dOut, w)
    K.fbox(brick, F, 0, w, PAR1, MER1, -dep, 0, 'b')
    K.fbox(light, F, -0.03, w + 0.03, MER1, MER_CAP, -dep - 0.03, 0.05, '')
    // a slot pierced through it (w5), shown dark front and back
    lancet(glazed, F, w / 2, 0.22, PAR1 + 0.2, MER1 - 0.3, 0.06)
    if (detail) {
      const Bk = at(a + 180, -(dOut - dep), w) // the inner face, facing the deck
      lancet(glazed, Bk, w / 2, 0.22, PAR1 + 0.2, MER1 - 0.3, 0.06)
    }
  }

  // ===== Small pointed blind arches round the parapet (w5, w6) ================
  {
    const fw = 2 * R_PAR * Math.sin(Math.PI / N), per = detail ? 2 : 1
    for (let i = 0; i < N; i++) {
      const aDeg = 45 + (i * 360) / N, m = ((aDeg % 90) + 90) % 90
      if (m < 27 || m > 63) continue
      const F = at(aDeg, flat(R_PAR), fw)
      for (let k = 0; k < per; k++) lancet(glazed, F, ((k + 0.5) * fw) / per, 0.24, FRZ1 + 0.3, 19.1, 0.05)
    }
  }

  // ===== Detail: frieze arches, gallery slots ==================================
  if (detail) {
    // the pointed-arch frieze: little drops under the frieze band
    const n = 40
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 360
      const off = Math.abs(((a % 90) + 90) % 90 - 45)
      if (off > 45 - 22) continue
      const F = at(a, flat(R_TANK), 0.16)
      K.fbox(brick, F, 0, 0.16, TANK1 - 0.6, TANK1 - 0.05, 0, flat(R_PAR) + 0.12 - flat(R_TANK) - 0.01, 'k')
    }
    // vertical dark slots round the gallery band (the trefoil frieze, simplified)
    const m = 36
    for (let i = 0; i < m; i++) {
      const a = ((i + 0.5) / m) * 360
      const F = at(a, flat(R_GAL), 0.2)
      K.fbox(glazed, F, 0, 0.2, GAL0 + 0.55, GAL1 - 0.55, 0, 0.04, 'k')
    }
  }

  return { brick, glazed, field, light, yellow, win }
}

if (import.meta.main) {
  const BRICK = finish('brick-red', 0x925845)
  const GLAZED = finish('brick-glazed-green', 0x3f4c43)
  const FIELD = finish('fieldstone', 0x8e8a84)
  const LIGHT = finish('stone-light', 0xcdc6b8)
  const YELLOW = finish('brick-yellow', 0xd8bf86)
  for (const detail of [false, true]) {
    const m = buildTower(detail)
    writeModel(`models/schwerin-wasserturm-neumuehle${detail ? '.detail' : ''}.glb`, 'schwerin-wasserturm-neumuehle', [
      { part: m.brick, material: BRICK },
      { part: m.glazed, material: GLAZED },
      { part: m.field, material: FIELD },
      { part: m.light, material: LIGHT },
      { part: m.yellow, material: YELLOW },
      { part: m.win, material: PALETTE.window },
    ])
  }
}
