/**
 * Auditório Simón Bolívar, Memorial da América Latina, São Paulo —
 * procedural, CC0-1.0, no textures. bun generators/sao-paulo-memorial-auditorio.ts
 * Writes models/sao-paulo-memorial-auditorio.glb (low) and .detail.glb
 * (detail: the glazing's mullions, finer curves, the canopy wall's
 * triangular openings).
 *
 * Oscar Niemeyer, 1989; rebuilt after the 2013 fire. Twin concrete shells
 * side by side, "a re-reading of Pampulha" (pt.wikipedia, "Memorial da
 * América Latina"). Frame: x along the shells (placed at bearing 13, so x
 * points 103°, the glazed entrance ends at -x, the stage at +x), y across.
 * Anchor -46.662064, -23.526836, inside the OSM outline way/171487631.
 *
 * From the OSM outline, in this frame: the north side straight at y 33.6,
 * x -52..42; the south side slanting from y -43 (x -42) to -21 (x 48); the
 * west entrance canopy x -59..-46, y -19..6; the rounded stage end x 44..60,
 * y -4..14. Two equal parabolic shells side by side, each 38 m across and
 * 25 m high, meeting in a valley at half height (p1, p2: seen end-on, the
 * valley half way up); the south shell is shorter where the outline's south
 * side cuts in. Heights ESTIMATED from p1, p2 and the aerial p3 (OSM's
 * 7.8 m is not the shells' height).
 *
 * Forms from the photos:
 * - the shells are bare concrete, a shade greyer than white, with a thick
 *   edge round each end; the ends are dark glass set back about 1.5 m,
 *   with vertical mullions (p1, p2);
 * - the third vault the article mentions is the entrance canopy (p4): a
 *   white shell springing from the ground on one side and arching over to
 *   a free edge, open beneath, before a white wall pierced with small
 *   triangular openings. Which side it springs from is ESTIMATED (south).
 *
 * Colours: grey concrete shells, white canopy and stage drum, dark glass
 * in the shells' ends. Night: the ends glow, the shells are floodlit.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Auditório Simón Bolívar 01.jpg — Dornicke, public domain
 *  p2 Auditório Simón Bolívar 02.jpg — Dornicke, public domain
 *  p3 Memorial da América Latina em São Paulo Brasil.jpg — Ana Paula Hirama, CC BY-SA 2.0 (aerial)
 *  p4 Auditório Simon Bolívar (Memorial da América Latina) (5613976861).jpg — paulisson miura, CC BY 2.0
 * Look-only sources: none. Doubts: shell height and the stage end are
 * estimated; the shells may taper toward the stage; the canopy's size
 * follows the OSM block, its height (7.5 m) is estimated from p4.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { barrel, bbox, cylinder, finishModel, sheet } from './sao-paulo-ipiranga-west-kit'
import { faceOf, fp } from './berlin-kit'

const ID = 'sao-paulo-memorial-auditorio'
const S = 38, H = 25, C = 13.5, MID = 1.1

function build(D: boolean) {
  const shellP = new Part(), white = new Part(), glass = new Part(), frame = new Part()
  const NP = D ? 26 : 14

  /** One shell centred at cy, from x0 to x1; its inner side stops in the valley at y = MID unless `full`. */
  const shell = (cy: number, x0: number, x1: number, full: boolean, skip: [boolean, boolean]) => {
    const z = (y: number) => Math.max(0, H * (1 - (2 * (y - cy) / S) ** 2))
    const north = cy + S / 2, south = cy - S / 2
    const ya = cy > MID ? north : full ? north : MID, yb = cy > MID ? (full ? south : MID) : south
    barrel({ shell: shellP, rim: shellP, glass, frame: D ? frame : null, map: (a, u, zz) => [a, u, zz], u0: ya, u1: yb, z, ends: [() => x0, () => x1], n: NP, rows: D ? 10 : 5, rimT: 0.8, set: 1.5, grid: 2.0, skip })
  }
  shell(MID + C, -52, 16, false, [false, true])
  shell(MID + C, 16, 42, true, [true, false])
  shell(MID - C, -44, 16, false, [false, false])
  {
    // Glass in the north shell's open inner half at x = 16, over the south shell's end.
    const cy = MID + C, z = (y: number) => Math.max(0, H * (1 - (2 * (y - cy) / S) ** 2))
    const n = D ? 10 : 5, x = 16 + 1.5, nn: V3 = [-1, 0, 0]
    for (let k = 0; k < n; k++) {
      const ya = MID - ((MID - (cy - S / 2)) * k) / n, yb = MID - ((MID - (cy - S / 2)) * (k + 1)) / n
      const A: V3 = [x, ya, 0], B: V3 = [x, yb, 0], Cc: V3 = [x, yb, Math.max(0, z(yb) - 0.8)], E: V3 = [x, ya, Math.max(0, z(ya) - 0.8)]
      if (E[2] <= 0 && Cc[2] <= 0) continue
      glass.tri(A, B, Cc, undefined, undefined, undefined, [nn, nn, nn])
      glass.tri(A, Cc, E, undefined, undefined, undefined, [nn, nn, nn])
    }
  }

  // --- The entrance canopy: a white shell springing from the ground on the south and arching to a free edge (p4).
  {
    const x0 = -59.6, x1 = -46.0, ys = -19.6, yn = 6.6, top = 7.5
    const n = D ? 18 : 9
    const prof: [number, number][] = Array.from({ length: n + 1 }, (_, k) => {
      const t = k / n, a = (Math.PI * 0.62) * t // a quarter-and-a-bit of an ellipse, ending past the crown
      return [ys + ((yn - ys) * (1 - Math.cos(a))) / (1 - Math.cos(Math.PI * 0.62)), top * Math.sin(a)]
    })
    const rows: V3[][] = [x0, (x0 + x1) / 2, x1].map((x) => prof.map(([y, z]) => [x, y, Math.max(0, z)] as V3))
    sheet(white, rows, [(x0 + x1) / 2, ys, 40])
    // Its edges: a thick lip along the free edge and the two ends.
    const T = 0.5
    const last = prof[n]
    bbox(white, { x0, x1, y0: last[0] - T, y1: last[0] + 0.05 }, last[1] - 0.6, last[1] + 0.05, 0.15, true)
    for (const [x, f] of [[x0, -1], [x1, 1]] as [number, number][]) {
      const nn: V3 = [f, 0, 0]
      for (let k = 0; k < n; k++) {
        const [ya, za] = prof[k], [yb, zb] = prof[k + 1]
        const A: V3 = [x, ya, Math.max(0, za)], B: V3 = [x, yb, Math.max(0, zb)], Cc: V3 = [x, yb, Math.max(0, zb - T)], E: V3 = [x, ya, Math.max(0, za - T)]
        white.tri(A, B, Cc, undefined, undefined, undefined, [nn, nn, nn])
        white.tri(A, Cc, E, undefined, undefined, undefined, [nn, nn, nn])
      }
    }
    // The wall under it, pierced with small triangular openings (p4).
    bbox(white, { x0: x1 - 0.6, x1: x1 + 0.4, y0: -14.0, y1: 4.0 }, 0, 4.2, 0.15)
    const f = faceOf([x1 - 0.6, 4.0], [x1 - 0.6, -14.0])
    const holes = D ? 9 : 5
    for (let i = 0; i < holes; i++) {
      const s = 1.5 + (15.0 * i) / (holes - 1), w = 0.55
      glass.tri(fp(f, s - w, 3.4, 0.05), fp(f, s + w, 3.4, 0.05), fp(f, s, 2.5, 0.05))
    }
  }

  // --- The rounded stage end.
  bbox(white, { x0: 40, x1: 50, y0: -4, y1: 14 }, 0, 14, 0.4)
  cylinder(white, 50, 5, 9, 0, 14, D ? 28 : 16, true)

  const lit = (_p: V3, n: V3) => (n[2] > 0.8 ? 0.15 : 0.55)
  return [
    { part: shellP, material: { ...finish('niemeyer-concrete', 0xdcd9d1), floodlight: lit } },
    { part: white, material: { ...finish('niemeyer-white', 0xf4f1ea), floodlight: lit } },
    { part: glass, material: { ...PALETTE.window, color: 0x4a4f57 } },
    { part: frame, material: finish('glazing-frame', 0x8a9096) },
  ]
}

const extras = { bearing: 13, osm: 'way/171487631', footprint: [119, 79], height: H }
await finishModel(ID, 'Auditório Simón Bolívar', build(false), extras, 5000)
await finishModel(ID, 'Auditório Simón Bolívar', build(true), extras, 40000, true)
