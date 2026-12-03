/**
 * Obelisco de São Paulo — Obelisco Mausoléu aos Heróis de 32 (1947–70,
 * inaugurated 1955; sculptor Galileo Ugo Emendabili, engineer Ulrich
 * Edler), Parque Ibirapuera, São Paulo — original procedural geometry,
 * CC0-1.0.
 * bun generators/sao-paulo-obelisco.ts
 *   writes models/sao-paulo-obelisco.glb (low) and
 *   models/sao-paulo-obelisco.detail.glb (detail, zoom 16+).
 *
 * Map frame: x east, y north, z up, metres; origin at the OSM outline's
 * centroid (-46.6547380, -23.5847401) on the ground. Built turned to bearing
 * 52.9°: the model's x is the shaft's wider (7.8 m) side, its y the
 * narrower (6.6 m) one.
 *
 * What makes it the Obelisco: a tall, plain, slightly tapering shaft of
 * pale travertine, rectangular rather than square, with a very low
 * pyramidal cap; its lower third carved on every face with Emendabili's
 * reliefs of soldiers, one figure to a tier, alternating left and right
 * with carved words between them; a bronze door at its foot; and the round
 * mausoleum terrace it stands on, a travertine drum wall with a balustrade
 * of stone posts and green rails, and three arched gates into the
 * mausoleum (p2, q2).
 *
 * Feature list (the detail bar) and where each is drawn:
 *   identity — the tapering rectangular shaft (both); the low pyramidal
 *   cap (both); the relief zone on every face, four tiers to about 24 m
 *   (both: one posed mass per figure in the low model, legs, torso, head,
 *   arms and rifle in the detail); the round terrace drum (both); the
 *   three arched gates (both; their pale stepped surrounds and piers in
 *   the detail).
 *   secondary — the bronze door (both); the balustrade of stone posts with
 *   two green rails (detail only, thin); the terrace coping (both); the
 *   lawn on the terrace (both).
 *   left out — the carved words and the gates' inscription band
 *   (lettering), the shaft's stone coursing (texture-fine), the lightning
 *   rod (too thin), the ramps and stairs and the plaza (ground), the
 *   grilles in the gates (glazing-bar fine).
 *
 * Sources:
 * - Plan: OSM way/125451290 (building, height 72.075, man_made obelisk,
 *   roof:shape pyramidal, source pmsp): 7.8 × 6.6 m at the foot.
 *   OSM way/125450979 (historic=monument, the memorial's grounds) and the
 *   ring of water inside it, way/1068369729, which runs round the north,
 *   east and south from 27 m out and leaves the south-west open: the
 *   terrace is drawn inside the water, 26 m in radius, and its arches face
 *   the open south-west, where p2 shows them with no water before them.
 * - Height: 72 m (pt/en.wikipedia; Wikidata Q2914792; OSM 72.075), taken
 *   from the street, so the shaft rises 69 m from the terrace.
 * - Taper: the shaft narrows to about 0.76 of its foot at the top (p1, p2,
 *   measured on the photos), so the top is 5.9 × 5.0 m; the cap rises
 *   about 1.6 m (p1, q5, estimated).
 * - Reliefs (rework 3, 2026-12): p2, taken from about 150 m away so the
 *   shaft is barely foreshortened, at about 23 px a metre on the shaft
 *   (the 7.8 m face): the relief zone runs from about 5 m to 24 m above
 *   the terrace, four tiers of one figure each, 3.7–4.9 m tall, alternating
 *   right, left, right, left from the top, with the carved words in the
 *   other half of each tier; the narrow side shows one stacked column of
 *   four figures at the same tiers. p1 (relief top at about 40% of the
 *   visible shaft) agrees. The previous model's eight small figures
 *   between 3 and 14.5 m came from p6, a close view from below where the
 *   upper tiers are hidden by foreshortening; corrected here. Each wide
 *   face uses the same four poses, mirrored on the opposite face (the real
 *   figures differ: a crouching soldier, a man with a rifle at the port, a
 *   standing man over a kneeling one, a striding man).
 * - The door: p2, bronze, about 2.0 × 3.3 m, a little left of the middle
 *   of the face toward the arches (p6 shows it near one corner of another
 *   view; its face is not certain). The previous model's 0.9 × 2.3 m door
 *   was too small for p2.
 * - Terrace: p2, p5, q1, q2 and q8: the drum wall about 3 m high to the
 *   terrace floor, stone posts about 1 m tall every 3 m or so with two
 *   green-painted rails; three round-headed gates side by side, each about
 *   1.6 m wide, framed by a stepped pale surround on plain piers (q2). At
 *   the gates the plaza is dug a little lower, with ramps down to it (q1);
 *   the map's terrain has no such dip, so the gates are drawn a little
 *   shorter than they are, inside the 3 m wall.
 * - Colour: travertine, a warm pale grey (p1–p3); the door and gates
 *   bronze, dark green-grey (p6, q2); the rails green (p5, q2).
 *
 * Photos (Wikimedia Commons, all evidence):
 *   p1 "Obelisco de São Paulo 2019 04.jpg" — Mike Peel, CC BY-SA 4.0
 *   p2 "At Ibirapuera Park 2023 121.jpg" — Mike Peel, CC BY-SA 4.0 (from Av. Pedro Álvares Cabral)
 *   p3 "Obelisco de São Paulo - Brasil.jpg" — Davi Sanchez, CC BY 2.0 (far, from above)
 *   p4 "Obelisk of Sao Paulo.jpg" — Lucas B. Sales (Dornicke), public domain
 *   p5 "At Ibirapuera Park 2023 119.jpg" — Mike Peel, CC BY-SA 4.0 (the terrace wall and balustrade)
 *   p6 "Obelisco de São Paulo 2019 03.jpg" — Mike Peel, CC BY-SA 4.0 (one face's reliefs and the door)
 *   p7 "Obelisco de São Paulo, detalhe.JPG" — Dornicke, CC BY-SA 3.0 (reliefs, another face)
 *   p8 "Obelisco de São Paulo 01.jpg" — Dornicke, public domain (the balustrade and inscription)
 *   q1 "Obelisco de São Paulo 2019 05.jpg" — Mike Peel, CC BY-SA 4.0 (the gate wall and ramps)
 *   q2 "Obelisco de São Paulo 2019 07.jpg" — Mike Peel, CC BY-SA 4.0 (the three gates, frontal)
 *   q5 "Obelisco Mausoléo aos Heróis de 1932.jpg" — Sérgio Valle Duarte, CC BY 3.0 (the cap, from above)
 *   q8 "Obelisco de São Paulo 2019 08.jpg" — Mike Peel, CC BY-SA 4.0 (shaft over the gates)
 *
 * Estimated: the terrace's radius (from the water ring) and height, the
 * gates' size, each relief's outline and pose. Still differs: the four
 * faces' figures are one set of poses repeated; the gates are shorter than
 * the real ones (the dug plaza); the words are not carved.
 * Night: the shaft is floodlit from its foot.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'

const H = 72, HX = 3.9, HY = 3.3, TOP = 0.76, CAP = 1.6
const TZ = 3.0 // the terrace floor
const ZS = H - CAP // top of the shaft
const RT = 26 // the terrace's radius

export function build(detail: boolean) {
  const lawn = new Part(), stone = new Part(), relief = new Part(), cap = new Part(), door = new Part(), rail = new Part()
  const at = (z: number) => 1 - (1 - TOP) * ((z - TZ) / (ZS - TZ))
  const ring = (z: number): V3[] => {
    const s = at(z)
    return [[-HX * s, -HY * s, z], [HX * s, -HY * s, z], [HX * s, HY * s, z], [-HX * s, HY * s, z]]
  }

  // ---- the terrace: a drum wall with a coping, and its floor ----
  const NT = detail ? 48 : 32
  const circ = (r: number, z: number): V3[] =>
    Array.from({ length: NT }, (_, i) => [r * Math.cos((2 * Math.PI * i) / NT), r * Math.sin((2 * Math.PI * i) / NT), z] as V3)
  stone.loft([circ(RT, 0), circ(RT, TZ - 0.3), circ(RT + 0.25, TZ - 0.3), circ(RT + 0.25, TZ), circ(RT - 0.6, TZ)])
  // the terrace floor is lawn round a paved walk (p2, p5): a raised roof garden, so it is drawn
  lawn.loft([circ(RT - 0.6, TZ), circ(RT - 0.6, TZ + 0.01)])
  lawn.cap(circ(RT - 0.6, TZ + 0.01), true)

  if (detail) {
    // the balustrade: stone posts and two green rails, the rails broken by the posts
    const NP = 48
    for (let i = 0; i < NP; i++) {
      const q = (2 * Math.PI * (i + 0.5)) / NP
      const c: V3 = [Math.cos(q) * (RT - 0.05), Math.sin(q) * (RT - 0.05), TZ]
      const ux = Math.cos(q), uy = Math.sin(q), vx = -uy, vy = ux, h = 0.22
      const base = (z: number, g = 1): V3[] => [
        [c[0] - (ux + vx) * h * g, c[1] - (uy + vy) * h * g, z], [c[0] + (ux - vx) * h * g, c[1] + (uy - vy) * h * g, z],
        [c[0] + (ux + vx) * h * g, c[1] + (uy + vy) * h * g, z], [c[0] - (ux - vx) * h * g, c[1] - (uy - vy) * h * g, z],
      ]
      // a post with a slightly wider cap stone (p5)
      stone.loft([base(TZ), base(TZ + 0.9), base(TZ + 0.9, 1.2), base(TZ + 1.05, 1.2)])
      stone.cap(base(TZ + 1.05, 1.2), true)
    }
    for (const z of [TZ + 0.5, TZ + 0.85]) {
      const a = circ(RT - 0.05, z - 0.06), b = circ(RT - 0.05, z + 0.06)
      for (let i = 0; i < NT; i++) {
        const j = (i + 1) % NT
        rail.quad(a[i], a[j], b[j], b[i]) // the material is double-sided
      }
    }
  }

  // ---- three round-headed gates into the mausoleum, facing the open
  // south-west (model azimuth 172°, clockwise from +y, at bearing 52.9°) ----
  {
    const az = ((225 - 52.9) * Math.PI) / 180
    const nx = Math.sin(az), ny = Math.cos(az), tx = ny, ty = -nx
    const P = (u: number, z: number, d: number): V3 => [nx * (RT + d) + tx * u, ny * (RT + d) + ty * u, z]
    const SEG = detail ? 10 : 8
    /** A round-headed outline, half-width w, springing at s, as points from the right sill round to the left. */
    const arch = (u0: number, w: number, s: number, z0: number) => {
      const pts: [number, number][] = [[u0 + w, z0], [u0 + w, s]]
      for (let i = 1; i < SEG; i++) {
        const t = (Math.PI * i) / SEG
        pts.push([u0 + w * Math.cos(t), s + w * Math.sin(t)])
      }
      pts.push([u0 - w, s], [u0 - w, z0])
      return pts
    }
    const fan = (part: Part, pts: [number, number][], d: number) => {
      const c = P((pts[0][0] + pts[pts.length - 1][0]) / 2, pts[0][1], d)
      for (let i = 0; i < pts.length - 1; i++) part.tri(c, P(pts[i + 1][0], pts[i + 1][1], d), P(pts[i][0], pts[i][1], d))
    }
    const W = 0.8, S = 1.6 // half-width and springing
    {
      // the gate wall is a flat face (q1, q2), set into the drum: a block
      // whose front is the tangent plane and whose back ends inside the drum
      const u0 = -4.4, u1 = 4.4, z1 = TZ - 0.3
      const f = [P(u0, 0, 0), P(u1, 0, 0), P(u1, z1, 0), P(u0, z1, 0)], b = [P(u0, 0, -0.6), P(u1, 0, -0.6), P(u1, z1, -0.6), P(u0, z1, -0.6)]
      stone.quad(f[0], f[3], f[2], f[1])
      stone.quad(f[3], b[3], b[2], f[2])
      stone.quad(b[0], f[0], f[1], b[1])
      stone.quad(f[0], b[0], b[3], f[3])
      stone.quad(f[1], f[2], b[2], b[1])
    }
    for (const k of [-1, 0, 1]) {
      const u0 = k * 2.3
      fan(door, arch(u0, W, S, 0.02), 0.06)
      if (detail) {
        // the stepped pale surround: a band round the head and down the jambs
        const o = arch(u0, W + 0.32, S, 0.02), i = arch(u0, W, S, 0.02)
        for (let n = 0; n < o.length - 1; n++) {
          const a = P(i[n][0], i[n][1], 0.1), b = P(i[n + 1][0], i[n + 1][1], 0.1)
          const c = P(o[n + 1][0], o[n + 1][1], 0.1), e = P(o[n][0], o[n][1], 0.1)
          relief.quad(a, b, c, e)
          // the band's inner reveal, back to the wall
          relief.quad(b, a, P(i[n][0], i[n][1], 0), P(i[n + 1][0], i[n + 1][1], 0))
        }
      }
    }
    if (detail) {
      // plain piers framing the three gates (q2); the inscription band over them is lettering, left out
      const box = (u0: number, u1: number, z0: number, z1: number, d: number) => {
        const f = [P(u0, z0, d), P(u1, z0, d), P(u1, z1, d), P(u0, z1, d)], b = [P(u0, z0, 0), P(u1, z0, 0), P(u1, z1, 0), P(u0, z1, 0)]
        // tx points to -u seen from outside, so the corners run clockwise from outside: wind them back
        relief.quad(f[0], f[3], f[2], f[1])
        for (let k = 0; k < 4; k++) {
          const l = (k + 1) % 4
          relief.quad(b[k], f[k], f[l], b[l])
        }
      }
      for (const u of [-3.8, 3.8]) box(u - 0.35, u + 0.35, 0.02, 2.7, 0.14)
    }
  }

  // ---- the shaft and its cap ----
  stone.loft([ring(TZ), ring(ZS)])
  {
    const r = ring(ZS), apex: V3 = [0, 0, H]
    for (let i = 0; i < 4; i++) cap.tri(r[i], r[(i + 1) % 4], apex)
  }

  /** A point on face i (0: -y, 1: +x, 2: +y, 3: -x) at um metres from its middle (left to right seen from outside, at the foot's scale), height z, d out from it. */
  function onFace(i: number, um: number, z: number, d: number): V3 {
    const r = ring(z), a = r[i], b = r[(i + 1) % 4]
    const fw = i % 2 === 0 ? 2 * HX : 2 * HY
    const u = 0.5 + um / fw
    const mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, ml = Math.hypot(mx, my)
    return [a[0] + (b[0] - a[0]) * u + (mx / ml) * d, a[1] + (b[1] - a[1]) * u + (my / ml) * d, z]
  }
  /** A raised slab on face i over a convex outline of (u m, z above the terrace) points, counter-clockwise seen from outside, d proud. */
  function slab(part: Part, i: number, pts: [number, number][], d: number) {
    const q = pts.map(([u, z]) => onFace(i, u, TZ + z, 0)), o = pts.map(([u, z]) => onFace(i, u, TZ + z, d))
    for (let k = 1; k < o.length - 1; k++) part.tri(o[0], o[k], o[k + 1])
    for (let k = 0; k < o.length; k++) {
      const l = (k + 1) % o.length
      part.quad(q[k], q[l], o[l], o[k])
    }
  }
  /** A bar on face i from (u,z) a to b, half-width w, d proud: a limb or a rifle. */
  function bar(part: Part, i: number, a: [number, number], b: [number, number], w: number, d: number, wb = w) {
    const dx = b[0] - a[0], dz = b[1] - a[1], l = Math.hypot(dx, dz) || 1
    const nx = -dz / l, nz = dx / l
    slab(part, i, [[a[0] - nx * w, a[1] - nz * w], [b[0] - nx * wb, b[1] - nz * wb], [b[0] + nx * wb, b[1] + nz * wb], [a[0] + nx * w, a[1] + nz * w]], d)
  }

  /**
   * One relief figure, `h` tall, feet at z0, centred on u, facing `dir`
   * (+1 to the right as seen), in pose:
   * 'crouch' — bent low over a rifle; 'port' — striding, rifle across the
   * chest; 'pair' — a man standing over a kneeling one; 'stride' — a long
   * stride, one arm thrown forward.
   */
  function figure(i: number, u: number, z0: number, h: number, dir: number, pose: string) {
    const k = h / 4.2
    const F = (du: number, dz: number): [number, number] => [u + dir * du * k, z0 + dz * k]
    if (!detail) {
      // one posed mass: legs spread as a trapezoid, the torso leaning, the head
      const lean = pose === 'crouch' ? 0.7 : pose === 'stride' ? 0.4 : 0.15
      const hip = pose === 'crouch' ? 1.4 : 1.9
      const top = pose === 'crouch' ? 3.2 : 3.4
      const legs: [number, number][] = [F(-1.0, 0), F(1.0, 0), F(0.45, hip), F(-0.45, hip)]
      slab(relief, i, dir > 0 ? legs : [legs[1], legs[0], legs[3], legs[2]], 0.35)
      const body: [number, number][] = [F(-0.65, hip - 0.1), F(0.65, hip - 0.1), F(0.65 + lean, top), F(-0.65 + lean, top)]
      slab(relief, i, dir > 0 ? body : [body[1], body[0], body[3], body[2]], 0.45)
      const hd: [number, number][] = [F(lean - 0.35, top), F(lean + 0.35, top), F(lean + 0.35, top + 0.8), F(lean - 0.35, top + 0.8)]
      slab(relief, i, dir > 0 ? hd : [hd[1], hd[0], hd[3], hd[2]], 0.4)
      if (pose === 'pair') {
        const kn: [number, number][] = [F(0.9, 0), F(2.2, 0), F(2.1, 1.7), F(1.0, 1.7)]
        slab(relief, i, dir > 0 ? kn : [kn[1], kn[0], kn[3], kn[2]], 0.25)
      }
      return
    }
    const W = 0.3 * k, D = 0.32
    let hip: [number, number], sh: [number, number], footA: [number, number], footB: [number, number], kneeA: [number, number], kneeB: [number, number]
    if (pose === 'crouch') {
      hip = F(-0.3, 1.5); sh = F(0.5, 2.9); footA = F(0.9, 0.1); kneeA = F(1.0, 1.2); footB = F(-1.2, 0.1); kneeB = F(-0.6, 0.8)
    } else if (pose === 'stride') {
      hip = F(0, 1.95); sh = F(0.45, 3.4); footA = F(1.2, 0.1); kneeA = F(0.75, 1.0); footB = F(-1.3, 0.1); kneeB = F(-0.6, 1.0)
    } else {
      hip = F(0, 2.0); sh = F(0.15, 3.45); footA = F(0.6, 0.1); kneeA = F(0.35, 1.05); footB = F(-0.6, 0.1); kneeB = F(-0.3, 1.05)
    }
    // legs
    bar(relief, i, hip, kneeA, W, D, W * 0.9)
    bar(relief, i, kneeA, footA, W * 0.9, D, W * 0.75)
    bar(relief, i, hip, kneeB, W, D * 0.9, W * 0.9)
    bar(relief, i, kneeB, footB, W * 0.9, D * 0.9, W * 0.75)
    // the torso, broad at the shoulders
    bar(relief, i, hip, sh, 0.5 * k, D * 1.15, 0.62 * k)
    // the head, a block over the shoulders, a little forward
    const hd: [number, number] = [sh[0] + dir * 0.15 * k, sh[1] + 0.25 * k]
    bar(relief, i, hd, [hd[0] + dir * 0.08 * k, hd[1] + 0.6 * k], 0.27 * k, D * 1.05, 0.25 * k)
    // arms and the rifle
    if (pose === 'stride') {
      bar(relief, i, sh, F(1.4, 3.6), W * 0.75, D, W * 0.6)
      bar(relief, i, sh, F(-0.6, 2.3), W * 0.75, D, W * 0.6)
    } else {
      const hand1 = pose === 'crouch' ? F(1.3, 2.0) : F(0.75, 2.6)
      const hand2 = pose === 'crouch' ? F(0.4, 1.7) : F(-0.3, 2.2)
      bar(relief, i, sh, hand1, W * 0.75, D, W * 0.6)
      bar(relief, i, sh, hand2, W * 0.75, D, W * 0.6)
      // the rifle through both hands, a little prouder
      const dx = hand1[0] - hand2[0], dz = hand1[1] - hand2[1]
      bar(relief, i, [hand2[0] - dx * 0.9, hand2[1] - dz * 0.9], [hand1[0] + dx * 0.9, hand1[1] + dz * 0.9], 0.09 * k, D * 1.3)
    }
    if (pose === 'pair') {
      // the kneeling man beside him: shin on the ground, thigh up, torso bowed, head
      const K = (du: number, dz: number): [number, number] => [u + dir * du * k, z0 + dz * k]
      bar(relief, i, K(2.3, 0.15), K(1.3, 0.15), 0.22 * k, D)
      bar(relief, i, K(1.3, 0.15), K(1.5, 1.2), 0.24 * k, D)
      bar(relief, i, K(1.5, 1.1), K(1.95, 2.4), 0.45 * k, D * 1.1, 0.52 * k)
      bar(relief, i, K(2.05, 2.5), K(2.2, 3.0), 0.25 * k, D)
      bar(relief, i, K(1.9, 2.3), K(1.2, 1.6), 0.17 * k, D)
    }
  }

  // ---- the reliefs (p2): four tiers, one figure each ----
  // [z of the feet above the terrace, height m, u of the figure's middle as a fraction of the half-face, pose]
  const TIERS: [number, number, number, string][] = [
    [20.3, 3.7, 0.38, 'crouch'], [15.6, 4.6, -0.42, 'port'], [10.7, 4.8, 0.08, 'pair'], [5.2, 4.8, -0.38, 'stride'],
  ]
  for (let i = 0; i < 4; i++) {
    const wide = i % 2 === 0
    const half = wide ? HX : HY
    for (const [n, [z0, h, uf, pose]] of TIERS.entries()) {
      if (wide) {
        // alternating sides, mirrored on the opposite face; the figures face the face's middle
        const s = i === 0 ? 1 : -1
        const u = s * uf * half
        figure(i, u, z0, h, u < 0 ? 1 : -1, pose)
      } else {
        // the narrow faces: one stacked column of smaller figures, a little right of the middle (p2)
        figure(i, (i === 1 ? 0.25 : -0.25) * half, z0 + 0.3, h * 0.8, n % 2 ? 1 : -1, pose === 'pair' ? 'port' : pose)
      }
    }
  }

  // ---- the bronze door at the foot of the south-west face (face 0, -y) ----
  {
    const u0 = -1.2, u1 = 0.8
    const q = [onFace(0, u0, TZ, 0.04), onFace(0, u1, TZ, 0.04), onFace(0, u1, TZ + 3.3, 0.04), onFace(0, u0, TZ + 3.3, 0.04)]
    door.quad(q[0], q[1], q[2], q[3])
    if (detail) {
      // its stone frame, a step proud of the face
      slab(relief, 0, [[u0 - 0.3, 0], [u0, 0], [u0, 3.3], [u0 - 0.3, 3.3]], 0.12)
      slab(relief, 0, [[u1, 0], [u1 + 0.3, 0], [u1 + 0.3, 3.3], [u1, 3.3]], 0.12)
      slab(relief, 0, [[u0 - 0.3, 3.3], [u1 + 0.3, 3.3], [u1 + 0.3, 3.65], [u0 - 0.3, 3.65]], 0.12)
    }
  }

  const flood = (p: V3) => Math.max(0.2, 0.9 - p[2] / 120)
  return [
    { part: stone, material: { ...finish('travertine', 0xd5cdbf), floodlight: flood } },
    { part: relief, material: { ...finish('travertine-relief', 0xb5ab9b), floodlight: flood } },
    { part: cap, material: { ...finish('travertine-cap', 0xcbc3b5), floodlight: flood } },
    { part: door, material: finish('obelisco-bronze', 0x5d6b62) },
    { part: lawn, material: finish('obelisco-lawn', 0x9fae86) },
    { part: rail, material: { ...finish('obelisco-rail', 0x5f8378), doubleSided: true } },
  ].filter(({ part }) => part.triangles > 0)
}

const extras = {
  license: 'CC0-1.0', bearing: 52.9, elevation: 0, height: H,
  frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
  replaces: ['way/125451290'],
  artist: 'Galileo Emendabili',
}
async function save(file: string, parts: ReturnType<typeof build>, maxTris: number, maxBytes: number) {
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Obelisco de São Paulo', parts, extras)
  if (glb.length > maxBytes) throw new Error(`${file}: file budget exceeded: ${glb.length}`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}
if (import.meta.main) {
  await save('sao-paulo-obelisco.glb', build(false), 5000, 250_000)
  await save('sao-paulo-obelisco.detail.glb', build(true), 40_000, 1_500_000)
}
