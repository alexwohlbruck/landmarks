/**
 * Monumento às Bandeiras (1921–53, Victor Brecheret), Praça Armando de
 * Salles Oliveira, at the Ibirapuera Park gate, São Paulo — original
 * procedural geometry, CC0-1.0. A model of a sculpture: the sculpture is
 * Brecheret's; this file only describes its masses.
 * bun generators/sao-paulo-monumento-as-bandeiras.ts
 *   writes models/sao-paulo-monumento-as-bandeiras.glb (low) and
 *   models/sao-paulo-monumento-as-bandeiras.detail.glb (detail, zoom 16+).
 *
 * Map frame: x east, y north, z up, metres; origin at the OSM outline's
 * centroid (-46.6606871, -23.5800516) on the ground. Built turned to bearing
 * 315°: the model's +y runs along the monument to its head, where the two
 * horsemen lead, toward the north-west; +x is the monument's right.
 *
 * What makes it the Monumento às Bandeiras, from head to tail: a long,
 * low granite pedestal with a vertical base course and a battered upper
 * band; at the head two horses side by side on a tall tapered rock, heads
 * turned out, the outer forelegs raised, each carrying a rider; behind them
 * a dense crowd of some thirty striding figures (bandeirantes, Indians,
 * Portuguese, Black men, a man with a pole, a pack horse led by the head),
 * leaning toward the head; then a long, plain monção canoe, a man looking
 * over its gunwale, pushed at the stern by two men lunging into it.
 *
 * Sources:
 * - Plan: OSM way/1068372310 (building, historic=monument): the pedestal,
 *   53.9 × 15.4 m, its long axis at 135°/315°.
 * - Size of the sculpture: pt.wikipedia ("Monumento às Bandeiras"): about
 *   11 m tall in all, 8.40 m wide and 43.80 m long, set on the south-east
 *   – north-west axis "in the direction the bandeiras went into the
 *   interior", so the horsemen lead to the north-west (that direction is
 *   from the text; no geotagged photo confirms it). Wikidata Q2916105
 *   agrees on 43.8 m and 8.4 m.
 * - Lengths and heights along the monument, from p1, a stitched side-on
 *   panorama of the south-west (-x) side at about 57 px a metre (pedestal
 *   3065 px for its 53.9 m): the horses' rock from 4.5 to 12 m behind the
 *   pedestal's head end; the crowd from 12 to 31 m; the canoe from 31 to
 *   48.5 m; the stern pusher's feet at about 50 m. Pedestal about 2.6 m
 *   (base course 1.0 m, battered band above); crowd heads about 5.2 m over
 *   the pedestal; canoe top about 2.7 m over it, rising a little at the
 *   stern; the riders' heads at 11 m (published).
 * - The head: p2, p4, p6, p7 — the rock is a tall tapered block (about
 *   3 m) under the horses' bellies, narrower than the pair; the horses'
 *   heads are turned outward and down, necks arched; the outer forelegs
 *   are raised with the knee forward; the hind legs come down past the rock
 *   to the pedestal; the riders sit upright, the left one a little behind.
 * - The crowd: p1 (side), p6 and p7 (three-quarter from the head): three
 *   to four files, packed, heads level within half a metre, long strides,
 *   leaning forward; arms hanging, on a rope, on a neighbour's shoulder, or
 *   on a pole (one man, middle of the near file); a led horse's head and
 *   neck reaching forward and down at about 24–27 m on the -x side.
 * - The tail: p1, p5 — the canoe is a long, plain hull, its sides
 *   almost vertical and its top rounded over, a figure's head and
 *   shoulders above its gunwale near the middle, a coiled rope hanging at
 *   its stern; the stern pushers lunge, shoulders at the gunwale, back leg
 *   stretched out behind (p5 from behind: one each side; p9, 1950s, shows
 *   both).
 * Corrected from the first model (2026-11): the canoe was a tall pointed
 * hull with four men beside it, now a long plain hull as p1 shows; the
 * horses stood on a broad low rock, now a tall tapered one; the pushers
 * leaned 30°, now lunge at about 50°; the pedestal was 2.4 m, now 2.6 m
 * with its base course.
 *
 * Photos (Wikimedia Commons, all evidence):
 *   p1 "Monumento a las Banderas, São Paulo, Brasil.jpg" — Wilfredor, CC0 (side-on panorama)
 *   p2 "Monumento às Bandeiras 01.jpg" — Dornicke (Lucas B. Salles), public domain (the horsemen)
 *   p3 "Monumento às Bandeiras 2.JPG" — Henrique Boney, CC BY-SA 3.0 (side)
 *   p4 "Monumento às Bandeiras .JPG" — Eugenio Hansen, OFS, CC BY-SA 4.0 (head, three-quarter)
 *   p5 "Monumento às Bandeiras visto por trás.jpg" — CiclistaSP, CC BY-SA 4.0 (tail)
 *   p6 "Monumento às Bandeiras pela sua frente esquerda.jpg" — CiclistaSP, CC BY-SA 4.0
 *   p7 "Monumento às Bandeiras Ibirapuera São Paulo.jpg" — Tania Parejo, CC BY-SA 4.0
 *   p9 "Werner Haberkorn - Monumento às Bandeiras. São Paulo-SP.jpg" — Werner Haberkorn/Fotolabor/Museu Paulista, public domain
 *
 * Estimated: each figure's place and pose within the crowd (the count, 30,
 * the files and the lean follow the photos; the far side, which no photo
 * shows square-on, mirrors the near side's density with its own poses);
 * the canoe's section; the horses' hind legs. Left out: faces, hands'
 * fingers, the carving of hair and cloth, the inscription and route map
 * on the pedestal (flush in reality), the lamps round it.
 * The detail model adds rounded limbs, knees, elbows and feet, hats, the ropes,
 * the pole, the horses' manes, tails and saddles; the low model draws
 * every figure in the same pose with square limbs, and leaves out the
 * far-file arms that the near files hide.
 * Night: floodlit from the lamps round the pedestal.
 */
import { Part, writeGlb, cross, sub, len, type V3 } from './mesh'
import { finish } from './palette'

const ZP = 2.6 // top of the pedestal
const HS = 1.25 // the horses' scale
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]]
const mul = (a: V3, s: number): V3 => [a[0] * s, a[1] * s, a[2] * s]
const unit = (a: V3): V3 => mul(a, 1 / (len(a) || 1))
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]

/** A fixed pseudo-random number in [0, 1), so the crowd isn't a grid but the model is repeatable. */
const rnd = (k: number) => {
  const s = Math.sin(k * 127.1 + 311.7) * 43758.5453
  return s - Math.floor(s)
}

export function build(detail: boolean) {
  const fig = new Part(), ped = new Part()
  const N = detail ? 6 : 4

  /**
   * A limb: a prism from a to b, elliptical (or, in the low model, square)
   * in section, half-sizes (w across, d deep) at each end, its free end capped
   * — the free end rounded off in the detail model, the start cut flat.
   */
  const limbFn = limb
  function limb(a: V3, b: V3, wa: number, da: number, wb = wa, db = da, part = fig, side: V3 = [1, 0, 0]) {
    const t = unit(sub(b, a))
    let s = sub(side, mul(t, dot(side, t)))
    if (len(s) < 0.2) s = sub([0, 0, 1] as V3, mul(t, dot([0, 0, 1], t)))
    s = unit(s)
    const f = cross(t, s)
    const ring = (c: V3, w: number, d: number): V3[] => {
      const out: V3[] = []
      for (let i = 0; i < N; i++) {
        const q = (2 * Math.PI * (i + 0.5)) / N
        out.push(add(c, add(mul(s, Math.cos(q) * w), mul(f, Math.sin(q) * d))))
      }
      return out
    }
    // the ring order must run counter-clockwise seen from b
    const ra = ring(a, wa, da), rb = ring(b, wb, db)
    if (detail) {
      // rounded off at the free end; the start sits inside a body or a joint
      const b2 = ring(add(b, mul(t, Math.min(wb, db) * 0.45)), wb * 0.6, db * 0.6)
      part.loft([ra, rb, b2])
      part.cap(b2, true)
      part.cap(ra, false)
    } else {
      part.loft([ra, rb])
      part.cap(rb, true)
      part.cap(ra, false)
    }
  }
  const P = (x: number, y: number, z: number): V3 => [x, y, z]

  /**
   * A standing figure facing +y (or -y with dir -1), its feet on z0,
   * `h` tall, leaning forward by `lean` (m of shoulder shift), striding
   * `stride` (m from foot to foot). Arms: 'hang', 'rope' (both hands
   * forward at the waist, hauling), 'shoulder' (the right hand on the
   * shoulder ahead), 'pole' (the right hand high on a pole), 'carry' (both
   * hands up at the shoulder, a load).
   */
  function figure(x: number, y: number, z0: number, h: number, lean: number, stride: number, arms: string, opts: { hat?: boolean; noArms?: boolean; bust?: boolean; dir?: number; lead?: number } = {}) {
    const k = h / 5.2, dir = opts.dir ?? 1, lead = opts.lead ?? 1 // lead: which foot is forward, 1 left -1 right
    const Q = (dx: number, dy: number, dz: number): V3 => P(x + dx * k, y + dir * dy * k, z0 + dz * k)
    const hipZ = 2.5, shZ = 4.1
    const hipY = 0.15 * lean, shY = lean
    const legW = 0.31, shinW = 0.25
    // a bust (low model, inner files) is only what shows over the inner mass
    for (const sd of opts.bust ? [] : [-1, 1]) {
      const fwd = sd === lead ? 1 : -1
      const hip = Q(sd * 0.3, hipY, hipZ)
      const foot = Q(sd * 0.32, fwd * stride / 2, 0.12)
      const knee = Q(sd * 0.3, (hipY + fwd * stride / 2) / 2 + 0.22, 1.3)
      if (detail) {
        limb(hip, knee, legW * k, legW * k, 0.26 * k, 0.26 * k)
        limb(knee, foot, 0.25 * k, 0.25 * k, shinW * 0.75 * k, shinW * 0.75 * k)
      } else limb(hip, foot, legW * k, legW * k, shinW * 0.8 * k, shinW * 0.8 * k)
      if (detail) limb(add(foot, [0, -dir * 0.12 * k, -0.05 * k]), add(foot, [0, dir * 0.5 * k, -0.07 * k]), 0.12 * k, 0.07 * k)
    }
    // pelvis and torso, the chest broader and deeper, leaning
    if (detail) {
      limb(Q(0, hipY - 0.05, hipZ - 0.25), Q(0, shY * 0.55, 3.2), 0.5 * k, 0.33 * k, 0.56 * k, 0.37 * k)
      limb(Q(0, shY * 0.55, 3.2), Q(0, shY, shZ), 0.56 * k, 0.37 * k, 0.76 * k, 0.42 * k)
    } else limb(Q(0, hipY - 0.05, hipZ - 0.25), Q(0, shY, shZ), 0.5 * k, 0.33 * k, 0.75 * k, 0.42 * k)
    // neck and head, a touch forward of the shoulders
    const head = Q(0, shY + 0.12, shZ + 0.72)
    if (detail) {
      limb(Q(0, shY + 0.04, shZ - 0.05), Q(0, shY + 0.1, shZ + 0.35), 0.2 * k, 0.2 * k)
      limb(Q(0, shY + 0.1, shZ + 0.35), head, 0.27 * k, 0.31 * k, 0.25 * k, 0.29 * k)
    } else limb(Q(0, shY + 0.06, shZ), head, 0.26 * k, 0.3 * k, 0.26 * k, 0.29 * k)
    if (detail && opts.hat) {
      // the bandeirante's broad-brimmed hat: a thin disc and a low crown
      limb(Q(0, shY + 0.12, shZ + 0.84), Q(0, shY + 0.12, shZ + 0.9), 0.42 * k, 0.42 * k, 0.42 * k, 0.42 * k)
      limb(Q(0, shY + 0.12, shZ + 0.9), Q(0, shY + 0.14, shZ + 1.12), 0.24 * k, 0.24 * k, 0.2 * k, 0.2 * k)
    }
    if (opts.noArms) return
    for (const sd of [-1, 1]) {
      const sh = Q(sd * 0.7, shY, shZ - 0.15)
      let el: V3, hand: V3
      if (arms === 'rope') {
        el = Q(sd * 0.82, shY + 0.15, 3.15)
        hand = Q(sd * 0.35, shY + 0.8, 2.75)
      } else if (arms === 'shoulder' && sd === 1) {
        el = Q(0.95, shY + 0.6, 3.6)
        hand = Q(0.55, shY + 1.4, shZ - 0.05)
      } else if (arms === 'pole' && sd === 1) {
        el = Q(0.95, shY + 0.4, 3.4)
        hand = Q(0.7, shY + 0.75, 4.0)
      } else if (arms === 'carry') {
        el = Q(sd * 0.95, shY - 0.1, 4.6)
        hand = Q(sd * 0.6, shY - 0.15, 5.0)
      } else {
        // hanging, swung a little with the stride
        el = Q(sd * 0.86, shY - 0.05 - sd * lead * 0.2, 3.15)
        hand = Q(sd * 0.82, shY + 0.1 - sd * lead * 0.35, 2.3)
      }
      if (detail) {
        limb(sh, el, 0.22 * k, 0.22 * k, 0.18 * k, 0.18 * k)
        limb(el, hand, 0.18 * k, 0.18 * k, 0.15 * k, 0.15 * k)
      } else limb(sh, el, 0.22 * k, 0.22 * k, 0.19 * k, 0.19 * k), limb(el, hand, 0.19 * k, 0.19 * k, 0.16 * k, 0.16 * k)
    }
    if (arms === 'pole') {
      const top = Q(0.7, shY + 0.85, 5.6), foot = Q(0.7, shY + 0.6, 0)
      limb(foot, top, 0.06 * (detail ? 1 : 1.6), 0.06 * (detail ? 1 : 1.6))
    }
    if (arms === 'carry') limb(Q(-0.6, shY - 0.15, 5.15), Q(0.6, shY - 0.15, 5.15), 0.35 * k, 0.3 * k)
  }

  /** A horse facing +y, its belly at zb, turned head out to side `out`. */
  function horse(x: number, y: number, zb: number, out: number) {
    const S = HS // the horses are drawn about 1.25 times the scale of the figures' horse, as Brecheret made them
    const H = (dx: number, dy: number, dz: number): V3 => P(x + dx * S, y + dy * S, zb + dz * S)
    // and heavier in build than a real horse: every part about 1.25 times as thick (p4, p6)
    const T = S * 1.25
    const limb = (a: V3, b: V3, wa: number, da: number, wb = wa, db = da) => limbFn(a, b, wa * T, da * T, wb * T, db * T)
    // rearing up a little, as Brecheret carved them: the rump low on the
    // rock, the chest high, the neck near upright and the head bowed (p4, p6)
    limb(H(0, -2.5, 0.9), H(0, -1.6, 1.1), 0.62, 0.8, 0.78, 0.95)
    limb(H(0, -1.9, 1.0), H(0, 0.6, 2.0), 0.8, 1.0, 0.8, 1.0)
    limb(H(0, 0.5, 1.95), H(0, 1.25, 2.75), 0.8, 1.0, 0.62, 0.8)
    // neck, thick and near upright; the head turned out and bowed
    const poll = H(out * 0.5, 1.65, 4.0)
    limb(H(0, 0.95, 2.5), poll, 0.55, 0.72, 0.32, 0.45)
    limb(poll, H(out * 0.9, 2.3, 2.95), 0.3, 0.45, 0.2, 0.3)
    if (detail) {
      limb(H(out * 0.38, 1.6, 4.1), H(out * 0.48, 1.45, 4.45), 0.07, 0.1) // ears
      limb(H(out * 0.62, 1.6, 4.1), H(out * 0.72, 1.45, 4.45), 0.07, 0.1)
      // the clipped mane, a crest along the neck
      limb(H(0, 0.65, 3.0), H(out * 0.42, 1.45, 4.1), 0.12, 0.25, 0.1, 0.18)
      // the tail, falling
      limb(H(0, -2.75, 1.1), H(0, -2.95, -0.5), 0.2, 0.25, 0.14, 0.18)
      // the saddle cloth
      limb(H(0, -1.0, 1.75), H(0, 0.0, 2.2), 0.84, 0.2, 0.84, 0.2)
    }
    // the outer foreleg raised, the knee forward; the inner one planted on the rock
    limb(H(out * 0.45, 1.0, 1.8), H(out * 0.45, 1.95, 1.35), 0.26, 0.3, 0.2, 0.22)
    limb(H(out * 0.45, 1.95, 1.35), H(out * 0.45, 1.65, 0.3), 0.18, 0.2, 0.15, 0.17)
    limb(H(-out * 0.4, 1.0, 1.7), H(-out * 0.4, 1.35, 0.85), 0.26, 0.3, 0.2, 0.22)
    limb(H(-out * 0.4, 1.35, 0.85), H(-out * 0.4, 1.3, 0.05), 0.18, 0.2, 0.15, 0.17)
    // hind legs, down beside the rock to the pedestal
    for (const sd of [-1, 1]) {
      limb(H(sd * 0.5, -2.2, 0.9), H(sd * 0.55, -1.9, -1.0), 0.32, 0.45, 0.2, 0.24)
      limb(H(sd * 0.55, -1.9, -1.0), H(sd * 0.55, -2.4, -(zb - ZP) / S + 0.05), 0.18, 0.2, 0.17, 0.2)
    }
  }

  /** A rider astride at (x, y), seat at zs. */
  function rider(x: number, y: number, zs: number, out: number) {
    const K = 0.95 // the riders are a little smaller than the crowd
    const R = (dx: number, dy: number, dz: number): V3 => P(x + dx * K, y + dy * K, zs + dz * K)
    const limb = (a: V3, b: V3, wa: number, da: number, wb = wa, db = da) => limbFn(a, b, wa * K, da * K, wb * K, db * K)
    for (const sd of [-1, 1]) {
      limb(R(sd * 0.4, 0, 0.15), R(sd * 0.95, 0.6, -0.55), 0.3, 0.3, 0.25, 0.25)
      limb(R(sd * 0.95, 0.6, -0.55), R(sd * 0.95, 0.35, -1.75), 0.24, 0.24, 0.19, 0.19)
    }
    limb(R(0, 0, 0), R(0, 0.1, 1.9), 0.5, 0.34, 0.68, 0.4)
    limb(R(0, 0.1, 1.9), R(0, 0.15, 2.2), 0.2, 0.2)
    limb(R(0, 0.15, 2.2), R(out * 0.05, 0.25, 2.85), 0.27, 0.31, 0.25, 0.29)
    if (detail) {
      limb(R(0, 0.25, 2.85), R(0, 0.25, 2.92), 0.48, 0.48)
      limb(R(0, 0.25, 2.92), R(0, 0.27, 3.12), 0.27, 0.27, 0.23, 0.23)
    }
    for (const sd of [-1, 1]) {
      limb(R(sd * 0.66, 0.1, 1.75), R(sd * 0.8, 0.45, 0.95), 0.2, 0.2, 0.17, 0.17)
      limb(R(sd * 0.8, 0.45, 0.95), R(sd * 0.4, 1.0, 0.7), 0.17, 0.17, 0.14, 0.14)
    }
  }

  // ---- the pedestal: a base course, a battered band, the top ----
  {
    const ring = (hx: number, hy: number, z: number): V3[] => [P(-hx, -hy, z), P(hx, -hy, z), P(hx, hy, z), P(-hx, hy, z)]
    const rings = [ring(7.7, 26.95, 0), ring(7.62, 26.87, 1.0), ring(7.3, 26.55, 1.05), ring(6.1, 25.35, ZP)]
    ped.loft(rings)
    ped.cap(rings[3], true)
  }

  // ---- the head: the rock, two horses, two riders ----
  {
    // the rock: a tall tapered block under the horses' bellies, its nose sloped
    const zr = ZP + 2.9
    const bot: V3[] = [P(-2.0, 15.0, ZP), P(2.0, 15.0, ZP), P(2.0, 23.4, ZP), P(-2.0, 23.4, ZP)]
    const top: V3[] = [P(-1.5, 15.9, zr), P(1.5, 15.9, zr), P(1.5, 22.4, zr), P(-1.5, 22.4, zr)]
    fig.loft([bot, top])
    fig.cap(top, true)
    horse(-1.3, 19.0, zr, -1)
    horse(1.3, 19.0, zr, 1)
    rider(-1.3, 18.2, zr + 2.1 * HS, -1)
    rider(1.3, 18.6, zr + 2.15 * HS, 1)
  }

  // ---- the crowd ----
  {
    // a low mass under the feet, as the real figures are carved from one block
    const bot: V3[] = [P(-3.0, -4.6, ZP), P(3.0, -4.6, ZP), P(3.0, 15.2, ZP), P(-3.0, 15.2, ZP)]
    const top: V3[] = [P(-2.6, -4.2, ZP + 0.6), P(2.6, -4.2, ZP + 0.6), P(2.6, 14.8, ZP + 0.6), P(-2.6, 14.8, ZP + 0.6)]
    fig.loft([bot, top])
    fig.cap(top, true)
    // the inner mass: between the near files the real crowd is solid stone
    // up to the chests (p1), so the gaps show granite, not sky
    {
      const zc = ZP + 3.5
      const cb: V3[] = [P(-1.6, -4.3, ZP + 0.6), P(1.6, -4.3, ZP + 0.6), P(1.6, 14.4, ZP + 0.6), P(-1.6, 14.4, ZP + 0.6)]
      const ct: V3[] = [P(-1.25, -3.9, zc), P(1.25, -3.9, zc), P(1.25, 14.0, zc), P(-1.25, 14.0, zc)]
      fig.loft([cb, ct])
      fig.cap(ct, true)
    }
    // files across (outer to inner), each a run of figures along y
    const files: [number, number][] = [[-3.0, 1.5], [-1.1, 1.7], [1.1, 1.7], [3.0, 1.5]]
    const poses = ['rope', 'hang', 'shoulder', 'rope', 'hang', 'pole', 'rope', 'shoulder', 'hang', 'carry']
    let n = 0
    for (const [fi, [x, gap]] of files.entries()) {
      const outer = fi === 0 || fi === 3
      for (let y = 13.8 - (fi % 2) * 0.9; y > -4.0; y -= gap) {
        n++
        // the led horse takes the -x file's place at 0–3.5 m
        if (fi === 0 && y < 3.6 && y > -0.6) continue
        const jx = (rnd(n) - 0.5) * 0.6, jy = (rnd(n + 50) - 0.5) * 0.7
        const h = 5.2 + rnd(n + 100) * 0.45 + (y > 8 ? 0.15 : 0)
        let arms = poses[n % poses.length]
        if (arms === 'pole' && !(fi === 0 && y > 4 && y < 8)) arms = 'rope'
        if (fi === 0 && y > 4 && y < 6.5) arms = 'pole'
        const lean = 0.2 + rnd(n + 200) * 0.3
        figure(x + jx, y + jy, ZP, h, lean, 1.1 + rnd(n + 300) * 0.6, arms, {
          hat: rnd(n + 400) > 0.55,
          noArms: !detail && !outer,
          bust: !detail && !outer,
          lead: rnd(n + 500) > 0.5 ? 1 : -1,
        })
      }
    }
    // the led horse on the -x side: its barrel among the men, the neck and
    // head reaching forward and down to the man holding it
    const hx = -2.8
    limb(P(hx, -0.6, ZP + 2.6), P(hx, 2.0, ZP + 2.6), 0.65, 0.85, 0.7, 0.9)
    limb(P(hx, 1.8, ZP + 2.8), P(hx - 0.1, 3.4, ZP + 2.3), 0.42, 0.6, 0.3, 0.42)
    limb(P(hx - 0.1, 3.4, ZP + 2.3), P(hx - 0.15, 4.0, ZP + 1.2), 0.26, 0.4, 0.2, 0.28)
    for (const dy of [-0.3, 1.6]) limb(P(hx, dy, ZP + 2.0), P(hx, dy + 0.2, ZP + 0.1), 0.2, 0.22, 0.15, 0.17)
    if (detail) {
      // the hauling rope: from the canoe's bow forward through the outer files' hands
      for (const sx of [-1, 1]) {
        const pts: V3[] = [P(sx * 1.4, -4.6, ZP + 2.3), P(sx * 2.6, -1.0, ZP + 2.6), P(sx * 2.8, 5.0, ZP + 2.75), P(sx * 2.8, 11.5, ZP + 2.9)]
        for (let i = 0; i < pts.length - 1; i++) limb(pts[i], pts[i + 1], 0.07, 0.07)
      }
    }
  }

  // ---- the canoe and its pushers ----
  {
    const y0 = -4.6, y1 = -21.6
    // a long plain hull: near-vertical sides, the top rounded over, the
    // bow tapering in among the crowd and the stern a little raised
    const sec = (y: number, w: number, top: number): V3[] => {
      const out: V3[] = [P(-w * 0.92, y, ZP), P(w * 0.92, y, ZP)]
      const arcN = detail ? 6 : 3
      for (let i = 0; i <= arcN; i++) {
        const q = (Math.PI / 2) * (i / arcN)
        const r = Math.min(0.9, w * 0.45)
        out.push(P(w - r + r * Math.sin(Math.PI / 2 - q) * 1, y, top - r + r * Math.sin(q)))
      }
      for (let i = arcN; i >= 0; i--) {
        const q = (Math.PI / 2) * (i / arcN)
        const r = Math.min(0.9, w * 0.45)
        out.push(P(-(w - r + r * Math.cos(q)), y, top - r + r * Math.sin(q)))
      }
      return out
    }
    const stations: [number, number, number][] = detail
      ? [[y0, 0.5, ZP + 2.2], [y0 - 1.2, 1.5, ZP + 2.55], [y0 - 3, 1.8, ZP + 2.65], [-12, 1.85, ZP + 2.65], [-17, 1.85, ZP + 2.7], [-20.4, 1.8, ZP + 2.85], [y1, 1.65, ZP + 2.95]]
      : [[y0, 0.5, ZP + 2.2], [y0 - 1.6, 1.6, ZP + 2.55], [-12, 1.85, ZP + 2.65], [-20.2, 1.8, ZP + 2.85], [y1, 1.65, ZP + 2.95]]
    const rs = stations.map(([y, w, t]) => sec(y, w, t))
    // loft along -y: each ring runs clockwise seen from +y, so wind for outward faces
    for (let k = 0; k < rs.length - 1; k++) {
      const a = rs[k], b = rs[k + 1]
      for (let i = 0; i < a.length; i++) {
        const j = (i + 1) % a.length
        fig.quad(a[i], a[j], b[j], b[i])
      }
    }
    const capRing = (r: V3[], facePlusY: boolean) => {
      for (let i = 1; i < r.length - 1; i++) facePlusY ? fig.tri(r[0], r[i + 1], r[i]) : fig.tri(r[0], r[i], r[i + 1])
    }
    capRing(rs[0], true)
    capRing(rs[rs.length - 1], false)
    // the man looking over the gunwale, near the middle, and one behind him
    for (const [y, x] of [[-11.5, 0.4], [-7.4, -0.3]] as [number, number][]) {
      limb(P(x, y, ZP + 2.3), P(x, y + 0.15, ZP + 3.3), 0.55, 0.32, 0.55, 0.3)
      limb(P(x, y + 0.15, ZP + 3.3), P(x, y + 0.25, ZP + 3.95), 0.22, 0.26, 0.2, 0.24)
    }
    if (detail) {
      // the coiled rope hanging at the stern, on each side; the ribs at the bow
      for (const sx of [-1, 1]) {
        limb(P(sx * 1.66, -19.6, ZP + 2.6), P(sx * 1.7, -19.9, ZP + 0.6), 0.12, 0.32, 0.18, 0.4)
        limb(P(sx * 1.72, -6.8, ZP + 2.5), P(sx * 1.78, -6.8, ZP + 0.2), 0.12, 0.12)
      }
    }
    // the pushers: one each side of the stern, lunging, shoulders at the gunwale
    for (const sx of [-1, 1]) {
      const x = sx * 1.15
      const S = (dx: number, dy: number, dz: number): V3 => P(x + dx, dy, ZP + dz)
      const sh = S(0, -21.95, 2.55), hip = S(0, -23.5, 1.35)
      limb(hip, sh, 0.42, 0.28, 0.58, 0.3)
      limb(S(0, -21.85, 2.65), S(0, -21.7, 3.25), 0.22, 0.26, 0.2, 0.24)
      // the front leg bent under, the back leg stretched out behind
      limb(S(-0.3, -23.5, 1.3), S(-0.35, -22.6, 0.75), 0.21, 0.21, 0.17, 0.17)
      limb(S(-0.35, -22.6, 0.75), S(-0.35, -23.0, 0.1), 0.16, 0.16, 0.13, 0.13)
      limb(S(0.3, -23.5, 1.3), S(0.35, -24.6, 0.6), 0.21, 0.21, 0.17, 0.17)
      limb(S(0.35, -24.6, 0.6), S(0.35, -25.4, 0.1), 0.16, 0.16, 0.13, 0.13)
      // arms forward onto the stern
      for (const d of [-1, 1]) limb(S(d * 0.5, -22.1, 2.45), S(d * 0.5, -21.6, 2.7), 0.14, 0.14, 0.12, 0.12)
    }
  }

  const flood = (p: V3, n: V3) => (n[2] > 0.8 ? 0.3 : Math.max(0.25, 0.85 - p[2] / 30))
  return [
    { part: fig, material: { ...finish('bandeiras-granite', 0xd3cdc1), floodlight: flood } },
    { part: ped, material: { ...finish('bandeiras-pedestal', 0xc0b9ab), floodlight: flood } },
  ]
}

const extras = {
  license: 'CC0-1.0', bearing: 315, elevation: 0, height: 11.0,
  frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
  replaces: ['way/1068372310'],
  artist: 'Victor Brecheret',
}
async function save(file: string, parts: ReturnType<typeof build>, maxTris: number, maxBytes: number) {
  const triangles = parts.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Monumento às Bandeiras', parts, extras)
  if (glb.length > maxBytes) throw new Error(`${file}: file budget exceeded: ${glb.length}`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes (${(glb.length / 1024).toFixed(1)} KiB)`)
}
if (import.meta.main) {
  await save('sao-paulo-monumento-as-bandeiras.glb', build(false), 6500, 250_000)
  await save('sao-paulo-monumento-as-bandeiras.detail.glb', build(true), 40_000, 1_500_000)
}
