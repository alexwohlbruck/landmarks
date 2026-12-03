/**
 * SESC Pompeia sports towers, São Paulo — procedural, CC0-1.0, no
 * textures. bun generators/sao-paulo-sesc-pompeia.ts
 * Writes models/sao-paulo-sesc-pompeia.glb (low) and .detail.glb (detail:
 * the water tower's board-marked rings, the walkways as channels of deck
 * and parapets, the landings as open trays, B's windows as red frames round
 * dark panes over concrete sills, the red vent pairs over A's walkway
 * doors, rounder holes and saucer).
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
 * across and 70 m high (ESTIMATED against A and B in p1, p5), its shaft
 * banded by board-marked rings about 1.6 m apart (p1, p2) and its top a
 * saucer curving out from the shaft to a rim (p6), ringed by sixteen
 * concrete fins raking up and out from its top (p6).
 *
 * Tower A's "cave" openings, placed from the photos rather than at random:
 * on the 30.5 m east face (p7, gridded) four columns of holes in five rows
 * at about 4.5, 13, 21.5, 30 and 37 m (the rows measured on p2 against the
 * 43.4 m height), each column a little off the next; the same on the west
 * face (p2, p5); five columns on the 40.8 m faces (p1, p3), none where the
 * walkways land or behind the shaft. Each is a lumpy cloud about 2.5 m
 * across, dark, the red lattice screen filling all but a sliver at its head
 * (p2, p7); one in ten stands open, all dark (p1). Concrete rainwater
 * troughs rake out of the top of every face, four on the short faces and
 * five on the long (p1, p2, p7), and out of B's top (p2). Where each
 * walkway enters A, a wide red door screen with a pair of round red vents
 * over it (p4).
 * Tower B: square windows about 1.6 m with red frames, thirteen storeys,
 * about one per 4.5 m a storey, set off and some left out so they scatter
 * (p2, p3); a lift head on the roof (p2); on its north face the stack of
 * landings, slab and solid parapet, one a storey, that the walkways arrive
 * at (p2, p10, p11).
 * Walkways: eight, in pairs that meet at B's landings, from A's south face
 * (p2, p3, p4); channels about 1.8-2 m deep overall (p1, p2, p11); heights
 * read off p2 against A's 43.4 m: landings on B at 8, 15, 21.5 and 28 m.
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
 * Look-only sources: none. Still differs: the board marking and the SESC
 * sign on B's roof are left out (texture, lettering). Doubts: the water tower's position and height
 * are estimated from photos (no OSM outline); the walkways' exact heights
 * and plan angles; B's skewed outline is taken from OSM as it is; the holes
 * of the north and west faces are seen only obliquely, and their shapes are
 * drawn, not traced.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { beam, bbox, box, ccw, cylinder, faceOf, fblock, finishModel, fpanel, lathe, prism, rect, type Face, type XY } from './sao-paulo-ipiranga-west-kit'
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
    const n = D ? 16 : 12
    const rad = Array.from({ length: n }, (_, i) => r * (0.74 + 0.4 * rnd(seed * 7 + i)))
    const pt = (i: number, k: number, d: number, dz = 0) => {
      const a = (2 * Math.PI * i) / n + seed
      return fp(f, s + rad[i % n] * k * Math.cos(a) * 1.08, z + dz + rad[i % n] * k * Math.sin(a) * 0.92, d)
    }
    const c = fp(f, s, z, 0.04)
    for (let i = 0; i < n; i++) win.tri(c, pt(i, 1, 0.04), pt(i + 1, 1, 0.04))
    if (rnd(seed * 3.1) < 0.1) return // a few holes stand open, all dark (p1)
    // The red lattice fills most of the hole, a dark sliver left at its head (p2, p7).
    const cr = fp(f, s, z - r * 0.1, 0.08)
    for (let i = 0; i < n; i++) red.tri(cr, pt(i, 0.86, 0.08, -r * 0.1), pt(i + 1, 0.86, 0.08, -r * 0.1))
  }
  /** A rainwater spout: a concrete trough out of the top of a wall, raking down (p1, p2). */
  const spout = (f: Face, s: number, z: number) => {
    const [x0, y0] = fp(f, s, 0, -0.2), [x1, y1] = fp(f, s, 0, 2.0)
    beam(concrete, [x0, y0, z], [x1, y1, z - 0.8], 0.65, 0.6)
  }

  // --- Tower A, the north stair shaft, the spouts at the top.
  bbox(concrete, A, 0, AH, 0.35)
  bbox(concrete, SHAFT, 0, AH + 2.0, 0.3)
  const FA = { s: faceOf([A.x0, A.y0], [A.x1, A.y0]), e: faceOf([A.x1, A.y0], [A.x1, A.y1]), n: faceOf([A.x1, A.y1], [A.x0, A.y1]), w: faceOf([A.x0, A.y1], [A.x0, A.y0]) }
  {
    const rows = [4.5, 13.1, 21.6, 29.8, 37.0]
    let seed = 1
    for (const [f, cols, key] of [[FA.e, 4, 'e'], [FA.w, 4, 'w'], [FA.s, 5, 's'], [FA.n, 5, 'n']] as [Face, number, string][]) {
      const L = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1])
      for (let c = 0; c < cols; c++) for (let r = 0; r < rows.length; r++) {
        const s = (L * (c + 0.5)) / cols + (rnd(seed + 3) - 0.5) * 1.6
        const z = rows[r] - c * 0.7 + (rnd(seed + 5) - 0.5) * 1.2
        seed += 1
        const wx = key === 's' ? A.x0 + s : key === 'n' ? A.x1 - s : 0
        if (key === 's' && wx > -10.5 && wx < 9.0 && z > 5 && z < 37) continue // the walkways land here
        if (key === 'n' && wx > SHAFT.x0 - 1.8 && wx < SHAFT.x1 + 1.8) continue // behind the stair shaft
        const rr = 1.3 + 0.35 * rnd(seed)
        cloud(f, s, Math.max(z, rr * 1.1 + 0.8), rr, seed * 1.7) // the lowest holes stay clear of the ground
      }
      // Rainwater spouts at the top: four on the short faces, five on the long (p1, p2, p7).
      const ns = Math.round(L / 7.5)
      for (let k = 0; k < ns; k++) {
        const s = (L * (k + 0.5)) / ns
        if (key === 'n' && A.x1 - s > SHAFT.x0 - 0.5 && A.x1 - s < SHAFT.x1 + 0.5) continue
        spout(f, s, AH - 0.9)
      }
    }
  }

  // --- Tower B, skewed on its plot: square windows with red frames, set off storey to storey.
  prism(concrete, B, 0, BH)
  // The lift and stair head on the roof (p2: a box over the parapet line).
  bbox(concrete, rect(-4.5, 1.5, -27.0, -21.0), BH, BH + 3.2, 0.25)
  for (let i = 0; i < B.length; i++) {
    const a = B[i], b = B[(i + 1) % B.length], f = faceOf(a, b)
    const L = Math.hypot(b[0] - a[0], b[1] - a[1])
    if (L < 5 || (Math.abs(a[1] - b[1]) < 0.5 && a[1] > -17.5)) continue // short walls, and the north face the walkways land on
    // About one window per 4.5 m a storey, set off and some left out, so they scatter (p2, p3).
    const n = Math.max(1, Math.floor(L / 4.5))
    for (let k = 0; k < 13; k++) for (let j = 0; j < n; j++) {
      const s = (L * (j + 0.5)) / n + (rnd(i * 97 + k * 13 + j) - 0.5) * 1.8, z = 4.5 + k * 3.35
      if (s < 1.2 || s > L - 1.2 || rnd(i * 31 + k * 7 + j * 3) < 0.2) continue
      if (D) {
        // Detail: the red frame as a ring round a dark pane, a concrete sill under it.
        const o = 0.8, t = 0.22
        fpanel(win, f, s - o + t, s + o - t, z - o + t, z + o - t, 0.04)
        fblock(red, f, s - o, s + o, z - o, z - o + t, 0, 0.1, { top: true })
        fblock(red, f, s - o, s + o, z + o - t, z + o, 0, 0.1, { top: false, bottom: true })
        fblock(red, f, s - o, s - o + t, z - o + t, z + o - t, 0, 0.1, { top: false })
        fblock(red, f, s + o - t, s + o, z - o + t, z + o - t, 0, 0.1, { top: false })
        fblock(concrete, f, s - o - 0.1, s + o + 0.1, z - o - 0.18, z - o, 0, 0.22, { top: true, bottom: true })
      } else {
        fpanel(red, f, s - 0.8, s + 0.8, z - 0.8, z + 0.8, 0.04)
        fpanel(win, f, s - 0.55, s + 0.55, z - 0.55, z + 0.55, 0.08)
      }
    }
    // Spouts at the top of B's long faces (p2).
    const ns = Math.max(1, Math.round(L / 6))
    for (let k = 0; k < ns; k++) spout(f, (L * (k + 0.5)) / ns, BH - 0.9)
  }
  // The stack of landings on B's north face, one a storey (p2, p10, p11):
  // a slab with a solid parapet, the walkways arriving at every other one.
  const xB = -1.6, yB = -16.9, LW = 2.9, LD = 3.0
  const level = (k: number) => 4.6 + k * 3.35
  for (let k = 0; k < 12; k++) {
    const z = level(k), R = rect(xB - LW, xB + LW, yB - 0.2, yB + LD)
    if (!D) bbox(concrete, R, z - 0.6, z + 1.0, 0.2, true)
    else {
      // Detail: an open tray, slab and parapet on the three free sides.
      box(concrete, R, z - 0.6, z, { bottom: true })
      box(concrete, rect(R.x0, R.x1, R.y1 - 0.25, R.y1), z, z + 1.0)
      box(concrete, rect(R.x0, R.x0 + 0.25, R.y0 + 0.2, R.y1 - 0.25), z, z + 1.0)
      box(concrete, rect(R.x1 - 0.25, R.x1, R.y0 + 0.2, R.y1 - 0.25), z, z + 1.0)
    }
  }

  // --- The water tower in front of B's west face: ringed shaft, flared saucer, sixteen raking fins (p1, p2, p6).
  {
    const cx = -15.0, cy = -21.5, r = 3.2, top = 67, n = D ? 24 : 20
    if (D) {
      const prof: [number, number][] = [[r, 0]]
      for (let z = 1.6; z < top - 1.4; z += 1.6) prof.push([r, z - 0.25], [r + 0.12, z - 0.1], [r + 0.12, z + 0.1], [r, z + 0.25])
      prof.push([r, top - 1.2])
      lathe(concrete, cx, cy, prof, n)
    } else cylinder(concrete, cx, cy, r, 0, top - 1.2, n)
    // The saucer: a bowl curving out from the shaft to a rim, its top flat (p6).
    const bowl: [number, number][] = D
      ? [[r, top - 1.2], [r + 0.5, top - 0.5], [r + 1.2, top + 0.1], [r + 1.9, top + 0.8], [r + 2.2, top + 1.4], [r + 2.2, top + 2.0], [r + 1.9, top + 2.2]]
      : [[r, top - 1.2], [r + 1.2, top + 0.1], [r + 2.2, top + 1.4], [r + 2.2, top + 2.0], [r + 1.9, top + 2.2]]
    lathe(concrete, cx, cy, bowl, n)
    cylinder(concrete, cx, cy, 1.8, top + 2.2, top + 3.4, 12, true)
    for (let k = 0; k < 16; k++) {
      const a = (2 * Math.PI * k) / 16, c = Math.cos(a), s = Math.sin(a)
      beam(concrete, [cx + c * (r + 1.2), cy + s * (r + 1.2), top + 2.3], [cx + c * (r + 4.6), cy + s * (r + 4.6), top + 4.6], D ? 0.32 : 0.4, D ? 0.6 : 0.7)
    }
  }

  // --- The eight walkways, from A's south face to B's landings, crossing the deck:
  // channels about 1.8 m deep, deck and parapets (p1, p2, p4, p11).
  {
    const yA = A.y0
    const ways: [number, number, number][] = [ // [x on A, walking level on A, landing on B]
      [-1.5, 8, 1], [5.5, 10.5, 1], [-7.5, 13, 3], [3.5, 15, 3],
      [-1.5, 21.5, 5], [6.0, 27, 5], [-7.5, 24, 7], [3.5, 34, 7],
    ]
    for (const [xA, hA, kB] of ways) {
      const hB = level(kB)
      const a: V3 = [xA, yA + 0.3, hA + 0.4], b: V3 = [xB, yB + LD - 0.4, hB + 0.4]
      if (!D) beam(concrete, [a[0], a[1], a[2] - 0.1], [b[0], b[1], b[2] - 0.1], 2.6, 2.0)
      else {
        const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = -dy / L, uy = dx / L
        const off = (p: V3, o: number, dz: number): V3 => [p[0] + ux * o, p[1] + uy * o, p[2] + dz]
        beam(concrete, off(a, 0, -0.75), off(b, 0, -0.75), 2.6, 0.7)
        for (const sg of [-1, 1]) beam(concrete, off(a, sg * 1.175, 0.25), off(b, sg * 1.175, 0.25), 0.25, 1.3)
      }
      // The red door screen where each walkway enters A (p2, p4), and in detail
      // the pair of round red vents above it (p4, n2).
      const s = xA - A.x0
      fpanel(red, FA.s, s - 1.6, s + 1.6, hA + 0.9, hA + 2.8, 0.04)
      if (D) for (const ds of [-0.85, 0.85]) {
        const c = hA + 3.9
        const ring = (d: number, rr: number) => Array.from({ length: 10 }, (_, i) => { const t = (2 * Math.PI * i) / 10; return fp(FA.s, s + ds + rr * Math.cos(t), c + rr * Math.sin(t), d) })
        const r0 = ring(-0.05, 0.6), r1 = ring(0.8, 0.62)
        for (let i = 0; i < 10; i++) red.quad(r0[(i + 1) % 10], r0[i], r1[i], r1[(i + 1) % 10])
        const cc = fp(FA.s, s + ds, c, 0.78)
        for (let i = 0; i < 10; i++) win.tri(cc, r1[i], r1[(i + 1) % 10])
      }
    }
  }

  return [
    { part: concrete, material: finish('sesc-concrete', 0xd3cec4) },
    { part: red, material: finish('sesc-red', 0xc4483c) },
    { part: win, material: PALETTE.window },
  ]
}

const extras = { osm: 'way/519784031', footprint: [49.3, 72.7], height: 71.9 }
await finishModel(ID, 'SESC Pompeia (towers)', build(false), extras, 6500)
await finishModel(ID, 'SESC Pompeia (towers)', build(true), extras, 40000, true)
