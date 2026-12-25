/**
 * Thorvaldsens Museum, Copenhagen — procedural, CC0-1.0, no textures. Writes the
 * low model and the detail model.
 * bun generators/copenhagen-thorvaldsens-museum.ts
 *
 * A two-storey block round a courtyard, with a higher front block: five tapering
 * portals with eared white surrounds, a deep stone cornice over dentils and
 * white discs, and a bronze quadriga. Eleven bays on each long side, a painted
 * frieze below their windows, painted palms and doors in the courtyard.
 *
 * Map frame: x = model east (the palace court side), y = model north (the end
 * towards the palace chapel), z up, metres; the front faces −y. Placed at
 * bearing 56.9°. The origin is the middle of the outline, 12.5784021,
 * 55.6767509. All heights below, and in the code, are over the palace court;
 * the canal street lies 0.8 m lower. The map's terrain (Mapterhorn) has a false
 * hole, 2 m deep, under the chapel end, and the map stands a model on the lowest
 * ground under it. So everything stands FOOT (2.35 m) higher and the walls run
 * down to y = 0, with elevation 0. A fine grid under the base makes both models
 * find the hole, so that they stand alike.
 *
 * Evidence
 * - OSM relation/2351676: outline 67.4 × 37.7 m and courtyard 32.6 × 14.8 m. Its
 *   height of 18 m is a round figure and is not used. It has no building:parts.
 * - Published: built 1839–48, architect M. G. Bindesbøll, frieze after Jørgen Sonne
 *   (da.wikipedia, "Thorvaldsens Museum"). No published height found.
 * - Photos, all Wikimedia Commons, all EVIDENCE:
 *   - Leif Jørgensen, "Thorvaldsens Museum back 01.jpg", CC BY-SA 4.0 — the palace court side and the chapel end; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Thorvaldsens_Museum_back_01.jpg
 *   - Mahlum, "Thoraldsens Museum.jpg", Public domain — the front and the canal side; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Thoraldsens_Museum.jpg
 *   - Villy Fink Isaksen, "Facade af Thorvaldens Museum.jpg", CC BY-SA 4.0 — the front, straight on; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:Facade_af_Thorvaldens_Museum.jpg
 *   - Villy Fink Isaksen, "Murfrisen mod kanalen.jpg", CC BY-SA 4.0 — the canal side, straight on: bays, frieze, front block.
 *     https://commons.wikimedia.org/wiki/File:Murfrisen_mod_kanalen.jpg
 *   - seier+seier, "M.g. bindesbøll, thorvaldsens museum, copenhagen,1839-1847 2.jpg", CC BY 2.0 — the canal side from across the water.
 *     https://commons.wikimedia.org/wiki/File:M.g._bindesb%C3%B8ll,_thorvaldsens_museum,_copenhagen,1839-1847_2.jpg
 *   - JERRYE & ROY KLOTZ MD, "CENTRAL COURT, THORVALDSEN MUSEUM, COPENHAGEN.jpg", CC BY-SA 3.0 — the courtyard from above; camera fitted.
 *     https://commons.wikimedia.org/wiki/File:CENTRAL_COURT,_THORVALDSEN_MUSEUM,_COPENHAGEN.jpg
 *   - Francesco Bini, "Museo Thorvaldsen, cortile 01.jpg", CC BY-SA 4.0 — the courtyard from its floor.
 *     https://commons.wikimedia.org/wiki/File:Museo_Thorvaldsen,_cortile_01.jpg
 *   - Dragør Luftfoto ( http://www.dragoerluftfoto.dk/ ), "City Circle Line being built - Gammel Strand.jpg", CC BY-SA 3.0 — the roofs and the far courtyard wall from the air.
 *     https://commons.wikimedia.org/wiki/File:City_Circle_Line_being_built_-_Gammel_Strand.jpg
 *   - Leif Jørgensen, "Thorvaldsens Museum back.jpg", CC BY-SA 3.0 — the palace court side: side door, front block.
 *     https://commons.wikimedia.org/wiki/File:Thorvaldsens_Museum_back.jpg
 *   - Marie Thérèse Hébert & Jean Robert Thibault fr, "Danemark, Copenhague, le Musée Thorvaldsens (33035772742).jpg", CC BY-SA 2.0 — the front from across the canal.
 *     https://commons.wikimedia.org/wiki/File:Danemark,_Copenhague,_le_Mus%C3%A9e_Thorvaldsens_(33035772742).jpg
 *   - Dietmar Rabich, "Kopenhagen (DK), Thorvaldsens-Museum -- 2017 -- 1482.jpg", CC BY-SA 4.0 — cornice, discs and quadriga close up.
 *     https://commons.wikimedia.org/wiki/File:Kopenhagen_(DK),_Thorvaldsens-Museum_--_2017_--_1482.jpg
 *   - Orf3us, "Quadriga Thorvaldsen Museum.JPG", CC BY-SA 4.0 — the quadriga.
 *     https://commons.wikimedia.org/wiki/File:Quadriga_Thorvaldsen_Museum.JPG
 *
 * Measured with cameras fitted on the OSM corners, residuals of a few pixels at
 * 1280 wide: string course 7.95–8.45, wings' cornice 12.7–13.5, front cornice
 * 13.3–14.75, front floor 1.05, bay spacing 4.92, windows, surrounds, the front
 * block's length of 12.1 and every opening of the four outer sides. Courtyard
 * floor 1.85 and bays from one photo, good to about 0.3 m.
 *
 * Estimated: the quadriga's height, 3 m over a plinth at 16.0; the roof ridge at
 * 15.3; depths of cornices and reveals; the far courtyard wall, three bays seen
 * only from the air; the last courtyard bays near it.
 *
 * The frieze is not copied: its dark ground, red-brown foot and colours are
 * real, the upright masses in it are placed by a random sequence and show no
 * scene. The palms in the courtyard are simplified from the painted ones.
 *
 * Simplified: the blue lines in slate, the bronze, the frames and the courtyard
 * doors in one green, the figured capitals as plain blocks. The green copper
 * patches on the grey roof are left out, as are wires, lamps, railings, banners
 * and courtyard furniture. The low model drops glazing bars, seams, dentils,
 * pilaster strips, chimneys and most of the frieze.
 *
 * Doubts: the lowest part of the chapel end's middle bay is behind a fence. No
 * licensed night photo was found, so only the windows glow.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { Wall, arc, face, profile, rectRing, ship, turned, up, type XY } from './copenhagen-rosenborg'

/** The ground of the palace court, the zero of all heights below, stands this far above y = 0. */
const FOOT = 2.35

function build(D: boolean) {
  const ochre = new Part(), stone = new Part(), slate = new Part(), win = new Part(), green = new Part(), brown = new Part()

  // ---- plan, metres: -y is the front, +y the chapel end, -x the canal, +x the palace court
  const WX = 18.75, FX = 19.05, Y0 = -33.7, YJ = -21.6, Y1 = 33.7
  const CX = 7.4, C0 = -15.3, C1 = 17.3 // the courtyard
  const FL = 1.05, FC = 1.85 // floors: behind the front steps, in the courtyard
  const BAY = 4.92, YB = 29.55 // side windows: first bay from the chapel end, spacing
  const STR = 7.95, WT = 12.72 // string course, underside of the wings' cornice

  /** How far one painted layer lies over the next, so that they never flicker. */
  const O = D ? 0.03 : 0.05
  /** A painted band or panel: flush on the low model, a little proud on the detail one. */
  const put = (p: Part, w: Wall, pts: XY[], d: number, thick = true) => (D && thick ? w.solid(p, pts, 0, d) : w.poly(p, pts, d))
  const rc = (a: number, b: number, z0: number, z1: number): XY[] => [[a, z0], [b, z0], [b, z1], [a, z1]]
  type Sur = { eo: number; bw: number; top: number; ear: number; z0: number; lt: number; lb: number }
  /** The white eared surround: a lintel, two ears and two legs that spread towards the foot. */
  function surround(p: Part, w: Wall, u: number, s: Sur, d = D ? 0.07 : 0.1) {
    put(p, w, rc(u - s.eo, u + s.eo, s.top - s.bw, s.top), d)
    for (const k of [-1, 1]) {
      const a = [u + k * s.eo, u + k * (s.eo - s.bw)].sort((x, y) => x - y)
      put(p, w, rc(a[0], a[1], s.ear, s.top - s.bw), d)
      put(p, w, [[u + k * s.lb, s.z0], [u + k * (s.lb - s.bw), s.z0], [u + k * (s.lt - s.bw), s.ear], [u + k * s.lt, s.ear]], d)
      if (D) w.box(p, Math.min(u + k * (s.lt - s.bw), u + k * (s.eo - s.bw)), Math.max(u + k * (s.lt - s.bw), u + k * (s.eo - s.bw)), s.ear, s.ear + s.bw, 0, d)
    }
  }
  /** Glass in a green frame with a stone sill; dark glazing bars on the detail model. */
  function light(w: Wall, u: number, hw: number, z0: number, z1: number, nx: number, nz: number, d = O) {
    w.rect(green, u - hw - 0.12, u + hw + 0.12, z0 - 0.02, z1 + 0.12, d)
    w.rect(win, u - hw, u + hw, z0, z1, d + O)
    if (!D) { w.rect(stone, u - hw - 0.15, u + hw + 0.15, z0 - 0.2, z0, d + O); return }
    w.box(stone, u - hw - 0.18, u + hw + 0.18, z0 - 0.2, z0, d, d + 0.12)
    for (let i = 1; i < nx; i++) { const x = u - hw + (2 * hw * i) / nx; w.rect(slate, x - 0.022, x + 0.022, z0, z1, d + 0.06) }
    for (let i = 1; i < nz; i++) { const z = z0 + ((z1 - z0) * i) / nz; w.rect(slate, u - hw, u + hw, z - 0.022, z + 0.022, d + 0.06) }
  }
  /** The painted frieze: a dark ground with standing masses in its three colours, no scene. */
  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  function figures(w: Wall, a: number, b: number, z0: number, z1: number, d: number) {
    const h = z1 - z0
    if (!D) { // low mounds of colour
      const n = Math.max(1, Math.round((b - a) / 2)), s = (b - a) / n
      for (let i = 0; i < n; i++) { const c = a + (i + 0.5) * s, t = h * (0.5 + 0.16 * rnd()), e = s * 0.12 * (rnd() - 0.5); w.poly(i % 2 ? brown : ochre, [[c - s * 0.46, z0], [c + s * 0.46, z0], [c + s * 0.3, z0 + t * 0.75], [c + e, z0 + t], [c - s * 0.32, z0 + t * 0.7]], d) }
      return
    }
    w.rect(brown, a, b, z0, z0 + h * 0.12, d)
    const n = Math.max(2, Math.round((b - a) / 0.36)), s = (b - a) / n, u = Math.min(h, 2.3)
    for (let i = 0; i < n; i++) {
      // A crowd, highest in the middle: overlapping upright masses in turn.
      const c = a + (i + 0.5) * s + (rnd() - 0.5) * s * 0.4, t = u * (0.36 + 0.18 * Math.sin((Math.PI * (i + 0.5)) / n) + 0.18 * rnd()), q = rnd(), p = q < 0.48 ? ochre : q < 0.93 ? brown : stone
      const k = 0.17 + 0.09 * rnd(), l = Math.max(a, c - k), r = Math.min(b, c + k), v = (rnd() - 0.5) * 0.16
      w.poly(p, [[l, z0 + h * 0.05], [r, z0 + h * 0.05], [Math.min(r, c + v + 0.17), z0 + t * 0.8], [c + v + 0.09, z0 + t], [c + v - 0.09, z0 + t], [Math.max(l, c + v - 0.17), z0 + t * 0.8]], d + 0.03 + (i % 3) * 0.022)
    }
  }
  const line = (w: Wall, a: number, b: number, z: number, d = O) => w.rect(stone, a, b, z - 0.05, z + 0.05, d)
  const seam = (w: Wall, u: number, z0: number, z1: number, d = O) => w.rect(stone, u - 0.04, u + 0.04, z0, z1, d)

  // ================================================================ walls
  const canal = new Wall([-WX, Y1], [-WX, YJ]), court = new Wall([WX, YJ], [WX, Y1]), back = new Wall([WX, Y1], [-WX, Y1])
  const front = new Wall([-FX, Y0], [FX, Y0]), fCanal = new Wall([-FX, YJ], [-FX, Y0]), fCourt = new Wall([FX, Y0], [FX, YJ])
  for (const w of [canal, court, back]) w.rect(ochre, 0, w.L, STR, WT)
  for (const w of [canal, court, back]) {
    w.rect(ochre, 0, w.L, 3.84, STR); w.rect(slate, 0, w.L, 1.2, 3.84); w.rect(w === canal ? stone : slate, 0, w.L, -FOOT, 1.2)
    if (w === court) w.rect(brown, 0, w.L, 0.61, 1.2, O) // the red band on the court side
    if (w === back) { w.box(slate, 0, w.L, -FOOT, 0.65, 0, 0.26); face(slate, [w.at(0, -FOOT, 0), w.at(0, 0.65, 0), w.at(0, 0.65, 0.26), w.at(0, -FOOT, 0.26)], [1, 0, 0]) } // the plinth
    if (D) { w.box(stone, 0, w.L, 8.17, 8.45, 0, 0.16); w.rect(brown, 0, w.L, 8.07, 8.17, 0.03); w.rect(stone, 0, w.L, STR, 8.05, 0.03) } else w.rect(stone, 0, w.L, 8.12, 8.45, 0.06)
    // The green line over the slate, between the bays only.
    const gaps = (w === back ? [[-10.9, 1.9], [0, 2.9], [10.9, 1.9]].map(([x, h]) => [w.ux(x), h]) : Array.from({ length: 11 }, (_, i) => [w.uy(YB - i * BAY), 1.58])).sort((p, q) => p[0] - q[0])
    let g0 = 0
    for (const [u, h] of [...gaps, [w.L, 0]]) { if (u - h > g0) w.rect(green, g0, u - h, 3.78, 3.9, O); g0 = u + h }
  }
  // Wings' cornice, run past the corners by mitring the whole outline.
  /** A cornice round three sides of a block, closed flat at its two open ends. */
  const cornice = (hx: number, open: number, end: number, steps: XY[]) => {
    const g = Math.sign(end - open), at = (z: number, d: number): V3[] => [[-hx - d, open, z], [-hx - d, end + g * d, z], [hx + d, end + g * d, z], [hx + d, open, z]]
    for (let k = 0; k < steps.length - 1; k++) {
      const [z0, d0] = steps[k], [z1, d1] = steps[k + 1], a = at(z0, d0), b = at(z1, d1), t = d0 - d1, h = z1 - z0
      face(stone, [a[0], a[1], b[1], b[0]], [-h, 0, t]); face(stone, [a[1], a[2], b[2], b[1]], [0, g * h, t]); face(stone, [a[3], a[2], b[2], b[3]], [h, 0, t])
      for (const s of [-1, 1]) face(stone, [[s * hx, open, z0], [s * (hx + d0), open, z0], [s * (hx + d1), open, z1], [s * hx, open, z1]], [0, -g, 0])
    }
  }
  cornice(WX, YJ, Y1, D ? [[WT, 0], [WT + 0.02, 0.1], [12.95, 0.14], [12.97, 0.08], [13.05, 0.08], [13.07, 0.4], [13.12, 0.48], [13.36, 0.52], [13.52, 0.62]] : [[WT, 0.02], [12.95, 0.14], [13.07, 0.42], [13.52, 0.62]])
  if (D) for (const w of [canal, court, back]) { w.rect(slate, -0.1, w.L + 0.1, 12.97, 13.05, 0.115); w.rect(brown, 0, w.L, 12.66, WT, O) }

  // ---- the eleven bays on each long side
  for (const w of [canal, court]) for (let i = 0; i < 11; i++) {
    const y = YB - i * BAY, u = w.uy(y), door = w === court && i === 10
    // An ochre strip either side of the slate, which runs up a little into the ochre wall.
    for (const s of [-1, 1]) w.poly(ochre, [[u + s * 1.8, 1.2], [u + s * 1.12, 1.2], [u + s * 1.12, 3.95], [u + s * 1.58, 3.95]], O)
    w.rect(slate, u - 1.12, u + 1.12, 3.82, 4.45, O); if (D) w.rect(green, u - 1.12, u + 1.12, 3.97, 4.07, 0.06)
    surround(stone, w, u, { eo: 2.05, bw: 0.31, top: 7.85, ear: 7.15, z0: 1.2, lt: 1.82, lb: 1.99 })
    light(w, u, 0.98, 4.7, 7.05, 4, 4)
    surround(stone, w, u, { eo: 1.84, bw: 0.28, top: 12.6, ear: 11.72, z0: 8.45, lt: 1.6, lb: 1.72 })
    light(w, u, 0.94, 9.5, 11.7, 4, 4)
    if (door) { // the side door by the front block, up a few steps
      w.rect(green, u - 0.95, u + 0.95, 1.05, 4.0, 2 * O); w.rect(slate, u - 0.8, u + 0.8, 1.05, 3.8, 3 * O)
      for (let k = 0; k < (D ? 5 : 2); k++) { const n = D ? 5 : 2; w.box(stone, u - 1.5 - k * 0.3 * (5 / n), u + 1.5 + k * 0.3 * (5 / n), -FOOT, 1.05 - (1.05 * k) / n, 0, 0.8 + k * 0.3 * (5 / n)) }
      continue
    }
    figures(w, u - 1.05, u + 1.05, w === canal ? 1.95 : 1.25, 3.85, O)
    if (D) { w.rect(green, u - 1.12, u - 1.06, 1.2, 4.0, 0.06); w.rect(green, u + 1.06, u + 1.12, 1.2, 4.0, 0.06) }
    w.rect(w === canal ? slate : win, u - 0.85, u + 0.85, 0.05, 0.42, O)
    if (i === 10) continue
    // Between two bays: a narrow panel of the frieze, white seams above.
    const m = u + (w === canal ? BAY / 2 : -BAY / 2)
    if (D) { figures(w, m - 0.42, m + 0.42, w === canal ? 1.95 : 1.25, 3.7, 0.03); line(w, m - 0.62, m + 0.62, 6.6); line(w, m - 0.75, m + 0.75, 11.6); w.rect(green, m - 0.75, m + 0.75, 9.15, 9.22, O) }
  }
  for (const w of [canal, court]) { const a = w.uy(YB + 2.1), b = w.uy(Y1); line(w, Math.min(a, b), Math.max(a, b), 6.6); line(w, Math.min(a, b), Math.max(a, b), 11.6); figures(w, Math.min(a, b) + 0.1, Math.max(a, b) - 0.1, w === canal ? 1.95 : 1.25, 3.6, O) }
  if (D) for (const [w, y] of [[canal, YB - 4.5 * BAY], [court, YB - 4.5 * BAY]] as [Wall, number][]) w.box(slate, w.uy(y) - 0.07, w.uy(y) + 0.07, -FOOT, WT, 0, 0.2) // downpipes
  if (D) for (const [y, k] of [[Y1 - 0.12, 0.07], [YJ + 0.205, 0.04]]) for (const w of [canal, court]) w.box(slate, w.uy(y) - k, w.uy(y) + k, -FOOT, WT, 0, 0.2) // the second stands clear of the leaning frame's edges

  // ---- the end towards the palace chapel: two windows, a tall louvred one, no more
  {
    const w = back, big = w.ux(0)
    const sur = (u: number, hw: number, top: number) => surround(stone, w, u, { eo: hw, bw: 0.28, top, ear: top - 0.85, z0: 0.65, lt: hw - 0.24, lb: hw - 0.05 }, 0.1)
    for (const x of [10.9, -10.9]) { const u = w.ux(x); for (const s of [-1, 1]) w.poly(ochre, [[u + s * 2.0, 0.65], [u + s * 1.1, 0.65], [u + s * 1.1, 3.95], [u + s * 1.9, 3.95]], O); w.rect(slate, u - 1.1, u + 1.1, 3.82, 3.9, O); sur(u, 2.2, 7.85); light(w, u, 1.0, 4.2, 6.65, 4, 4) }
    w.poly(ochre, [[big - 2.9, 0.65], [big + 2.9, 0.65], [big + 2.7, 9.7], [big - 2.7, 9.7]], 0.19); w.rect(slate, big - 1.7, big + 1.7, 0.65, 4.0, 0.24); surround(stone, w, big, { eo: 3.2, bw: 0.32, top: 10.6, ear: 9.6, z0: 0.65, lt: 2.95, lb: 3.1 }, 0.24)
    w.rect(green, big - 1.65, big + 1.65, 4.95, 8.9, 0.24); w.rect(slate, big - 1.5, big + 1.5, 5.1, 8.75, 0.29); w.rect(stone, big - 1.75, big + 1.75, 4.75, 4.95, 0.29)
    if (D) for (let z = 5.35; z < 8.7; z += 0.3) w.rect(green, big - 1.45, big + 1.45, z, z + 0.05, 0.32)
    for (const [a, b] of [[-WX, -13.2], [-8.6, -3.3], [3.3, 8.6], [13.2, WX]]) {
      const p = w.ux(b), q = w.ux(a)
      line(w, p + 0.05, q - 0.05, 6.55); line(w, p + 0.05, q - 0.05, 3.95)
      if (D) { figures(w, p + 0.2, q - 0.2, 1.3, 3.4, O); const n = Math.round((q - p) / 1.7); for (let i = 1; i < n; i++) seam(w, p + ((q - p) * i) / n, 3.95, 6.55); for (let i = 0; i < n; i++) seam(w, p + ((q - p) * (i + 0.5)) / n, 6.55, 7.85) }
    }
    for (const [a, b] of [[-WX, -3.3], [3.3, WX]]) {
      const p = w.ux(b), q = w.ux(a); line(w, p, q, 11.45); w.rect(green, p, q, 9.08, 9.16, O)
      if (D) { const n = 8; for (let i = 1; i < n; i++) seam(w, p + ((q - p) * i) / n, 9.16, 11.45); for (let i = 0; i < n; i++) seam(w, p + ((q - p) * (i + 0.5)) / n, 11.45, 12.65) }
    }
  }

  // ================================================================ front block
  const FW = 13.3 // underside of its dentil course
  /** The ends of a pier's blocks `d` proud: mitred past the corner at `c`, lapping `e` over the pier elsewhere. */
  const blocks = (w: Wall, p: number, q: number, c: number) => (d: number, e = 0.03): [number, number] => [p - (p === c ? d : e), q + (q === c ? d : e)]
  for (const w of [fCanal, fCourt]) {
    const V = (y: number) => w.uy(y), a = Math.min(V(-23.35), V(-32.3)), b = Math.max(V(-23.35), V(-32.3))
    w.rect(ochre, 0, w.L, 4.3, FW); w.rect(slate, a, b, 1.74, 4.3); w.rect(ochre, 0, a, 1.74, 4.3); w.rect(ochre, b, w.L, 1.74, 4.3); w.rect(stone, 0, w.L, -FOOT, 1.74)
    // Corner piers with carved capitals and stone feet, a panel of the frieze between.
    for (const [p, q] of [[0, a], [b, w.L]]) {
      // Round the front corner the blocks run on to meet the front's; elsewhere the stone laps the pier's end.
      const lap = blocks(w, p, q, w === fCanal ? w.L : 0)
      if (D) put(ochre, w, rc(...lap(0.1, 0), 1.74, FW - 0.02), 0.1)
      if (D) { w.box(stone, ...lap(0.2), 11.02, 11.75, 0, 0.2); w.box(stone, ...lap(0.3), 11.75, 11.95, 0, 0.3); w.box(slate, p + 0.25, q - 0.25, 11.15, 11.6, 0.2, 0.24); w.box(stone, ...lap(0.32), 1.2, 1.5, 0, 0.32); w.box(stone, ...lap(0.2), 1.5, 1.74, 0, 0.2) } else { w.rect(stone, ...lap(0.05, 0), 11.02, 11.95, 0.05); w.rect(stone, ...lap(0.05, 0), 1.2, 1.74, 0.05) }
    }
    w.rect(green, a, b, 4.12, 4.34, O); figures(w, a + 0.1, b - 0.1, 1.86, 3.9, O)
    if (D) { w.box(stone, a, b, 8.62, 8.88, 0, 0.18); w.box(stone, a, b, 8.5, 8.62, 0, 0.1); w.box(stone, a, b, 1.55, 1.78, 0, 0.14); w.box(stone, a, b, 11.8, 11.95, 0, 0.1) } else { w.rect(stone, a, b, 8.5, 8.88, 0.05); w.rect(stone, a, b, 11.8, 11.95, 0.05) }
    for (const z of [4.4, 7.14, 9.53]) line(w, a, b, z)
    if (D) {
      line(w, a, b, 11.05); line(w, a, b, 8.42)
      const row = (z0: number, z1: number, at: number[]) => at.forEach((t) => seam(w, a + (b - a) * t, z0, z1))
      const f = w === fCanal ? (t: number) => t : (t: number) => 1 - t
      row(4.4, 7.14, [0.19, 0.5, 0.8].map(f)); row(7.14, 8.42, [0.14, 0.25, 0.45, 0.55, 0.75, 0.86].map(f)); row(9.53, 11.05, [0.17, 0.33, 0.5, 0.66, 0.83].map(f)); row(11.05, 11.8, [0.12, 0.25, 0.45, 0.57, 0.78, 0.89].map(f))
      for (const t of [0.25, 0.7]) w.rect(slate, a + (b - a) * t - 0.8, a + (b - a) * t + 0.8, 0.05, 0.42, 0.03)
    }
  }
  // The front block's back, where it is wider than the wings.
  for (const s of [-1, 1]) for (const [p, z0, z1] of [[stone, -FOOT, 1.74], [ochre, 1.74, 13.42]] as [Part, number, number][]) face(p, [[s * (WX - 0.05), YJ, z0], [s * FX, YJ, z0], [s * FX, YJ, z1], [s * (WX - 0.05), YJ, z1]], [0, 1, 0])
  // The front wall with its five tapering openings, half a metre deep.
  const P = [-13.4, -6.7, 0, 6.7, 13.4].map((x) => front.ux(x)), ht = 1.65, hb = 1.83, OT = 10.2, R = 0.55
  front.rect(ochre, 0, front.L, OT, FW); front.rect(stone, 0, front.L, -FOOT, FL)
  for (let i = 0; i <= 5; i++) {
    const l0 = i ? P[i - 1] + hb : 0, l1 = i ? P[i - 1] + ht : 0, r0 = i < 5 ? P[i] - hb : front.L, r1 = i < 5 ? P[i] - ht : front.L
    front.poly(ochre, [[l0, FL], [r0, FL], [r1, OT], [l1, OT]])
  }
  for (const u of P) {
    const A = (x: number, z: number, d: number) => front.at(u + x, z, d)
    for (const s of [-1, 1]) face(ochre, [A(s * hb, FL, 0), A(s * hb, FL, -R), A(s * ht, OT, -R), A(s * ht, OT, 0)], [-s, 0, 0])
    face(ochre, [A(-ht, OT, 0), A(ht, OT, 0), A(ht, OT, -R), A(-ht, OT, -R)], [0, 0, -1])
    face(stone, [A(-hb, FL, 0), A(hb, FL, 0), A(hb, FL, -R), A(-hb, FL, -R)], [0, 0, 1])
    front.poly(green, [[u - hb, FL], [u + hb, FL], [u + ht, OT], [u - ht, OT]], -R)
    front.rect(win, u - 1.32, u + 1.32, 7.25, 9.7, -R + O)
    front.poly(brown, [[u - 1.55, FL], [u + 1.55, FL], [u + 1.42, 6.43], [u - 1.42, 6.43]], -R + 0.05)
    if (D) {
      front.box(stone, u - 1.72, u + 1.72, 6.94, 7.2, -R, -R + 0.2); front.box(green, u - 1.74, u + 1.74, 6.47, 6.94, -R, -R + 0.1)
      for (const s of [-1, 1]) {
        front.box(green, u + s * 1.5 - 0.17, u + s * 1.5 + 0.17, 7.2, OT, -R, -R + 0.12); front.box(stone, u + s * 1.6 - 0.12, u + s * 1.6 + 0.12, 6.3, 6.45, -R, -R + 0.16)
        const x = u + s * 0.75
        for (const [z0, z1] of [[4.55, 6.0], [2.3, 4.05]]) { front.box(brown, x - 0.42, x + 0.42, z0, z1, -R + 0.05, -R + 0.1); front.rect(win, x - 0.25, x + 0.25, z0 + 0.18, z1 - 0.1, -R + 0.13) }
        front.box(brown, x - 0.42, x + 0.42, 1.3, 2.15, -R + 0.05, -R + 0.1)
      }
      front.box(green, u - 1.65, u + 1.65, 9.8, OT, -R, -R + 0.12); front.rect(slate, u - 0.03, u + 0.03, FL, 6.43, -R + 0.08)
      for (let i = 1; i < 5; i++) front.rect(slate, u - 1.32 + i * 0.528 - 0.025, u - 1.32 + i * 0.528 + 0.025, 7.25, 9.7, -R + 0.06)
      for (let i = 1; i < 4; i++) front.rect(slate, u - 1.32, u + 1.32, 7.25 + i * 0.61 - 0.025, 7.25 + i * 0.61 + 0.025, -R + 0.06)
    } else {
      front.rect(stone, u - 1.7, u + 1.7, 6.94, 7.2, -R + 0.05)
      for (const s of [-1, 1]) front.rect(win, u + s * 0.75 - 0.25, u + s * 0.75 + 0.25, 2.5, 5.9, -R + 0.1)
    }
    surround(stone, front, u, { eo: 2.97, bw: 0.46, top: 11.6, ear: 10.24, z0: FL, lt: 2.78, lb: 3.0 }, 0.08)
    if (D) { // the fine line in the band
      for (const s of [-1, 1]) front.poly(slate, [[u + s * 2.8, FL], [u + s * 2.75, FL], [u + s * 2.55, 10.5], [u + s * 2.6, 10.5]], 0.11)
      front.rect(slate, u - 2.75, u + 2.75, 11.36, 11.41, 0.11)
    }
    front.rect(brown, u - 2.97, u + 2.97, 11.62, 11.8, O)
    if (D) front.box(stone, u - 3.0, u + 3.0, 11.82, 12.1, 0, 0.12); else front.rect(stone, u - 3.0, u + 3.0, 11.82, 12.1, 0.05)
  }
  for (let i = 0; i < 4; i++) { const m = (P[i] + P[i + 1]) / 2; if (D) { put(ochre, front, rc(m - 0.3, m + 0.3, 10.24, 11.82), 0.08); front.solid(stone, [[m - 0.24, 12.14], [m + 0.24, 12.14], [m + 0.32, 11.86], [m - 0.32, 11.86]], 0, 0.14); front.rect(brown, m - 0.34, m + 0.34, FL, 1.5, 0.03) } }
  for (const [p, q] of [[0, 1.6], [front.L - 1.6, front.L]]) {
    const lap = blocks(front, p, q, p ? front.L : 0)
    if (D) put(ochre, front, rc(...lap(0.1, 0), 1.74, FW - 0.02), 0.1)
    if (D) { front.box(stone, ...lap(0.2), 11.02, 11.75, 0, 0.2); front.box(stone, ...lap(0.3), 11.75, 11.95, 0, 0.3); front.box(stone, p + 0.12, q - 0.12, 11.2, 11.6, 0.2, 0.27); front.box(stone, ...lap(0.32), FL, 1.5, 0, 0.32); front.box(stone, ...lap(0.2), 1.5, 1.74, 0, 0.2) } else { front.rect(stone, ...lap(0.05, 0), 11.02, 11.95, 0.05); front.rect(stone, ...lap(0.05, 0), FL, 1.74, 0.05) }
  }
  // Entablature: discs, dentils, a dark line and the deep stone cornice with its painted edge.
  cornice(FX, YJ, Y0, D ? [[FW, 0], [FW + 0.02, 0.12], [13.45, 0.14], [13.46, 0.06], [13.85, 0.06], [13.86, 0.2], [13.95, 0.22], [13.96, 0.14], [14.05, 0.14], [14.07, 0.6], [14.12, 0.68], [14.32, 0.74], [14.36, 0.84], [14.75, 0.88]] : [[FW, 0.02], [13.95, 0.16], [14.07, 0.6], [14.36, 0.84], [14.75, 0.88]])
  const SIDES: [Wall, number, number][] = [[front, 23, 0.35], [fCanal, 7, 0.55], [fCourt, 7, 0.55]]
  for (const [w, n, e] of SIDES) {
    for (let i = 0; i < n; i++) { const u = e + ((w.L - 2 * e) * i) / (n - 1), q = D ? 10 : 6; w.poly(stone, arc(u, 13.02, 0.17, 0, 360, q).slice(0, q), 0.13) }
    if (!D) { w.rect(brown, 0, w.L, 14.45, 14.66, 0.92); continue }
    for (let u = 0.1; u < w.L - 0.1; u += 0.34) w.box(stone, u, u + 0.19, 13.5, 13.84, 0.06, 0.17)
    w.rect(slate, -0.12, w.L + 0.12, 13.96, 14.05, 0.17); w.rect(ochre, 0.05, w.L - 0.05, 12.72, 12.75, 0.13)
    const m = Math.round((w.L + 1.4) / 0.55); for (let i = 0; i < m; i++) { const u = (w === front ? -0.7 : w === fCanal ? 0 : -0.7) + ((w.L + (w === front ? 1.4 : 0.7)) * i) / m; w.poly(i % 2 ? brown : slate, [[u + 0.06, 14.44], [u + 0.46, 14.44], [u + 0.36, 14.64], [u + 0.16, 14.64]], 0.9) }
  }

  // The front steps, running round both ends.
  {
    // The street falls towards the canal, so the last steps run out half-way along.
    const n = D ? 10 : 5, q = D ? 1 : 2, drop = 0.17 * q
    for (let k = 0; k < n; k++) {
      const o = 0.75 + k * 0.3 * q, e = 17.3 + k * 0.2 * q, r = rectRing(-e, Y0 - o, k * q < 8 ? e : k * q < 9 ? -4 : -9, Y0), z = FL - k * drop, b = k === n - 1 || k * q > 5 ? -FOOT : z - drop
      const [a, c, d, f] = r
      for (const [g, h] of [[a, c], [c, d], [f, a]]) face(stone, [[g[0], g[1], b], [h[0], h[1], b], [h[0], h[1], z], [g[0], g[1], z]], [h[1] - g[1], g[0] - h[0], 0])
      stone.cap(up(r, z), true)
    }
  }

  // ================================================================ roof
  const RX = 14.4, RF = -29.4, RB = 29.4, RZ = 15.3, CE = 13.45
  {
    const e = 0.62, we: XY[] = [[WX + e, YJ], [WX + e, Y1 + e], [-WX - e, Y1 + e], [-WX - e, YJ]]
    face(slate, [[we[0][0], YJ, 13.52], [we[1][0], we[1][1], 13.52], [RX, RB, RZ], [RX, YJ, RZ]], [1, 0, 2]); face(slate, [[we[3][0], YJ, 13.52], [we[2][0], we[2][1], 13.52], [-RX, RB, RZ], [-RX, YJ, RZ]], [-1, 0, 2])
    face(slate, [[we[1][0], we[1][1], 13.52], [we[2][0], we[2][1], 13.52], [-RX, RB, RZ], [RX, RB, RZ]], [0, 1, 2])
    const f = FX + 0.88, y0 = Y0 - 0.88, y1 = YJ
    face(slate, [[-f, y0, 14.75], [f, y0, 14.75], [RX, RF, RZ], [-RX, RF, RZ]], [0, -1, 3])
    for (const s of [-1, 1]) {
      face(slate, [[s * f, y0, 14.75], [s * f, y1, 14.75], [s * RX, y1, RZ], [s * RX, RF, RZ]], [s, 0, 3])
      // Its end over the wings; outside the wall the cornice closes itself.
      const zf = 14.75 + ((RZ - 14.75) * (f - FX)) / (f - RX)
      face(stone, [[s * FX, y1, zf], [s * RX, y1, RZ], [s * RX, y1, 13.4], [s * FX, y1, 13.4]], [0, 1, 0]); face(stone, [[s * FX, y1, zf], [s * FX, y1, 14.75], [s * f, y1, 14.75]], [0, 1, 0])
    }
    const o: V3[] = up(rectRing(-RX, RF, RX, RB), RZ), c: V3[] = up(rectRing(-CX, C0, CX, C1), CE)
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; face(slate, [o[i], o[j], c[j], c[i]], [0, 0, 1]) }
    if (D) {
      // Standing seams: thin ridges, and a few vents and chimneys seen from above.
      const rib = (a: V3, b: V3) => { const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy), n: XY = [(-dy / l) * 0.05, (dx / l) * 0.05]; for (const s of [-1, 1]) face(slate, [[a[0] + s * n[0], a[1] + s * n[1], a[2]], [b[0] + s * n[0], b[1] + s * n[1], b[2]], [b[0], b[1], b[2] + 0.07], [a[0], a[1], a[2] + 0.07]], [s * n[0], s * n[1], 0.05]) }
      for (const s of [-1, 1]) for (let y = -19; y < 29; y += 1.6) rib([s * (WX + e), y, 13.52], [s * RX, y, RZ])
      for (const s of [-1, 1]) for (let y = C0 + 0.8; y < C1; y += 1.6) rib([s * CX, y, CE], [s * RX, y, RZ])
      for (let x = -13.6; x < 14; x += 1.6) { rib([x, Y1 + e, 13.52], [x, RB, RZ]); if (Math.abs(x) < CX) { rib([x, C1, CE], [x, RB, RZ]); rib([x, C0, CE], [x, RF, RZ]) } }
      for (const s of [-1, 1]) for (const y of [20.5, 9, -2, -12]) { const x = s * 11, z = CE + ((RZ - CE) * (11 - CX)) / (RX - CX); stone.loft([up(rectRing(x - 0.35, y - 0.35, x + 0.35, y + 0.35), z - 0.2), up(rectRing(x - 0.35, y - 0.35, x + 0.35, y + 0.35), z + 0.6)]); slate.cap(up(rectRing(x - 0.35, y - 0.35, x + 0.35, y + 0.35), z + 0.6), true) }
      for (const x of [-8.5, -2.9, 2.9, 8.5]) { const y = 23.5, z = CE + ((RZ - CE) * (y - C1)) / (RB - C1), r = rectRing(x - 0.4, y - 0.3, x + 0.4, y + 0.3); stone.loft([up(r, z - 0.2), up(r, z + 0.75)]); slate.cap(up(r, z + 0.75), true) }
    }
  }

  // ================================================================ courtyard
  {
    const cw = new Wall([-CX, C0], [-CX, C1]), cn = new Wall([-CX, C1], [CX, C1]), ce = new Wall([CX, C1], [CX, C0]), cs = new Wall([CX, C0], [-CX, C0])
    for (const w of [cw, cn, ce, cs]) {
      w.rect(ochre, 0, w.L, w === cn ? 8.45 : FC, 13.3)
      if (w === cn) w.rect(slate, 0, w.L, FC, 8.45)
      if (D) { w.box(stone, 0, w.L, 12.85, 13.1, 0, 0.12); w.box(stone, 0, w.L, 13.25, CE, 0, 0.2); if (w !== cn) w.box(stone, 0, w.L, 8.1, 8.45, 0, 0.15); else for (const s of [0, w.L / 2 + 3.4]) line(w, s, s + w.L / 2 - 3.4, 8.4) } else { w.rect(stone, 0, w.L, 12.85, 13.1, 0.05); if (w !== cn) w.rect(stone, 0, w.L, 8.1, 8.45, 0.05) }
      if (!D) { w.rect(stone, 0, w.L, 13.25, CE, 0.05); face(stone, [w.at(0, CE, 0), w.at(w.L, CE, 0), w.at(w.L, CE, 0.05), w.at(0, CE, 0.05)], [0, 0, 1]) }
    }
    const bay = (w: Wall, u: number) => {
      w.poly(slate, [[u - 1.85, FC], [u + 1.85, FC], [u + 1.65, 7.4], [u - 1.65, 7.4]], O)
      surround(stone, w, u, { eo: 2.08, bw: 0.34, top: 7.95, ear: 7.25, z0: FC, lt: 1.84, lb: 2.0 })
      light(w, u, 0.92, 5.95, 7.15, 4, 2, 2 * O)
      w.rect(green, u - 0.98, u + 0.98, FC + 0.15, 5.45, 2 * O)
      if (D) { w.rect(slate, u - 0.03, u + 0.03, FC + 0.15, 5.4, 0.09); for (const s of [-0.48, 0.48]) for (const [a, b] of [[4.0, 5.1], [2.7, 3.75]]) w.rect(win, u + s - 0.2, u + s + 0.2, a, b, 0.09) }
      surround(stone, w, u, { eo: 1.84, bw: 0.32, top: 12.6, ear: 11.7, z0: 8.45, lt: 1.6, lb: 1.72 })
      light(w, u, 0.94, 9.7, 11.55, 4, 3)
      w.rect(slate, u - 1.1, u + 1.1, 8.5, 9.4, O)
      if (D) for (const [a, b, t] of [[-0.85, -0.1, 0.62], [0.05, 0.9, 0.5]]) w.poly(ochre, [[u + a, 8.6], [u + b, 8.6], [u + b - 0.12, 8.6 + t], [u + a + 0.25, 8.6 + t + 0.1]], 2 * O); else w.poly(ochre, [[u - 0.8, 8.6], [u + 0.8, 8.6], [u + 0.5, 9.2], [u - 0.4, 9.25]], 2 * O)
    }
    for (const w of [cw, ce]) for (let i = 0; i < 6; i++) bay(w, w.uy(14.2 - i * 5.2))
    for (const x of [-4.75, 0, 4.75]) bay(cs, cs.ux(x))
    // The end wall: one tall door and window in a double white frame, palms painted beside.
    const u = cn.L / 2
    surround(stone, cn, u, { eo: 3.38, bw: 0.4, top: 12.75, ear: 11.6, z0: FC, lt: 3.0, lb: 3.36 })
    cn.poly(ochre, [[u - 2.96, FC], [u + 2.96, FC], [u + 2.6, 12.3], [u - 2.6, 12.3]], O)
    put(stone, cn, [[u - 2.7, FC], [u - 1.7, FC], [u - 1.7, 11.6], [u - 2.35, 11.6]], 0.12); put(stone, cn, [[u + 1.7, FC], [u + 2.7, FC], [u + 2.35, 11.6], [u + 1.7, 11.6]], 0.12); put(stone, cn, rc(u - 2.5, u + 2.5, 11.6, 12.3), 0.12)
    cn.rect(green, u - 1.7, u + 1.7, FC, 11.6, 2 * O); light(cn, u, 1.42, 8.75, 11.25, 5, 4, 0.09)
    if (D) { cn.rect(slate, u - 0.03, u + 0.03, FC, 7.4, 0.09); cn.box(green, u - 1.7, u + 1.7, 7.45, 8.4, 0.06, 0.12); for (const s of [-0.75, 0.75]) for (const [a, b] of [[5.6, 7.0], [3.3, 5.0]]) cn.rect(win, u + s - 0.24, u + s + 0.24, a, b, 0.09) } else for (const s of [-0.75, 0.75]) cn.rect(win, u + s - 0.24, u + s + 0.24, 3.4, 6.9, 0.15)
    for (const s of [-1, 1]) {
      const x = u + s * 5.2
      cn.poly(green, [[x + s * 0.2 - 0.1, FC + 0.3], [x + s * 0.2 + 0.1, FC + 0.3], [x + 0.08, 10.6], [x - 0.08, 10.6]], 2 * O)
      const fan = (p: Part, cx: number, cz: number, r: number, n: number, d: number) => { for (let i = 0; i < n; i++) { const a = ((-25 + (230 * i) / (n - 1)) * Math.PI) / 180, C = Math.cos(a), S = Math.sin(a), h = r * 0.13; cn.poly(p, [[cx, cz], [cx + C * r * 0.6 - S * h, cz + S * r * 0.6 + C * h], [cx + C * r, cz + S * r - 0.1 * r], [cx + C * r * 0.6 + S * h, cz + S * r * 0.6 - C * h]], d) } }
      fan(green, x, 10.7, 1.5, D ? 11 : 5, 2 * O)
      fan(ochre, x - s * 0.9, 3.6, 1.0, D ? 7 : 3, 3 * O); if (D) fan(ochre, x + s * 0.7, 4.7, 0.95, 7, 0.12)
    }
    // Floor: dark paving, two light lanes, and the sculptor's planted grave.
    const F = (p: Part, x0: number, y0: number, x1: number, y1: number, z: number) => p.cap(up(rectRing(x0, y0, x1, y1), z), true)
    F(slate, -CX, C0, CX, C1, FC)
    // The base is closed at y = 0, in squares. The fine ones lie over the false hole
    // in the terrain, so that both models find its floor and stand at one height.
    const G = (x0: number, y0: number, x1: number, y1: number, nx: number, ny: number) => { for (let i = 0; i < nx; i++) for (let k = 0; k < ny; k++) { const a = (x1 - x0) / nx, b = (y1 - y0) / ny; slate.cap(up(rectRing(x0 + i * a, y0 + k * b, x0 + (i + 1) * a, y0 + (k + 1) * b), -FOOT), false) } }
    G(-1, 26.7, 6, Y1, 7, 7)
    if (D) { G(-WX, Y0, WX, 26.7, 9, 15); G(-WX, 26.7, -1, Y1, 4, 2); G(6, 26.7, WX, Y1, 3, 2) } else G(-CX, C0, CX, C1, 1, 1)
    for (const w of [cw, cn, ce, cs]) w.rect(stone, 0, w.L, -FOOT, FC, -0.01)
    for (const s of [-1, 1]) F(stone, Math.min(s * 2.1, s * 4.9), C0 + 3, Math.max(s * 2.1, s * 4.9), C1 - 0.4, FC + 0.05)
    F(stone, -2.1, C1 - 2.4, 2.1, C1 - 0.4, FC + 0.05); F(stone, -2.1, C0 + 3, 2.1, C0 + 5, FC + 0.05)
    const g = rectRing(-0.95, -0.6, 0.95, 2.0); slate.loft([up(g, FC), up(g, FC + 0.4)]); slate.cap(up(g, FC + 0.4), true); profile(green, rectRing(-0.85, -0.5, 0.85, 1.9), [[FC + 0.4, 0], [FC + 0.75, -0.05], [FC + 0.95, -0.35]], true)
  }

  // ================================================================ the quadriga
  {
    const QY = -32.95, B = 16.0, K = 1.12
    const a = rectRing(-3.7, Y0 - 0.8, 3.7, -30.2), b = rectRing(-2.45, Y0 - 0.65, 2.45, -30.6)
    stone.loft([up(a, 14.6), up(a, 14.95)]); stone.cap(up(a, 14.95), true)
    if (D) profile(stone, b, [[14.95, 0.08], [15.1, 0], [15.55, 0], [15.6, 0.1], [B, 0.12]], true); else { stone.loft([up(b, 14.95), up(b, B)]); stone.cap(up(b, B), true) }
    const N = D ? 6 : 4
    /** A limb or body between two or more stations: centre, half width, half height, in the horse's own frame. */
    function horse(x: number, y: number, turn: number, lift: number) {
      const c = Math.cos(turn), s = Math.sin(turn)
      const T = (sx: number, f: number, z: number): V3 => [x + (sx * c + f * s) * K, y + (sx * s - f * c) * K, B + z * K] // f runs forward (-y)
      const tube = (st: number[][], n = N) => {
        const rings = st.map(([sx, f, z, hw, hh, tilt]) => Array.from({ length: n }, (_, i) => { const t = ((i + 0.5) * 2 * Math.PI) / n; return T(sx + hw * Math.cos(t), f + Math.sin(t) * hh * Math.sin(tilt), z + Math.sin(t) * hh * Math.cos(tilt)) }))
        const mid = rings.map((r) => r.reduce((q, p) => [q[0] + p[0] / n, q[1] + p[1] / n, q[2] + p[2] / n] as V3, [0, 0, 0] as V3))
        for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < n; i++) { const j = (i + 1) % n, o: V3 = [0, 1, 2].map((q) => rings[k][i][q] + rings[k][j][q] - 2 * mid[k][q]) as V3; face(green, [rings[k][i], rings[k][j], rings[k + 1][j]], o); face(green, [rings[k][i], rings[k + 1][j], rings[k + 1][i]], o) }
        const e = rings.length - 1, v = (p: V3, q: V3): V3 => [p[0] - q[0], p[1] - q[1], p[2] - q[2]]
        face(green, rings[0], v(mid[0], mid[1])); face(green, rings[e], v(mid[e], mid[e - 1]))
      }
      const h = lift
      // Rump, barrel, chest; neck and head; legs, the front pair raised.
      tube([[0, -0.75, 1.02, 0.2, 0.24, 0], [0, -0.45, 1.05, 0.29, 0.31, 0], [0, 0.15, 1.12 + h * 0.5, 0.27, 0.29, 0], [0, 0.55, 1.22 + h, 0.25, 0.33, 0.3], [0, 0.72, 1.26 + h, 0.14, 0.2, 0.3]], D ? 8 : 4)
      tube([[0, 0.45, 1.3 + h, 0.18, 0.34, 0.7], [0, 0.66, 1.62 + h, 0.14, 0.28, 1.0], [0, 0.76, 1.85 + h, 0.11, 0.2, 1.1]])
      tube([[0, 0.62, 1.9 + h, 0.11, 0.16, 0], [0, 0.9, 1.78 + h, 0.1, 0.15, 0.4], [0, 1.12, 1.53 + h, 0.065, 0.09, 0.6]])
      for (const k of [-1, 1]) {
        tube([[k * 0.17, -0.55, 0.95, 0.1, 0.2, 1.4], [k * 0.17, -0.72, 0.5, 0.06, 0.09, 1.4], [k * 0.17, -0.62, 0, 0.06, 0.08, 1.4]], 4)
        const p = k > 0 ? 0.18 : 0
        tube([[k * 0.16, 0.55, 1.05 + h, 0.085, 0.14, 1.2], [k * 0.17, 0.95 + p, 0.95 + h + p * 0.6, 0.055, 0.08, 0.4], [k * 0.17, 0.98 + p, 0.5 + h * 0.6, 0.05, 0.06, 1.4]], 4)
        if (D) tube([[k * 0.06, 0.64, 2.0 + h, 0.03, 0.04, 0], [k * 0.07, 0.62, 2.14 + h, 0.005, 0.005, 0]], 3)
      }
      if (D) tube([[0, -0.75, 1.1, 0.05, 0.05, 0.2], [0, -0.95, 0.85, 0.07, 0.08, 1], [0, -0.92, 0.35, 0.03, 0.05, 1.4]], 4)
    }
    horse(-1.62, QY - 0.1, -0.42, 0.12); horse(-0.6, QY - 0.2, -0.1, 0); horse(0.6, QY - 0.2, 0.1, 0); horse(1.62, QY - 0.1, 0.42, 0.12)
    // The goddess in her chariot, wings half spread.
    const vy = QY + 1.15, n = D ? 8 : 5
    turned(green, 0, vy, D ? [[B + 0.35, 0.42], [B + 0.95, 0.36], [B + 1.5, 0.26], [B + 1.7, 0.24], [B + 2.05, 0.31], [B + 2.3, 0.28], [B + 2.42, 0.11], [B + 2.5, 0.09], [B + 2.58, 0.15], [B + 2.75, 0.18], [B + 2.92, 0.11], [B + 2.96, 0]] : [[B + 0.35, 0.42], [B + 1.6, 0.24], [B + 2.15, 0.31], [B + 2.42, 0.1], [B + 2.7, 0.18], [B + 2.96, 0]], n)
    for (const s of [-1, 1]) {
      const W: V3[][] = [[[s * 0.12, vy + 0.2, B + 2.2], [s * 0.6, vy + 0.45, B + 2.62], [s * 0.7, vy + 0.5, B + 1.75], [s * 0.2, vy + 0.25, B + 1.5]], [[s * 0.6, vy + 0.45, B + 2.62], [s * 1.3, vy + 0.85, B + 2.72], [s * 1.1, vy + 0.75, B + 2.15], [s * 0.7, vy + 0.5, B + 1.75]]]
      for (const q of W) { face(green, q, [0, -1, 0]); face(green, q.map(([x, y, z]) => [x, y + 0.06, z] as V3), [0, 1, 0]); face(green, [q[0], q[1], [q[1][0], q[1][1] + 0.06, q[1][2]], [q[0][0], q[0][1] + 0.06, q[0][2]]], [0, 0, 1]) }
      if (D) { // arms towards the reins
        const L = new Wall([s * 0.26, vy - 0.05], [s * 0.3, vy - 0.55]); L.box(green, 0, 0.5, B + 1.75, B + 1.87, -0.05, 0.05); face(green, [L.at(0, B + 1.75, -0.05), L.at(0.5, B + 1.75, -0.05), L.at(0.5, B + 1.87, -0.05), L.at(0, B + 1.87, -0.05)], [-L.n[0], -L.n[1], 0]); L.box(green, -0.1, 0.05, B + 1.75, B + 2.2, -0.06, 0.06)
        for (const x of [0.6, 1.95]) { const A: V3 = [s * 0.3, vy - 0.55, B + 1.8], E: V3 = [s * x, QY - (x > 1 ? 1.1 : 1.3), B + 1.95]; for (const d of [0, 1]) face(green, [A, [A[0], A[1], A[2] + 0.05], [E[0], E[1], E[2] + 0.05], E], [d ? 1 : -1, 0, 0]) }
        for (let k = 0; k < 10; k++) { const a0 = (k * Math.PI) / 5, a1 = ((k + 1) * Math.PI) / 5, q = (a: number): V3 => [s * 0.62, vy + 0.15 + 0.42 * Math.cos(a), B + 0.44 + 0.42 * Math.sin(a)]; for (const d of [-1, 1]) face(green, [[s * 0.62, vy + 0.15, B + 0.44], q(a0), q(a1)], [d, 0, 0]) }
      }
    }
    const c = rectRing(-0.5, vy - 0.45, 0.5, vy + 0.4); green.loft([up(c, B + 0.3), up(c, B + (D ? 0.85 : 0.8))]); green.cap(up(c, B + 0.8), true); if (!D) { const k = rectRing(-0.55, vy - 0.1, 0.55, vy + 0.4); green.loft([up(k, B), up(k, B + 0.3)]) } else { const k = rectRing(-0.08, QY - 0.6, 0.08, vy); green.loft([up(k, B + 0.5), up(k, B + 0.6)]); green.cap(up(k, B + 0.6), true) }
  }
  for (const p of [ochre, stone, slate, win, green, brown]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += FOOT

  ship('Thorvaldsens Museum', D ? 'copenhagen-thorvaldsens-museum.detail' : 'copenhagen-thorvaldsens-museum', [
    { part: ochre, material: finish('thorvaldsen-ochre', 0xd6a259) },
    { part: stone, material: PALETTE.stone },
    { part: slate, material: finish('thorvaldsen-slate', 0x6b7474) },
    { part: win, material: PALETTE.window },
    { part: green, material: finish('thorvaldsen-green', 0x7da187) },
    { part: brown, material: finish('thorvaldsen-red-brown', 0x6f4c46) },
  ], { bearing: 56.9, osm: 'relation/2351676', height: 20 }, D ? 40000 : 8000, D ? 1_500_000 : 250_000)
}

if (import.meta.main) { build(false); build(true) }
