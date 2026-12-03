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
 * (models/sao-paulo-conjunto-nacional.detail.glb, from zoom 16) with a
 * window ribbon and sill for every storey of the slab and its mullions,
 * every slat and post of the louvred band, the terrace railings, the
 * dome's ribs and the sign frame's bracing. The low model groups the slab
 * into two-storey bands, keeps every slat but only every second post, and
 * draws the dome as plain facets.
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
 *    frame is over the north-west two-thirds of the slab, not the south-east
 *    end. (Older photos, 2008, show a different sign with the bank's
 *    letters at the south-east end; the current frame is drawn.)
 *  - Estimated: the slab's height. OSM gives 60 m, which cannot hold 25
 *    storeys over the gallery block; 25 storeys of about 2.7 m over the
 *    block (12 m) and the slab's open pilotis storey (4.5 m) put its top
 *    floor's ceiling at 84 m (as in the first model); the deep white roof
 *    fascia over it (photos) takes the roof to 85.5 m. The block's height (12 m:
 *    shopfronts 4.5 m, the louvred band two storeys over them), the slats'
 *    depth (1 m) and the posts' pitch (3.2 m), the roof pavilions, the sign
 *    frame's size (from the north-west end to x 0, 12 m tall), the dome's
 *    place (centre x −46, y 12) and size (24 m across, 7 m high) from
 *    Conju.jpg, the joint between the buildings 29 m from the Augusta end.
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
 * lettering of the roof sign, the clock, the ramps and the galleries
 * inside.
 *
 * Doubts: the slab height (above); the dome's place and size, read from
 * one elevated photo; the sign frame's extent; the second joint in the slab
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
const ZS0 = 16.5, ZS1 = 85.5, STOREY = 2.7 // 25 storeys of 2.7 m over the pilotis storey, and the white roof fascia
const JOINT = SX0 + 29 // the joint between two of the slab's buildings
// The dome on the terrace.
const DX = -46, DY = 12, DR = 12, DH = 7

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
  // the white band over the arcade, with its soffit
  walls(white, outer, ZG, ZW)
  ringCap(white, outer, shop, ZG, false)
  // the louvred band: dark glazing set 1 m back, square posts, and the slats in front
  const back = inset(outer, 1.0)
  ringCap(white, outer, back, ZW, true)
  walls(dark, back, ZW, ZL - 0.7)
  const SLATS = 13, z0s = ZW + 0.3, z1s = ZL - 0.9
  const pp = l.detail ? 3.2 : 6.4, st = l.detail ? 0.12 : 0.2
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

  // --- Roof pavilions on the terrace: white flat roofs with a deep fascia on round-looking columns, glazed walls behind.
  const pav = (x0: number, y0: number, x1: number, y1: number, z1: number, pitch: number) => {
    const g = rect(x0 + 1.8, y0 + 1.8, x1 - 1.8, y1 - 1.8)
    walls(dark, g, ZL - 0.2, z1)
    block(white, roof, rect(x0, y0, x1, y1), z1, z1 + 1.0, 0.2)
    cap(white, rect(x0, y0, x1, y1), z1, false)
    // columns round the edge, under the fascia
    for (let i = 0; i < 4; i++) {
      const r = rect(x0 + 0.8, y0 + 0.8, x1 - 0.8, y1 - 0.8), a = r[i], b = r[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const n = Math.max(1, Math.round(L / pitch))
      for (let k = 0; k < n; k++) post(white, a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n, 0.5, ZL - 0.2, z1, false)
    }
    if (l.detail) {
      for (let i = 0; i < 4; i++) {
        const a = g[i], b = g[(i + 1) % 4], L = Math.hypot(b[0] - a[0], b[1] - a[1])
        const n = Math.round(L / 1.8)
        for (let k = 1; k < n; k++) fin(white, a, b, (k * L) / n, 0.1, 0.08, ZL - 0.2, z1)
      }
    }
  }
  pav(-88, 34, 6, 46, ZL + 4, 6.4) // along the avenue
  // the white box on columns at the Padre João Manuel corner: closed white walls over a recessed glazed storey
  {
    const r = rect(X1 - 22, 30, X1 - 1, Y1 - 1)
    block(white, roof, r, ZL + 3.6, ZL + 8.5, 0.3)
    cap(white, r, ZL + 3.6, false)
    walls(dark, inset(r, 2.0), ZL - 0.2, ZL + 3.6)
    for (const [x, y] of [[X1 - 3, 32], [X1 - 3, Y1 - 3], [X1 - 20, 32], [X1 - 20, Y1 - 3], [X1 - 11.5, 32], [X1 - 11.5, Y1 - 3]] as XY[]) post(white, x, y, 0.8, ZL - 0.2, ZL + 3.6, false)
  }

  // --- The geodesic dome between the slab and the avenue pavilion, on a short white base.
  {
    const base = Array.from({ length: 16 }, (_, k) => [DX + (DR + 0.3) * Math.cos((k / 16) * 2 * Math.PI), DY + (DR + 0.3) * Math.sin((k / 16) * 2 * Math.PI)] as XY)
    walls(white, base, ZL - 0.2, ZL + 0.8)
    cap(white, base, ZL + 0.8)
    dome(white, l.detail ? roof : null, DX, DY, ZL + 0.8, DR, DH, l.detail ? 6 : 4, l.detail ? 20 : 14)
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
  if (l.detail) {
    // a window ribbon and a white sill for every storey
    for (let k = 0; k < floors; k++) {
      for (const [a, b] of longFaces) {
        const L = Math.hypot(b[0] - a[0], b[1] - a[1])
        panel(win, a, b, 1.0, L - 1.0, fz(k) + 0.75, fz(k) + STOREY - 0.15, 0.04)
        hbar(white, a, b, 0.6, L - 0.6, 0.35, fz(k) + 0.6, fz(k) + 0.75)
      }
    }
    // mullions over the whole height, and the joint between the buildings
    for (const [a, b] of longFaces) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const n = Math.round((L - 2) / 1.6)
      for (let k = 1; k < n; k++) fin(white, a, b, 1.0 + (k * (L - 2)) / n, 0.12, 0.12, fz(0) + 0.75, fz(floors - 1) + STOREY - 0.15)
    }
  } else {
    // two storeys a band
    for (let k = 0; k + 1 < floors; k += 2) {
      for (const [a, b] of longFaces) {
        const L = Math.hypot(b[0] - a[0], b[1] - a[1])
        panel(win, a, b, 1.0, L - 1.0, fz(k) + 0.75, fz(k) + 2 * STOREY - 0.15, 0.04)
      }
    }
    for (const [a, b] of longFaces) {
      const L = Math.hypot(b[0] - a[0], b[1] - a[1])
      panel(win, a, b, 1.0, L - 1.0, fz(24) + 0.75, fz(24) + STOREY - 0.15, 0.04)
    }
  }
  // the joint between two of the slab's buildings: a white strip on both long faces
  for (const [a, b] of longFaces) {
    const s = a[0] < b[0] ? JOINT - a[0] : a[0] - JOINT
    fin(white, a, b, s, 1.2, 0.2, ZS0, ZS1 - 0.6)
  }
  // lift and stair cores over the roof
  for (const x of [-60, -20, 15]) block(white, roof, rect(x - 3, SY0 + 4, x + 3, SY1 - 4), ZS1, ZS1 + 3, 0.2)

  // --- The roof sign: a steel lattice frame over the north-west two-thirds of the slab, two groups of four lit square panels on its avenue face.
  {
    const x0 = SX0 + 1, x1 = 0, y = SY1 - 5, zt = ZS1 + 12
    const nb = l.detail ? 12 : 6
    for (let k = 0; k <= nb; k++) {
      const x = x0 + ((x1 - x0) * k) / nb
      post(roof, x, y, 0.4, ZS1, zt)
      post(roof, x, y - 3, 0.4, ZS1, zt - 1)
      if (l.detail) rail(roof, [x, y, zt - 0.2], [x, y - 3, zt - 1.2], 0.2)
    }
    for (const z of l.detail ? [ZS1 + 2, ZS1 + 6, ZS1 + 10, zt - 0.2] : [ZS1 + 2, zt - 0.2]) rail(roof, [x0, y, z], [x1, y, z], 0.3)
    if (l.detail) {
      for (let k = 0; k < nb; k++) {
        const xa = x0 + ((x1 - x0) * k) / nb, xb = x0 + ((x1 - x0) * (k + 1)) / nb
        rail(roof, [xa, y + 0.1, ZS1 + 2], [xb, y + 0.1, zt - 0.2], 0.15)
      }
    }
    // the two groups of four lit squares on the frame's avenue face
    for (let k = 0; k < 8; k++) {
      const xa = (k < 4 ? -82 : -30) + (k % 4) * 6.4
      block(sign, sign, rect(xa, y + 0.25, xa + 5.6, y + 0.75), zt - 7.6, zt - 1.6, 0.1)
      cap(sign, rect(xa, y + 0.25, xa + 5.6, y + 0.75), zt - 7.6, false)
    }
  }

  return [
    { part: white, material: PALETTE.trim },
    { part: win, material: { ...PALETTE.window, color: 0x8796a5 } },
    { part: brise, material: { ...finish('cn-louvres', 0xc9bba3), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.3 : 0.85) } },
    { part: roof, material: PALETTE.roof },
    { part: sign, material: finish('neon-cn-sign', 0xa9b4bf) },
    { part: dark, material: windowVariant(2, 0x5d6670) },
  ]
}

if (import.meta.main) await writeModel(ID, NAME, ANCHOR, BEARING, build, true)
