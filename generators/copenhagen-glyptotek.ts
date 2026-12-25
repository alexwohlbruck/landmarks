/**
 * Ny Carlsberg Glyptotek — procedural, CC0-1.0, no textures. Writes the low
 * model and the detail model. bun generators/copenhagen-glyptotek.ts
 *
 * Two buildings joined by links above ground, so one model: Vilhelm Dahlerup's
 * of 1897 to the boulevard, a red brick front with six blind arches between
 * paired granite columns, two tall gallery wings and the winter garden's glass
 * roof and copper dome (1906); and Hack Kampmann's of 1906 behind it, brick
 * panels on a granite base, four copper cupolas and a temple front under a
 * stepped granite pyramid. Henning Larsen's roof terrace fills its east court.
 *
 * Map frame: x = model east, y = model north, z up, metres. Placed at bearing
 * 41.4: +y is the front to the boulevard, -x Tietgensgade, +x Niels Brocks
 * Gade. Anchor 12.5717657, 55.6725342. The wall, turning and shipping helpers
 * come from copenhagen-rosenborg.ts.
 *
 * Evidence
 * - OSM relation/1322262: the plan and its open courts. Four building:parts lie
 *   inside it, all without heights: way/1117781795, 1117781797, 1117781801 and
 *   1117781811, the parts of the building in the east court.
 * - Photos, all Wikimedia Commons, all EVIDENCE:
 *   - Dietmar Rabich, "Kopenhagen (DK), Ny-Carlsberg-Glyptotek -- 2017 -- 1466.jpg", CC BY-SA 4.0 — the front, straight on
 *     https://commons.wikimedia.org/wiki/File:Kopenhagen_(DK),_Ny-Carlsberg-Glyptotek_--_2017_--_1466.jpg
 *   - Daderot, "Front facade - Ny Carlsberg Glyptotek - Copenhagen - DSC09556.JPG", CC0 — the front from the square
 *     https://commons.wikimedia.org/wiki/File:Front_facade_-_Ny_Carlsberg_Glyptotek_-_Copenhagen_-_DSC09556.JPG
 *   - Christian Bickel, "Kbh Ny Carlsberg Glyptotek 1.jpg", CC BY-SA 2.0 de — the front and the Niels Brocks Gade side
 *     https://commons.wikimedia.org/wiki/File:Kbh_Ny_Carlsberg_Glyptotek_1.jpg
 *   - Christian Bickel, "Kbh Ny Carlsberg Glyptotek 2.jpg", CC BY-SA 2.0 de — the Niels Brocks Gade side with both buildings
 *     https://commons.wikimedia.org/wiki/File:Kbh_Ny_Carlsberg_Glyptotek_2.jpg
 *   - giggel, "Kopenhagen - Glyptoteket - Kultur- und Kunstmuseum - panoramio.jpg", CC BY 3.0 — the Tietgensgade side, closer
 *     https://commons.wikimedia.org/wiki/File:Kopenhagen_-_Glyptoteket_-_Kultur-_und_Kunstmuseum_-_panoramio.jpg
 *   - Bjoertvedt, "Copenhagen Ny Carlsberg Glyptotek IMG 5432.jpg", CC BY-SA 3.0 — the Tietgensgade side
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Ny_Carlsberg_Glyptotek_IMG_5432.jpg
 *   - Schaer Chris from Brittnau, Schweiz, "Hack Kampmann - Ny Carlsberg Glyptotek.jpg", CC BY-SA 2.0 — the rear temple front from the garden
 *     https://commons.wikimedia.org/wiki/File:Hack_Kampmann_-_Ny_Carlsberg_Glyptotek.jpg
 *   - Fred Romero from Paris, France, "København - Ny Carlsberg Glyptotek (30882624352).jpg", CC BY 2.0 — the rear front, west half
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_-_Ny_Carlsberg_Glyptotek_(30882624352).jpg
 *   - Fred Romero from Paris, France, "København - Ny Carlsberg Glyptotek (30999204455).jpg", CC BY 2.0 — a corner of the rear building
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_-_Ny_Carlsberg_Glyptotek_(30999204455).jpg
 *   - Marie Thérèse Hébert & Jean Robert Thibault fr, "Danemark, Copenhague, une partie du toit du Ny Carlsberg Glyptotek (32347482174).jpg", CC BY-SA 2.0 — the stepped pyramid from the roof
 *     https://commons.wikimedia.org/wiki/File:Danemark,_Copenhague,_une_partie_du_toit_du_Ny_Carlsberg_Glyptotek_(32347482174).jpg
 *   - kallerna, "Ny Carlsberg Glyptotek dome roof.jpg", CC BY-SA 4.0 — the roofs from the terrace
 *     https://commons.wikimedia.org/wiki/File:Ny_Carlsberg_Glyptotek_dome_roof.jpg
 *   - Francesco Bini, "Ny Carlsberg Glyptotek, terrazza, veduta sul tetto con 02.jpg", CC BY-SA 4.0 — the glass roof and dome from the terrace
 *     https://commons.wikimedia.org/wiki/File:Ny_Carlsberg_Glyptotek,_terrazza,_veduta_sul_tetto_con_02.jpg
 *   - Francesco Bini, "Ny Carlsberg Glyptotek, terrazza, veduta sul tetto con cupola 01.jpg", CC BY-SA 4.0 — the roofs from the terrace, wider
 *     https://commons.wikimedia.org/wiki/File:Ny_Carlsberg_Glyptotek,_terrazza,_veduta_sul_tetto_con_cupola_01.jpg
 *   - Joseolgon, "Ny Carlsberg Glyptotek dome.jpg", CC BY-SA 4.0 — the dome, close
 *     https://commons.wikimedia.org/wiki/File:Ny_Carlsberg_Glyptotek_dome.jpg
 *   - FrDr, "Ny Carlsberg Glyptotek 17.jpg", CC BY-SA 4.0 — the roofs towards the west
 *     https://commons.wikimedia.org/wiki/File:Ny_Carlsberg_Glyptotek_17.jpg
 *   - Niels Rydahl Jensen, "Tivoli taarn 06.jpg", CC BY-SA 3.0 — the 1897 building from the tower in Tivoli
 *     https://commons.wikimedia.org/wiki/File:Tivoli_taarn_06.jpg
 *   - bynyalcin, "København V, København, Denmark - panoramio (63).jpg", CC BY 3.0 — the front at night
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_V,_K%C3%B8benhavn,_Denmark_-_panoramio_(63).jpg
 *
 * Measured: cameras of ten of these photos were solved together against the
 * OSM corners. They give the bays, columns, arches, attics, wing roofs, dome
 * and its platform, rear bays, temple and pyramid to about 0.3 m. Heights over
 * the street: front cornice 9.4, attic 15.7, wing walls 14, dome cornice 22,
 * lantern 31, finial 37.8, pyramid 23.7. No published height was used.
 *
 * Estimated: the long side fronts of the rear building repeat the bays of its
 * garden front (photos show them only at a steep angle); the skylights on the
 * rear roofs are placed from oblique views and squared up; the terrace's height
 * and stepped roof light; the low links between the two buildings.
 *
 * Simplified: reliefs, statues and capitals as plain shapes, the terracotta
 * panels as a lattice of lines, the inscription tablet left blank, one brick
 * colour for both buildings though the rear one is darker.
 * Plain because no photo shows them: the walls of the courts and links.
 *
 * Night: amber light on the brick bays of the front, the portal darker, as in
 * the night photo. The lit windows elsewhere are the map's usual glow.
 *
 * Left out: the bronzes on their own plinths before the front, on the lawns and
 * in the garden, benches, banners and lamp posts. The ground lies about a metre
 * over the lowest point under the plan, so the walls run down to it (FOOT).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, Wall, arc, arched, face, ngon, prism, rectRing, ship, turned, up } from './copenhagen-rosenborg'

/** The ground stands about this much over the lowest point under the plan; the walls run down to it. */
const FOOT = 1.02

function build(detail: boolean) {
  const brick = new Part(), stone = new Part(), granite = new Part(), copper = new Part(), lead = new Part(), win = new Part()
  const D = detail, Q = D ? 12 : 6
  const AX = 8.6, KX = 8.9 // axes of the two buildings

  // ---------------------------------------------------------------- shared pieces
  /** A block seen from the front and the sides, with a top where asked. */
  function tab(p: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d: number, d0 = 0, top = false) {
    w.rect(p, u0, u1, z0, z1, d)
    for (const [u, q] of [[u0, -1], [u1, 1]]) face(p, [w.at(u, z0, d0), w.at(u, z1, d0), w.at(u, z1, d), w.at(u, z0, d)], [w.t[0] * q, w.t[1] * q, 0])
    if (top) face(p, [w.at(u0, z1, d0), w.at(u1, z1, d0), w.at(u1, z1, d), w.at(u0, z1, d)], [0, 0, 1])
  }
  /** A block with its back, for crests that stand free over a roof; its foot, on the roof, is left open. */
  function block(p: Part, w: Wall, pts: XY[], d0: number, d1: number) {
    w.poly(p, pts, d1); back(p, w, pts, d0)
    const low = Math.min(...pts.map((q) => q[1])) + 1e-6, um = pts.reduce((t, q) => t + q[0], 0) / pts.length, zm = pts.reduce((t, q) => t + q[1], 0) / pts.length
    pts.forEach((q, i) => {
      const r = pts[(i + 1) % pts.length], g = (q[0] + r[0]) / 2 - um, h = (q[1] + r[1]) / 2 - zm
      if (q[1] > low || r[1] > low) face(p, [w.at(...q, d0), w.at(...r, d0), w.at(...r, d1), w.at(...q, d1)], [w.t[0] * g, w.t[1] * g, h])
    })
  }
  function back(p: Part, w: Wall, pts: XY[], d: number) { face(p, pts.map(([u, zz]) => w.at(u, zz, d)), [-w.n[0], -w.n[1], 0]) }
  function archRing(p: Part, w: Wall, u: number, z: number, r0: number, r1: number, d: number, n = Q) {
    const a = arc(u, z, r1, 0, 180, n), b = arc(u, z, r0, 0, 180, n)
    for (let i = 0; i < n; i++) w.poly(p, [a[i], a[i + 1], b[i + 1], b[i]], d)
  }
  /** The curved inside (`inn`) or outside of a round arch between two depths. */
  function barrel(p: Part, w: Wall, u: number, z: number, r: number, d0: number, d1: number, inn: boolean, n = Q) {
    const a = arc(u, z, r, 0, 180, n), s = inn ? -1 : 1
    for (let i = 0; i < n; i++) { const m = ((i + 0.5) * Math.PI) / n; face(p, [w.at(...a[i], d0), w.at(...a[i + 1], d0), w.at(...a[i + 1], d1), w.at(...a[i], d1)], [w.t[0] * Math.cos(m) * s, w.t[1] * Math.cos(m) * s, Math.sin(m) * s]) }
  }
  function line(p: Part, w: Wall, a: XY, b: XY, g: number, d: number) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]), x = (-(b[1] - a[1]) / l) * g, y = ((b[0] - a[0]) / l) * g
    w.poly(p, [[a[0] + x, a[1] + y], [b[0] + x, b[1] + y], [b[0] - x, b[1] - y], [a[0] - x, a[1] - y]], d)
  }
  /** A straight cornice: `prof` runs [out, z]; a and b carry it round the ends, `ends` closes the ones that meet no other (-1 the first, 1 the last, 2 both). */
  function cornice(p: Part, w: Wall, prof: XY[], a = 0, b = 0, u0 = 0, u1 = w.L, ends = 0) {
    const foot = Math.min(...prof.map((q) => q[0])), sec: XY[] = [[foot, prof[prof.length - 1][1]], [foot, prof[0][1]], ...prof]
    if (ends === -1 || ends === 2) face(p, sec.map(([d, zz]) => w.at(u0 - a * d, zz, d)), [-w.t[0], -w.t[1], 0])
    if (ends === 1 || ends === 2) face(p, sec.map(([d, zz]) => w.at(u1 + b * d, zz, d)), [w.t[0], w.t[1], 0])
    for (let k = 0; k < prof.length - 1; k++) {
      const [d0, z0] = prof[k], [d1, z1] = prof[k + 1]
      face(p, [w.at(u0 - a * d0, z0, d0), w.at(u1 + b * d0, z0, d0), w.at(u1 + b * d1, z1, d1), w.at(u0 - a * d1, z1, d1)], [w.n[0] * (z1 - z0), w.n[1] * (z1 - z0), d0 - d1])
    }
  }
  /** A tapered limb of a figure. */
  function limb(p: Part, a: V3, b: V3, r0: number, r1: number, n = 6, tip = D) {
    const d: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(...d), t: V3 = [d[0] / l, d[1] / l, d[2] / l], h: V3 = Math.abs(t[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]
    let u: V3 = [t[1] * h[2] - t[2] * h[1], t[2] * h[0] - t[0] * h[2], t[0] * h[1] - t[1] * h[0]]; const m = Math.hypot(...u); u = [u[0] / m, u[1] / m, u[2] / m]
    const v: V3 = [t[1] * u[2] - t[2] * u[1], t[2] * u[0] - t[0] * u[2], t[0] * u[1] - t[1] * u[0]]
    const prof: XY[] = D ? [[-r0 * 0.5, r0 * 0.5], [l * 0.1, r0], [l * 0.9, r1], [l + r1 * 0.6, r1 * 0.45]] : [[-r0 * 0.4, r0 * 0.8], [l + r1 * 0.4, r1 * 0.8]]
    const rings = prof.map(([s, r]) => Array.from({ length: D ? n : 4 }, (_, i) => { const q = (i / (D ? n : 4)) * 2 * Math.PI, c = r * Math.cos(q), e = r * Math.sin(q); return [0, 1, 2].map((k) => a[k] + t[k] * s + u[k] * c + v[k] * e) as V3 }))
    p.loft(rings); if (tip) face(p, rings[rings.length - 1], t)
  }
  /** Rectangular hipped or saddle skylight; pale panes in a copper frame. */
  function skylight(x0: number, x1: number, y0: number, y1: number, z: number, h: number, alongX: boolean, p = stone) {
    const m = alongX ? (y0 + y1) / 2 : (x0 + x1) / 2
    const c: V3[] = [[x0, y0, z], [x1, y0, z], [x1, y1, z], [x0, y1, z]], r: V3[] = alongX ? [[x0, m, z + h], [x1, m, z + h]] : [[m, y0, z + h], [m, y1, z + h]]
    if (alongX) { face(p, [c[0], c[1], r[1], r[0]], [0, -1, 1]); face(p, [c[2], c[3], r[0], r[1]], [0, 1, 1]); face(copper, [c[0], c[3], r[0]], [-1, 0, 0]); face(copper, [c[1], c[2], r[1]], [1, 0, 0]) }
    else { face(p, [c[0], c[3], r[1], r[0]], [-1, 0, 1]); face(p, [c[1], c[2], r[1], r[0]], [1, 0, 1]); face(copper, [c[0], c[1], r[0]], [0, -1, 0]); face(copper, [c[2], c[3], r[1]], [0, 1, 0]) }
    if (!D) return
    const L = alongX ? x1 - x0 : y1 - y0, n = Math.round(L / 1.5), hw = (alongX ? y1 - y0 : x1 - x0) / 2, k = 0.05
    for (let i = 0; i <= n; i++) for (const s of [-1, 1]) {
      const t = (i / n) * L, g = i === 0 || i === n ? 0.16 : 0.05, P = (a: number, q: number): V3 => alongX ? [x0 + t + a, m + s * hw * q, z + h * (1 - q) + k] : [m + s * hw * q, y0 + t + a, z + h * (1 - q) + k]
      face(copper, [P(-g, 0), P(g, 0), P(g, 1), P(-g, 1)], alongX ? [0, s, 1] : [s, 0, 1])
    }
    const e: V3[] = alongX ? [[x0, m - 0.25, z + h + 0.03], [x1, m - 0.25, z + h + 0.03], [x1, m + 0.25, z + h + 0.03], [x0, m + 0.25, z + h + 0.03]] : [[m - 0.25, y0, z + h + 0.03], [m + 0.25, y0, z + h + 0.03], [m + 0.25, y1, z + h + 0.03], [m - 0.25, y1, z + h + 0.03]]
    face(copper, e, [0, 0, 1])
  }
  const flat = (p: Part, x0: number, y0: number, x1: number, y1: number, z: number) => face(p, rectRing(x0, y0, x1, y1).map(([x, y]) => [x, y, z] as V3), [0, 0, 1])

  // ---------------------------------------------------------------- the front range of 1897
  const HF = 32.7, YF = 70.9, YR = 59.8, RW = -1.65 // half length, front line, back of the range, depth of the wall behind the columns
  const F = new Wall([AX + HF, YF], [AX - HF, YF]), M = HF
  const z = { plinth: 1.25, ped: 2.9, cap: 8.15, cor0: 9.05, cor: 9.4, block: 10.0 }
  const BAY = [12.06, 18.99, 26.02], COLS = [[9.59], [14.52, 16.43], [21.55, 23.48], [28.56, 30.45]], PIER: XY[] = [[7.6, 10.12], [14.0, 16.95], [21.02, 24.0], [28.05, HF]]
  /** Column on its pedestal, `u` from the wall's start. */
  function column(u: number, d: number, p: Part, r = 0.31) {
    const c = F.at(u, 0, d)
    F.rect(stone, u - 0.45, u + 0.45, z.plinth, z.ped, d + 0.45); for (const [q, e] of [[u - 0.45, -1], [u + 0.45, 1]]) face(stone, [F.at(q, z.plinth, d - 0.45), F.at(q, z.ped, d - 0.45), F.at(q, z.ped, d + 0.45), F.at(q, z.plinth, d + 0.45)], [F.t[0] * e, 0, 0])
    if (D) { tab(stone, F, u - 0.55, u + 0.55, z.ped - 0.18, z.ped, d + 0.55, d - 0.55, true); tab(stone, F, u - 0.55, u + 0.55, z.plinth, z.plinth + 0.25, d + 0.55, d - 0.55, true) }
    else face(stone, [F.at(u - 0.45, z.ped, d - 0.45), F.at(u + 0.45, z.ped, d - 0.45), F.at(u + 0.45, z.ped, d + 0.45), F.at(u - 0.45, z.ped, d + 0.45)], [0, 0, 1])
    if (D) {
      turned(stone, c[0], c[1], [[z.ped, 0.43], [z.ped + 0.12, 0.43], [z.ped + 0.3, r + 0.03], [z.ped + 0.3, r - 0.05]], 10)
      turned(p, c[0], c[1], [[z.ped + 0.3, r], [z.cap - 0.75, r - 0.04]], 10, true)
      turned(stone, c[0], c[1], [[z.cap - 0.75, r], [z.cap - 0.45, r + 0.12], [z.cap - 0.42, r + 0.03], [z.cap - 0.1, r + 0.2]], 8); prism(stone, rectRing(c[0] - 0.48, c[1] - 0.48, c[0] + 0.48, c[1] + 0.48), z.cap - 0.1, z.cap)
    } else {
      // six sides, without the one that faces the wall close behind
      const ring = (rr: number, zz: number) => up(ngon(c[0], c[1], rr, 6), zz), a = ring(r, z.ped), b = ring(r, z.cap - 0.7), e = ring(r + 0.2, z.cap)
      for (let i = 0; i < 5; i++) { const j = (i + 1) % 6; p.quad(a[i], a[j], b[j], b[i]); stone.quad(b[i], b[j], e[j], e[i]) }
      if (p === lead) face(stone, up(ngon(c[0], c[1], r + 0.2, 6), z.cap), [0, 0, 1]) }
  }
  // Plinth, granite base with its cellar windows, the brick wall behind the columns.
  // The terrace stops at the portal, which has its own floor.
  for (const [a, b] of [[0, M - 7.6], [M + 7.6, F.L]]) { F.rect(stone, a, b, 0, z.plinth, 0); face(stone, [F.at(a, z.plinth, 0), F.at(b, z.plinth, 0), F.at(b, z.plinth, RW), F.at(a, z.plinth, RW)], [0, 0, 1]) }
  for (const s of [-1, 1]) {
    const U = (a: number) => M + s * a, span = (a: number, b: number): XY => s > 0 ? [M + a, M + b] : [M - b, M - a]
    const [w0, w1] = span(7.6, 31)
    F.rect(lead, w0, w1, z.plinth, 2.7, RW); tab(stone, F, w0, w1, 2.7, 2.95, RW + 0.12, RW, true); F.rect(brick, w0, w1, 2.95, z.cor0, RW)
    for (const b of BAY) {
      const c = U(b), r1 = 2.36, r0 = 1.97
      // Archivolt, brick reveal and shell; behind it a copper half-barrel.
      archRing(stone, F, c, z.cor, r0, r1, -0.1); barrel(brick, F, c, z.cor, r0, -0.1, -1.45, true); barrel(copper, F, c, z.cor, r1, -0.1, -4.6, false)
      F.poly(brick, arc(c, z.cor, r0, 0, 180, Q), -1.45); F.poly(stone, arc(c, z.cor, 1.55, 0, 180, Q), -1.4)
      tab(stone, F, c - 2.1, c + 2.1, z.cor0, z.cor, RW + 0.45, RW, true); F.rect(stone, c - 2.1, c + 2.1, 8.15, 8.3, RW + 0.05)
      // Terracotta panel: a lattice of lozenges in a double frame.
      if (D) {
        archRing(stone, F, c, z.cor, r1 - 0.12, r1, 0.02); barrel(stone, F, c, z.cor, r1, -0.1, 0.02, false)
        for (const [h, a, b2] of [[1.9, 3.2, 7.45], [1.5, 3.6, 7.05]]) { const g = 0.045; F.rect(granite, c - h, c + h, a - g, a + g, RW + 0.035); F.rect(granite, c - h, c + h, b2 - g, b2 + g, RW + 0.035); F.rect(granite, c - h - g, c - h + g, a, b2, RW + 0.035); F.rect(granite, c + h - g, c + h + g, a, b2, RW + 0.035) }
        const w = 1.45, za = 3.65, zb = 7.0, st = 0.72
        for (let k = -4; k <= 4; k++) for (const e of [-1, 1]) { // diagonals clipped to the panel
          const at = (t: number): XY => [c + t, (za + zb) / 2 + e * t + k * st], lo = Math.max(-w, Math.min(e * (za - (za + zb) / 2 - k * st), e * (zb - (za + zb) / 2 - k * st))), hi = Math.min(w, Math.max(e * (za - (za + zb) / 2 - k * st), e * (zb - (za + zb) / 2 - k * st)))
          if (hi - lo > 0.2) line(granite, F, at(lo), at(hi), 0.022, RW + 0.035)
        }
        for (let k = 1; k < 14; k++) { const a = (k / 14) * Math.PI; line(granite, F, [c + 0.25 * Math.cos(a), z.cor + 0.25 * Math.sin(a)], [c + 1.5 * Math.cos(a), z.cor + 1.5 * Math.sin(a)], 0.02, -1.37) }
        // Scrolled crest on the crown of the arch.
        for (const q of [-0.62, -0.25, 0.25, 0.62]) { const o = arc(c + q, z.cor + r1 + 0.1 - Math.abs(q) * 0.14, 0.24, 0, 360, 8).slice(0, 8); F.poly(stone, o, 0.08); back(stone, F, o, 0.08) } block(stone, F, [[c - 0.85, z.cor + r1 - 0.2], [c + 0.85, z.cor + r1 - 0.2], [c + 0.3, z.cor + r1 + 0.38], [c - 0.3, z.cor + r1 + 0.38]], -0.3, 0.05)
      } else block(stone, F, [[c - 0.8, z.cor + r1 - 0.15], [c + 0.8, z.cor + r1 - 0.15], [c, z.cor + r1 + 0.45]], -0.3, 0)
      for (const q of [-1.1, 1.1]) F.rect(win, c + q - 0.42, c + q + 0.42, 1.35, 2.2, RW + 0.06)
    }
    PIER.forEach(([a, b], i) => {
      const [u0, u1] = span(a, b), top = i === 3
      // Entablature block over the columns, its cornice and the blocking course.
      F.rect(stone, u0, u1, z.cap, z.cor0, -0.1); face(stone, [F.at(u0, z.cap, -0.1), F.at(u1, z.cap, -0.1), F.at(u1, z.cap, RW), F.at(u0, z.cap, RW)], [0, 0, -1])
      for (const [u, e] of [[u0, -1], [u1, 1]]) if ((!top || e !== s) && (i || e === s)) face(stone, [F.at(u, z.cap, RW), F.at(u, z.block, RW), F.at(u, z.block, -0.1), F.at(u, z.cap, -0.1)], [F.t[0] * e, 0, 0])
      cornice(stone, F, D ? [[-0.1, z.cor0 - 0.1], [0.1, z.cor0 + 0.05], [0.35, z.cor0 + 0.12], [0.35, z.cor], [-0.1, z.cor + 0.04]] : [[-0.1, z.cor0], [0.35, z.cor0 + 0.1], [0.35, z.cor], [-0.1, z.cor + 0.04]], 1, 1, u0, u1, top ? -s : i ? 2 : s) // the ends in the portal and the flank are hidden
      F.rect(stone, u0, u1, z.cor, z.block, -0.1); face(stone, [F.at(u0, z.block, -0.1), F.at(u1, z.block, -0.1), F.at(u1, z.block, -1.6), F.at(u0, z.block, -1.6)], [0, 0, 1])
      const c = top ? U(29.5) : (u0 + u1) / 2
      if (D) { for (const q of [-0.6, 0.6]) { const o = arc(c + q, z.block + 0.22, 0.2, 0, 360, 8).slice(0, 8); F.poly(stone, o, -0.02); back(stone, F, o, -0.02) } block(stone, F, [[c - 0.95, z.block], [c + 0.95, z.block], [c + 0.25, z.block + 0.5], [c - 0.25, z.block + 0.5]], -0.4, -0.06); for (let k = 0; k < 7; k++) { const u = u0 + ((k + 0.5) * (u1 - u0)) / 7; tab(stone, F, u - 0.09, u + 0.09, z.cor0 - 0.05, z.cor0 + 0.1, 0.14, -0.1) } }
      else block(stone, F, [[c - 0.9, z.block], [c + 0.9, z.block], [c, z.block + 0.45]], -0.4, -0.1)
      COLS[i].forEach((u) => column(U(u), -0.62, granite))
      // Bronze lamp bracket and a bust on its shaft between each pair.
      const m = i === 0 ? U(8.55) : i === 3 ? U(29.5) : c
      tab(stone, F, m - 0.24, m + 0.24, z.plinth, 3.0, -0.75, -1.2, true)
      const p = F.at(m, 0, -0.97); if (D) { turned(lead, p[0], p[1], [[3.0, 0.16], [3.15, 0.12], [3.35, 0.3], [3.5, 0.26], [3.55, 0.11], [3.7, 0.18], [3.88, 0.15], [3.95, 0.02]], 7) } else { turned(lead, p[0], p[1], [[3.0, 0.22], [3.9, 0.12]], 4); face(lead, up(ngon(p[0], p[1], 0.12, 4), 3.9), [0, 0, 1]) }
      if (D) { archRing(lead, F, m, 6.2, 0.2, 0.3, RW + 0.12, 8); const a = arc(m, 6.2, 0.3, 180, 360, 8), b2 = arc(m, 6.2, 0.2, 180, 360, 8); for (let k = 0; k < 8; k++) F.poly(lead, [a[k], a[k + 1], b2[k + 1], b2[k]], RW + 0.12); F.box(lead, m - 0.38, m + 0.38, 5.35, 5.65, RW, RW + 0.4); F.solid(lead, [[m - 0.2, 5.35], [m, 4.3], [m + 0.2, 5.35]], RW, RW + 0.15); F.box(stone, m - 0.5, m + 0.5, 6.95, 7.05, RW, RW + 0.1) }
      else F.poly(lead, [[m - 0.35, 5.6], [m, 4.4], [m + 0.35, 5.6], [m, 6.5]], RW + 0.08)
    })
    // Rusticated corner pier, then the plain brick end between stone piers.
    const [k0, k1] = span(31, HF); F.rect(stone, k0, k1, z.plinth, z.cap, 0); const inner = s > 0 ? k0 : k1; face(stone, [F.at(inner, z.plinth, 0), F.at(inner, z.cap, 0), F.at(inner, z.cap, RW), F.at(inner, z.plinth, RW)], [-F.t[0] * s, 0, 0])
    if (D) for (let q = 1.9; q < 8; q += 0.62) F.rect(granite, k0, k1, q - 0.02, q + 0.02, 0.03)
    const X = AX - s * HF, W = s > 0 ? new Wall([X, YF], [X, YR]) : new Wall([X, YR], [X, YF])
    W.rect(brick, 0, W.L, z.plinth, z.cap, 0); W.rect(stone, 0, W.L, 0, 1.5, 0.05); W.rect(stone, 0, W.L, z.cap, z.cor0, 0.06); W.rect(stone, 0, W.L, 2.85, 3.05, 0.06)
    cornice(stone, W, [[0.06, z.cor0], [0.4, z.cor0 + 0.12], [0.4, z.cor], [0, z.cor + 0.04]], s > 0 ? 1 : 0, s > 0 ? 0 : 1, 0, W.L); W.rect(stone, 0, W.L, z.cor, z.block, 0); { const a = s > 0 ? 1.6 : 0, b = s > 0 ? W.L : W.L - 1.6; face(stone, [W.at(a, z.block, 0), W.at(b, z.block, 0), W.at(b, z.block, -0.6), W.at(a, z.block, -0.6)], [0, 0, 1]) }
    for (const [a, b] of [[69.95, YF], [68.35, 69.4], [YR, 60.45]]) { const u0 = Math.min(W.uy(a), W.uy(b)), u1 = Math.max(W.uy(a), W.uy(b)); tab(stone, W, u0, u1, 1.5, z.cap, 0.1); if (D) for (let q = 1.9; q < 8; q += 0.62) W.rect(granite, u0, u1, q - 0.02, q + 0.02, 0.13) }
    // Coved roof: copper foot, glazed middle, copper crown.
    const prof: XY[] = [[0.52, z.block], [1.1, 11.35], [2.9, 12.65], [5.0, 13.25]], xi = (d: number) => AX - s * (HF - d), pr = [copper, stone, copper]
    for (let k = 0; k < 3; k++) {
      const [d0, z0] = prof[k], [d1, z1] = prof[k + 1]
      face(pr[k], [[xi(d0), YF - 1.0 - d0, z0], [AX - s * 7, YF - 1.0 - d0, z0], [AX - s * 7, YF - 1.0 - d1, z1], [xi(d1), YF - 1.0 - d1, z1]], [0, z1 - z0, d1 - d0])
      face(pr[k], [[xi(d0), YF - 1.0 - d0, z0], [xi(d0), YR, z0], [xi(d1), YR, z1], [xi(d1), YF - 1.0 - d1, z1]], [-s * (z1 - z0), 0, d1 - d0])
    }
    face(stone, [[xi(2.6), YF - 1.62, 10.62], [AX - s * 7.7, YF - 1.62, 10.62], [AX - s * 7.7, YF - 2.1, 11.42], [xi(2.6), YF - 2.1, 11.42]], [0, 1, 0.6])
    if (D) {
      for (let x = 8.6; x < 27; x += 1.55) { const a = AX - s * x; face(copper, [[a - 0.05, YF - 2.1, 11.4], [a + 0.05, YF - 2.1, 11.4], [a + 0.05, YF - 3.9, 12.7], [a - 0.05, YF - 3.9, 12.7]], [0, 1, 1]) }
      for (let y = 60.6; y < 67; y += 1.3) face(copper, [[xi(1.05), y - 0.05, 11.39], [xi(1.05), y + 0.05, 11.39], [xi(2.88), y + 0.05, 12.7], [xi(2.88), y - 0.05, 12.7]], [-s, 0, 1])
    }
    face(copper, [[xi(5), YF - 6, 13.25], [AX - s * 7, YF - 6, 13.25], [AX - s * 7, YF - 7, 13.25], [xi(5), YF - 7, 13.25]], [0, 0, 1])
    // Down to the skylit galleries behind.
    const gx0 = AX - s * (s > 0 ? 21.4 : 22.2), gx1 = AX - s * 4.75
    face(copper, [[xi(5), YF - 7, 13.25], [gx1, YF - 7, 13.25], [gx1, YR, 11.6], [xi(5), YR, 11.6]], [0, -1, 2]); face(copper, [[xi(5), YR, 11.6], [xi(5), YR, 13.25], [xi(5), YF - 7, 13.25]], [s, 0, 0])
    flat(lead, Math.min(gx0, gx1), 48.2, Math.max(gx0, gx1), YF - 7, 11.6)
    const a = AX - s * 18, b = AX - s * 8.2; skylight(Math.min(a, b), Math.max(a, b), 50, 57.4, 11.6, 1.7, true); if (D) skylight(Math.min(a, b) + 2, Math.max(a, b) - 1, 58.4, 61.8, 11.6, 1.2, true)
  }

  // ---------------------------------------------------------------- the portal
  {
    const B = new Wall([AX + 7.6, 71.05], [AX - 7.6, 71.05]), m = 7.6, C = 3.75, back = -1.7
    for (const s of [-1, 1]) {
      const [a, b] = s < 0 ? [0, m - C] : [m + C, 2 * m]
      B.rect(stone, a, b, 0, z.cor0); const e = s < 0 ? b : a
      face(stone, [B.at(e, 0, 0), B.at(e, z.cor0, 0), B.at(e, z.cor0, back), B.at(e, 0, back)], [-B.t[0] * s, 0, 0])
      const o = s < 0 ? 0 : 2 * m; face(stone, [B.at(o, 0, 0), B.at(o, 13.3, 0), B.at(o, 13.3, -7.5), B.at(o, 0, -7.5)], [B.t[0] * s, 0, 0])
      // Niche with a bronze statue between two granite pilasters.
      const n = m + s * 5.85
      for (const k of [4.35, 7.2]) { const u = m + s * k; tab(stone, B, u - 0.46, u + 0.46, z.plinth, z.ped, 0.22, 0, true); tab(granite, B, u - 0.34, u + 0.34, z.ped, 7.45, 0.14); tab(stone, B, u - 0.42, u + 0.42, 7.45, z.cap, 0.24); tab(stone, B, u - 0.32, u + 0.32, 9.5, 12.05, 0.14); tab(stone, B, u - 0.38, u + 0.38, 12.05, 12.55, 0.2) }
      B.poly(stone, arched(n, 0.72, z.ped + 0.1, 5.95, D ? 10 : 6), 0.03); if (D) { archRing(granite, B, n, 5.95, 0.72, 0.8, 0.07, 10); for (const e of [-1, 1]) B.rect(granite, n + e * 0.76 - 0.04, n + e * 0.76 + 0.04, z.ped + 0.1, 5.95, 0.07); for (let k = 0; k <= 8; k++) { const a = (k / 8) * Math.PI; line(granite, B, [n + 0.1 * Math.cos(a), 5.95 + 0.1 * Math.sin(a)], [n + 0.68 * Math.cos(a), 5.95 + 0.68 * Math.sin(a)], 0.018, 0.07) } } else archRing(granite, B, n, 5.95, 0.6, 0.74, 0.08, 4)
      B.rect(brick, n - 0.8, n + 0.8, 7.15, 7.95, 0.05); B.rect(brick, n - 0.88, n + 0.88, 10.05, 12.25, 0.05)
      tab(stone, B, n - 0.62, n + 0.62, z.plinth, z.ped + 0.15, 0.55, 0, true)
      const p = B.at(n, 0, 0.3)
      if (D) { turned(lead, p[0], p[1], [[3.05, 0.4], [3.2, 0.36], [3.25, 0.3], [4.3, 0.27], [4.7, 0.3], [5.15, 0.36], [5.35, 0.14], [5.45, 0.13], [5.6, 0.18], [5.78, 0.14], [5.85, 0.02]], 8, true); for (const q of [-1, 1]) limb(lead, B.at(n + q * 0.34, 5.1, 0.3), B.at(n + q * 0.42, 4.35, 0.42), 0.12, 0.09) } else turned(lead, p[0], p[1], [[3.05, 0.38], [4.4, 0.28], [5.2, 0.34], [5.85, 0.004]], 5)
      // Shield with its crown.
      if (D) { B.solid(lead, [[n - 0.36, 11.35], [n - 0.36, 10.9], [n, 10.4], [n + 0.36, 10.9], [n + 0.36, 11.35]], 0.05, 0.2); B.solid(lead, [[n - 0.3, 11.4], [n + 0.3, 11.4], [n + 0.22, 11.85], [n, 11.98], [n - 0.22, 11.85]], 0.05, 0.24); for (const [g, a2, b2] of [[0.72, 10.2, 12.1]]) for (const q of [-1, 1]) { B.rect(stone, n + q * g - 0.03, n + q * g + 0.03, a2, b2, 0.08); B.rect(stone, n - g, n + g, q < 0 ? a2 : b2 - 0.05, q < 0 ? a2 + 0.05 : b2, 0.08) } }
      else B.poly(lead, [[n - 0.36, 11.5], [n - 0.36, 10.9], [n, 10.4], [n + 0.36, 10.9], [n + 0.36, 11.5]], 0.1)
      // Winged figures in the spandrels.
      const w = m + s * 3.3; if (D) {
        B.rect(granite, Math.min(w - s * 0.75, w + s * 0.55), Math.max(w - s * 0.75, w + s * 0.55), 12.3, 12.36, 0.03)
        limb(stone, B.at(w + s * 0.1, 10.6, 0.1), B.at(w - s * 0.05, 11.35, 0.14), 0.3, 0.26); limb(stone, B.at(w - s * 0.15, 11.68, 0.18), B.at(w - s * 0.16, 11.8, 0.18), 0.17, 0.15)
        limb(stone, B.at(w + s * 0.05, 10.55, 0.16), B.at(w + s * 0.3, 9.75, 0.14), 0.32, 0.2); limb(stone, B.at(w - s * 0.2, 11.35, 0.18), B.at(w - s * 0.75, 11.95, 0.14), 0.13, 0.09)
        B.solid(granite, [[w + s * 0.1, 11.5], [w + s * 0.2, 10.7], [w + s * 0.62, 11.2], [w + s * 0.62, 12.15], [w + s * 0.35, 12.0]], 0, 0.09)
      } else B.rect(stone, w - 0.4, w + 0.4, 9.9, 12, 0.04)
      // Shell ornament on the outer bays.
      block(stone, B, D ? [[n - 1.15, 13.3], [n + 1.15, 13.3], [n + 1.05, 13.55], ...arc(n, 13.6, 0.66, 10, 170, 8), [n - 1.05, 13.55]] : [[n - 1.1, 13.3], [n + 1.1, 13.3], [n + 0.4, 14.3], [n - 0.4, 14.3]], -0.5, 0.05)
      if (D) for (let k = 1; k < 8; k++) { const a2 = (k / 8) * Math.PI; line(lead, B, [n + 0.15 * Math.cos(a2), 13.6 + 0.15 * Math.sin(a2)], [n + 0.55 * Math.cos(a2), 13.6 + 0.55 * Math.sin(a2)], 0.02, 0.07) }
      column(M + s * 2.88, -0.35, lead)
      B.rect(brick, s < 0 ? m - C : m + 2.35, s < 0 ? m - 2.35 : m + C, z.plinth, z.cap, back)
    }
    // Door recess: granite frame, glazed upper light, panelled wooden door.
    B.rect(stone, m - 2.35, m + 2.35, z.plinth, z.cap, back + 0.05); B.rect(stone, m - C, m + C, z.cap, 9.5, -0.3); face(stone, [B.at(m - C, z.cap, -0.3), B.at(m + C, z.cap, -0.3), B.at(m + C, z.cap, back), B.at(m - C, z.cap, back)], [0, 0, -1])
    B.rect(lead, m - 2.05, m + 2.05, z.plinth, 7.55, back + 0.1); B.rect(win, m - 1.6, m + 1.6, 5.05, 7.1, back + (D ? 0.13 : 0.16)); if (D) for (const u of [-0.8, 0.8]) B.rect(brick, m + u - 0.7, m + u + 0.7, 4.3, 4.65, back + 0.13)
    for (const u of [-1.22, -0.45, 0.45, 1.22]) { const h = Math.abs(u) > 1 ? 0.2 : 0.3; if (D) B.rect(brick, m + u - h - 0.07, m + u + h + 0.07, 1.4, 4.0, back + 0.13); B.rect(win, m + u - h, m + u + h, 2.0, 4.0, back + 0.16) }
    if (D) { for (const u of [-0.95, 0.95]) B.rect(brick, m + u - 0.06, m + u + 0.06, 5.05, 7.1, back + 0.16); for (const [a, b] of [[4.1, 4.2], [4.75, 4.85], [1.75, 1.82]]) B.rect(lead, m - 1.55, m + 1.55, a, b, back + 0.19); for (const u of [-0.85, 0, 0.85]) B.rect(lead, m + u - 0.03, m + u + 0.03, z.plinth, 4.1, back + 0.19) }
    face(stone, [B.at(m - C, z.plinth, 0), B.at(m + C, z.plinth, 0), B.at(m + C, z.plinth, back), B.at(m - C, z.plinth, back)], [0, 0, 1])
    const ns = D ? 5 : 2; for (let i = 0; i < ns; i++) tab(stone, B, m - 4.1 - i * 0.12, m + 4.1 + i * 0.12, 0, z.plinth - (i * z.plinth) / ns, 0.5 + i * 0.36, 0, true)
    // Upper storey with the great lunette.
    cornice(stone, B, [[0, z.cor0 - 0.1], [0.4, z.cor0 + 0.1], [0.4, z.cor], [0, z.cor + 0.05]], 1, 1, 0, m - 2.35, 2); cornice(stone, B, [[0, z.cor0 - 0.1], [0.4, z.cor0 + 0.1], [0.4, z.cor], [0, z.cor + 0.05]], 1, 1, m + 2.35, 2 * m, 2)
    const o = arc(m, z.cor, 2.35, 180, 0, Q); B.rect(stone, 0, m - 2.35, z.cor0, 12.6); B.rect(stone, m + 2.35, 2 * m, z.cor0, 12.6)
    for (let i = 0; i < Q; i++) B.poly(stone, [o[i], o[i + 1], [o[i + 1][0], 12.6], [o[i][0], 12.6]])
    barrel(stone, B, m, z.cor, 2.35, 0, -0.9, true); B.poly(win, arc(m, z.cor, 2.35, 0, 180, Q), -0.9); face(stone, [B.at(m - 2.35, z.cor, 0), B.at(m + 2.35, z.cor, 0), B.at(m + 2.35, z.cor, -0.9), B.at(m - 2.35, z.cor, -0.9)], [0, 0, 1])
    if (D) { archRing(stone, B, m, z.cor, 2.45, 2.9, 0.16); barrel(stone, B, m, z.cor, 2.9, 0, 0.16, false); archRing(lead, B, m, z.cor, 1.32, 1.42, -0.85, 12); for (const a of [30, 60, 90, 120, 150]) { const q = (a * Math.PI) / 180; line(lead, B, [m + 1.37 * Math.cos(q), z.cor + 1.37 * Math.sin(q)], [m + 2.3 * Math.cos(q), z.cor + 2.3 * Math.sin(q)], 0.05, -0.85) } tab(stone, B, m - 0.2, m + 0.2, z.cor + 2.75, 12.6, 0.3) } else archRing(granite, B, m, z.cor, 2.35, 2.5, 0.05)
    cornice(stone, B, [[0, 12.6], [0.2, 12.75], [0.5, 13.0], [0.5, 13.25], [0, 13.32]], 1, 1, 0, 2 * m, 2)
    face(stone, [B.at(0, 13.3, 0), B.at(2 * m, 13.3, 0), B.at(2 * m, 13.3, -1.4), B.at(0, 13.3, -1.4)], [0, 0, 1])
    for (const s of [-1, 1]) { const a = AX + s * 7.6, b = AX + s * 4.8; face(lead, [[a, 69.65, 13.3], [b, 69.65, 13.9], [b, 63.55, 13.9], [a, 63.55, 13.3]], [s * 0.2, 0, 1]); face(lead, [[a, 69.65, 13.3], [b, 69.65, 13.3], [b, 69.65, 13.9]], [0, 1, 0]); face(brick, [[a, 63.55, 11], [b, 63.55, 11], [b, 63.55, 13.9], [a, 63.55, 13.3]], [0, -1, 0]) }
    // Attic with the inscription tablet (left blank) and the crowning group.
    const A = new Wall([AX + 4.8, 70.95], [AX - 4.8, 70.95]), h = 4.8
    A.rect(stone, 0, 2 * h, 13.3, 15.3); A.rect(brick, h - 4.05, h + 4.05, 13.5, 14.9, 0.05); A.rect(lead, h - 2.45, h + 2.45, 13.62, 14.78, 0.1)
    cornice(stone, A, [[0, 15.2], [0.28, 15.38], [0.28, 15.6], [0, 15.66]], 1, 1, 0, 2 * h, 2)
    for (const u of [0.35, 2 * h - 0.35]) tab(stone, A, u - 0.35, u + 0.35, 13.3, 15.25, 0.12)
    if (D) for (const s of [-1, 1]) { const q = arc(h + s * 3.3, 14.2, 0.52, 0, 360, 12), q1 = arc(h + s * 3.3, 14.2, 0.36, 0, 360, 12); for (let i = 0; i < 12; i++) A.poly(stone, [q[i], q[i + 1], q1[i + 1], q1[i]], 0.09); A.rect(stone, h + s * 2.62 - 0.05, h + s * 2.62 + 0.05, 13.55, 14.85, 0.1) }
    for (const s of [-1, 1]) { const x = AX + s * 4.8; face(s > 0 ? stone : stone, [[x, 70.95, 13.3], [x, 70.95, 15.66], [x, 69.6, 15.66], [x, 69.6, 13.3]], [s, 0, 0]); face(brick, [[x, 69.6, 11.5], [x, 69.6, 15.2], [x, 48.7, 15.2], [x, 48.7, 11.5]], [s, 0, 0]); face(lead, [[x + s * 0.3, 69.6, 15.2], [AX, 66, 17.3], [AX, 48.7, 17.3], [x + s * 0.3, 48.7, 15.2]], [s * 0.4, 0, 1]); if (s > 0) face(lead, [[AX - 5.1, 69.6, 15.2], [AX + 5.1, 69.6, 15.2], [AX, 66, 17.3]], [0, 1, 1.6]); if (D) for (let y = 50; y < 69; y += 1.6) face(copper, [[x + s * 0.25, y - 0.04, 15.26], [x + s * 0.25, y + 0.04, 15.26], [AX, Math.min(66, y) + 0.04, 17.35], [AX, Math.min(66, y) - 0.04, 17.35]], [s * 0.2, 0, 1]) }
    face(stone, [[AX - 4.8, 70.95, 15.66], [AX + 4.8, 70.95, 15.66], [AX + 4.8, 69.6, 15.66], [AX - 4.8, 69.6, 15.66]], [0, 0, 1]); face(stone, [[AX - 4.8, 69.6, 15.2], [AX + 4.8, 69.6, 15.2], [AX + 4.8, 69.6, 15.66], [AX - 4.8, 69.6, 15.66]], [0, -1, 0])
    const G = (a: number, b: number, c: number): V3 => A.at(h + a, 15.66 + c, b - 0.55)
    block(stone, A, [[h - 2.7, 15.66], [h + 2.7, 15.66], [h + 2.7, 15.85], [h - 2.7, 15.85]], -1.0, -0.15); block(stone, A, arc(h, 16.7, 0.72, 0, 360, D ? 14 : 8).slice(0, D ? 14 : 8), -0.85, -0.3); if (D) { A.poly(granite, arc(h, 16.65, 0.42, 0, 360, 12).slice(0, 12), -0.26); block(stone, A, [[h - 0.3, 17.3], [h + 0.3, 17.3], [h + 0.16, 17.62], [h - 0.16, 17.62]], -0.7, -0.35) }
    for (const s of [-1, 1]) {
      limb(stone, G(s * 1.35, 0, 0.5), G(s * 1.12, 0, 1.2), 0.38, 0.3); limb(stone, G(s * 1.08, 0, 1.5), G(s * 1.06, 0, 1.6), 0.2, 0.18, 6, true); limb(stone, G(s * 1.4, 0.1, 0.42), G(s * 0.75, 0.2, 0.3), 0.3, 0.2)
      if (D) { limb(stone, G(s * 1.1, 0.1, 1.05), G(s * 0.6, 0.1, 1.2), 0.1, 0.07); limb(stone, G(s * 1.5, 0, 0.35), G(s * 2.3, 0, 0.3), 0.2, 0.08) }
      block(stone, A, [[h + s * 1.3, 16.5], [h + s * 1.75, 16.0], [h + s * 2.6, 16.3], [h + s * 2.4, 17.2], [h + s * 1.6, 17.5]], -0.66, -0.55)
    }
  }

  // ---------------------------------------------------------------- the two long wings
  const WL = 12.55, Y0 = 18.9, ZW = 14.0
  for (const s of [-1, 1]) {
    const X = s < 0 ? -25.4 : 43.4, I = X - s * WL, W = s < 0 ? new Wall([X, YR], [X, Y0]) : new Wall([X, Y0], [X, YR]), L = W.L
    W.rect(brick, 0, L, 0, ZW); W.rect(stone, 0, L, 0, 0.6, 0.1)
    const N = new Wall([Math.max(X, I), YR], [Math.min(X, I), YR]), S = new Wall([Math.min(X, I), Y0], [Math.max(X, I), Y0]), J = s < 0 ? new Wall([I, Y0], [I, YR]) : new Wall([I, YR], [I, Y0])
    N.rect(brick, 0, WL, 0, ZW); S.rect(brick, 0, WL, 0, ZW); J.rect(brick, 0, L, 0, ZW)
    // Bands, main cornice and the panelled brick attic.
    const ca = s < 0 ? 1 : 1
    W.rect(granite, 0, L, 3.1, 3.35, D ? 0.1 : 0.05); W.rect(granite, 0, L, 10.1, 10.45, D ? 0.12 : 0.05)
    cornice(granite, W, D ? [[0, 11.05], [0.2, 11.15], [0.35, 11.4], [0.75, 11.55], [0.75, 11.85], [0, 12.0]] : [[0, 11.1], [0.75, 11.5], [0.75, 11.85], [0, 12.0]], ca, 1)
    for (const T of [N, S]) { const u = (T === N) === (s < 0) ? [WL - 0.9, WL] : [0, 0.9]; cornice(granite, T, [[0, 11.1], [0.75, 11.5], [0.75, 11.85], [0, 12.0]], u[0] === 0 ? 1 : 0, u[0] === 0 ? 0 : 1, u[0], u[1], u[0] === 0 ? 1 : -1) }
    cornice(lead, W, [[0, ZW - 0.25], [0.3, ZW - 0.1], [0.3, ZW + 0.05]], 1, 1); cornice(lead, N, [[0, ZW - 0.25], [0.3, ZW - 0.1], [0.3, ZW + 0.05]], 1, 1); cornice(lead, S, [[0, ZW - 0.25], [0.3, ZW - 0.1], [0.3, ZW + 0.05]], 1, 1)
    if (D) { for (let k = 0; k < 44; k++) { const u = ((k + 0.5) * L) / 44; tab(granite, W, u - 0.13, u + 0.13, 11.15, 11.45, 0.5) } W.rect(granite, 0, L, 12.5, 12.6, 0.06) }
    for (let i = 0; i < 5; i++) {
      const u = W.uy(54.9 - i * 7.6), r = 2.3
      W.poly(win, arc(u, 7.4, r, 0, 180, Q), 0.05)
      if (D) {
        archRing(brick, W, u, 7.4, r, r + 0.28, 0.16); barrel(brick, W, u, 7.4, r, 0, 0.16, true); barrel(brick, W, u, 7.4, r + 0.28, 0, 0.16, false)
        archRing(lead, W, u, 7.4, 1.38, 1.5, 0.1); for (const q of [-0.75, 0, 0.75]) W.rect(lead, u + q - 0.045, u + q + 0.045, 7.4, 7.4 + Math.sqrt(1.44 * 1.44 - q * q), 0.1); for (const a of [35, 65, 90, 115, 145]) { const q = (a * Math.PI) / 180; line(lead, W, [u + 1.45 * Math.cos(q), 7.4 + 1.45 * Math.sin(q)], [u + 2.28 * Math.cos(q), 7.4 + 2.28 * Math.sin(q)], 0.045, 0.1) }
        W.box(granite, u - 2.6, u + 2.6, 7.18, 7.4, 0, 0.2)
        W.box(granite, u - 0.95, u + 0.95, 4.05, 4.2, 0, 0.08); W.box(granite, u - 0.95, u + 0.95, 6.3, 6.42, 0, 0.08); for (const q of [-0.95, 0.95]) W.rect(granite, u + q - 0.05, u + q + 0.05, 4.2, 6.3, 0.05)
        limb(granite, W.at(u, 4.75, 0.06), W.at(u + 0.05, 5.35, 0.08), 0.18, 0.2); limb(granite, W.at(u + 0.05, 5.62, 0.1), W.at(u + 0.05, 5.7, 0.1), 0.11, 0.1)
        for (const q of [-0.05, 0.05]) W.rect(granite, u + q * 26 - 0.1, u + q * 26 + 0.1, 1.2, 2.15, 0.09)
        W.rect(granite, u - 0.1, u + 0.1, 1.2, 2.15, 0.09); for (const [a, b] of [[12.75, 12.82], [13.45, 13.52]]) W.rect(lead, u - 3, u + 3, a, b, 0.04); for (const q of [-3, 3]) W.rect(lead, u + q - 0.035, u + q + 0.035, 12.75, 13.52, 0.04)
      } else W.rect(stone, u - 2.5, u + 2.5, 7.18, 7.4, 0.06)
      W.rect(stone, u - 0.5, u + 0.5, 4.4, 5.9, 0.05); W.rect(win, u - 1.35, u + 1.35, 1.2, 2.15, 0.06)
    }
    for (let i = 0; i < 6; i++) {
      const u = W.uy(58.35 - i * 7.6)
      for (const q of [-0.62, 0.62]) {
        if (D) { tab(brick, W, u + q - 0.38, u + q + 0.38, 3.35, 9.3, 0.16); W.solid(granite, [[u + q - 0.36, 9.3], [u + q + 0.36, 9.3], [u + q + 0.5, 10.1], [u + q - 0.5, 10.1]], 0, 0.3); tab(brick, W, u + q - 0.45, u + q + 0.45, 0.6, 3.1, 0.18); for (const e of [-0.28, 0.28]) W.poly(granite, arc(u + q + e, 9.93, 0.13, 0, 360, 6).slice(0, 6), 0.34) }
        else W.rect(granite, u + q - 0.42, u + q + 0.42, 9.3, 10.1, 0.06)
      }
      if (D) { tab(granite, W, u - 1.12, u + 1.12, 3.1, 3.6, 0.3, 0, true); tab(stone, W, u - 1.15, u + 1.15, 0, 0.6, 0.34, 0, true) }
    }
    // Hipped roof: lead at the ends, long glazed strips between copper edges.
    const e = 0.3, xo = X + s * e, xi = I - s * e, xr = X - s * 4.9, zr = 16.95, za = ZW + 0.05, n0 = YR + e, s0 = Y0 - e, rn = 54.3, rs = 25.6
    face(lead, [[xo, n0, za], [xi, n0, za], [xr, rn, zr]], [0, 1, 1]); face(copper, [[xo, s0, za], [xi, s0, za], [xr, rs, zr]], [0, -1, 1])
    for (const [x, q] of [[xo, s], [xi, -s]]) {
      const P = (y: number, t: number, k = 0): V3 => { const ya = y * (1 - t) + Math.min(rn, Math.max(rs, y)) * t; return [x + (xr - x) * t, ya, za + (zr - za) * t + k] }
      const strip = (p: Part, t0: number, t1: number) => face(p, [P(s0, t0), P(n0, t0), P(n0, t1), P(s0, t1)], [q, 0, 1.5])
      strip(copper, 0, 0.18); strip(stone, 0.18, 0.8); strip(copper, 0.8, 1)
      if (D) { for (let y = 27; y < 54; y += 1.7) face(copper, [P(y - 0.05, 0.18, 0.05), P(y + 0.05, 0.18, 0.05), P(y + 0.05, 0.8, 0.05), P(y - 0.05, 0.8, 0.05)], [q, 0, 1.5]); for (const t of [0.38, 0.59]) face(lead, [P(s0, t, 0.09), P(n0, t, 0.09), P(n0, t + 0.03, 0.09), P(s0, t + 0.03, 0.09)], [q, 0, 1.5]) }
      for (const [y, yr] of [[n0, rn], [s0, rs]]) face(copper, [[x, y, za + 0.06], [x, y + (y > 40 ? -0.6 : 0.6), za + 0.06], [xr, yr + (y > 40 ? -0.4 : 0.4), zr + 0.06], [xr, yr, zr + 0.06]], [q, 0, 1.5])
    }
  }

  // ---------------------------------------------------------------- the winter garden: glass roof, platform and dome
  const DY = 39.5, PF = 9.2
  {
    const gx = 17.1, ys = 21.5, yn = 48.7, zt = 15.7, ze = 12.3, x0 = AX - gx, x1 = AX + gx, a = AX - PF, b = AX + PF, yb = DY - PF
    face(lead, [[x0, yn, ze], [x0, ys, ze], [a, yb, zt], [a, yn, zt]], [-1, 0, 2]); face(lead, [[x1, ys, ze], [x1, yn, ze], [b, yn, zt], [b, yb, zt]], [1, 0, 2]); face(lead, [[x0, ys, ze], [x1, ys, ze], [b, yb, zt], [a, yb, zt]], [0, -1, 2])
    for (const [p, q, s] of [[x0, a, -1], [x1, b, 1]]) face(brick, [[p, yn, 11.4], [q, yn, 11.4], [q, yn, zt], [p, yn, ze]], [0, 1, 0]), face(copper, [[p, ys, ze + 0.08], [p - s * 0.35, ys - 0.1, ze + 0.08], [q - s * 0.3, yb, zt + 0.08], [q, yb, zt + 0.08]], [s * 0.5, -0.5, 2])
    for (const [x, i] of [[x0, -12.85], [x1, 30.85]]) face(lead, [[i, ys, 13.6], [i, yn, 13.6], [x, yn, 12.1], [x, ys, 12.1]], [Math.sign(x - i) * 0.3, 0, 1]), face(brick, [[i, ys, 11], [x, ys, 11], [x, ys, 12.1], [i, ys, 13.6]], [0, -1, 0]), D && [0.25, 0.55].forEach((t) => face(stone, [[i + (x - i) * t, 30, 13.66 - 1.5 * t], [i + (x - i) * t, 44, 13.66 - 1.5 * t], [i + (x - i) * (t + 0.25), 44, 13.66 - 1.5 * (t + 0.25)], [i + (x - i) * (t + 0.25), 30, 13.66 - 1.5 * (t + 0.25)]], [Math.sign(x - i) * 0.3, 0, 1]))
    for (const s of [-1, 1]) { const x = AX + s * gx; face(brick, [[x, ys, 11.2], [x, yn, 11.2], [x, yn, ze], [x, ys, ze]], [s, 0, 0]) }
    face(brick, [[a, 48.3, 11.4], [b, 48.3, 11.4], [b, 48.3, zt], [a, 48.3, zt]], [0, 1, 0])
    face(brick, [[x0, ys, 11.2], [x1, ys, 11.2], [x1, ys, ze], [x0, ys, ze]], [0, -1, 0])
    const g = D ? 0.035 : 0.12, st = D ? 1.3 : 4.3
    for (let x = x0 + st; x < x1 - 0.5; x += st) { const t = Math.min(1, x < a ? (x - x0) / (a - x0) : x > b ? (x1 - x) / (x1 - b) : 1); if (t > 0.1) face(copper, [[x - g, ys, ze + 0.05], [x + g, ys, ze + 0.05], [x + g, ys + (yb - ys) * t, ze + (zt - ze) * t + 0.05], [x - g, ys + (yb - ys) * t, ze + (zt - ze) * t + 0.05]], [0, -1, 2]) }
    for (let y = ys + st; y < yn; y += st) for (const s of [-1, 1]) { const t = Math.min(1, (y - ys) / (yb - ys)), xa = AX + s * gx, xb = AX + s * PF; if (t > 0.1) face(copper, [[xa, y - g, ze + 0.05], [xa, y + g, ze + 0.05], [xa + (xb - xa) * t, y + g, ze + (zt - ze) * t + 0.05], [xa + (xb - xa) * t, y - g, ze + (zt - ze) * t + 0.05]], [s, 0, 2]) }
    if (D) for (const t of [0.25, 0.5, 0.75]) { const o = 0.05, k = 0.018; face(copper, [[x0 + (a - x0) * t, ys + (yb - ys) * t, ze + (zt - ze) * t + o], [x1 + (b - x1) * t, ys + (yb - ys) * t, ze + (zt - ze) * t + o], [x1 + (b - x1) * (t + k), ys + (yb - ys) * (t + k), ze + (zt - ze) * (t + k) + o], [x0 + (a - x0) * (t + k), ys + (yb - ys) * (t + k), ze + (zt - ze) * (t + k) + o]], [0, -1, 2]) }
    // Square platform with crossed lights, railing and corner finials.
    const w = 8.75, R = (h: number, z0: number) => up(rectRing(AX - h, DY - h, AX + h, DY + h), z0)
    copper.loft([R(PF, zt), R(w, zt), R(w, 17.35)]); lead.loft([R(w, 17.35), R(PF, 17.5), R(PF, 17.8)]); flat(lead, AX - PF, DY - PF, AX + PF, DY + PF, 17.8)
    for (const W of [new Wall([AX - w, DY - w], [AX + w, DY - w]), new Wall([AX + w, DY - w], [AX + w, DY + w]), new Wall([AX - w, DY + w], [AX - w, DY - w])]) for (const [u0, u1, n] of [[1.5, 5.3, 4], [5.75, 11.75, 6], [12.2, 16, 4]]) {
      W.rect(stone, u0, u1, 16.3, 17.15, 0.05); const c = (u1 - u0) / n
      if (D) for (let i = 0; i < n; i++) { const u = u0 + i * c; W.rect(lead, u + 0.1, u + c - 0.1, 16.38, 17.07, 0.08); line(stone, W, [u + 0.1, 16.38], [u + c - 0.1, 17.07], 0.035, 0.11); line(stone, W, [u + 0.1, 17.07], [u + c - 0.1, 16.38], 0.035, 0.11) } else W.rect(lead, u0 + 0.12, u1 - 0.12, 16.42, 17.03, 0.1)
    }
    for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const x = AX + sx * 8.95, y = DY + sy * 8.95; turned(copper, x, y, D ? [[17.8, 0.24], [18.8, 0.2], [18.85, 0.28], [18.95, 0.28], [19.0, 0.12], [19.25, 0.22], [19.45, 0.16], [19.55, 0.08], [19.75, 0.02]] : [[17.8, 0.25], [19.0, 0.22], [19.75, 0.05]], D ? 8 : 4) }
    if (D) for (const [p, q] of [[[-1, -1], [1, -1]], [[1, -1], [1, 1]], [[-1, 1], [-1, -1]]]) for (const zz of [18.35, 18.8]) { const W = new Wall([AX + p[0] * 8.95, DY + p[1] * 8.95], [AX + q[0] * 8.95, DY + q[1] * 8.95]); W.rect(stone, 0, W.L, zz - 0.035, zz + 0.035, 0); const V = new Wall(W.b, W.a); V.rect(stone, 0, V.L, zz - 0.035, zz + 0.035, 0); if (zz < 18.5) for (let i = 1; i < 9; i++) W.box(stone, (i * W.L) / 9 - 0.03, (i * W.L) / 9 + 0.03, 17.8, 18.8, -0.03, 0.03) }

    // Drum: sixteen bays of three round-headed lights.
    const NB = 16, rd = 8.15, at = (r: number, k: number, zz: number): V3 => { const t = (k / NB) * 2 * Math.PI; return [AX + r * Math.cos(t), DY + r * Math.sin(t), zz] }
    const ring = (r: number, zz: number) => Array.from({ length: NB }, (_, k) => at(r, k, zz))
    copper.loft(D ? [ring(rd + 0.12, 17.8), ring(rd + 0.12, 19.0), ring(rd - 0.02, 19.0)] : [ring(rd + 0.12, 17.8), ring(rd - 0.02, 19.0)]); lead.loft([ring(rd - 0.02, 19.0), ring(rd - 0.02, 21.96)])
    for (let k = 0; k < NB; k++) {
      const p = at(rd, k, 0), q = at(rd, k + 1, 0), w1 = new Wall([p[0], p[1]], [q[0], q[1]]), L = w1.L, m = L / 2
      w1.rect(stone, 0.28, L - 0.28, 19.1, 21.55, 0.04)
      const lw = (L - 0.56) / 3
      for (let i = 0; i < 3; i++) { const u = 0.28 + lw * (i + 0.5); if (D) { w1.poly(win, arched(u, 0.33, 19.3, 21.05, 6), 0.07); w1.rect(stone, u - 0.33, u + 0.33, 20.3, 20.36, 0.1) } else w1.rect(win, u - 0.33, u + 0.33, 19.3, 21.3, 0.1) }
      w1.poly(copper, [[0, 19], [0.2, 19], [0.2, 21.9], [0, 21.9]], 0.12); w1.poly(copper, [[L - 0.2, 19], [L, 19], [L, 21.9], [L - 0.2, 21.9]], 0.12); void m
    }
    // Copper gutter ring with its leaf cresting.
    copper.loft(D ? [ring(rd, 21.75), ring(8.75, 21.95), ring(8.75, 22.35), ring(8.5, 22.35)] : [ring(8.75, 21.95), ring(8.6, 22.35)])
    // Dome: dark panes between sixteen copper ribs, copper foot and crown.
    const prof: XY[] = [[8.6, 22.3], [8.35, 23.2], [7.95, 24.6], [7.25, 26.1], [6.2, 27.5], [4.75, 28.75], [3.3, 29.45], [2.2, 29.75]], NS = NB * (D ? 2 : 1)
    const pt = (r: number, k: number, zz: number): V3 => { const t = (k / NS) * 2 * Math.PI; return [AX + r * Math.cos(t), DY + r * Math.sin(t), zz] }
    const nm = (j: number): XY => { const p = prof[Math.max(0, j - 1)], q = prof[Math.min(prof.length - 1, j + 1)], l = Math.hypot(q[0] - p[0], q[1] - p[1]); return [(q[1] - p[1]) / l, (p[0] - q[0]) / l] }
    const steps = D ? prof.map((_, i) => i) : [0, 1, 3, 5, 7]
    for (let i = 0; i < steps.length - 1; i++) for (let k = 0; k < NS; k++) {
      const j0 = steps[i], j1 = steps[i + 1], p = j0 >= 5 ? copper : lead, A2 = nm(j0), B2 = nm(j1), N3 = (n: XY, q: number): V3 => { const t = (q / NS) * 2 * Math.PI; return [n[0] * Math.cos(t), n[0] * Math.sin(t), n[1]] }
      const a1 = pt(prof[j0][0], k, prof[j0][1]), b1 = pt(prof[j0][0], k + 1, prof[j0][1]), c1 = pt(prof[j1][0], k + 1, prof[j1][1]), d1 = pt(prof[j1][0], k, prof[j1][1])
      p.tri(a1, b1, c1, undefined, undefined, undefined, [N3(A2, k), N3(A2, k + 1), N3(B2, k + 1)]); p.tri(a1, c1, d1, undefined, undefined, undefined, [N3(A2, k), N3(B2, k + 1), N3(B2, k)])
    }
    for (let k = 0; k < NB; k++) {
      const t = (k / NB) * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t), P = (j: number, e: number, o: number): V3 => { const n = nm(j), r = prof[j][0] + n[0] * o; return [AX + r * c - e * s, DY + r * s + e * c, prof[j][1] + n[1] * o] }
      const hw = (j: number) => (D ? 0.17 : 0.2) * (0.55 + (0.45 * prof[j][0]) / 8.6)
      for (let i = 0; i < steps.length - (D ? 1 : 2); i++) { const a1 = steps[i], b1 = steps[i + 1], n = nm(a1), o = D ? 0.17 : 0.05; face(copper, [P(a1, -hw(a1), o), P(a1, hw(a1), o), P(b1, hw(b1), o), P(b1, -hw(b1), o)], [n[0] * c, n[0] * s, n[1]]); if (D) for (const e of [-1, 1]) face(copper, [P(a1, e * hw(a1), 0), P(a1, e * hw(a1), o), P(b1, e * hw(b1), o), P(b1, e * hw(b1), 0)], [-s * e, c * e, 0]) }
      if (D) {
        for (const [dt, h] of [[0, 0.75], [0.25, 0.42], [0.5, 0.42], [0.75, 0.42]]) { const q = t + (dt * 2 * Math.PI) / NB, cx = AX + 8.72 * Math.cos(q), cy = DY + 8.72 * Math.sin(q), W = new Wall([cx + 0.24 * Math.sin(q), cy - 0.24 * Math.cos(q)], [cx - 0.24 * Math.sin(q), cy + 0.24 * Math.cos(q)]); W.poly(copper, [[0, 22.3], [0.48, 22.3], [0.44, 22.3 + h * 0.7], [0.24, 22.3 + h], [0.04, 22.3 + h * 0.7]], 0.02); back(copper, W, [[0, 22.3], [0.48, 22.3], [0.44, 22.3 + h * 0.7], [0.24, 22.3 + h], [0.04, 22.3 + h * 0.7]], 0.02) }
        // Horizontal glazing bars.
        for (let j = 1; j < 5; j++) for (const f of [0, 0.5]) { const rr = prof[j][0] + (prof[j + 1][0] - prof[j][0]) * f, zz = prof[j][1] + (prof[j + 1][1] - prof[j][1]) * f, n = nm(j), V = (q: number, dz: number): V3 => { const a = t + (q * 2 * Math.PI) / NB; const h = rr + 0.05 * n[0] - dz * n[1]; return [AX + h * Math.cos(a), DY + h * Math.sin(a), zz + dz * n[0] + 0.05 * n[1]] }; for (const q of [0, 0.5]) face(copper, [V(q, -0.03), V(q + 0.5, -0.03), V(q + 0.5, 0.03), V(q, 0.03)], [n[0] * Math.cos(t + 0.2), n[0] * Math.sin(t + 0.2), n[1]]) }
      }
    }
    // Lantern with its colonnette ring, cap, ball and wrought finial.
    const n = D ? 16 : 8
    turned(copper, AX, DY, [[29.7, 2.25], [30.0, 1.95], [30.0, 1.4]], n); turned(lead, AX, DY, [[30.0, 1.45], [31.1, 1.45]], n); for (let k = 0; k < (D ? 16 : 8); k++) { const t = ((k + 0.5) / (D ? 16 : 8)) * 2 * Math.PI; turned(copper, AX + 1.72 * Math.cos(t), DY + 1.72 * Math.sin(t), [[29.95, D ? 0.13 : 0.22], [31.1, D ? 0.11 : 0.2]], 4) }
    turned(copper, AX, DY, D ? [[31.05, 1.7], [31.1, 2.16], [31.3, 2.16], [31.4, 1.88], [32.0, 1.72], [32.6, 1.3], [33.0, 0.7], [33.15, 0.55], [33.3, 0.5], [33.45, 0.18], [33.6, 0.16], [33.8, 0.36], [34.05, 0.4], [34.3, 0.28], [34.4, 0.1], [35.8, 0.07], [37.8, 0.03]] : [[31.05, 1.7], [31.1, 2.16], [31.35, 1.95], [32.5, 1.4], [33.2, 0.4], [34.2, 0.35], [34.4, 0.1], [37.8, 0.04]], D ? 16 : 8, true)
    if (D) for (const a2 of [0, Math.PI / 2]) for (const s of [-1, 1]) { const c = Math.cos(a2 + 0.7), e = Math.sin(a2 + 0.7), q: V3[] = Array.from({ length: 7 }, (_, i) => { const t = (-0.6 + (i / 6) * 1.2) * Math.PI; return [AX + s * (0.25 + 0.2 * Math.cos(t)) * c, DY + s * (0.25 + 0.2 * Math.cos(t)) * e, 36.2 + 0.4 * Math.sin(t)] as V3 }); for (let i = 0; i < 6; i++) limb(copper, q[i], q[i + 1], 0.035, 0.035, 3) }
  }

  // ---------------------------------------------------------------- between the buildings: courts, links and lights
  {
    /** The two long sides of a link; its ends are inside the buildings. */
    const link = (p: Part, x0: number, x1: number, z0: number, z1: number) => { for (const [x, q] of [[x0, -1], [x1, 1]]) face(p, [[x, 9, z0], [x, 19.45, z0], [x, 19.45, z1], [x, 9, z1]], [q, 0, 0]) }
    const S = new Wall([-12.9, 19.4], [30.9, 19.4]); S.rect(brick, 0, S.L, 0, 11.2); flat(lead, -12.9, 19.4, 30.9, 48.6, 11.2)
    link(brick, 5.6, 13, 0, 9.6); flat(lead, 5.6, 9, 13, 19.5, 9.6)
    for (const [x0, x1] of [[-24.0, -15.4], [33.6, 41.8]]) { link(brick, x0, x1, 0, 7.9); link(copper, x0 - 0.15, x1 + 0.15, 7.9, 8.2); flat(copper, x0 - 0.15, 9, x1 + 0.15, 19.2, 8.2) }
    if (D) turned(copper, -16.6, 18.2, [[8.2, 1.2], [11.6, 1.2], [11.65, 1.5], [12.1, 0.95], [12.6, 0.35], [13.0, 0.12], [13.7, 0.03]], 8)
    const c = [[3.4, 1.4], [8.9, 2.3], [14.4, 1.4]]
    for (const [x, h] of c) { stone.loft([up(rectRing(x - h - 0.4, 19.5, x + h + 0.4, 21.3), 11.3), up(rectRing(x - h, 19.8, x + h, 21.0), 12.7)]); copper.loft([up(rectRing(x - h - 0.15, 19.65, x + h + 0.15, 21.15), 12.7), up(rectRing(x - h - 0.15, 19.65, x + h + 0.15, 21.15), 12.85), up(rectRing(x - h * 0.4, 20.35, x + h * 0.4, 20.45), 13.25)]) }
  }

  // ---------------------------------------------------------------- Kampmann's building of 1906
  {
    const X0 = -35.65, X1 = 53.45, Y1 = 9.4, YB = -46.45, ZB = 4.3, ZK = 9.8, ZE = 11.5
    const rear = new Wall([X0, YB], [X1, YB]), east = new Wall([X1, YB], [X1, Y1]), north = new Wall([X1, Y1], [X0, Y1]), west = new Wall([X0, Y1], [X0, YB])
    for (const W of [rear, east, north, west]) {
      // The base in lengths: feet all along it, so the map reads a flat model.
      const n = Math.round(W.L / (D ? 2.2 : 24)); for (let i = 0; i < n; i++) W.rect(granite, (i * W.L) / n, ((i + 1) * W.L) / n, 0, ZB)
      W.rect(brick, 0, W.L, ZB, ZK); W.rect(granite, 0, W.L, ZK, ZE)
      if (D) { W.box(granite, -0.3, W.L + 0.3, 0, 1.2, 0, 0.3); W.box(granite, -0.2, W.L + 0.2, ZB - 0.2, ZB + 0.1, 0, 0.2); cornice(granite, W, [[0.03, ZK + 0.28], [0.1, ZK + 0.33], [0.1, ZK + 0.4], [0, ZK + 0.45]], 1, 1) }
      else W.rect(stone, 0, W.L, ZB - 0.15, ZB + 0.05, 0.05)
      cornice(granite, W, [[0, 10.75], [0.35, 11.1], [0.9, 11.35], [0.9, 11.55]], 1, 1); cornice(copper, W, [[0.9, 11.55], [0.95, 11.72], [0.6, 11.8]], 1, 1)
      if (D && W !== north) { const n = Math.round(W.L / 0.7); for (let i = 0; i < n; i++) { const u = ((i + 0.5) * W.L) / n; tab(granite, W, u - 0.13, u + 0.13, 10.85, 11.05, 0.28) } }
      // Corner pavilion: brick between a granite angle pier with a white winged figure and a downpipe strip.
      for (const u of W === north ? [9.85, W.L - 9.85] : [6.6, W.L - 6.6]) tab(granite, W, u - 0.3, u + 0.3, 0, ZE, 0.12)
    }
    for (const [x, y, sx, sy] of [[X1, Y1, 1, 1], [X0, Y1, -1, 1], [X1, YB, 1, -1], [X0, YB, -1, -1]]) {
      const px = x + sx * 0.12, py = y + sy * 0.12, qx = x - sx * 0.95, qy = y - sy * 0.95 // the sides inside the walls are left out
      face(granite, [[px, py, 0], [px, qy, 0], [px, qy, 9], [px, py, 9]], [sx, 0, 0]); face(granite, [[px, py, 0], [qx, py, 0], [qx, py, 9], [px, py, 9]], [0, sy, 0])
      face(granite, [[px, qy, 0], [x, qy, 0], [x, qy, 9], [px, qy, 9]], [0, -sy, 0]); face(granite, [[qx, py, 0], [qx, y, 0], [qx, y, 9], [qx, py, 9]], [-sx, 0, 0])
      flat(granite, Math.min(px, qx), Math.min(py, qy), Math.max(px, qx), Math.max(py, qy), 9)
      const f = (r: number, t: number, zz: number): V3 => [x + sx * r - sy * 0 + (sx * t) / 1.414, y + sy * r - (sy * t) / 1.414, zz]
      if (D) { limb(stone, f(0.1, 0, 7.4), f(0.12, 0, 8.5), 0.36, 0.3); limb(stone, f(0.15, 0, 8.95), f(0.15, 0, 9.05), 0.2, 0.18); for (const s of [-1, 1]) for (const q of [-1, 1]) face(stone, [f(0.16, s * 0.2, 8.6), f(0.16, s * 0.95, 9.0), f(0.16, s * 1.0, 8.2), f(0.16, s * 0.35, 7.2)], [sx * q, sy * q, 0]) } else for (const q of [-1, 1]) face(stone, [f(0.2, -0.8, 8.9), f(0.2, 0.8, 8.9), f(0.2, 0.35, 7.2), f(0.2, -0.35, 7.2)], [sx * q, sy * q, 0])
    }
    // Paired pilasters over paired basement windows.
    const pair = (W: Wall, u: number) => { for (const q of [-0.53, 0.53]) if (D) { tab(brick, W, u + q - 0.24, u + q + 0.24, ZB + 0.55, ZK - 0.35, 0.12); tab(granite, W, u + q - 0.3, u + q + 0.3, ZK - 0.35, ZK, 0.2); tab(granite, W, u + q - 0.34, u + q + 0.34, ZB + 0.1, ZB + 0.55, 0.26, 0, true) } else W.rect(granite, u + q - 0.26, u + q + 0.26, ZB, ZK, 0.1) }
    const cellar = (W: Wall, u: number) => { for (const q of [-0.93, 0.93]) { W.rect(win, u + q - 0.76, u + q + 0.76, 1.55, 3.2, 0.06); if (D) for (let k = 0; k < 6; k++) W.rect(lead, u + q - 0.6 + k * 0.24 - 0.025, u + q - 0.6 + k * 0.24 + 0.025, 1.55, 3.2, 0.09) } if (D) { limb(granite, W.at(u, 2.85, 0.05), W.at(u, 3.15, 0.08), 0.16, 0.18); W.rect(granite, u - 1.85, u + 1.85, 3.2, 3.3, 0.1) } }
    for (const s of [-1, 1]) { for (const p of [13.2, 19.6, 25.95, 32.2]) pair(rear, rear.ux(KX + s * p)); for (const p of [10.05, 16.45, 22.85, 29.1]) cellar(rear, rear.ux(KX + s * p)) }
    for (const W of [east, west]) for (const y of [-5.9, -12.05, -18.3, -24.6, -30.9]) pair(W, W.uy(y))
    north.rect(win, north.ux(49.3), north.ux(47.8), 1.4, 2.8, 0.06)

    // Lead roofs rising from the eaves to a deck with the galleries' skylights.
    const o = 0.6, i = 5.2, zd = 13.2, A: XY[] = rectRing(X0 - o, YB - o, X1 + o, Y1 + o), B: XY[] = rectRing(X0 + i, YB + i, X1 - i, Y1 - i)
    for (let k = 0; k < 4; k++) { const l = (k + 1) % 4, n = [[0, -1], [1, 0], [0, 1], [-1, 0]][k]; face(lead, [[...A[k], 11.8], [...A[l], 11.8], [...B[l], zd], [...B[k], zd]], [n[0] * 0.2, n[1] * 0.2, 1]) }
    // Deck round the open west court.
    const cx0 = -18.15, cx1 = -9.05, cy0 = -26, cy1 = -11.5
    for (const [a, b, c, d] of [[X0 + i, YB + i, X1 - i, cy0], [X0 + i, cy1, X1 - i, Y1 - i], [X0 + i, cy0, cx0, cy1], [cx1, cy0, X1 - i, cy1]]) flat(lead, a, b, c, d, zd)
    for (const [a, b] of [[[cx0, cy1], [cx0, cy0]], [[cx1, cy0], [cx1, cy1]], [[cx0, cy0], [cx1, cy0]], [[cx1, cy1], [cx0, cy1]]] as [XY, XY][]) { const W = new Wall(b, a); W.rect(brick, 0, W.L, 0, zd) }
    skylight(-22, -7, -3, 4, zd, 1.4, true); skylight(1.5, 11.5, -3, 4, zd, 1.4, true); skylight(16.5, 33, -4, 4, zd, 1.6, true)
    for (const s of [-1, 1]) skylight(KX + s * 37.2 - 2.4, KX + s * 37.2 + 2.4, -31, -6, zd, 1.3, false)
    lead.loft([up(rectRing(KX - 7, -29.5, KX + 7, -9), zd), up(rectRing(KX - 7, -29.5, KX + 7, -9), zd + 0.4)]); skylight(KX - 7, KX + 7, -29.5, -9, zd + 0.4, 2.3, false, lead)
    for (const s of [-1, 1]) skylight(KX + s * 20 - 7.5, KX + s * 20 + 7.5, -42, -36.5, zd, 1.2, true)
    if (D) for (const [x, y] of [[13.5, -5.5], [-3.5, -6], [-24, 1], [14.5, -34], [2.5, -33]]) turned(copper, x, y, [[zd, 0.42], [zd + 1.5, 0.42], [zd + 1.55, 0.65], [zd + 2.2, 0.4], [zd + 2.25, 0.75], [zd + 2.45, 0.02]], 8)
    // Copper cupolas over the four corner rooms.
    for (const [x, y] of [[48.4, 3.6], [-30.6, 3.6], [48.4, -40.6], [-30.6, -40.6]]) {
      copper.loft([up(rectRing(x - 3.9, y - 3.9, x + 3.9, y + 3.9), 12.7), up(rectRing(x - 2.75, y - 2.75, x + 2.75, y + 2.75), 15.75)]); lead.loft([up(rectRing(x - 2.9, y - 2.9, x + 2.9, y + 2.9), 15.75), up(rectRing(x - 2.9, y - 2.9, x + 2.9, y + 2.9), 15.9)])
      flat(copper, x - 2.9, y - 2.9, x + 2.9, y + 2.9, 15.9)
      turned(copper, x, y, D ? [[15.9, 2.35], [16.5, 2.2], [17.1, 1.75], [17.55, 1.05], [17.75, 0.25], [17.85, 0.2], [18.1, 0.02]] : [[15.9, 2.35], [16.9, 1.95], [17.7, 0.8], [17.9, 0.05]], D ? 14 : 8, true)
      if (D) for (const [nx, ny] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let k = -3; k <= 3; k++) { const e = k / 3.4, P = (h: number, zz: number, g: number): V3 => [x + nx * (h + 0.05) + -ny * (h * e + g), y + ny * (h + 0.05) + nx * (h * e + g), zz]; face(lead, [P(3.9, 12.7, -0.05), P(3.9, 12.7, 0.05), P(2.75, 15.75, 0.05), P(2.75, 15.75, -0.05)], [nx, ny, 0.4]) }
    }
    // Henning Larsen's building in the east court: stairs up to a roof terrace.
    prism(stone, rectRing(23.7, -14.3, 37.4, -5.9), zd - 0.2, 15.9); prism(stone, rectRing(23.7, -32.4, 37.3, -17.3), zd - 0.2, 14.3); prism(stone, rectRing(26.1, -24.8, 34.8, -14.3), 14.2, 15.9)
    for (const [e, a, b] of [[0, 15.9, 16.4], [0.5, 16.4, 16.9], [1, 16.9, 17.4]]) prism(lead, rectRing(32.2 + e, -11.4 + e, 37 - e, -7 - e), a, b)
    const bar = (W: Wall, u0: number, u1: number, a: number, b: number) => block(lead, W, [[u0, a], [u1, a], [u1, b], [u0, b]], -0.03, 0.03)
    if (D) for (const [a, b] of [[[26.2, -24.7], [34.7, -24.7]], [[34.7, -24.7], [34.7, -14.3]], [[37.3, -14.2], [37.3, -6]]] as [XY, XY][]) { const W = new Wall(a, b); for (const zz of [16.4, 16.95]) bar(W, 0, W.L, zz - 0.03, zz + 0.03); for (let k = 0; k <= 6; k++) bar(W, (k * W.L) / 6 - 0.03, (k * W.L) / 6 + 0.03, 15.9, 16.95) }

    // The rear temple front below the stepped pyramid.
    const T = new Wall([KX - 6.36, -47.75], [KX + 6.36, -47.75]), m = 6.36, H = 3.2
    for (const [a, b] of [[0, m - H], [m + H, 2 * m]]) T.rect(granite, a, b, ZB, 10.25); T.rect(granite, 0, 2 * m, 0, ZB); T.rect(granite, 0, 2 * m, 10.25, ZE)
    for (const [u, q] of [[0, -1], [2 * m, 1]]) face(granite, [T.at(u, 0, 0), T.at(u, ZE + 0.5, 0), T.at(u, ZE + 0.5, -2.2), T.at(u, 0, -2.2)], [q, 0, 0])
    tab(granite, T, -0.3, 2 * m + 0.3, 0, 1.3, 0.3, 0, true); tab(granite, T, -0.2, 2 * m + 0.2, ZB - 0.2, ZB + 0.12, 0.22, 0, true)
    face(granite, [T.at(m - H, ZB, 0), T.at(m + H, ZB, 0), T.at(m + H, ZB, -1.2), T.at(m - H, ZB, -1.2)], [0, 0, 1]); face(granite, [T.at(m - H, 10.25, 0), T.at(m + H, 10.25, 0), T.at(m + H, 10.25, -1.2), T.at(m - H, 10.25, -1.2)], [0, 0, -1])
    for (const [u, q] of [[m - H, 1], [m + H, -1]]) face(granite, [T.at(u, ZB, 0), T.at(u, 10.25, 0), T.at(u, 10.25, -1.2), T.at(u, ZB, -1.2)], [q, 0, 0])
    T.rect(lead, m - H, m + H, ZB, 10.25, -1.05); for (const c of [-2.05, 0, 2.05]) { T.rect(win, m + c - 0.72, m + c + 0.72, ZB + 0.2, 9.4, -0.98); if (D && c === 0) { T.rect(lead, m - 0.72, m + 0.72, 6.6, 6.72, -0.94); T.rect(lead, m - 0.04, m + 0.04, 4.5, 6.6, -0.94) } }
    for (const c of [-1.22, 1.22]) {
      const p = T.at(m + c, 0, -0.5)
      if (D) { turned(granite, p[0], p[1], [[ZB, 0.52], [ZB + 0.15, 0.52], [ZB + 0.25, 0.42], [ZB + 0.35, 0.46], [ZB + 0.45, 0.37]], 10); turned(granite, p[0], p[1], [[ZB + 0.45, 0.36], [9.75, 0.3]], 10, true); T.box(granite, m + c - 0.5, m + c + 0.5, 10.05, 10.25, -0.9, -0.1); T.box(granite, m + c - 0.5, m + c + 0.5, 9.8, 10.05, -0.75, -0.2); for (const q of [-0.48, 0.48]) T.solid(granite, arc(m + c + q, 9.83, 0.2, 0, 360, 8).slice(0, 8), -0.85, -0.12); for (let k = 0; k < 5; k++) { const a = (-162 + k * 36) * (Math.PI / 180), rr = 0.395; // on the middle of the shaft's faces
        const x = p[0] + rr * Math.cos(a), y = p[1] + rr * Math.sin(a); face(lead, [[x - 0.025 * Math.sin(a) * -1, y - 0.025 * Math.cos(a), ZB + 0.5], [x + 0.025 * Math.sin(a) * -1, y + 0.025 * Math.cos(a), ZB + 0.5], [x + 0.025 * Math.sin(a) * -1 - 0.06 * Math.cos(a), y + 0.025 * Math.cos(a) - 0.06 * Math.sin(a), 9.7], [x - 0.025 * Math.sin(a) * -1 - 0.06 * Math.cos(a), y - 0.025 * Math.cos(a) - 0.06 * Math.sin(a), 9.7]], [Math.cos(a), Math.sin(a), 0]) } }
      else { turned(granite, p[0], p[1], [[ZB, 0.42], [9.8, 0.33]], 6); tab(granite, T, m + c - 0.6, m + c + 0.6, 9.75, 10.25, -0.1, -0.9) }
    }
    for (const u of [m - 3.65, m + 3.65, m - 5.95, m + 5.95]) { tab(granite, T, u - 0.36, u + 0.36, ZB + 0.12, 9.85, 0.12); tab(granite, T, u - 0.46, u + 0.46, 9.85, 10.25, 0.24); tab(granite, T, u - 0.44, u + 0.44, ZB + 0.12, ZB + 0.55, 0.22, 0, true) }
    for (const s of [-1, 1]) { const u = m + s * 4.8; T.rect(stone, u - 0.76, u + 0.76, 4.55, 6.85, 0.06); if (D) for (const q of [-0.36, 0.36]) { limb(stone, T.at(u + q, 4.75, 0.1), T.at(u + q, 6.1, 0.12), 0.32, 0.25); limb(stone, T.at(u + q, 6.4, 0.16), T.at(u + q, 6.5, 0.16), 0.15, 0.14) } }
    tab(stone, T, m - 1.15, m + 1.15, 0, 3.6, 0.36); T.rect(lead, m - 0.7, m + 0.7, 0, 2.85, 0.42); if (D) { T.rect(granite, m - 1.15, m + 1.15, 3.05, 3.12, 0.4); T.rect(granite, m - 0.03, m + 0.03, 0, 2.85, 0.46)
      for (const e of [-1, 1]) for (const [a, b, h, w] of [[1.3, 3.3, 2.75, 0.6], [1.35, 4.3, 2.3, 0.75], [1.5, 5.2, 1.8, 0.7]]) { const o: XY[] = [], q: XY[] = []; for (let k = 0; k <= 8; k++) { const t = k / 8, y = h + 0.14 * Math.sin(t * 7), g = 0.5 * w * Math.sin(Math.PI * Math.min(1, t * 0.85 + 0.12)) * (1 - t * 0.6) * 0.45; o.push([m + e * (a + (b - a) * t), y + g]); q.push([m + e * (a + (b - a) * t), y - g]) } for (let k = 0; k < 8; k++) T.poly(stone, [o[k], o[k + 1], q[k + 1], q[k]], 0.03) } }
    cornice(granite, T, [[0, 10.95], [0.4, 11.3], [0.95, 11.6], [0.95, 11.9]], 1, 1, 0, 2 * m, 2); cornice(copper, T, [[0.95, 11.9], [1.0, 12.1], [0.5, 12.2]], 1, 1, 0, 2 * m, 2)
    if (D) { for (let k = 0; k < 22; k++) { const u = ((k + 0.5) * 2 * m) / 22; tab(granite, T, u - 0.12, u + 0.12, 11.1, 11.3, 0.36) } for (const u of [0.7, 3.4, m, 2 * m - 3.4, 2 * m - 0.7]) { const a = arc(u, 10.75, 0.24, 0, 360, 10), b = arc(u, 10.75, 0.15, 0, 360, 10); for (let k = 0; k < 10; k++) T.poly(lead, [a[k], a[k + 1], b[k + 1], b[k]], 0.05) } }
    const deck = (y: number, zz: number): V3[] => [[KX - 7, -48.3, zz], [KX + 7, -48.3, zz], [KX + 7, y, zz], [KX - 7, y, zz]]; face(lead, deck(-41, 12.2), [0, 0, 1]); for (const s of [-1, 1]) face(granite, [[KX + s * 7, -48.3, 11.8], [KX + s * 7, -48.3, 12.2], [KX + s * 7, -41, 12.2], [KX + s * 7, -41, 11.8]], [s, 0, 0])
    // Low parapet with its merlons, two horses at the ends.
    tab(lead, T, 0.6, 2 * m - 0.6, 12.2, 12.75, -0.15, -0.55, true); face(granite, [T.at(0.6, 12.2, -0.55), T.at(2 * m - 0.6, 12.2, -0.55), T.at(2 * m - 0.6, 12.75, -0.55), T.at(0.6, 12.75, -0.55)], [0, 1, 0]); for (const c of [-3.6, -1.2, 1.2, 3.6]) block(lead, T, [[m + c - 0.28, 12.2], [m + c + 0.28, 12.2], [m + c + 0.28, 13.1], [m + c - 0.28, 13.1]], -0.6, -0.05)
    for (const s of [-1, 1]) {
      const x = KX + s * 5.75, y = -48.0, P = (a: number, b: number, c: number): V3 => [x + (b - 0.5) * s, y + 0.55 - a, c]
      prism(granite, rectRing(x - 0.5, -48.5, x + 0.5, -46.4), 12.2, 13.25)
      // Standing horse facing the garden, one foreleg raised.
      limb(copper, P(-0.6, 0.5, 14.35), P(0.35, 0.5, 14.5), 0.38, 0.42); limb(copper, P(0.32, 0.5, D ? 14.65 : 14.35), P(0.62, 0.5, 15.5), 0.33, 0.21); limb(copper, P(0.6, 0.5, 15.68), P(1.12, 0.5, 15.35), 0.2, 0.11, 6, true); if (D) for (const q of [0.4, 0.6]) limb(copper, P(0.55, q, 15.8), P(0.55, q, 15.95), 0.05, 0.02, 4)
      for (const q of [0.33, 0.67]) { limb(copper, P(-0.7, q, 14.2), P(-0.65, q, 13.3), 0.2, 0.08); if (q < 0.5) limb(copper, P(0.5, q, 14.3), P(0.45, q, 13.3), 0.16, 0.08); else { limb(copper, P(0.5, q, 14.3), P(0.95, q, 14.1), 0.15, 0.09); limb(copper, P(0.95, q, 14.1), P(0.85, q, 13.7), 0.09, 0.07) } }
      limb(copper, P(-0.95, 0.5, 14.5), P(-1.15, 0.5, 13.7), 0.11, 0.07)
    }
    // Cube, cornice and seventeen granite steps; Minerva with her spear on top.
    const PY = -40.7, sq = (h: number, zz: number) => up(rectRing(KX - h, PY - h, KX + h, PY + h), zz)
    granite.loft([sq(5.05, 12.2), sq(5.05, 14.9)]); granite.loft([sq(5.05, 14.9), sq(5.55, 15.3), sq(5.55, 15.6)]); flat(granite, KX - 5.55, PY - 5.55, KX + 5.55, PY + 5.55, 15.6)
    const n = D ? 17 : 9, h0 = 5.1, h1 = 0.62, z0 = 15.6, z1 = 23.65
    for (let k = 0; k < n; k++) { const h = h0 + ((h1 - h0) * k) / (n - 1), a = z0 + ((z1 - z0) * k) / n, b = z0 + ((z1 - z0) * (k + 1)) / n; for (let e = 0; e < 4; e++) { const r = rectRing(KX - h, PY - h, KX + h, PY + h), p = r[e], q = r[(e + 1) % 4]; granite.quad([...p, a], [...q, a], [...q, b], [...p, b]); if (D) { const W = new Wall(p, q); W.rect(lead, 0, W.L, b - 0.07, b, 0.03); face(granite, [W.at(0, b, 0), W.at(W.L, b, 0), W.at(W.L, b, 0.03), W.at(0, b, 0.03)], [0, 0, 1]) } const hn = k === n - 1 ? 0 : h0 + ((h1 - h0) * (k + 1)) / (n - 1), r2 = rectRing(KX - hn, PY - hn, KX + hn, PY + hn), p2 = r2[e], q2 = r2[(e + 1) % 4]; if (hn) granite.quad([...p, b], [...q, b], [...q2, b], [...p2, b]); else if (!e) flat(granite, KX - h, PY - h, KX + h, PY + h, b) } }
    const zf = 23.65
    if (D) { turned(copper, KX, PY, [[zf, 0.55], [zf + 0.12, 0.55], [zf + 0.15, 0.44], [zf + 1.2, 0.33], [zf + 1.7, 0.3], [zf + 2.2, 0.36], [zf + 2.45, 0.14], [zf + 2.55, 0.12], [zf + 2.7, 0.18], [zf + 2.9, 0.17], [zf + 3.05, 0.03]], 10, true); limb(copper, [KX - 0.3, PY, zf + 2.3], [KX - 0.95, PY - 0.15, zf + 2.6], 0.12, 0.08); limb(copper, [KX + 0.35, PY, zf + 2.2], [KX + 0.55, PY - 0.3, zf + 1.65], 0.12, 0.09); limb(copper, [KX - 0.75, PY - 0.15, zf + 0.05], [KX - 1.15, PY - 0.15, zf + 3.9], 0.035, 0.035, 4) }
    else { turned(copper, KX, PY, [[zf, 0.5], [zf + 1.6, 0.3], [zf + 2.3, 0.34], [zf + 3.05, 0.08]], 6); limb(copper, [KX - 0.75, PY, zf], [KX - 1.1, PY, zf + 3.8], 0.06, 0.06); limb(copper, [KX - 0.2, PY, zf + 2.2], [KX - 0.9, PY, zf + 2.6], 0.12, 0.1) }
  }

  // Everything above the ground line stands FOOT higher; the walls run down.
  for (const p of [brick, stone, granite, copper, lead, win]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += FOOT
  // A floor on the lowest ground: level feet, by which the map knows a flat model.
  // It keeps clear of the open west court and of the yards between the buildings.
  for (const [x, y, a, b] of [[22, -18.5, 30, 26], [AX, 40, 31, 20]]) face(lead, Array.from({ length: D ? 48 : 12 }, (_, i) => { const t = (i / (D ? 48 : 12)) * 2 * Math.PI; return [x + a * Math.cos(t), y + b * Math.sin(t), 0] as V3 }), [0, 0, -1])

  // Night: amber light from between the columns on the brick bays of the front; the portal stays darker.
  const lit = (q: V3, n: V3) => {
    const p: V3 = [q[0], q[1], q[2] - FOOT]
    if (p[1] < 68 || p[2] > 12 || p[2] < 1.2 || n[1] < -0.3) return 0
    const u = Math.abs(p[0] - AX)
    return u < 7.7 ? 0.1 : p[1] < 70 ? Math.max(0.25, 1 - (p[2] - 2.9) * 0.09) : 0.3
  }
  ship('Ny Carlsberg Glyptotek', D ? 'copenhagen-glyptotek.detail' : 'copenhagen-glyptotek', [
    { part: brick, material: { ...finish('glyptotek-brick', 0xc4715a), floodlight: lit } },
    { part: stone, material: { ...PALETTE.stone, color: 0xd6cdbd, name: 'stone', floodlight: lit } },
    { part: granite, material: finish('glyptotek-granite', 0x8d857b) },
    { part: copper, material: finish('glyptotek-copper', 0x82b39c) },
    { part: lead, material: finish('glyptotek-lead', 0x5b5856) },
    { part: win, material: PALETTE.window },
  ], { bearing: 41.4, osm: 'relation/1322262', height: 38.82 }, D ? 40000 : 6500, D ? 1_500_000 : 250_000)
}
if (import.meta.main) { build(false); build(true) }
