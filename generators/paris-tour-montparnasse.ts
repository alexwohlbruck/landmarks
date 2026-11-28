/**
 * Tour Montparnasse, Paris 15e — original procedural geometry, CC0-1.0.
 * bun generators/paris-tour-montparnasse.ts
 *
 * Eugène Beaudouin, Urbain Cassan, Louis de Hoÿm de Marien, Jean Saubot,
 * 1973: 59 storeys of offices on a lens plan with notched ends, in a dark
 * bronze-grey curtain wall ruled by pale vertical mullions, with two dark
 * plant-floor bands and the roof terrace on top.
 *
 * Frame: BEARING 39.3, the plan's long axis (OSM minimum rectangle) along
 * +y (compass 39.3, towards the rue de Rennes); +x is compass 129.3; z up,
 * metres. Origin = centroid of OSM way/16406633 (2.3219784, 48.8421127).
 * y = 0 is the lowest ground under the plan (Mapterhorn varies by about
 * 2 m round the tower); elevation 0.
 *
 * Evidence
 * - OSM way/16406633 (building=tower, height 210, 59 levels, roof flat):
 *   39.1 m across by 61.7 m long. Long sides are shallow arcs (radius about
 *   90 m, fitted to the outline); each end is a shallow V between two
 *   corner "horns" at x +-12.8, y +-30.8, with a notch where the horn meets
 *   the long side (x +-15.3 .. 16.5, y +-23). The outline was made
 *   symmetric (its points agree to within 0.4 m).
 * - The podium (way/168275529, the Maine-Montparnasse block) only touches
 *   the north-east end, and the tower outline doesn't cover it, so the
 *   model is the tower alone and replaces only its outline. way/756359962
 *   (a one-storey sliver along the west side, outside the outline) is left.
 * - Published (Wikipedia FR/EN): roof 210 m, 59 storeys, terrace on the
 *   59th floor; recladding planned 2025-2030 (Nouvelle AOM).
 * - Commons photos, in ~/landmarks-scratch/paris/work/paris-tour-montparnasse/photos/:
 *   - "Tour Montparnasse 20250513.jpg", Holomanga, CC0 (holomanga2025.jpg):
 *     the long side in May 2025, still the original facade: dark
 *     bronze-grey glass, pale bronze mullions every ~3.8 m, two darker
 *     plant-floor bands, the dark top floors and a thin pale coping.
 *   - "Paris Tour Montparnasse 1.jpg", Zairon, CC BY-SA 4.0 (zairon.jpg):
 *     the narrow end from the rue de Rennes (north-east), its proportions.
 *   - "Montparnasse Tower seen from the Jardin du Luxembourg.jpg",
 *     DiscoA340, CC BY-SA 4.0 (lux.jpg): from the north-east, far.
 *   - "Terrasse de la tour Montparnasse avec cœur Paris.jpg", Benji dl14,
 *     CC BY-SA 4.0 (terrasse.jpg): the roof deck inside glass screens, the
 *     mast.
 * - The recladding: no licensed photo of it found (the newest, May 2025,
 *   shows the old facade intact), so the model shows the facade as it
 *   stood then. Revisit once licensed photos of the new skin exist.
 *
 * Estimated: the plant-floor bands' heights (~84 and ~180 m, from the
 * Holomanga photo, corrected for its upward tilt), the lobby recess (6 m,
 * 1.2 m deep), the roof block (16 x 22 x 4 m) and the mast (to 226 m), the
 * screen height (2.8 m, from the terrace photo). Mullions are drawn at half
 * their real density (every ~7.6 m), as fins 0.6 m wide.
 *
 * Colour: the curtain wall is the May 2025 photo's warm mid grey-bronze
 * (#978d81), lighter than the dark plant-floor bands (#54504c).
 *
 * Night: the offices glow (`window-2`); the lobby is `entrance`.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { save } from './dc-white-house'

const BEARING = 39.3
const ANCHOR = { lng: 2.3219784, lat: 48.8421127 }
const H = 210

const wall = new Part(), fin = new Part(), band = new Part(), roof = new Part(), glass = new Part(), lobby = new Part()

type P = { x: number; y: number; smooth: boolean }
// One quadrant (x >= 0, y >= 0), counter-clockwise from the long side's middle.
function quadrant(): P[] {
  const out: P[] = []
  const R = 90.4, cx = 19.5 - R, a1 = Math.asin(23.1 / R)
  for (let k = 0; k <= 6; k++) {
    const a = (a1 * k) / 6
    out.push({ x: cx + R * Math.cos(a), y: R * Math.sin(a), smooth: k < 6 })
  }
  out.push({ x: 15.3, y: 22.8, smooth: false }, { x: 12.85, y: 30.8, smooth: false }, { x: 2.2, y: 27.3, smooth: false }, { x: 1.8, y: 26.5, smooth: false })
  return out
}
const Q = quadrant()
// Full ring, counter-clockwise from above.
const PLAN: P[] = [
  ...Q,
  { x: 0, y: 26.4, smooth: false },
  ...[...Q].reverse().map((p) => ({ ...p, x: -p.x })),
].filter((p, i, a) => i === 0 || Math.hypot(p.x - a[i - 1].x, p.y - a[i - 1].y) > 1e-6)
const PLAN_FULL: P[] = [
  ...PLAN.slice(0, -1), // drop the duplicate (-19.5, 0)
  ...PLAN.slice(0, -1).map((p) => ({ ...p, x: -p.x, y: -p.y })),
]
const N = PLAN_FULL.length

/** Outward normal of edge i -> i+1 (ring counter-clockwise). */
function edgeN(i: number): [number, number] {
  const a = PLAN_FULL[i], b = PLAN_FULL[(i + 1) % N]
  const dx = b.x - a.x, dy = b.y - a.y, l = Math.hypot(dx, dy)
  return [dy / l, -dx / l]
}
/** Vertex normal (mitre) for offsets. */
function vertN(i: number): [number, number] {
  const a = edgeN((i - 1 + N) % N), b = edgeN(i)
  const m = [a[0] + b[0], a[1] + b[1]], l = Math.hypot(m[0], m[1]) || 1
  const c = (m[0] / l) * b[0] + (m[1] / l) * b[1]
  return [m[0] / l / Math.max(0.5, c), m[1] / l / Math.max(0.5, c)]
}
const ringAt = (z: number, off = 0): V3[] => PLAN_FULL.map((p, i) => {
  const n = vertN(i)
  return [p.x + n[0] * off, p.y + n[1] * off, z]
})

/** A wall band between two heights, offset from the plan; smooth on the arcs, sharp at the corners. */
function wallBand(p: Part, z0: number, z1: number, off = 0, inward = false) {
  const lo = ringAt(z0, off), hi = ringAt(z1, off)
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N, e = edgeN(i)
    const nv = (k: number): V3 => {
      if (!PLAN_FULL[k].smooth) return [e[0], e[1], 0]
      const a = edgeN((k - 1 + N) % N), b = edgeN(k), l = Math.hypot(a[0] + b[0], a[1] + b[1])
      return [(a[0] + b[0]) / l, (a[1] + b[1]) / l, 0]
    }
    let ni = nv(i), nj = nv(j)
    if (inward) { ni = [-ni[0], -ni[1], 0]; nj = [-nj[0], -nj[1], 0] }
    p.tri(lo[i], lo[j], hi[j], undefined, undefined, undefined, [ni, nj, nj])
    p.tri(lo[i], hi[j], hi[i], undefined, undefined, undefined, [ni, nj, ni])
  }
}
/** A flat cap over the (star-shaped) ring, fanned from the centre. */
function capAt(p: Part, z: number, off = 0, up = true) {
  const r = ringAt(z, off), c: V3 = [0, 0, z]
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N
    if (up) p.tri(c, r[i], r[j])
    else p.tri(c, r[j], r[i])
  }
}
/** The horizontal ledge between two offsets at one height. */
function ledge(p: Part, z: number, offIn: number, offOut: number, up = true) {
  const a = ringAt(z, offIn), b = ringAt(z, offOut)
  for (let i = 0; i < N; i++) {
    const j = (i + 1) % N
    if (up) p.quad(a[i], b[i], b[j], a[j])
    else p.quad(a[i], a[j], b[j], b[i])
  }
}

// ---- Lobby: recessed glazing under the curtain wall.
const LOBBY = 6, REC = 1.2
wallBand(lobby, 0, LOBBY, -REC)
ledge(band, LOBBY, -REC, 0, false)

// ---- The curtain wall, with the two plant-floor bands and the dark top floors.
const BANDS: [number, number][] = [[81.5, 87.5], [177, 183], [204.5, 208.6]]
{
  let z = LOBBY
  for (const [b0, b1] of BANDS) {
    wallBand(wall, z, b0)
    wallBand(band, b0, b1, 0.08)
    z = b1
  }
  // the coping
  wallBand(fin, z, H, 0.12)
}

// ---- Mullions: pale fins every ~7.6 m round the plan, lobby to coping.
{
  const lens: number[] = []
  let per = 0
  for (let i = 0; i < N; i++) {
    const a = PLAN_FULL[i], b = PLAN_FULL[(i + 1) % N]
    lens.push(Math.hypot(b.x - a.x, b.y - a.y)); per += lens[i]
  }
  const count = Math.round(per / 7.6), W = 0.4, D = 0.28
  for (let k = 0; k < count; k++) {
    let s = (per * (k + 0.5)) / count, i = 0
    while (s > lens[i]) { s -= lens[i]; i++ }
    const a = PLAN_FULL[i], b = PLAN_FULL[(i + 1) % N], t = s / lens[i]
    // keep clear of the sharp corners
    if ((s < 0.8 && !a.smooth) || (lens[i] - s < 0.8 && !b.smooth)) continue
    const px = a.x + (b.x - a.x) * t, py = a.y + (b.y - a.y) * t
    const [nx, ny] = edgeN(i), tx = -ny, ty = nx
    const P = (u: number, d: number, z: number): V3 => [px + tx * u + nx * d, py + ty * u + ny * d, z]
    for (const [z0, z1] of [[LOBBY, BANDS[0][0]], [BANDS[0][1], BANDS[1][0]], [BANDS[1][1], BANDS[2][0]]]) {
      fin.quad(P(-W, D, z0), P(W, D, z0), P(W, D, z1), P(-W, D, z1))
      fin.quad(P(-W, -0.05, z0), P(-W, D, z0), P(-W, D, z1), P(-W, -0.05, z1))
      fin.quad(P(W, D, z0), P(W, -0.05, z0), P(W, -0.05, z1), P(W, D, z1))
    }
  }
}

// ---- Roof: the terrace deck, its glass screens, the plant block and the mast.
capAt(roof, H, 0.12)
{
  const S = 2.8, IN = -0.7
  wallBand(glass, H, H + S, IN)
  wallBand(glass, H, H + S, IN - 0.05, true)
  ledge(glass, H + S, IN - 0.05, IN)
  // plant and lift block in the middle
  const bx = 8, by = 11, bz = H + 4.2
  const r: V3[] = [[-bx, -by, H], [bx, -by, H], [bx, by, H], [-bx, by, H]]
  roof.loft([r, r.map(([x, y]) => [x, y, bz] as V3)])
  roof.cap(r.map(([x, y]) => [x, y, bz] as V3), true)
  // the mast
  const m = 0.45, mz = 226
  const mr = (z: number): V3[] => [[-m, 4 - m, z], [m, 4 - m, z], [m, 4 + m, z], [-m, 4 + m, z]]
  fin.loft([mr(bz), mr(mz)])
  fin.cap(mr(mz), true)
}

await save('paris-tour-montparnasse', 'Tour Montparnasse', [
  { part: wall, material: windowVariant(2, 0x978d81) },
  { part: fin, material: finish('montparnasse-mullion', 0xcdbfa8) },
  { part: band, material: finish('montparnasse-band', 0x54504c) },
  { part: roof, material: PALETTE.roof },
  { part: glass, material: PALETTE.glass },
  { part: lobby, material: { ...PALETTE.entrance, color: 0x7f7b75 } },
], { bearing: BEARING, elevation: 0, anchor: [ANCHOR.lat, ANCHOR.lng], height: H })
