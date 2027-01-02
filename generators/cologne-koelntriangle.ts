/**
 * KölnTriangle, Köln-Deutz: procedural, CC0-1.0.
 * bun generators/cologne-koelntriangle.ts
 *
 * The 2004-06 office tower by Gatermann + Schossig: a triangle with arched
 * sides (a Reuleaux-like plan), two sides in flush blue-green glass with an
 * irregular rhythm of mullions, the south side behind an outer glass screen
 * with grey blinds (the "mono double facade"), a glazed
 * base with a two-storey recess on round columns above it, and the viewing
 * platform behind a glass parapet round a drum with a folded white awning.
 *
 * Map frame: x east, y north, z up, metres; bearing 2 (one corner points
 * 2 degrees east of north). Origin: the plan's centre, 6.971804 50.940375.
 * y = 0 is the courtyard south-west of the tower, 45.6 m a.s.l. on the NRW
 * bare earth. The plaza on the north and east sides is 3.2 m higher, on the
 * bare earth as on the map's terrain: a real step of the street level, so
 * LIFT carries the doors and windows there and the plinth below them is
 * plain. LIFT is 3.65, not 3.2: the map's ground is drawn up to 0.5 m higher on
 * the plaza side where it is not evened out under the model.
 *
 * Published: 103.2 m, 29 floors, the plan's shape, the glazed platform
 * (https://de.wikipedia.org/wiki/K%C3%B6lntriangle). OSM has 103.2 m and
 * 99.2 m for the deck.
 *
 * Measured:
 * - NRW surface model: deck 100.6 m, drum roof and glass parapet 103.2 m
 *   above the courtyard, which is how the published 103.2 m counts;
 * - plan, drum, awning, skylights and roof boxes: NRW orthophoto at 9 cm; the
 *   corners fit an equilateral triangle within 0.3 m (chord 29.5 m, sagitta
 *   5.95 m) and OSM way/21113435 within half a metre;
 * - storeys: "Tour Kölntriangle - Cologne (DEA2) - 2026-09-29 - 1.jpg", level
 *   telephoto from across the Rhine: one 5.1 m top storey over 19 of 3.33 m.
 *   With two in the recess and seven in the base that makes 29.
 *
 * Estimated: the depth of the recess (2.4 m) and of the base's set-back
 * (1 m), the screen's distance (0.9 m; the orthophoto shows it as a grey
 * strip), 22 bays a side (about 1.5 m), 15 columns, the base's floor lines.
 * Invented within a photographed pattern: which panel is light, dark or has
 * an extra mullion, and the door's exact bay. No photo shows the south side of
 * the base, which stands in the neighbouring glass hall; it repeats the others.
 *
 * Not in this model: the pink stone offices and the glass hall beside the
 * tower. They are the Horion-Haus / LVR building (way/293135762 with its
 * parts, way/364615235 for the hall roof), a separate house that touches it.
 * OSM way/293135825 (`building=garages`, one storey) is a 2.4 m strip along the
 * north-east front, before the entrance. The orthophoto shows open plaza there,
 * so it is listed in `replaces` and not modelled.
 * Left out: the EASA letters (the agency left in 2016 and no recent photo
 * shows any logo on the tower), the lit "PANORAMA" sign over the door (2014
 * photo only), cables, pipes and most aerials on the roof, open window sashes.
 *
 * Night (photos of 2010 and March 2023): offices lit in runs, others dark. The
 * lighter panels are `window` and glow; the deeper blue ones are `glass` and the
 * drawn blinds plain grey, and both stay dark. Red lights stand on the parapet's three corners.
 *
 * Sources: OpenStreetMap (ODbL); Geobasis NRW surface model, bare earth and
 * orthophoto, dl-de/zero-2-0 (https://www.wcs.nrw.de/geobasis/wcs_nw_dom,
 * https://www.wcs.nrw.de/geobasis/wcs_nw_dgm, https://www.wms.nrw.de/geobasis/wms_nw_dop).
 * Photos (Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...):
 * - Tour_Kölntriangle_-_Cologne_(DEA2)_-_2026-09-29_-_1.jpg, Chabe01, CC BY-SA 4.0 (west)
 * - Köln-Triangle_-_Luftaufnahme-0106.jpg, Köln-Triangle,_Rhein,_Deutzer_Brücke_-_Luftaufnahme-0092.jpg,
 *   Köln-Triangle,_Rhein,_Hohenzollernbrücke,_Altstadt_-_Luftaufnahme-0071.jpg,
 *   Raimond Spekking, CC BY-SA 4.0 (2020, from the air)
 * - Cologne_Germany_KölnTriangle-Tower-01.jpg and -02.jpg, CEphoto, Uwe Aranas, CC BY-SA 3.0 (2014, south-east)
 * - KölnTriangle.jpg, Thomas Wolf, CC BY-SA 3.0 (2008, south)
 * - KölnTriangle_Köln7.jpg, Arabsalam, CC BY-SA 4.0 (2015, south)
 * - KölnTriangle_2018-03-25_IMG_4681.jpg, Ocrho, CC0 (north-west, the recess)
 * - KölnTriangle_Nacht.jpg, Agentakt, CC BY-SA 4.0 (2023, night)
 * - KölnTriangle_bei_Nacht_(9413-15).jpg, Raimond Spekking, CC BY-SA 4.0 (2010, night)
 * Look-only: none.
 */
import { Part, writeGlb, cross, sub, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { closeUp, roomFor } from './close-backs'

const ID = 'cologne-koelntriangle'
const RAD = Math.PI / 180
const add = (a: V3, b: V3, s = 1): V3 => [a[0] + b[0] * s, a[1] + b[1] * s, a[2] + b[2] * s]
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const toward = (deg: number): V3 => [Math.sin(deg * RAD), Math.cos(deg * RAD), 0]
const at = (deg: number, r: number, z: number): V3 => { const t = toward(deg); return [t[0] * r, t[1] * r, z] }
const UP: V3 = [0, 0, 1], DOWN: V3 = [0, 0, -1]

/** A flat convex polygon turned to face `n`. */
function face(p: Part, q: V3[], n: V3) {
  let i = 1
  while (i + 2 < q.length && Math.hypot(...cross(sub(q[i], q[0]), sub(q[i + 1], q[0]))) < 1e-6) i++
  const f = dot(cross(sub(q[i], q[0]), sub(q[i + 1], q[0])), n) < 0 ? [...q].reverse() : q
  for (let k = 1; k + 1 < f.length; k++) p.tri(f[0], f[k], f[k + 1])
}
/** A closed solid: a convex planar ring pushed along `d`. */
function solid(p: Part, ring: V3[], d: V3, ends = true) {
  const far = ring.map((q) => add(q, d)), c = [...ring, ...far].reduce((s, q) => add(s, q, 0.5 / ring.length), [0, 0, 0] as V3)
  const out = (q: V3[]) => face(p, q, sub(q.reduce((s, x) => add(s, x, 1 / q.length), [0, 0, 0] as V3), c))
  if (ends) { out(ring); out(far) }
  ring.forEach((q, i) => { const j = (i + 1) % ring.length; out([q, ring[j], far[j], far[i]]) })
}
const plan = (c: V3, u: V3, v: V3, w: number, d: number): V3[] => ([[-1, -1], [1, -1], [1, 1], [-1, 1]] as const).map(([i, j]) => add(add(c, u, (i * w) / 2), v, (j * d) / 2))

// ── Plan: three equal arcs ──
const RC = 17.05 // corner to centre
const R = 21.3, OFF = 6.83 // an arc's radius, and how far its centre lies beyond the plan's centre
/** The three sides by the compass bearing of their middle, in the model's frame. */
const NE = 60, S = 180, NW = 300
/** A point on a side: t runs 0-1 clockwise, `inset` metres inside the glass line. */
function on(side: number, t: number, inset: number, z: number): { p: V3; n: V3 } {
  const r = R - inset, s = -OFF / 2 + Math.sqrt((OFF * OFF) / 4 - OFF * OFF + r * r)
  const half = Math.atan2(s * Math.sin(60 * RAD), s / 2 + OFF) / RAD
  const n = toward(side + half * (2 * t - 1)), o = toward(side)
  return { p: [n[0] * r - o[0] * OFF, n[1] * r - o[1] * OFF, z], n }
}

// ── Heights above the courtyard ──
const LIFT = 3.65, BASE = 25.0, BODY = 32.0, STOREY = 3.33, DECK = 100.6, TOP = 103.2
const N = 19 // storeys of the body below the tall top one
const TALL = BODY + N * STOREY

function build(hi: boolean): { part: Part; material: MaterialSpec }[] {
  const light = new Part(), dim = new Part(), dark = new Part(), trim = new Part(), clear = new Part(), neon = new Part()
  let seed = 41
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const SEG = hi ? 22 : 9
  const sides = [NE, S, NW]

  /** A rail along a side: its front, top and bottom; a `wedge` leans back to the wall and needs no top. */
  function rail(p: Part, side: number, front: number, back: number, z0: number, z1: number, n = SEG, t0 = 0, t1 = 1, inner = false, wedge = false) {
    for (let i = 0; i < n; i++) {
      const a = t0 + ((t1 - t0) * i) / n, b = t0 + ((t1 - t0) * (i + 1)) / n
      const q = (d: number, z: number) => [on(side, a, d, z).p, on(side, b, d, z).p]
      const m = on(side, (a + b) / 2, front, 0).n
      const [f0, f1] = [q(front, z0), q(front, z1)], [b0, b1] = [q(back, z0), q(back, z1)]
      face(p, [f0[0], f0[1], b0[1], b0[0]], DOWN)
      if (wedge) { face(p, [f0[0], f0[1], b1[1], b1[0]], m); continue }
      face(p, [f0[0], f0[1], f1[1], f1[0]], m)
      face(p, [f1[0], f1[1], b1[1], b1[0]], UP)
      if (inner) face(p, [b0[0], b0[1], b1[1], b1[0]], [-m[0], -m[1], 0])
    }
  }
  /** An upright bar on a side: front and flanks, and its ends where they show. */
  function post(p: Part, side: number, t: number, front: number, back: number, w: number, z0: number, z1: number, ends = false, caps = true) {
    const { p: c, n } = on(side, t, (front + back) / 2, z0), u: V3 = [n[1], -n[0], 0]
    const q = plan(c, u, n, w, Math.abs(back - front)), up: V3 = [0, 0, z1 - z0]
    if (ends) return solid(p, q, up, caps)
    const f = q.map((x) => add(x, up))
    face(p, [q[2], q[3], f[3], f[2]], n)
    face(p, [q[1], q[2], f[2], f[1]], u)
    face(p, [q[0], q[3], f[3], f[0]], [-u[0], -u[1], 0])
  }
  /** A band right round the plan between two profile points (inset, z). */
  function band(p: Part, a: [number, number], b: [number, number], n: V3 | 'in' | null, seg = SEG) {
    for (const side of sides) for (let i = 0; i < seg; i++) {
      const t0 = i / seg, t1 = (i + 1) / seg, o = on(side, (t0 + t1) / 2, a[0], 0).n, m: V3 = n === 'in' ? [-o[0], -o[1], 0] : n ?? o
      face(p, [on(side, t0, a[0], a[1]).p, on(side, t1, a[0], a[1]).p, on(side, t1, b[0], b[1]).p, on(side, t0, b[0], b[1]).p], m)
    }
  }
  /**
   * A curtain wall: glass set back between posts and rails. `z` are the floor
   * lines; the panels come in runs, lit (`lit`) or dark, as the photos show.
   */
  function curtain(side: number, z: number[], o: { front: number; depth: number; bays: number; lit: Part; off: Part; share: number; rail: [Part, number]; post: number; minor?: number; t0?: number; t1?: number }) {
    const t0 = o.t0 ?? 0, t1 = o.t1 ?? 1, T = (i: number) => t0 + ((t1 - t0) * i) / o.bays
    for (let k = 0; k + 1 < z.length; k++) {
      let on1 = rnd() < o.share, left = 1 + Math.floor(rnd() * (hi ? 6 : 3))
      for (let i = 0; i < o.bays; i++) {
        if (!left--) { on1 = rnd() < o.share; left = Math.floor(rnd() * (hi ? 6 : 3)) }
        const d = o.front + o.depth, a = T(i), b = T(i + 1)
        face(on1 ? o.lit : o.off, [on(side, a, d, z[k]).p, on(side, b, d, z[k]).p, on(side, b, d, z[k + 1]).p, on(side, a, d, z[k + 1]).p], on(side, (a + b) / 2, d, 0).n)
        if (o.minor && rnd() < o.minor) post(trim, side, a + (b - a) * (rnd() < 0.5 ? 0.3 : 0.7), o.front + 0.03, d + 0.02, 0.09, z[k], z[k + 1])
      }
    }
    const h = o.rail[1] / 2
    for (let k = 1; k + 1 < z.length; k++) rail(o.rail[0], side, o.front + 0.01, o.front + o.depth + 0.02, z[k] - h, z[k] + h, o.bays, t0, t1, false, !hi)
    for (let i = 1; i < o.bays; i++) post(trim, side, T(i), o.front - 0.06, o.front + o.depth + 0.02, o.post, z[0], z[z.length - 1])
  }

  // ── Floor lines: every storey, or every second one in the low model ──
  const floors: number[] = []
  if (hi) for (let k = 0; k <= N; k++) floors.push(BODY + k * STOREY)
  else for (let k = 0; k <= N; k += k === 0 ? 1 : 2) floors.push(BODY + k * STOREY)
  floors.push(DECK - 0.2)

  // ── The body: flush glass on two sides, the screen in front of the third ──
  for (const side of [NE, NW]) curtain(side, floors, { front: 0, depth: 0.16, bays: SEG, lit: light, off: dim, share: 0.5, rail: [trim, hi ? 0.2 : 0.4], post: hi ? 0.11 : 0.24, minor: hi ? 0.45 : 0 })
  const T0 = 0.022, T1 = 1 - T0, OUT = -0.9
  curtain(S, floors, { front: OUT, depth: 0.16, bays: SEG, lit: light, off: dark, share: 0.22, rail: [trim, hi ? 0.22 : 0.4], post: hi ? 0.1 : 0.2, t0: T0, t1: T1 })
  rail(trim, S, OUT - 0.02, 0.3, DECK - 0.2, DECK - 0.1, SEG, T0, T1)
  rail(trim, S, OUT - 0.02, 0.3, BODY - 0.25, BODY, SEG, T0, T1)
  // the screen's open ends: a dark gap crossed by the grating of each floor
  for (const t of [T0, T1]) {
    const a = on(S, t, OUT + 0.02, BODY).p, b = on(S, t, 0.3, BODY).p, h: V3 = [0, 0, DECK - 0.2 - BODY]
    const u = toward(t < 0.5 ? 90 : 270)
    face(dark, [a, b, add(b, h), add(a, h)], u)
    for (const [z0, z1] of [[BODY - 0.25, BODY], [DECK - 0.2, DECK - 0.1]]) face(trim, [on(S, t, OUT - 0.02, z0).p, on(S, t, 0.3, z0).p, on(S, t, 0.3, z1).p, on(S, t, OUT - 0.02, z1).p], u)
    post(trim, S, t, OUT - 0.08, OUT + 0.2, 0.2, BODY - 0.25, DECK - 0.1, true)
    if (hi) for (const z of floors.slice(1, -1)) solid(trim, plan([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, z - 0.1], u, on(S, t, 0, 0).n, 0.16, 0.86), [0, 0, 0.2])
  }
  // the strip of plain wall either side of the screen, to the corner
  for (const [a, b] of [[0, T0], [T1, 1]]) face(dark, [on(S, a, 0.02, BODY).p, on(S, b, 0.02, BODY).p, on(S, b, 0.02, DECK - 0.2).p, on(S, a, 0.02, DECK - 0.2).p], on(S, (a + b) / 2, 0, 0).n)
  // corner posts
  for (const c of [0, 120, 240]) {
    const o = toward(c), u = toward(c + 90)
    solid(trim, plan(at(c, RC - 0.12, BODY), u, o, 0.34, 0.36), [0, 0, DECK - BODY])
    solid(trim, plan(at(c, RC - 1.35, 0), u, o, 0.34, 0.5), [0, 0, BASE - 0.1])
  }
  // two slots of dark louvres in the north-east side, up to the third storey from the top
  for (const t of [8 / 22, 14 / 22]) post(dark, NE, t, -0.1, 0.2, hi ? 0.42 : 0.6, BODY + 0.05, BODY + 17 * STOREY, true)

  // ── The body's lower rim, soffit, recess on columns, and the base's roof ──
  band(trim, [0, BODY], [0.12, BODY - 0.75], null)
  band(trim, [0.12, BODY - 0.75], [1.1, BODY - 1.1], DOWN)
  band(trim, [1.1, BODY - 1.1], [3.1, BODY - 1.1], DOWN)
  band(trim, [-0.04, BODY + 0.12], [-0.04, BODY - 0.02], null) // a sill under the glass
  band(trim, [-0.04, BODY - 0.02], [0.05, BODY - 0.02], DOWN)
  band(trim, [-0.04, BODY + 0.12], [0.2, BODY + 0.12], UP)
  for (const side of sides) {
    curtain(side, hi ? [BASE, BASE + 2.95, BODY - 1.1] : [BASE, BODY - 1.1], { front: 2.4, depth: 0.12, bays: hi ? 12 : 5, lit: light, off: dim, share: 0.35, rail: [trim, 0.16], post: hi ? 0.1 : 0.2 })
    for (let i = 0; i < 5; i++) {
      const c = on(side, (i + 0.5) / 5, 1.55, BASE - 0.05).p, k = hi ? 12 : 6
      solid(trim, Array.from({ length: k }, (_, j) => add(c, [Math.cos((j / k) * 2 * Math.PI), Math.sin((j / k) * 2 * Math.PI), 0], 0.42)), [0, 0, BODY - 1.05 - BASE + 0.05], false)
    }
  }

  // ── The base: seven storeys of glass, 1 m inside the body's line ──
  const IN = 1.0, row = (BASE - 0.7 - LIFT) / 6
  const lines = hi ? [0, 1, 2, 3, 4, 5, 6].map((k) => LIFT + k * row) : [0, 2, 4, 6].map((k) => LIFT + k * row)
  for (const side of sides) {
    curtain(side, lines, { front: IN, depth: 0.14, bays: hi ? 16 : 5, lit: light, off: dim, share: 0.42, rail: [trim, hi ? 0.14 : 0.3], post: hi ? 0.1 : 0.2 })
    // opening lights: square frames in every second bay of the two upper floors
    if (hi && side !== S) for (const k of [4, 5]) for (let i = 1; i < 16; i += 2) {
      const t = (i + 0.5) / 16, z = LIFT + k * row + 1.3, w = 1.2 / 32
      for (const dz of [0, 1.15]) rail(dark, side, IN + 0.02, IN + 0.16, z + dz, z + dz + 0.1, 1, t - w / 2, t + w / 2)
      for (const s of [-1, 1]) post(dark, side, t + (s * w) / 2, IN + 0.02, IN + 0.16, 0.1, z, z + 1.25, true)
    }
  }
  band(trim, [IN - 0.05, BASE - 0.7], [IN - 0.05, BASE], null)
  band(trim, [IN - 0.05, BASE - 0.7], [IN + 0.6, BASE - 0.7], DOWN)
  band(trim, [IN - 0.05, BASE], [3.1, BASE], UP)
  // the foot, down to the courtyard: plain, since the plaza side is buried
  band(trim, [IN - 0.05, 0], [IN - 0.05, LIFT], null)
  band(trim, [IN - 0.05, LIFT], [IN + 0.6, LIFT], UP)

  // ── The entrance to the platform's lift on the plaza side ──
  {
    const t = 0.5, w = 4.2, c = on(NE, t, IN, LIFT), u: V3 = [c.n[1], -c.n[0], 0]
    const box = (x: number, wd: number, d0: number, d1: number, z0: number, z1: number, p: Part) => {
      const m = add(add(c.p, u, x), c.n, (d0 + d1) / 2)
      solid(p, plan([m[0], m[1], LIFT + z0], u, c.n, wd, d1 - d0), [0, 0, z1 - z0])
    }
    box(-w / 2, 0.25, -0.3, 0.45, -0.3, 2.95, trim)
    box(w / 2, 0.25, -0.3, 0.45, -0.3, 2.95, trim)
    box(0, w + 0.25, -0.3, 0.45, 2.7, 2.95, trim)
    box(0, w, -0.2, 0.22, -0.1, 2.8, light)
    for (const x of hi ? [-1.35, 0, 1.35] : [0]) box(x, 0.12, 0.05, 0.34, -0.2, 2.75, trim)
  }

  // ── The platform: deck, glass parapet on posts, a white rail ──
  band(trim, [-0.05, DECK - 0.2], [-0.05, DECK + 0.08], null)
  band(trim, [-0.05, DECK - 0.2], [0.2, DECK - 0.2], DOWN)
  band(trim, [-0.05, DECK + 0.08], [0.35, DECK + 0.08], UP)
  band(trim, [0.35, DECK + 0.08], [0.35, DECK], 'in')
  for (const side of sides) {
    // the deck runs in to the drum as a fan of flat quads
    for (let i = 0; i < SEG; i++) {
      const a = on(side, i / SEG, 0.3, DECK).p, b = on(side, (i + 1) / SEG, 0.3, DECK).p
      const inn = (q: V3): V3 => { const l = Math.hypot(q[0], q[1]); return [(q[0] / l) * 6.8, (q[1] / l) * 6.8, DECK] }
      face(trim, [a, b, inn(b), inn(a)], UP)
      face(clear, [on(side, i / SEG, 0.12, DECK + 0.1).p, on(side, (i + 1) / SEG, 0.12, DECK + 0.1).p, on(side, (i + 1) / SEG, 0.12, TOP - 0.1).p, on(side, i / SEG, 0.12, TOP - 0.1).p], on(side, (i + 0.5) / SEG, 0, 0).n)
      if (i) post(trim, side, i / SEG, 0.02, hi ? 0.42 : 0.27, hi ? 0.1 : 0.2, DECK + 0.05, TOP - 0.1, true, hi)
    }
    rail(trim, side, -0.05, 0.3, TOP - 0.16, TOP, SEG, 0, 1, true)
  }
  for (const c of [0, 120, 240]) {
    solid(trim, plan(at(c, RC - 0.2, DECK), toward(c + 90), toward(c), 0.3, 0.3), [0, 0, TOP - 0.05 - DECK])
    solid(neon, plan(at(c, RC - 0.2, TOP - 0.02), toward(c + 90), toward(c), 0.32, 0.32), [0, 0, 0.32])
  }

  // ── The drum on the roof; bearings in the model's frame, off the orthophoto ──
  const DR = 11.2, RI = 7.2, ROOF = TOP - 0.2
  const FOLD0 = 159, FOLD1 = 271, SLAB = 287, YARD = 392 // awning, white slab, open plant yard up to 32 degrees
  const arc = (a0: number, a1: number, step: number, f: (a: number, b: number) => void) => { const n = Math.max(1, Math.round((a1 - a0) / step)); for (let i = 0; i < n; i++) f(a0 + ((a1 - a0) * i) / n, a0 + ((a1 - a0) * (i + 1)) / n) }
  const st = hi ? 7.5 : 20
  // outer wall with its coping, from the slab round by north to the awning
  for (const [a0, a1] of [[FOLD1, SLAB], [SLAB, YARD], [YARD, FOLD0 + 360]]) arc(a0, a1, st, (a, b) => {
    const m = toward((a + b) / 2), q = (r: number, z: number): V3[] => [at(a, r, z), at(b, r, z)]
    const w = (r0: number, z0: number, r1: number, z1: number, n: V3, p = trim) => { const x = q(r0, z0), y = q(r1, z1); face(p, [x[0], x[1], y[1], y[0]], n) }
    w(DR, DECK, DR, TOP, m)
    w(DR, TOP, DR - 0.3, TOP, UP)
    const yard = a >= SLAB - 0.1 && b <= YARD + 0.1
    w(DR - 0.3, TOP, DR - 0.3, yard ? DECK + 0.6 : ROOF, [-m[0], -m[1], 0])
    if (a < SLAB - 0.1) w(DR - 0.3, ROOF + 0.12, RI, ROOF + 0.12, UP)
    else if (yard) { w(DR - 0.3, DECK + 0.6, RI, DECK + 0.6, UP, dark); w(RI, DECK + 0.6, RI, ROOF, m) }
    else w(DR - 0.3, ROOF, RI, ROOF, UP, dark)
  })
  // the core's roof, and its wall under the awning
  // cut at the same bearings as the ring round it, so that no crack opens between them
  for (const [a0, a1] of [[FOLD0, FOLD1], [FOLD1, SLAB], [SLAB, YARD], [YARD, FOLD0 + 360]]) arc(a0, a1, st, (a, b) => face(dark, [[0, 0, ROOF], at(a, RI, ROOF), at(b, RI, ROOF)], UP))
  arc(FOLD0, FOLD1, st, (a, b) => {
    const m = toward((a + b) / 2), q = (r0: number, z0: number, r1: number, z1: number, n: V3) => face(trim, [at(a, r0, z0), at(b, r0, z0), at(b, r1, z1), at(a, r1, z1)], n)
    q(RI, DECK, RI, TOP + 0.3, m)
    q(RI, TOP + 0.3, RI - 0.25, TOP + 0.3, UP)
    q(RI - 0.25, TOP + 0.3, RI - 0.25, ROOF, [-m[0], -m[1], 0]) // its back, over the core's roof
  })
  // and the two short ends of that upstand
  for (const [g, s] of [[FOLD0, -1], [FOLD1, 1]]) face(trim, [at(g, RI, ROOF), at(g, RI - 0.25, ROOF), at(g, RI - 0.25, TOP + 0.3), at(g, RI, TOP + 0.3)], [toward(g + 90)[0] * s, toward(g + 90)[1] * s, 0])
  // walls that close the drum's ends, and the two ends of the yard
  for (const [a, z] of [[FOLD0, DECK], [FOLD1, DECK], [SLAB, DECK + 0.5], [YARD, DECK + 0.5]] as const)
    solid(trim, plan(at(a, (RI + DR) / 2 - 0.05, z), toward(a + 90), toward(a), 0.24, DR - RI - 0.1), [0, 0, TOP - z - 0.01])
  // the folded awning: ridges and valleys fan out from the core, on slim posts
  const folds = hi ? 16 : 6, half = (FOLD1 - FOLD0) / folds / 2
  for (let i = 0; i < folds; i++) for (const s of [0, 1]) {
    const a = FOLD0 + (i * 2 + s) * half, b = a + half
    const edge = (g: number, ridge: boolean): V3 => at(g, 11.55, TOP + (ridge ? 0.75 : -0.05)), root = (g: number, ridge: boolean): V3 => at(g, RI - 0.05, TOP + (ridge ? 0.55 : 0.3))
    const q = [root(a, s === 1), edge(a, s === 1), edge(b, s === 0), root(b, s === 0)]
    solid(trim, [q[0], q[1], q[2]], [0, 0, 0.1])
    solid(trim, [q[0], q[2], q[3]], [0, 0, 0.1])
  }
  for (let i = 1; i < (hi ? 8 : 4); i++) { const a = FOLD0 + ((FOLD1 - FOLD0) * i) / (hi ? 8 : 4); solid(trim, plan(at(a, 11.0, DECK - 0.02), toward(a + 90), toward(a), hi ? 0.14 : 0.25, hi ? 0.14 : 0.25), [0, 0, TOP - DECK + 0.1]) }

  // ── On the core's roof: skylights and plant, off the orthophoto (pixels of a 2.22 cm grid) ──
  const px = (x: number, y: number): V3 => {
    const e = (x - 800) * 0.0222, n = (800 - y) * 0.0222, c = Math.cos(-1.58 * RAD), s = Math.sin(-1.58 * RAD) // grid north to true north
    const E = e * c + n * s - 0.28, M = -e * s + n * c + 1.64, d = Math.cos(2 * RAD), f = Math.sin(2 * RAD) // then the model's turn
    return [E * d - M * f, E * f + M * d, 0]
  }
  const crate = (p: Part, x: number, y: number, w: number, d: number, z0: number, h: number) => { const c = px(x, y); solid(p, plan([c[0], c[1], z0], [1, 0, 0], [0, 1, 0], w, d), [0, 0, h]) }
  const lights: [number, number, number][] = [[690, 598, 1.1], [680, 730, 1.1], [677, 790, 1], [820, 665, 1.55], [818, 740, 1.55], [967, 612, 1.1], [962, 678, 1.2], [1030, 690, 1.3], [963, 815, 0.9], [757, 970, 0.95], [862, 975, 0.95], [955, 985, 1.05]]
  for (const [x, y, w] of hi ? lights : lights.filter((l) => l[2] > 1.25)) crate(trim, x, y, w, w, ROOF - 0.05, 0.4)
  crate(dark, 942, 1080, 2.4, 2.2, ROOF - 0.05, 0.95)
  if (hi) {
    crate(dark, 772, 1052, 1.2, 1.3, ROOF - 0.05, 0.8)
    crate(dark, 1046, 1124, 1.1, 1.1, ROOF - 0.05, 0.8)
    // plant in the yard: chillers, ducts and the solar panels beside them
    for (const [a, r, w, d, h] of [[300, 9, 2.4, 1.5, 1.7], [314, 9, 2.2, 1.6, 1.4], [329, 9.1, 2.0, 1.5, 1.8], [344, 9, 1.8, 1.4, 1.5]]) solid(trim, plan(at(a, r, DECK + 0.55), toward(a + 90), toward(a), w, d), [0, 0, h])
    for (const a of [359, 371, 383]) solid(light, plan(at(a, 9.1, ROOF - 0.5), toward(a + 90), toward(a), 1.7, 2.8), [0, 0, 0.25])
    for (const a of [353, 365, 377, 389]) solid(trim, plan(at(a, 9.05, ROOF - 0.55), toward(a + 90), toward(a), 0.18, 3.6), [0, 0, 0.35])
    // two of the aerial masts
    for (const [x, y, h] of [[875, 800, 3.2], [1185, 770, 2.2]]) crate(trim, x, y, 0.14, 0.14, ROOF - 0.05, h)
  }

  return [
    { part: light, material: { name: 'window', color: 0x7c9db2, roughness: 0.3 } },
    { part: dim, material: { name: 'glass', color: 0x54768d, roughness: 0.3 } },
    { part: dark, material: finish('triangle-grey', 0x5f696f) },
    { part: trim, material: finish('triangle-metal', 0xc4cbce) },
    { part: clear, material: { name: 'glass-2', color: 0xb4d3dc, roughness: 0.15, opacity: 0.18, doubleSided: true } as MaterialSpec },
    { part: neon, material: finish('neon-red', 0xe02a20) },
  ]
}

// DRAFT=1 skips the slow closing pass while the shape is being worked on
if (import.meta.main) for (const hi of process.env.LOW ? [false] : [false, true]) {
  const parts = build(hi), maxT = hi ? 38000 : 6200, maxB = hi ? 1420000 : 237000
  const extras = { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; origin at the ground anchor' }
  const count = () => parts.reduce((s, p) => s + p.part.triangles, 0)
  const before = count()
  if (!process.env.DRAFT) closeUp(parts, roomFor(before, maxT, writeGlb('KölnTriangle', parts, extras).length, maxB))
  const glb = writeGlb('KölnTriangle', parts, extras)
  await Bun.write(new URL(`../models/${ID}${hi ? '.detail' : ''}.glb`, import.meta.url).pathname, glb)
  console.log(hi ? 'detail' : 'low', before, '->', count(), 'triangles', glb.length, 'bytes', parts.map((p) => `${p.material.name} ${p.part.triangles}`).join(', '))
}
