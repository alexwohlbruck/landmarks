/**
 * Nationalmuseet (the National Museum of Denmark) in the Prince's Mansion,
 * Copenhagen — procedural, CC0-1.0, no textures. Writes the low model and
 * the detail model. bun generators/copenhagen-national-museum.ts
 *
 * Nicolai Eigtved's rococo palace of 1743–44: a low brick gate wing on
 * Frederiksholms Kanal with urns, statues and the royal arms, a court of
 * honour behind it, and the main house with five arched windows under a
 * carved pediment. Lauritz de Thurah enlarged the corner on
 * Stormgade in 1757. The museum's plain wings of 1929–38 (Mogens Clemmensen
 * and Arne Nystrøm) fill the rest of the block, with a long colonnade along Stormgade and the
 * entrance forecourt on Ny Vestergade.
 *
 * What is one building here: the whole block. OSM draws it as one outline
 * with four courts, and the aerial view shows every wing joined to the next
 * above ground, so palace and later wings are one model.
 *
 * Map frame: x = model east, y = model north, z up, metres. Placed at bearing
 * 326.6°: +x is the canal front, +y Stormgade, −y Ny Vestergade, −x Vester
 * Voldgade. Anchor 12.5748, 55.6747, inside the outline. The wall, turning
 * and shipping helpers come from copenhagen-rosenborg.ts.
 *
 * Evidence
 * - OSM relation/1989714: the outline and the four courts. It has no
 *   building:parts and no height. Way/1205872740: the covered passage
 *   across the garden court.
 * - Published: architects and dates (en.wikipedia "Prince's Mansion",
 *   da.wikipedia "Prinsens Palæ"). No published height was found.
 * - Photos, all EVIDENCE:
 *   - Ib Rasmussen, "Prinsens Palae Copenhagen", Public domain — the canal front; heights and every window measured on it.
 *     https://commons.wikimedia.org/wiki/File:Prinsens_Palae_Copenhagen.jpg
 *   - Vincents productions, "Københavnhøjhuse", CC BY 4.0 — roofs from the tower of Christiansborg; ridges, skylights and chimneys measured.
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavnh%C3%B8jhuse.jpg
 *   - Bob Collowan, "Christiansborg Palace (aerial view)", CC BY-SA 4.0 — the block from the air; courts, roofs and dormers measured.
 *     https://commons.wikimedia.org/wiki/File:Christiansborg_Palace_(aerial_view).jpg
 *   - Orf3us, "Udsigt mod Stormgade", CC BY-SA 4.0 — Vester Voldgade and the Stormgade corner; storeys and bays measured.
 *     https://commons.wikimedia.org/wiki/File:Udsigt_mod_Stormgade.jpg
 *   - Suicasmo, "Nationalmuseet 20180721", CC BY-SA 4.0 — the canal front in colour.
 *     https://commons.wikimedia.org/wiki/File:Nationalmuseet_20180721.jpg
 *   - xiquinhosilva, "Nationalmuseet - old main entrance", CC BY 2.0 — the gate, balustrade and statues.
 *     https://commons.wikimedia.org/wiki/File:Nationalmuseet_-_old_main_entrance.jpg
 *   - Poom!, "Prinsens Palæ - gate", CC BY-SA 2.0 — the gate, urns and corner house.
 *     https://commons.wikimedia.org/wiki/File:Prinsens_Pal%C3%A6_-_gate.jpg
 *   - bynyalcin, "København K, København, Denmark - panoramio (80)", CC BY 3.0 — the court side of the gate wing and its copper roof.
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_K,_K%C3%B8benhavn,_Denmark_-_panoramio_(80).jpg
 *   - bynyalcin, "København K, København, Denmark - panoramio (81)", CC BY 3.0 — the north wing and the gate wing from the court.
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_K,_K%C3%B8benhavn,_Denmark_-_panoramio_(81).jpg
 *   - Nico-dk, "Nationalmuseet kbh", CC BY-SA 3.0 — the corner house and its colonnade.
 *     https://commons.wikimedia.org/wiki/File:Nationalmuseet_kbh.jpg
 *   - Leif Jørgensen, "Prinsens Palais", CC BY-SA 4.0 — the pavilion and Ny Vestergade.
 *     https://commons.wikimedia.org/wiki/File:Prinsens_Palais.jpg
 *   - Richard Mortel from Riyadh, Saudi Arabia, "National Museum of Denmark, Copenhagen (2) (35596235203)", CC BY 2.0 — the forecourt on Ny Vestergade.
 *     https://commons.wikimedia.org/wiki/File:National_Museum_of_Denmark,_Copenhagen_(2)_(35596235203).jpg
 *   - xiquinhosilva, "Nationalmuseet - main entrance", CC BY 2.0 — the entrance and its carved windows.
 *     https://commons.wikimedia.org/wiki/File:Nationalmuseet_-_main_entrance.jpg
 *   - Orf3us, "Ny Vestergade (København)", CC BY 3.0 — the western block on Ny Vestergade.
 *     https://commons.wikimedia.org/wiki/File:Ny_Vestergade_(K%C3%B8benhavn).JPG
 *   - Leif Jørgensen, "Stormgade 2", CC BY-SA 3.0 — the Stormgade colonnade, looking east; bays counted.
 *     https://commons.wikimedia.org/wiki/File:Stormgade_2.jpg
 *   - Government of Thailand, "กรุงโคเปนเฮเกน ประเทศเดนมาร์ก 19ธันวาคม2552 (The Official Site of The Prime Minister of Thailand Photo b - Flickr - Abhisit Vejjajiva (7)", CC BY 2.0 — the colonnade under its balustrade, looking west.
 *     https://commons.wikimedia.org/wiki/File:%E0%B8%81%E0%B8%A3%E0%B8%B8%E0%B8%87%E0%B9%82%E0%B8%84%E0%B9%80%E0%B8%9B%E0%B8%99%E0%B9%80%E0%B8%AE%E0%B9%80%E0%B8%81%E0%B8%99_%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B9%80%E0%B8%97%E0%B8%A8%E0%B9%80%E0%B8%94%E0%B8%99%E0%B8%A1%E0%B8%B2%E0%B8%A3%E0%B9%8C%E0%B8%81_19%E0%B8%98%E0%B8%B1%E0%B8%99%E0%B8%A7%E0%B8%B2%E0%B8%84%E0%B8%A12552_(The_Official_Site_of_The_Prime_Minister_of_Thailand_Photo_b_-_Flickr_-_Abhisit_Vejjajiva_(7).jpg
 *
 * Measured by solving four cameras together (canal, tower, air, Vester
 * Voldgade) on the OSM plan with shared heights, the tower camera held at
 * the platform's 44 m; they agree within 3 to 4 pixels: palace eaves 12.2,
 * ridges 18.2–18.4, gate wing 5.8, pediment 15.9; museum wings' eaves 13.8,
 * ridges 21.6, glass roof 23. Expect ±0.5 m on the canal and ±1 m at the
 * back. Bays were counted: 31 on Vester Voldgade, 36 on Stormgade, 43 and
 * about 18 on Ny Vestergade, nine and eight in the forecourt.
 *
 * Estimated: where the wings' inner walls run under the roofs (OSM draws no
 * courts west of the forecourt), the hall's flat roof, the count of columns
 * under the balustrade (21, at the spacing of the rest), the low links in
 * the north courts, the height of the passage across the garden court (no
 * photo shows it), and the southern third of the garden court's west side,
 * drawn like the northern third.
 *
 * Roofs: the tower and aerial views show plain hipped roofs that run into
 * each other in clean hips and valleys, so wings that turn a corner share
 * their ridge's end, hip and valley. The corner on Ny Vestergade by the
 * forecourt is seen from the tower only; its eaves are estimated.
 *
 * Plain because no licensed photo shows them: the back of the main house,
 * the south wing towards both courts, the ground storey on the north side of
 * the garden court, and the small north courts.
 *
 * Simplified: carvings as blocks, no lettering on the gate, statues as plain
 * figures, stone, plaster and columns in one colour (six materials), the
 * skylights in window glass. Banners, benches, trees and the flag left out.
 *
 * Ground: the streets lie about 2.1 m over the lowest ground in the block
 * (Mapterhorn), so the walls run down to y = 0. Elevation 0.
 *
 * Night: no licensed night photo was found, so nothing is floodlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, Wall, arc, face, figure, grow, prism, profile, rectRing, ship, turned, up, wallsOf } from './copenhagen-rosenborg'

/** Street level over the lowest ground under the block. Heights below are given from the street. */
const G = 2.1
/** Foot of every wall, down to the model's base. */
const F = -G
/** Storeys, read on the canal front: string course, eaves, and the three window rows. */
const S = 4.45, E = 12.2
const GF: XY = [1.5, 3.9], MID: XY = [5.7, 8.1], TOP: XY = [10.15, 11.45]
/** The 1930s blocks are taller than the palace: eaves 13.8, ridge 21.6 (Vester Voldgade photo, tower and aerial views). */
const GF2: XY = [1.65, 4.15], MID2: XY = [6.05, 8.6], TOP2: XY = [10.65, 12.75]

const seq = (n: number, a: number, d: number) => Array.from({ length: n }, (_, i) => a + i * d)

function build(detail: boolean) {
  const brick = new Part(), plaster = new Part(), tile = new Part(), copper = new Part(), white = new Part(), win = new Part()

  /**
   * One wing: a counter-clockwise ring of four corners whose first side runs along the ridge, and the
   * two ridge ends. Walls take a part per side. `low` is the ring of the ground storey where it stands
   * back behind a colonnade, `shut` its side that another wing's wall already closes.
   * `roof` says how the roof ends where the wing meets another, at its sides 1 and 3 (a hipped end if left out):
   * 'open' runs on to the other wing's ridge, and a pair of normals is a turn: there the ring's end goes from the outer to
   * the inner corner and the normals are those of the other wing's walls at its two corners, so both roofs share one hip and one valley.
   * `at` sets a corner's eave and the point above its sweep by hand.
   */
  function wing(r: XY[], P: XY, Q: XY, zE: number, zR: number, mats: Part[], low?: XY[], shut = -1, roof: { r?: XY[]; at?: Record<number, [XY, XY]>; 1?: 'open' | [XY, XY]; 3?: 'open' | [XY, XY] } = {}) {
    const w = wallsOf(r), foot = low ? S - 0.1 : F
    w.forEach((q, i) => q.rect(mats[i], 0, q.L, foot, zE))
    if (low) { wallsOf(low).forEach((q, i) => { if (i !== shut) q.rect(plaster, 0, q.L, F, foot) }); face(plaster, up(r, foot), [0, 0, -1]) }
    profile(plaster, r, detail ? [[zE - 0.62, 0], [zE - 0.5, 0.12], [zE - 0.3, 0.18], [zE - 0.05, 0.45], [zE, 0.45]] : [[zE - 0.55, 0], [zE - 0.02, 0.45]])
    if (!low) profile(plaster, r, [[S - 0.16, 0], [S - 0.04, 0.14], [S + 0.14, 0]])
    else if (detail) profile(plaster, r, [[S - 0.5, 0.02], [S - 0.5, 0.12], [S - 0.05, 0.12], [S, 0.24], [S + 0.16, 0]])
    const o = roof.r ?? r, n = wallsOf(o).map((q): XY => [q.n[0], q.n[1]]), end = [undefined, roof[1], undefined, roof[3]]
    // The ring moved out by d, each corner by the two walls that meet there.
    const eave = (d: number, z: number) => o.map((c, i): V3 => {
      const set = roof.at?.[i]
      if (set) return [...set[d > 0 ? 0 : 1], z]
      const j = (i + 3) % 4, e = end[i % 2 ? i : j], long = i % 2 ? j : i, m = Array.isArray(e) ? e[i % 2 ? 0 : 1] : n[i % 2 ? i : j]
      const g = e === 'open' ? 0 : d, k = n[long][0] * m[1] - n[long][1] * m[0]
      return [c[0] + (d * m[1] - g * n[long][1]) / k, c[1] + (g * n[long][0] - d * m[0]) / k, z]
    })
    const a = eave(0.55, zE), b = eave(-0.95, zE + 0.98) // the eaves are swept
    face(plaster, a, [0, 0, -1])
    const p: V3 = [...P, zR], q: V3 = [...Q, zR]
    const out = (i: number): V3 => [n[i][0], n[i][1], 0.7]
    ;[[b[0], b[1], q, p], [b[1], b[2], q], [b[2], b[3], p, q], [b[3], b[0], p]].forEach((f, i) => {
      if (end[i]) return
      face(tile, f, out(i)); face(tile, [a[i], a[(i + 1) % 4], b[(i + 1) % 4], b[i]], out(i))
    })
    // ridge and hip tiles; a turn has a hip at its outer corner only
    const hip = (i: number, e: number) => {
      const t = end[e], [c, f] = e === 1 ? [Q, P] : [P, Q]
      if (!t || t === 'open') return !t
      const m = t[i % 2 ? 0 : 1]
      return m[0] * (c[0] - f[0]) + m[1] * (c[1] - f[1]) > 0
    }
    if (detail) { rib(tile, p, q, 0.14); for (const [i, e] of [[1, 1], [2, 1], [3, 3], [0, 3]]) if (hip(i, e)) rib(tile, b[i], e === 1 ? q : p, 0.14) }
    return w
  }
  /** A thin raised strip along a roof edge. */
  function rib(m: Part, a: V3, b: V3, h: number) {
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nx = ((b[1] - a[1]) / l) * h, ny = (-(b[0] - a[0]) / l) * h
    for (const s of [-1, 1]) face(m, [[a[0] + nx * s, a[1] + ny * s, a[2] - 0.06], [b[0] + nx * s, b[1] + ny * s, b[2] - 0.06], [b[0], b[1], b[2] + h], [a[0], a[1], a[2] + h]], [nx * s, ny * s, h])
  }

  /** Long walls: bare panes in the low model, fewer bars in the detail model. */
  const plain = new Set<Wall>()
  /** White casements: a cross of bars over the glass, more bars in the detail model. `head` arches the top. */
  function window(w: Wall, u: number, hw: number, z0: number, z1: number, o: { frame?: number; sill?: boolean; head?: number; d?: number } = {}) {
    const d = o.d ?? 0, h = o.head ?? 0
    if (!detail && plain.has(w)) { w.rect(win, u - hw + 0.08, u + hw - 0.08, z0 + 0.08, z1 - 0.08, d + 0.05); return }
    const shape = (g: number): XY[] => {
      if (!h) return [[u - hw - g, z0 - g], [u + hw + g, z0 - g], [u + hw + g, z1 + g], [u - hw - g, z1 + g]]
      const W = hw + g, H = h, R = (W * W + H * H) / (2 * H), a = (Math.asin(Math.min(1, W / R)) * 180) / Math.PI
      return [[u - W, z0 - g], [u + W, z0 - g], ...arc(u, z1 + g - R, R, 90 - a, 90 + a, detail ? 6 : 3)]
    }
    if (o.frame) { if (detail) w.solid(plaster, shape(o.frame), d, d + 0.09); else w.poly(plaster, shape(o.frame), d + 0.05) }
    const f = o.frame ? 0.09 : 0, k = detail ? 0.03 : 0.05
    w.poly(white, shape(0), d + f + k)
    const e = d + f + 2 * k, b = 0.09, top = z1 - h
    if (!detail) { w.rect(win, u - hw + 0.17, u + hw - 0.17, z0 + 0.17, z1 - 0.17 - h * 0.6, e); return }
    if (o.sill) { const a = u - hw - 0.12, c = u + hw + 0.12; w.rect(plaster, a, c, z0 - 0.16, z0, d + 0.14); face(plaster, [w.at(a, z0, d), w.at(c, z0, d), w.at(c, z0, d + 0.14), w.at(a, z0, d + 0.14)], [0, 0, 1]) }
    const tall = z1 - z0 > 1.6, mid = tall ? z0 + (z1 - z0) * 0.62 : z1
    const cells: XY[] = tall ? [[z0 + b, (z0 + mid) / 2 - 0.02], [(z0 + mid) / 2 + 0.02, mid - b / 2], [mid + b / 2, Math.min(top, z1 - b)]] : [[z0 + b, (z0 + z1) / 2 - 0.02], [(z0 + z1) / 2 + 0.02, z1 - b]]
    for (const s of [-1, 1]) for (const [a, c] of cells) for (const [x0, x1] of plain.has(w) ? [[b / 2, hw - b]] : [[b / 2, hw / 2 - 0.02], [hw / 2 + 0.02, hw - b]]) w.rect(win, s > 0 ? u + x0 : u - x1, s > 0 ? u + x1 : u - x0, a, c, e)
    if (h) for (const s of [-1, 1]) w.poly(win, s > 0 ? [[u + b / 2, top + 0.03], [u + hw - b, top + 0.03], [u + b / 2, z1 - b]] : [[u - hw + b, top + 0.03], [u - b / 2, top + 0.03], [u - b / 2, z1 - b]], e)
  }
  const row = (w: Wall, us: number[], hw: number, z: XY, o = {}) => { for (const u of us) window(w, u, hw, z[0], z[1], o) }
  /** Small cellar lights at the foot of a wall. */
  const cellar = (w: Wall, us: number[], hw = 0.6, d = 0) => { if (detail) for (const u of us) { w.rect(white, u - hw, u + hw, 0.12, 0.6, d + 0.04); w.rect(win, u - hw + 0.1, u + hw - 0.1, 0.2, 0.52, d + 0.07) } }
  /** Downpipes. */
  const pipes = (w: Wall, us: number[], z0 = 0.1, z1 = E - 0.5) => { if (detail) for (const u of us) w.box(tile, u - 0.07, u + 0.07, z0, z1, 0, 0.16) }

  /** A convex piece that stands free: front, back and edges. Its foot is on something and is left out. */
  function free(m: Part, w: Wall, pts: XY[], d0: number, d1: number, lid = true) {
    w.poly(m, pts, d1); face(m, pts.map(([u, z]) => w.at(u, z, d0)), [-w.n[0], -w.n[1], 0])
    const low = Math.min(...pts.map((q) => q[1])) + 1e-6, um = pts.reduce((s, q) => s + q[0], 0) / pts.length, zm = pts.reduce((s, q) => s + q[1], 0) / pts.length
    pts.forEach((q, i) => {
      const r = pts[(i + 1) % pts.length], a = (q[0] + r[0]) / 2 - um, b = (q[1] + r[1]) / 2 - zm
      if ((q[1] <= low && r[1] <= low) || (!lid && Math.abs(a) < 1e-6)) return
      face(m, [w.at(...q, d0), w.at(...r, d0), w.at(...r, d1), w.at(...q, d1)], [w.t[0] * a, w.t[1] * a, b])
    })
  }
  const freeBox = (m: Part, w: Wall, u0: number, u1: number, z0: number, z1: number, d0: number, d1: number, lid = true) => free(m, w, [[u0, z0], [u1, z0], [u1, z1], [u0, z1]], d0, d1, lid)

  function balustrade(w: Wall, u0: number, u1: number, z0: number, z1: number, step: number, d = 0, m_ = plaster) {
    if (!detail) { freeBox(m_, w, u0, u1, z0, z1, d - 0.36, d); return }
    const th = 0.36, n = Math.max(1, Math.round((u1 - u0) / step)), k = (u1 - u0) / n
    freeBox(m_, w, u0, u1, z0, z0 + 0.16, d - th, d); freeBox(m_, w, u0, u1, z1 - 0.16, z1, d - th - 0.05, d + 0.05)
    for (let i = 0; i <= n; i++) freeBox(m_, w, Math.max(u0, u0 + i * k - 0.32), Math.min(u1, u0 + i * k + 0.32), z0, z1 - 0.08, d - th - 0.04, d + 0.04, false)
    for (let i = 0; i < n; i++) {
      const a = u0 + i * k + 0.32, b = a + k - 0.64
      const m = Math.max(2, Math.round((b - a) / 0.42))
      for (let j = 0; j < m; j++) { const c = a + ((j + 0.5) * (b - a)) / m; freeBox(m_, w, c - 0.08, c + 0.08, z0 + 0.12, z1 - 0.12, d - 0.27, d - 0.1, false) }
    }
  }
  const urn = (x: number, y: number, z: number) => turned(plaster, x, y, detail ? [[z, 0.26], [z + 0.2, 0.14], [z + 0.45, 0.32], [z + 0.8, 0.36], [z + 0.95, 0.2], [z + 1.15, 0.12], [z + 1.35, 0]] : [[z, 0.18], [z + 0.7, 0.34], [z + 1.3, 0]], detail ? 8 : 4)
  /** The royal arms with a crown and two seated figures. */
  function arms(w: Wall, u: number, z: number, d: number) {
    const p = w.at(u, z, d - 0.25)
    free(plaster, w, [[u - 1.6, z], [u + 1.6, z], [u + 1.0, z + 0.5], [u - 1.0, z + 0.5]], d - 0.5, d)
    free(plaster, w, [[u - 0.6, z + 0.4], [u + 0.6, z + 0.4], [u + 0.72, z + 1.1], [u + 0.4, z + 1.6], [u - 0.4, z + 1.6], [u - 0.72, z + 1.1]], d - 0.45, d + 0.05)
    turned(plaster, p[0], p[1], [[z + 1.55, 0.3], [z + 1.75, 0.36], [z + 1.98, 0.12], [z + 2.1, 0]], 6)
    if (detail) for (const s of [-1, 1]) { const q = w.at(u + s * 1.02, z, d - 0.25); figure(plaster, q[0], q[1], z + 0.3, 1.25) }
  }
  /** A copper dormer with an arched front, on a slope that faces `n`. */
  function dormer(x: number, y: number, z: number, n: XY, m = copper) {
    const t: XY = [-n[1], n[0]], c: XY = [x + n[0] * 0.55, y + n[1] * 0.55]
    const w = new Wall([c[0] - t[0] * 0.62, c[1] - t[1] * 0.62], [c[0] + t[0] * 0.62, c[1] + t[1] * 0.62])
    if (!detail) { w.box(m, 0, 1.24, z - 0.6, z + 0.75, -1.7, 0); w.rect(win, 0.2, 1.04, z - 0.4, z + 0.55, 0.05); return }
    w.solid(m, [[0, z - 0.6], [1.24, z - 0.6], [1.24, z + 0.62], [0.95, z + 0.78], [0.62, z + 0.84], [0.29, z + 0.78], [0, z + 0.62]], -1.7, 0)
    w.rect(white, 0.16, 1.08, z - 0.42, z + 0.6, 0.03); w.rect(win, 0.24, 0.58, z - 0.34, z + 0.52, 0.06); w.rect(win, 0.66, 1.0, z - 0.34, z + 0.52, 0.06)
  }
  const chimney = (x: number, y: number, z0: number, z1: number, hx: number, hy: number, m = plaster) => {
    prism(m, rectRing(x - hx, y - hy, x + hx, y + hy), z0, z1)
    if (detail) prism(m, rectRing(x - hx - 0.08, y - hy - 0.08, x + hx + 0.08, y + hy + 0.08), z1 - 0.3, z1 - 0.12)
  }
  /** Up to the soffit: that of a wing at S - 0.1 (in the detail model its architrave hides the gap), of the open colonnade at 4. */
  const column = (x: number, y: number, top = S - 0.1) => turned(plaster, x, y, detail ? [[F, 0.36], [2.0, 0.35], [3.62, 0.3], [3.72, 0.4], [3.84, 0.44], [4, 0.44]] : [[F, 0.37], [top, 0.32]], detail ? 8 : 4, detail)

  // ---------------------------------------------------------------- the Prince's Mansion, 1743-44
  // South wing: brick to the canal and the court, plaster along Ny Vestergade.
  const sv = wing([[46, -43.67], [85.8, -44.2], [85.8, -33.97], [46, -33.6]], [46, -38.7], [79.8, -39.1], E, 18.4, [plaster, brick, brick, plaster], undefined, -1, { 3: 'open' })
  // Its longer western part, a little higher, ending at the forecourt.
  const sw = wing([[-11.2, -42.93], [46.3, -43.67], [46.3, -32.95], [-8, -32.95]], [-1.28, -38], [46.3, -38.4], E + 0.5, 19.5, [plaster, plaster, plaster, plaster], undefined, -1, { 1: 'open', 3: 'open', at: { 0: [[-11.75, -43.48], [-11.75, -41.98]], 3: [[2, -32.4], [2, -33.9]] } })
  // Main house between the court of honour and the garden.
  const mh = wing([[58.24, -38.7], [58.24, 12], [44.1, 12], [44.1, -38.7]], [51.2, -38.7], [51.2, 13.5], 12.0, 18.3, [brick, brick, plaster, plaster], undefined, -1, { r: [[58.24, -38.7], [58.24, 13.5], [44.1, 13.5], [44.1, -38.7]], 1: 'open', 3: 'open' })
  // North wing, and the corner house on the canal and Stormgade.
  const nw = wing([[44, 7.6], [80, 7.6], [80, 16.6], [44, 16.6]], [44, 13.4], [80, 13.8], E, 18.4, [brick, brick, plaster, plaster], undefined, -1, { r: [[44, 7.6], [85.8, 7.6], [74.3, 16.6], [44, 16.6]], 1: [[1, 0], [-1, 0]], 3: 'open' })
  const nc = wing([[85.8, 7.6], [85.7, 37.1], [74.3, 36.85], [74.3, 7.6]], [80, 13.8], [80, 32], E, 18.4, [plaster, plaster, plaster, brick], [[85.8, 7.6], [85.8, 27.4], [74.3, 27.4], [74.3, 7.6]], 3, { r: [[85.8, 7.6], [85.7, 37.1], [74.3, 26.98], [74.3, 16.6]], 1: [[0, 1], [0, -1]], 3: [[0, 1], [0, -1]] })
  const sg = wing([[50, 26.9], [80, 27], [80, 36.98], [50, 36.36]], [54.6, 31.8], [80, 32], E, 18.4, [plaster, plaster, plaster, plaster], [[50, 26.9], [81.8, 27], [81.8, 33.5], [50, 32.9]], -1, { r: [[50, 26.9], [74.3, 26.98], [85.7, 37.1], [50, 36.36]], 1: [[-1, 0], [1, 0]] })

  // Canal front of the three-bay pavilion and of the corner house. u runs north.
  const canal = new Wall([85.8, -44.2], [85.8, 37.1]), cu = (y: number) => y + 44.2
  const PAV = [-41.75, -39.1, -36.4], N1 = [9.98, 12.6, 15.2], N2 = [19.15, 21.5, 23.75, 26.05], N3 = [29.9, 32.3, 34.7]
  for (const [ys, fr] of [[PAV, 0.24], [N1, 0.2], [N2, 0.16], [N3, 0.18]] as [number[], number][]) {
    const us = ys.map(cu), d = ys === N1 ? 0.05 : 0 // N1 stands in a brick facing
    row(canal, us, 0.76, TOP, { frame: fr, d }); row(canal, us, 0.76, MID, { frame: fr, d })
    if (ys !== N3) { row(canal, us, 0.78, GF, { frame: fr, head: 0.24, d }); cellar(canal, us, 0.6, d) }
    if (detail && ys !== N2) for (const u of us) canal.box(ys === N3 ? plaster : brick, u - 0.95, u + 0.95, 8.75, 9.7, d, d + 0.06)
  }
  // The north house's first three bays are brick, the rest plaster.
  canal.rect(brick, cu(7.6), cu(17.87), F, S - 0.1, 0.05); canal.rect(brick, cu(7.6), cu(17.87), S + 0.09, E - 0.57, 0.05)
  pipes(canal, [cu(17.87), cu(27.4)]); 
  if (detail) for (const [a, b] of [[-44.2, -43.3], [-34.9, -33.97], [7.6, 8.6]]) for (const z of seq(a > 0 ? 8 : 9, 0.7, 0.42)) canal.box(brick, cu(a), cu(b), z, z + 0.34, a > 0 ? 0.05 : 0, a > 0 ? 0.11 : 0.06)
  // Loggia at the corner of Stormgade: a pier at each end and two columns.
  for (const [a, b] of [[27.4, 28.5], [35.7, 37.1]]) prism(plaster, rectRing(84.5, a, 85.76, b), F, S - 0.1)
  for (const y of [30.9, 33.3]) column(85.2, y)
  // The parapet over the plaster middle of the corner house.
  balustrade(canal, cu(20.6), cu(24.9), E, E + 1.15, 2.1, 0.3)

  // The gate wing across the court: low, brick, under a balustrade.
  const gateRing = rectRing(77.6, -34.2, 85.75, 7.9)
  prism(brick, gateRing, F, 4.6, null)
  const front = new Wall([85.75, -34.2], [85.75, 7.9]), back = new Wall([77.6, 7.9], [77.6, -34.2])
  const fy = (y: number) => y + 34.2, by = (y: number) => 7.9 - y, MIDY = -12.95
  const OUT = [-32.75, -30.35, -27.95, -25.6, -23.15], IN = [-19.35, -16.1]
  const all = (l: number[]) => [...l, ...l.map((y) => 2 * MIDY - y)]
  front.box(brick, fy(-21.85), fy(-4.1), F, 4.6, 0, 0.3)
  profile(plaster, gateRing, [[4.5, 0], [4.62, 0.2], [4.85, 0.42], [4.9, 0.42], [4.9, 0]], true) // closed, for the gutter behind the balustrade shows
  front.box(plaster, fy(-21.95), fy(-4.0), 4.5, 4.9, 0.3, 0.7)
  row(front, all(OUT).map(fy), 0.76, [1.55, 3.92], { head: 0.24 }); cellar(front, all(OUT).map(fy))
  row(front, all(IN).map(fy), 0.74, [1.58, 4.0], { frame: 0.24, head: 0.26, d: 0.3 })
  if (detail) for (const u of all(IN).map(fy)) { front.rect(white, u - 0.75, u + 0.75, 0.12, 0.58, 0.34); front.rect(win, u - 0.65, u + 0.65, 0.2, 0.5, 0.37) }
  row(back, all(OUT).map(by), 0.74, [1.5, 3.85], detail ? { sill: true } : {}); row(back, all(IN).map(by), 0.74, [1.5, 3.85], { frame: 0.2 }); cellar(back, all([...OUT.slice(1), ...IN]).map(by), 0.55)
  // The gate, black doors in a stone frame, on both sides.
  for (const [w, u, d] of [[front, fy(MIDY), 0.3], [back, by(MIDY), 0]] as [Wall, number, number][]) {
    const g = (hw: number, top: number): XY[] => { const R = (hw * hw + 0.36) / 1.2, a = (Math.asin(hw / R) * 180) / Math.PI; return [[u - hw, F], [u + hw, F], ...arc(u, top - R, R, 90 - a, 90 + a, detail ? 8 : 4)] }
    w.solid(plaster, g(1.78, 4.12), d, d + 0.16); w.poly(tile, g(1.42, 3.8), d + (detail ? 0.2 : 0.21))
    if (detail) {
      w.box(plaster, u - 0.95, u + 0.95, 4.0, 4.5, d, d + 0.2)
      if (w === front) for (const s of [-1, 1]) for (const z of seq(6, 0.1, 0.5)) for (const x of [0.12, 0.76]) w.box(tile, s > 0 ? u + x : u - x - 0.5, s > 0 ? u + x + 0.5 : u - x, z, z + 0.4, d + 0.2, d + 0.26)
    }
    freeBox(plaster, w, u - 1.85, u + 1.85, 4.9, 5.95, d - 0.4, d + 0.12)
    arms(w, u, 5.95, d)
  }
  balustrade(front, 0.25, fy(-21.85), 4.9, 5.8, 2.6, 0.05); balustrade(front, fy(-21.85), fy(MIDY) - 1.85, 4.9, 5.8, 3.0, 0.35)
  balustrade(front, fy(MIDY) + 1.85, fy(-4.05), 4.9, 5.8, 3.0, 0.35); balustrade(front, fy(-4.05), front.L - 0.31, 4.9, 5.8, 2.6, 0.05)
  balustrade(back, 0.31, by(MIDY) - 1.85, 4.9, 5.8, 2.6, 0.05); balustrade(back, by(MIDY) + 1.85, back.L - 0.25, 4.9, 5.8, 2.6, 0.05)
  for (const y of [-20.2, -17.3, -8.5, -5.5]) figure(plaster, 85.88, y, 5.8, 1.75, detail)
  for (const y of [-31.6, -29.0, -26.4, -23.9]) for (const q of [y, 2 * MIDY - y]) urn(85.62, q, 5.8)
  // Its copper roof, with standing seams.
  {
    const r = rectRing(78.1, -33.9, 85.3, 7.6), a = up(r, 4.95), p: V3 = [81.7, -30.5, 6.15], q: V3 = [81.7, 4.2, 6.15]
    face(copper, [a[1], a[2], q, p], [1, 0, 1]); face(copper, [a[3], a[0], p, q], [-1, 0, 1]); face(copper, [a[0], a[1], p], [0, -1, 1]); face(copper, [a[2], a[3], q], [0, 1, 1])
    if (detail) for (const y of seq(38, -30.2, 0.92)) for (const s of [-1, 1]) rib(copper, [81.7 + s * 3.55, y, 5.0], [81.7, y, 6.15], 0.05)
  }
  turned(white, 84.4, -12.7, [[5.8, 0.09], [13.5, 0.05], [13.6, 0]], 5)

  // Court of honour: main house with five tall arched windows under a carved pediment.
  const court = mh[0], mu = (y: number) => y + 38.7
  const C5 = [-19.5, -16.35, -13.0, -9.75, -6.65], SIDE = [-3.35, -0.98, 1.38, 3.75, 6.1], sides = [...SIDE, ...SIDE.map((y) => 2 * MIDY - y)]
  court.box(brick, mu(-21.7), mu(-4.25), F, 12.0, 0, 0.45)
  for (const y of sides) { window(court, mu(y), 0.72, 10.05, 11.3); window(court, mu(y), 0.72, 5.9, 8.4, { sill: true }); window(court, mu(y), 0.72, 1.8, 4.2, { sill: true }) }
  cellar(court, sides.map(mu), 0.5)
  for (const y of C5) window(court, mu(y), 0.8, 6.1, 9.9, { frame: 0.2, head: 0.72, d: 0.45 })
  for (const y of C5) if (y !== C5[2]) window(court, mu(y), 0.75, 1.8, 4.1, { frame: 0.15, d: 0.45 })
  court.box(plaster, mu(-14.3), mu(-11.7), F, 3.6, 0.45, 0.65); court.rect(tile, mu(-13.75), mu(-12.25), F, 3.1, 0.7); court.box(plaster, mu(-14.6), mu(-11.4), 3.6, 3.85, 0.45, 0.95)
  court.box(plaster, mu(-21.7), mu(-4.25), S - 0.15, S + 0.12, 0.45, 0.58)
  {
    const a = mu(-22.0), b = mu(-3.95), c = (a + b) / 2
    court.box(plaster, a, b, 11.95, 12.35, 0, 0.8)
    court.poly(plaster, [[a, 12.35], [b, 12.35], [c, 15.75]], 0.5)
    for (const [m, n] of [[[a, 12.35], [c, 16]], [[c, 16], [b, 12.35]]] as [XY, XY][]) {
      court.solid(plaster, [[m[0], m[1]], [n[0], n[1]], [n[0], n[1] - 0.42], [m[0], m[1] - 0.05]], 0.45, 0.8)
      const s = m[0] < c - 1 ? -1 : 1 // copper over the pediment, running back into the tiles
      face(copper, [court.at(m[0], m[1] + 0.03, 0.85), court.at(n[0], n[1] + 0.03, 0.85), court.at(n[0], n[1] + 0.03, -5.0), court.at(m[0], m[1] + 0.03, -5.0)], [0, s, 2])
    }
    // The carving: one ragged outline, highest at the royal arms in the middle.
    const H = detail ? [0.3, 0.5, 0.42, 0.85, 0.7, 1.2, 1.0, 1.55, 1.9, 2.15] : [0.35, 0.9, 1.3, 2.1], st_ = 5.4 / (H.length - 1)
    for (const k of [-1, 1]) for (let q = 0; q < H.length - 1; q++) {
      const x0 = k * (5.4 - q * st_), x1 = k * (5.4 - (q + 1) * st_)
      court.solid(white, [[c + x0, 12.5], [c + x1, 12.5], [c + x1, 12.5 + H[q + 1]], [c + x0, 12.5 + H[q]]], 0.5, 0.62 + 0.03 * (q % 3))
    }
    if (detail) court.solid(plaster, [[c - 0.42, 12.9], [c, 12.7], [c + 0.42, 12.9], [c + 0.42, 13.7], [c - 0.42, 13.7]], 0.6, 0.8)
  }
  pipes(court, [mu(-21.9), mu(-4.05)], 0.1, 11.7)
  // The north wing towards the court: eleven bays, two pipes.
  const nCourt = nw[0], nu = (x: number) => x - 44, FL = seq(11, 60.0, 2.33)
  row(nCourt, FL.map(nu), 0.66, TOP, { sill: true }); row(nCourt, FL.map(nu), 0.66, MID, { sill: true }); row(nCourt, FL.filter((x) => x < 77).map(nu), 0.66, GF, { sill: true })
  pipes(nCourt, [nu(77.1)])
  for (const x of [61, 67.6, 74.2, 80.8]) { dormer(x, 9.2, 13.8, [0, -1]); if (x < 80) dormer(x, -35.6, 13.75, [0, 1]) }
  dormer(84.2, -39.1, 13.8, [1, 0]); for (const y of [12.6, 22.6, 32.3]) dormer(84.2, y, y === 22.6 ? 14.3 : 13.8, [1, 0])

  // Stormgade side of the corner house: thirteen bays over thirteen columns.
  const st = new Wall([85.7, 37.1], [50, 36.36]), SB = seq(13, 1.75, 2.62)
  plain.add(st)
  SB.forEach((u, i) => {
    window(st, u, 0.6, TOP[0], TOP[1], { sill: true })
    window(st, u, 0.6, MID[0] - 0.1, MID[1], [2, 3, 9, 10].includes(i) ? { frame: 0.12, head: 0.5 } : { sill: true })
    if (i) { const p = st.at(u - 1.31, 0, -0.45); column(p[0], p[1]) }
  })
  { const p = st.at(35.0, 0, -0.45); column(p[0], p[1]) }
  pipes(st, [2.95, 11.0, 21.4, 32.0], S)

  // ---------------------------------------------------------------- Ny Vestergade
  const nv = new Wall([-10.9, -42.93], [85.8, -44.2]), NV = seq(43, 1.9, 2.2)
  plain.add(nv)
  NV.forEach((q, k) => {
    const u = nv.L - q, up_ = q > 39.7 ? 0.25 : 0
    window(nv, u, 0.6, 9.95 + up_, 11.6 + up_, { sill: true }); window(nv, u, 0.6, MID[0] + up_, MID[1] + up_, { sill: true })
    if (k !== 11) window(nv, u, 0.6, GF[0], GF[1], { sill: true })
    else { nv.solid(plaster, [[u - 1.25, F], [u + 1.25, F], ...arc(u, 2.75, 1.25, 0, 180, detail ? 8 : 5)], 0, 0.12); nv.poly(tile, [[u - 0.98, F], [u + 0.98, F], ...arc(u, 2.7, 0.98, 0, 180, detail ? 8 : 5)], 0.17) }
  })
  if (detail) cellar(nv, NV.filter((_, k) => k !== 11).map((q) => nv.L - q), 0.42)
  nv.rect(brick, nv.L - 0.75, nv.L, F, E - 0.62, 0.05)
  pipes(nv, [1.1, 18.4, 35.6, 53, 74, 95.6].map((q) => nv.L - q))
  for (const x of [38.1, 29.2, 20.3, 11.4, 2.6]) dormer(x, -41.0, 14.6, [0, -1])
  // The higher roof ends in a slated verge over the lower one, as the aerial view shows.
  { const X0 = 46.0, X1 = 46.78, top: XY[] = [[-44.2, E + 0.55], [-42.7, E + 1.65], [-38.4, 19.68], [-33.9, E + 1.65], [-32.4, E + 0.55]]
    for (let i = 0; i < 4; i++) {
      const [[y0, z0], [y1, z1]] = [top[i], top[i + 1]]
      face(tile, [[X0, y0, z0], [X1, y0, z0], [X1, y1, z1], [X0, y1, z1]], [0, z0 - z1, y1 - y0])
      for (const [x, n] of [[X0, -1], [X1, 1]]) face(tile, [[x, y0, z0], [x, y1, z1], [x, y1, z1 - 2.2], [x, y0, z0 - (i === 0 ? 0 : 2.2)]], [n, 0, 0])
    }
    prism(plaster, rectRing(45.9, -43.6, 46.37, -33.3), F, E + 0.5)
    const foot = rectRing(X0 - 0.05, -44.25, X1 + 0.05, -43.5); prism(plaster, foot, E - 0.1, E + 0.55, null); face(plaster, up(foot, E - 0.1), [0, 0, -1]) } // the foot closes the cornices

  // ---------------------------------------------------------------- the museum's wings of 1929-38
  const W = 13.8, R = 21.6
  // Vester Voldgade's corners, askew to the rest: `on` goes a metres along it and b into the block.
  const SWc: XY = [-72.7, -42.0], NWc: XY = [-93.6, 33.4], dv: XY = [-0.2671, 0.9637], iv: XY = [0.9637, 0.2671]
  const on = (o: XY, a: number, b: number): XY => [o[0] + dv[0] * a + iv[0] * b, o[1] + dv[1] * a + iv[1] * b]
  // Its ridge's ends, and the courtyard corners of the two turns.
  const vi: XY = [-iv[0], -iv[1]], SR = on(SWc, 5.5, 7.5), NR = on(NWc, -9.4, 7.5), SWi = on(SWc, 11.2, 15), NWi = on(NWc, -19.21, 15)
  const gw = wing([[4.45, -41], [4.45, 22.2], [-11.2, 22.2], [-11.2, -41]], [-3.4, -36.56], [-3.4, 14.6], W, R, [plaster, plaster, plaster, plaster], undefined, -1, { r: [[4.45, -42.5], [4.45, 6.97], [-11.2, 22.2], [-11.2, -42.75]], 1: [[0, -1], [0, 1]], 3: 'open', at: { 0: [[5, -41.26], [3.5, -41.26]], 3: [[-11.75, -41.9], [-10.25, -41.23]] } })
  // Towards Ny Vestergade the slope of the lower wing runs on up into this one's hip, one plane, as the tower view shows.
  { const e = E + 0.5, hip: V3[] = [[-11.75, -41.98, e + 0.98], [-11.75, -41.9, W], [-10.25, -41.23, W + 0.98], [-3.4, -36.56, R], [-1.28, -38, 19.5]]
    face(tile, hip, [0, -1, 0.7])
    face(tile, [[-11.75, -43.48, e], hip[0], hip[1], [-11.75, -41.9, e]], [-1, 0, 0])
    prism(plaster, rectRing(-11.2, -42.85, -8, -40.9), F, e - 0.05, null)
    if (detail) { rib(tile, hip[2], hip[3], 0.14) } }
  const gn = wing([[0, 6.9], [46, 7.05], [46, 22.2], [0, 22.1]], [-3.4, 14.6], [46, 14.6], W, R, [plaster, plaster, plaster, plaster], undefined, -1, { r: [[4.45, 6.97], [46, 7.05], [46, 22.2], [-11.2, 22.2]], 3: [[-1, 0], [1, 0]] })
  const fb = wing([[-34, -19.1], [-4, -19.9], [-4, -5], [-34, -5]], [-35.3, -12.6], [-3.4, -12.6], W, R, [plaster, plaster, plaster, plaster], undefined, -1, { r: [[-35.3, -19.07], [-3.4, -19.92], [-3.4, -5], [-35.3, -5]], 1: 'open', 3: 'open' })
  const fw = wing([[-28.05, -42.6], [-28.05, 27], [-42.6, 27], [-42.6, -42.4]], [-35.3, -35], [-35.3, 27.3], W, R, [plaster, plaster, plaster, plaster], undefined, -1, { r: [[-28.05, -42.9], [-28.05, 27.3], [-42.6, 27.3], [-42.6, -27.45]], 1: 'open', 3: [[0, 1], [0, -1]] })
  const ny = wing([[-68, -42.1], [-28.1, -42.9], [-28.1, -27.6], [-68, -27.2]], SR, [-35.3, -35], W, R, [plaster, plaster, plaster, plaster], undefined, -1, { r: [SWc, [-28.05, -42.9], [-42.6, -27.45], SWi], 1: [[1, 0], [-1, 0]], 3: [iv, vi] })
  // Vester Voldgade, and Stormgade over its long colonnade.
  const vv = wing([on(SWc, -4.45, 15), on(NWc, -3.95, 15), NWc, SWc], SR, NR, W, R, [plaster, plaster, plaster, plaster], [on(SWc, -4.45, 15), on(NWc, -7.2, 15), on(NWc, -3.4, 0), SWc], -1, { r: [SWi, NWi, NWc, SWc], 1: [[0, -1], [0, 1]], 3: [[0, -1], [0, 1]] })
  const EX = -2.5, sy = (x: number) => 33.4 + (x + 93.6) * 0.02064
  const sgw = wing([on(NWc, -15.4, 0), [EX, 20.4], [EX, sy(EX)], NWc], NR, [EX - 7.6, 27.8], W, R, [plaster, plaster, plaster, plaster], [on(NWc, -15.4, 0), [EX, 20.4], [EX, sy(EX) - 3.4], on(NWc, -3.5, 0)], -1, { r: [NWi, [EX, 20.4], [EX, sy(EX)], NWc], 3: [vi, iv] })

  // Stormgade: thirty-nine bays, a column to each; then the open colonnade under a balustrade.
  const sl = new Wall([EX, sy(EX)], NWc), SN = 36, sp = (sl.L - 1.9) / SN
  plain.add(sl)
  for (let i = 0; i < SN; i++) {
    const u = 0.95 + (i + 0.5) * sp
    window(sl, u, 0.62, TOP2[0], TOP2[1], { sill: true }); window(sl, u, 0.62, MID2[0], MID2[1], { sill: true })
    if (i) { const p = sl.at(0.95 + i * sp, 0, -0.5); column(p[0], p[1]) }
  }
  pipes(sl, seq(6, 0.95 + 6 * sp, 6 * sp).slice(0, 5), S, W - 0.5)
  { const q = [sl.at(0, 0, -0.03), sl.at(1.3, 0, -0.03), sl.at(1.3, 0, -1.1), sl.at(0, 0, -1.1)].map((p) => [p[0], p[1]] as XY); prism(plaster, q, F, S)
    const c = [on(NWc, -1.5, 0.03), on(NWc, -1.5, 1.4), on(NWc, 0.35, 1.4), on(NWc, -0.02, 0.03)]; prism(plaster, c, F, S - 0.05) }
  const tr = new Wall([50, 36.36], [EX, sy(EX)]), TN = 21, tp = tr.L / TN
  {
    const c = (d: number, u: number): XY => { const p = tr.at(u, 0, d); return [p[0], p[1]] }
    const beam = [c(-3.4, 0), c(0, 0), c(0, tr.L), c(-3.4, tr.L)]
    prism(plaster, beam, S - 0.45, 5.0); face(plaster, up(beam, S - 0.45), [0, 0, -1])
    tr.rect(plaster, 0, tr.L, F, S - 0.45, -3.3); face(plaster, [tr.at(0, F, -3.4), tr.at(tr.L, F, -3.4), tr.at(tr.L, S - 0.45, -3.4), tr.at(0, S - 0.45, -3.4)], [-tr.n[0], -tr.n[1], 0]); tr.box(plaster, 0, tr.L, S - 0.1, S + 0.1, 0, 0.18)
    for (let i = 1; i < TN; i++) column(...c(-0.45, i * tp), 4)
    balustrade(tr, 0, tr.L, 5.0, 5.95, tp * 2, 0)
  }
  // The gable end over it.
  const eg = sgw[1]
  for (const u of [2.4, 5.2, 8.0, 10.8]) { window(eg, u, 0.68, TOP2[0], TOP2[1], { sill: true }); window(eg, u, 0.68, 6.2, 8.6, { sill: true }) }

  // Vester Voldgade: thirty-one bays about a door between quoined strips, a parapet over it.
  const vf = vv[2] // the street side
  plain.add(vf)
  const VP = (vf.L - 2.4) / 31
  for (let i = 0; i < 31; i++) {
    const u = 1.2 + (i + 0.5) * VP
    window(vf, u, 0.64, TOP2[0], TOP2[1], { sill: true }); window(vf, u, 0.64, MID2[0], MID2[1], { sill: true })
    if (i > 0 && i !== 15) { window(vf, u, 0.64, GF2[0], GF2[1], { sill: true }); if (detail) cellar(vf, [u], 0.45) }
  }
  { const c = vf.L / 2
    vf.box(plaster, c - 1.6, c + 1.6, F, 4.2, 0, 0.18); vf.rect(tile, c - 0.95, c + 0.95, F, 3.5, 0.23)
    balustrade(vf, c - 4.7, c + 4.7, W, W + 1.4, 9.4, 0.3, white); freeBox(white, vf, c - 4.7, c + 4.7, W, W + 1.4, 0, 0.2)
    pipes(vf, [3, 8, 13, 18, 23, 28].map((k) => 1.2 + k * VP), 0.1, W - 0.5) }

  // Ny Vestergade, western block.
  const nw2 = new Wall(SWc, [-28.1, -42.9]), N18 = seq(18, 1.75, 2.42)
  plain.add(nw2)
  for (const u of N18) for (const z of [TOP2, MID2, GF2]) window(nw2, u, 0.64, z[0], z[1], { sill: true })
  if (detail) cellar(nw2, N18, 0.45)
  pipes(nw2, [5.4, 22.3, 36.8], 0.1, W - 0.5)

  // The forecourt: nine bays each side, eight at the back with the entrance in the middle.
  const fe = new Wall([-28.05, -42.9], [-28.05, -19.1]), fo = new Wall([-11.2, -19.9], [-11.2, -42.9]), bk = new Wall([-28.05, -19.27], [-11.2, -19.72])
  plain.add(fe); plain.add(fo)
  for (const w of [fe, fo]) for (const u of seq(9, w === fe ? 1.7 : 1.5, 2.55)) for (const z of [TOP2, MID2, GF2]) window(w, u, 0.66, z[0], z[1], { sill: true, d: 0.03 })
  if (detail) for (const w of [fe, fo]) pipes(w, [w === fe ? 11.7 : 11.4], 0.1, W - 0.5)
  const bc = bk.L / 2
  for (let i = 0; i < 8; i++) {
    const u = bc + (i - 3.5) * 2.08, mid = i === 3 || i === 4
    window(bk, u, 0.6, TOP2[0], TOP2[1], mid ? { frame: 0.16 } : { sill: true }); window(bk, u, 0.62, MID2[0], MID2[1], mid ? { frame: 0.2 } : { sill: true })
    if (!mid) window(bk, u, 0.6, GF2[0], GF2[1], { sill: true })
    else { // two carved windows over the door
      bk.box(plaster, u - 0.95, u + 0.95, 8.85, 9.1, 0, 0.35); bk.solid(plaster, [[u - 0.7, 9.1], [u + 0.7, 9.1], [u + 0.3, 9.7], [u, 9.9], [u - 0.3, 9.7]], 0, 0.22); bk.box(plaster, u - 0.9, u + 0.9, 5.5, 5.8, 0, 0.3)
    }
  }
  bk.solid(plaster, [[bc - 1.25, F], [bc + 1.25, F], ...arc(bc, 2.65, 1.25, 0, 180, detail ? 10 : 6)], 0, 0.1); bk.poly(tile, [[bc - 1.02, F], [bc + 1.02, F], ...arc(bc, 2.6, 1.02, 0, 180, detail ? 10 : 6)], 0.15)
  { const RR = 5.2, a = (Math.asin(2.95 / RR) * 180) / Math.PI, top = W + 1.65
    bk.solid(plaster, [[bc - 2.95, W - 0.1], [bc + 2.95, W - 0.1], ...arc(bc, top - RR, RR, 90 - a, 90 + a, detail ? 10 : 6)], -1.6, 0.5)
    if (detail) bk.solid(white, arc(bc, W + 0.75, 0.42, 0, 324, 9), 0.5, 0.58) }
  for (const x of [-26.3, -13.0]) chimney(x, -12.6, 18.5, 23.6, 0.55, 1.1)

  // The garden court: the west side in three fives, the north side in two rows over the bushes.
  const gWest = gw[0], gy = (y: number) => y + 41
  plain.add(gWest); plain.add(gn[0])
  for (const y of [...seq(5, -4.2, 2.42), ...seq(5, -32.0, 2.42)]) for (const z of [TOP2, MID2, GF2]) window(gWest, gy(y), 0.66, z[0], z[1], { sill: true })
  for (const y of seq(5, -19.6, 3.15)) { window(gWest, gy(y), 0.6, TOP2[0] + 0.9, TOP2[1], { sill: true }); window(gWest, gy(y), 0.75, 6.3, 9.8, { frame: 0.12, head: 0.65 }); window(gWest, gy(y), 0.66, GF2[0], GF2[1], { sill: true }) }
  for (const x of seq(17, 6.9, 2.24)) for (const z of [TOP2, MID2]) window(gn[0], x, 0.6, z[0], z[1], { sill: true })

  // Roof lights: the long skylights, and the glass roof over the hall in the middle.
  const light = (A: XY, B: XY, z0: number, z1: number, inn: number, n: number) => {
    // A strip on a slope: A-B is its lower edge, `inn` the run to its upper edge.
    const w = new Wall(A, B), lift = 0.16
    face(win, [w.at(0, z0 + lift), w.at(w.L, z0 + lift), w.at(w.L, z1 + lift, -inn), w.at(0, z1 + lift, -inn)], [w.n[0], w.n[1], 1])
    for (const u of [0, w.L]) face(white, [w.at(u, z0 - 0.1), w.at(u, z0 + lift), w.at(u, z1 + lift, -inn), w.at(u, z1 - 0.1, -inn)], [w.t[0] * (u ? 1 : -1), w.t[1] * (u ? 1 : -1), 0])
    for (let i = 0; i <= n; i++) rib(white, w.at((i * w.L) / n, z0 + lift + 0.04), w.at((i * w.L) / n, z1 + lift + 0.04, -inn), detail ? 0.08 : 0.14)
  }
  light([-0.6, -31.5], [-0.6, 5.6], 18.85, 20.75, 1.95, detail ? 32 : 3)
  { const a = on(SWc, 14, 11.2), b = on(NWc, -15, 11.2); light(a, b, 17.95, 20.6, 2.7, detail ? 40 : 3) }
  light([-76, 22.8], [-40, 23.55], 17.95, 20.6, 2.7, detail ? 28 : 3)
  {
    const r = rectRing(-28, -5.2, -11.2, 20.2), a = up(r, W + 0.3), p: V3 = [-20.2, 4, 23], q: V3 = [-20.2, 16.4, 23]
    const quads: [V3[], V3][] = [[[a[1], a[2], q, p], [1, 0, 1]], [[a[3], a[0], p, q], [-1, 0, 1]], [[a[0], a[1], p], [0, -1, 1]], [[a[2], a[3], q], [0, 1, 1]]]
    for (const [f, o] of quads) face(win, f, o)
    prism(white, r, W - 0.3, W + 0.3, null)
    for (const [m, n] of [[p, q], [a[0], p], [a[1], p], [a[2], q], [a[3], q]] as [V3, V3][]) rib(white, m, n, 0.14)
    const lerp = (m: V3, n: V3, t: number): V3 => [m[0] + (n[0] - m[0]) * t, m[1] + (n[1] - m[1]) * t, m[2] + (n[2] - m[2]) * t + 0.03]
    const n = detail ? 14 : 5
    for (const [e0, e1, t0, t1] of [[a[1], a[2], p, q], [a[0], a[3], p, q]] as V3[][]) for (let i = 1; i < n; i++) rib(white, lerp(e0, e1, i / n), lerp(t0, t1, i / n), detail ? 0.07 : 0.12)
    if (detail) for (const t of [0.33, 0.66]) { const k = [lerp(a[0], p, t), lerp(a[1], p, t), lerp(a[2], q, t), lerp(a[3], q, t)]; for (let i = 0; i < 4; i++) rib(white, k[i], k[(i + 1) % 4], 0.06) }
  }
  // Flat roofs: the hall behind Vester Voldgade, and low links in the north courts.
  { const r: XY[] = [on(SWc, 12, 14), [-42, -28], [-42, 21], on(NWc, -14, 14)]; face(tile, up(r, 11.4), [0, 0, 1])
    if (detail) for (const [x, y] of [[-52, 8], [-57, 6], [-52, 0], [-60, -2], [-56, -10], [-50, -16]]) turned(tile, x, y, [[11.4, 0.6], [12, 0.6], [12.3, 0.75], [12.5, 0]], 8) }
  prism(plaster, rectRing(46, 16, 59, 30), F, 8.4, tile); prism(plaster, rectRing(EX - 0.5, 21.5, 20.1, 32), F, 4.9, tile)

  // The covered passage across the garden court, with its eight-sided middle (OSM); the height is estimated.
  prism(plaster, rectRing(4.4, -13.6, 44.2, -11.1), F, 3.2, tile)
  prism(plaster, [[20.6, -13.6], [22.3, -15.2], [24.7, -15.2], [26.5, -13.6], [26.5, -11], [24.6, -9.4], [22.2, -9.4], [20.6, -11.1]], F, 3.6, tile)

  // Chimneys, where the tower and the aerial view show them.
  chimney(78.9, -39.1, 16.5, 20.2, 0.45, 0.45, brick); chimney(61, -38.9, 16.5, 19.7, 0.4, 0.4, brick); chimney(46.2, -38.5, 16, 21.2, 0.5, 1.2)
  chimney(80, 17.2, 16.5, 20.1, 0.45, 0.55, brick); chimney(80, 25.4, 16.5, 19.7, 0.5, 1.5); chimney(56.6, 13.4, 15.5, 20.1, 0.5, 0.9); chimney(44.2, 14.6, 17.5, 22.9, 0.5, 1.3)
  chimney(-3.4, -32.9, 19.5, 23.2, 0.9, 0.45); chimney(-3.4, -12.6, 19.5, 23.3, 0.6, 1.6); chimney(-3.4, 9.8, 19.5, 22.7, 0.5, 1.1); chimney(1.2, 14.9, 19.5, 23.1, 0.6, 1.3)
  chimney(-35.3, -11.9, 19.5, 22.9, 0.6, 1.8); chimney(-35.3, -32.4, 19.5, 23.2, 0.9, 0.45)
  for (const a of [10, 38, 67.2]) { const p = on(SWc, a, 7.5); chimney(p[0], p[1], 19.5, 23.2, 0.6, 1.3) }
  for (const [x, z] of [[-21.5, 23.2], [-11.8, 23.0], [-7.6, 21.4]]) chimney(x, 27.5, 16, z, 1.1, 0.55)
  // Windows of the storey that looks over the hall's flat roof.
  if (detail) { for (const u of seq(13, 6, 4)) window(vv[0], u, 0.6, 12, 13.1); for (const u of seq(8, 8, 4)) window(sgw[0], u, 0.6, 12, 13.1) }
  void sv; void sw; void nc; void sg; void fb; void fw; void ny

  // Everything above is given from the street; the model stands on its lowest ground.
  for (const p of [brick, plaster, tile, copper, white, win]) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] += G

  const parts = [
    { part: brick, material: finish('natmus-brick', 0xae8f6e) },
    { part: plaster, material: finish('natmus-plaster', 0xcbb99c) },
    { part: tile, material: finish('natmus-tile', 0x565c66) },
    { part: copper, material: finish('natmus-copper', 0x93c4a9) },
    { part: white, material: finish('natmus-white', 0xeeebe2) },
    { part: win, material: PALETTE.window },
  ]
  return parts
}

if (import.meta.main) {
  const extras = { title: 'Nationalmuseet' }
  ship('Nationalmuseet', 'copenhagen-national-museum', build(false), extras, 6500, 250_000)
  ship('Nationalmuseet (detail)', 'copenhagen-national-museum.detail', build(true), extras, 40_000, 1_500_000)
}
