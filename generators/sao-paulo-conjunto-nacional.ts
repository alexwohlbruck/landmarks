/**
 * Conjunto Nacional (David Libeskind, 1955–1962), Avenida Paulista 2073,
 * São Paulo: a horizontal block filling the whole city block between
 * Avenida Paulista, Rua Augusta, Alameda Santos and Rua Padre João Manuel,
 * and a 25-storey residential and office slab (three buildings, Guayupiá,
 * Horsa I and Horsa II, side by side) standing on its roof terrace.
 *
 * Frame: built turned to bearing 44, so +x runs along Avenida Paulista
 * towards the south-east (Padre João Manuel) and +y faces the avenue.
 *
 * Levels of detail: a low model (under 5,000 triangles) and a detail model
 * (models/sao-paulo-conjunto-nacional.detail.glb, from zoom 16). Rework 3
 * (the detail bar): the low model groups the slab's windows three storeys
 * to a panel with the white spandrel between, split at the joint, draws the
 * brise-soleil as seven bold slats with a post every 6.4 m, and the dome as
 * five rings of facets; the detail model has a ribbon and a white sill for
 * every storey in bays of about 4.8 m between thin white frames (the old
 * 1.6 m mullions were glazing bars, too fine), all 13 slats and a post every
 * 3.2 m, the terrace railing as a rail on posts, the pavilions' glazing
 * bars and transoms, the dome's ribs and the sign frame's bracing.
 *
 * Sources:
 *  - OSM way/258418502 (the block, 122 × 105 m; way/1041613184 is the same
 *    outline mapped again) and way/1218038200 (the slab, 118 × 20 m, set
 *    back towards Alameda Santos; 25 levels; height 60).
 *  - Published: 25 storeys in the slab, three buildings of 25 storeys
 *    (pt.wikipedia, "Conjunto Nacional"; Wikidata Q5161188); the aluminium
 *    geodesic dome on the roof terrace, after Buckminster Fuller, built by
 *    Hans Eger, from hexagonal modules with a concrete pentagon at the top
 *    (pt.wikipedia).
 *  - Photos (Wikimedia Commons, all evidence):
 *    Facade_of_the_Conjunto_Nacional_cropped_version.jpg (Wilfredor, CC0)
 *    and Building_Avenida_Paulista.jpg (Wilfredor, CC0), the slab's storeys face on;
 *    Conjunto_Nacional_02.JPG, _03, _05, _06 and _07.JPG (Dornicke, CC BY-SA
 *    3.0), the slab and the roof sign from the avenue;
 *    At_Avenida_Paulista,_São_Paulo_2019_24.jpg (Mike Peel, CC BY-SA 4.0),
 *    the whole block from the avenue (the TV Gazeta mast, to the south-east,
 *    on the left): 13 louvre slats, the white box on the terrace at the far,
 *    south-east corner, the pavilions' columns, the sign's lattice frame over
 *    the north-west two-thirds of the slab with lit squares at that end;
 *    Conjunto_Nacional_em_31_de_julho_de_2025.jpg (Boaventuravinicius, CC BY
 *    4.0) and Conjunto_Nacional_em_Janeiro_de_2024.jpg (Boaventuravinicius,
 *    CC BY-SA 4.0), the same white box from the Augusta corner, and the sign frame
 *    face on with its two groups of four square panels and a joint in the
 *    slab about 72% of the way from the south-east end;
 *    ConjuntoNacional.jpg (Stella Dauer, CC BY-SA 2.0), the louvres lit in colour at night;
 *    Conju.jpg (Konark Modi, CC BY-SA 4.0), the slab and the terrace from a tower across
 *    the avenue: the sign frame about five storeys tall, the dome between
 *    the slab and the avenue pavilions, the slab's pilotis, a vertical joint
 *    between two of its buildings; 25 storeys counted at a steady pitch;
 *    Conjunto_Nacional,_cúpula_1.JPG and _terraço_2/3/4.JPG (Dornicke, CC
 *    BY-SA 3.0),
 *    the dome's triangulated aluminium shell, low on a short base, and the
 *    white pavilions on round columns;
 *    Conjunto_Nacional_em_31_de_julho_de_2025.jpg,
 *    Conjunto_Nacional_vista_da_Av_Paulista_em_julho_de_2025.jpg and
 *    Vista_Lateral_do_Conjunto_Nacional_em_2025.jpg (Boaventuravinicius,
 *    CC BY 4.0): the louvres close up (thin deep horizontal slats in front
 *    of dark glazing, square posts between), the white band over the
 *    recessed shopfronts and their square columns;
 *    Conjunto_Nacional_-_Terraço.jpg (Gabigeraldelli, CC BY-SA 4.0), the
 *    terrace colonnade.
 *  - Corrected from the photos: the white box on the terrace stands at the
 *    south-east (Padre João Manuel) corner, not the Augusta corner as in the
 *    first model, and the avenue pavilion runs north-west from it; the sign
 *    frame is over the north-west part of the slab, not the south-east
 *    end. (Older photos, 2008, show a different sign with the bank's
 *    letters at the south-east end; the current frame is drawn.)
 *  - Estimated: the slab's height. OSM gives 60 m, which cannot hold 25
 *    storeys over the gallery block; 25 storeys of about 2.7 m over the
 *    block (12 m) and the slab's open pilotis storey (4.5 m) put its top
 *    floor's ceiling at 84 m (as in the first model); the deep white roof
 *    fascia over it (photos) takes the roof to 86.5 m. The block's height (12 m:
 *    shopfronts 4.5 m, the louvred band two storeys over them), the slats'
 *    depth (1 m) and the posts' pitch (3.2 m), the roof pavilions, the sign
 *    frame's size (from the north-west end to x 7.5, 12.5 m tall), the
 *    dome's place (centre x −30, y 12) and size (31 m across, 8 m high) from
 *    Conju.jpg, the joint between the buildings 29 m from the Augusta end.
 *  - Rework 3, from Conju.jpg at full size and Peel and Dornicke 02 at the
 *    avenue: the terrace has three pavilions, not two. The avenue pavilion
 *    (x −60 to 6, y 28.5 to 47.5) has a thin roof whose fascia slopes out to
 *    a sharp edge and a raised plate in its middle; a second pavilion with a
 *    low hipped roof stands set back at the north-west (x −89 to −63, y 12
 *    to 42.5); the white box at the south-east corner has a window band on
 *    its north-west face. The dome sits behind the avenue pavilion's middle,
 *    not near the Augusta end, and is larger than first drawn: about 31 m
 *    across and 8 m high (it spans about 0.6 of the avenue pavilion's roof in
 *    Conju.jpg), its shell on a dark glazed drum with a white ring (cúpula
 *    1). The roof sign frame as in 2024–2025 (Conju.jpg, Janeiro de 2024)
 *    runs from the north-west end to about a sixth of the slab from the
 *    south-east end, with the four smaller panels low at the south-east and
 *    the four larger ones higher at the north-west (the 2019 photo shows a
 *    shorter frame). The white band over the shopfronts runs out over the
 *    pavement as a thin canopy (Vista Lateral 2025). The slab's roof fascia
 *    is deeper (about 2.6 m, roof 86.5 m). All these places and sizes are
 *    read from one elevated photo and street views: estimates to a few
 *    metres.
 *  - No lidar here, and no look-only sources.
 *
 * Colours: the slab's white concrete as palette trim, its ribbon windows
 * as a light `window` (the dense small panes and white frames read pale
 * grey from the street); the beige aluminium louvres; the dark glazing of
 * the shopfronts, behind the louvres and in the pavilions; the white
 * aluminium dome; the roof sign's eight square lit panels, pale grey as
 * they read by day (the lettering they carry is left out: it changes with
 * the sponsor), on a grey steel frame.
 *
 * Night: the slab's windows, the shopfronts and the glazing behind the
 * louvres glow; the roof sign is lit; the louvres are floodlit (in colour,
 * in the night photo; drawn as plain floodlight).
 *
 * Left out: the pierced brick screen wall that curves round the dome (it
 * would take a seventh material), the gardens and palms on the terrace, the
 * deeper balconies of the north-west building (they read only as a darker
 * texture), the sign panels that wrap the frame's north-west end, the
 * lettering of the roof sign, the clock, the ramps and the galleries
 * inside.
 *
 * Doubts: the slab height (above); the dome's and the pavilions' places
 * and sizes, read from one elevated photo; the sign frame's extent; the second joint in the slab
 * (only one shows in the photos, so only one is drawn).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { block, cap, inset, panel, rect, walls, type XY } from './chi-aon-center'
import { face } from './phl-independence-hall'
import { type Lod, fin, hbar, post, rail, ringCap, writeModel } from './sao-paulo-paulista-kit'

const ID = 'sao-paulo-conjunto-nacional'
const NAME = 'Conjunto Nacional'
const ANCHOR: [number, number] = [-46.6600023, -23.5592175]
const BEARING = 44

// The block (OSM), model frame.
const X0 = -91.7, X1 = 30.6, Y0 = -55.1, Y1 = 50.3
const ZG = 4.5, ZW = 5.6, ZL = 12 // shopfronts, the white band over them, the terrace
// The slab (OSM way/1218038200, squared up).
const SX0 = -90.4, SX1 = 27.8, SY0 = -25.2, SY1 = -5.4
const ZS0 = 16.5, ZS1 = 86.5, STOREY = 2.7 // 25 storeys of 2.7 m over the pilotis storey, and the deep white roof fascia (about 2.6 m, Conju.jpg)
const JOINT = SX0 + 29 // the joint between two of the slab's buildings
// The dome on the terrace.
const DX = -30, DY = 12, DR = 15.5, DH = 8, DB = 2.2 // centre, base radius, rise, the dark glazed drum under it

/** A faceted geodesic-looking dome: rings of triangles, each ring turned half a step. */
function dome(panels: Part, ribs: Part | null, cx: number, cy: number, z0: number, a: number, h: number, rings: number, seg: number) {
  const R = (a * a + h * h) / (2 * h), zc = z0 + h - R // the sphere's centre
  const phi0 = Math.asin(a / R) // from the top to the base
  const pts: V3[][] = []
  for (let i = 0; i <= rings; i++) {
    const phi = phi0 * (1 - i / rings), r = R * Math.sin(phi), z = zc + R * Math.cos(phi)
    const n = i === rings ? 1 : seg
    pts.push(Array.from({ length: n }, (_, k) => {
      const t = ((k + (i % 2) * 0.5) / seg) * 2 * Math.PI
      return [cx + r * Math.cos(t), cy + r * Math.sin(t), z] as V3
    }))
  }
  const out = (q: V3[]): V3 => { const m = q.reduce((s, p) => [s[0] + p[0], s[1] + p[1], s[2] + p[2]] as V3, [0, 0, 0] as V3); return [m[0] / q.length - cx, m[1] / q.length - cy, m[2] / q.length - zc] }
  const tri = (q: V3[]) => face(panels, q, out(q))
  for (let i = 0; i < rings; i++) {
    const A = pts[i], B = pts[i + 1]
    if (B.length === 1) { for (let k = 0; k < seg; k++) tri([A[k], A[(k + 1) % seg], B[0]]); continue }
    const shift = i % 2 // ring i is turned by half a step when odd
    for (let k = 0; k < seg; k++) {
      const k1 = (k + 1) % seg
      if (shift === 0) { tri([A[k], A[k1], B[k]]); tri([A[k1], B[k1], B[k]]) } else { tri([A[k], A[k1], B[k1]]); tri([A[k], B[k1], B[k]]) }
    }
  }
  if (ribs) {
    const w = 0.22
    for (let i = 0; i < rings; i++) {
      const A = pts[i], B = pts[i + 1]
      for (let k = 0; k < seg; k++) {
        rail(ribs, A[k], A[(k + 1) % seg], w)
        if (B.length === 1) { rail(ribs, A[k], B[0], w); continue }
        rail(ribs, A[k], B[(k + (i % 2)) % seg], w)
        rail(ribs, A[(k + 1) % seg], B[(k + (i % 2)) % seg], w)
      }
    }
  }
}

export function build(l: Lod) {
  const white = new Part(), win = new Part(), brise = new Part(), roof = new Part(), sign = new Part(), dark = new Part()

  // --- The gallery block: dark shopfronts set back under the white band, then the louvred band.
  const outer = rect(X0, Y0, X1, Y1)
  const shop = inset(outer, 2.2)
  walls(dark, shop, 0, ZG)
  // the square columns along the shopfronts
  for (let i = 0; i < 4; i++) {
    const a = outer[i], b = outer[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const n = Math.round(L / 7.6)
    for (let k = 1; k < n; k++) {
      const s = (k * L) / n, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
      const cx = a[0] + ux * s - uy * 1.4, cy = a[1] + uy * s + ux * 1.4 // 1.4 m in from the face
      post(white, cx, cy, 0.7, 0, ZG, false)
    }
  }
  // the white band over the arcade, with its soffit; it runs out 1.2 m over the pavement as a thin canopy
  // (Vista Lateral 2025, julho 2025)
  const canopy = inset(outer, -1.2)
  walls(white, outer, ZG, ZG + 0.4)
  ringCap(white, outer, shop, ZG, false)
  walls(white, canopy, ZG + 0.4, ZW)
  ringCap(white, canopy, outer, ZG + 0.4, false)
  ringCap(white, canopy, outer, ZW, true)
  // the louvred band: dark glazing set 1 m back, square posts, and the slats in front
  const back = inset(outer, 1.0)
  ringCap(white, outer, back, ZW, true)
  walls(dark, back, ZW, ZL - 0.7)
  // 13 slats and a post every 3.2 m in the detail model; the low model draws every second slat, thicker, and every second post.
  const SLATS = l.detail ? 13 : 7, z0s = ZW + 0.3, z1s = ZL - 0.9
  const pp = l.detail ? 3.2 : 6.4, st = l.detail ? 0.12 : 0.32
  for (let i = 0; i < 4; i++) {
    const a = back[i], b = back[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
    for (let k = 0; k < SLATS; k++) {
      const z = z0s + (k * (z1s - z0s)) / (SLATS - 1)
      hbar(brise, a, b, 0, L, 1.0, z - st / 2, z + st / 2)
    }
    const n = Math.round(L / pp)
    for (let k = 1; k < n; k++) fin(brise, a, b, (k * L) / n, 0.35, 1.0, ZW, ZL - 0.7)
  }
  // the corner posts, where the slats of two faces meet
  for (const [x, y] of outer) {
    const sx = x < 0 ? 1 : -1, sy = y < 0 ? 1 : -1
    block(brise, null, rect(Math.min(x, x + sx), Math.min(y, y + sy), Math.max(x, x + sx), Math.max(y, y + sy)), ZW, ZL - 0.7, 0)
  }
  // the terrace's edge: a white coping, and in the detail model a railing on it
  const cope = inset(outer, 0.6)
  walls(white, outer, ZL - 0.7, ZL)
  ringCap(white, outer, cope, ZL, true)
  walls(white, [...cope].reverse(), ZL - 0.2, ZL)
  cap(roof, cope, ZL - 0.2)
  if (l.detail) {
    for (let i = 0; i < 4; i++) {
      const a = cope[i], b = cope[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L
      const n = Math.round(L / 2.4)
      for (let k = 0; k < n; k++) post(roof, a[0] + ux * (k * L) / n + uy * 0.3, a[1] + uy * (k * L) / n - ux * 0.3, 0.08, ZL, ZL + 1.1)
      rail(roof, [a[0] + uy * 0.3, a[1] - ux * 0.3, ZL + 1.1], [b[0] + uy * 0.3, b[1] - ux * 0.3, ZL + 1.1], 0.1)
      rail(roof, [a[0] + uy * 0.3, a[1] - ux * 0.3, ZL + 0.55], [b[0] + uy * 0.3, b[1] - ux * 0.3, ZL + 0.55], 0.05)
    }
  }

  // --- Roof pavilions on the terrace (Conju.jpg from above, Peel and Dornicke 02 from the avenue).
  // The glazed walls set back under a roof on slender white columns.
  const columns = (r: XY[], z0: number, z1: number, pitch: number, w: number) => {
    for (let i = 0; i < 4; i++) {
      const a = r[i], b = r[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const n = Math.max(1, Math.round(L / pitch))
      for (let k = 0; k < n; k++) post(white, a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n, w, z0, z1, false)
    }
  }
  const glazing = (g: XY[], z0: number, z1: number) => {
    walls(dark, g, z0, z1)
    if (!l.detail) return
    for (let i = 0; i < 4; i++) {
      const a = g[i], b = g[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const n = Math.round(L / 3.2)
      for (let k = 1; k < n; k++) fin(white, a, b, (k * L) / n, 0.12, 0.08, z0, z1)
      hbar(white, a, b, 0, L, 0.08, z0 + 2.6, z0 + 2.75)
    }
  }
  // The avenue pavilion: a thin flat roof whose fascia slopes out to a sharp edge, a raised plate in its middle.
  {
    const r = rect(-60, 28.5, 6, 47.5), zr = ZL + 4.2
    glazing(inset(r, 2.4), ZL - 0.2, zr)
    columns(inset(r, 1.3), ZL - 0.2, zr, 6.6, l.detail ? 0.45 : 0.6)
    walls(white, inset(r, 0.9), zr, zr + 0.9, r) // the sloping fascia
    cap(white, inset(r, 0.9), zr, false)
    ringCap(white, r, inset(r, 0.4), zr + 0.9, true)
    walls(white, [...inset(r, 0.4)].reverse(), zr + 0.5, zr + 0.9)
    cap(white, inset(r, 0.4), zr + 0.5)
    block(white, white, inset(r, 4.5), zr + 0.5, zr + 1.3, 0.2)
  }
  // The north-west pavilion, set back from the avenue: a low hipped roof over a flat rim.
  {
    const r = rect(-89, 12, -63, 42.5), zr = ZL + 4.2
    glazing(inset(r, 2.4), ZL - 0.2, zr)
    columns(inset(r, 1.3), ZL - 0.2, zr, 6.2, l.detail ? 0.45 : 0.6)
    block(white, null, r, zr, zr + 0.7, 0.2)
    cap(white, r, zr, false)
    const e = inset(r, 0.2), h = 2.4, xm = (r[0][0] + r[1][0]) / 2
    const [x0, y0] = e[0], [x1, y1] = e[2], z = zr + 0.7
    const r0: V3 = [xm, y0 + (x1 - x0) / 2, z + h], r1: V3 = [xm, y1 - (x1 - x0) / 2, z + h]
    face(white, [[x0, y0, z], [x1, y0, z], r0], [0, -1, 1])
    face(white, [[x1, y1, z], [x0, y1, z], r1], [0, 1, 1])
    face(white, [[x1, y0, z], [x1, y1, z], r1, r0], [1, 0, 1])
    face(white, [[x0, y1, z], [x0, y0, z], r0, r1], [-1, 0, 1])
  }
  // The white box on columns at the Padre João Manuel corner: closed white walls over a recessed glazed storey,
  // a window band on its north-west face (Peel).
  {
    const r = rect(X1 - 22, 30, X1 - 1, Y1 - 1)
    block(white, roof, r, ZL + 3.6, ZL + 8.5, 0.3)
    cap(white, r, ZL + 3.6, false)
    panel(dark, r[3], r[0], 3, 16, ZL + 4.6, ZL + 7.4, 0.04)
    glazing(inset(r, 2.0), ZL - 0.2, ZL + 3.6)
    for (const [x, y] of [[X1 - 3, 32], [X1 - 3, Y1 - 3], [X1 - 20, 32], [X1 - 20, Y1 - 3], [X1 - 11.5, 32], [X1 - 11.5, Y1 - 3]] as XY[]) post(white, x, y, 0.8, ZL - 0.2, ZL + 3.6, false)
  }

  // --- The geodesic dome between the slab and the avenue pavilion, its shell on a dark glazed drum with a white ring.
  {
    const ring = (rad: number) => Array.from({ length: 20 }, (_, k) => [DX + rad * Math.cos((k / 20) * 2 * Math.PI), DY + rad * Math.sin((k / 20) * 2 * Math.PI)] as XY)
    walls(dark, ring(DR - 1.2), ZL - 0.2, ZL + DB - 0.4)
    walls(white, ring(DR + 0.3), ZL + DB - 0.4, ZL + DB)
    cap(white, ring(DR - 1.2), ZL + DB - 0.4, false)
    ringCap(white, ring(DR + 0.3), ring(DR - 1.2), ZL + DB - 0.4, false)
    cap(white, ring(DR + 0.3), ZL + DB)
    dome(white, l.detail ? roof : null, DX, DY, ZL + DB, DR, DH, l.detail ? 6 : 5, l.detail ? 20 : 16)
  }

  // --- The slab: pilotis storey, then white concrete with window ribbons.
  const slab = rect(SX0, SY0, SX1, SY1)
  // the pilotis: glazing set back, columns on the long faces
  walls(dark, inset(slab, 1.6), ZL - 0.2, ZS0)
  for (const y of [SY0 + 0.7, SY1 - 0.7]) {
    for (let k = 0; k <= 16; k++) post(white, SX0 + 0.7 + (k * (SX1 - SX0 - 1.4)) / 16, y, 1.0, ZL - 0.2, ZS0, false)
  }
  walls(white, slab, ZS0, ZS1 - 0.6)
  block(white, roof, slab, ZS1 - 0.6, ZS1, 0.3)
  cap(white, slab, ZS0, false)
  const longFaces: [XY, XY][] = [[slab[0], slab[1]], [slab[2], slab[3]]]
  const floors = 25
  const fz = (k: number) => ZS0 + k * STOREY // floor k's floor line
  // the windows, split at the joint between the buildings
  const spans = (a: XY, b: XY): XY[] => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]), j = a[0] < b[0] ? JOINT - a[0] : a[0] - JOINT
    return [[1.0, j - 0.8], [j + 0.8, L - 1.0]]
  }
  if (l.detail) {
    // a window ribbon and a white sill for every storey, in bays of about 4.8 m between thin white frames
    for (const [a, b] of longFaces) {
      for (const [s0, s1] of spans(a, b)) {
        for (let k = 0; k < floors; k++) {
          panel(win, a, b, s0, s1, fz(k) + 0.75, fz(k) + STOREY - 0.15, 0.04)
          hbar(white, a, b, s0 - 0.4, s1 + 0.4, 0.35, fz(k) + 0.6, fz(k) + 0.75)
        }
        const n = Math.round((s1 - s0) / 4.8)
        for (let q = 1; q < n; q++) fin(white, a, b, s0 + (q * (s1 - s0)) / n, 0.22, 0.12, fz(0) + 0.75, fz(floors - 1) + STOREY - 0.15)
      }
    }
  } else {
    // three storeys a panel, with the white spandrel showing between groups
    for (const [a, b] of longFaces) {
      for (const [s0, s1] of spans(a, b)) {
        for (let k = 0; k < floors; k += 3) {
          const top = Math.min(k + 3, floors)
          panel(win, a, b, s0, s1, fz(k) + 0.75, fz(top) - 0.55, 0.04)
        }
      }
    }
  }
  // the joint between two of the slab's buildings: a white strip on both long faces
  for (const [a, b] of longFaces) {
    const s = a[0] < b[0] ? JOINT - a[0] : a[0] - JOINT
    fin(white, a, b, s, 1.2, 0.2, ZS0, ZS1 - 0.6)
  }
  // lift and stair cores over the roof
  for (const x of [-60, -20, 15]) block(white, roof, rect(x - 3, SY0 + 3, x + 3, SY0 + 9), ZS1, ZS1 + 3, 0.2)

  // --- The roof sign (as in 2024–2025: Conju.jpg, Janeiro de 2024): a steel lattice frame from the north-west end to
  // about a sixth of the way from the south-east end, front and back planes, with two groups of four lit square
  // panels on its avenue face: smaller ones low at the south-east, larger ones higher at the north-west.
  {
    const x0 = SX0 + 2, x1 = 7.5, y = SY1 - 5, yb = y - 3.5, zt = ZS1 + 12.5
    const nb = l.detail ? 16 : 8
    for (let k = 0; k <= nb; k++) {
      const x = x0 + ((x1 - x0) * k) / nb
      post(roof, x, y, l.detail ? 0.35 : 0.5, ZS1, zt)
      post(roof, x, yb, l.detail ? 0.35 : 0.5, ZS1, zt)
      if (l.detail) { rail(roof, [x, y, zt - 0.2], [x, yb, zt - 0.2], 0.2); rail(roof, [x, y, ZS1 + 4], [x, yb, zt - 0.2], 0.15) }
    }
    for (const yy of [y, yb]) for (const z of l.detail ? [ZS1 + 4, ZS1 + 8.5, zt - 0.2] : [zt - 0.2]) rail(roof, [x0, yy, z], [x1, yy, z], l.detail ? 0.25 : 0.4)
    if (l.detail) {
      for (let k = 0; k < nb; k++) {
        const xa = x0 + ((x1 - x0) * k) / nb, xb = x0 + ((x1 - x0) * (k + 1)) / nb
        const [p, q] = k % 2 ? [xa, xb] : [xb, xa]
        rail(roof, [p, y + 0.1, ZS1 + 0.5], [q, y + 0.1, zt - 0.2], 0.15)
      }
    }
    const lit = (xa: number, w: number, z0: number, z1: number) => {
      block(sign, sign, rect(xa, y + 0.25, xa + w, y + 0.85), z0, z1, 0.1)
      cap(sign, rect(xa, y + 0.25, xa + w, y + 0.85), z0, false)
    }
    for (let k = 0; k < 4; k++) lit(-25 + k * 7.1, 5.6, ZS1 + 0.6, ZS1 + 5.6) // south-east group
    for (let k = 0; k < 4; k++) lit(-85 + k * 9.9, 7.8, ZS1 + 3.0, ZS1 + 11.4) // north-west group
  }

  return [
    { part: white, material: PALETTE.trim },
    { part: win, material: { ...PALETTE.window, color: 0xaebbc7 } },
    { part: brise, material: { ...finish('cn-louvres', 0xc9bba3), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.3 : 0.85) } },
    { part: roof, material: PALETTE.roof },
    { part: sign, material: finish('neon-cn-sign', 0xa9b4bf) },
    { part: dark, material: windowVariant(2, 0x5d6670) },
  ]
}

if (import.meta.main) await writeModel(ID, NAME, ANCHOR, BEARING, build, true)
