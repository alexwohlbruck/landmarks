/**
 * Holmens Kirke, Copenhagen — procedural, CC0-1.0, no textures. Writes the low
 * model and the detail model.
 * bun generators/copenhagen-holmens-kirke.ts
 *
 * The navy's church: a brick cross with a curved gable on each arm, sandstone
 * bands and quoins, black pantiled roofs that meet in pale valleys, and a copper
 * turret on the crossing. The canal arm was an anchor smithy and has blind
 * windows. Built on to it: the long burial chapel of 1705 along the canal, the
 * small corner chapel by the bridge with its link, and the churchyard gate.
 *
 * Map frame: x = model east, y = model north, z up, metres. Placed at bearing
 * 43.8°, along the arms: +y is the street arm (Holmens Kanal), −y the canal arm,
 * −x the arm towards the bridge, +x the churchyard arm. The origin is on the
 * crossing, 12.5836005, 55.6766273. The terrain steps from the canal up to the
 * street, so y = 0 is the canal's edge and the street is QUAY (2.5 m) above it.
 * All heights below, and in the code, are over the street.
 *
 * Evidence
 * - OSM way/264362254 (church outline) and way/437978316 (burial chapel): the
 *   plan. Parts 755331343–755331347 and 826550390: which wing stands where; their
 *   heights are round guesses and are not used (45 m for the tip; photos give
 *   37.5). Way/653239072, a shed in the churchyard, is a separate building.
 * - Published: anchor smithy of 1563 turned into the church in 1619, made a cross
 *   from 1641, burial chapel 1705 (da. and en.wikipedia, "Holmens Kirke"). The
 *   date on the north-west gable reads 1641. No published height was found.
 * - The map's terrain (Mapterhorn): 0 along the canal, 2.0–3.0 at the street.
 * - Photos, all Wikimedia Commons, all EVIDENCE:
 *   - Jakub Hałun, "Holmen Church, Copenhagen, 20220618 1344 7158.jpg", CC BY-SA 4.0 — from the bridge, west; camera fitted; turret, gate, corner chapel.
 *     https://commons.wikimedia.org/wiki/File:Holmen_Church,_Copenhagen,_20220618_1344_7158.jpg
 *   - Doyle of London, "Holmens Kirke (Southwest Face - 02).jpg", CC BY-SA 4.0 — the canal side; camera fitted; chapel bays.
 *     https://commons.wikimedia.org/wiki/File:Holmens_Kirke_(Southwest_Face_-_02).jpg
 *   - Colin, "Church of Holmen, Copenhagen 2017-08-16.jpg", CC BY-SA 4.0 — the canal gable and corner chapel; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Church_of_Holmen,_Copenhagen_2017-08-16.jpg
 *   - Doug Kerr from Albany, NY, United States, "Holmens Kirke 02.jpg", CC BY-SA 2.0 — from the street, north-west gable; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Holmens_Kirke_02.jpg
 *   - Ib Rasmussen, "Holmens Kirke Copenhagen 4.jpg", Public domain — from the north, street gable and portal; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Holmens_Kirke_Copenhagen_4.jpg
 *   - Grayswoodsurrey, "Holmens Kirke.jpg", CC BY-SA 4.0 — from Christiansborg, above; camera fitted; roofs.
 *     https://commons.wikimedia.org/wiki/File:Holmens_Kirke.jpg
 *   - Ib Rasmussen, "Holmens Kirke Copenhagen 3.jpg", Public domain — the churchyard side, east; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Holmens_Kirke_Copenhagen_3.jpg
 *   - Ib Rasmussen, "Holmens Kirke Copenhagen belfry2.jpg", Public domain — the turret close up.
 *     https://commons.wikimedia.org/wiki/File:Holmens_Kirke_Copenhagen_belfry2.jpg
 *   - Orf3us, "Store Gravkapel (Holmens Kirke).JPG", CC BY 3.0 — the burial chapel and its roof from above.
 *     https://commons.wikimedia.org/wiki/File:Store_Gravkapel_(Holmens_Kirke).JPG
 *   - Ib Rasmussen, "Holmens Kirke Copenhagen chapel south.jpg", Public domain — the south end of the burial chapel.
 *     https://commons.wikimedia.org/wiki/File:Holmens_Kirke_Copenhagen_chapel_south.jpg
 *   - Ib Rasmussen, "Holmens Kirke Copenhagen chapel east.jpg", Public domain — its churchyard side.
 *     https://commons.wikimedia.org/wiki/File:Holmens_Kirke_Copenhagen_chapel_east.jpg
 *   - Jens Cederskjold, "The large burial vault - Holmens Kirke - Det store gravkapel - 1705 - panoramio.jpg", CC BY 3.0 — its whole canal front: 21 bays.
 *     https://commons.wikimedia.org/wiki/File:The_large_burial_vault_-_Holmens_Kirke_-_Det_store_gravkapel_-_1705_-_panoramio.jpg
 *
 * Measured with cameras fitted to seven photos on the OSM plan, residuals up to
 * about ten pixels at 1280 wide: plinth 1.35, eaves 10.4, ridge 18.9, the ledges of
 * every gable, turret drum 19.0–21.1, bell 21.1–24.3, lantern 25.2–26.7, spire
 * tip 33.9, cross 37.5. Windows, clocks, pilasters, portals and the gables'
 * outlines were read off the same photos on their wall planes. The burial
 * chapel's eaves are 8.5, from the canal-side photo.
 *
 * Estimated: the chapel's roof pitch and its depth, 9.3 m (OSM narrows from 10
 * to 8); depths of cornices, portals and gable walls; the stair turret in the
 * angle of the western arms, seen only from above.
 *
 * Invented: the windows of the churchyard arm's canal side and one on the canal
 * arm's east side, which no photo shows, repeat those opposite. The hidden bays
 * of the chapel's churchyard side repeat the visible ones.
 *
 * Simplified: roofs plain, with no pantile rolls or snow guards; brick all one
 * colour; carved portals and scrolls as plain masses; the gates' ironwork as
 * dark panels. Left out: wall ties, lettering and dates on the gables, lamps,
 * fences, graves, and the flat-roofed shed in the yard behind the gate. The low
 * model drops leading, toothed quoins and scroll ends.
 *
 * Doubts: the churchyard wall windows of the street arm are partly behind trees.
 * No licensed night photo was found, so only the windows glow.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Wall, arc, face, ngon, profile, prism, rectRing, ship, turned, up, wallsOf, type XY } from './copenhagen-rosenborg'

const norm = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

function build(detail: boolean) {
  const brick = new Part(), rose = new Part(), stone = new Part(), slate = new Part(), copper = new Part(), win = new Part()

  // ---- plan and levels, metres over the pavement; origin on the crossing
  const H = 7.25, W = 22.9, E = 23.0, N = 25.55, S = 27.35
  const PL = 1.35, B0 = 9.62, EA = 10.4, RIDGE = 18.95, OV = 0.42

  const QUAY = 2.5

  // How far overlays stand off a wall: frame, panel or glass on it, bars on that.
  const [D1, D2, D3] = detail ? [0.05, 0.085, 0.12] : [0.055, 0.11, 0.165]

  /** A flat strip in the low model, run out past a corner it reaches so the next wall's strip meets it. */
  const strip = (w: Wall, u0: number, u1: number, z0: number, z1: number, d: number) => w.rect(stone, u0 < 0.06 ? -d : u0, u1 > w.L - 0.06 ? w.L + d : u1, z0, z1, d)

  // ---- small parts
  /** A shape standing free or seen from behind: `solid` with its back face. */
  const slab = (w: Wall, p: Part, pts: XY[], d0: number, d1: number) => {
    w.solid(p, pts, d0, d1); face(p, pts.map(([u, z]) => w.at(u, z, d0)), [-w.n[0], -w.n[1], 0])
  }
  const plate = (w: Wall, p: Part, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number) => slab(w, p, [[u0, z0], [u1, z0], [u1, z1], [u0, z1]], d0, d1)
  /** An opening with an arched head: `rise` = half-width gives a round arch, less a flatter one. */
  const head = (u: number, hw: number, z0: number, top: number, rise = hw, n = detail ? 8 : 5): XY[] => {
    const R = (hw * hw + rise * rise) / (2 * rise), a = (Math.asin(Math.min(1, hw / R)) * 180) / Math.PI
    return [[u - hw, z0], [u + hw, z0], ...arc(u, top - R, R, 90 - a, 90 + a, n)]
  }
  const box = (w: Wall, p: Part, u: number, hw: number, z0: number, z1: number, d0: number, d1: number) => {
    if (detail) w.box(p, u - hw, u + hw, z0, z1, d0, d1)
    else w.rect(p, u - hw, u + hw, z0, z1, Math.min(d1, 0.12))
  }
  /** Stone jambs with toothed blocks and an arched head round an opening. */
  const surround = (w: Wall, u: number, hw: number, z0: number, top: number, rise: number, d = D1) => {
    w.poly(stone, head(u, hw + 0.2, z0, top + 0.2, rise + (rise === hw ? 0.2 : 0.05)), d)
    if (!detail) return
    let k = 0
    for (let z = z0 + 0.15; z < top - rise - 0.3; z += 0.62, k++) for (const e of [-1, 1]) w.rect(stone, ...((e < 0 ? [u - hw - 0.34, u - hw - 0.18] : [u + hw + 0.18, u + hw + 0.34]) as [number, number]), z, z + 0.31, d)
    w.solid(stone, [[u - 0.12, top + 0.08], [u + 0.12, top + 0.08], [u + 0.17, top + 0.42], [u - 0.17, top + 0.42]], 0, d + 0.07)
  }
  /** A leaded church window: surround, glass, a mullion that forks in the head, bars. */
  function window(w: Wall, u: number, hw: number, z0: number, top: number, rise = hw) {
    surround(w, u, hw, z0, top, rise)
    w.poly(win, head(u, hw, z0, top, rise), D2)
    if (!detail) { return }
    const s = top - rise, m = 0.045
    w.rect(slate, u - m, u + m, z0, s + 0.02, D3)
    for (const e of [-1, 1]) for (let i = 0; i < 4; i++) {
      const p = (t: number): XY => [u + e * hw * 0.86 * (1 - Math.cos((t * Math.PI) / 2)), s + rise * 0.72 * Math.sin((t * Math.PI) / 2)]
      const a = p(i / 4), b = p((i + 1) / 4)
      w.poly(slate, [[a[0] - m, a[1]], [a[0] + m, a[1]], [b[0] + m, b[1]], [b[0] - m, b[1]]], D3)
    }
    const n = Math.max(2, Math.round((s - z0) / 1.15))
    for (let k = 1; k <= n; k++) { const z = z0 + ((s - z0) * k) / n; w.rect(slate, u - hw, u + hw, z - 0.035, z + 0.035, D3) }
    w.box(stone, u - hw - 0.2, u + hw + 0.2, z0 - 0.14, z0, 0, 0.16)
  }
  /** A cross window in a square stone frame. */
  function cross(w: Wall, u: number, hw: number, z0: number, z1: number, rows = 2) {
    w.rect(stone, u - hw - 0.14, u + hw + 0.14, z0 - 0.14, z1 + 0.14, D1)
    w.rect(win, u - hw, u + hw, z0, z1, D2)
    w.rect(stone, u - 0.06, u + 0.06, z0, z1, D3)
    for (let k = 1; k < rows; k++) { const z = z0 + ((z1 - z0) * k) / rows; w.rect(stone, u - hw, u + hw, z - 0.06, z + 0.06, D3) }
  }
  /** A stone urn, or a ball on a stub from afar. */
  function urn(x: number, y: number, z: number, h: number, r: number) {
    turned(stone, x, y, detail
      ? [[z, r * 0.8], [z + h * 0.12, r * 0.8], [z + h * 0.16, r * 0.4], [z + h * 0.34, r * 0.42], [z + h * 0.44, r * 0.72], [z + h * 0.6, r], [z + h * 0.68, r * 1.05], [z + h * 0.74, r * 0.5], [z + h * 0.88, r * 0.24], [z + h, 0]]
      : [[z, r * 0.5], [z + h * 0.6, r], [z + h, 0]], detail ? 8 : 4)
  }
  const ball = (p: Part, x: number, y: number, z: number, r: number) =>
    turned(p, x, y, detail ? [[z - r, 0], [z - r * 0.5, r * 0.8], [z + r * 0.5, r * 0.8], [z + r, 0]] : [[z - r, 0], [z, r], [z + r, 0]], detail ? 6 : 4)

  /**
   * A curved gable over wall `w`, from (z, half-width) pairs going up: brick,
   * with a stone coping and a stone rim laid on its face.
   */
  function crest(w: Wall, uc: number, prof: XY[], thick: number, rim: number, d = 0) {
    for (let k = 0; k < prof.length - 1; k++) {
      const [z0, h0] = prof[k], [z1, h1] = prof[k + 1], dz = z1 - z0, dh = h1 - h0
      for (const s of [-1, 1]) {
        // The coping stands a little proud of the wall, front and back.
        const f = d + (detail ? 0.14 : 0.06)
        const P = [w.at(uc + s * h0, z0, f), w.at(uc + s * h1, z1, f), w.at(uc + s * h1, z1, d - thick), w.at(uc + s * h0, z0, d - thick)]
        face(stone, P, norm([w.t[0] * s * dz, w.t[1] * s * dz, -dh]))
        if (dz > 1e-6 && Math.min(h0, h1) > rim) {
          w.poly(stone, [[uc + s * h0, z0], [uc + s * h1, z1], [uc + s * (h1 - rim), z1], [uc + s * (h0 - rim), z0]], f)
          face(stone, [w.at(uc + s * (h0 - rim), z0, f), w.at(uc + s * (h1 - rim), z1, f), w.at(uc + s * (h1 - rim), z1, d), w.at(uc + s * (h0 - rim), z0, d)], [-w.t[0] * s, -w.t[1] * s, 0])
        }
      }
      if (dz < 1e-6) continue
      const pts: XY[] = [[uc - h0, z0], [uc + h0, z0], [uc + h1, z1], [uc - h1, z1]]
      w.poly(brick, pts, d)
      face(stone, pts.map(([u, z]) => w.at(u, z, d - thick)), [-w.n[0], -w.n[1], 0])
    }
  }
  /** A rolled scroll end on a coping. */
  const volute = (w: Wall, u: number, z: number, r: number, thick: number) => {
    if (detail) slab(w, stone, arc(u, z, r, 0, 360, 8).slice(0, 8), -thick - 0.04, 0.24)
  }
  /** A moulded cornice across a gable, with its frieze; `x` is what it stands out. */
  function cornice(w: Wall, uc: number, hw: number, z0: number, z1: number, x: number, back: number) {
    const zm = z0 + (z1 - z0) * 0.55
    const lay = (a: number, za: number, zb: number, xa: number) => {
      const c0 = w.at(uc - hw - a, 0, a), c1 = w.at(uc + hw + a, 0, a), c2 = w.at(uc + hw + a, 0, -back - a), c3 = w.at(uc - hw - a, 0, -back - a)
      void xa
      return [[c0, c1, c2, c3].map((p): V3 => [p[0], p[1], za]), [c0, c1, c2, c3].map((p): V3 => [p[0], p[1], zb])]
    }
    const [a0, a1] = lay(0.07, z0, zm, 0), [b0, b1] = lay(x, zm + (detail ? 0.12 : 0.05), z1 - 0.06, 0)
    const top = lay(x * 0.4, z1, z1, 0)[0]
    stone.loft([a0, a1, b0, b1, top]); stone.cap(top, true)
    stone.cap(a0, false)
  }
  const pil = (w: Wall, u: number, hw: number, z0: number, z1: number, d = 0) => {
    if (!detail) { w.rect(stone, u - hw, u + hw, z0, z1, d + 0.06); return }
    w.box(stone, u - hw * 0.85, u + hw * 0.85, z0 + 0.3, z1 - 0.22, d, d + 0.14)
    w.box(stone, u - hw * 1.15, u + hw * 1.15, z0, z0 + 0.3, d, d + 0.2)
    w.box(stone, u - hw * 1.2, u + hw * 1.2, z1 - 0.22, z1, d, d + 0.2)
  }
  /** The clock: a square plate, a dark ring with its numerals, a blue face, gilt hands. */
  function clock(w: Wall, u: number, z: number, hw: number, d = 0) {
    box(w, stone, u, hw, z - hw, z + hw, d, d + 0.12)
    const n = detail ? 24 : 8, disc = (r: number) => arc(u, z, r, 0, 360, n).slice(0, n)
    w.poly(slate, disc(hw * 0.94), d + (detail ? 0.15 : 0.17)); w.poly(win, disc(hw * 0.62), d + (detail ? 0.18 : 0.22))
    if (!detail) return
    for (let k = 0; k < 12; k++) {
      const a = (k * Math.PI) / 6, c = Math.cos(a), s = Math.sin(a), r0 = hw * 0.67, r1 = hw * 0.89, t = 0.055
      w.poly(stone, [[u + c * r0 - s * t, z + s * r0 + c * t], [u + c * r0 + s * t, z + s * r0 - c * t], [u + c * r1 + s * t, z + s * r1 - c * t], [u + c * r1 - s * t, z + s * r1 + c * t]], d + 0.18)
    }
    w.poly(stone, [[u - 0.05, z], [u + 0.05, z], [u + 0.3, z + hw * 0.5], [u + 0.22, z + hw * 0.54]], d + 0.21)
    w.poly(stone, [[u - 0.05, z + 0.05], [u, z - 0.06], [u - hw * 0.78, z - hw * 0.25], [u - hw * 0.78, z - hw * 0.18]], d + 0.21)
  }

  // ---- the cross: walls, plinth, cornice, roofs
  const ring: XY[] = [[-H, -S], [H, -S], [H, -H], [E, -H], [E, H], [H, H], [H, N], [-H, N], [-H, H], [-W, H], [-W, -H], [-H, -H]]
  const w = wallsOf(ring)
  const [SG, SWe, SEs, EG, SEn, NEe, NG, NEw, NWn, WG, NWs, SWw] = w
  brick.loft([up(ring, 0), up(ring, EA)])
  profile(rose, ring, detail ? [[0, 0.16], [PL - 0.14, 0.16], [PL, 0.05], [PL, 0]] : [[0, 0.12], [PL, 0.12], [PL + 0.04, 0]])
  if (detail) for (const g of w) g.rect(stone, -0.195, g.L + 0.195, PL - 0.12, PL, 0.195)
  profile(stone, ring, detail
    ? [[B0, 0], [B0, 0.06], [B0 + 0.42, 0.06], [B0 + 0.52, 0.22], [EA - 0.08, OV], [EA, OV], [EA + 0.06, 0]]
    : [[B0, 0.05], [B0 + 0.42, 0.05], [EA - 0.05, OV], [EA + 0.02, OV + 0.05], [EA + 0.07, 0]])
  // Roofs: two pantiled slopes over each arm, meeting in lead-lined valleys.
  const O = H + OV + 0.06, ZE = EA + 0.02
  for (const [ax, L] of [[0, E], [1, N], [2, W], [3, S]] as const) {
    const r = (a: number, b: number, z: number): V3 => [[a, b, z], [-b, a, z], [-a, -b, z], [b, -a, z]][ax] as V3
    const end = L - 0.3
    for (const s of [-1, 1]) {
      face(slate, [r(end, s * O, ZE), r(end, 0, RIDGE), r(0, 0, RIDGE), r(O, s * O, ZE)], [0, 0, 1])
      if (detail) face(slate, [r(end, s * O, ZE), r(O, s * O, ZE), r(O, s * O, ZE - 0.12), r(end, s * O, ZE - 0.12)], [r(0, s, 0)[0], r(0, s, 0)[1], 0])
    }
    // The roof's end shows past the gable's scrolls, so it is closed.
    face(slate, [r(end, -O, ZE - 0.12), r(end, O, ZE - 0.12), r(end, O, ZE), r(end, 0, RIDGE), r(end, -O, ZE)], r(1, 0, 0))
    if (detail) { // ridge tiles
      const a = r(end, 0.2, RIDGE - 0.12), b = r(end, 0, RIDGE + 0.12), c = r(end, -0.2, RIDGE - 0.12), a2 = r(1.6, 0.2, RIDGE - 0.12), b2 = r(1.6, 0, RIDGE + 0.12), c2 = r(1.6, -0.2, RIDGE - 0.12)
      face(slate, [a, b, b2, a2], [0, 0, 1]); face(slate, [b, c, c2, b2], [0, 0, 1])
    }
  }
  for (const [sx, sy] of [[1, 1], [-1, 1], [-1, -1], [1, -1]]) {
    const k = 0.2, P = (t: number, o: number, u: number): V3 => { const q = O + 0.05 - t * (O - 1.0), z = ZE + (t * (O - 1.0) * (RIDGE - ZE)) / O + 0.09 + u; return [sx * (q + o), sy * (q - o), z] }
    // Two flat strips lie on the slopes either side of the valley line.
    const dz = (k * (RIDGE - ZE)) / O
    for (const e of [-1, 1]) face(stone, [P(0, 0, 0), P(1, 0, 0), P(1, e * k, dz * 0), P(0, e * k, dz * 0)].map((v, i) => (i > 1 ? [v[0], v[1], v[2] + dz * 0.98] : v) as V3), [0, 0, 1])
  }
  // Quoins at every outer corner.
  for (const [g, ends] of [[SG, [0, 1]], [SWe, [0]], [SEs, [1]], [EG, [0, 1]], [SEn, [0]], [NEe, [1]], [NG, [0, 1]], [NEw, [0]], [NWn, [1]], [WG, [0, 1]], [NWs, [0]], [SWw, [1]]] as [Wall, number[]][])
    for (const e of ends) {
      if (!detail) { g.rect(stone, e ? g.L - 0.5 : -D1, e ? g.L + D1 : 0.5, PL + 0.05, B0, D1); continue }
      for (let k = 0, z = PL; z < B0 - 0.05; z += 0.46, k++) { const l = (k + (g === SG || g === EG || g === NG || g === WG ? 0 : 1)) % 2 ? 0.62 : 0.36; g.rect(stone, e ? g.L - l : -D1, e ? g.L + D1 : l, z, Math.min(z + 0.46, B0), D1) }
    }
  // Side windows: tall round-headed ones, short over the chapels on the canal arm.
  for (const g of [NWn, NWs]) for (const x of [-19.05, -14.75, -10.45]) window(g, g.ux(x), 0.68, 1.62, 8.93)
  for (const g of [SEn, SEs]) for (const x of [19.4, 15.1, 10.7]) window(g, g.ux(x), 0.68, 1.62, 8.93)
  for (const g of [NEw, NEe]) for (const y of [20.2, 15.5, 11.4]) window(g, g.uy(y), 0.68, 1.62, 8.93)
  for (const y of [-12.9, -16.8, -20.4, -24.0]) window(SWw, SWw.uy(y), 0.68, 4.75, 9.0)
  window(SWe, SWe.uy(-12.9), 0.68, 4.75, 9.0)
  if (detail) for (const [g, x] of [[NWs, -12.4], [NWn, -12.4], [SEn, 17.1], [SEs, 17.1]] as [Wall, number][]) g.box(slate, g.ux(x) - 0.07, g.ux(x) + 0.07, 1.4, B0 + 0.4, 0.02, 0.2)
  if (detail) for (const [g, y] of [[NEw, 17.8], [NEe, 17.1], [SWw, -14.9]] as [Wall, number][]) g.box(slate, g.uy(y) - 0.07, g.uy(y) + 0.07, 1.4, B0 + 0.4, 0.02, 0.2)

  // ---- the gables, each centred on its wall
  const mid = H
  /** The lower scroll, common to all four: from the eave ledge up to the next one. */
  const T = 0.52
  function gable(g: Wall, kind: 'canal' | 'street' | 'arch') {
    const c = mid
    const [z2a, z2b, h2, z3a, z3b, h3] = kind === 'canal' ? [14.4, 15.1, 4.95, 18.72, 19.35, 3.0] : kind === 'street' ? [14.12, 14.75, 4.95, 17.75, 18.35, 2.42] : [13.6, 14.3, 4.95, 17.2, 17.85, 2.42]
    const lo: XY[] = detail
      ? [[EA, H], [EA + 0.75, 7.02], [EA + 0.95, 6.85], [EA + 1.35, 6.42], [EA + 1.85, 6.15], [EA + 2.15, 6.12], [EA + 2.4, 5.98], [EA + 2.5, 5.75], [EA + 2.9, 5.35], [EA + 3.4, 5.08], [z2a, h2]]
      : [[EA, H], [EA + 0.8, 6.95], [EA + 1.8, 6.15], [EA + 2.4, 5.95], [EA + 2.7, 5.5], [z2a, h2]]
    crest(g, c, lo, T, 0.22)
    const D = z3a - z2b, hb = kind === 'canal' ? 4.25 : 4.7
    const hi: XY[] = (detail ? [[0, 0], [0.1, 0.32], [0.24, 0.56], [0.42, 0.76], [0.62, 0.9], [0.84, 0.985], [1, 1]] : [[0, 0], [0.2, 0.5], [0.5, 0.83], [1, 1]]).map(([t, s]) => [z2b + D * t, hb + (h3 + 0.1 - hb) * s])
    crest(g, c, hi, T, 0.22)
    for (const s of [-1, 1]) {
      volute(g, c + s * 6.98, EA + 0.72, 0.3, T); volute(g, c + s * 6.02, EA + 2.2, 0.3, T); volute(g, c + s * (h2 + 0.02), z2a - 0.35, 0.28, T)
      volute(g, c + s * (hb - 0.1), z2b + 0.22, 0.26, T); volute(g, c + s * (h3 + 0.16), z3a - 0.4, 0.3, T)
    }
    cornice(g, c, h2 + 0.12, z2a, z2b, 0.42, T)
    cornice(g, c, h3 + 0.02, z3a, z3b, 0.36, T)
    // Upper pilasters under the clock storey's cornice, and the clock.
    for (const s of [-1, 1]) pil(g, c + s * (h3 - 0.35), 0.2, z2b, z3a)
    if (kind === 'canal') clock(g, c, 16.55, 1.02); else if (kind === 'street') clock(g, c, 16.1, 1.05); else clock(g, c, 15.65, 1.0)

    if (kind === 'arch') {
      // A round-headed crown with an obelisk on it.
      const R = 1.72, zc = z3b, n = detail ? 10 : 6
      crest(g, c, Array.from({ length: n + 1 }, (_, i): XY => { const a = (i * Math.PI) / 2 / n; return [zc + 1.85 * Math.sin(a), R * Math.cos(a)] }), 0.6, 0.2)
      const q = g.at(c, 0, -0.3); turned(stone, q[0], q[1], [[zc + 1.75, 0.24], [zc + 2.1, 0.24], [zc + 2.2, 0.13], [zc + 3.05, 0]], 4)
      if (detail) { // the cypher and its crown
        g.solid(stone, arc(c, zc + 0.72, 0.42, 0, 360, 10).slice(0, 10), 0, 0.08); g.solid(brick, arc(c, zc + 0.72, 0.26, 0, 360, 8).slice(0, 8), 0.08, 0.12)
        g.solid(stone, [[c - 0.34, zc + 1.15], [c + 0.34, zc + 1.15], [c + 0.44, zc + 1.42], [c - 0.44, zc + 1.42]], 0, 0.1)
      }
    } else {
      const top = kind === 'canal' ? 20.45 : 19.7
      const hw = h3 + 0.3, t: XY[] = [[c - hw - 0.1, z3b - 0.06], [c + hw + 0.1, z3b - 0.06], [c, top + 0.16]]
      g.poly(brick, t, 0.02); face(stone, t.map(([u, z]) => g.at(u, z, -T)), [-g.n[0], -g.n[1], 0])
      for (const s of [-1, 1]) {
        const a: XY = [c + s * (hw + 0.1), z3b - 0.04], b: XY = [c, top], h = 0.3
        const lo2 = (p: XY, d: number) => g.at(p[0], p[1], d), hiP = (p: XY, d: number) => g.at(p[0], p[1] + h, d)
        face(stone, [lo2(a, 0.3), lo2(b, 0.3), hiP(b, 0.3), hiP(a, 0.3)], [g.n[0], g.n[1], 0]); face(stone, [hiP(a, 0.3), hiP(b, 0.3), hiP(b, -T - 0.1), hiP(a, -T - 0.1)], [0, 0, 1])
        face(stone, [lo2(a, -T - 0.1), lo2(b, -T - 0.1), hiP(b, -T - 0.1), hiP(a, -T - 0.1)], [-g.n[0], -g.n[1], 0])
        face(stone, [lo2(a, 0.3), lo2(b, 0.3), lo2(b, 0.02), lo2(a, 0.02)], [0, 0, -1])
        face(stone, [lo2(a, 0.3), hiP(a, 0.3), hiP(a, -T - 0.1), lo2(a, -T - 0.1)], [g.t[0] * s, g.t[1] * s, 0])
      }
      const q = g.at(c, 0, -0.2)
      turned(stone, q[0], q[1], detail ? [[top + 0.05, 0.26], [top + 0.5, 0.2], [top + 0.55, 0.12], [top + 0.68, 0.2], [top + 0.95, 0.25], [top + 1.2, 0]] : [[top + 0.05, 0.24], [top + 0.55, 0.13], [top + 0.9, 0.26], [top + 1.2, 0]], detail ? 8 : 4)
      if (kind === 'canal' && detail) { // the wind vane behind the pediment
        const v = g.at(c - 0.9, 0, -0.5)
        turned(slate, v[0], v[1], [[top - 0.6, 0.04], [top + 2.7, 0.03], [top + 2.75, 0]], 4)
        plate(g, slate, c - 0.88, c - 0.2, top + 1.6, top + 1.95, -0.52, -0.48); plate(g, slate, c - 1.6, c - 0.2, top + 1.2, top + 1.25, -0.52, -0.48)
      }
    }
    for (const s of [-1, 1]) { const q = g.at(c + s * (h3 + 0.12), 0, -0.2); ball(stone, q[0], q[1], z3b + 0.27, 0.23) }
  }
  gable(SG, 'canal'); gable(NG, 'street'); gable(WG, 'arch'); gable(EG, 'arch')

  // The canal gable: three blind windows below; pilasters, louvre and niches above.
  for (const u of [-3.35, 0, 3.35]) {
    const o = u + mid
    surround(SG, o, 0.74, PL + 0.05, 8.98, 0.6); SG.poly(brick, head(o, 0.74, PL + 0.05, 8.98, 0.6), D2)
  }
  for (const s of [-1, 1]) {
    pil(SG, mid + s * 2.72, 0.2, EA + 0.05, 14.4); pil(SG, mid + s * 4.4, 0.2, EA + 0.05, 14.4)
    const u = mid + s * 3.56
    SG.poly(stone, head(u, 0.5, 12.35, 14.2), D1); SG.poly(slate, head(u, 0.27, 12.6, 13.98), D2)
    if (detail) { SG.poly(brick, head(u, 0.27, 12.85, 13.9), D3); for (const [c, z] of [[2.72, B0], [4.4, B0], [6.75, B0]]) SG.box(stone, mid + s * c - 0.19, mid + s * c + 0.19, z - 0.34, z, 0, 0.18) }
  }
  surround(SG, mid, 0.58, EA + 0.05, 14.05, 0.4); SG.poly(brick, head(mid, 0.58, EA + 0.05, 14.05, 0.4), D2)
  SG.poly(slate, [...head(mid, 0.58, 12.45, 14.05, 0.4)], D3)
  if (detail) { SG.box(copper, mid - 0.7, mid + 0.7, 12.35, 12.45, 0, 0.22) }

  // The two arched gables: three tall windows, a small portal, three windows above.
  for (const g of [WG, EG]) {
    const c = mid
    for (const u of [-3.8, 0, 3.8]) { window(g, c + u, 0.68, u ? 1.5 : 3.45, 8.93); window(g, c + u, 0.63, EA + 0.08, 13.28, 0.42) }
    for (const s of [-1, 1]) pil(g, c + s * 1.93, 0.2, EA + 0.05, 13.6)
    // Portal: door, rusticated jambs, entablature and a broken, carved crest.
    g.box(stone, c - 1.2, c + 1.2, 0, 3.05, 0.1, 0.34)
    g.poly(stone, head(c, 0.86, 0, 2.85), detail ? 0.38 : 0.395); g.poly(brick, head(c, 0.72, 0, 2.7), detail ? 0.415 : 0.45)
    if (detail) {
      g.box(stone, c - 1.45, c + 1.45, 3.05, 3.24, 0, 0.56)
      for (const s of [-1, 1]) { g.box(stone, c + s * 1.05 - 0.16, c + s * 1.05 + 0.16, 0, 3.05, 0.34, 0.46); g.solid(stone, arc(c + s * 1.05, 3.24, 0.32, 0, 180, 5), 0, 0.42); g.rect(slate, c + s * 0.36 - 0.02, c + s * 0.36 + 0.02, 0, 2.2, 0.45) }
      g.solid(stone, [[c - 0.62, 3.24], [c + 0.62, 3.24], [c + 0.55, 3.9], [c + 0.25, 4.2], [c, 4.45], [c - 0.25, 4.2], [c - 0.55, 3.9]], 0, 0.36)
      g.rect(slate, c - 0.02, c + 0.02, 0, 2.7, 0.45)
      for (let k = 0; k < 5; k++) for (const s of [-1, 1]) g.box(stone, c + s * 0.93 - 0.2, c + s * 0.93 + 0.2, 0.25 + k * 0.5, 0.5 + k * 0.5, 0.34, 0.43)
    } else g.solid(stone, [[c - 1.4, 3.05], [c + 1.4, 3.05], [c + 0.5, 4.0], [c, 4.4], [c - 0.5, 4.0]], 0, 0.36)
  }

  // The street gable: the great portal, square windows either side.
  {
    const g = NG, c = mid
    for (const s of [-1, 1]) {
      cross(g, c + s * 3.65, 0.6, 7.02, 8.45); cross(g, c + s * 3.65, 0.6, 1.78, 4.78, 3)
      pil(g, c + s * 1.95, 0.22, EA + 0.05, 14.12)
      const u = c + s * 3.65 // blind niches
      if (detail) { g.poly(slate, head(u, 0.64, 10.62, 13.6, 0.36), 0.035); g.poly(brick, head(u + 0.04, 0.6, 10.62, 13.54, 0.36), 0.07) }
    }
    window(g, c, 0.62, EA + 0.08, 13.58, 0.42)
    const P = 1.15 // how far it stands out
    // Pedestals, paired columns, entablature blocks and segmental half pediments.
    for (const s of [-1, 1]) {
      const m = c + s * 2.12, [a, b] = [m - 0.78, m + 0.78]
      if (detail) {
        g.box(stone, a, b, 1.35, 5.05, 0, 0.35)
        g.box(stone, a, b, 0, 1.35, 0, P); g.box(stone, a - 0.08, b + 0.08, 1.2, 1.35, 0, P + 0.08)
        for (const t of [-0.4, 0.4]) { const q = g.at(m + t, 0, P - 0.36); turned(slate, q[0], q[1], [[1.35, 0.3], [1.5, 0.3], [1.55, 0.22], [4.7, 0.19]], 10); turned(stone, q[0], q[1], [[4.7, 0.2], [4.8, 0.3], [5.05, 0.32]], 8) }
        g.box(stone, a, b, 5.05, 5.75, 0, P); g.box(stone, a - 0.12, b + 0.12, 5.75, 6.0, 0, P + 0.14)
        g.solid(stone, [[a - 0.1, 6.0], [b + 0.1, 6.0], ...arc(m, 6.0, 0.88, 0, 180, 6).map(([u, z]): XY => [u, 6.0 + (z - 6.0) * 0.55])], 0, P)
        const q = g.at(m, 0, P - 0.45); urn(q[0], q[1], 6.45, 0.95, 0.24)
      } else {
        g.box(stone, a, b, 0, 1.35, 0, P); g.box(slate, a + 0.1, b - 0.1, 1.35, 5.05, 0, 0.6); g.box(stone, a, b, 5.05, 6.05, 0, P)
        g.solid(stone, [[a, 6.05], [b, 6.05], [m, 6.6]], 0, 0.7)
      }
    }
    g.box(stone, c - 1.36, c + 1.36, 0, 5.75, 0, 0.42)
    g.poly(stone, head(c, 1.32, 0, 4.55), 0.475); g.poly(brick, head(c, 1.12, 0, 4.3), detail ? 0.51 : 0.53)
    if (detail) {
      g.solid(stone, [[c - 0.18, 4.25], [c + 0.18, 4.25], [c + 0.26, 4.85], [c - 0.26, 4.85]], 0.42, 0.62)
      g.rect(slate, c - 0.03, c + 0.03, 0, 3.1, 0.545); g.rect(stone, c - 1.12, c + 1.12, 3.1, 3.24, 0.545)
      for (const s of [-1, 1]) for (const z of [0.35, 1.7]) { const u = c + s * 0.55; g.rect(slate, u - 0.38, u + 0.38, z, z + 1.1, 0.545); g.rect(brick, u - 0.32, u + 0.32, z + 0.06, z + 1.04, 0.58) }
      g.box(stone, c - 1.36, c + 1.36, 5.75, 6.0, 0, 0.6)
      g.box(slate, c - 0.8, c + 0.8, 5.12, 5.62, 0.42, 0.5)
    }
    // The attic: royal arms between scrolls, a crown on top.
    g.solid(stone, [[c - 1.3, 6.0], [c + 1.3, 6.0], [c + 1.05, 6.7], [c + 0.85, 7.7], [c - 0.85, 7.7], [c - 1.05, 6.7]], 0, 0.45)
    g.solid(stone, [[c - 0.6, 7.7], [c + 0.6, 7.7], [c + 0.35, 8.2], [c, 8.55], [c - 0.35, 8.2]], 0, 0.4)
    if (detail) g.solid(slate, [[c - 0.5, 6.35], [c, 6.12], [c + 0.5, 6.35], [c + 0.5, 7.35], [c - 0.5, 7.35]], 0.45, 0.5)
  }

  // ---- the copper turret on the crossing: an octagon with two lights a side
  {
    const C = Math.cos(Math.PI / 8), oc = (r: number) => ngon(0, 0, r * C) // r = corner radius
    stone.loft([up(oc(1.9), 17.2), up(oc(1.98), 19.0)])
    const loft = (prof: XY[]) => copper.loft(prof.map(([z, r]) => up(oc(r), z)))
    loft(detail ? [[18.95, 1.95], [18.98, 2.2], [19.12, 2.2], [19.18, 2.1], [19.3, 2.08]] : [[18.95, 2.2], [19.15, 2.2], [19.28, 2.08]])
    copper.cap(up(oc(2.06), 19.28), true)
    const open = (r: number, z0: number, z1: number, per: number, post: number) => {
      for (const q of wallsOf(oc(r))) {
        for (let k = 0; k <= per; k++) {
          const u = (q.L * k) / per, e = k === 0 || k === per
          const a = k === 0 ? 0 : e ? q.L - post : u - post / 2, b = k === 0 ? post : e ? q.L : u + post / 2
          q.rect(copper, a, b, z0, z1); face(copper, [q.at(a, z0, -0.16), q.at(b, z0, -0.16), q.at(b, z1, -0.16), q.at(a, z1, -0.16)], [-q.n[0], -q.n[1], 0])
          { if (k > 0) face(copper, [q.at(a, z0), q.at(a, z1), q.at(a, z1, -0.16), q.at(a, z0, -0.16)], [-q.t[0], -q.t[1], 0]); if (k < per) face(copper, [q.at(b, z0), q.at(b, z1), q.at(b, z1, -0.16), q.at(b, z0, -0.16)], [q.t[0], q.t[1], 0]) }
        }
        if (detail) for (let k = 0; k < per; k++) { // spandrels of the small arches
          const a = (q.L * k) / per + (k ? post / 2 : post), b = (q.L * (k + 1)) / per - (k < per - 1 ? post / 2 : post), h = (b - a) / 2, m = (a + b) / 2
          for (const s of [-1, 1]) q.poly(copper, [[m + s * h, z1], [m + s * h, z1 - h], [m + s * h * 0.7, z1 - h * 0.3], [m, z1]], 0.004), face(copper, ([[m + s * h, z1], [m + s * h, z1 - h], [m + s * h * 0.7, z1 - h * 0.3], [m, z1]] as XY[]).map(([u, z]) => q.at(u, z, -0.01)), [-q.n[0], -q.n[1], 0])
        }
      }
    }
    open(2.08, 19.28, 20.3, 2, 0.24)
    copper.cap(up(oc(2.08), 20.3), false)
    loft(detail
      ? [[20.3, 2.08], [20.36, 2.18], [20.42, 2.08], [20.78, 2.08], [20.9, 2.36], [21.06, 2.4], [21.12, 2.12], [21.4, 2.06], [21.7, 2.06], [22.1, 2.15], [22.5, 2.17], [22.9, 2.12], [23.25, 1.96], [23.55, 1.7], [23.8, 1.42], [24.0, 1.26], [24.25, 1.14], [24.5, 1.12], [24.62, 1.3], [24.75, 1.12], [24.95, 1.12], [25.0, 1.28], [25.12, 1.3], [25.2, 1.08]]
      : [[20.3, 2.08], [20.75, 2.08], [21.06, 2.4], [21.12, 2.08], [21.7, 2.05], [22.5, 2.17], [23.2, 1.98], [23.8, 1.42], [24.3, 1.12], [25.1, 1.28], [25.2, 1.08]])
    copper.cap(up(oc(1.08), 25.2), true)
    open(1.08, 25.2, 26.65, 1, 0.2)
    copper.cap(up(oc(1.08), 26.65), false)
    loft(detail
      ? [[26.65, 1.08], [26.72, 1.16], [26.8, 1.1], [27.1, 1.1], [27.3, 1.4], [27.55, 1.42], [27.75, 1.24], [27.95, 0.98], [28.3, 0.82], [29.0, 0.68], [30.0, 0.54], [31.0, 0.4], [32.2, 0.25], [33.9, 0.09]]
      : [[26.65, 1.08], [27.1, 1.1], [27.4, 1.42], [27.6, 1.4], [28.0, 0.95], [28.8, 0.7], [31.0, 0.4], [33.9, 0.08]])
    if (detail) { // ribs on the bell
      for (const q of ngon(0, 0, 1).map(([x, y]) => Math.atan2(y, x))) {
        const pts: XY[] = [[21.4, 2.08], [22.1, 2.17], [22.5, 2.19], [22.9, 2.14], [23.25, 1.98], [23.55, 1.72], [23.8, 1.44], [24.2, 1.17]]
        for (let k = 0; k < pts.length - 1; k++) { const p = ([z, r]: XY, o: number, x: number): V3 => [Math.cos(q) * (r + x) - Math.sin(q) * o, Math.sin(q) * (r + x) + Math.cos(q) * o, z]; for (const s of [-1, 1]) face(copper, [p(pts[k], s * 0.07, -0.05), p(pts[k], 0, 0.06), p(pts[k + 1], 0, 0.06), p(pts[k + 1], s * 0.07, -0.05)], [Math.cos(q), Math.sin(q), 0.2]) }
      }
    }
    turned(slate, 0, 0, [[33.8, 0.05], [37.4, 0.035], [37.45, 0]], 4)
    ball(slate, 0, 0, 34.3, 0.24)
    if (detail) { ball(slate, 0, 0, 35.75, 0.18); ball(slate, 0, 0, 36.65, 0.1) }
    const v = new Wall([-1, 0.6], [1, -0.6]), L = v.L / 2
    plate(v, slate, L - 0.38, L + 0.38, 37.0, 37.08, -0.035, 0.035)
    plate(v, copper, L + 0.05, L + 0.62, 36.0, 36.4, -0.02, 0.02)
    if (detail) for (const s of [-1, 1]) for (const [z, r] of [[34.95, 0.2], [35.3, 0.16], [34.05, 0.18]]) for (let k = 0; k < 6; k++) { const a = arc(L + s * (0.05 + r), z, r, k * 45, k * 45 + 45, 1), b = arc(L + s * (0.05 + r), z, r - 0.05, k * 45, k * 45 + 45, 1); v.poly(slate, [a[0], a[1], b[1], b[0]], 0.01); face(slate, [a[0], a[1], b[1], b[0]].map(([u, zz]) => v.at(u, zz, -0.01)), [-v.n[0], -v.n[1], 0]) }
  }

  // ---- the long burial chapel on the canal, 21 bays by 3
  {
    const t: XY = [0.98388, 0.17883], A: XY = [6.52, -26.02], L = 59.8, D = 9.3
    const P = (a: number, d: number): XY => [A[0] + t[0] * a - t[1] * d, A[1] + t[1] * a + t[0] * d]
    const body = [P(0, 0), P(L, 0), P(L, D), P(0, D)], [F, EE, B] = wallsOf(body)
    const PB = 0.92, C0 = 6.42, C1 = 6.86, TOP = 8.5
    rose.loft([up(body, 0), up(body, TOP)])
    profile(rose, body, [[0, 0.22], [PB - 0.1, 0.22], [PB, 0]])
    if (detail) for (const g of [F, EE, B]) g.box(slate, -0.26, g.L + 0.26, PB - 0.1, PB, 0.18, 0.26)
    profile(stone, body, detail
      ? [[C1, 0], [C1, 0.16], [C1 + 0.14, 0.16], [C1 + 0.14, 0.2], [C1 + 0.3, 0.2], [C1 + 0.38, 0.3], [C1 + 0.44, 0.16], [7.75, 0.16], [7.85, 0.3], [8.05, 0.34], [8.2, 0.52], [8.36, 0.56], [TOP, 0.62]]
      : [[C1, 0.1], [C1 + 0.32, 0.12], [C1 + 0.42, 0.28], [C1 + 0.44, 0.12], [7.75, 0.12], [8.3, 0.5], [TOP, 0.6]])
    // A low copper roof, hipped at the garden end.
    const o = 0.66, e: V3[] = [[...P(0, -o), TOP], [...P(L + o, -o), TOP], [...P(L + o, D + o), TOP], [...P(0, D + o), TOP]] as V3[], ra = [...P(0, D / 2), 10.0] as V3, rb = [...P(L - 4.4, D / 2), 10.0] as V3
    if (detail) copper.loft([e.map((v): V3 => [v[0], v[1], TOP - 0.02]), e.map((v): V3 => [v[0], v[1], TOP + 0.1])])
    const z = (v: V3): V3 => [v[0], v[1], v[2] + (detail ? 0.1 : 0)], K = [...e.map(z), ra, rb]
    face(copper, [K[0], K[1], K[5], K[4]], [0, 0, 1]); face(copper, [K[1], K[2], K[5]], [0, 0, 1]); face(copper, [K[2], K[3], K[4], K[5]], [0, 0, 1])
    if (detail) for (const side of [0, 1]) for (let a = 1.6; a < L - 0.3; a += 2.4) { // standing seams
      const top = Math.max(0, a - (L - 4.4)) / 4.4, y0 = side ? D + o : -o, y1 = side ? D / 2 + top * (D / 2) : D / 2 - top * (D / 2), zz = 10.0 - top * 1.4
      const q = (x: number, y: number, h: number): V3 => [...P(x, y), h] as V3
      for (const s of [-1, 1]) face(copper, [q(a + s * 0.05, y0, TOP + 0.1), q(a, y0, TOP + 0.15), q(a, y1, zz + 0.05), q(a + s * 0.05, y1, zz)], [t[0] * s, t[1] * s, 1])
    }
    const oval = (g: Wall, p: Part, u: number, zc: number, a: number, b: number, d: number) => g.poly(p, arc(0, 0, 1, 0, 360, detail ? 14 : 8).slice(0, -1).map(([x, y]): XY => [u + x * a, zc + y * b]), d)
    const pilaster = (g: Wall, u: number, hw = 0.39) => {
      if (!detail) { strip(g, u - hw, u + hw, PB, C1, 0.08); return }
      g.box(stone, u - hw, u + hw, PB + 0.22, C0, 0, 0.15); g.box(slate, u - hw - 0.06, u + hw + 0.06, PB, PB + 0.22, 0, 0.24)
      g.box(stone, u - hw - 0.05, u + hw + 0.05, C0, C0 + 0.16, 0, 0.2); g.box(stone, u - hw - 0.12, u + hw + 0.12, C0 + 0.24, C1, 0, 0.3); g.box(stone, u - hw, u + hw, C0 + 0.16, C0 + 0.24, 0, 0.17)
    }
    const bay = (g: Wall, u: number, glass: boolean, door = false) => {
      if (door) return
      const hw = 0.52, z0 = 3.62, z1 = 5.5
      if (detail) {
        g.rect(stone, u - 0.72, u + 0.72, z0 - 0.05, z1 + 0.2, D1); g.rect(slate, u - hw - 0.05, u + hw + 0.05, z0 - 0.05, z1 + 0.05, D2)
        g.box(slate, u - 0.8, u + 0.8, z0 - 0.18, z0 - 0.05, 0, 0.17); g.box(slate, u - 0.76, u + 0.76, z1 + 0.18, z1 + 0.27, 0, 0.17)
        g.rect(glass ? win : stone, u - hw, u + hw, z0, z1, D3)
        g.rect(slate, u - 0.05, u + 0.05, z0, z1, 0.155)
        for (const k of [1, 2, 3]) g.rect(slate, u - hw, u + hw, z0 + (k * (z1 - z0)) / 4 - 0.03, z0 + (k * (z1 - z0)) / 4 + 0.03, 0.155)
        oval(g, slate, u, 2.56, 0.56, 0.44, 0.035); oval(g, stone, u, 2.56, 0.48, 0.36, 0.07); g.rect(rose, u - 0.03, u + 0.03, 2.2, 2.92, 0.105); g.rect(rose, u - 0.48, u + 0.48, 2.53, 2.59, 0.105)
        g.rect(stone, u - 0.5, u + 0.5, 1.1, 1.74, 0.05)
      } else {
        g.rect(stone, u - 0.7, u + 0.7, z0 - 0.15, z1 + 0.2, D1)
        g.rect(glass ? win : slate, u - hw, u + hw, z0, z1, D2); if (!glass) g.rect(stone, u - hw + 0.08, u + hw - 0.08, z0 + 0.08, z1 - 0.08, D3)
        oval(g, stone, u, 2.56, 0.5, 0.38, D1)
      }
      g.rect(win, u - 0.35, u + 0.35, 1.22, 1.62, 0.09)
    }
    // Eight bays, a projecting five with segmental pediments, eight bays.
    const J: XY[] = [[0, 22.2], [22.2, 37.4], [37.4, L]], NB = [8, 5, 8]
    for (const [g, front] of [[F, true], [B, false]] as [Wall, boolean][]) {
      const U = (a: number) => (front ? a : L - a)
      let idx = 0
      J.forEach(([a, b], j) => {
        const i0 = j === 0 ? 0.12 : 0.42, i1 = j === 2 ? 0.42 : 0.42, s = (b - a - i0 - i1) / NB[j]
        for (let k = 0; k <= NB[j]; k++) {
          const x = a + i0 + k * s
          if (front || x > 14) pilaster(g, U(x))
          if (k === NB[j]) break
          const u = U(x + s / 2), door = !front && idx === 11
          if (front || x > 14) bay(g, u, front || idx === 19, door)
          if (front && j === 1) {
            const seg = arc(u, 6.05, 0.9, 0, 180, detail ? 8 : 3).map(([p, zz]): XY => [p, 6.05 + (zz - 6.05) * 0.5])
            if (detail) { g.solid(slate, seg, 0, 0.34); g.poly(stone, seg.map(([p, zz]): XY => [u + (p - u) * 0.76, 6.1 + (zz - 6.05) * 0.66]), 0.375); g.rect(stone, u - 0.6, u + 0.6, 5.76, 6.02, 0.1) } else g.poly(slate, seg, 0.13)
          }
          if (door) {
            g.poly(stone, head(u, 0.82, 1.9, 5.75), D1); g.poly(win, head(u, 0.62, 4.5, 5.55), D2); g.rect(stone, u - 0.62, u + 0.62, 1.9, 4.45, D2)
            if (detail) { g.rect(slate, u - 0.02, u + 0.02, 1.9, 4.45, D3); for (let q = 0; q < 6; q++) g.box(stone, u - 1.1 - q * 0.3, u + 1.1, 1.9 - (q + 1) * 0.3167, 1.9 - q * 0.3167, 0.2, 1.4) } else g.box(stone, u - 1.5, u + 1.1, 0, 1.9, 0, 1.3)
          }
          idx++
        }
      })
    }
    const s = (D - 0.9) / 3
    for (let k = 0; k <= 3; k++) pilaster(EE, 0.45 + k * s, 0.42)
    for (let k = 0; k < 3; k++) {
      const u = 0.45 + (k + 0.5) * s
      bay(EE, u, false)
      if (k === 1) { EE.poly(stone, head(u, 0.78, 0, 1.95), 0.295); EE.poly(brick, head(u, 0.62, 0, 1.78), detail ? 0.33 : 0.35); if (detail) EE.poly(win, head(u, 0.62, 1.16, 1.78), 0.365) }
    }
  }

  // ---- the corner chapel by the bridge, its link, and the churchyard gate
  {
    const x0 = -22.2, x1 = -12.72, y0 = -27.6, y1 = -20.6, R = rectRing(x0, y0, x1, y1), [s, e, n, wW] = wallsOf(R), TOP = 5.5
    void e
    brick.loft([up(R, 0), up(R, TOP)])
    profile(rose, R, [[0, 0.16], [0.36, 0.16], [0.36, 0.1], [0.82, 0.1], [0.82, 0]])
    profile(stone, R, detail ? [[4.52, 0.1], [4.62, 0.14], [4.72, 0.08], [5.12, 0.08], [5.2, 0.24], [5.34, 0.36], [TOP, 0.4]] : [[4.52, 0.08], [5.1, 0.08], [5.35, 0.36], [TOP, 0.4]])
    const Q = rectRing(x0 - 0.42, y0 - 0.42, x1 + 0.42, y1 + 0.42), za = TOP + 0.02, zr = 7.55, ym = (y0 + y1) / 2
    // A copper gutter strip, then the tiled hip.
    copper.loft([up(Q, za - 0.04), up(Q, za), up(rectRing(x0 + 0.15, y0 + 0.15, x1 - 0.15, y1 - 0.15), za + 0.12)])
    const I = rectRing(x0 + 0.12, y0 + 0.12, x1 - 0.12, y1 - 0.12), q = up(I, za + 0.11), a: V3 = [x0 + 3.7, ym, zr], b: V3 = [x1 - 3.7, ym, zr]
    face(slate, [q[0], q[1], b, a], [0, 0, 1]); face(slate, [q[1], q[2], b], [0, 0, 1]); face(slate, [q[2], q[3], a, b], [0, 0, 1]); face(slate, [q[3], q[0], a], [0, 0, 1])
    const pi = (g: Wall, u: number) => { if (!detail) { strip(g, u - 0.26, u + 0.26, 0.82, 4.52, 0.06); return } g.box(stone, u - 0.25, u + 0.25, 0.82, 4.3, 0, 0.14); g.box(slate, u - 0.33, u + 0.33, 4.3, 4.52, 0, 0.22); g.box(slate, u - 0.3, u + 0.3, 0.6, 0.86, 0, 0.2) }
    /** A tall window with small round heads top and bottom. */
    const lens = (u: number, k: number): XY[] => { const h = 0.52 * k, hw = 0.42 * k, r = 0.26 * k; return [[u - hw, 3.08 - h], [u - r, 3.08 - h], [u - r * 0.6, 3.08 - h - r * 0.95], [u + r * 0.6, 3.08 - h - r * 0.95], [u + r, 3.08 - h], [u + hw, 3.08 - h], [u + hw, 3.08 + h], [u + r, 3.08 + h], [u + r * 0.6, 3.08 + h + r * 0.95], [u - r * 0.6, 3.08 + h + r * 0.95], [u - r, 3.08 + h], [u - hw, 3.08 + h]] }
    const lensOn = (g: Wall, u: number, p: Part) => {
      // Drawn as three convex pieces: the middle light and the two round ends.
      const lay = (part: Part, k: number, d: number) => { const l = lens(u, k); g.poly(part, [l[0], l[5], l[6], l[11]], d); g.poly(part, [l[1], l[2], l[3], l[4]], d); g.poly(part, [l[7], l[8], l[9], l[10]], d) }
      if (detail) { lay(slate, 1.28, 0.035); lay(brick, 1.2, 0.07) }
      lay(p, 1, 0.105)
      if (detail && p === win) for (const o of [-0.2, 0, 0.2]) g.rect(slate, u + o - 0.02, u + o + 0.02, 2.5, 3.66, 0.14)
    }
    const Ls = s.L
    for (let k = 0; k < 4; k++) pi(s, 0.26 + (k * (Ls - 0.52)) / 3)
    for (let k = 0; k < 3; k++) lensOn(s, 0.26 + ((k + 0.5) * (Ls - 0.52)) / 3, win)
    for (let k = 0; k < 3; k++) pi(wW, 0.26 + (k * (wW.L - 0.52)) / 2)
    for (let k = 0; k < 2; k++) lensOn(wW, 0.26 + ((k + 0.5) * (wW.L - 0.52)) / 2, stone)
    if (detail) for (let k = 0; k < 4; k++) pi(n, 0.26 + (k * (n.L - 0.52)) / 3)
    for (const [ux, uy] of [[x0 + 0.1, y0 + 0.1], [x1 - 0.1, y0 + 0.1], [x1 - 0.1, y1 - 0.1], [x0 + 0.1, y1 - 0.1]]) { if (detail) prism(stone, rectRing(ux - 0.36, uy - 0.36, ux + 0.36, uy + 0.36), za, za + 0.26); urn(ux, uy, za + 0.24, 1.75, 0.34) }
    // The little copper lantern.
    const cx = (x0 + x1) / 2, C = (prof: XY[]) => turned(copper, cx, ym, prof, 8)
    if (detail) {
      C([[7.2, 0.62], [7.85, 0.58], [7.9, 0.66], [7.98, 0.58]])
      for (const g of wallsOf(ngon(cx, ym, 0.56))) { g.rect(copper, 0, g.L, 7.95, 8.75); g.poly(slate, head(g.L / 2, 0.12, 8.02, 8.62), 0.035) }
      C([[8.72, 0.6], [8.84, 0.78], [8.92, 0.76], [9.0, 0.62], [9.15, 0.6], [9.35, 0.5], [9.5, 0.3], [9.6, 0.12], [9.68, 0.08]]); ball(copper, cx, ym, 9.8, 0.14); turned(copper, cx, ym, [[9.9, 0.05], [10.2, 0]], 4)
    } else C([[7.2, 0.6], [8.72, 0.56], [8.86, 0.76], [9.05, 0.6], [9.4, 0.42], [9.6, 0.1], [10.1, 0]])

    // The link to the canal gable: two arched panels with a small window in each.
    const K = rectRing(x1, y0 + 0.45, -H, y1 - 0.2), [ks, , kn] = wallsOf(K), KT = 3.78
    void kn
    brick.loft([up(K, 0), up(K, KT)]); profile(rose, K, [[0, 0.14], [0.36, 0.14], [0.36, 0.08], [0.82, 0.08], [0.82, 0]])
    const kq = rectRing(x1, y0 + 0.2, -H, y1 + 0.05), ky = (y0 + y1) / 2 + 0.12
    if (detail) profile(copper, kq, [[KT - 0.12, 0], [KT - 0.05, 0.1], [KT - 0.01, 0.1], [KT - 0.01, 0]])
    face(slate, [[x1, y0 + 0.16, KT + 0.03], [-H, y0 + 0.16, KT + 0.03], [-H, ky, 6.0], [x1 - 1.1, ky, 6.0]], [0, 0, 1]); face(slate, [[x1, y1 + 0.1, KT + 0.03], [-H, y1 + 0.1, KT + 0.03], [-H, ky, 6.0], [x1 - 1.1, ky, 6.0]], [0, 0, 1])
    const m = ks.L / 2
    box(ks, stone, m, 0.24, 0.82, KT - 0.1, 0, 0.14)
    { const p = ks.at(m, 0, 0.0); urn(p[0], p[1] + 0.25, KT + 0.1, 1.25, 0.3) }
    for (const c of [m / 2 + 0.05, m * 1.5 - 0.05]) {
      if (detail) { ks.poly(slate, head(c, 1.02, 0.82, 3.5), 0.035); ks.poly(brick, head(c, 0.96, 0.82, 3.42), 0.07) }
      ks.rect(stone, c - 0.46, c + 0.46, 1.4, 2.8, 0.105); ks.rect(win, c - 0.26, c + 0.26, 1.6, 2.6, 0.155)
    }

    // The gate wall: a pedimented portal between two small arches, urns on the piers.
    const gx = -22.0, GW = new Wall([gx, -H], [gx, y1]), back = new Wall([gx + 0.5, y1], [gx + 0.5, -H]), U = (y: number) => GW.uy(y), wt = 3.42
    brick.quad(GW.at(0, 0), GW.at(GW.L, 0), GW.at(GW.L, wt), GW.at(0, wt)); brick.quad(back.at(0, 0), back.at(back.L, 0), back.at(back.L, wt), back.at(0, wt))
    face(slate, [GW.at(0, wt, 0.12), GW.at(GW.L, wt, 0.12), GW.at(GW.L, wt + 0.12, -0.25), GW.at(0, wt + 0.12, -0.25)], [0, 0, 1]); face(slate, [GW.at(0, wt, -0.62), GW.at(GW.L, wt, -0.62), GW.at(GW.L, wt + 0.12, -0.25), GW.at(0, wt + 0.12, -0.25)], [0, 0, 1])
    if (detail) GW.box(stone, 0, GW.L, wt - 0.22, wt, 0, 0.1)
    const pc = -13.6, pb = rectRing(gx - 0.35, pc - 1.95, gx + 1.75, pc + 1.95), pw = wallsOf(pb), front = pw[3], rear = pw[1], fm = front.L / 2
    stone.loft([up(pb, 0), up(pb, 4.75)])
    for (const g of [front, rear]) {
      if (detail) { g.poly(stone, head(fm, 1.36, 0, 4.0), 0.05); g.box(stone, fm - 0.14, fm + 0.14, 3.75, 4.2, 0, 0.18) }
      g.poly(slate, head(fm, 1.14, 0, 3.78), 0.08)
      if (detail) for (const s1 of [-1, 1]) { g.box(stone, fm + s1 * 1.62 - 0.24, fm + s1 * 1.62 + 0.24, 0.5, 3.95, 0, 0.16); g.box(stone, fm + s1 * 1.62 - 0.32, fm + s1 * 1.62 + 0.32, 0, 0.5, 0, 0.24); g.box(stone, fm + s1 * 1.62 - 0.3, fm + s1 * 1.62 + 0.3, 3.95, 4.2, 0, 0.22) }
      const tri: XY[] = [[-0.35, 4.72], [front.L + 0.35, 4.72], [front.L + 0.35, 4.8], [fm, 6.05], [-0.35, 4.8]] // up to the roof
      g.poly(stone, tri, 0.1)
      if (detail) { g.poly(slate, [[0.55, 4.9], [front.L - 0.55, 4.9], [fm, 5.62]], 0.135); g.solid(stone, arc(fm, 5.15, 0.3, 0, 360, 8).slice(0, 8), 0.1, 0.24) }
    }
    profile(stone, pb, [[4.3, 0], [4.36, 0.12], [4.62, 0.12], [4.72, 0.3], [4.8, 0.3], [4.82, 0]])
    for (const s1 of [-1, 1]) for (const k of [-1, 1]) face(slate, [[gx - 0.7, pc + s1 * 2.3, 4.8], [gx + 2.1, pc + s1 * 2.3, 4.8], [gx + 2.1, pc, 6.05], [gx - 0.7, pc, 6.05]], [0, 0, k]) // seen from below at the verges too
    for (const s1 of [-1, 1]) for (const g of [front, rear]) { // the raking cornice's edge
      const a0 = g.at(fm + s1 * 2.3, 4.72, 0.35), a1 = g.at(fm, 5.92, 0.35); face(stone, [a0, a1, [a1[0], a1[1], 6.05], [a0[0], a0[1], 4.8]], [g.n[0], g.n[1], 0])
    }
    for (const y of [-10.35, -17.05]) for (const g of [GW, back]) { const u = g.uy(y); g.poly(slate, head(u, 0.62, 0, 2.86), 0.06) }
    for (const y of [-9.15, -18.35]) { box(GW, stone, U(y), 0.24, 0, wt, 0, 0.16); if (detail) prism(stone, rectRing(gx - 0.3, y - 0.36, gx + 0.7, y + 0.36), wt, wt + 0.22); urn(gx + 0.2, y, wt + 0.15, 1.45, 0.28) }

    // The stair turret in the angle of the two western arms.
    const h = ngon(-8.35, -8.25, 1.55)
    brick.loft([up(h, 0), up(h, 4.75)]); turned(slate, -8.35, -8.25, [[4.68, 1.86], [6.9, 0]], 8)
    if (detail) turned(stone, -8.35, -8.25, [[4.4, 1.56], [4.55, 1.7], [4.7, 1.78]], 8)
  }

  // Everything above is measured from the street. The church stands on the canal's
  // edge, so the whole of it goes up by the quay's height and whatever stood on
  // the street runs down to the canal as its granite footing.
  for (const p of [brick, rose, stone, slate, copper, win]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 0.001) p.pos[i] += QUAY

  ship('Holmens Kirke', detail ? 'copenhagen-holmens-kirke.detail' : 'copenhagen-holmens-kirke', [
    { part: brick, material: finish('holmens-brick', 0xb8694c) },
    { part: rose, material: finish('holmens-rose', 0xbf9a83) },
    { part: stone, material: finish('holmens-stone', 0xd0c3a5) },
    { part: slate, material: finish('holmens-tile', 0x474a53) },
    { part: copper, material: finish('holmens-copper', 0x93c7ae) },
    { part: win, material: PALETTE.window },
  ], { bearing: 43.8, osm: 'way/264362254', height: 39.95 }, detail ? 40000 : 8000, detail ? 1_500_000 : 250_000)
}

if (import.meta.main) { build(false); build(true) }
