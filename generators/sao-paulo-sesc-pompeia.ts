/**
 * SESC Pompeia sports towers, São Paulo — procedural, CC0-1.0, no
 * textures. bun generators/sao-paulo-sesc-pompeia.ts
 * Writes models/sao-paulo-sesc-pompeia.glb (low) and .detail.glb (detail:
 * the water tower's board-marked rings, the walkways' parapets, rounder
 * holes).
 *
 * Lina Bo Bardi, 1977-86. At the back of the old factory, the two concrete
 * towers, "separated by a not buildable zone" over the buried Água Preta
 * stream and "connected by eight pedestrian walkways" (en.wikipedia), and
 * the water tower beside them. The factory sheds are their own model,
 * sao-paulo-sesc-pompeia-galpoes. Frame: x east, y north, bearing 0.
 * Anchor -46.682830, -23.526525, between the towers.
 *
 * From OSM, in this frame:
 * - way/519784031, tower A (sports): x -20.4..20.4, y -0.9..29.6, with a
 *   stair shaft x 3.3..14 out to y 33.9 on the north; 43.4 m;
 * - way/519785830, tower B (changing rooms): the skewed polygon south of
 *   the strip, x -11.2..12.7, y -34.4..-16.2; 49.4 m;
 * - the deck over the stream (way/727002130) between them, y -15..-2,
 *   which the walkways cross.
 * The water tower (not in OSM) stands in front of B's west face (p2, p5:
 * seen from the strip's west end and from Rua Barão do Bananal), about 6.4 m
 * across and 70 m high (ESTIMATED against A and B in p5), its shaft banded
 * by board-marked rings about 1.6 m apart (p2) and its top a flared saucer
 * ringed by sixteen concrete fins raking up and out (p6).
 *
 * Tower A's "cave" openings, placed from the photos rather than at random:
 * on the 30.5 m east face (p7, gridded) four columns of holes in five rows
 * at about 4.5, 13, 21.5, 30 and 37 m (the rows measured on p2 against the
 * 43.4 m height), each column a little off the next; the same on the west
 * face (p2, p5); five columns on the 40.8 m faces (p1, p3), none where the
 * walkways land or behind the shaft. Each is a lumpy cloud about 2.5 m
 * across, dark, with the red lattice screen set in its lower part (p4,
 * p7). Rainwater spouts project from the top of every face (p2, p7).
 * Tower B: small square windows with red frames, thirteen storeys, set off
 * from storey to storey (p2); on its north face the stack of landing slabs,
 * one a storey, that the walkways arrive at (p2, p10, p11).
 * Walkways: eight, in pairs that meet at B's landings, from A's south face
 * (p2, p3, p4); heights read off p2 against A's 43.4 m: landings on B at
 * 8, 15, 21.5 and 28 m.
 *
 * Colours: board-marked grey concrete (pulled light), red window frames
 * and screens. Night: the windows glow.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 SESC Pompeia - São Paulo - 20220726143144.jpg — Joalpe, CC BY-SA 4.0
 *  p2 SESCPompeia.jpg — Thomas Hobbs, CC BY-SA 2.0
 *  p3 Lina Bo Bardi, SESC Pompéia (5391718290).jpg — paulisson miura, CC BY 2.0
 *  p4 Passarelas do Sesc Pompeia.jpg — PedroTorres2002, CC BY-SA 4.0
 *  p5 Estação SESC-Pompeia • Linha 6 Laranja • São Paulo Metro • construção em julho 2022 • 2.jpg — Geogast, CC BY 4.0
 *  p6 Sesc Pompéia (4760595204).jpg — Andreia Reis, CC BY 2.0 (water tower top)
 *  p7 Sesc Pompéia - panoramio.jpg — CORRETOR-CARVALHO, CC BY-SA 3.0
 *  p10 Sesc Pompeia, Lina Bo Bardi (5877888447).jpg — Arte Fora do Museu, CC BY 2.0
 *  p11 Sesc Pompeia, Lina Bo Bardi (5877890951).jpg — Arte Fora do Museu, CC BY 2.0
 * Look-only sources: none. Doubts: the water tower's position and height
 * are estimated from photos (no OSM outline); the walkways' exact heights
 * and plan angles; B's skewed outline is taken from OSM as it is; the holes
 * of the north and west faces are seen only obliquely, and their shapes are
 * drawn, not traced.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { annulus, beam, bbox, ccw, cylinder, faceOf, finishModel, fpanel, lathe, prism, rect, type Face, type XY } from './sao-paulo-ipiranga-west-kit'
import { fp } from './berlin-kit'

const ID = 'sao-paulo-sesc-pompeia'
const A = rect(-20.4, 20.4, -0.9, 29.6), AH = 43.4
const SHAFT = rect(3.3, 14.0, 29.6, 33.9)
const B: XY[] = ccw([[4.6, -16.2], [12.7, -21.3], [7.6, -29.4], [4.5, -27.4], [0, -34.4], [-11.2, -27.2], [-4.6, -16.9], [1.6, -16.9], [3.4, -18.1]])
const BH = 49.4
const rnd = (k: number) => { const x = Math.sin(k * 12.9898) * 43758.5453; return x - Math.floor(x) } // a fixed, repeatable jitter

function build(D: boolean) {
  const concrete = new Part(), red = new Part(), win = new Part()

  /** A lumpy "cloud" opening on a face: dark, with the red screen in its lower part. */
  const cloud = (f: Face, s: number, z: number, r: number, seed: number) => {
    const n = D ? 14 : 9
    const rad = Array.from({ length: n }, (_, i) => r * (0.72 + 0.42 * rnd(seed * 7 + i)))
    const pt = (i: number, k: number, d: number, dz = 0) => {
      const a = (2 * Math.PI * i) / n + seed
      return fp(f, s + rad[i % n] * k * Math.cos(a) * 1.08, z + dz + rad[i % n] * k * Math.sin(a) * 0.92, d)
    }
    const c = fp(f, s, z, 0.06)
    for (let i = 0; i < n; i++) win.tri(c, pt(i, 1, 0.06), pt(i + 1, 1, 0.06))
    const cr = fp(f, s, z - r * 0.14, 0.1)
    for (let i = 0; i < n; i++) red.tri(cr, pt(i, 0.8, 0.1, -r * 0.14), pt(i + 1, 0.8, 0.1, -r * 0.14))
  }

  // --- Tower A, the north stair shaft, the spouts at the top.
  bbox(concrete, A, 0, AH, 0.35)
  bbox(concrete, SHAFT, 0, AH + 2.0, 0.3)
  {
    const F = { s: faceOf([A.x0, A.y0], [A.x1, A.y0]), e: faceOf([A.x1, A.y0], [A.x1, A.y1]), n: faceOf([A.x1, A.y1], [A.x0, A.y1]), w: faceOf([A.x0, A.y1], [A.x0, A.y0]) }
    const rows = [4.5, 13.1, 21.6, 29.8, 37.0]
    let seed = 1
    for (const [f, cols, key] of [[F.e, 4, 'e'], [F.w, 4, 'w'], [F.s, 5, 's'], [F.n, 5, 'n']] as [Face, number, string][]) {
      const L = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1])
      for (let c = 0; c < cols; c++) for (let r = 0; r < rows.length; r++) {
        const s = (L * (c + 0.5)) / cols + (rnd(seed + 3) - 0.5) * 1.6
        const z = rows[r] - c * 0.7 + (rnd(seed + 5) - 0.5) * 1.2
        seed += 1
        const wx = key === 's' ? A.x0 + s : key === 'n' ? A.x1 - s : 0
        if (key === 's' && wx > -10.5 && wx < 9.0 && z > 5 && z < 37) continue // the walkways land here
        if (key === 'n' && wx > SHAFT.x0 - 1.8 && wx < SHAFT.x1 + 1.8) continue // behind the stair shaft
        cloud(f, s, z, 1.3 + 0.35 * rnd(seed), seed * 1.7)
      }
      // Rainwater spouts at the top (p2, p7).
      const ns = Math.round(L / 7.5)
      for (let k = 0; k < ns; k++) {
        const s = (L * (k + 0.5)) / ns
        const [x0, y0] = fp(f, s, 0, 0), [x1, y1] = fp(f, s, 0, 1.3)
        beam(concrete, [x0, y0, AH - 0.9], [x1, y1, AH - 0.9], 0.45, 0.45)
      }
    }
  }

  // --- Tower B, skewed on its plot: square windows with red frames, set off storey to storey.
  prism(concrete, B, 0, BH)
  for (let i = 0; i < B.length; i++) {
    const a = B[i], b = B[(i + 1) % B.length], f = faceOf(a, b)
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 5 || (Math.abs(a[1] - b[1]) < 0.5 && a[1] > -17.5)) continue // short walls, and the north face the walkways land on
    const n = Math.max(1, Math.floor(L / 3.4))
    for (let k = 0; k < 13; k++) for (let j = 0; j < n; j++) {
      const s = (L * (j + 0.5)) / n + (rnd(i * 97 + k * 13 + j) - 0.5) * 1.4, z = 4.5 + k * 3.35
      if (s < 1.0 || s > L - 1.0) continue
      fpanel(red, f, s - 0.65, s + 0.65, z - 0.65, z + 0.65, 0.06)
      fpanel(win, f, s - 0.45, s + 0.45, z - 0.45, z + 0.45, 0.1)
    }
  }
  // The stack of landing slabs on B's north face, one a storey (p2, p10, p11).
  const xB = -1.5, yB = -16.9
  for (let k = 0; k < 12; k++) {
    const z = 4.6 + k * 3.35
    bbox(concrete, rect(xB - 2.8, xB + 2.8, yB - 0.2, yB + 2.2), z - 0.9, z, 0.2, true)
  }

  // --- The water tower in front of B's west face: ringed shaft, flared saucer, sixteen raking fins (p2, p6).
  {
    const cx = -15.0, cy = -21.5, r = 3.2, top = 67
    if (D) {
      const prof: [number, number][] = [[r, 0]]
      for (let z = 1.6; z < top - 0.2; z += 1.6) prof.push([r, z - 0.25], [r + 0.12, z - 0.1], [r + 0.12, z + 0.1], [r, z + 0.25])
      prof.push([r, top])
      lathe(concrete, cx, cy, prof, 16)
    } else cylinder(concrete, cx, cy, r, 0, top, 16)
    cylinder(concrete, cx, cy, r, top, top + 1.6, 16, false, r + 1.4)
    annulus(concrete, cx, cy, 0, r + 1.4, top + 1.6, true, 16)
    for (let k = 0; k < 16; k++) {
      const a = (2 * Math.PI * k) / 16, c = Math.cos(a), s = Math.sin(a)
      beam(concrete, [cx + c * (r + 0.8), cy + s * (r + 0.8), top + 1.8], [cx + c * (r + 4.0), cy + s * (r + 4.0), top + 3.6], 0.3, 0.55)
    }
    cylinder(concrete, cx, cy, 1.6, top + 1.6, top + 3.0, 12, true)
  }

  // --- The eight walkways, from A's south face to B's landings, crossing the deck.
  {
    const yA = A.y0
    const ways: [number, number, number][] = [ // [x on A, height on A, height on B]
      [-1.5, 8, 8], [5.5, 10.5, 8], [-7.5, 13, 15], [3.5, 15, 15],
      [-1.5, 21.5, 21.5], [6.0, 27, 21.5], [-7.5, 24, 28], [3.5, 34, 28],
    ]
    for (const [xA, hA, hB] of ways) {
      const a: V3 = [xA, yA - 0.2, hA], b: V3 = [xB, yB + 2.2, hB]
      beam(concrete, a, b, 2.4, 1.2)
      if (D) {
        // Low side walls along the deck (p4: a channel section).
        const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ox = (-dy / L) * 1.05, oy = (dx / L) * 1.05
        for (const sgn of [-1, 1]) beam(concrete, [a[0] + ox * sgn, a[1] + oy * sgn, a[2] + 1.05], [b[0] + ox * sgn, b[1] + oy * sgn, b[2] + 1.05], 0.3, 0.9)
      }
    }
  }

  return [
    { part: concrete, material: finish('sesc-concrete', 0xd3cec4) },
    { part: red, material: finish('sesc-red', 0xc4483c) },
    { part: win, material: PALETTE.window },
  ]
}

const extras = { osm: 'way/519784031', footprint: [49.3, 72.7], height: 70.6 }
await finishModel(ID, 'SESC Pompeia (towers)', build(false), extras, 5000)
await finishModel(ID, 'SESC Pompeia (towers)', build(true), extras, 40000, true)
