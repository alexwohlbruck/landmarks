/**
 * St. Pauli-Elbtunnel (Alter Elbtunnel), the north entrance building
 * (Raabe & Wöhlecke, 1907-1911, tuff stone, copper dome): original
 * procedural geometry, CC0-1.0.
 * bun generators/hamburg-alter-elbtunnel.ts
 * Writes models/hamburg-alter-elbtunnel.glb (Low) and
 * models/hamburg-alter-elbtunnel.detail.glb (High: window bars, the figures
 * on the posts, the dome's seams, roof hatches, door grilles, the porch's
 * lamps).
 *
 * Model frame: x east, y north, z up, metres, bearing 0. Origin = the OSM
 * outline's centroid, 9.966604 E, 53.545880 N. Heights are over the street
 * datum, LIFT above y = 0.
 *
 * A separate building from the Landungsbrücken (its own model): in OSM and
 * on the LGV orthophoto the two stand about 7 m apart, with a ramp and
 * stairs between them, and meet only underground.
 *
 * Ground. Mapterhorn smooths the quay into the river: the drawn ground
 * falls from 3.6 m at the street porch to 0 at the river, where the real
 * building stands on level ground above the promenade (LGV LoD2: ground
 * 5.8 m DHHN2016 all round). The street datum is LIFT = 3.3 m over y = 0,
 * the smallest that clears the porch's doorways (about 90% visible). The
 * dark plinth runs down to y = 0, so up to 3.3 m more of it shows on the
 * river side, where the terrace wall stands in reality, and the two gable
 * portals, level with the street in reality, get steps down to the drawn
 * ground. Catalog elevation stays 0.
 *
 * What makes it the Elbtunnel building, and how each is drawn
 * 1. The great low copper dome over the lift shaft on a flared copper skirt
 *    with seven round windows toward the river. Brown-grey (renewed about
 *    2010, green before; brown on every photo from 2013 to 2026 and on the
 *    2024 orthophoto). No lantern, only a small flat cap.
 * 2. The river front: a half-drum of seven tall windows between stone piers.
 * 3. The hall across it under one low gable roof. East and west fronts
 *    alike: two pylons, each with three tall windows between stone posts
 *    under a copper-capped ledge and a small window below; between them the
 *    set-back middle wall with a deep round-arched portal springing from the
 *    plinth, two square reliefs, six small windows, the gable.
 * 4. The street front: the same pylons, four groups of four slots under the
 *    eave, and the porch: two piers, three round columns on pedestals, a
 *    lintel and a broad gable with flared eaves and a carved coat of arms.
 *
 * Sources
 * - OSM way/48361392 (outline) and its parts way/697524432 (the hall),
 *   697624037 (the drum, 21 m), 362565055 (the dome, 22 m), 362565056 (the
 *   porch), (c) OpenStreetMap contributors, ODbL: the plan lines.
 * - LGV Hamburg 2024 true orthophoto (DOP 20 cm) and LoD2-DE heights
 *   (measuredHeight 19.9 m), Freie und Hansestadt Hamburg, LGV, Datenlizenz
 *   Deutschland Namensnennung 2.0 (dl-de/by-2-0): the roof plan (one ridge
 *   along the hall, the dome's and skirt's circles, the hatches).
 * - Published: architects Raabe & Wöhlecke, 1907-1911, tuff on the St.
 *   Pauli side, copper domes (https://de.wikipedia.org/wiki/St._Pauli-Elbtunnel).
 * - Photos (Wikimedia Commons), opened and compared:
 *   "Alter Elbtunnel - Eingangsgebauede", Heidas, CC BY-SA 3.0 (west and
 *     south-west fronts close up, before the dome's renewal)
 *     https://commons.wikimedia.org/wiki/File:Alter_Elbtunnel_-_Eingangsgebauede.jpg
 *   "St. Pauli Elbtunnel", Kim Lembke, CC BY-SA 4.0 (street and east fronts, 2021)
 *     https://commons.wikimedia.org/wiki/File:St._Pauli_Elbtunnel.jpg
 *   "Alter Elbtunnel, St. Pauli, Hamburg, Germany - panoramio (43)" and
 *     "(90)", Foto Fitti, CC BY-SA 3.0 (the street front and lit porch at dusk)
 *     https://commons.wikimedia.org/wiki/File:Alter_Elbtunnel,_St._Pauli,_Hamburg,_Germany_-_panoramio_(43).jpg
 *   "Eingang zum Elbtunnel - panoramio", hh oldman, CC BY 3.0 (inside a portal)
 *     https://commons.wikimedia.org/wiki/File:Eingang_zum_Elbtunnel_-_panoramio.jpg
 *   "Landungsbrücken (Hamburg-St. Pauli).Alter Elbtunnel.phb.ajb", Ajepbah,
 *     CC BY-SA 3.0 de (the east front from the air, 2013)
 *     https://commons.wikimedia.org/wiki/File:Landungsbrücken_(Hamburg-St._Pauli).Alter_Elbtunnel.phb.ajb.jpg
 *   "Hamburg 20260815 Alter Elbtunnel", NutzerAusBerlin, CC0 (the river front, 2026)
 *     https://commons.wikimedia.org/wiki/File:Hamburg_20260815_Alter_Elbtunnel.jpg
 *   "Eingangsgebäude zum Alten Elbe Tunnel", Martina Nolte, CC BY-SA 3.0 de (aerial, 2013)
 *     https://commons.wikimedia.org/wiki/File:Eingangsgebäude_zum_Alten_Elbe_Tunnel.jpg
 *
 * Measured / published / estimated
 * - From OSM: the hall 30.6 x 19.3 m, the porch 19.8 m wide (centred here on
 *   the hall). The drum's piers at radius 13.1 m (OSM 12.6): the orthophoto's
 *   eave is 13.7 m out.
 * - Measured on the photos: the fronts' rhythm on the 2013 aerial (pylons
 *   6.5 m, windows 2.1 / 3.2 / 4.3 m from the corners); their heights on the
 *   west photo; eave 12, skirt 15.4, dome 21 on the 2026 river photo, scaled
 *   by the hall's length and people at its foot. OSM says 22 m and LoD2
 *   19.9 m for the top: this lies between.
 * - Estimated: the portals' depth, the porch's depth and column sizes.
 * - Inferred: the four lit doorways behind the porch's columns (photos show
 *   only the dark or lit opening), the west front's figures (none seen).
 * - Seen in no photo: the hall's bare river walls beside the drum close up.
 * - Night: the windows, the doors behind the portals and porch and the
 *   porch's lamps glow (the dusk photos). No floodlighting was found.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'

const LIFT = 3.3 // the street datum over y = 0
const B = -LIFT // the foot of everything that stands on the ground
type XY = [number, number]
// OSM plan, shifted to the outline's centroid.
const OX = 0.27, OY = 1.12
const X0 = -15.1 - OX, X1 = 15.5 - OX, Y0 = -7.2 - OY, Y1 = 12.1 - OY // the hall
const CX = (X0 + X1) / 2, CY = -1.6 - OY // the drum's centre, on the hall's axis
const RP = 13.1, RW = 12.65 // the drum: its piers' faces, and the windows' plane between them
const PW = 9.7, PY = Y1 + 2.6 // the porch: half its width, its front
const EAVE = 12, PEAK = 15.1, RING = 15.4, TOP = 21, RD = 10.35
const PLINTH = 1.7, YR = (Y0 + Y1) / 2

function build(detail: boolean) {
  const stone = new Part(), trim = new Part(), cop = new Part(), win = new Part(), door = new Part(), lamp = new Part()

  /** A convex polygon facing `out`; heights are above the street datum. */
  function poly(part: Part, pts: V3[], out: V3) {
    const q = pts.map(([x, y, z]): V3 => [x, y, z + LIFT])
    let n: V3 = [0, 0, 0]
    q.forEach((a, i) => {
      const b = q[(i + 1) % q.length]
      n = [n[0] + (a[1] - b[1]) * (a[2] + b[2]), n[1] + (a[2] - b[2]) * (a[0] + b[0]), n[2] + (a[0] - b[0]) * (a[1] + b[1])]
    })
    if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) q.reverse()
    for (let i = 1; i < q.length - 1; i++) part.tri(q[0], q[i], q[i + 1])
  }
  /** A wall's frame from a to b: s along it, d out of it (to the right of a -> b). */
  function face(a: XY, b: XY) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L], o: XY = [t[1], -t[0]]
    const P = (s: number, z: number, d = 0): V3 => [a[0] + t[0] * s + o[0] * d, a[1] + t[1] * s + o[1] * d, z]
    const N: V3 = [o[0], o[1], 0], T: V3 = [t[0], t[1], 0], M: V3 = [-t[0], -t[1], 0]
    const rect = (part: Part, s0: number, s1: number, z0: number, z1: number, d = 0) =>
      poly(part, [P(s0, z0, d), P(s1, z0, d), P(s1, z1, d), P(s0, z1, d)], N)
    /** A box from depth d0 to d1; `open` leaves out faces: t(op), b(ottom), l, r. */
    const block = (part: Part, s0: number, s1: number, z0: number, z1: number, d1: number, d0 = 0, open = '', top: Part = part) => {
      rect(part, s0, s1, z0, z1, d1)
      if (!open.includes('t')) poly(top, [P(s0, z1, d0), P(s1, z1, d0), P(s1, z1, d1), P(s0, z1, d1)], [0, 0, 1])
      if (!open.includes('b')) poly(part, [P(s0, z0, d0), P(s1, z0, d0), P(s1, z0, d1), P(s0, z0, d1)], [0, 0, -1])
      if (!open.includes('l')) poly(part, [P(s0, z0, d0), P(s0, z0, d1), P(s0, z1, d1), P(s0, z1, d0)], M)
      if (!open.includes('r')) poly(part, [P(s1, z0, d0), P(s1, z0, d1), P(s1, z1, d1), P(s1, z1, d0)], T)
    }
    /** A skin d proud of the core with openings [s0, s1, z0, z1] through it, and their reveals. */
    const skin = (part: Part, s0: number, s1: number, z0: number, z1: number, d: number, holes: [number, number, number, number][]) => {
      const ss = [...new Set([s0, s1, ...holes.flatMap(h => [h[0], h[1]])])].sort((p, q) => p - q)
      const zs = [...new Set([z0, z1, ...holes.flatMap(h => [h[2], h[3]])])].sort((p, q) => p - q)
      for (let i = 0; i + 1 < ss.length; i++) for (let j = 0; j + 1 < zs.length; j++) {
        const s = (ss[i] + ss[i + 1]) / 2, z = (zs[j] + zs[j + 1]) / 2
        if (!holes.some(h => s > h[0] && s < h[1] && z > h[2] && z < h[3])) rect(part, ss[i], ss[i + 1], zs[j], zs[j + 1], d)
      }
      for (const [a0, a1, b0, b1] of holes) {
        poly(part, [P(a0, b0, 0), P(a0, b0, d), P(a0, b1, d), P(a0, b1, 0)], T)
        poly(part, [P(a1, b0, 0), P(a1, b0, d), P(a1, b1, d), P(a1, b1, 0)], M)
        poly(part, [P(a0, b0, 0), P(a1, b0, 0), P(a1, b0, d), P(a0, b0, d)], [0, 0, 1])
        poly(part, [P(a0, b1, 0), P(a1, b1, 0), P(a1, b1, d), P(a0, b1, d)], [0, 0, -1])
      }
    }
    const arc = (s: number, r: number, zc: number, n: number, d = 0) =>
      Array.from({ length: n + 1 }, (_, i) => P(s - r * Math.cos((Math.PI * i) / n), zc + r * Math.sin((Math.PI * i) / n), d))
    const arched = (part: Part, s: number, w: number, z0: number, zc: number, d: number, n: number) =>
      poly(part, [P(s + w / 2, z0, d), P(s - w / 2, z0, d), ...arc(s, w / 2, zc, n, d)], N)
    return { L, P, N, T, M, rect, block, skin, arc, arched }
  }
  type Face = ReturnType<typeof face>

  // ===== The hall's four walls =============================================
  // Each end of a front is a pylon standing PD proud, with three tall windows
  // between two stone posts and a small square window over the plinth.
  const PD = 0.4, PYL = 6.5
  const fS = face([X0, Y0], [X1, Y0]), fN = face([X1, Y1], [X0, Y1]), fE = face([X1, Y0], [X1, Y1]), fW = face([X0, Y1], [X0, Y0])
  /** A pylon from s0 to s1; c = the window group's centre; `figs` sets figures on its posts. */
  function pylon(f: Face, s0: number, s1: number, c: number, figs: boolean) {
    const G: [number, number, number, number] = [c - 1.5, c + 1.5, 4.3, 11.2], Q: [number, number, number, number] = [c - 0.55, c + 0.55, PLINTH, 2.9]
    f.skin(stone, s0, s1, PLINTH, EAVE - 0.4, PD, [G, Q])
    f.rect(win, G[0], G[1], G[2], G[3], 0.06)
    f.rect(win, Q[0], Q[1], Q[2], Q[3], 0.06)
    for (const e of [-0.55, 0.55]) {
      f.block(stone, c + e - 0.2, c + e + 0.2, G[2], G[3], PD - 0.04, 0.06, 'tb')
      if (figs && detail) {
        f.block(trim, c + e - 0.24, c + e + 0.24, 9.0, 9.35, PD + 0.16, PD - 0.04)
        f.block(trim, c + e - 0.17, c + e + 0.17, 9.35, 10.55, PD + 0.1, PD - 0.04, 'b')
        f.block(trim, c + e - 0.11, c + e + 0.11, 10.55, 10.9, PD + 0.1, PD - 0.04, 'b')
      }
    }
    if (detail) {
      for (const z of [6.0, 7.7, 9.4]) f.rect(cop, G[0], G[1], z, z + 0.12, 0.13)
      f.rect(cop, c - 0.05, c + 0.05, Q[2], Q[3], 0.13)
    }
  }
  /** The dark plinth, from the ground up to PLINTH. */
  const plinth = (f: Face, s0: number, s1: number, d: number, open = '') => f.block(cop, s0, s1, B, PLINTH, d, 0, open + 'b', stone)

  // East and west fronts: two pylons, and between them the arched portal with
  // a row of six small windows over it.
  const arcN = detail ? 14 : 10, AR = 2.6, DEEP = 2.4
  for (const [f, figs] of [[fE, 1], [fW, -1]] as const) {
    const m = f.L / 2, a = PYL, b = f.L - PYL
    pylon(f, -PD, PYL, 3.2, false); pylon(f, b, f.L + PD, f.L - 3.2, figs > 0)
    for (const [s, e] of [[a, f.T], [b, f.M]] as [number, V3][]) poly(stone, [f.P(s, PLINTH, 0), f.P(s, PLINTH, PD), f.P(s, EAVE, PD), f.P(s, EAVE, 0)], e)
    plinth(f, -PD - 0.12, a, PD + 0.12); plinth(f, b, f.L + PD + 0.12, PD + 0.12)
    // the middle wall round the arch, springing from the plinth
    const arch = f.arc(m, AR, PLINTH, arcN), back = f.arc(m, AR, PLINTH, arcN, -DEEP)
    f.rect(stone, a, m - AR, PLINTH, EAVE); f.rect(stone, m + AR, b, PLINTH, EAVE)
    f.rect(cop, a, m - AR, B, PLINTH); f.rect(cop, m + AR, b, B, PLINTH)
    for (let i = 0; i < arcN; i++) {
      const p = arch[i], q = arch[i + 1]
      poly(stone, [p, q, [q[0], q[1], EAVE], [p[0], p[1], EAVE]], f.N)
      const c = f.P(m, PLINTH), mid: V3 = [c[0] - (p[0] + q[0]) / 2, c[1] - (p[1] + q[1]) / 2, c[2] - (p[2] + q[2]) / 2]
      poly(trim, [p, q, back[i + 1], back[i]], mid)
    }
    // the portal's floor on the street datum, its sides and steps down to the map's ground
    for (const [s, e] of [[m - AR, f.T], [m + AR, f.M]] as [number, V3][]) poly(cop, [f.P(s, 0, 0), f.P(s, 0, -DEEP), f.P(s, PLINTH, -DEEP), f.P(s, PLINTH, 0)], e)
    poly(cop, [f.P(m - AR, 0, 0), f.P(m + AR, 0, 0), f.P(m + AR, 0, -DEEP), f.P(m - AR, 0, -DEEP)], [0, 0, 1])
    f.rect(cop, m - AR, m + AR, B, 0)
    for (let k = 1; k <= 6; k++) f.block(cop, m - AR, m + AR, B, -0.28 * k, 0.34 * k, 0.34 * (k - 1), 'b')
    // its back wall: an arched door and an arched window
    f.arched(stone, m, 2 * AR, 0, PLINTH, -DEEP, arcN)
    const n2 = detail ? 10 : 6
    f.arched(door, m + 1.15, 1.7, 0, 1.75, -DEEP + 0.07, n2)
    f.arched(door, m - 1.15, 1.7, 0.9, 1.75, -DEEP + 0.07, n2)
    if (detail) for (const s of [m - 1.15, m + 1.15]) {
      for (const k of [-0.42, 0, 0.42]) f.rect(cop, s + k - 0.04, s + k + 0.04, s < m ? 0.9 : 0, 2.3, -DEEP + 0.14)
      f.rect(cop, s - 0.85, s + 0.85, 1.7, 1.78, -DEEP + 0.14)
    }
    // the voussoirs
    const o0 = f.arc(m, AR, PLINTH, arcN, 0.14), o1 = f.arc(m, AR + 0.5, PLINTH, arcN, 0.14), o2 = f.arc(m, AR + 0.5, PLINTH, arcN, 0)
    const i2 = f.arc(m, AR, PLINTH, arcN, 0)
    for (let i = 0; i < arcN; i++) {
      poly(trim, [o0[i], o0[i + 1], o1[i + 1], o1[i]], f.N)
      const c = f.P(m, PLINTH), mid: V3 = [(o1[i][0] + o1[i + 1][0]) / 2 - c[0], (o1[i][1] + o1[i + 1][1]) / 2 - c[1], (o1[i][2] + o1[i + 1][2]) / 2 - c[2]]
      poly(trim, [o1[i], o1[i + 1], o2[i + 1], o2[i]], mid)
      poly(trim, [o0[i], o0[i + 1], i2[i + 1], i2[i]], [-mid[0], -mid[1], -mid[2]])
    }
    // six small windows on a sill
    for (let k = 0; k < 6; k++) f.rect(win, m - 2.75 + 1.1 * k - 0.32, m - 2.75 + 1.1 * k + 0.32, 9.2, 10.5, 0.06)
    f.block(trim, m - 3.15, m + 3.15, 8.95, 9.2, 0.16)
    if (detail) for (const s of [m - 1.5, m + 1.5]) f.block(trim, s - 0.25, s + 0.25, 5.6, 6.1, 0.08)
    // the gable: pylon caps, the field, the raking cornice
    for (const [p, q] of [[-PD, a + 0.3], [b - 0.3, f.L + PD]]) f.block(trim, p, q, EAVE - 0.4, EAVE, PD + 0.3, 0, '', cop)
    const top = (s: number) => EAVE + ((PEAK - EAVE) * (m + 0.9 - Math.abs(s - m))) / (m + 0.9)
    poly(stone, [f.P(a, EAVE, 0), f.P(b, EAVE, 0), f.P(b, top(b), 0), f.P(m, PEAK, 0), f.P(a, top(a), 0)], f.N)
    for (const [p, q, e] of [[-PD, a, f.T], [f.L + PD, b, f.M]] as [number, number, V3][]) {
      poly(stone, [f.P(p, EAVE, 0.25), f.P(q, EAVE, 0.25), f.P(q, top(q), 0.25), f.P(p, top(p), 0.25)], f.N)
      poly(stone, [f.P(q, EAVE, 0), f.P(q, EAVE, 0.25), f.P(q, top(q), 0.25), f.P(q, top(q), 0)], e)
    }
    for (const e of [-1, 1]) {
      const s0 = m + e * (m + 0.9), R = (s: number, dz: number, d: number): V3 => f.P(s, top(s) + dz, d)
      poly(trim, [R(s0, -0.4, 0.9), R(m, -0.4, 0.9), R(m, 0, 0.9), R(s0, 0, 0.9)], f.N)
      poly(trim, [R(s0, -0.4, 0), R(m, -0.4, 0), R(m, -0.4, 0.9), R(s0, -0.4, 0.9)], [0, 0, -1])
    }
    if (detail) {
      f.block(trim, m - 2.2, m + 2.2, 11.5, 11.65, 0.1)                                  // the dentil course under the gable panel
      if (figs > 0) f.block(trim, b - 0.75, b - 0.35, 12.0, 13.4, 0.3)                    // the seated figure by the north pylon
    }
  }

  // River side of the hall: plain walls left and right of the drum.
  {
    const f = fS
    for (const [p, q] of [[-PD, 4.6], [f.L - 4.6, f.L + PD]]) {
      f.rect(stone, p, q, PLINTH, EAVE - 0.4, PD); plinth(f, p + (p < 0 ? -0.12 : 0), q + (p < 0 ? 0 : 0.12), PD + 0.12, p < 0 ? 'r' : 'l')
      f.block(trim, p, q, EAVE - 0.4, EAVE, PD + 0.3, PD, '', cop)
    }
  }

  // Street front: the same pylons, and between them four groups of four slots
  // under the eave, over the porch.
  {
    const f = fN, m = f.L / 2, a = 6.7, b = f.L - 6.7
    pylon(f, -PD, a, 3.2, true); pylon(f, b, f.L + PD, f.L - 3.2, false)
    for (const [s, e] of [[a, f.T], [b, f.M]] as [number, V3][]) poly(stone, [f.P(s, PLINTH, 0), f.P(s, PLINTH, PD), f.P(s, EAVE, PD), f.P(s, EAVE, 0)], e)
    plinth(f, -PD - 0.12, a, PD + 0.12, 'r'); plinth(f, b, f.L + PD + 0.12, PD + 0.12, 'l')
    f.rect(stone, a, b, B, EAVE)
    for (let g = 0; g < 4; g++) {
      const c = m + (g - 1.5) * 4.15
      if (detail) for (let k = 0; k < 4; k++) f.rect(win, c - 1.05 + 0.7 * k - 0.23, c - 1.05 + 0.7 * k + 0.23, 10.0, 11.4, 0.06)
      else f.rect(win, c - 1.3, c + 1.3, 10.0, 11.4, 0.06)
      f.block(trim, c - 1.45, c + 1.45, 9.78, 10.0, 0.14)
      if (g < 3) f.block(stone, c + 2.075 - 0.3, c + 2.075 + 0.3, 9.4, EAVE - 0.4, 0.25)
    }
    f.block(trim, -PD, f.L + PD, EAVE - 0.4, EAVE, PD + 0.35, 0, '', cop)
  }

  // ===== The hall's roof: one gable along x, its ridge at the dome's foot ===
  {
    const g = 0.9, xa = X0 - g, xb = X1 + g, ya = Y0 - g, yb = Y1 + g
    for (const [y, s] of [[ya, -1], [yb, 1]]) {
      if (s > 0) poly(cop, [[xa, y, EAVE], [xb, y, EAVE], [xb, YR, PEAK], [xa, YR, PEAK]], [0, 1, 4])
      // the river slope only reaches out beside the drum
      else for (const [p, q] of [[xa, CX - 10.5], [CX + 10.5, xb]]) poly(cop, [[p, y, EAVE], [q, y, EAVE], [q, YR, PEAK], [p, YR, PEAK]], [0, -1, 4])
      poly(cop, [[xa, y, EAVE - 0.12], [xb, y, EAVE - 0.12], [xb, y, EAVE], [xa, y, EAVE]].filter(() => s > 0) as V3[], [0, s, 0])
    }
    // the eaves' undersides, and the river side's fascias
    poly(cop, [[xa, Y1, EAVE - 0.12], [xb, Y1, EAVE - 0.12], [xb, yb, EAVE - 0.12], [xa, yb, EAVE - 0.12]], [0, 0, -1])
    for (const [p, q] of [[xa, CX - 10.5], [CX + 10.5, xb]]) {
      poly(cop, [[p, ya, EAVE - 0.12], [q, ya, EAVE - 0.12], [q, ya, EAVE], [p, ya, EAVE]], [0, -1, 0])
      poly(cop, [[p, Y0, EAVE - 0.12], [q, Y0, EAVE - 0.12], [q, ya, EAVE - 0.12], [p, ya, EAVE - 0.12]], [0, 0, -1])
    }
    if (detail) for (const x of [X0 + 2.2, X1 - 2.2]) for (const y of [YR + 4.6, YR - 1.6]) {
      const z = EAVE + ((PEAK - EAVE) * (Y1 + g - YR - Math.abs(y - YR))) / (Y1 + g - YR)
      for (const [p, q] of [[[x - 0.4, y - 0.7], [x + 0.4, y - 0.7]], [[x + 0.4, y - 0.7], [x + 0.4, y + 0.7]], [[x + 0.4, y + 0.7], [x - 0.4, y + 0.7]], [[x - 0.4, y + 0.7], [x - 0.4, y - 0.7]]] as [XY, XY][]) face(p, q).rect(cop, 0, Math.hypot(q[0] - p[0], q[1] - p[1]), z - 0.4, z + 0.45)
      poly(cop, [[x - 0.4, y - 0.7, z + 0.45], [x + 0.4, y - 0.7, z + 0.45], [x + 0.4, y + 0.7, z + 0.45], [x - 0.4, y + 0.7, z + 0.45]], [0, 0, 1])
    }
  }

  // ===== The river half-drum: seven tall windows between stone piers ========
  const PITCH = (19.2 * Math.PI) / 180, HW = Math.asin(1.15 / RW)
  const at = (r: number, a: number): XY => [CX + r * Math.sin(a), CY - r * Math.cos(a)] // a from due south, toward the east
  for (let i = -4; i <= 4; i++) {
    const a = i * PITCH
    if (Math.abs(i) < 4) {
      const f = face(at(RW, a - HW), at(RW, a + HW))
      f.rect(stone, 0, f.L, PLINTH, EAVE - 0.7)
      f.rect(win, 0.06, f.L - 0.06, 1.95, 10.7, 0.06)
      f.block(trim, 0, f.L, PLINTH, 1.95, 0.2, 0, 'blr')
      if (detail) {
        for (const k of [1, 2]) f.rect(cop, (f.L * k) / 3 - 0.05, (f.L * k) / 3 + 0.05, 1.95, 10.7, 0.13)
        for (const z of [3.7, 5.45, 7.2, 8.95]) f.rect(cop, 0.06, f.L - 0.06, z - 0.07, z + 0.07, 0.16)
      }
    }
    if (i === 4) break
    // the pier to the east of window i (and one before the first, run into the hall)
    const a0 = a + HW, a1 = a + PITCH - HW
    const p = [at(RP, a0 + 0.012), at(RP, a1 - 0.012)], w = [at(RW, a0), at(RW, a1)]
    const f = face(p[0], p[1])
    f.rect(stone, 0, f.L, PLINTH, EAVE - 0.7)
    for (const [u, v, e] of [[w[0], p[0], -1], [w[1], p[1], 1]] as [XY, XY, number][]) poly(stone, [[...u, PLINTH], [...v, PLINTH], [...v, EAVE - 0.7], [...u, EAVE - 0.7]], [e * f.T[0], e * f.T[1], 0])
  }
  /** A band round the river side between the radii r0 and r1 (its face), with top and underside. */
  const nArc = detail ? 28 : 16, A = (68 * Math.PI) / 180
  function arcBand(part: Part, r0: number, r1: number, z0: number, z1: number, top: Part | null, under = true) {
    for (let i = 0; i < nArc; i++) {
      const a = -A + (2 * A * i) / nArc, b = -A + (2 * A * (i + 1)) / nArc
      const p = at(r1, a), q = at(r1, b), u = at(r0, a), v = at(r0, b), o: V3 = [p[0] + q[0] - 2 * CX, p[1] + q[1] - 2 * CY, 0]
      poly(part, [[...p, z0], [...q, z0], [...q, z1], [...p, z1]], o)
      if (top) poly(top, [[...u, z1], [...v, z1], [...q, z1], [...p, z1]], [0, 0, 1])
      if (under) poly(part, [[...u, z0], [...v, z0], [...q, z0], [...p, z0]], [0, 0, -1])
    }
  }
  arcBand(cop, RW - 0.3, RP + 0.2, B, PLINTH, stone, false)
  arcBand(stone, RW - 0.3, RP + 0.1, EAVE - 0.7, EAVE - 0.3, null)
  arcBand(trim, RW - 0.3, RP + 0.45, EAVE - 0.3, EAVE, null)

  // ===== The flared skirt with its round windows, and the dome ==============
  const n = detail ? 48 : 28
  const ring = (r: number, z: number): V3[] => Array.from({ length: n }, (_, i) => [...at(r, (i * 2 * Math.PI) / n - Math.PI / 2), z] as V3)
  /** A surface of revolution from [radius, height] steps, smooth-shaded. */
  function turned(steps: [number, number][]) {
    const nrm = steps.map((_, s) => {
      const a = steps[Math.max(0, s - 1)], b = steps[Math.min(steps.length - 1, s + 1)], dr = b[1] - a[1], dz = a[0] - b[0], l = Math.hypot(dr, dz) || 1
      return [dr / l, dz / l]
    })
    const rings = steps.map(([r, z]) => ring(r, z + LIFT))
    for (let k = 0; k + 1 < rings.length; k++) for (let i = 0; i < n; i++) {
      const j = (i + 1) % n, N = (m: number, s: number): V3 => { const [x, y] = at(1, (m * 2 * Math.PI) / n - Math.PI / 2); return [(x - CX) * nrm[s][0], (y - CY) * nrm[s][0], nrm[s][1]] }
      const [b0, b1, t0, t1] = [rings[k][i], rings[k][j], rings[k + 1][i], rings[k + 1][j]]
      cop.tri(b0, b1, t1, [0, 0], [0, 0], [0, 0], [N(i, k), N(j, k), N(j, k + 1)])
      cop.tri(b0, t1, t0, [0, 0], [0, 0], [0, 0], [N(i, k), N(j, k + 1), N(i, k + 1)])
    }
  }
  const RE = RP + 0.75
  const skirt: [number, number][] = detail ? [[RE, EAVE + 0.06], [12.8, 12.55], [11.9, 13.3], [11.1, 14.2], [10.6, 15.0], [RD + 0.1, 15.3]] : [[RE, EAVE + 0.06], [12.1, 13.1], [11.0, 14.4], [RD + 0.1, 15.3]]
  turned([[RE, EAVE - 0.12], [RE, EAVE + 0.06]])
  turned(skirt)
  for (let i = 0; i < n; i++) { // the skirt's eave underneath
    const p = ring(RE, EAVE - 0.12), q = ring(RP + 0.3, EAVE - 0.12), j = (i + 1) % n
    poly(cop, [p[i], p[j], q[j], q[i]], [0, 0, -1])
  }
  turned([[RD + 0.1, 15.3], [RD + 0.35, 15.3], [RD + 0.35, 15.5], [RD, 15.55]])
  const dome: [number, number][] = [[RD, 0.15], [9.7, 1.05], [8.8, 1.9], [7.9, 2.6], [7, 3.2], [5.85, 3.82], [4.7, 4.35], [3.5, 4.8], [2.3, 5.15], [0.9, 5.4]]
  const prof = dome.map(([r, h]): [number, number] => [r, RING + h])
  turned(prof)
  turned([[0.9, TOP - 0.2], [0.9, TOP]])
  poly(cop, ring(0.9, TOP), [0, 0, 1])
  if (detail) {
    // the rolled seams, one to each of the dome's panels
    for (let i = 0; i < 24; i++) for (const line of [prof, skirt.slice(1)]) for (let k = 0; k + 1 < line.length; k++) {
      const a = ((i + 0.5) * Math.PI) / 12, u = at(1, a), ux = u[0] - CX, uy = u[1] - CY, w = 0.07, o = 0.07
      const [r0, z0] = line[k], [r1, z1] = line[k + 1]
      if (line !== prof && Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) > 1.15) continue
      const p = (r: number, z: number, e: number, d: number): V3 => [CX + ux * (r + d) - uy * e, CY + uy * (r + d) + ux * e, z + d]
      poly(cop, [p(r0, z0, -w, o), p(r0, z0, w, o), p(r1, z1, w, o), p(r1, z1, -w, o)], [ux, uy, 0.5])
      for (const e of [-w, w]) poly(cop, [p(r0, z0, e, -0.05), p(r0, z0, e, o), p(r1, z1, e, o), p(r1, z1, e, -0.05)], [-uy * e, ux * e, 0])
    }
  }
  // Round windows in the skirt, one over each of the river bays: each lies
  // along the skirt's slope in a raised copper rim.
  for (let i = -3; i <= 3; i++) {
    const a = i * PITCH, u = at(1, a), U: XY = [u[0] - CX, u[1] - CY], m = detail ? 18 : 10
    const [cu, cz] = [-0.655, 0.756], [rc, zc] = [11.72, 13.62] // up along the slope; the centre
    const N: V3 = [U[0] * cz, U[1] * cz, -cu]
    const C = (rx: number, ry: number, d: number, k: number): V3 => {
      const x = rx * Math.cos((2 * Math.PI * k) / m), y = ry * Math.sin((2 * Math.PI * k) / m), r = rc + cu * y
      return [CX + U[0] * r - U[1] * x + N[0] * d, CY + U[1] * r + U[0] * x + N[1] * d, zc + cz * y + N[2] * d]
    }
    const RX = 0.82, RYY = 1.0, c = C(0, 0, 0, 0)
    for (let k = 0; k < m; k++) {
      const e = C(1, 1, 0, k + 0.5), o: V3 = [e[0] - c[0], e[1] - c[1], e[2] - c[2]]
      poly(cop, [C(RX + 0.2, RYY + 0.2, 0.3, k), C(RX + 0.2, RYY + 0.2, 0.3, k + 1), C(RX + 0.2, RYY + 0.2, -0.5, k + 1), C(RX + 0.2, RYY + 0.2, -0.5, k)], o)
      poly(cop, [C(RX, RYY, 0.3, k), C(RX, RYY, 0.3, k + 1), C(RX + 0.2, RYY + 0.2, 0.3, k + 1), C(RX + 0.2, RYY + 0.2, 0.3, k)], N)
      poly(cop, [C(RX, RYY, 0.3, k), C(RX, RYY, 0.3, k + 1), C(RX, RYY, 0.18, k + 1), C(RX, RYY, 0.18, k)], [-o[0], -o[1], -o[2]])
    }
    poly(win, Array.from({ length: m }, (_, k) => C(RX, RYY, 0.18, k)), N)
    if (detail) {
      const Q = (x: number, y: number): V3 => { const r = rc + cu * y; return [CX + U[0] * r - U[1] * x + N[0] * 0.25, CY + U[1] * r + U[0] * x + N[1] * 0.25, zc + cz * y + N[2] * 0.25] }
      poly(cop, [Q(-0.05, -RYY), Q(0.05, -RYY), Q(0.05, RYY), Q(-0.05, RYY)], N)
      for (const y of [-0.3, 0.3]) poly(cop, [Q(-0.77, y - 0.05), Q(0.77, y - 0.05), Q(0.77, y + 0.05), Q(-0.77, y + 0.05)], N)
    }
  }

  // ===== The street porch ===================================================
  // Two end piers, three round columns on pedestals, a lintel and a broad low
  // gable whose eaves flare out; the roof runs back into the hall's wall.
  {
    const a: XY = [CX + PW, PY], b: XY = [CX - PW, PY], f = face(a, b), D = PY - Y1, PE = 2.0, HD = 5.2, LT = 6.0, pk = 9.5
    for (const [s0, s1] of [[0, PE], [f.L - PE, f.L]]) {
      f.block(stone, s0, s1, PLINTH, LT, 0, -D, 'tb'); f.block(cop, s0 - 0.1, s1 + 0.1, B, PLINTH, 0.1, -D, 'b', stone)
    }
    const clear = f.L - 2 * PE
    for (const k of [1, 2, 3]) {
      const s = PE + (clear * k) / 4, c = f.P(s, 0, -0.75), m = detail ? 12 : 8
      f.block(cop, s - 0.6, s + 0.6, B, 1.1, -0.15, -1.35, 'b', trim)
      f.rect(cop, s - 0.6, s + 0.6, B, 1.1, -0.15)
      const bk = face([f.P(s + 0.6, 0, -1.35)[0], f.P(s + 0.6, 0, -1.35)[1]], [f.P(s - 0.6, 0, -1.35)[0], f.P(s - 0.6, 0, -1.35)[1]])
      bk.rect(cop, 0, 1.2, B, 1.1)
      const cyl = (r0: number, r1: number, z0: number, z1: number, part: Part) => {
        const R = (r: number, z: number) => Array.from({ length: m }, (_, j): V3 => [c[0] + r * Math.cos((2 * Math.PI * j) / m), c[1] + r * Math.sin((2 * Math.PI * j) / m), z])
        const p = R(r0, z0), q = R(r1, z1)
        for (let j = 0; j < m; j++) { const t = (j + 1) % m; poly(part, [p[j], p[t], q[t], q[j]], [p[j][0] + p[t][0] - 2 * c[0], p[j][1] + p[t][1] - 2 * c[1], 0]) }
      }
      cyl(0.48, 0.42, 1.1, 4.7, stone); cyl(0.42, 0.62, 4.7, HD, trim)
    }
    // the lintel, through the porch's depth, and the pediment over it
    f.block(trim, PE, f.L - PE, HD, LT, 0, -1.5, 't')
    const bk = face([f.P(f.L - PE, 0, -1.5)[0], f.P(f.L - PE, 0, -1.5)[1]], [f.P(PE, 0, -1.5)[0], f.P(PE, 0, -1.5)[1]])
    bk.rect(stone, 0, clear, HD, LT)
    const s = f.L / 2, line: [number, number][] = [[-0.75, 5.75], [0, 6.0], [1.2, 6.75], [s, pk]] // the flared verge, from the eave to the peak
    poly(stone, [f.P(0, LT), f.P(1.2, LT), f.P(1.2, 6.75)], f.N); poly(stone, [f.P(f.L, LT), f.P(f.L - 1.2, LT), f.P(f.L - 1.2, 6.75)], f.N)
    poly(stone, [f.P(1.2, LT), f.P(f.L - 1.2, LT), f.P(f.L - 1.2, 6.75), f.P(s, pk), f.P(1.2, 6.75)], f.N)
    for (const e of [1, -1]) for (let k = 0; k < 3; k++) {
      const S = (v: number) => (e > 0 ? v : f.L - v), [s0, z0] = line[k], [s1, z1] = line[k + 1], o = (z1 - z0) / (s1 - s0)
      const up: V3 = [-f.T[0] * e * o, -f.T[1] * e * o, 1], T = 0.28, V = 0.35
      poly(cop, [f.P(S(s0), z0 + T, V), f.P(S(s1), z1 + T, V), f.P(S(s1), z1 + T, -D), f.P(S(s0), z0 + T, -D)], up)
      poly(trim, [f.P(S(s0), z0, V), f.P(S(s1), z1, V), f.P(S(s1), z1 + T, V), f.P(S(s0), z0 + T, V)], f.N)
      poly(stone, [f.P(S(s0), z0, V), f.P(S(s1), z1, V), f.P(S(s1), z1, k ? 0 : -D), f.P(S(s0), z0, k ? 0 : -D)], [-up[0], -up[1], -1])
      if (k === 0) poly(cop, [f.P(S(s0), z0, V), f.P(S(s0), z0 + T, V), f.P(S(s0), z0 + T, -D), f.P(S(s0), z0, -D)], [-f.T[0] * e, -f.T[1] * e, 0])
    }
    // the carved coat of arms, between two pilasters
    f.block(trim, s - 0.65, s + 0.65, 6.5, 8.2, 0.14)
    if (detail) for (const k of [-2.9, 2.9]) f.block(trim, s + k - 0.22, s + k + 0.22, LT, 7.6, 0.14, 0, 'b')
    // inside: the paved floor, four lit doorways in the hall's wall, the lamps over the drives
    poly(cop, [f.P(0, 0, 0), f.P(f.L, 0, 0), f.P(f.L, 0, -D), f.P(0, 0, -D)], [0, 0, 1])
    f.rect(cop, PE, f.L - PE, B, 0)
    poly(stone, [f.P(PE, LT, 0), f.P(f.L - PE, LT, 0), f.P(f.L - PE, LT, -D), f.P(PE, LT, -D)], [0, 0, -1])
    for (let k = 0; k < 4; k++) {
      const c = PE + (clear * (k + 0.5)) / 4, g = fN, sc = g.L / 2 - f.L / 2 + c
      g.arched(door, sc, 2.7, 0, 2.9, 0.07, detail ? 10 : 6)
      if (detail) {
        for (const q of [-0.45, 0.45]) g.rect(cop, sc + q - 0.05, sc + q + 0.05, 0, 3.9, 0.14)
        g.rect(cop, sc - 1.33, sc + 1.33, 2.7, 2.82, 0.14)
        const L = f.P(c, 4.35, -1.1), r = 0.24
        for (const t of [1, -1]) for (let j = 0; j < 6; j++) {
          const v = (q: number): V3 => [L[0] + r * Math.cos((q * Math.PI) / 3), L[1] + r * Math.sin((q * Math.PI) / 3), L[2]]
          poly(lamp, [v(j), v(j + 1), [L[0], L[1], L[2] + t * r]], [Math.cos(((j + 0.5) * Math.PI) / 3), Math.sin(((j + 0.5) * Math.PI) / 3), t])
        }
        const h = face([L[0] + 0.03, L[1] + 0.03], [L[0] - 0.03, L[1] + 0.03])
        h.block(cop, 0, 0.06, 4.55, HD + 0.8, 0.06, 0, 'tb'); face([L[0] - 0.03, L[1] + 0.03], [L[0] + 0.03, L[1] + 0.03]).rect(cop, 0, 0.06, 4.55, HD + 0.8)
      }
    }
  }

  return { stone, trim, cop, win, door, lamp }
}

for (const detail of [false, true]) {
  const m = build(detail)
  const parts = [
    { part: m.stone, material: finish('et-tuff', 0x9c8a6c) },
    { part: m.trim, material: { ...PALETTE.trim, color: 0xbfae8c } },
    { part: m.cop, material: finish('et-copper', 0x574e49) },
    { part: m.win, material: { ...PALETTE.window, color: 0x46525e } },
    { part: m.door, material: { ...PALETTE.entrance, color: 0x3f4a55 } },
    { part: m.lamp, material: finish('lamp', 0xe9d9b0) },
  ].filter(p => p.part.triangles > 0)
  const name = detail ? 'hamburg-alter-elbtunnel.detail' : 'hamburg-alter-elbtunnel'
  const glb = writeGlb('hamburg-alter-elbtunnel', parts)
  await Bun.write(new URL(`../models/${name}.glb`, import.meta.url), glb)
  console.log(`${name} ${parts.reduce((n, p) => n + p.part.triangles, 0)} triangles, ${(glb.length / 1024).toFixed(0)} KB`)
}
