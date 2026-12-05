/**
 * Edificio Metrópolis, Calle de Alcalá at the head of the Gran Vía, Madrid:
 * original procedural geometry, CC0-1.0. Writes
 * models/madrid-edificio-metropolis.glb and .detail.glb.
 * bun generators/madrid-edificio-metropolis.ts
 *
 * Jules and Raymond Février, 1907-1911, for La Unión y el Fénix; Metrópolis
 * Seguros since 1972, when the Phoenix on the dome was replaced by a winged
 * Victory.
 * Identity, in order (with the photo that shows it):
 *  1. the round corner rotunda on the point between Alcalá and the Gran Vía,
 *     carried up through the storeys on paired columns (Travelinho
 *     36131378034; _Lev_ 142637220);
 *  2. its black slate dome with gilt garlands and the drum with the
 *     METROPOLIS name, crowned by the winged Victory (traselvisor 2381485226;
 *     _yellowcat 7194390862);
 *  3. the white stone wings along both streets, six storeys under a
 *     balustrade (Travelinho; _Lev_).
 *
 * Frame: north up, BEARING 0: x east, y north, z up, metres. Origin = the
 * area centroid of OSM relation/4655046.
 *
 * Evidence
 * - OSM (ODbL): relation/4655046 (Edificio Metrópolis, the outline);
 *   relation/4748531 (the wings, 28 m, 6 levels); way/331667818 (the
 *   rotunda, a circle of 6.8 m radius, 37 m, dome roof, black) and
 *   way/332068538 (the inner drum, 3.45 m radius, 42 m, dome, gold).
 * - Published: the Février brothers, 1907-1911; the Phoenix taken away in
 *   1972 and the Victory put up in its place; the four statues on the
 *   columns of the rotunda (Mining, Agriculture, Industry, Commerce)
 *   (en.wikipedia, "Metropolis Building").
 * - Photos (Flickr via Openverse, all EVIDENCE):
 *   - "Edificio Metropolis. Madrid. Calle Alcala, esquina Gran Via.",
 *     traselvisor, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/10844429@N06/2381485226 : the dome lit;
 *   - "Edificio 'Metropolis', Madrid", _yellowcat, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/40375451@N03/7194390862 : the drum, the
 *     sign, the slate and gilt, the Victory;
 *   - "Edificio Metropolis, Madrid", Travelinho.com, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/150784871@N04/36131378034 : the rotunda's
 *     column orders and the Alcalá wing;
 *   - "Metropolis", _Lev_, CC BY-SA 2.0,
 *     https://www.flickr.com/photos/66158420@N00/142637220 : the whole
 *     building from Alcalá, used to scale the dome.
 *   No look-only source, no commercial imagery, no 3D tiles, no lidar.
 *
 * Numbers: the plan, the wings' 28 m and the rotunda's radius are OSM's.
 * Scaled from _Lev_'s photo against the rotunda's cornice: the cornice
 * 30 m, the drum to 36 m, the dome to 44 m, the Victory's tip about 50 m
 * (OSM's 37 and 42 m are the dome's foot and lantern drawn as solids).
 * Estimated: the column pairs (eight round the rotunda), storey bands.
 * Left out: the METROPOLIS lettering (a sign), the sculpture groups.
 *
 * Night: the rotunda and dome are floodlit (traselvisor); the windows glow.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { saveLods, type Layer } from './madrid-torre-moeve'
import { type XY } from './chi-aon-center'
import { turned } from './barcelona-arc-de-triomf'
import { extrude, simplify, wallOf, windows, type Mass } from './madrid-osm-parts'

const C: XY = [16.9, 3.55], R = 6.8
const WING = 28, CORNICE = 30, DRUM = 36, DOME = 44

function build(detail: boolean): Layer[] {
  const stone = new Part(), roof = new Part(), win = new Part(), slate = new Part(), gilt = new Part(), door = new Part()
  const seg = detail ? 24 : 14
  // the wings, with a balustrade line drawn as a slight step at the top
  const wing: Mass = { ring: simplify(WINGS, 0.25), z0: 0, z1: WING }
  const walls = extrude([wing], stone, roof)
  const outer = walls.filter((w) => Math.hypot(w.a[0] - C[0], w.a[1] - C[1]) > R + 0.5 || Math.hypot(w.b[0] - C[0], w.b[1] - C[1]) > R + 0.5)
  windows(win, outer, { storey: WING / 6.4, first: 1.2, pitch: detail ? 3.4 : 5.1, bay: detail ? 1.5 : 2.2, minLen: 5, skip: (z) => !detail && z > 3 && Math.round(z / (WING / 6.4)) % 2 === 0 })
  // ground-floor doors on the two street fronts
  for (const w of outer) {
    const { L, P } = wallOf(w.a, w.b)
    if (L < 15) continue
    door.quad(P(L * 0.45, 0, 0.06), P(L * 0.55, 0, 0.06), P(L * 0.55, 3.6, 0.06), P(L * 0.45, 3.6, 0.06))
  }

  // the rotunda: base, two column orders, cornice
  turned(stone, C[0], C[1], [[R, 0], [R, CORNICE - 1], [R + 0.5, CORNICE - 0.6], [R + 0.5, CORNICE], [R - 0.3, CORNICE]], seg)
  // its windows between the column pairs, a band per storey
  const pairs = 8
  for (let k = 0; k < pairs; k++) {
    const t = (k + 0.5) * (2 * Math.PI) / pairs
    const u: XY = [Math.cos(t), Math.sin(t)]
    if (u[0] < -0.35) continue // the back, inside the wings
    const tan: XY = [-u[1], u[0]], w = detail ? 1.0 : 1.3
    const P = (s: number, z: number): V3 => [C[0] + u[0] * (R + 0.06) + tan[0] * s, C[1] + u[1] * (R + 0.06) + tan[1] * s, z]
    for (let z = 5; z < CORNICE - 4; z += detail ? 4.4 : 8.8) win.quad(P(-w, z), P(w, z), P(w, z + 2.6), P(-w, z + 2.6))
    if (z0door(u)) door.quad(P(-1.4, 0), P(1.4, 0), P(1.4, 3.8), P(-1.4, 3.8))
    // the column pair at the edge of the bay (on the face before it)
    const tc = k * (2 * Math.PI) / pairs, uc: XY = [Math.cos(tc), Math.sin(tc)]
    if (uc[0] < -0.35) continue
    for (const off of detail ? [-0.55, 0.55] : [0]) {
      const cx = C[0] + uc[0] * (R + 0.45) - uc[1] * off, cy = C[1] + uc[1] * (R + 0.45) + uc[0] * off
      turned(stone, cx, cy, [[detail ? 0.35 : 0.55, 4.5], [detail ? 0.35 : 0.55, CORNICE - 1]], detail ? 6 : 4)
    }
  }
  // the drum with its pediment windows, then the slate dome with gilt bands,
  // the lantern and the Victory
  const rd = R - 1.2
  turned(stone, C[0], C[1], [[R - 0.3, CORNICE], [rd, CORNICE + 0.6], [rd, DRUM - 0.7], [rd + 0.35, DRUM - 0.3], [rd + 0.35, DRUM]], seg)
  const prof: XY[] = []
  const n = detail ? 9 : 5
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * (Math.PI / 2)
    prof.push([0.9 + (rd - 0.9) * Math.cos(a) ** 0.85, DRUM + (DOME - 1.6 - DRUM) * Math.sin(a)])
  }
  turned(slate, C[0], C[1], [[rd + 0.35, DRUM], ...prof], seg)
  // gilt garlands: thin bands proud of the slate at a third and two thirds up
  for (const f of [0.25, 0.6]) {
    const i = Math.round(f * n), [r0, z0] = prof[i], [r1, z1] = prof[Math.min(n, i + 1)]
    const k = 0.4
    turned(gilt, C[0], C[1], [[r0 + 0.08, z0], [r0 + 0.08 + (r1 - r0) * k, z0 + (z1 - z0) * k]], seg)
  }
  // lantern and pedestal
  turned(gilt, C[0], C[1], [[0.9, DOME - 1.6], [1.1, DOME - 1.4], [0.8, DOME - 0.4], [0.55, DOME], [0, DOME]], detail ? 10 : 6)
  victory(slate, C[0], C[1], DOME, detail)
  const lit = (_p: V3, nn: V3) => (nn[2] > 0.7 ? 0.3 : 1)
  return [
    { part: stone, material: { ...finish('metropolis-stone', 0xeee9df), floodlight: lit } },
    { part: roof, material: PALETTE.roof },
    { part: win, material: PALETTE.window },
    { part: slate, material: { ...finish('metropolis-slate', 0x3b4147), floodlight: lit } },
    { part: gilt, material: { ...finish('metropolis-gilt', 0xbf9d55), floodlight: lit } },
    { part: door, material: PALETTE.entrance },
  ]
}

/** The ground-floor entrance faces the junction (east). */
const z0door = (u: XY) => u[0] > 0.9

/** The winged Victory: a figure 5 m tall on the lantern, wings spread back and up. */
function victory(p: Part, x: number, y: number, z: number, detail: boolean) {
  turned(p, x, y, [[0.55, z], [0.5, z + 1.6], [0.42, z + 3.3], [0.3, z + 4.0], [0.22, z + 4.3], [0.24, z + 4.7], [0, z + 5.0]], detail ? 8 : 5)
  // the wings: two thin blades from the shoulders, rising behind
  for (const s of [-1, 1]) {
    const sh: V3 = [x - 0.2, y + s * 0.3, z + 3.8], tip: V3 = [x - 1.0, y + s * 2.0, z + 6.0], low: V3 = [x - 0.6, y + s * 1.6, z + 3.2]
    if (s > 0) { p.tri(sh, low, tip); p.tri(sh, tip, low) } else { p.tri(sh, tip, low); p.tri(sh, low, tip) }
  }
  // the raised arm with the laurel
  const t = 0.12
  const a: V3 = [x + 0.1, y - 0.3, z + 3.9], b: V3 = [x + 0.7, y - 0.4, z + 5.6]
  p.quad([a[0] - t, a[1], a[2]], [a[0] + t, a[1], a[2]], [b[0] + t, b[1], b[2]], [b[0] - t, b[1], b[2]])
  p.quad([a[0] + t, a[1], a[2]], [a[0] - t, a[1], a[2]], [b[0] - t, b[1], b[2]], [b[0] + t, b[1], b[2]])
}

// OSM relation/4748531, the wings (28 m), in the model frame
const WINGS: XY[] = [[-16.8, 12.5], [-15.5, 8.9], [-13.4, 3.0], [-20.7, 0.4], [-15.2, -13.0], [-13.4, -17.3], [4.1, -9.8], [16.1, -4.6], [15.6, -3.1], [14.8, -2.9], [13.6, -2.3], [12.1, -1.2], [11.9, -1.0], [11.2, -0.1], [10.6, 1.1], [10.2, 2.4], [10.1, 4.0], [10.3, 5.3], [10.9, 6.7], [11.5, 7.7], [12.5, 8.7], [13.3, 9.3], [13.3, 10.4], [-7.4, 11.8]]

if (import.meta.main) {
  await saveLods('madrid-edificio-metropolis', 'Edificio Metrópolis', { anchor: [40.418787, -3.6974947], bearing: 0, height: DOME + 6 }, build(false), build(true))
}
