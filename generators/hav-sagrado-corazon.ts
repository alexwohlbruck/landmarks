/**
 * Iglesia del Sagrado Corazón de Jesús ("Iglesia de Reina"), Calle Reina,
 * Centro Habana (Jesuits, 1914–1923): the white neo-Gothic church whose
 * single openwork spire is the tallest in the city's old centre: a wide
 * five-storey front of pale stone with pointed windows, the deep central
 * portal under a crocketed gable with its rose window and the statue of the
 * Sacred Heart, flanking buttress-pinnacles, and behind the portal the
 * square tower rising into the belfry, the gabled octagonal lantern and the
 * tall spire. Original procedural geometry, CC0-1.0.
 *   bun generators/hav-sagrado-corazon.ts
 *
 * Map frame: x along the front, y toward the street (the front faces Calle
 * Reina, compass 349), z up, metres; bearing 349. Anchor -82.369014,
 * 23.131736 = area centroid of OSM way/23920006 (4 levels).
 *
 * Plan (OSM, exact as tagged): way/23920006, the front range (41 x 11.5 m)
 * and the cross-shaped church behind it (nave 13 m wide, transept, apse).
 *
 * Heights (no lidar; no published spire height was found in an open source;
 * the "77 m" sometimes quoted is not confirmed here): scaled from the Jordi
 * postcard (the front's 41 m width 528 px; its cornice 290 px over the
 * street, 22.5 m) and DnTrotaMundos's view down Calle Reina (the spire's
 * tip 2.8 times the front's height, a low view that shortens the top):
 * the front and the church walls to 22.5 m with a pierced parapet to 23.5;
 * the tower's body with paired lancets to 34 (8.6 m square), the gabled
 * octagonal lantern stage to 45, the slender spire to 66 and the cross to
 * 68 (the stages in the postcard's proportions: 7 : 11 : 21 above the
 * cornice).
 * G = 1.5 m: the z12 ground slopes 1.5 m under the front.
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - Havana - Iglesia del Sagrado Corazon 01.jpg, Carlos Jordi (publisher),
 *    public domain (postcard: the whole front and spire)
 *    https://commons.wikimedia.org/wiki/File:Havana_-_Iglesia_del_Sagrado_Corazon_01.jpg
 *  - Iglesia del Sagrado Corazon - Centro Habana.JPG, DeIznaga, CC BY-SA
 *    4.0 (the portal gable, rose window and the tower close)
 *    https://commons.wikimedia.org/wiki/File:Iglesia_del_Sagrado_Corazon_-_Centro_Habana.JPG
 *  - Iglesia del Sagrado Corazón de Jesús - panoramio (3).jpg, DnTrotaMundos,
 *    CC BY 3.0 (the spire from down the street)
 *    https://commons.wikimedia.org/wiki/File:Iglesia_del_Sagrado_Coraz%C3%B3n_de_Jes%C3%BAs_-_panoramio_(3).jpg
 *  - Fachada de la Iglesia del Sagrado Corazón de Jesús - panoramio.jpg,
 *    DnTrotaMundos, CC BY 3.0 (the portal and the front's windows)
 *    https://commons.wikimedia.org/wiki/File:Fachada_de_la_Iglesia_del_Sagrado_Coraz%C3%B3n_de_Jes%C3%BAs_-_panoramio.jpg
 * No commercial imagery, no 3D tiles. Look-only: none.
 *
 * Doubts: the spire height (see above); the tower's position over the
 * nave's front bay, behind the portal, is read from the photos; the
 * church's roofs are drawn flat behind the parapet (no photo shows them);
 * the crockets, the statues and the openwork of the spire are left out.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { at, box, offset, prism, save, toFrame, type XY } from './atl-flatiron-building'
import { archShape, onWall, rectShape } from './atl-tech-tower'
import { parapet } from './hav-castillo-real-fuerza'

const ANCHOR = { lng: -82.369014, lat: 23.131736 }, BEARING = 349
const OUT = toFrame([[-82.3692564, 23.1319302], [-82.3691249, 23.1319547], [-82.3690012, 23.1319736], [-82.3688629, 23.1319998], [-82.3688425, 23.1318995], [-82.3689841, 23.1318788], [-82.3689335, 23.1316469], [-82.3688181, 23.1316673], [-82.3688001, 23.1315813], [-82.3689176, 23.1315605], [-82.3689072, 23.1315106], [-82.368928, 23.1314648], [-82.3689698, 23.131435], [-82.3690143, 23.1314533], [-82.369045, 23.1314876], [-82.3690578, 23.1315486], [-82.3691564, 23.1315312], [-82.3691755, 23.1316225], [-82.3690616, 23.1316427], [-82.3691078, 23.13186], [-82.3691072, 23.1318607], [-82.369237, 23.1318377]], ANCHOR, BEARING)

const WHITE = { ...finish('reina-stone', 0xf0ece3), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.9) }
const stone = new Part(), win = new Part(), roof = new Part(), dark = new Part(), door = new Part()

const G = 1.5, CORN = G + 22.5
prism(stone, OUT, 0, CORN, null, 0)
stone.loft([at(OUT, CORN - 1.2), at(offset(OUT, 0.5), CORN - 0.6), at(offset(OUT, 0.5), CORN), at(OUT, CORN)])
const inner = parapet(stone, null, OUT, CORN, CORN + 1.0, 0.5, 0.05, CORN)
prism(roof, inner, CORN - 0.6, CORN - 0.1, roof, 0)
// a string course over the ground-floor arcade
stone.loft([at(OUT, G + 5.6), at(offset(OUT, 0.3), G + 5.8), at(offset(OUT, 0.3), G + 6.1), at(OUT, G + 6.3)])

// ── windows: pointed openings, a bay every 4 m: the arcade, then two groups of two storeys ──
const FY = 25.6 // the front's line
for (let i = 0; i < OUT.length; i++) {
  const a = OUT[i], b = OUT[(i + 1) % OUT.length], L = Math.hypot(b[0] - a[0], b[1] - a[1])
  if (L < 6) continue
  const front = Math.abs(a[1] - FY) < 0.5 && Math.abs(b[1] - FY) < 0.5
  const n = Math.max(1, Math.round(L / 4.1)), w = L / n
  for (let k = 0; k < n; k++) {
    const s = w * (k + 0.5)
    const mid = front && Math.abs((a[0] + (b[0] - a[0]) * (s / L))) < 8 // the portal bay
    if (mid) continue
    onWall(dark, a, b, archShape(s, w * 0.6, G, G + 3.6, 6), 0.06)
    onWall(win, a, b, archShape(s, w * 0.36, G + 7.0, G + 12.2, 6), 0.06)
    onWall(win, a, b, archShape(s, w * 0.36, G + 14.6, G + 19.6, 6), 0.06)
  }
}

// ── the portal: the deep pointed arch, the crocketed gable with the rose window, the pinnacled buttresses ──
{
  const a: XY = [8, FY], b: XY = [-8, FY], s = 8 // the front, left to right seen from the street
  box(stone, -7.2, 7.2, FY - 0.2, FY + 1.6, 0, G + 15.5, null, 0)
  const fa: XY = [7.2, FY + 1.6], fb: XY = [-7.2, FY + 1.6], fs = 7.2
  onWall(stone, fa, fb, [[fs - 6.4, G + 13.0], [fs + 6.4, G + 13.0], [fs, G + 24.5]], 0.0) // the gable
  stone.quad([-6.4, FY + 1.6, G + 13.0], [-6.4, FY - 0.2, G + 13.0], [0, FY - 0.2, G + 24.5], [0, FY + 1.6, G + 24.5])
  stone.quad([6.4, FY - 0.2, G + 13.0], [6.4, FY + 1.6, G + 13.0], [0, FY + 1.6, G + 24.5], [0, FY - 0.2, G + 24.5])
  onWall(door, fa, fb, archShape(fs, 8.2, 0, G + 6.2, 10), 0.06)
  onWall(dark, fa, fb, archShape(fs, 6.6, G + 0.6, G + 6.2, 10), 0.1)
  // the rose window in the gable
  const rose: [number, number][] = Array.from({ length: 16 }, (_, k) => [fs + 2.4 * Math.cos((k / 16) * Math.PI * 2), G + 16.4 + 2.4 * Math.sin((k / 16) * Math.PI * 2)])
  onWall(win, fa, fb, rose, 0.06)
  // the buttresses either side, rising into pinnacles
  for (const x of [-7.8, 7.8]) {
    box(stone, x - 1.0, x + 1.0, FY - 0.2, FY + 2.0, 0, CORN + 2.0, stone, 0.2)
    pin(x, FY + 0.9, CORN + 2.0, CORN + 7.5, 0.8)
  }
  void a; void b; void s
}
// pinnacles at the front's corners
for (const x of [-19.4, 20.2]) { box(stone, x - 0.9, x + 0.9, FY - 1.2, FY + 0.4, CORN, CORN + 3.0, stone, 0.2); pin(x, FY - 0.4, CORN + 3.0, CORN + 7.0, 0.7) }

/** A square pinnacle: a spirelet from z0 to z1 over a square of half-size h at (x, y). */
function pin(x: number, y: number, z0: number, z1: number, h: number) {
  const r: V3[] = [[x - h, y - h, z0], [x + h, y - h, z0], [x + h, y + h, z0], [x - h, y + h, z0]], ap: V3 = [x, y, z1]
  for (let i = 0; i < 4; i++) stone.tri(r[i], r[(i + 1) % 4], ap)
}

// ── the tower behind the portal (measured from the Jordi postcard, scaled to the 68 m tip): the
// square body with its paired lancets to 34, the tall octagonal lantern stage with gables and
// pinnacles to 45, the slender spire to 66 and the cross to 68 ──
{
  const c: XY = [0, 9.5], h = 4.3
  const sq = (k: number): XY[] => [[c[0] - k, c[1] - k], [c[0] + k, c[1] - k], [c[0] + k, c[1] + k], [c[0] - k, c[1] + k]]
  prism(stone, sq(h), CORN - 1, G + 34, null, 0)
  stone.loft([at(sq(h), G + 33.4), at(sq(h + 0.4), G + 33.8), at(sq(h + 0.4), G + 34.2), at(sq(h - 0.3), G + 34.4)])
  const q = sq(h)
  for (let i = 0; i < 4; i++) for (const f of [0.34, 0.66]) onWall(dark, q[i], q[(i + 1) % 4], archShape(2 * h * f, 1.3, G + 25.5, G + 31.6, 6), 0.06)
  // corner buttresses rising into tall pinnacles
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    box(stone, c[0] + sx * h - 0.7, c[0] + sx * h + 0.7, c[1] + sy * h - 0.7, c[1] + sy * h + 0.7, CORN, G + 36, stone, 0.2)
    pin(c[0] + sx * h, c[1] + sy * h, G + 36, G + 42, 0.7)
  }
  // the octagonal lantern stage: tall lancets, a gable on each face, pinnacles at its corners
  const R = 3.4, oct = (r: number, z: number): V3[] => Array.from({ length: 8 }, (_, k) => [c[0] + r * Math.cos((k + 0.5) * Math.PI / 4), c[1] + r * Math.sin((k + 0.5) * Math.PI / 4), z])
  stone.loft([oct(R, G + 34), oct(R, G + 44)])
  for (let k = 0; k < 8; k++) {
    const p0 = oct(R, G + 44)[k], p1 = oct(R, G + 44)[(k + 1) % 8], m = Math.PI / 4 * (k + 1)
    stone.tri(p0, p1, [c[0] + R * 0.92 * Math.cos(m), c[1] + R * 0.92 * Math.sin(m), G + 47])
    const e0: XY = [oct(R, 0)[k][0], oct(R, 0)[k][1]], e1: XY = [oct(R, 0)[(k + 1) % 8][0], oct(R, 0)[(k + 1) % 8][1]]
    onWall(dark, e0, e1, archShape(Math.hypot(e1[0] - e0[0], e1[1] - e0[1]) / 2, 0.9, G + 36.5, G + 42.2, 6), 0.06)
    if (k % 2 === 0) pin(p0[0], p0[1], G + 44, G + 48.5, 0.4)
  }
  // the spire: slender and octagonal, with a band of small lights halfway, the cross
  const b0 = oct(R * 0.85, G + 44), b1 = oct(R * 0.42, G + 56), tip: V3 = [c[0], c[1], G + 66]
  stone.loft([b0, b1])
  for (let k = 0; k < 8; k++) stone.tri(b1[k], b1[(k + 1) % 8], tip)
  box(stone, c[0] - 0.15, c[0] + 0.15, c[1] - 0.15, c[1] + 0.15, G + 65.5, G + 68, null, 0)
  box(stone, c[0] - 0.8, c[0] + 0.8, c[1] - 0.15, c[1] + 0.15, G + 66.8, G + 67.1, null, 0)
}
void rectShape

await save('hav-sagrado-corazon', 'Iglesia del Sagrado Corazón de Jesús', [
  { part: stone, material: WHITE },
  { part: win, material: PALETTE.window },
  { part: dark, material: finish('reina-shade', 0x5d6168) },
  { part: door, material: PALETTE.trim },
  { part: roof, material: PALETTE.roof },
], { height: G + 68, anchor: [ANCHOR.lat, ANCHOR.lng], bearing: BEARING }, 5000)
