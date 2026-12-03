/**
 * Basílica Menor de San Francisco de Asís, Havana — procedural, CC0-1.0,
 * no textures.
 * bun generators/hav-san-francisco-de-asis.ts
 *
 * Map frame: x east, y north, z up, metres; bearing 1° (the outline's
 * axis, within a degree of the map's). Anchor at the area centroid of OSM
 * way/38575195: -82.3484900, 23.1370901. The church runs east–west; the
 * long north side faces the Plaza de San Francisco, the bell tower stands
 * over the main portal at the west end.
 *
 * Evidence
 * - OSM (measured): outline way/38575195 (3 levels), x -22.8…25.8,
 *   y -15.3…14.6, its east end cut on a slant; tower part way/1204415493
 *   (height 20, too low for the tower the photos show) x -22.7…-14.7,
 *   y -1.3…5.9.
 * - Published: bell tower 46 m (Wikipedia, "Basilica Menor de San
 *   Francisco de Asís"), the tallest in old Havana; church 1580s, rebuilt
 *   1719–1738.
 * - Photos (Wikimedia Commons, looked at, measured on the side views, not
 *   traced):
 *   north side and tower 2016, Eric Weingart, CC BY-SA 4.0,
 *     https://commons.wikimedia.org/wiki/File:Basilica_Menor_de_San_Francisco_de_Asis_in_Havana_2016.jpg;
 *   from the plaza, Dudva, CC0,
 *     https://commons.wikimedia.org/wiki/File:Basilica_Menor_de_San_Francisco_de_Asis_(Havana).jpg;
 *   from the north-east along Oficios, Tony Hisgett, CC BY 2.0,
 *     https://commons.wikimedia.org/wiki/File:Basilica_Menor_de_San_Francisco_de_Asis_(3213210113).jpg;
 *   north side, Brian Snelson, CC BY 2.0,
 *     https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Francisco_de_As%C3%ADs_.jpg;
 *   north side, Callelinea, public domain,
 *     https://commons.wikimedia.org/wiki/File:Basilica_Menor_de_San_Francisco_de_Asis_in_havana.JPG.
 *
 * Numbers
 * - Tower: OSM plan (8 × 7.2 m); stages scaled from the 2016 side photo
 *   (23 px/m at the wall, tops stretched ×1.09 to the published 46 m,
 *   which the north-east photo's 5.5 : 1 height-to-width also gives):
 *   portal stage to 21.3, ledge, two-window stage to 30.5, belfry to 37.9,
 *   top arch stage to 41.7, parapet with corner pinnacles to 43.4, cross 46.
 * - Nave walls 11.5 with cornice and balustrade to 12.8; the row of
 *   rounded vault ends (six a side) to 17.5 with a dormer in each; tiled
 *   gable over the east end to 17.8 (side photo, 23 px/m).
 * - Side portal at x 9 (door 3 × 5.2 m, frontispiece 7 m wide to 9.6),
 *   buttresses at x -3 and -14, blind arch with the cross between them.
 * - Estimated: the south side (no licensed photo of it found) is drawn
 *   like the north; the west portal on the tower's base is drawn as a
 *   pale frontispiece with the door and a niche (Tony Hisgett's photo
 *   shows it only at an angle).
 *
 * Doubts
 * - The roofs between the vault ends are not seen in any photo; drawn flat.
 * - Terrain: Mapterhorn is z12 only here; see the report.
 *
 * Night: the stone is floodlit from the plaza; `_FLOODLIGHT` on the stone
 * and trim, the tower brightest.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE } from './palette'

type XY = [number, number]
const stone = new Part(), trim = new Part(), tile = new Part(), win = new Part(), door = new Part(), shade = new Part()

function tri(p: Part, a: V3, b: V3, c: V3, n?: V3[]) { p.tri(a, b, c, undefined, undefined, undefined, n) }
function quad(p: Part, a: V3, b: V3, c: V3, d: V3) { tri(p, a, b, c); tri(p, a, c, d) }
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p) {
  quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  quad(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  quad(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  if (top) quad(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
}
function ledge(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, out: number) {
  const r = (o: number, z: number): V3[] => [[x0 - o, y0 - o, z], [x1 + o, y0 - o, z], [x1 + o, y1 + o, z], [x0 - o, y1 + o, z]]
  const rings = [r(0, z0), r(out, z0 + (z1 - z0) * 0.35), r(out, z1)]
  for (let k = 0; k < 2; k++) for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(p, rings[k][i], rings[k][j], rings[k + 1][j], rings[k + 1][i]) }
  const t = rings[2]
  quad(p, t[0], t[1], t[2], t[3])
}
/** A flat shape (u, z) on a vertical plane: origin o, along-direction t (unit), outward normal n; offset off. */
function plane(o: XY, t: XY, off: number) {
  const n: XY = [t[1], -t[0]] // outward is to the right of the along-direction
  return (u: number, z: number): V3 => [o[0] + t[0] * u + n[0] * off, o[1] + t[1] * u + n[1] * off, z]
}
function panel(p: Part, P: (u: number, z: number) => V3, u: number, w: number, z0: number, z1: number, arch = false) {
  const r = w / 2, sp = arch ? z1 - r : z1
  quad(p, P(u - r, z0), P(u + r, z0), P(u + r, sp), P(u - r, sp))
  if (arch) for (let k = 0; k < 8; k++) {
    const a0 = (k * Math.PI) / 8, a1 = ((k + 1) * Math.PI) / 8
    tri(p, P(u, sp), P(u + r * Math.cos(a0), sp + r * Math.sin(a0)), P(u + r * Math.cos(a1), sp + r * Math.sin(a1)))
  }
}
/** Ear-clipping triangulation of a simple counter-clockwise ring. */
function triangulate(ring: XY[]): [number, number, number][] {
  const idx = ring.map((_, i) => i), out: [number, number, number][] = []
  const area2 = (a: XY, b: XY, c: XY) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  const inside = (p: XY, a: XY, b: XY, c: XY) => area2(a, b, p) > 1e-9 && area2(b, c, p) > 1e-9 && area2(c, a, p) > 1e-9
  let guard = 0
  while (idx.length > 3 && guard++ < 10000) {
    let clipped = false
    for (let k = 0; k < idx.length; k++) {
      const i0 = idx[(k + idx.length - 1) % idx.length], i1 = idx[k], i2 = idx[(k + 1) % idx.length]
      const ar = area2(ring[i0], ring[i1], ring[i2])
      if (ar <= 1e-9) { if (Math.abs(ar) <= 1e-9) { idx.splice(k, 1); clipped = true; break } continue }
      if (idx.some((j) => j !== i0 && j !== i1 && j !== i2 && inside(ring[j], ring[i0], ring[i1], ring[i2]))) continue
      out.push([i0, i1, i2]); idx.splice(k, 1); clipped = true; break
    }
    if (!clipped) throw new Error('triangulation failed')
  }
  if (idx.length === 3) out.push([idx[0], idx[1], idx[2]])
  return out
}
function inset(ring: XY[], d: number): XY[] {
  const n = ring.length
  return ring.map((p, i) => {
    const a = ring[(i + n - 1) % n], c = ring[(i + 1) % n]
    const l0 = Math.hypot(p[0] - a[0], p[1] - a[1]), l1 = Math.hypot(c[0] - p[0], c[1] - p[1])
    const n0: XY = [-(p[1] - a[1]) / l0, (p[0] - a[0]) / l0], n1: XY = [-(c[1] - p[1]) / l1, (c[0] - p[0]) / l1]
    const k = 1 + n0[0] * n1[0] + n0[1] * n1[1]
    return [p[0] + (d * (n0[0] + n1[0])) / k, p[1] + (d * (n0[1] + n1[1])) / k]
  })
}

// ---------------------------------------------------------------------------
// The church body: the OSM outline walled to 11.5, a cornice band, a
// balustrade to 12.8, flat roof behind it.

const PLAN: XY[] = [
  [22.3, -10.9], [25.6, -10.9], [25.8, -7.2], [14.7, 14.6], [-22.8, 14.2], [-22.7, 5.9], [-22.5, -1.3],
  [-22.3, -11.3], [19.9, -15.2], [21.4, -15.3], [21.8, -13.3],
]
const WALL = 11.5
function ringWall(p: Part, ring: XY[], z0: number, z1: number) {
  for (let i = 0; i < ring.length; i++) {
    const a = ring[i], b = ring[(i + 1) % ring.length]
    quad(p, [a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z1], [a[0], a[1], z1])
  }
}
function ringCap(p: Part, ring: XY[], z: number) {
  for (const [a, b, c] of triangulate(ring)) tri(p, [...ring[a], z], [...ring[b], z], [...ring[c], z])
}
ringWall(stone, PLAN, 0, WALL)
{
  const out = inset(PLAN, -0.35), inn = inset(PLAN, 0.3), back = inset(PLAN, 0.6)
  // Cornice: out to 0.35 and back.
  for (let i = 0; i < PLAN.length; i++) {
    const j = (i + 1) % PLAN.length
    quad(trim, [...PLAN[i], WALL], [...PLAN[j], WALL], [...out[j], WALL + 0.35], [...out[i], WALL + 0.35])
    quad(trim, [...out[i], WALL + 0.35], [...out[j], WALL + 0.35], [...out[j], WALL + 0.55], [...out[i], WALL + 0.55])
    quad(trim, [...out[i], WALL + 0.55], [...out[j], WALL + 0.55], [...inn[j], WALL + 0.6], [...inn[i], WALL + 0.6])
  }
  // Balustrade on the cornice, its inner face and the roof behind.
  ringWall(trim, inn, WALL + 0.6, 12.8)
  for (let i = 0; i < PLAN.length; i++) {
    const j = (i + 1) % PLAN.length
    quad(trim, [...inn[i], 12.8], [...inn[j], 12.8], [...back[j], 12.8], [...back[i], 12.8])
    quad(trim, [...back[j], 12.8], [...back[i], 12.8], [...back[i], 12.2], [...back[j], 12.2])
  }
  ringCap(stone, back, 12.2)
}

// The rounded vault ends over the side chapels: six a side, each a raised
// round-topped hood (a semi-ellipse in section) running in from the
// balustrade, with a small window, pale with lime wash in every photo.
function hood(cx: number, yOut: number, yIn: number, half: number, z0: number, rise: number) {
  const n = 8, s = Math.sign(yOut - yIn)
  const prof: XY[] = Array.from({ length: n + 1 }, (_, k) => {
    const a = Math.PI - (k * Math.PI) / n
    return [cx + half * Math.cos(a), z0 + rise * Math.sin(a)]
  })
  for (let k = 0; k < n; k++) {
    const [x0, z0a] = prof[k], [x1, z1a] = prof[k + 1]
    if (s < 0) quad(stone, [x0, yIn, z0a], [x0, yOut, z0a], [x1, yOut, z1a], [x1, yIn, z1a])
    else quad(stone, [x1, yIn, z1a], [x1, yOut, z1a], [x0, yOut, z0a], [x0, yIn, z0a])
    // End face toward the street.
    if (s < 0) tri(stone, [cx, yOut, z0], [x1, yOut, z1a], [x0, yOut, z0a])
    else tri(stone, [cx, yOut, z0], [x0, yOut, z0a], [x1, yOut, z1a])
  }
  const P = s > 0 ? plane([cx, yOut], [-1, 0], 0.04) : plane([cx, yOut], [1, 0], 0.04)
  panel(win, P, 0, 1.4, z0 + 0.6, z0 + 2.0)
}
const southY = (x: number) => -11.3 + ((x + 22.3) * -3.9) / 42.2 // the south wall's slant
const HOOD_X = [-11.2, -5.6, 0.0, 5.6, 11.2]
for (const x of HOOD_X) {
  hood(x, 13.6, 6.5, 2.6, 12.2, 5.3)
  hood(x, southY(x) + 0.9, -6.5, 2.6, 12.2, 5.3)
}
// Central nave between them, a low lime-washed vault roof (grey in the photos), and the tiled gable over
// the east end that shows above the cornice in the side photos.
{
  const x0 = -14.7, x1 = 14.0, w = 6.5, z = 12.2, zr = 15.4
  quad(stone, [x0, -w, z], [x1, -w, z], [x1, 0, zr], [x0, 0, zr])
  quad(stone, [x1, w, z], [x0, w, z], [x0, 0, zr], [x1, 0, zr])
  tri(stone, [x1, -w, z], [x1, w, z], [x1, 0, zr])
  tri(stone, [x0, w, z], [x0, -w, z], [x0, 0, zr])
  // East end: a tiled gable roof over the chancel, ridge east–west, its
  // gable wall standing above the cornice at the east end (side photos).
  const ex0 = 14.0, ex1 = 19.0, ew = 9.0, ezr = 17.8
  quad(tile, [ex0, -ew, z], [ex1, -ew, z], [ex1, 0, ezr], [ex0, 0, ezr])
  quad(tile, [ex1, ew, z], [ex0, ew, z], [ex0, 0, ezr], [ex1, 0, ezr])
  tri(stone, [ex0, ew, z], [ex0, -ew, z], [ex0, 0, ezr])
  // The gable wall, a little proud of the roof.
  quad(stone, [ex1, -ew - 0.3, z], [ex1, ew + 0.3, z], [ex1, 0.3, ezr + 0.5], [ex1, -0.3, ezr + 0.5])
  quad(stone, [ex1 + 0.6, ew + 0.3, z], [ex1 + 0.6, -ew - 0.3, z], [ex1 + 0.6, -0.3, ezr + 0.5], [ex1 + 0.6, 0.3, ezr + 0.5])
  quad(trim, [ex1, ew + 0.3, z], [ex1 + 0.6, ew + 0.3, z], [ex1 + 0.6, 0.3, ezr + 0.5], [ex1, 0.3, ezr + 0.5])
  quad(trim, [ex1 + 0.6, -ew - 0.3, z], [ex1, -ew - 0.3, z], [ex1, -0.3, ezr + 0.5], [ex1 + 0.6, -0.3, ezr + 0.5])
  quad(trim, [ex1, 0.3, ezr + 0.5], [ex1 + 0.6, 0.3, ezr + 0.5], [ex1 + 0.6, -0.3, ezr + 0.5], [ex1, -0.3, ezr + 0.5])
}

// North side, facing the plaza: the baroque side portal, two buttresses, the
// blind arch with its cross; a few high windows. The south side (unseen in
// the photos) gets the portal and windows only, on its slanted wall.
for (const s of [1, -1]) {
  const L = Math.hypot(42.2, 3.9), N = Math.hypot(37.5, 0.4)
  const t: XY = s > 0 ? [-37.5 / N, -0.4 / N] : [42.2 / L, -3.9 / L]
  const o: XY = s > 0 ? [14.7, 14.6] : [-22.3, -11.3]
  const u = (x: number) => (s > 0 ? (14.7 - x) / (37.5 / N) : (x + 22.3) / (42.2 / L))
  const P = plane(o, t, 0.06), P2 = plane(o, t, 0.1)
  // Portal frontispiece: pale stone frame, a small pediment, the door.
  panel(trim, P, u(9), 7.0, 0, 9.0)
  tri(trim, P(u(9) - 3.8, 9.0), P(u(9) + 3.8, 9.0), P(u(9), 10.4))
  panel(stone, plane(o, t, 0.08), u(9), 4.0, 0, 6.0, true) // the arch's moulded surround
  panel(door, P2, u(9), 3.2, 0, 5.6, true)
  panel(shade, P2, u(9), 1.0, 6.6, 8.4, true)
  // Blind arch.
  if (s > 0) panel(trim, P, u(0.5), 3.6, 0.5, 6.0, true)
  // High windows.
  for (const x of [-10, 4, 15]) if (s > 0 || x < 15) panel(win, P, u(x), 1.2, 8.0, 10.0, true)
  // Buttresses.
  if (s > 0) for (const x of [-3, -13.8]) box(stone, x - 0.8, x + 0.8, 14.4, 15.6, 0, 10.8)
}

// ---------------------------------------------------------------------------
// The bell tower: OSM plan, stages stepping in at bevelled ledges, round-
// headed openings on every face, a parapet with corner pinnacles, the cross.

const TX0 = -22.7, TX1 = -14.7, TY0 = -1.3, TY1 = 5.9
type Stage = { z0: number; z1: number; ins: number; ops: [number, number, number][] } // openings: [width share, z0 offset, z1 offset from top]
const STAGES: Stage[] = [
  { z0: 0, z1: 21.3, ins: 0, ops: [] },
  { z0: 22.2, z1: 30.5, ins: 0.4, ops: [[0.24, 0.9, 5.0], [0.24, 4.3, 1.0]] },
  { z0: 31.2, z1: 37.9, ins: 0.75, ops: [[0.4, 0.8, 0.7]] },
  { z0: 38.6, z1: 41.7, ins: 1.3, ops: [[0.44, 0.25, 0.3]] },
]
for (let k = 0; k < STAGES.length; k++) {
  const st = STAGES[k], x0 = TX0 + st.ins, x1 = TX1 - st.ins, y0 = TY0 + st.ins, y1 = TY1 - st.ins
  box(stone, x0, x1, y0, y1, st.z0, st.z1, null)
  ledge(trim, x0, x1, y0, y1, st.z1, (STAGES[k + 1]?.z0 ?? st.z1 + 0.6), 0.4)
  const faces: [XY, XY, number][] = [[[x0, y0], [1, 0], x1 - x0], [[x1, y0], [0, 1], y1 - y0], [[x1, y1], [-1, 0], x1 - x0], [[x0, y1], [0, -1], y1 - y0]]
  for (const [o, t, L] of faces) {
    const P = plane(o, t, 0.05)
    for (const [ws, a, b] of st.ops) {
      const w = L * ws
      if (ws >= 0.3) {
        panel(trim, plane(o, t, 0.03), L / 2, w + 0.7, st.z0 + a - 0.3, st.z1 - b + 0.35, true)
        panel(shade, P, L / 2, w, st.z0 + a, st.z1 - b, true)
      } else {
        panel(trim, plane(o, t, 0.03), L / 2, w + 0.5, st.z0 + a - 0.2, st.z1 - b + 0.25, true)
        panel(shade, P, L / 2, w, st.z0 + a, st.z1 - b, true)
      }
    }
  }
}
// The portal stage: pilasters at the corners (the photos' buttress-like
// piers), and on the west face the main portal: pale frontispiece, door,
// niche over it.
for (const [x, y] of [[TX0, TY0], [TX1, TY0], [TX1, TY1], [TX0, TY1]]) box(stone, x - 0.5, x + 0.5, y - 0.5, y + 0.5, 0, 21.0)
{
  const P = plane([TX0, TY1], [0, -1], 0.06), L = TY1 - TY0
  panel(trim, P, L / 2, 5.6, 0, 15.0)
  const P2 = plane([TX0, TY1], [0, -1], 0.1)
  panel(door, P2, L / 2, 3.2, 0, 6.2, true)
  panel(shade, P2, L / 2, 1.4, 8.2, 12.6, true)
  for (const u of [L / 2 - 2.3, L / 2 + 2.3]) box(trim, TX0 - 0.6, TX0, TY1 - u - 0.3, TY1 - u + 0.3, 0, 14.6)
}
// Parapet with corner pinnacles, a small central pediment-block, the cross.
{
  const i = 1.3, x0 = TX0 + i, x1 = TX1 - i, y0 = TY0 + i, y1 = TY1 - i, z = 42.3
  box(trim, x0 + 0.2, x1 - 0.2, y0 + 0.2, y1 - 0.2, z, z + 0.7)
  for (const [x, y] of [[x0 + 0.45, y0 + 0.45], [x1 - 0.45, y0 + 0.45], [x1 - 0.45, y1 - 0.45], [x0 + 0.45, y1 - 0.45]]) {
    box(trim, x - 0.35, x + 0.35, y - 0.35, y + 0.35, z, z + 1.0)
    box(trim, x - 0.15, x + 0.15, y - 0.15, y + 0.15, z + 1.0, z + 1.6)
  }
  const cx = (TX0 + TX1) / 2, cy = (TY0 + TY1) / 2
  box(stone, cx - 1.0, cx + 1.0, cy - 1.0, cy + 1.0, z + 0.7, z + 1.4)
  box(trim, cx - 0.4, cx + 0.4, cy - 0.4, cy + 0.4, z + 1.4, z + 2.1)
  box(trim, cx - 0.12, cx + 0.12, cy - 0.12, cy + 0.12, z + 2.1, 46.0)
  box(trim, cx - 0.12, cx + 0.12, cy - 0.55, cy + 0.55, 45.0, 45.25)
}

// ---------------------------------------------------------------------------
// Colours: the weathered limestone reads a grey-ochre a shade darker than
// the cathedral's; carved frames paler; the vault hoods lime-washed pale
// (they share the stone, which is pale enough); tiles faded terracotta;
// doors dark wood; belfry openings in shadow.
const flood = (p: V3, n: V3): number => (n[2] > 0.7 ? 0.2 : p[2] > 20 ? 1 : 0.8)
const parts = [
  { part: stone, material: { ...finish('havana-coral', 0xdccdb3), floodlight: flood } },
  { part: trim, material: { ...finish('havana-coral-trim', 0xebe1cd), floodlight: flood } },
  { part: tile, material: finish('havana-tile', 0xc28770) },
  { part: win, material: PALETTE.window },
  { part: door, material: finish('door-oak', 0x7d5d48) },
  { part: shade, material: finish('belfry-shade', 0x6d665c) },
]
const triangles = parts.reduce((s, { part }) => s + part.triangles, 0)
if (triangles > 5000) throw new Error(`Triangle budget exceeded: ${triangles}`)
const glb = writeGlb('Basílica Menor de San Francisco de Asís', parts, {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the ground anchor',
  bearing: 1, osm: 'way/38575195', height: 46,
})
if (glb.length > 256000) throw new Error(`File budget exceeded: ${glb.length}`)
const out = new URL('../models/hav-san-francisco-de-asis.glb', import.meta.url).pathname
await Bun.write(out, glb)
console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
for (const { part, material } of parts) console.log(`  ${material.name}: ${part.triangles}`)
