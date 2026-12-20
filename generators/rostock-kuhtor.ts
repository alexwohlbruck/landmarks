/**
 * Kuhtor, Hinter der Mauer 2, Rostock: original procedural geometry,
 * CC0-1.0, no textures.  bun generators/rostock-kuhtor.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-kuhtor.glb, the low model;
 * - models/rostock-kuhtor.detail.glb: the fieldstones of the plinth one by
 *   one, the double sawtooth frieze tooth by tooth, the moulded gables and
 *   pendants of the blind lancets, the header rings and brick arches over
 *   recesses and windows, panes, window guards, putlog holes, the rafters'
 *   feet, downpipes, and the ridge and hip rolls of the roof.
 *
 * Frame: x along the city wall (compass 79.7 degrees, roughly east), y
 * through the gate (compass 349.7, roughly north, into the old town), z up,
 * metres; placed with bearing 349.7. Anchor lng 12.143661, lat 54.086720,
 * the centroid of OSM way/34463150.
 *
 * One building: Rostock's oldest surviving city gate, the gate tower of
 * about 1262-1280 in the south city wall. A square brick tower,
 * 11.2 x 9.15 m, with a pointed passage arch through it on a fieldstone
 * plinth, under a steep hipped tile roof with a short ridge and bell-cast
 * eaves. The city wall meets its west side; a small later house stands
 * between the wall and the tower's north-west side (not in OSM, not drawn).
 *
 * Identity, in order: the tall plain brick block under the big hipped tile
 * roof with its kicked eaves; the pointed passage arch with its brick ring
 * and the grey fieldstone plinth; on the field (south) face the double
 * sawtooth frieze, the three groups (2-3-2) of blind lancets above it, each
 * light under two small gables, the row of five small windows under the
 * eaves, the two blind niches with stepped heads beside the arch and four
 * slits; on the town (north) face four tall recesses of paler brick with
 * slightly pointed heads, each with two windows, and four small windows
 * above them; on the east face the tall pointed window, three windows over
 * it and two shallow blind panels by the field corner.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/34463150, building=yes,
 *    historic=city_gate, barrier=sally_port, building:material=brick,
 *    height 14, roof:shape hipped, roof:height 4, roof:colour #B87E6C,
 *    wikidata Q1791290. Outline 11.2 x 9.15 m.
 *  - Surface model and bare earth, 1 m: © GeoBasis-DE/M-V 2024, DOM1 (WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs) and DGM (WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs). Ridge 19.8 m over the
 *    box's lowest ground, 18.0 m over the ground at the tower's north-east
 *    corner in the highest cell, whose centre lies about 0.3 m off the
 *    ridge, so it lies higher (see Heights); the ridge runs along x, 4 to
 *    5 m long; the slopes fall at about 50 degrees; the roof's lower edge
 *    reads 12-12.6 m. The surface model sits about 1 m north and 0.6 m
 *    west of the OSM outline; the outline is followed. Ground: the town
 *    side (north) is the lowest, the field side (south) about 0.5 m higher,
 *    the west side (the wall's foot) about 0.7 m higher still.
 *  - Orthophoto: © GeoBasis-DE/M-V 2024, 20 cm DOP (WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the hipped tile roof and
 *    its short ridge, the wall meeting the west side, the path through.
 *  - Photos (Wikimedia Commons):
 *    Matthias Süßen, "Kuhtor-Rostock-2026-09-msu-11212-1102.jpg", CC BY-SA
 *      4.0, https://commons.wikimedia.org/wiki/File:Kuhtor-Rostock-2026-09-msu-11212-1102.jpg
 *      (field face, square on: used to measure it, 11.2 m over 715 px);
 *    Matthias Süßen, "...-1098.jpg", "...-112121-1095.jpg" (field face from
 *      further off) and "Kuhtor-Rostock-2026-09-msu-11212-.jpg" (town face),
 *      CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Kuhtor-Rostock-2026-09-msu-11212-1098.jpg,
 *      https://commons.wikimedia.org/wiki/File:Kuhtor-Rostock-2026-09-msu-112121-1095.jpg,
 *      https://commons.wikimedia.org/wiki/File:Kuhtor-Rostock-2026-09-msu-11212-.jpg;
 *    Ch. Pagenkopf, "Kuhtor in rostock.jpg", CC BY-SA 3.0,
 *      https://commons.wikimedia.org/wiki/File:Kuhtor_in_rostock.jpg
 *      (town face, square on: used to measure it);
 *    Darkone, "Rostock Kuhtor.jpg", "Rostock Kuhtor 2.jpg" (from the
 *      south-east, sunlit: the east face and the roof) and
 *      "Rostock Kuhtor d1.jpg" (field face), CC BY-SA 2.5,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Kuhtor.jpg,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Kuhtor_2.jpg,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Kuhtor_d1.jpg;
 *    Dietmar Rabich, "Rostock, Kuhtor -- 2024 -- 5370.jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock,_Kuhtor_--_2024_--_5370.jpg
 *      (from the north-west: the town face edge on, the west side over the
 *      little house, the roof's west hip).
 *  - Photos (Panoramax, contributor "!i!", 2023, CC BY-SA 4.0,
 *    https://api.panoramax.xyz): 53c66d29-69db-495a-922f-ecbfe4d8cb4f (east
 *      face: panels, windows, hatches), a3dc50c6-e624-4d23-83a9-9de3eca4f33a
 *      (town face close up: arch, recesses, fieldstones).
 *  - Look-only: A.Savin, "Rostock asv2018-05 img46 Kuhtor.jpg" (Free Art
 *    License, tagged look-only by tools/photos.py): field face square on,
 *    looked at only to confirm what the Süßen photo shows.
 *  - Published: Kuhtor, built about 1262, the oldest surviving gate of
 *    Rostock (de.wikipedia.org/wiki/Kuhtor_(Rostock)).
 *
 * Heights, z = 0 the lowest ground under the outline (the north-east corner):
 *  - surface model: town ground 0.15, field ground 0.5-0.65 (bare earth). Its
 *    1 m cells peak at 18.0 and blur a narrow ridge, so that is a lower
 *    bound; its roof edge reads 12-12.6.
 *  - measured from four photos together (Süßen -1102, Darkone "Rostock
 *    Kuhtor" and "Rostock Kuhtor 2", Pagenkopf): one camera fitted to each,
 *    sharing the wall corners of the outline and the unknown heights, with
 *    the picture points met to 1-2 px of 1280. Ridge 19.4 over its tiles and
 *    gutter 12.7, each +-0.3; their difference, 6.7, +-0.1 whichever photos
 *    are used; ridge 4.9 m long; gutter 0.75 m outside the walls. Photo by
 *    photo the ridge comes out between 18.95 and 19.95.
 *  - read through the same cameras: field face: plinth 2.35 at the wall, 1.6
 *    at the east; arch 3.9 m wide, apex 2.75, its ring to 3.4; niches
 *    1.9/2.0-4.2, slits 5.3-6.1, frieze 7.8-8.3, lancets 8.6-10.6, small
 *    windows 10.8-11.4; town face: plinth 1.8; arch 4.6 m wide, apex 3.0,
 *    ring to 3.6; recesses 4.85-10.3, windows 5.0-6.8, 8.3-9.4 and
 *    11.05-12.0; east face: plinth 1.05, pointed window 4.2-7.3, windows
 *    8.5-9.7, 11.05-12.0 and 10.7-12.0, panels 2.65-7.4 and 9.1-10.6 (the
 *    two Darkone photos agree to 0.1 m on these).
 *  - estimated: the flat soffit at 12.5; the passage's inside (an arch at
 *    either end, a wider chamber with a flat pale ceiling between), from the
 *    one look through it in the Süßen town-face photo; the depths of the
 *    recesses (0.14-0.2 m).
 *
 * Doubts: the west side is hidden below about 9 m by the little house and
 * the wall; it is drawn plain, with the boarded hatch and putlog holes that
 * Rabich's photo shows high up. The plinth's height there and at the
 * north-east corner is a guess. Backs of the blind niches are drawn in the
 * paler brick so they read; in reality they differ little. The passage floor
 * rises 0.5 m from the town side to the field side; the map draws that
 * ground. No night photo was found: the windows glow, nothing is floodlit.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import type { XY } from './chi-aon-center'
import { along, face } from './phl-independence-hall'
import { saveLods, slabOn } from './rostock-rathaus'
import type { MaterialSpec } from './mesh'

type Layer = { part: Part; material: MaterialSpec }

// Footprint (the OSM outline in this frame) and heights.
const X0 = -5.6, X1 = 5.6, Y0 = -4.575, Y1 = 4.575
const EAVE = 12.5, RIDGE = 19.27, RIDGE_HL = 2.44 // EAVE: the soffit; the hip tiles add 0.13 to the ridge
const OVER = 0.6, FASCIA = 0.24, GUTTER = 0.15
// The roof's hollow curve: (share of the way from the eaves' edge to the ridge, height); the hips run straight in plan.
const CURVE: [number, number][] = [[0, EAVE + FASCIA], [0.13, EAVE + 0.9], [0.3, EAVE + 1.85], [0.46, EAVE + 2.9]]
const PP = 0.06 // the fieldstone plinth stands this far proud
// The passage: opening and brick ring on the field (south) and the town (north) face; both spring at the ring's foot.
// Pointed, with flatter sides than a two-centred arch: `sag` is each side's bulge over its chord.
const XC = 0.05
const ARCH = {
  S: { hw: 1.94, spr: 1.0, rise: 1.75, sag: 0.33, rhw: 2.54, rrise: 2.37, rsag: 0.5 }, // the ring's west foot stands at 0.9, its east one at 0.6
  N: { hw: 2.3, spr: 0.75, rise: 2.25, sag: 0.5, rhw: 2.88, rrise: 2.87, rsag: 0.66 },
}

// Wall frames, counter-clockwise, so `out` is outside.
const S: Wall = [[X0, Y0], [X1, Y0]] // field face, s = x - X0
const E: Wall = [[X1, Y0], [X1, Y1]] // s = y - Y0
const N: Wall = [[X1, Y1], [X0, Y1]] // town face, s = X1 - x
const W: Wall = [[X0, Y1], [X0, Y0]] // s = Y1 - y
const LX = X1 - X0, LY = Y1 - Y0
const sS = (x: number) => x - X0, sN = (x: number) => X1 - x

type Wall = [XY, XY]

/**
 * A flat region on wall w at `out`, given by outlines (s, z) under the
 * even-odd rule, so holes of any shape can be cut out of it. It is swept in
 * vertical strips between the outlines' corners.
 */
function region(p: Part, w: Wall, rings: XY[][], out = 0, sign = 1) {
  const { P, n } = along(...w)
  const N: V3 = [n[0] * sign, n[1] * sign, 0]
  const segs: [XY, XY][] = []
  for (const r of rings) r.forEach((a, i) => {
    const b = r[(i + 1) % r.length]
    if (Math.abs(a[0] - b[0]) > 1e-6) segs.push(a[0] < b[0] ? [a, b] : [b, a])
  })
  const xs = [...new Set(rings.flat().map((q) => Math.round(q[0] * 1e5) / 1e5))].sort((a, b) => a - b)
  const at = ([a, b]: [XY, XY], s: number) => a[1] + ((s - a[0]) / (b[0] - a[0])) * (b[1] - a[1])
  // strips whose edges run on in the same segments are drawn as one
  let open: { x0: number; lo: [XY, XY]; hi: [XY, XY] }[] = []
  const flush = (q: (typeof open)[number], x1: number) => {
    const pts: V3[] = [P(q.x0, at(q.lo, q.x0), out), P(x1, at(q.lo, x1), out)]
    if (at(q.hi, x1) - at(q.lo, x1) > 1e-5) pts.push(P(x1, at(q.hi, x1), out))
    if (at(q.hi, q.x0) - at(q.lo, q.x0) > 1e-5) pts.push(P(q.x0, at(q.hi, q.x0), out))
    if (pts.length > 2) face(p, at(q.hi, q.x0) - at(q.lo, q.x0) > 1e-5 || pts.length === 3 ? pts : pts, N)
  }
  for (let k = 0; k + 1 < xs.length; k++) {
    const m = (xs[k] + xs[k + 1]) / 2
    const cut = segs.filter(([a, b]) => a[0] < m && b[0] > m).sort((a, b) => at(a, m) - at(b, m))
    const now: typeof open = []
    for (let i = 0; i + 1 < cut.length; i += 2) {
      const prev = open.find((q) => q.lo === cut[i] && q.hi === cut[i + 1])
      now.push(prev ?? { x0: xs[k], lo: cut[i], hi: cut[i + 1] })
    }
    for (const q of open) if (!now.includes(q)) flush(q, xs[k])
    open = now
  }
  for (const q of open) flush(q, xs[xs.length - 1])
}

const rectR = (s0: number, s1: number, z0: number, z1: number): XY[] => [[s0, z0], [s1, z0], [s1, z1], [s0, z1]]

/** The sides between outline `a` at out `oa` and outline `b` (as many corners, counter-clockwise) at `ob`; `inward` for a hole. */
function sides(p: Part, w: Wall, a: XY[], oa: number, b: XY[], ob: number, inward: boolean, skip: (q: XY, r: XY) => boolean = () => false) {
  const { P, u } = along(...w)
  a.forEach((q, i) => {
    const j = (i + 1) % a.length, r = a[j]
    if (Math.hypot(r[0] - q[0], r[1] - q[1]) < 1e-5 || skip(q, r)) return
    const g = inward ? -1 : 1, ds = (r[0] - q[0]) * g, dz = (r[1] - q[1]) * g
    face(p, [P(q[0], q[1], oa), P(r[0], r[1], oa), P(b[j][0], b[j][1], ob), P(b[i][0], b[i][1], ob)], [u[0] * dz, u[1] * dz, -ds])
  })
}

/** A solid panel standing on the wall: front at `o1`, sides back to `o0`. */
function panel(p: Part, w: Wall, r: XY[], o1: number, o0 = 0) {
  region(p, w, [r], o1)
  sides(p, w, r, o0, r, o1, false)
}

/** An opening's outline with a segmental (shallow arched) head. */
function segR(c: number, hw: number, z0: number, z1: number, rise: number, seg: number): XY[] {
  const R = (hw * hw + rise * rise) / (2 * rise), t0 = Math.asin(hw / R)
  const arc = Array.from({ length: seg + 1 }, (_, i) => { const t = t0 - (2 * t0 * i) / seg; return [c + R * Math.sin(t), z1 - R + R * Math.cos(t)] as XY })
  return [[c - hw, z0], [c + hw, z0], ...arc]
}

/** A two-centred pointed arch, right springing over the apex to the left one: half-width w, rise r over zs.
 *  With `sag`, each side is a flatter arc standing that far over its chord. */
function pointed(c: number, w: number, zs: number, r: number, seg: number, sag?: number): XY[] {
  if (sag) {
    const h = Math.hypot(w, r) / 2, Rs = (h * h + sag * sag) / (2 * sag), k = (Rs - sag) / (2 * h)
    const ox = w / 2 - r * k, oz = r / 2 - w * k, b0 = Math.atan2(-oz, w - ox), b1 = Math.atan2(r - oz, -ox)
    const side = Array.from({ length: seg + 1 }, (_, i) => { const t = b0 + ((b1 - b0) * i) / seg; return [c + ox + Rs * Math.cos(t), zs + oz + Rs * Math.sin(t)] as XY })
    side[0] = [c + w, zs]; side[seg] = [c, zs + r]
    return [...side, ...side.slice(0, seg).reverse().map(([s, z]) => [2 * c - s, z] as XY)]
  }
  const R = (w * w + r * r) / (2 * w), cx = c + w - R, a1 = Math.atan2(r, c - cx)
  const right = Array.from({ length: seg + 1 }, (_, k) => [cx + R * Math.cos((k / seg) * a1), zs + R * Math.sin((k / seg) * a1)] as XY)
  right[seg] = [c, zs + r]
  return [...right, ...right.slice(0, seg).reverse().map(([s, z]) => [2 * c - s, z] as XY)]
}
/** The same as a closed opening standing on z0. */
const pointedR = (c: number, w: number, z0: number, zs: number, r: number, seg: number, sag?: number): XY[] => [[c - w, z0], [c + w, z0], ...pointed(c, w, zs, r, seg, sag)]

/** Openings and recesses cut into a wall, sorted into horizontal bands. */
type Cut = { ring: XY[]; make: () => void }

function build(detail: boolean): Layer[] {
  const brick = new Part(), ochre = new Part(), tile = new Part(), stone = new Part(), dark = new Part(), win = new Part()
  const seg = detail ? 10 : 6, sg = detail ? 6 : 3

  // ---------------------------------------------------------------- cuts
  /** A window: reveal `d` deep, dark frame, panes (columns x rows) 6 cm in front of it. */
  const window = (w: Wall, c: number, hw: number, z0: number, z1: number, rise: number, cols: number, rows: number, d = 0.3, at = 0, side: Part = brick): Cut => {
    const ring = segR(c, hw, z0, z1, rise, sg)
    return { ring, make: () => {
      sides(side, w, ring, at, ring, at - d, true)
      region(dark, w, [ring], at - d)
      const f = 0.06, g = detail ? 0.05 : 0, nc = detail ? cols : 1, nr = detail ? rows : 1
      const x0 = c - hw + f, pw = (2 * hw - 2 * f - g * (nc - 1)) / nc, zt = z1 - rise, ph = (zt - z0 - f - g * (nr - 1)) / nr
      for (let i = 0; i < nc; i++) for (let j = 0; j < nr; j++) {
        const a = x0 + i * (pw + g), b = a + pw, lo = z0 + f + j * (ph + g), hi = lo + ph
        const R = (hw * hw + rise * rise) / (2 * rise), top = (s: number) => z1 - R + Math.sqrt(R * R - (s - c) ** 2) - f
        const pts: XY[] = j < nr - 1 ? rectR(a, b, lo, hi) : [[a, lo], [b, lo], ...Array.from({ length: sg + 1 }, (_, k) => { const s = b + ((a - b) * k) / sg; return [s, top(s)] as XY })]
        region(win, w, [pts], at - d + 0.06)
      }
    } }
  }
  /** A blind recess, its back in `back`; the sides dark, as the shadow line the relief throws. */
  const blind = (w: Wall, ring: XY[], d: number, back: Part, then: () => void = () => {}): Cut =>
    ({ ring, make: () => { sides(dark, w, ring, 0, ring, -d, true); region(back, w, [ring], -d); then() } })
  const slit = (w: Wall, c: number, hw: number, z0: number, z1: number, d = 0.35): Cut => blind(w, rectR(c - hw, c + hw, z0, z1), d, dark)

  /** A wall from z0 up in horizontal bands, each with the cuts that lie in it; `base` is the notched outline of the lowest. */
  const wall = (w: Wall, L: number, bands: [number, number, Part, Cut[]][], base: XY[][]) => {
    bands.forEach(([z0, z1, p, cuts], i) => {
      region(p, w, [...(i === 0 ? base : [rectR(0, L, z0, z1)]), ...cuts.map((c) => c.ring)])
      for (const c of cuts) c.make()
    })
  }

  // ---------------------------------------------------------------- plinth
  // Its stepped top on each face: [from s, to s, height], meeting at the corners.
  const tops: [Wall, number, [number, number, number][], number][] = [
    [S, LX, [[0, 1.9, 2.35], [1.9, 8.3, 1.45], [8.3, LX, 1.6]], 0.5],
    [E, LY, [[0, 0.6, 1.6], [0.6, 8.4, 1.05], [8.4, LY, 1.8]], 0.3],
    [N, LX, [[0, 8.2, 1.8], [8.2, LX, 1.95]], 0.1],
    [W, LY, [[0, 4.6, 1.95], [4.6, LY, 2.35]], 0.9],
  ]
  const profile = (st: [number, number, number][]): XY[] => st.flatMap(([a, b, z]) => [[a, z], [b, z]] as XY[])
  /** The ring round the passage on a face, as an outline standing on its springing. */
  const ringOf = (w: Wall) => {
    const a = w === S ? ARCH.S : ARCH.N, c = w === S ? sS(XC) : sN(XC)
    return { c, a, outer: pointedR(c, a.rhw, a.spr, a.spr, a.rrise, seg, a.rsag), inner: pointed(c, a.hw, a.spr, a.rise, seg, a.sag) }
  }
  /** The wall's lowest band: above the plinth, outside the ring. */
  const lowest = (w: Wall, L: number, z1: number): XY[][] => {
    const top = profile(tops.find((t) => t[0] === w)![2])
    const line: XY[] = [...top]
    if (w === S || w === N) {
      // cut the plinth's line at the ring and go over it instead
      const { outer } = ringOf(w), arc = outer.slice(2).reverse() // left springing, over, right springing
      const zAt = (s: number, left: boolean) => { const st = tops.find((t) => t[0] === w)![2]; return (left ? st.find(([a, b]) => s > a && s <= b) : st.find(([a, b]) => s >= a && s < b))![2] }
      let i = 1, j = arc.length - 2
      while (arc[i][1] < zAt(arc[i][0], true)) i++
      while (arc[j][1] < zAt(arc[j][0], false)) j--
      const hit = (p: XY, q: XY, z: number): XY => [p[0] + ((z - p[1]) / (q[1] - p[1])) * (q[0] - p[0]), z]
      const zl = zAt(arc[i][0], true), zr = zAt(arc[j][0], false)
      const l = hit(arc[i - 1], arc[i], zl), r = hit(arc[j + 1], arc[j], zr)
      const left = top.filter(([s]) => s < l[0] - 1e-6), right = top.filter(([s]) => s > r[0] + 1e-6)
      return [[...left, l, ...arc.slice(i, j + 1), r, ...right, [L, z1], [0, z1]]]
    }
    return [[...line, [L, z1], [0, z1]]]
  }
  for (const [w, L, st, gz] of tops) {
    const { P, n } = along(...w)
    const out: XY[] = [[-PP, 0], [L + PP, 0], [L + PP, st[st.length - 1][2]], ...profile(st).reverse().slice(1, -1), [-PP, st[0][2]]]
    const gate = w === S || w === N ? ringOf(w) : null
    let rings: XY[][] = [out]
    if (gate) {
      // the ring stands in the plinth from its springing up; under it the jambs are fieldstone
      const { c, a, outer } = gate, FOOT = a.spr
      const arc = outer.slice(2).reverse()
      const left: XY[] = [[c - a.hw, 0], [c - a.hw, FOOT], [c - a.rhw, FOOT]], right: XY[] = [[c + a.rhw, FOOT], [c + a.hw, FOOT], [c + a.hw, 0]]
      const zt = (s: number) => Math.max(...st.filter(([q, r]) => s >= q - 1e-6 && s <= r + 1e-6).map((q) => q[2]))
      const L1: XY[] = [], R1: XY[] = []
      for (const [list, seq] of [[L1, arc], [R1, [...arc].reverse()]] as [XY[], XY[]][]) {
        for (let k = 0; k < seq.length; k++) {
          const z = zt(seq[k][0])
          if (seq[k][1] < z) { list.push(seq[k]); continue }
          const q = seq[k - 1]; list.push([q[0] + ((z - q[1]) / (seq[k][1] - q[1])) * (seq[k][0] - q[0]), z]); break
        }
      }
      const topL = profile(st).filter(([s]) => s < L1[L1.length - 1][0] - 1e-6), topR = profile(st).filter(([s]) => s > R1[R1.length - 1][0] + 1e-6)
      const A: XY[] = [[-PP, 0], ...left, ...L1, ...topL.slice(1).reverse(), [-PP, st[0][2]]]
      const B: XY[] = [[L + PP, 0], [L + PP, st[st.length - 1][2]], ...topR.slice(0, -1).reverse(), ...[...R1].reverse(), ...right]
      rings = [A, B]
    }
    for (const r of rings) {
      region(stone, w, [r], PP)
      // the ledge on top, the steps' ends and the sides at the ring; the corners are closed by the next face
      sides(stone, w, r, 0, r, PP, false, (q, t) => (q[1] < 1e-6 && t[1] < 1e-6) || (q[0] === t[0] && (Math.abs(q[0] + PP) < 1e-6 || Math.abs(q[0] - L - PP) < 1e-6 || (gate !== null && Math.abs(Math.abs(q[0] - gate.c) - gate.a.hw) < 1e-6))))
    }
    if (detail) {
      // the fieldstones: rows of irregular, rounded boulders standing out of the mortar
      let seed = 7 + Math.round(L * 10) + (w === S ? 1 : w === N ? 2 : 3)
      const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647 }
      const { u } = along(...w)
      const boulder = (x0: number, x1: number, z0: number, z1: number) => {
        const cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, a = (x1 - x0) / 2 - 0.03, b = (z1 - z0) / 2 - 0.03
        const lim = (t: number) => Math.max(-0.92, Math.min(0.92, 1.12 * t))
        const rim = Array.from({ length: 8 }, (_, k) => { const t = ((k + 0.5) / 8) * 2 * Math.PI, j = 0.9 + rnd() * 0.18; return [cx + a * j * lim(Math.cos(t)), cz + b * j * lim(Math.sin(t))] as XY })
        const hh = 0.06 + rnd() * 0.05, top = rim.map(([q, r]) => [cx + (q - cx) * 0.7, cz + (r - cz) * 0.7] as XY)
        const V = (q: XY, o: number) => P(q[0], q[1], PP + o)
        for (let k = 0; k < 8; k++) {
          const m = (k + 1) % 8, dx = (rim[k][0] + rim[m][0]) / 2 - cx, dz = (rim[k][1] + rim[m][1]) / 2 - cz
          face(stone, [V(rim[k], 0), V(rim[m], 0), V(top[m], hh), V(top[k], hh)], [u[0] * dx + n[0] * 0.3, u[1] * dx + n[1] * 0.3, dz])
        }
        face(stone, top.map((q) => V(q, hh)), [n[0], n[1], 0])
      }
      const row = (a: number, b: number, z0: number, z1: number) => {
        const m = Math.max(1, Math.round((b - a) / 0.52))
        if (b - a < 0.2) return
        const ws = Array.from({ length: m }, () => 0.55 + rnd() * 0.9), sum = ws.reduce((x, y) => x + y, 0)
        let q = a
        for (const x of ws) { const e = q + (x / sum) * (b - a), d = (rnd() - 0.5) * 0.06; boulder(q, e, z0 + Math.max(0, d), z1 + Math.min(0, d)); q = e }
      }
      st.forEach(([a0, b0, zTop], i) => {
        const a = i === 0 ? -PP : a0, b = i === st.length - 1 ? L + PP : b0
        for (let hi = zTop - 0.02; hi > Math.max(gz - 0.1, 0.05);) {
          let lo = hi - (0.36 + rnd() * 0.14)
          if (lo < 0.1) lo = 0.01
          // keep clear of the ring and the opening
          let d = -1
          if (gate) {
            const { a: g, outer } = gate, FOOT = g.spr
            d = hi <= FOOT + 0.1 ? g.hw : g.rhw
            if (hi > FOOT && hi <= FOOT + 0.1) hi = FOOT
            else if (hi > FOOT && lo < FOOT) lo = FOOT
            else if (lo > FOOT) d = Math.max(...outer.filter((q) => q[1] >= lo - 0.3).map((q) => Math.abs(q[0] - gate.c)))
            row(a, Math.min(b, gate.c - d), lo, hi)
            row(Math.max(a, gate.c + d), b, lo, hi)
          } else row(a, b, lo, hi)
          hi = lo
        }
      })
    }
  }

  // ---------------------------------------------------------------- the rings round the passage
  for (const w of [S, N]) {
    const { c, a, outer, inner } = ringOf(w)
    const { P } = along(...w), FOOT = a.spr
    const o = 0.08, hood = 0.14
    const mid = pointed(c, a.rhw - hood, a.spr, a.rrise - hood, seg, a.rsag), out2 = outer.slice(2)
    const foot = (pts: XY[]) => [[pts[0][0], FOOT] as XY, ...pts, [pts[pts.length - 1][0], FOOT] as XY]
    const band = (p: Part, q: XY[], r: XY[], d: number, d0: number) => {
      const A = foot(q), B = foot(r) // outer, inner; right foot, over, left foot
      const { n, u } = along(...w)
      for (let k = 0; k + 1 < A.length; k++) {
        if (Math.hypot(A[k][0] - A[k + 1][0], A[k][1] - A[k + 1][1]) < 1e-6) continue
        face(p, [P(...A[k], d), P(...A[k + 1], d), P(...B[k + 1], d), P(...B[k], d)], [n[0], n[1], 0])
        for (const [C, g] of [[A, 1], [B, -1]] as [XY[], number][]) {
          const ds = (C[k + 1][0] - C[k][0]) * g, dz = (C[k + 1][1] - C[k][1]) * g
          face(p, [P(...C[k], d0), P(...C[k + 1], d0), P(...C[k + 1], d), P(...C[k], d)], [u[0] * dz, u[1] * dz, -ds])
        }
      }
      for (const k of [0, A.length - 1]) face(p, [P(...A[k], d0), P(...B[k], d0), P(...B[k], d), P(...A[k], d)], [0, 0, -1])
    }
    // the ring's broad order of upright bricks, and the thin header course round it a little prouder
    if (detail) { band(tile, mid, inner, o, 0); band(brick, out2, mid, 0.14, 0) } else band(tile, out2, inner, o, 0)
  }

  // ---------------------------------------------------------------- passage
  // An arch at either end and a wider, flat-ceilinged chamber between them.
  {
    const yS = -2.6, yN = 3.4, CW = 2.45, CZ = 3.5
    const tunnel = (a: typeof ARCH.S, y0: number, y1: number, p: Part, o0: number, o1: number) => {
      const arc = [[XC + a.hw, 0] as XY, ...pointed(XC, a.hw, a.spr, a.rise, seg, a.sag), [XC - a.hw, 0] as XY]
      for (let k = 0; k + 1 < arc.length; k++) {
        const [q, r] = [arc[k], arc[k + 1]]
        // the jambs reach out through the plinth to its face
        const jamb = Math.min(q[1], r[1]) === 0 ? 1 : 0, s0 = y0 - o0 * jamb, s1 = y1 + o1 * jamb
        face(p, [[q[0], s0, q[1]], [r[0], s0, r[1]], [r[0], s1, r[1]], [q[0], s1, q[1]]], [-(r[1] - q[1]), 0, r[0] - q[0]])
      }
    }
    tunnel(ARCH.S, Y0, yS, dark, 0.06, 0)
    tunnel(ARCH.N, yN, Y1, dark, 0, 0.06)
    // the chamber's two end walls, sides and ceiling
    const room = (w: Wall, a: typeof ARCH.S, c: number, L: number) => {
      const hole = [[c - a.hw, 0] as XY, [c + a.hw, 0] as XY, ...pointed(c, a.hw, a.spr, a.rise, seg, a.sag)]
      const arc = hole.slice(2).reverse()
      region(brick, w, [[[0, 0], [c - a.hw, 0], ...arc, [c + a.hw, 0], [L, 0], [L, CZ], [0, CZ]]])
    }
    const xa = XC - CW, xb = XC + CW
    room([[xb, yS], [xa, yS]], ARCH.S, CW, 2 * CW) // faces north
    room([[xa, yN], [xb, yN]], ARCH.N, CW, 2 * CW) // faces south
    face(dark, [[xa, yS, 0], [xa, yN, 0], [xa, yN, CZ], [xa, yS, CZ]], [1, 0, 0])
    face(dark, [[xb, yS, 0], [xb, yN, 0], [xb, yN, CZ], [xb, yS, CZ]], [-1, 0, 0])
    face(stone, [[xa, yS, CZ], [xb, yS, CZ], [xb, yN, CZ], [xa, yN, CZ]], [0, 0, -1])
  }

  // ---------------------------------------------------------------- field face (south)
  {
    // the blind niches by the arch, their heads corbelled out in steps
    const niche = (c: number, hw: number, z0: number, zs: number, z1: number): Cut => {
      const steps = detail ? 7 : 4, right: XY[] = []
      for (let k = 0; k < steps; k++) {
        const hh = hw - ((hw - 0.07) * k) / (steps - 1)
        right.push([c + hh, zs + ((z1 - zs) * k) / steps], [c + hh, zs + ((z1 - zs) * (k + 1)) / steps])
      }
      const ring: XY[] = [[c - hw, z0], [c + hw, z0], ...right, ...[...right].reverse().map(([q, z]) => [2 * c - q, z] as XY)]
      return blind(S, ring, 0.16, ochre)
    }
    const WX = [-3.75, -2.44, -0.03, 2.42, 3.77] // the small windows
    const slits = [-3.55, -2.59, 2.54, 3.47].map((x) => slit(S, sS(x), 0.075, 5.28, 6.1))
    // the blind lancet groups, 2-3-2 lights, two small gabled heads to each
    const groups: [number, number, number][] = [[-4.09, -2.4, 2], [-1.06, 1.34, 3], [2.76, 4.21, 2]]
    const z0 = 8.62, zv = 10.25, za = 10.63, d = 0.16
    const lancets = groups.map(([xa, xb, lights]): Cut => {
      const m = lights * 2, pitch = (xb - xa) / m, a = sS(xa), b = sS(xb)
      const zig: XY[] = []
      for (let k = m; k > 0; k--) zig.push([a + k * pitch, zv], [a + (k - 0.5) * pitch, za])
      const ring: XY[] = [[a, z0], [b, z0], ...zig, [a, zv]]
      return blind(S, ring, d, ochre, () => {
        for (let k = 1; k < m; k++) {
          const s = a + k * pitch
          if (k % 2 === 0) slabOn(tile, ...S, s - 0.055, s + 0.055, z0, zv + 0.08, 0.0, -d, true, true, false) // the thin shafts
          else if (detail) slabOn(tile, ...S, s - 0.055, s + 0.055, zv - 0.16, zv + 0.08, 0.02, -d, true, true, false) // little pendants between the heads
        }
        if (detail) for (let k = 0; k < m; k++) {
          // the moulded bricks of each head
          const s0 = a + k * pitch, sm = s0 + pitch / 2, s1 = s0 + pitch, t = 0.11
          panel(tile, S, [[s0, zv], [sm, za], [s1, zv], [s1, zv + t], [sm, za + t], [s0, zv + t]], 0.06)
        }
      })
    })
    const small = WX.map((x) => window(S, sS(x), 0.23, 10.82, 11.42, 0.07, 1, 1, 0.3))
    wall(S, LX, [
      [0, 4.8, brick, [niche(sS(-3.0), 0.64, 2.03, 3.23, 4.2), niche(sS(3.15), 0.67, 1.9, 3.28, 4.17)]],
      [4.8, 7.8, brick, slits],
      [7.8, 10.75, brick, lancets],
      [10.75, 11.85, brick, small],
      [11.85, EAVE, ochre, []],
    ], lowest(S, LX, 4.8))
    // the double sawtooth frieze ("German band"), a plain course between and a ledge over it
    const n = detail ? 52 : 26
    const { P, n: nn, u } = along(...S)
    for (const [za0, zb] of detail ? [[7.78, 7.94], [8.04, 8.2]] : [[7.78, 8.2]]) {
      for (let k = 0; k < n; k++) {
        const s0 = (k / n) * LX, s1 = ((k + 1) / n) * LX, sm = (s0 + s1) / 2, t = 0.11
        face(brick, [P(s0, za0, 0), P(s1, za0, 0), P(sm, za0, t)], [0, 0, -1])
        face(brick, [P(s0, zb, 0), P(sm, zb, t), P(s1, zb, 0)], [0, 0, 1])
        face(brick, [P(s0, za0, 0), P(sm, za0, t), P(sm, zb, t), P(s0, zb, 0)], [nn[0] - u[0], nn[1] - u[1], 0])
        face(dark, [P(sm, za0, t), P(s1, za0, 0), P(s1, zb, 0), P(sm, zb, t)], [nn[0] + u[0], nn[1] + u[1], 0])
      }
    }
    if (detail) slabOn(brick, ...S, 0, LX, 7.94, 8.04, 0.11)
    slabOn(brick, ...S, 0, LX, 8.2, 8.31, 0.12)
    // flat brick arches over the small windows
    if (detail) for (const x of WX) hoodOn(tile, S, sS(x), 0.23, 11.42, 0.07, 0.15)
  }

  /** A shallow brick arch standing 6 cm proud over a segmental head. */
  function hoodOn(p: Part, w: Wall, c: number, hw: number, z1: number, rise: number, t: number, o0 = 0) {
    const lo = segR(c, hw + 0.02, 0, z1 + 0.02, rise, 6).slice(2), hi = segR(c, hw + 0.1, 0, z1 + 0.02 + t, rise + 0.02, 6).slice(2)
    panel(p, w, [...[...lo].reverse(), ...hi], o0 + 0.06, o0)
  }

  // ---------------------------------------------------------------- town face (north)
  {
    const C = [2.58, 0.72, -1.14, -2.95].map(sN), hw = 0.645, D = 0.2, zb = 4.85, zs = 9.5, rise = 0.78
    const recess = C.map((c): Cut => {
      const ring = pointedR(c, hw, zb, zs, rise, detail ? 7 : 4)
      return { ring, make: () => {
        sides(dark, N, ring, 0, ring, -D, true)
        const wins = [window(N, c, 0.31, 5.03, 6.82, 0.1, 1, 3, 0.14, -D), window(N, c, 0.31, 8.27, 9.4, 0.1, 1, 2, 0.14, -D)]
        region(ochre, N, [ring, ...wins.map((q) => q.ring)], -D)
        for (const q of wins) q.make()
        if (detail) {
          // the ring of headers round the recess's head, and the brick arches over its windows
          const o = pointed(c, hw + 0.17, zs, rise + 0.17, 7), i = pointed(c, hw, zs, rise, 7)
          panel(tile, N, [...o, ...[...i].reverse()], 0.06)
          hoodOn(brick, N, c, 0.31, 6.82, 0.1, 0.17, -D)
          hoodOn(brick, N, c, 0.31, 9.4, 0.1, 0.17, -D)
          panel(brick, N, rectR(c - hw - 0.06, c + hw + 0.06, zb - 0.12, zb), 0.06)
        }
      } }
    })
    const top = C.map((c) => window(N, c, 0.3, 11.05, 11.98, 0.1, 1, 1, 0.14, 0, ochre))
    // putlog holes in the western part of the face
    const holes = (zz: [number, number][]) => detail ? zz.map(([x, z]) => slit(N, sN(x), 0.075, z - 0.075, z + 0.075, 0.2)) : []
    wall(N, LX, [
      [0, 4.7, brick, holes([[-5.2, 3.2], [-4.2, 3.2]])],
      [4.7, 10.65, brick, [...recess, ...holes([[-5.2, 5.0], [-4.2, 5.0], [-4.2, 6.7], [-5.2, 8.38], [-4.2, 8.38], [-5.2, 10.4]])]],
      [10.65, EAVE, ochre, top],
    ], lowest(N, LX, 4.7))
  }

  // ---------------------------------------------------------------- east face
  {
    // the tall pointed window in its ring of paler brick
    const c = 6.0, hw = 0.5, z0 = 4.18, zs = 6.58, rise = 0.72, sq = detail ? 7 : 4
    const tall: Cut = { ring: pointedR(c, hw, z0, zs, rise, sq), make: () => {
      const ring = pointedR(c, hw, z0, zs, rise, sq), d = 0.35
      sides(ochre, E, ring, 0, ring, -d, true)
      region(dark, E, [ring], -d)
      const f = 0.07
      if (!detail) region(win, E, [pointedR(c, hw - f, z0 + f, zs, rise - f, sq)], -d + 0.06)
      else {
        const arc = pointed(c, hw - f, zs, rise - f, sq), g = 0.03
        for (const sgn of [1, -1]) {
          for (const [lo, hi] of [[z0 + f, 4.93], [4.98, 5.65], [5.77, 6.16], [6.21, zs]]) region(win, E, [rectR(Math.min(c + sgn * g, c + sgn * (hw - f)), Math.max(c + sgn * g, c + sgn * (hw - f)), lo, hi)], -d + 0.06)
          const side = arc.slice(0, sq + 1).map(([s, z]) => [c + sgn * (s - c), z] as XY).filter(([s]) => Math.abs(s - c) > g)
          const zTop = arc[sq][1] - 0.04
          region(win, E, [[[c + sgn * g, zs + 0.05], ...side.map(([s, z]) => [s, Math.max(z, zs + 0.05)] as XY), [c + sgn * g, zTop]]], -d + 0.06)
        }
        const o = pointed(c, hw + 0.33, zs, rise + 0.33, sq), i = pointed(c, hw, zs, rise, sq)
        panel(ochre, E, [...o, ...[...i].reverse()], 0.06)
        for (const g2 of [-1, 1]) panel(ochre, E, rectR(Math.min(c + g2 * hw, c + g2 * (hw + 0.2)), Math.max(c + g2 * hw, c + g2 * (hw + 0.2)), 5.3, zs), 0.06)
        grille(c, hw + 0.08, z0 + 0.05, 5.27)
      }
    } }
    /** A window guard: two rails on upright bars, standing off the wall. */
    function grille(cc: number, hh: number, a: number, b: number) {
      const bar = (s0: number, s1: number, q: number, r: number) => slabOn(dark, ...E, s0, s1, q, r, 0.2, 0.14)
      bar(cc - hh, cc + hh, a, a + 0.06); bar(cc - hh, cc + hh, b - 0.06, b)
      const k = Math.round((2 * hh) / 0.18)
      for (let i = 0; i <= k; i++) { const s = cc - hh + 0.025 + (i / k) * (2 * hh - 0.05); bar(s - 0.025, s + 0.025, a + 0.06, b - 0.06) }
      for (const s of [cc - hh, cc + hh - 0.06]) for (const z of [a, b - 0.06]) slabOn(dark, ...E, s, s + 0.06, z, z + 0.06, 0.14, 0)
    }
    const mid = window(E, 6.06, 0.45, 8.47, 9.7, 0.14, 2, 3, 0.3), upA = window(E, 4.52, 0.44, 11.05, 12.02, 0.13, 1, 1, 0.3), upB = window(E, 7.0, 0.45, 10.72, 12.0, 0.13, 2, 3, 0.3)
    // the two shallow blind panels by the field corner: the upper closed by little corbels, the lower by stepped courses
    const s0 = 0.78, s1 = 2.3, w3 = (s1 - s0 - 0.36) / 3
    const upRing: XY[] = [[s0, 9.1], [s1, 9.1], [s1, 10.64]]
    for (let k = 2; k > 0; k--) { const q = s0 + k * w3 + (k - 1) * 0.18; upRing.push([q + 0.18, 10.64], [q + 0.18, 10.33], [q, 10.33], [q, 10.64]) }
    upRing.push([s0, 10.64])
    const upper = blind(E, upRing, 0.14, brick)
    const lower = blind(E, rectR(1.02, 2.03, 2.65, 7.42), 0.14, brick, () => {
      if (detail) for (const [z, o] of [[7.23, -0.02], [7.02, -0.07]]) slabOn(ochre, ...E, 1.02, 2.03, z, z + 0.11, o, -0.14, true, true, false)
    })
    const hole = (s: number, z: number) => detail ? [slit(E, s, 0.075, z - 0.075, z + 0.075, 0.2)] : []
    wall(E, LY, [
      [0, 7.7, brick, [tall, lower, ...hole(0.5, 6.7), ...hole(7.5, 6.95)]],
      [7.7, 10.68, brick, [mid, upper, ...hole(0.45, 9.05)]],
      [10.68, 12.1, brick, [upA, upB]],
      [12.1, EAVE, ochre, []],
    ], lowest(E, LY, 7.7))
    if (detail) {
      hoodOn(ochre, E, 6.06, 0.45, 9.7, 0.14, 0.2)
      hoodOn(ochre, E, 4.52, 0.44, 12.02, 0.13, 0.2)
      hoodOn(ochre, E, 7.0, 0.45, 12.0, 0.13, 0.2)
      grille(7.0, 0.51, 10.77, 11.3)
    }
    // the dark boarded hatches right under the eaves
    for (const s of [1.33, 7.98]) slabOn(dark, ...E, s - 0.3, s + 0.3, 12.1, EAVE, 0.1)
  }

  // ---------------------------------------------------------------- west face
  {
    const holes = detail ? [0.9, 2.7, 5.5].map((s) => slit(W, s, 0.075, 10.15, 10.3, 0.2)) : []
    wall(W, LY, [[0, 9.9, brick, []], [9.9, 11.5, brick, holes], [11.5, EAVE, ochre, []]], lowest(W, LY, 9.9))
    slabOn(dark, ...W, 1.35, 1.95, 12.1, EAVE, 0.1)
  }

  // ---------------------------------------------------------------- roof
  {
    const ring = (d: number): XY[] => [[X0 - d, Y0 - d], [X1 + d, Y0 - d], [X1 + d, Y1 + d], [X0 - d, Y1 + d]]
    const v = (q: XY, z: number): V3 => [q[0], q[1], z]
    const ridge: XY[] = [[-RIDGE_HL, 0], [RIDGE_HL, 0], [RIDGE_HL, 0], [-RIDGE_HL, 0]]
    const lv = CURVE.map(([f, z]) => {
      const x = X1 + OVER - f * (X1 + OVER - RIDGE_HL), y = (Y1 + OVER) * (1 - f)
      return { r: [[-x, -y], [x, -y], [x, y], [-x, y]] as XY[], z }
    })
    const wallR = ring(0), edge = lv[0].r, gut = ring(OVER + GUTTER), ze = EAVE + FASCIA, zg = ze - 0.04
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4
      const on: V3 = [[0, -1, 0], [1, 0, 0], [0, 1, 0], [-1, 0, 0]][i] as V3
      // soffit, then the gutter that runs right round (its front, its underside, its top under the tiles' edge)
      face(dark, [v(wallR[i], EAVE), v(wallR[j], EAVE), v(gut[j], EAVE), v(gut[i], EAVE)], [0, 0, -1])
      face(dark, [v(gut[i], EAVE), v(gut[j], EAVE), v(gut[j], zg), v(gut[i], zg)], on)
      face(dark, [v(edge[i], zg), v(edge[j], zg), v(gut[j], zg), v(gut[i], zg)], [0, 0, 1])
      face(tile, [v(edge[i], zg), v(edge[j], zg), v(edge[j], ze), v(edge[i], ze)], on)
      for (let k = 0; k + 1 < lv.length; k++) face(tile, [v(lv[k].r[i], lv[k].z), v(lv[k].r[j], lv[k].z), v(lv[k + 1].r[j], lv[k + 1].z), v(lv[k + 1].r[i], lv[k + 1].z)], [on[0], on[1], 1])
      const T = lv[lv.length - 1]
      const same = ridge[i][0] === ridge[j][0]
      face(tile, same ? [v(T.r[i], T.z), v(T.r[j], T.z), v(ridge[i], RIDGE)] : [v(T.r[i], T.z), v(T.r[j], T.z), v(ridge[j], RIDGE), v(ridge[i], RIDGE)], [on[0], on[1], 1])
    }
    if (detail) {
      // the rafters' feet under the eaves
      for (const [w, L] of [[S, LX], [E, LY], [N, LX], [W, LY]] as [Wall, number][]) {
        const n = Math.round(L / 0.93)
        for (let k = 0; k < n; k++) {
          const s = ((k + 0.5) / n) * L
          if ((w === E && (Math.abs(s - 1.33) < 0.4 || Math.abs(s - 7.98) < 0.4)) || (w === W && Math.abs(s - 1.65) < 0.4)) continue
          slabOn(dark, ...w, s - 0.07, s + 0.07, EAVE - 0.16, EAVE, OVER + 0.04, 0, false)
        }
      }
      // ridge and hip rolls
      const roll = (a: V3, b: V3, skirt = 2) => {
        const d = 0.12
        const ab: V3 = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...ab)
        const t: V3 = [ab[0] / L, ab[1] / L, ab[2] / L]
        let sx = -t[1], sy = t[0]; const sl = Math.hypot(sx, sy) || 1; sx /= sl; sy /= sl
        const up: V3 = [-t[2] * sy, t[2] * sx, t[0] * sy - t[1] * sx]
        const P = (p: V3, ks: number, ku: number): V3 => [p[0] + sx * ks * d + up[0] * ku * d, p[1] + sy * ks * d + up[1] * ku * d, p[2] + up[2] * ku * d - 0.02]
        const prof: [number, number][] = [[-1.15, -skirt], [-0.7, 0.9], [0, 1.3], [0.7, 0.9], [1.15, -skirt]]
        const sgn = up[2] < 0 ? -1 : 1
        for (let k = 0; k + 1 < prof.length; k++) {
          const [p0, u0] = prof[k], [p1, u1] = prof[k + 1]
          face(tile, [P(a, p0, u0 * sgn), P(a, p1, u1 * sgn), P(b, p1, u1 * sgn), P(b, p0, u0 * sgn)], [sx * (p0 + p1) / 2 + up[0] * sgn, sy * (p0 + p1) / 2 + up[1] * sgn, up[2] * sgn])
        }
        for (const [q, g] of [[a, -1], [b, 1]] as [V3, number][]) face(tile, prof.map(([p, q2]) => P(q, p, q2 * sgn)), [t[0] * g, t[1] * g, t[2] * g])
      }
      roll([-RIDGE_HL - 0.1, 0, RIDGE], [RIDGE_HL + 0.1, 0, RIDGE])
      for (let i = 0; i < 4; i++) {
        for (let k = 0; k + 1 < lv.length; k++) roll(v(lv[k].r[i], lv[k].z), v(lv[k + 1].r[i], lv[k + 1].z), k === 0 ? 0.7 : 1.5)
        roll(v(lv[lv.length - 1].r[i], lv[lv.length - 1].z), v(ridge[i], RIDGE))
      }
      // the little vent pipe low on the field slope
      slabOn(dark, [-3.8, -4.1], [-3.6, -4.1], 0, 0.2, 13.4, 14.45, 0, -0.2, true, false, true)
      // downpipes, bent in from the gutter's corner: at the field face's and the town face's east ends
      for (const [y, g, end] of [[Y0, -1, 0.2], [Y1, 1, 0.0]]) {
        const a = X1 - 0.35, k = g < 0 ? 8.6 : 2.3
        pipe(dark, [[X1 + 0.5, y + g * 0.62, EAVE + 0.02], [X1 + 0.42, y + g * 0.5, EAVE - 0.25], [a, y + g * 0.14, EAVE - 0.8], [a, y + g * 0.14, k], [a, y + g * 0.25, k - 0.25], [a, y + g * 0.25, end]], 0.065)
      }
    }
  }

  return [
    { part: brick, material: finish('kuhtor-brick', 0xab6b52) },
    { part: ochre, material: finish('kuhtor-ochre-brick', 0xb27e62) },
    { part: tile, material: finish('kuhtor-tile', 0xbd6448) },
    { part: stone, material: finish('kuhtor-fieldstone', 0x948b7e) },
    { part: dark, material: finish('kuhtor-shadow', 0x6e4537) },
    { part: win, material: PALETTE.window },
  ]
}

/** A hexagonal pipe along a path. */
function pipe(p: Part, path: V3[], r: number) {
  const ringAt = (q: V3): V3[] => Array.from({ length: 6 }, (_, k) => { const t = (k / 6) * 2 * Math.PI; return [q[0] + r * Math.cos(t), q[1] + r * Math.sin(t), q[2]] })
  for (let i = 0; i + 1 < path.length; i++) {
    const A = ringAt(path[i]), B = ringAt(path[i + 1])
    for (let k = 0; k < 6; k++) { const m = (k + 1) % 6, t = ((k + 0.5) / 6) * 2 * Math.PI; face(p, [A[k], A[m], B[m], B[k]], [Math.cos(t), Math.sin(t), 0]) }
  }
  face(p, ringAt(path[0]), [0, 0, 1]); face(p, ringAt(path[path.length - 1]), [0, 0, -1])
}

await saveLods('rostock-kuhtor', 'Kuhtor', build(false), build(true), {
  frame: 'x east-ish (compass 79.7), y north-ish (compass 349.7), z up; metres; bearing 349.7; origin on the ground at the anchor',
  anchor: [54.08672, 12.143661],
  bearing: 349.7,
})
