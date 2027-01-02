/**
 * Monumento à Independência do Brasil (Ipiranga), São Paulo — procedural,
 * CC0-1.0, no textures. bun generators/sao-paulo-monumento-a-independencia.ts
 * Writes models/sao-paulo-monumento-a-independencia.glb (low) and
 * .detail.glb (detail: rounder figures with arms, the horsemen of the
 * bronze frieze in relief, the winged lions' wings, urn and brazier lathes,
 * the rear trophy relief of a wheel and flags).
 *
 * Rework 3 (detail bar): the low model's figures and horses are broadened
 * (1.35 and 1.25 across) so the crown group reads as a bronze mass at 200 px,
 * as it does in p3 and p13, instead of as sticks; four more figures fill the
 * die's cornice (two crouching at the front middle, one each side; p3, p12
 * show the crowd all round, positions ESTIMATED); the pylons get their
 * carved capital band (p3); the rear attic's relief is a wheel between fans
 * of flags (p12) in the detail model.
 *
 * Ettore Ximenes' granite and bronze altar of the nation (1922-26), with
 * Manfredo Manfredi's crypt in the base. Frame: x across the front, y along
 * the axis; the grand stair and the bronze frieze face -y, which is south
 * (towards the Museu Paulista) at the placement bearing of 354.5. Anchor
 * -46.6103, -23.5794, on the terrace's back half; OSM coordinates below are
 * in this frame.
 *
 * Plan from OSM, in this frame:
 * - way/467691052, the base and crypt (OSM 6.2 m): 37.4 m across
 *   (x ±18.7) and y -18.7..5.5, with a central projection to y -30 on the
 *   stair side;
 * - way/323831238, the pedestal (min 6.2, OSM 20.9 m): x ±6.3,
 *   y -15.3..-0.8. 20.9 m is the top of the bronze group (a lidar-derived
 *   GeoSampa height); see below.
 * Sizes from p2 and p7, scaled by the OSM pedestal width (12 m) and the
 * 3.2 m pylons: stair landing 3.4 m; the bronze frieze 16 m wide and 2.9 m
 * tall between the corner pylons, its block to 7.5 m; pylons to 8.4 m and
 * their bronze braziers to 9.9 m; the ornate attic to 9 m, two steps, the
 * 7.2 m die to 13.2 m, cornice and crown to 14.6 m; the group from there to
 * 20.9 m, the top of the standard.
 *
 * The bronze groups, posed from the close-ups (p7 crops, p12, p10):
 * - on top, a chariot drawn by two horses abreast, heads up, facing the
 *   stair; standing in it the robed allegorical figure raising the
 *   standard in her right hand, its furled flag and spear-head the
 *   monument's top; round the die's cornice, standing and crouching men:
 *   front left one with a raised fist and one reaching up, a crouching
 *   draped figure; front right a draped standing figure, a kneeling one
 *   (with a lyre), a crouching one; more along the sides and the back,
 *   among them a soldier with a spear (p12);
 * - on plinths left and right of the frieze, groups of three standing men
 *   in frock coats and one kneeling (p7 crop);
 * - seated statesmen in front of each of the four pylons (p7, p6);
 * - the frieze: a procession of horsemen in relief, converging on a
 *   central rider with raised sword (count and order ESTIMATED; the
 *   detail model only);
 * - the rear: a central stair from the plaza up to the pedestal (p6, p12,
 *   which replaces the old model's second frieze), two winged lions
 *   couchant on its top cheek blocks (p8, p12), and a stone relief of flags
 *   and a wheel on the attic (p12).
 * ESTIMATED: figure sizes (men 2.4-2.7 m, the horses 2.6 m at the
 * withers), positions in plan, the rear stair's run (10.8 m) and width.
 *
 * Colours from p2-p7: pale grey granite, dark green bronze. Night: the
 * monument is floodlit.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Monumento à Independência e Riacho do Ipiranga.jpg — Igor Rando, CC BY-SA 4.0 (aerial)
 *  p2 Monumento à Independência 02.jpg — Zé Carlos Barretta, CC BY 2.0
 *  p3 Monumento à Independência 2.jpg — Arimart, CC BY-SA 4.0
 *  p4 Monumento à Independência 11.jpg — Arimart, CC BY-SA 4.0
 *  p5 Monumento à Independência 6.jpg — Arimart, CC BY-SA 4.0
 *  p6 Monumento à Independência do Brasil (4266937541).jpg — Rodrigo Soldon, CC BY 2.0
 *  p7 Monumento à Independência do Brasil, São Paulo (SP).jpg — Marcos Elias de Oliveira Júnior, CC0
 *  p8 Monumento à Independência- Estátua.JPG — Isangela Borges, CC BY-SA 4.0 (winged lion)
 *  p10 Monumento à Independência 13.jpg — Arimart, CC BY-SA 4.0
 *  p12 Monumento à Independência do Brasil - São Paulo - 20231219141100 - 4.jpg — Ederporto, CC BY-SA 4.0
 *  p13 Vista aérea do Parque da Independência.jpg — Igor Rando, CC BY-SA 4.0 (aerial from the south)
 * Look-only sources: none. Doubts: the wide plaza stairs and the stepped
 * terraces round the monument belong to the park and are left to the map;
 * the front stair is drawn across the monument's width only.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { bbox, box, faces, figure, finishModel, fpanel, frameAt, horse, lathe, ledge, lump, rect, tube, type Frame, type Pose, type Rect } from './sao-paulo-ipiranga-west-kit'
import { fp } from './berlin-kit'

const ID = 'sao-paulo-monumento-a-independencia'
const LAND = 3.4 // stair landing / terrace
const FRIEZE = 7.5
const S = -Math.PI / 2, N = Math.PI / 2 // headings: facing south, facing north

function build(D: boolean) {
  const granite = new Part(), trim = new Part(), bronze = new Part()
  // The low model's figures and horses are broadened (BOLD) so the bronze
  // groups read as masses at phone size, not as sticks (STYLE: crowns get
  // bolder, not finer); the detail model keeps true proportions.
  const BOLD = D ? 1 : 1.35
  const wide = (F: Frame, w: number): Frame => ({ o: F.o, f: [F.f[0] * w, F.f[1] * w, 0], l: [F.l[0] * w, F.l[1] * w, 0], u: F.u })
  const fig = (x: number, y: number, z: number, h: number, heading: number, pose: Pose = {}) => figure(bronze, wide(frameAt(x, y, z, heading), BOLD), h, pose, D)

  // --- Terrace with the crypt inside, and the grand stair on the south.
  const terrace = rect(-18.7, 18.7, -18.6, 5.5)
  box(granite, terrace, 0, LAND)
  ledge(trim, terrace, LAND - 0.56, 0.25, 0.5) // no cap, and 6 cm under the floor and top step
  {
    const n = D ? 20 : 7, y0 = -30.0, y1 = -18.6
    for (let i = 0; i < n; i++) {
      const ya = y0 + ((y1 - y0) * i) / n
      box(granite, rect(-18.7, 18.7, ya, y1), 0, (LAND * (i + 1)) / n)
    }
  }
  // The side stairs (east and west), short flights up to the landing.
  for (const e of [-1, 1]) {
    const n = D ? 10 : 5
    for (let i = 0; i < n; i++) {
      const d = 5.5 * (1 - i / n)
      const r = e > 0 ? rect(18.7, 18.7 + d, -14, 1) : rect(-18.7 - d, -18.7, -14, 1)
      box(granite, r, 0, (LAND * (i + 1)) / (n + 1))
    }
  }
  // The rear stair: from the plaza up to the pedestal between two cheek blocks (p6, p12).
  {
    const n = D ? 22 : 8, y0 = 10.0, y1 = -0.8, top = FRIEZE - 0.7
    for (let i = 0; i < n; i++) {
      const ya = y0 + ((y1 - y0) * i) / n
      box(granite, rect(-4.4, 4.4, y1, ya), 0, (top * (i + 1)) / n)
    }
    for (const e of [-1, 1]) {
      const r = e > 0 ? rect(4.4, 5.8, -0.8, 2.6) : rect(-5.8, -4.4, -0.8, 2.6)
      bbox(granite, r, 0, top + 0.5, 0.2)
      // Low cheek walls down the stair.
      const w = e > 0 ? rect(4.4, 5.0, 2.6, 9.0) : rect(-5.0, -4.4, 2.6, 9.0)
      box(granite, w, 0, LAND + 0.4)
    }
  }

  // --- The frieze block on the terrace: the bronze frieze on the front.
  const inner = rect(-9.2, 9.2, -16.6, 1.6)
  box(granite, inner, LAND, FRIEZE - 0.7)
  ledge(trim, inner, FRIEZE - 0.8, 0.4, 0.8, true)
  ledge(trim, inner, LAND, 0.2, 0.35, false)
  {
    const F = faces(inner)
    fpanel(bronze, F.s, 1.2, 17.2, LAND + 0.35, FRIEZE - 0.9, 0.12)
    if (D) {
      // The horsemen in relief, converging on the central rider with raised sword.
      const xs = [-7.0, -5.4, -3.8, -2.2, 2.2, 3.8, 5.4, 7.0]
      const rider = (Fr: Frame, k: number, up: boolean) => {
        const L = (a: number, b: number, c: number): V3 => [a * k, b * k, c * k]
        tube(bronze, Fr, [L(-0.1, 0, 1.25), L(0, 0, 1.55), L(0.02, 0, 1.85)], [0.16 * k, 0.17 * k, 0.15 * k], 6)
        lump(bronze, Fr, L(0.04, 0, 2.02), 0.11 * k, 6, 1.1)
        for (const s of [-1, 1]) tube(bronze, Fr, [L(-0.05, s * 0.18, 1.3), L(0.15, s * 0.3, 1.05), L(0.05, s * 0.3, 0.75)], [0.07 * k, 0.06 * k, 0.05 * k], 5)
        tube(bronze, Fr, [L(0, 0.17, 1.82), up ? L(0.25, 0.2, 2.3) : L(0.3, 0.2, 1.5)], [0.05 * k, 0.04 * k], 5)
        if (up) tube(bronze, Fr, [L(0.25, 0.2, 2.3), L(0.45, 0.2, 2.9)], [0.02 * k, 0.015 * k], 4)
      }
      for (const x of xs) {
        const hd = x < 0 ? 0 : Math.PI
        const Fr = frameAt(x, -16.78, LAND + 0.45, hd, 1, 0.3) // its back on the panel's face (-16.72)
        horse(bronze, Fr, 1.15, { gallop: true, neck: 0.5 }, true)
        rider(Fr, 1.15 / 1.6, false)
      }
      const Fc = frameAt(0, -16.8, LAND + 0.45, S + Math.PI / 2, 1, 0.3)
      horse(bronze, Fc, 1.2, { rear: 0.35 }, true)
      rider(Fc, 1.2 / 1.6, true)
    }
    // The eternal-flame altar on the stair: a stone block and a bronze brazier (p7).
    box(granite, rect(-3.0, 3.0, -26.5, -23.8), 0, 2.6)
    if (D) lathe(bronze, 0, -25.1, [[0.75, 2.6], [0.55, 3.0], [0.5, 3.4], [0.9, 3.7], [1.3, 4.15], [1.2, 4.25]], 14)
    else lathe(bronze, 0, -25.1, [[0.7, 2.6], [0.5, 3.3], [1.2, 4.2]], 8)
  }
  // --- The four corner pylons with their bronze braziers, a seated statesman before each.
  for (const x of [-7.6, 7.6]) for (const y of [-16.6, 1.6]) {
    const r = rect(x - 1.6, x + 1.6, y - 1.6, y + 1.6)
    bbox(granite, r, LAND, 8.4, 0.3, false)
    ledge(trim, r, 8.1, 0.25, 0.8, true)
    ledge(trim, r, 7.2, 0.12, 0.45) // the carved capital band (p3)
    if (D) {
      lathe(bronze, x, y, [[0.9, 8.9], [0.75, 9.15], [0.95, 9.35], [1.25, 9.8], [1.15, 9.95]], 14)
      for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + (i * Math.PI) / 2; lump(bronze, frameAt(x + Math.cos(a) * 0.95, y + Math.sin(a) * 0.95, 0, 0), [0, 0, 9.2], 0.22, 6) }
    } else lathe(bronze, x, y, [[0.85, 8.9], [1.2, 9.9]], 8)
    const front = y < 0, sy = front ? y - 2.3 : y + 2.3
    box(granite, rect(x - 0.8, x + 0.8, sy - 0.8, sy + 0.8), LAND, LAND + 0.9)
    box(bronze, rect(x - 0.55, x + 0.55, front ? sy + 0.05 : sy - 0.75, front ? sy + 0.75 : sy - 0.05), LAND + 0.9, LAND + 1.55)
    fig(x, sy + (front ? 0.1 : -0.1), LAND + 0.9, 3.0, front ? S : N, { seated: true, right: [0.28, -0.05, 0.55], left: [0.28, 0.05, 0.55] })
  }
  // --- Flanking statue groups on their own plinths beside the frieze (p7 crop).
  for (const x of [-11.4, 11.4]) {
    bbox(granite, rect(x - 1.5, x + 1.5, -17.4, -14.4), LAND, LAND + 2.0, 0.3)
    const z = LAND + 2.0, sg = Math.sign(x)
    fig(x - 0.7 * sg, -16.3, z, 2.4, S + 0.3 * sg, { right: [0.05, -0.17, 0.42] })
    fig(x + 0.7 * sg, -16.1, z, 2.45, S - 0.2 * sg, { left: [0.3, 0.1, 0.95] })
    fig(x, -15.3, z, 2.5, S, { right: [0.08, -0.15, 0.55] })
    fig(x - 0.1 * sg, -16.9, z, 2.4, S, { kneel: true, left: [0.15, 0.12, 0.45] })
  }
  // --- The winged lions couchant on the rear stair's cheek blocks (p8, p12).
  for (const e of [-1, 1]) {
    const Fr = frameAt(e * 5.1, 0.4, FRIEZE - 0.2, N)
    tube(bronze, Fr, [[-1.0, 0, 0.35], [-0.5, 0, 0.5], [0.3, 0, 0.55], [0.8, 0, 0.6]], [0.25, 0.42, 0.42, 0.32], D ? 8 : 5)
    lump(bronze, Fr, [1.05, 0, 0.95], 0.33, D ? 8 : 5, 1.1)
    for (const s of [-1, 1]) tube(bronze, Fr, [[0.7, s * 0.25, 0.4], [1.4, s * 0.22, 0.12]], [0.13, 0.11], D ? 6 : 4)
    if (D) {
      tube(bronze, Fr, [[-1.0, 0, 0.3], [-1.3, 0.15, 0.15], [-1.0, 0.3, 0.08]], [0.08, 0.07, 0.06], 5)
      for (const s of [-1, 1]) {
        // A swept wing: a thick fan from the shoulder up and back.
        const A = [0.4, s * 0.35, 0.9] as V3, B = [-0.9, s * 0.45, 1.9] as V3, C = [-1.0, s * 0.42, 0.95] as V3
        tube(bronze, Fr, [A, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2, (A[2] + B[2]) / 2 + 0.1], B], [0.12, 0.12, 0.08], 5)
        const w = (q: V3) => [Fr.o[0] + Fr.f[0] * q[0] + Fr.l[0] * q[1], Fr.o[1] + Fr.f[1] * q[0] + Fr.l[1] * q[1], Fr.o[2] + q[2]] as V3
        const o = s * 0.06
        bronze.tri(w(A), w(B), w(C)); bronze.tri(w(A), w(C), w(B))
        bronze.tri(w([A[0], A[1] + o, A[2]]), w([B[0], B[1] + o, B[2]]), w([C[0], C[1] + o, C[2]]))
      }
    } else for (const s of [-1, 1]) tube(bronze, Fr, [[0.3, s * 0.35, 0.9], [-0.8, s * 0.4, 1.7]], [0.16, 0.08], 4)
  }

  // --- The pedestal (OSM part way/323831238): ornate attic over the frieze, two steps, the die, cornice and crown.
  const ped = rect(-6.0, 6.0, -15.3, -0.8)
  const inset = (r: Rect, dx: number, dy = dx) => rect(r.x0 + dx, r.x1 - dx, r.y0 + dy, r.y1 - dy)
  box(granite, ped, FRIEZE - 0.7, 9.0)
  ledge(trim, ped, 8.6, 0.25, 0.5, true)
  {
    const P = faces(ped)
    // Front attic: carved scrolls between two roundels (p7); rear: flags and a wheel (p12).
    fpanel(trim, P.s, 1.0, 11.0, 7.1, 8.4, 0.1)
    fpanel(trim, P.n, 1.0, 11.0, 7.1, 8.4, 0.1)
    if (D) {
      // Rear: the trophy relief, a wheel between fans of furled flags (p12).
      const f = P.n, n = 14, c = 6.0, zc = 7.6
      const ring = (r: number) => Array.from({ length: n }, (_, i) => fp(f, c + r * Math.cos((2 * Math.PI * i) / n), zc + r * Math.sin((2 * Math.PI * i) / n), 0.25))
      const a = ring(0.35), b = ring(0.65)
      for (let i = 0; i < n; i++) trim.quad(a[(i + 1) % n], a[i], b[i], b[(i + 1) % n])
      for (let i = 0; i < 6; i++) {
        const t = (Math.PI * i) / 6, cs = Math.cos(t) * 0.35, sn = Math.sin(t) * 0.35
        const sp = [fp(f, c - cs - 0.04 * sn, zc - sn + 0.04 * cs, 0.24), fp(f, c - cs + 0.04 * sn, zc - sn - 0.04 * cs, 0.24), fp(f, c + cs + 0.04 * sn, zc + sn - 0.04 * cs, 0.24), fp(f, c + cs - 0.04 * sn, zc + sn + 0.04 * cs, 0.24)]
        trim.quad(sp[0], sp[1], sp[2], sp[3]); trim.quad(sp[3], sp[2], sp[1], sp[0]) // both sides: the winding turns with the spoke
      }
      for (const e of [-1, 1]) for (let k = 0; k < 3; k++) {
        // Flag k: staff from the wheel's foot out and up, cloth hanging from it.
        const ang = 0.35 + k * 0.32, L = 4.2 - k * 0.5
        const s0 = c + e * 0.4, s1 = c + e * (0.4 + L * Math.cos(ang) * 0.9), z0 = 7.15, z1 = Math.min(8.35, z0 + L * Math.sin(ang) * 0.45)
        const q = [fp(f, s0, z0, 0.2), fp(f, s1, z1 - 0.35, 0.2), fp(f, s1, z1, 0.2), fp(f, s0, z0 + 0.2, 0.2)]
        if (e > 0) trim.quad(q[0], q[1], q[2], q[3]); else trim.quad(q[3], q[2], q[1], q[0])
      }
    }
    if (D) for (const f of [P.s]) for (const s of [2.4, 6.0, 9.6]) {
      const r = s === 6.0 ? 0.6 : 0.45, n = 14
      const ring = Array.from({ length: n }, (_, i) => fp(f, s + r * Math.cos((2 * Math.PI * i) / n), 7.75 + r * Math.sin((2 * Math.PI * i) / n), 0.22))
      const c = fp(f, s, 7.75, 0.22)
      for (let i = 0; i < n; i++) trim.tri(c, ring[i], ring[(i + 1) % n])
    }
  }
  box(granite, inset(ped, 1.0), 9.1, 9.7)
  box(granite, inset(ped, 1.8, 2.0), 9.7, 10.3)
  const die = inset(ped, 2.4, 2.6)
  bbox(granite, die, 10.3, 13.2, 0.3)
  ledge(trim, die, 13.2, 0.5, 0.6, true)
  {
    const F = faces(die)
    for (const f of [F.s, F.n]) {
      fpanel(trim, f, 1.0, 6.2, 10.7, 12.9, 0.1)
      // The wreathed cartouche at the top of the die (p7, p12).
      if (D) {
        const pts: V3[] = []
        for (let i = 0; i <= 16; i++) { const a = (i / 16) * Math.PI * 2; pts.push(fp(f, 3.6 + 1.1 * Math.cos(a), 11.85 + 0.75 * Math.sin(a), 0.18)) }
        tube(trim, { o: [0, 0, 0], f: [1, 0, 0], l: [0, 1, 0], u: [0, 0, 1] }, pts, pts.map(() => 0.14), 6)
        fpanel(trim, f, 3.0, 4.2, 11.35, 12.35, 0.2)
      }
    }
    for (const f of [F.e, F.w]) fpanel(trim, f, 1.6, 7.6, 10.8, 12.8, 0.1)
  }
  const crown = inset(ped, 3.6, 3.9)
  bbox(granite, crown, 13.8, 14.6, 0.25)

  // --- The bronze group on top.
  {
    const z = 14.6
    // Two horses abreast drawing the chariot, heads up, facing the stair.
    for (const x of [-0.8, 0.8]) horse(bronze, { ...frameAt(x, -8.8, z, S), l: frameAt(x, -8.8, z, S).l.map((v) => v * (D ? 1 : 1.25)) as V3 }, 2.9, { rear: 0.22, neck: 0.3 }, D)
    // The chariot: its body and, in detail, the wheels.
    bbox(bronze, rect(-1.2, 1.2, -7.4, -5.6), z, z + 1.3, 0.3)
    if (D) for (const e of [-1, 1]) {
      const Fw: Frame = { o: [e * 1.3, -6.4, z + 0.8], f: [0, 1, 0], l: [-1, 0, 0], u: [0, 0, 1] } // right-handed: f × l = u
      tube(bronze, Fw, [[0, -0.05, 0], [0, 0.05, 0]], [0.8, 0.8], 14)
    }
    // The robed figure in the chariot, raising the standard in her right hand.
    fig(0, -6.4, z + 0.9, 3.4, S, { robe: true, right: [0.08, -0.26, 1.02], left: [0.2, 0.18, 0.62] })
    const sx = -0.88, sy = -6.67 // the standard: staff, furled flag, spear-head
    tube(bronze, frameAt(0, 0, 0, 0), [[sx, sy, z + 2.0], [sx, sy, 20.5]], [0.07, 0.06], D ? 6 : 4)
    tube(bronze, frameAt(0, 0, 0, 0), [[sx, sy - 0.1, 19.2], [sx - 0.05, sy - 0.15, 19.7], [sx, sy - 0.12, 20.35]], [0.12, 0.28, 0.14], D ? 8 : 5)
    tube(bronze, frameAt(0, 0, 0, 0), [[sx, sy, 20.4], [sx, sy, 20.6], [sx, sy, 20.9]], [0.05, 0.16, 0.01], D ? 6 : 4)
    // Men round the die's cornice (z 13.8), front, sides and back.
    const c = 13.8
    fig(-3.2, -11.9, c, 2.6, S + 0.3, { right: [0.05, -0.22, 1.05], left: [0.05, 0.16, 0.42] })
    fig(-3.75, -10.4, c, 2.5, S + 0.6, { lean: 0.15, right: [0.12, -0.12, 1.12] })
    fig(-2.6, -12.7, c, 2.6, S, { kneel: true, robe: false, right: [0.2, -0.05, 0.5] })
    fig(3.1, -11.9, c, 2.7, S - 0.2, { robe: true, left: [0.12, 0.12, 0.62] })
    fig(3.6, -10.5, c, 2.6, S - 0.5, { kneel: true, left: [0.22, 0.1, 0.62], right: [0.18, -0.1, 0.5] })
    fig(3.7, -9.0, c, 2.5, S - 0.9, { lean: 0.4, right: [0.3, -0.1, 0.5] })
    fig(-2.95, -7.6, c, 2.6, Math.PI, { robe: true })
    fig(2.95, -7.6, c, 2.6, 0, { right: [0.1, -0.1, 0.7] })
    fig(-3.2, -4.0, c, 2.6, N - 0.4, { right: [0.1, -0.15, 0.5] })
    // The soldier with the spear (p12), back right.
    fig(3.2, -4.0, c, 2.6, N + 0.4, { right: [0.1, -0.16, 0.85] })
    if (D) tube(bronze, frameAt(3.2, -4.0, c, N + 0.4), [[0.3, -0.42, 0.2], [0.24, -0.42, 3.4]], [0.04, 0.03], 4)
    fig(0, -4.3, z, 2.6, N, { robe: true, right: [0.15, -0.1, 0.75] })
    // The crowd is denser than the first pass had it (p3, p13: figures fill the
    // cornice all round): two crouching at the front middle, one each side.
    fig(-1.5, -12.9, c, 2.4, S + 0.2, { kneel: true, right: [0.25, -0.1, 0.55] })
    fig(1.6, -12.9, c, 2.4, S - 0.2, { kneel: true, left: [0.25, 0.1, 0.6] })
    fig(-3.9, -5.8, c, 2.5, Math.PI + 0.3, { lean: 0.2, left: [0.2, 0.15, 0.6] })
    fig(3.9, -5.8, c, 2.5, -0.3, { robe: true, right: [0.15, -0.12, 0.95] })
  }

  const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.8)
  return [
    { part: granite, material: { ...finish('ipiranga-granite', 0xe7e3da), floodlight: lit } },
    { part: trim, material: { ...finish('ipiranga-granite-trim', 0xf3efe6), floodlight: lit } },
    { part: bronze, material: { ...finish('ipiranga-bronze', 0x5d6f63, 0.6), floodlight: lit } },
  ]
}

const extras = { bearing: 354.5, osm: 'way/467691052', footprint: [48.4, 40.0], height: 20.9 }
await finishModel(ID, 'Monumento à Independência', build(false), extras, 6500)
await finishModel(ID, 'Monumento à Independência', build(true), extras, 40000, true)
