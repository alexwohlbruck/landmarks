/**
 * 444 North Elm Street, Greensboro, NC, the "Mushroom Building": built for the
 * Federal Home Loan Bank, later offices of VF Corporation. P. Connor Lee,
 * designed about 1968, opened 1970. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-444-north-elm.ts
 *
 * Writes the low and the detail model. Frame: y north along Elm Street
 * (bearing 3.3), x east, metres; z over 245.75 m, the lowest map ground near
 * the site. The model is written from Z0, the lowest ground under it.
 *
 * PLAN: OSM way/414236907 for place and bearing; the overhang's size from
 *   NC OneMap orthophotos and the camera fit, 38.5 x 44.5 m (OSM 36.6 x 43.7).
 * HEIGHTS (no lidar covers Greensboro; no published height was found): one
 *   camera fit of four photos solved together, with the window fins evenly
 *   spaced, residuals mostly under 5 px, +/- 0.4. Over the drive on the east
 *   side: stone 2.7, soffit 3.4, window openings 4.4 to 7.1, roof edge 8.4. A
 *   door reads 2.4 m high in the same fit. The fit's zero lies 1.4 m over the
 *   map's ground, so every height was taken down by that.
 * BAYS: 12 on the north side, counted: a yellow sheet in one window shows in
 *   two photos, the 7th bay from the west and the 6th from the east. 14 on the
 *   west and east sides, by the fit (13 or 15 fit slightly worse).
 * ESTIMATED: the two rooftop blocks, 2.6 and 3.6 m over the roof, from their
 *   shadows in the orthophotos, +/- 0.7. The biography calls the third storey
 *   electrical and service space.
 * UNSEEN: the south side. Its fascia is the same in the orthophotos, so its
 *   upper storey repeats the other three; its stone base is left plain.
 * WEST ENTRANCE: photo 2 shows the glazing's head and ends. A terrace wall
 *   hides its foot, which is estimated.
 * LEFT OUT: the terrace wall and railing on the street (site walls, not the
 *   building), ground lights, cameras, the tenants' free-standing sign.
 * SIGN: the building carries no name of its own in any photo.
 * METAL: none; the building is concrete, stone and dark glass.
 * COLOUR: concrete, stone and bronze from photos 1 and 3, pulled lighter.
 *
 * PHOTOS (evidence), Warren LeMay, 2019, CC0,
 *   https://commons.wikimedia.org/wiki/File:Elm_Street,_Greensboro,_NC_(...).jpg
 *   48987477873 (1, north-east), 48988036586 (2, north-west),
 *   48988231932 (3, north), 48988232157 (4, north-west)
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * Architect and dates: https://ncarchitects.lib.ncsu.edu/people/P000646
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import { pierced, skin, square } from './gso-market-street-church'
import { facing, rect } from './gso-preyer-courthouse'
import type { Pt } from './lettering'
import type { V3 } from './mesh'
import { finish } from './palette'
import { earcut } from './sf-de-young'

const Z0 = 0.2
/** Half sizes of the window storey, the step of its corners, and the stone base. */
const A = 19.27, B = 22.25, STEP = 0.43, BX = 15.6, BY = 18.6
const SOFFIT = 5.6, LIP = 6.4, HEAD = 9.5, ROOF = 10.6, STONE = 4.86, BATTER = 0.3

/** An opening with rounded corners, `n` pieces to a corner. */
const soft = (s: number, h: number, z0: number, z1: number, r: number, n: number): Pt[] =>
  ([[s + h - r, z0 + r, -90], [s + h - r, z1 - r, 0], [s - h + r, z1 - r, 90], [s - h + r, z0 + r, 180]] as const).flatMap(([x, z, a]) =>
    Array.from({ length: n + 1 }, (_, i): Pt => { const t = ((a + (90 * i) / n) * Math.PI) / 180; return [x + r * Math.cos(t), z + r * Math.sin(t)] }))

function build(detail: boolean) {
  const base = {
    concrete: finish('white-concrete', 0xe9e4da), stone: finish('fieldstone', 0xc4a57e),
    window: { name: 'window', color: 0x5d646d, roughness: 0.35 }, roof: finish('gravel-roof', 0xc9c4bb),
  }
  const k = new Kit(detail ? { ...base, shade: finish('concrete-shade', 0xb9b3a8), bronze: finish('dark-bronze', 0x5b4a40), door: finish('wood-door', 0x9a6b4a) } : base, 'concrete', detail)
  const P = k.parts, at = (q: XY[], z: number) => q.map(([x, y]): V3 => [x, y, z])
  const under = (q: XY[], z: number, m: string) => { for (const [a, b, c] of earcut(q)) P[m].tri([...q[c], z] as V3, [...q[b], z] as V3, [...q[a], z] as V3) }
  const box = (x: number, y: number) => rect(-x, x, -y, y)
  /** A panel on a wall that leans: `out(z)` is how far it stands off the plane w. */
  const leaning = (w: Wall, m: string, s0: number, s1: number, z0: number, z1: number, out: (z: number) => number) =>
    P[m].quad(w.p(s0, z0, out(z0)), w.p(s1, z0, out(z0)), w.p(s1, z1, out(z1)), w.p(s0, z1, out(z1)))

  // ---- Stone base, battered, and the moulding between it and the soffit
  P.stone.loft([at(box(BX + BATTER, BY + BATTER), Z0), at(box(BX, BY), STONE)])
  const core = box(BX, BY)
  k.course(core, detail ? [[0, STONE], [0.18, STONE], [0.18, 5.12], [0.26, 5.16], [0.26, 5.34], [0.36, 5.38], [0.36, SOFFIT]] : [[0, STONE], [0.3, STONE], [0.3, SOFFIT]])
  const batter = (z: number) => 0.03 + (BATTER * (STONE - z)) / (STONE - Z0)
  const west = facing(k, 'w', BX), east = facing(k, 'e', BX)
  // West entrance: glazing from floor to moulding. `facing` west counts s southward.
  leaning(west, 'window', -6.2, 3.7, 1.5, STONE, batter)
  if (detail) {
    for (const s of [-6.2, -4.55, -2.9, -1.25, 0.4, 2.05, 3.7]) leaning(west, 'bronze', s - 0.06, s + 0.06, 1.5, STONE, (z) => batter(z) + 0.05)
    leaning(west, 'bronze', -6.2, 3.7, 3.7, 3.82, (z) => batter(z) + 0.06)
    // East side: the staff door and the window beside it.
    leaning(east, 'door', 1.6, 2.6, 2.3, 4.7, batter)
    for (const s of [1.55, 2.65]) leaning(east, 'bronze', s - 0.05, s + 0.05, 2.3, 4.75, (z) => batter(z) + 0.03)
    leaning(east, 'window', -2.0, 1.1, 3.36, 4.5, batter)
    leaning(east, 'bronze', -0.5, -0.4, 3.36, 4.5, (z) => batter(z) + 0.03)
  }

  // ---- The overhang: soffit, fascia, a lip, the window storey, the sloping parapet
  const fascia = [[0.72, SOFFIT], [0.45, LIP]] as const
  P.concrete.loft(fascia.map(([t, z]) => at(box(A - t, B - t), z)))
  under(box(A - 0.72, B - 0.72), SOFFIT, 'concrete')
  const [a0, a1, a2] = [A, A - STEP, A - 2 * STEP], [b0, b1, b2] = [B, B - STEP, B - 2 * STEP]
  const corner = (sx: number, sy: number): XY[] => { const c: XY[] = [[a0, b2], [a1, b2], [a1, b1], [a2, b1], [a2, b0]].map(([x, y]): XY => [x * sx, y * sy]); return sx * sy > 0 ? c : c.reverse() }
  const ring = [corner(1, 1), corner(-1, 1), corner(-1, -1), corner(1, -1)].flat()
  under(ring, LIP, 'concrete'); k.lid(ring, HEAD, 'concrete')
  k.ring(ring).forEach((w, i) => { if (i % 5 !== 4) w.rect('concrete', 0, w.L, LIP, HEAD) })
  const DEEP = 0.95
  for (const [side, half, out, n] of [['n', a2, B, 12], ['s', a2, B, 12], ['e', b2, A, 14], ['w', b2, A, 14]] as const) {
    const w = facing(k, side, out), pitch = (2 * half) / n
    const mid = Array.from({ length: n }, (_, i) => -half + (i + 0.5) * pitch), h = pitch / 2 - 0.17
    const outer = mid.map((s) => (detail ? soft(s, h, 6.64, 9.3, 0.36, 3) : square(s, h, 6.64, 9.3)))
    const inner = mid.map((s) => (detail ? soft(s, h - 0.14, 6.72, 9.12, 0.3, 3) : square(s, h - 0.14, 6.72, 9.12)))
    pierced(P.concrete, w, [[-half, LIP], [half, LIP], [half, HEAD], [-half, HEAD]], outer)
    outer.forEach((o, i) => {
      skin(P.concrete, o.map((q) => w.p(...q, 0)), inner[i].map((q) => w.p(...q, -DEEP)))
      pierced(P.window, w, inner[i], [], -DEEP)
      if (detail) w.rect('bronze', mid[i] - h + 0.14, mid[i] + h - 0.14, 7.3, 7.42, -DEEP + 0.04)
    })
    if (!detail) continue
    // Rows of small square dents in the parapet and the fascia.
    const dents = n * 5
    for (let i = 0; i < dents; i++) {
      const s = -half + ((i + 0.5) * 2 * half) / dents
      leaning(w, 'shade', s - 0.09, s + 0.09, 10.05, 10.27, (z) => -STEP - (0.22 * (z - HEAD)) / (ROOF - HEAD) + 0.02)
      leaning(w, 'shade', s - 0.09, s + 0.09, 5.96, 6.14, (z) => -0.72 + (0.27 * (z - SOFFIT)) / (LIP - SOFFIT) + 0.02)
    }
  }
  P.concrete.loft([at(box(A - STEP, B - STEP), HEAD), at(box(A - 0.65, B - 0.65), ROOF - 0.08)])
  P[detail ? 'bronze' : 'concrete'].loft([at(box(A - 0.63, B - 0.63), ROOF - 0.08), at(box(A - 0.63, B - 0.63), ROOF), at(box(A - 0.95, B - 0.95), ROOF), at(box(A - 0.95, B - 0.95), ROOF - 0.45)])
  k.lid(box(A - 0.95, B - 0.95), ROOF - 0.45, 'roof')

  // ---- Rooftop blocks and the cooler
  for (const [x0, x1, y0, y1, up] of [[-11.2, -1.2, -7.5, 9.3, 2.6], [3.0, 11.9, -6.6, 8.6, 3.6]]) {
    const q = rect(x0, x1, y0, y1)
    if (detail) { k.ring(q).forEach((w) => w.rect('concrete', 0, w.L, ROOF - 0.45, ROOF + up - 0.1)); k.roof(q, ROOF + up, ROOF + up - 0.25, 0.3, 'roof', 0.1) } else k.box(q, ROOF - 0.45, ROOF + up, 'concrete', 'roof')
  }
  k.box(rect(5.8, 11.6, 10.8, 13.1), detail ? 11.0 : ROOF - 0.45, 12.5, 'concrete', detail ? 'shade' : 'concrete', detail)
  if (detail) for (const x of [6.0, 11.2]) for (const y of [11.0, 12.7]) k.ring(rect(x, x + 0.2, y, y + 0.2)).forEach((w) => w.rect('bronze', 0, w.L, ROOF - 0.45, 11.0))

  // ---- The canopy over the drive on the east side: two slabs set corner to corner, on stone piers
  for (const q of [rect(18.6, 22.5, 0.1, 4.8), rect(22.5, 26.6, 1.6, 6.3)]) {
    k.box(q, 5.05, 5.72, 'concrete', 'roof', true)
    if (detail) for (const w of k.ring(q)) for (let i = 0; i < 9; i++) { const s = ((i + 0.5) * w.L) / 9; if (w.p(s, 0)[0] > 18.8 && w.p(s, 0)[0] !== 22.5) w.rect('shade', s - 0.09, s + 0.09, 5.38, 5.56, 0.02) }
  }
  for (const [x, y] of [[21.0, 2.1], [24.6, 4.0]]) k.ring(rect(x - 0.45, x + 0.45, y - 0.45, y + 0.45)).forEach((w) => w.rect('stone', 0, w.L, Z0, 5.05))

  for (const p of Object.values(P)) for (let i = 1; i < p.pos.length; i += 3) p.pos[i] -= Z0
  return k
}

if (import.meta.main) for (const d of [false, true]) await build(d).write('gso-444-north-elm', `gso-444-north-elm${d ? '.detail' : ''}.glb`, 0, 0)
