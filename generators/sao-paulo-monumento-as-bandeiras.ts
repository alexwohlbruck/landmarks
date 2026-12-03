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
 * Feature list (the detail bar) and where each is drawn:
 *   identity — the long two-course pedestal with its rough rock top rising
 *   to the figures (both); the two heavy horses on their tall tapered rock,
 *   heads bowed and turned out, outer forelegs raised (both); the riders
 *   (both); the dense striding crowd in four files, leaning to the head
 *   (both: near files whole with bent front knees, inner files as heads
 *   and shoulders over the solid stone between them in the low model;
 *   every figure whole, with feet and elbows, in the detail); the long
 *   open canoe with men inside it (both); the stern pushers (both).
 *   secondary — the man with the pole (both); the led horse, head down
 *   toward the canoe (both); the horses' ears, clipped manes and saddle
 *   cloths, the riders' caps and feet (detail); the hauling ropes from the
 *   bow, the twisted ropes down the canoe's sides, the pushers' coiled rope
 *   (detail, bold); the knotted tails (both).
 *   left out — faces, hands, the carving of hair and cloth, the canoe's
 *   carved planking, the inscriptions and route map on the pedestal (flush
 *   in reality, and lettering), the block joints, the lamps round it.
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
 *   45.5 m; the stern pusher's feet at about 50 m. Pedestal about 2.6 m at
 *   its edge (base course 1.0 m, battered band above), its rock top 0.5 m
 *   higher under the figures; crowd heads about 5.3–5.7 m over the rock
 *   top; canoe rim about 2.5 m over it, the bow rising to 3 m; the riders'
 *   heads at 11 m (published). The pedestal's tail end is at the edge of
 *   the panorama, so the scale may be a few per cent off.
 * - The head: p2, p4, p6, p7 — the rock is a tall tapered block (about
 *   3 m) under the horses' bellies, narrower than the pair; the horses'
 *   heads are turned outward and down, necks arched; the outer forelegs
 *   are raised with the knee forward; the hind legs come down past the rock
 *   to the pedestal; the riders sit upright, the left one a little behind.
 * - The crowd: p1 (side), p6 and p7 (three-quarter from the head): three
 *   to four files, packed, heads level within half a metre, long strides,
 *   leaning forward; arms hanging, on a rope, on a neighbour's shoulder, or
 *   on a pole (one man, middle of the near file); a led horse's head and
 *   neck reaching down and back toward the canoe at about 22–25 m on the -x side.
 * - The tail: p1, p5 — the canoe is a long, plain open hull, its sides
 *   almost vertical, curving in at the bottom, a figure's head and
 *   shoulders above its gunwale near the middle, a coiled rope hanging at
 *   its stern; the stern pushers lunge, shoulders at the gunwale, back leg
 *   stretched out behind (p5 from behind: one each side; p9, 1950s, shows
 *   both).
 * Corrected from the first model (2026-11): the canoe was a tall pointed
 * hull with four men beside it, now a long plain hull as p1 shows; the
 * horses stood on a broad low rock, now a tall tapered one; the pushers
 * leaned 30°, now lunge at about 50°; the pedestal was 2.4 m, now 2.6 m
 * with its base course.
 * Corrected in rework 3 (2026-12), from p1 at full size (crops of the head
 * and the tail) and p5 at full size:
 * - the horses, measured side-on in p1: 7.5 m from tail to muzzle (rump at
 *   12 m from the pedestal's head end, muzzle at 4.8 m), belly 2.5 m and
 *   back 4.7 m over the rock top, ears at 6.6 m, the rider's head at
 *   7.5 m, all scaled by 1.05 to the published 11 m; the old horses were
 *   about 5 m long, slimmer, with heads raised. The rock is lower (2.7 m)
 *   and narrower at the top, mostly hidden under the bellies as p1 and p4
 *   show.
 * - the pedestal's top is the rough rock that rises about 0.5 m from its
 *   edge to the figures (p1, p5), not a flat deck; the figures stand on it.
 * - the canoe is open (p5 from behind: a rim round an open hull, heads of
 *   men inside it over the gunwale), its sides curving in to the bottom,
 *   the bow raised a little among the haulers; it ends at 45.5 m from the
 *   head end in p1, not 48.5 m, and the -x pusher's back foot is at about
 *   50 m (the pusher was placed 2 m too far back).
 * - the led horse faces the tail, its head down toward the canoe and the
 *   man holding it at about 25 m (p1); the old model turned it toward the
 *   head. The man with the pole is at about 19.8 m in the near file (p1).
 * - the crowd figures are heavier (thighs 0.9 m across), lean further
 *   forward, and stride with the front knee bent over an upright shin and
 *   the back leg straight (p1); the solid stone between the files rises
 *   to about 4 m, so the crowd reads as one carved mass.
 * - the broad-brimmed hats of the old detail model are gone: no photo shows
 *   them on the crowd; the riders wear close caps (p1).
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
 *   p10 "Monumento às Bandeiras, de Victor Brecheret, no Parque do Ibirapuera - São Paulo - Brasil.jpg" — Flaminio Fantini, CC BY-SA 4.0 (the north-east side)
 *   p11 "Monumento às Bandeiras São Paulo March 2012-15.jpg" — Victorgrigas, CC BY-SA 3.0 (head, three-quarter)
 *   p12 "Monumento às Bandeiras - panoramio.jpg" — Marlon Bianco Matias, CC BY 3.0 (the south-west side, low sun)
 *
 * Estimated: each figure's place and pose within the crowd (the count, 30,
 * the files and the lean follow the photos; the far side, which no photo
 * shows square-on, mirrors the near side's density with its own poses);
 * the canoe's section; the horses' hind legs. Left out: faces, hands'
 * fingers, the carving of hair and cloth, the inscription and route map
 * on the pedestal (flush in reality), the lamps round it.
 * Both models draw the figures as smooth-shaded tubes, rounded as the
 * carving is. The low model draws limbs in two pieces (thigh and shin,
 * one piece for the arm) and the inner files as busts; the detail model
 * adds elbows, feet, the inner files whole, a third man in the canoe and
 * the items marked detail above. Moved from the low model to the detail in
 * this rework: nothing thin was left in the low model to move; the old
 * detail model's hats were dropped (see above).
 * Still differs: the figures are one set of stock poses, not Brecheret's
 * thirty individual men; the horses' heads read a little smaller than in
 * the photos taken from close below; the +x side's stern figures (one
 * kneeling, one hauling, p10) are drawn as a mirror of the -x pusher.
 * Night: floodlit from the lamps round the pedestal.
 */
import { Part, writeGlb, cross, sub, len, type V3 } from './mesh'
import { finish } from './palette'

const ZP = 2.6 // top of the pedestal's edge
const ZF = 3.1 // the rock top the figures stand on
const VS = 1.05 // the head group's photo heights (p1) scaled to the published 11 m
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
  const N = detail ? 8 : 6
  const P = (x: number, y: number, z: number): V3 => [x, y, z]

  /** A frame (s across, f deep) perpendicular to the direction t, s as near `side` as it can be. */
  const frame = (t: V3, side: V3) => {
    let s = sub(side, mul(t, dot(side, t)))
    if (len(s) < 0.2) s = sub([0, 0, 1] as V3, mul(t, dot([0, 0, 1], t)))
    s = unit(s)
    return { s, f: cross(t, s) }
  }

  /**
   * A smooth-shaded tube through rings: each ring a centre, half-sizes w
   * (across) and d (deep). Normals point straight out from the axis, so the
   * granite reads rounded, as Brecheret's carving does, and the welded
   * vertices keep the file small. Both ends are capped flat.
   */
  function tube(rings: { c: V3; w: number; d: number }[], side: V3 = [1, 0, 0], part = fig) {
    const pts: V3[][] = [], nrm: V3[][] = []
    rings.forEach((r, k) => {
      const t = unit(sub(rings[Math.min(k + 1, rings.length - 1)].c, rings[Math.max(k - 1, 0)].c))
      const { s, f } = frame(t, side)
      const p: V3[] = [], n: V3[] = []
      for (let i = 0; i < N; i++) {
        const q = (2 * Math.PI * (i + 0.5)) / N, c = Math.cos(q), sn = Math.sin(q)
        p.push(add(r.c, add(mul(s, c * r.w), mul(f, sn * r.d))))
        n.push(unit(add(mul(s, c / r.w), mul(f, sn / r.d))))
      }
      pts.push(p), nrm.push(n)
    })
    for (let k = 0; k < pts.length - 1; k++) {
      for (let i = 0; i < N; i++) {
        const j = (i + 1) % N
        part.tri(pts[k][i], pts[k][j], pts[k + 1][j], undefined, undefined, undefined, [nrm[k][i], nrm[k][j], nrm[k + 1][j]])
        part.tri(pts[k][i], pts[k + 1][j], pts[k + 1][i], undefined, undefined, undefined, [nrm[k][i], nrm[k + 1][j], nrm[k + 1][i]])
      }
    }
    part.cap(pts[0], false)
    part.cap(pts[pts.length - 1], true)
  }
  /** A limb from a to b, half-sizes (w across, d deep) at each end. */
  function limb(a: V3, b: V3, wa: number, da: number, wb = wa, db = da, side: V3 = [1, 0, 0]) {
    tube([{ c: a, w: wa, d: da }, { c: b, w: wb, d: db }], side)
  }

  /**
   * A standing figure facing +y, its feet on z0, `h` tall, leaning forward
   * by `lean` (m of shoulder shift), striding `stride` (m from foot to
   * foot). Arms: 'hang', 'rope' (both hands forward at the waist,
   * hauling), 'shoulder' (the right hand on the shoulder ahead), 'pole'
   * (the right hand high on a pole), 'carry' (both hands up, a load).
   */
  function figure(x: number, y: number, z0: number, h: number, lean: number, stride: number, arms: string, opts: { bust?: boolean; lead?: number } = {}) {
    const k = h / 5.2, lead = opts.lead ?? 1
    const Q = (dx: number, dy: number, dz: number): V3 => P(x + dx * k, y + dy * k, z0 + dz * k)
    const hipZ = 2.5, shZ = 4.1, hipY = 0.15 * lean, shY = lean
    // a bust (low model, inner files) is only what shows over the inner mass
    if (!opts.bust) {
      for (const sd of [-1, 1]) {
        const fwd = sd === lead ? 1 : -1
        const hip = Q(sd * 0.32, hipY, hipZ)
        const foot = Q(sd * 0.34, fwd * stride / 2, 0.12)
        // the front knee forward over a near-upright shin, the back leg a
        // straight diagonal thrust out behind (p1)
        const knee = fwd > 0 ? Q(sd * 0.33, stride / 2 + 0.1, 1.35) : Q(sd * 0.33, (hipY - stride / 2) / 2, 1.3)
        limb(hip, knee, 0.46 * k, 0.48 * k, 0.33 * k, 0.35 * k)
        limb(knee, foot, 0.33 * k, 0.35 * k, 0.24 * k, 0.26 * k)
        if (detail) limb(add(foot, [0, -0.15 * k, -0.06 * k]), add(foot, [0, 0.5 * k, -0.08 * k]), 0.15 * k, 0.08 * k)
      }
    }
    // pelvis and torso, the chest broader and deeper, leaning
    limb(Q(0, hipY - 0.05, hipZ - 0.3), Q(0, shY, shZ), 0.64 * k, 0.44 * k, 0.9 * k, 0.5 * k)
    // neck and head, a touch forward of the shoulders
    const head = Q(0, shY + 0.14, shZ + 0.75)
    if (detail) limb(Q(0, shY + 0.04, shZ - 0.05), Q(0, shY + 0.1, shZ + 0.38), 0.22 * k, 0.22 * k)
    limb(Q(0, shY + 0.08, shZ + 0.22), head, 0.31 * k, 0.35 * k, 0.29 * k, 0.33 * k)
    if (opts.bust) return
    for (const sd of [-1, 1]) {
      const sh = Q(sd * 0.8, shY, shZ - 0.15)
      let el: V3, hand: V3
      if (arms === 'rope') {
        el = Q(sd * 0.85, shY + 0.15, 3.15)
        hand = Q(sd * 0.35, shY + 0.85, 2.75)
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
        el = Q(sd * 0.88, shY - 0.05 - sd * lead * 0.2, 3.15)
        hand = Q(sd * 0.84, shY + 0.1 - sd * lead * 0.35, 2.3)
      }
      if (detail) {
        limb(sh, el, 0.3 * k, 0.3 * k, 0.24 * k, 0.24 * k)
        limb(el, hand, 0.24 * k, 0.24 * k, 0.2 * k, 0.2 * k)
      } else limb(sh, hand, 0.3 * k, 0.3 * k, 0.22 * k, 0.22 * k)
    }
    if (arms === 'pole') limb(Q(0.7, shY + 0.6, 0), Q(0.7, shY + 0.85, 5.6), 0.1, 0.1)
    if (arms === 'carry') limb(Q(-0.6, shY - 0.15, 5.15), Q(0.6, shY - 0.15, 5.15), 0.38 * k, 0.32 * k)
  }

  /**
   * A horse facing +y at x, head turned out to side `out`, from p1's
   * side-on measurements: rump at y 15.0, the chest at 21.2, the muzzle at
   * 22.1; belly 2.5 m and back 4.7 m over the rock top, ears at 6.6 m.
   * Brecheret's horses are heavy: a deep barrel, a thick, arched, near
   * upright neck and a bowed head.
   */
  function horse(x: number, out: number) {
    const H = (dx: number, y: number, z: number): V3 => P(x + dx, y, ZF + z * VS)
    const R = (dx: number, y: number, z: number, w: number, d: number) => ({ c: H(dx, y, z), w, d })
    // the barrel, rump to chest
    tube([R(0, 14.9, 3.55, 0.6, 0.7), R(0, 15.3, 3.6, 1.05, 1.08), R(0, 16.6, 3.6, 1.18, 1.14), R(0, 18.6, 3.65, 1.12, 1.08), R(0, 20.2, 3.8, 1.2, 1.2), R(0, 20.95, 3.8, 0.9, 0.95), R(0, 21.3, 3.8, 0.4, 0.45)], [1, 0, 0])
    // the neck, thick and arched, turned a little out
    tube([R(0, 19.9, 4.2, 0.95, 1.15), R(out * 0.15, 20.8, 5.6, 0.75, 0.92), R(out * 0.3, 21.3, 6.35, 0.52, 0.64)], [1, 0, 0])
    // the head, bowed and turned out
    tube([R(out * 0.3, 21.3, 6.4, 0.46, 0.6), R(out * 0.5, 21.85, 5.6, 0.42, 0.54), R(out * 0.65, 22.05, 4.6, 0.32, 0.4)], [1, 0, 0])
    if (detail) {
      limb(H(out * 0.15, 21.25, 6.75), H(out * 0.17, 21.15, 7.15), 0.09, 0.13) // ears
      limb(H(out * 0.45, 21.25, 6.75), H(out * 0.5, 21.15, 7.15), 0.09, 0.13)
      // the clipped mane, a crest along the neck's top (p1)
      tube([R(0, 19.6, 5.0, 0.14, 0.2), R(out * 0.12, 20.5, 6.2, 0.14, 0.24), R(out * 0.27, 21.15, 6.9, 0.12, 0.18)], [1, 0, 0])
      // the saddle cloth
      tube([R(0, 17.6, 4.6, 1.2, 0.25), R(0, 19.0, 4.7, 1.2, 0.25)], [1, 0, 0])
    }
    // the tail, knotted at the rump (p1)
    limb(H(0, 14.95, 3.6), H(0, 14.7, 2.7), 0.36, 0.4, 0.28, 0.34)
    // the outer foreleg raised, the knee forward; the inner one planted down to the pedestal
    limb(H(out * 0.65, 20.6, 3.15), H(out * 0.65, 21.95, 3.0), 0.42, 0.46, 0.3, 0.33)
    limb(H(out * 0.65, 21.95, 3.0), H(out * 0.65, 21.65, 1.75), 0.28, 0.31, 0.24, 0.27)
    limb(H(-out * 0.55, 20.4, 3.0), H(-out * 0.55, 20.25, 1.3), 0.42, 0.46, 0.28, 0.31)
    limb(H(-out * 0.55, 20.25, 1.3), H(-out * 0.55, 20.05, 0.02), 0.28, 0.31, 0.25, 0.28)
    // hind legs, down beside the rock to the pedestal
    for (const sd of [-1, 1]) {
      limb(H(sd * 0.6, 15.9, 3.0), H(sd * 0.65, 15.2, 1.5), 0.6, 0.7, 0.3, 0.33)
      limb(H(sd * 0.65, 15.2, 1.5), H(sd * 0.65, 15.6, 0.02), 0.27, 0.3, 0.25, 0.28)
    }
  }

  /** A rider astride at (x, y), the seat on the horse's back. */
  function rider(x: number, y: number, out: number) {
    const Rr = (dx: number, dy: number, z: number): V3 => P(x + dx, y + dy, ZF + z * VS)
    for (const sd of [-1, 1]) {
      // the legs hang outside the horse's barrel
      limb(Rr(sd * 0.35, 0, 4.95), Rr(sd * 1.3, 0.9, 4.55), 0.32, 0.32, 0.26, 0.26)
      limb(Rr(sd * 1.3, 0.9, 4.55), Rr(sd * 1.35, 0.7, 2.95), 0.25, 0.25, 0.19, 0.19)
      if (detail) limb(Rr(sd * 1.35, 0.55, 2.85), Rr(sd * 1.35, 1.05, 2.8), 0.14, 0.09)
    }
    limb(Rr(0, 0, 4.85), Rr(0, 0.1, 6.55), 0.44, 0.32, 0.56, 0.36)
    if (detail) limb(Rr(0, 0.1, 6.5), Rr(0, 0.14, 6.85), 0.21, 0.21)
    limb(Rr(0, 0.12, 6.75), Rr(out * 0.05, 0.25, 7.4), 0.28, 0.32, 0.26, 0.3)
    // the close cap with its neck flap (p1)
    if (detail) limb(Rr(0, 0.12, 7.0), Rr(out * 0.04, 0.2, 7.55), 0.3, 0.35, 0.28, 0.32)
    for (const sd of [-1, 1]) {
      if (detail) {
        limb(Rr(sd * 0.56, 0.1, 6.35), Rr(sd * 0.8, 0.45, 5.6), 0.21, 0.21, 0.18, 0.18)
        limb(Rr(sd * 0.8, 0.45, 5.6), Rr(sd * 0.4, 1.0, 5.3), 0.18, 0.18, 0.15, 0.15)
      } else limb(Rr(sd * 0.56, 0.1, 6.35), Rr(sd * 0.5, 0.95, 5.35), 0.22, 0.22, 0.17, 0.17)
    }
  }

  // ---- the pedestal: a base course, a battered band, and the rough rock top rising to the figures ----
  {
    const ring = (hx: number, hy: number, z: number): V3[] => [P(-hx, -hy, z), P(hx, -hy, z), P(hx, hy, z), P(-hx, hy, z)]
    const rings = [ring(7.7, 26.95, 0), ring(7.62, 26.87, 1.0), ring(7.3, 26.55, 1.05), ring(6.1, 25.35, ZP), ring(4.3, 24.6, ZF)]
    ped.loft(rings)
    ped.cap(rings[4], true)
  }

  // ---- the head: the rock, two horses, two riders ----
  {
    // the rock: a tall tapered block under the horses' bellies (p1, p4)
    const zr = ZF + 2.6 * VS
    // its nose stops behind the planted forelegs, which come down in front of it (p1)
    const bot: V3[] = [P(-2.2, 15.4, ZF), P(2.2, 15.4, ZF), P(2.2, 19.8, ZF), P(-2.2, 19.8, ZF)]
    const top: V3[] = [P(-1.3, 16.1, zr), P(1.3, 16.1, zr), P(1.3, 19.0, zr), P(-1.3, 19.0, zr)]
    fig.loft([bot, top])
    fig.cap(top, true)
    horse(-1.25, -1)
    horse(1.25, 1)
    rider(-1.25, 18.2, -1)
    rider(1.25, 18.6, 1)
  }

  // ---- the crowd ----
  {
    // the inner mass: between the near files the real crowd is solid stone
    // up to the chests (p1), so the gaps show granite, not sky
    const zc = ZF + 4.0
    const cb: V3[] = [P(-2.1, -4.3, ZF), P(2.1, -4.3, ZF), P(2.1, 14.8, ZF), P(-2.1, 14.8, ZF)]
    const ct: V3[] = [P(-1.5, -3.8, zc), P(1.5, -3.8, zc), P(1.5, 14.2, zc), P(-1.5, 14.2, zc)]
    fig.loft([cb, ct])
    fig.cap(ct, true)
    // files across (outer to inner), each a run of figures along y
    const files: [number, number][] = [[-3.0, 1.55], [-1.1, 1.75], [1.1, 1.75], [3.0, 1.55]]
    const poses = ['rope', 'hang', 'shoulder', 'rope', 'hang', 'pole', 'rope', 'shoulder', 'hang', 'carry']
    let n = 0
    for (const [fi, [x, gap]] of files.entries()) {
      const outer = fi === 0 || fi === 3
      for (let y = 13.8 - (fi % 2) * 0.9; y > -4.0; y -= gap) {
        n++
        // the led horse takes the -x file's place at 1.6–6.2 m (p1); the man at
        // about 1.4 m stands at its lowered head, holding it
        if (fi === 0 && y < 6.2 && y > 1.6) continue
        const jx = (rnd(n) - 0.5) * 0.5, jy = (rnd(n + 50) - 0.5) * 0.6
        const h = 5.4 + rnd(n + 100) * 0.4 + (y > 8 ? 0.15 : 0)
        let arms = poses[n % poses.length]
        if (arms === 'pole') arms = 'rope'
        // the man with the pole, in the near file at about 19.8 m from the head (p1)
        if (fi === 0 && y > 6.2 && y < 8.4) arms = 'pole'
        figure(x + jx, y + jy, ZF, h, 0.7 + rnd(n + 200) * 0.4, 1.5 + rnd(n + 300) * 0.5, arms, {
          bust: !detail && !outer,
          lead: rnd(n + 500) > 0.5 ? 1 : -1,
        })
      }
    }
    // the led horse on the -x side (p1): its barrel among the men, the
    // neck and head reaching down and back toward the canoe, to the man
    // holding it
    const hx = -2.8
    limb(P(hx, 5.9, ZF + 2.7), P(hx, 3.4, ZF + 2.6), 0.68, 0.88, 0.7, 0.9)
    limb(P(hx, 3.6, ZF + 2.9), P(hx - 0.1, 2.4, ZF + 2.0), 0.44, 0.58, 0.32, 0.44)
    limb(P(hx - 0.1, 2.4, ZF + 2.0), P(hx - 0.15, 1.7, ZF + 1.0), 0.27, 0.4, 0.2, 0.28)
    for (const dy of [5.4, 3.8]) limb(P(hx, dy, ZF + 2.0), P(hx, dy - 0.2, ZF + 0.05), 0.22, 0.24, 0.17, 0.19)
    if (detail) {
      // the hauling rope: from the canoe's bow forward through the outer files' hands
      for (const sx of [-1, 1]) {
        const pts: V3[] = [P(sx * 1.2, -4.8, ZF + 2.2), P(sx * 2.6, -1.0, ZF + 2.6), P(sx * 2.85, 5.0, ZF + 2.75), P(sx * 2.85, 11.5, ZF + 2.9)]
        for (let i = 0; i < pts.length - 1; i++) limb(pts[i], pts[i + 1], 0.1, 0.1)
      }
    }
  }

  // ---- the canoe and its pushers ----
  {
    // an open monção canoe (p1, p5): sides near vertical, curving in to the
    // bottom; a rim round an open top with men inside; the bow raised a
    // little among the haulers, the stern a broad closed end
    const sec = (y: number, w: number, t: number): V3[] => {
      const z = ZF, top = ZF + t, rim = 0.25, floor = top - 0.65
      return [
        P(-w * 0.7, y, z), P(w * 0.7, y, z), P(w * 0.88, y, z + 0.35), P(w * 0.98, y, z + t * 0.5), P(w, y, top),
        P(w - rim, y, top), P(w - rim, y, floor), P(-(w - rim), y, floor), P(-(w - rim), y, top),
        P(-w, y, top), P(-w * 0.98, y, z + t * 0.5), P(-w * 0.88, y, z + 0.35),
      ]
    }
    const stations: [number, number, number][] = detail
      ? [[-4.4, 0.6, 3.0], [-5.0, 1.2, 2.8], [-5.8, 1.6, 2.6], [-7.5, 1.8, 2.5], [-12, 1.85, 2.45], [-17.6, 1.8, 2.45], [-18.6, 1.7, 2.5]]
      : [[-4.4, 0.6, 3.0], [-5.6, 1.55, 2.65], [-7.5, 1.8, 2.5], [-17.6, 1.8, 2.45], [-18.6, 1.7, 2.5]]
    const rs = stations.map(([y, w, t]) => sec(y, w, t))
    for (let k = 0; k < rs.length - 1; k++) {
      const a = rs[k], b = rs[k + 1]
      for (let i = 0; i < a.length; i++) {
        const j = (i + 1) % a.length
        fig.quad(a[i], a[j], b[j], b[i])
      }
    }
    // the end walls close the open top at bow and stern: a fan over the outer outline only
    const outline = (r: V3[]) => [r[0], r[1], r[2], r[3], r[4], r[9], r[10], r[11]]
    const capRing = (r: V3[], facePlusY: boolean) => {
      for (let i = 1; i < r.length - 1; i++) facePlusY ? fig.tri(r[0], r[i + 1], r[i]) : fig.tri(r[0], r[i], r[i + 1])
    }
    // both faces of each end wall, as the open hull shows its inside from above
    capRing(outline(rs[0]), true)
    capRing(outline(rs[0]), false)
    capRing(outline(rs[rs.length - 1]), false)
    capRing(outline(rs[rs.length - 1]), true)
    // the men inside, head and shoulders over the gunwale (p1, p5)
    const inside: [number, number][] = detail ? [[-12.0, 0.3], [-15.4, -0.5], [-16.3, 0.55]] : [[-12.0, 0.3], [-15.6, -0.3]]
    for (const [y, x] of inside) {
      limb(P(x, y, ZF + 1.9), P(x, y + 0.1, ZF + 2.95), 0.55, 0.34, 0.6, 0.36)
      limb(P(x, y + 0.12, ZF + 2.9), P(x, y + 0.22, ZF + 3.55), 0.25, 0.29, 0.23, 0.27)
    }
    if (detail) {
      // the ropes hanging down the canoe's sides, twisted (p1, p10)
      for (const sx of [-1, 1]) limb(P(sx * 1.83, -7.2, ZF + 2.5), P(sx * 1.6, -7.3, ZF + 0.1), 0.16, 0.16, 0.14, 0.14)
    }
    // the pushers: one each side of the stern, braced, shoulders and arms
    // on the gunwale, the back leg stretched out behind (p1, p5)
    for (const sx of [-1, 1]) {
      const S = (dx: number, dy: number, dz: number): V3 => P(sx * (1.25 + dx), dy, ZF + dz)
      const sh = S(0, -19.1, 2.6), hip = S(0.05, -20.6, 1.45)
      limb(hip, sh, 0.5, 0.32, 0.66, 0.36)
      limb(S(0, -19.0, 2.75), S(0, -18.85, 3.35), 0.27, 0.31, 0.25, 0.29)
      // the front leg bent under, the back leg stretched out behind
      if (detail) {
        limb(S(-0.3, -20.6, 1.4), S(-0.35, -19.9, 0.75), 0.27, 0.27, 0.21, 0.21)
        limb(S(-0.35, -19.9, 0.75), S(-0.35, -20.4, 0.1), 0.21, 0.21, 0.16, 0.16)
        limb(S(0.35, -20.6, 1.4), S(0.4, -21.8, 0.75), 0.27, 0.27, 0.21, 0.21)
        limb(S(0.4, -21.8, 0.75), S(0.4, -23.0, 0.12), 0.21, 0.21, 0.16, 0.16)
      } else {
        limb(S(-0.3, -20.6, 1.4), S(-0.35, -20.2, 0.05), 0.27, 0.27, 0.18, 0.18)
        limb(S(0.35, -20.6, 1.4), S(0.4, -23.0, 0.08), 0.27, 0.27, 0.18, 0.18)
      }
      // arms forward onto the gunwale
      for (const d of [-1, 1]) limb(S(d * 0.55, -19.3, 2.5), S(d * 0.6, -18.65, 2.55), 0.18, 0.18, 0.15, 0.15)
      // the coiled rope over the shoulder (p1)
      if (detail) limb(S(0.35, -19.6, 2.3), S(0.4, -19.4, 1.4), 0.3, 0.4, 0.25, 0.35)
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
