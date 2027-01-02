/**
 * Westfalentower, Dortmund (2010): a 22-storey office tower in pale stone
 * beside the B 1, with the Forum (six storeys), the Atrium (four storeys) and
 * the entrance hall that joins them. Low and detail models.
 *
 * Frame while drawing: x across the tower (east), y along it (north), z up,
 * metres; bearing 347, from the edges of way/52566139. Origin 7.4965042 E
 * 51.50285 N. Heights in the code are over the plaza (119.5 m above sea level);
 * y = 0 is 117.0 m, 2.5 m lower, since the ground falls to the west.
 *
 * One model: OSM draws one outline round all of it, and the hall, its porch
 * roofs and two low links meet the three blocks above ground.
 *
 * Sources
 *  - OpenStreetMap, ODbL: way/1435982834 (outline), parts way/52566139,
 *    53102392, 53748409, 53748410, 504370276, 504370277, 504370278.
 *  - Geobasis NRW, dl-de/zero-2-0: surface and terrain model (1 m), true
 *    orthophoto, LoD2. https://www.opengeodata.nrw.de/produkte/geobasis/
 *  - German Wikipedia, "Westfalentower": 86 m, 22 storeys, completed in 2010.
 *    https://de.wikipedia.org/wiki/Westfalentower
 *  - Wikimedia Commons photos:
 *  - Dortmund Westfalentower im Bau.jpg — A.Savin, CC BY-SA 3.0, 2009-09-28
 *    https://commons.wikimedia.org/wiki/File:Dortmund_Westfalentower_im_Bau.jpg
 *  - Dortmund Westfalentower Westfalendamm.jpg — Lucas Kaufmann, CC BY-SA 4.0, 2015-09-10
 *    https://commons.wikimedia.org/wiki/File:Dortmund_Westfalentower_Westfalendamm.jpg
 *  - Haltestelle Voßkuhle (3).JPG — Joehawkins, CC BY-SA 4.0, 2016-05-10
 *    https://commons.wikimedia.org/wiki/File:Haltestelle_Vo%C3%9Fkuhle_(3).JPG
 *  - Haltestelle Voßkuhle (4).JPG — Joehawkins, CC BY-SA 4.0, 2016-05-10
 *    https://commons.wikimedia.org/wiki/File:Haltestelle_Vo%C3%9Fkuhle_(4).JPG
 *  - Sat.1 Landesstudio NRW Dortmund.jpg — Lucas Kaufmann, CC BY-SA 4.0, 2015-09-10
 *    https://commons.wikimedia.org/wiki/File:Sat.1_Landesstudio_NRW_Dortmund.jpg
 *  - Westfalen Tower Dortmund.jpg — Lucas Kaufmann, CC BY-SA 4.0, 2015-09-10
 *    https://commons.wikimedia.org/wiki/File:Westfalen_Tower_Dortmund.jpg
 *  - Westfalendamm B1, Blick in Richtung Dortmunder Innenstadt.JPG — Joehawkins, CC BY-SA 4.0, 2016-05-10
 *    https://commons.wikimedia.org/wiki/File:Westfalendamm_B1,_Blick_in_Richtung_Dortmunder_Innenstadt.JPG
 *  - Westfalentower 2013.png — DerComputerChecker, CC BY-SA 3.0 de, 2013-05-29
 *    https://commons.wikimedia.org/wiki/File:Westfalentower_2013.png
 *  - Westfalentower Dortmund Westfalendamm.jpg — Lucas Kaufmann, CC BY-SA 4.0, 2015-09-10
 *    https://commons.wikimedia.org/wiki/File:Westfalentower_Dortmund_Westfalendamm.jpg
 *  - Westfalentower Voßkuhle.JPG — Joehawkins, CC BY-SA 4.0, 2016-05-10
 *    https://commons.wikimedia.org/wiki/File:Westfalentower_Vo%C3%9Fkuhle.JPG
 *  - Westfalentower072017 1.jpg — Eurext, CC BY-SA 4.0, 2017-07-17
 *    https://commons.wikimedia.org/wiki/File:Westfalentower072017_1.jpg
 *  - Westfalentower072017 2.jpg — Eurext, CC BY-SA 4.0, 2017-07-17
 *    https://commons.wikimedia.org/wiki/File:Westfalentower072017_2.jpg
 *
 * Measured
 *  - Surface model over the plaza: tower roof 78.3 behind the parapet, plant
 *    block 82.7, lift room 86.1 m (the published 86 m), Forum 22.3, Atrium
 *    15.35, hall 8.2, links 4.8, south wing 4.85 m. Plans from OSM; plant,
 *    coolers and ducts from the orthophoto.
 *  - Parapet 81.6 m: 1.2 storeys over the top windows in the photos.
 * Counted from photos: 20 rows of windows over openings two storeys high (22 in
 *    all); east front 9 bays, slot, 3 bays; north and south fronts 3, slot, 3;
 *    west front 3, slot, 9 (one hazy photo from 2013); Forum 4 rows, 8 bays
 *    east and 5 south; Atrium 2 rows, 12 bays north.
 * Estimated: storey height 3.49 m (from the rows), bays of the Forum's north,
 *    south-west and west fronts and of the Atrium's other fronts and court,
 *    continued in the same pitch; columns and glazing of hall, porches and
 *    links; the vestibules.
 * Simplified in low: one band of glass to three bays in each storey instead of
 *    single windows, slots 0.5 m deep instead of 1 m, no canopy rods.
 * Not seen in any photo: the south wing of the Forum, kept plain.
 * Left out: fine joints of the stone, posters behind the ground-floor glass,
 *    railings and planting.
 * Left out too: the COMMERZBANK sign (only in photos of 10 May 2016) and the two
 *    free-standing car-park vents south of the tower.
 *
 * Night: windows glow by the material's own rule. No night photo was found, so
 *    nothing is floodlit.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { at, bar, block, box, face, flat, grow, panel, poly, roofed, type Face, type Rect, type XY } from './dortmund-opernhaus'
import { writeFileSync } from 'node:fs'

const ID = 'dortmund-westfalentower'
/** Heights below are over the plaza, 119.5 m above sea level; y = 0 is 117.0 m. */
const G = 2.5
const h = (z: number) => z + G

// ===== Measures shared by all fronts =========================================
/** Storey height, and the head of the tall openings that tie the two lowest storeys together. */
const STOREY = 3.49, BASE = 7.6
/** Bay pitch, width and height of the two-light windows. */
const PITCH = 2.72, WW = 1.8, WH = 1.9
const headOf = (k: number) => BASE + STOREY * k

type Bay = { s: number; low?: boolean }
const bays = (n: number, from: number, pitch = PITCH): Bay[] => Array.from({ length: n }, (_: unknown, i: number): Bay => ({ s: from + i * pitch }))
/** n bays spread evenly over a front of length L with `m` left at both ends. */
const spread = (n: number, L: number, m: number): Bay[] => bays(n, m, n > 1 ? (L - 2 * m - WW) / (n - 1) : 0)

export function build(detail: boolean) {
  const stone = new Part(), dark = new Part(), win = new Part(), roof = new Part(), blue = new Part()
  const DEEP = -0.28

  /** A window in an opening: two lights either side of a mullion, all set back, over a metal sill; with the jambs and the head. */
  function lights(F: Face, r: Rect, sill: boolean, jambs = true) {
    const { P, t } = F, z0 = sill ? r.z0 + 0.12 : r.z0, m = (r.s0 + r.s1) / 2, w = 0.07
    panel(win, F, { ...r, s1: m - w, z0 }, DEEP); panel(dark, F, { s0: m - w, s1: m + w, z0, z1: r.z1 }, DEEP); panel(win, F, { ...r, s0: m + w, z0 }, DEEP)
    if (sill) { // the sill fills the foot of the opening, flush with the stone
      panel(dark, F, { ...r, z1: z0 }, 0)
      poly(dark, [P(r.s0, z0, DEEP), P(r.s1, z0, DEEP), P(r.s1, z0, 0), P(r.s0, z0, 0)], [0, 0, 1])
    }
    if (jambs) for (const [s, k] of [[r.s0, 1], [r.s1, -1]]) poly(stone, [P(s, z0, DEEP), P(s, z0, 0), P(s, r.z1, 0), P(s, r.z1, DEEP)], [t[0] * k, t[1] * k, 0])
  }
  const lintel = (F: Face, r: Rect) => poly(stone, [F.P(r.s0, r.z1, DEEP), F.P(r.s1, r.z1, DEEP), F.P(r.s1, r.z1, 0), F.P(r.s0, r.z1, 0)], [0, 0, -1])
  /** A stone front from s0 to s1 with windows in `rows` storeys over the tall base openings. */
  function front(F: Face, s0: number, s1: number, top: number, list: Bay[], rows: number, base = true, foot = 0.3) {
    const holes: Rect[] = []
    for (const b of list) for (let k = 1; k <= rows; k++) holes.push({ s0: b.s, s1: b.s + WW, z0: h(headOf(k) - WH), z1: h(headOf(k)) })
    const tall: Rect[] = base ? list.map((b: Bay): Rect => ({ s0: b.s, s1: b.s + WW, z0: h(b.low ? BASE - 1.95 : foot), z1: h(BASE) })) : []
    if (!detail) {
      panel(stone, F, { s0, s1, z0: 0, z1: h(top) }, 0)
      // one band of glass to three bays: single windows shimmer at the size this model is seen at
      for (let i = 0; i < list.length; i += 3) for (let k = 1; k <= rows; k++) panel(win, F, { s0: list[i].s, s1: list[Math.min(i + 2, list.length - 1)].s + WW, z0: h(headOf(k) - 1.6), z1: h(headOf(k)) }, 0.07)
      for (const r of tall) {
        panel(win, F, { ...r, z0: h(BASE - 1.95) }, 0.07)
        if (r.z0 < h(3)) { panel(dark, F, { ...r, z0: h(3.9), z1: h(BASE - 1.95) }, 0.07); panel(win, F, { ...r, z1: h(3.9) }, 0.07) }
      }
      return
    }
    // piers over the full height, and the stone over and under each window
    let s = s0
    for (const b of list) {
      panel(stone, F, { s0: s, s1: b.s, z0: 0, z1: h(top) }, 0); s = b.s + WW
      const col = [...tall, ...holes].filter((r: Rect) => r.s0 === b.s).sort((a: Rect, c: Rect) => a.z0 - c.z0)
      let z = 0
      for (const r of col) { panel(stone, F, { s0: b.s, s1: s, z0: z, z1: r.z0 }, 0); z = r.z1 }
      panel(stone, F, { s0: b.s, s1: s, z0: z, z1: h(top) }, 0)
    }
    panel(stone, F, { s0: s, s1, z0: 0, z1: h(top) }, 0)
    for (const r of [...holes, ...tall]) lintel(F, r)
    for (const r of holes) lights(F, r, true)
    for (const r of tall) {
      const open = r.z0 < h(3), z1 = h(BASE - 1.95), m = -0.12
      lights(F, { ...r, z0: z1 }, !open, !open)
      if (!open) continue
      // dark panel between the storeys, standing out over the ground-floor glass
      box(dark, F, r.s0, r.s1, h(3.9), z1, DEEP, m, 'lr')
      for (const [s, k] of [[r.s0, 1], [r.s1, -1]]) poly(stone, [F.P(s, r.z0, DEEP), F.P(s, r.z0, 0), F.P(s, r.z1, 0), F.P(s, r.z1, DEEP)], [F.t[0] * k, F.t[1] * k, 0])
      lights(F, { ...r, z1: h(3.9) }, false, false)
      poly(stone, [F.P(r.s0, r.z0, DEEP), F.P(r.s1, r.z0, DEEP), F.P(r.s1, r.z0, 0), F.P(r.s0, r.z0, 0)], [0, 0, 1])
    }
  }
  /** Dark metal coping on a closed outline, standing proud of the wall. */
  function coping(p: XY[], top: number, w = 0.45) {
    const a = grow(p, detail ? 0.07 : 0.1), b = grow(p, -w - 0.05), t = detail ? 0.16 : 0.3
    p.forEach((_: XY, i: number) => {
      const j = (i + 1) % p.length, F = face(a[i], a[j]), n: V3 = [F.n[0], F.n[1], 0]
      poly(dark, [at(a[i], h(top - t)), at(a[j], h(top - t)), at(a[j], h(top + 0.05)), at(a[i], h(top + 0.05))], n)
      poly(dark, [at(a[i], h(top + 0.05)), at(a[j], h(top + 0.05)), at(b[j], h(top + 0.05)), at(b[i], h(top + 0.05))], [0, 0, 1])
      if (detail) {
        poly(dark, [at(a[i], h(top - t)), at(a[j], h(top - t)), at(p[j], h(top - t)), at(p[i], h(top - t))], [0, 0, -1])
        poly(dark, [at(b[i], h(top - t)), at(b[j], h(top - t)), at(b[j], h(top + 0.05)), at(b[i], h(top + 0.05))], [-n[0], -n[1], 0])
        const q = grow(p, -w); poly(dark, [at(b[i], h(top - t)), at(b[j], h(top - t)), at(q[j], h(top - t)), at(q[i], h(top - t))], [0, 0, -1])
      }
    })
  }
  const W = 0.45
  /** Parapet and roof of a lower block; its fronts are drawn on their own. */
  function lid(p: XY[], top: number, level: number) {
    const q = grow(p, -W)
    p.forEach((a: XY, i: number) => {
      const j = (i + 1) % p.length, F = face(a, p[j])
      if (!detail) poly(stone, [at(q[i], h(top)), at(q[j], h(top)), at(q[j], h(level)), at(q[i], h(level))], [-F.n[0], -F.n[1], 0])
      else poly(stone, [at(q[i], h(top - 0.16)), at(q[j], h(top - 0.16)), at(q[j], h(level)), at(q[i], h(level))], [-F.n[0], -F.n[1], 0])
    })
    flat(roof, q, h(level)); coping(p, top)
  }
  const gear = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => block(p, x0, x1, y0, y1, h(z0 - 0.3), h(z1), 'b')

  // ----- tower --------------------------------------------------------------------
  {
    const X0 = 20.55, X1 = 44.25, Y0 = -5.25, Y1 = 36.05, TOP = 81.6, SLOT = 80.2, ROOF = 78.3, D = detail ? 1.0 : 0.5
    const Fs = [face([X0, Y0], [X1, Y0]), face([X1, Y0], [X1, Y1]), face([X1, Y1], [X0, Y1]), face([X0, Y1], [X0, Y0])]
    const nine = bays(9, 2.1), three = (s: number) => bays(3, s)
    // [slot from, slot to, bays]: the long fronts have nine bays south of the slot and three north of it
    const plan: [number, number, Bay[]][] = [
      [10.9, 12.8, [...three(1.85), ...three(14.65)]],
      [27.75, 29.6, [...nine, ...three(31.75)]],
      [10.9, 12.8, [...three(1.85), ...three(14.65)]],
      [11.7, 13.55, [...three(2.3), ...bays(9, 15.65)]],
    ]
    const outline: XY[] = [], tops: number[] = []
    Fs.forEach((F: Face, i: number) => {
      const [a, b, list] = plan[i], P = (s: number, d: number): XY => { const v = F.P(s, 0, d); return [v[0], v[1]] }
      outline.push(P(0, 0), P(a, 0), P(a, -D), P(b, -D), P(b, 0)); tops.push(TOP, TOP, SLOT, TOP, TOP)
      // the west front stands behind the link to the entrance hall between y = 8.4 and 22.4
      const own = list.map((x: Bay): Bay => (i === 3 && Y1 - x.s > 8 && Y1 - x.s - WW < 22.8 ? { ...x, low: true } : x))
      front(F, 0, a, TOP, own.filter((x: Bay) => x.s < a), 20)
      front(F, b, F.L, TOP, own.filter((x: Bay) => x.s > b), 20)
      // slot: glass and dark panels storey by storey, a door or glass at the foot
      for (const [s, t] of [[a, 1], [b, -1]]) poly(stone, [F.P(s, 0, -D), F.P(s, 0, 0), F.P(s, h(TOP), 0), F.P(s, h(TOP), -D)], [F.t[0] * t, F.t[1] * t, 0])
      const g = detail ? -D + 0.12 : -D
      const foot = i === 3 ? 5.0 : 0.3
      if (foot > 1) panel(dark, F, { s0: a, s1: b, z0: 0, z1: h(foot) }, -D); else panel(stone, F, { s0: a, s1: b, z0: 0, z1: h(foot) }, -D)
      let z = foot
      for (let k = 0; k <= 20; k++) {
        const sill = headOf(k) - WH
        if (k === 0 && foot < 1) { panel(win, F, { s0: a, s1: b, z0: h(foot), z1: h(3.9) }, -D); z = 3.9 }
        if (detail) box(dark, F, a, b, h(z), h(sill), -D, g, 'lr'); else panel(dark, F, { s0: a, s1: b, z0: h(z), z1: h(sill) }, -D)
        panel(win, F, { s0: a, s1: b, z0: h(sill), z1: h(headOf(k)) }, -D); z = headOf(k)
      }
      if (detail) box(dark, F, a, b, h(z), h(SLOT - 0.3), -D, g, 'lr'); else panel(dark, F, { s0: a, s1: b, z0: h(z), z1: h(SLOT - 0.3) }, -D)
      panel(stone, F, { s0: a, s1: b, z0: h(SLOT - 0.3), z1: h(SLOT) }, -D)
      if (detail) { const m = (a + b) / 2; box(dark, F, m - 0.06, m + 0.06, h(foot), h(SLOT - 0.3), -D, -D + 0.24, '') }
    })
    // parapet, lower across the slots
    const q = grow(outline, -W), N = outline.length
    outline.forEach((a: XY, i: number) => {
      const j = (i + 1) % N, F = face(a, outline[j]), t = tops[i], o = detail ? 0.07 : 0.1
      poly(stone, [at(q[i], h(t)), at(q[j], h(t)), at(q[j], h(ROOF)), at(q[i], h(ROOF))], [-F.n[0], -F.n[1], 0])
      poly(dark, [at(a, h(t)), at(outline[j], h(t)), at(q[j], h(t)), at(q[i], h(t))], [0, 0, 1])
      if (tops[j] !== t) { // the higher wall ends over the lower one
        const lo = Math.min(t, tops[j]), hi = Math.max(t, tops[j]), s = t < tops[j] ? -1 : 1
        poly(stone, [at(outline[j], h(lo)), at(q[j], h(lo)), at(q[j], h(hi)), at(outline[j], h(hi))], [F.t[0] * s, F.t[1] * s, 0])
      }
      // edge strip of the coping along the outer fronts
      if (i % 5 === 0 || i % 5 === 4) {
        const c0 = i % 5 === 0 ? -o : 0, c1 = i % 5 === 4 ? F.L + o : F.L, z0 = h(t - (detail ? 0.16 : 0.3)), z1 = h(t + 0.04)
        box(dark, F, c0, c1, z0, z1, 0, o, (i % 5 === 0 ? 'l' : 'r') + 'K')
        // the strip laps back over the parapet's top
        poly(dark, [F.P(c0, z1, 0), F.P(c1, z1, 0), F.P(c1, z1, -0.12), F.P(c0, z1, -0.12)], [0, 0, 1])
        poly(dark, [F.P(c0, h(t), -0.12), F.P(c1, h(t), -0.12), F.P(c1, z1, -0.12), F.P(c0, z1, -0.12)], [-F.n[0], -F.n[1], 0])
        const e = i % 5 === 0 ? c1 : c0, m = i % 5 === 0 ? 1 : -1
        poly(dark, [F.P(e, h(t), -0.12), F.P(e, h(t), 0), F.P(e, z1, 0), F.P(e, z1, -0.12)], [F.t[0] * m, F.t[1] * m, 0])
      }
    })
    flat(roof, q, h(ROOF))
    // plant block with its pale rim, and the higher lift room on it
    const A: XY[] = [[25.7, 0.9], [41.3, 0.9], [41.3, 27], [25.7, 27]], B: XY[] = [[32.4, 1.6], [37.4, 1.6], [37.4, 13.3], [32.4, 13.3]]
    roofed(stone, roof, A, h(ROOF - 0.3), h(83.2), { h: 0.45, w: 0.5 })
    roofed(stone, roof, B, h(82.5), h(86.4), { h: 0.35, w: 0.5 })
    // cooling units, ducts north of the block
    for (const [x0, x1, y0, y1, z1] of [[26.2, 33.2, -2.0, 0.4, 81.5], [34.2, 41.3, -2.0, 0.4, 81.5], [23.7, 24.9, 4.4, 8.8, 80.6], [23.7, 24.9, 10.2, 14.8, 80.6]]) {
      gear(blue, x0, x1, y0, y1, ROOF, z1)
      if (!detail) continue
      const along = x1 - x0 > y1 - y0, n = along ? 6 : 4
      for (let i = 0; i < n; i++) { // fans
        const cx = along ? x0 + ((i + 0.5) * (x1 - x0)) / n : (x0 + x1) / 2, cy = along ? (y0 + y1) / 2 : y0 + ((i + 0.5) * (y1 - y0)) / n
        const r = 0.45, c: XY[] = Array.from({ length: 6 }, (_: unknown, k: number): XY => [cx + Math.cos((k * Math.PI) / 3) * r, cy + Math.sin((k * Math.PI) / 3) * r])
        c.forEach((a: XY, k: number) => { const F = face(a, c[(k + 1) % 6]); panel(dark, F, { s0: 0, s1: F.L, z0: h(z1 - 0.05), z1: h(z1 + 0.14) }, 0) })
        flat(dark, c, h(z1 + 0.14))
      }
    }
    if (detail) {
      gear(stone, 26.4, 40.6, 30.0, 31.8, ROOF, 82.4); gear(stone, 28.2, 39.8, 27.6, 29.2, ROOF, 81.4)
      for (const x of [28.6, 32.4, 36.2]) gear(stone, x, x + 1.4, 28.9, 30.4, ROOF, 82.0)
      gear(stone, 23.4, 25.2, 30.6, 33.2, ROOF, 81.0)
      for (const [x, y, a, b, z] of [[30.2, 22.5, 1.0, 1.2, 83.8], [33.0, 22.4, 1.0, 2.2, 84.7], [32.8, 18.6, 1.1, 1.1, 83.7], [34.6, 17.4, 1.1, 1.1, 83.7], [34.6, 15.4, 1.2, 1.0, 83.7], [28.6, 11.8, 1.1, 1.3, 83.8], [28.8, 4.6, 1.0, 2.4, 84.2]]) gear(stone, x, x + a, y, y + b, 82.75, z)
      gear(roof, 33.4, 34.8, 10.2, 11.6, 86.05, 86.9)
    } else gear(stone, 26.4, 40.6, 27.6, 31.8, ROOF, 82.0)
  }

  // ----- Forum: six storeys --------------------------------------------------------
  {
    const p: XY[] = [[-25.25, -33.6], [16.2, -33.6], [16.2, -44.4], [30.45, -44.4], [30.45, -19.3], [-25.25, -19.3]], TOP = 22.95
    const lists: Bay[][] = [spread(14, 41.45, 1.9).map((b: Bay): Bay => ({ ...b, low: b.s > 10.5 })), spread(4, 10.8, 0.75), spread(5, 14.25, 0.85), spread(8, 25.1, 1.95), spread(19, 55.7, 1.95), spread(5, 14.3, 0.85)]
    p.forEach((a: XY, i: number) => { const F = face(a, p[(i + 1) % p.length]); front(F, 0, F.L, TOP, lists[i].map((b: Bay): Bay => (i === 1 ? { ...b, low: true } : b)), 4) })
    lid(p, TOP, 22.3)
    // canopy over the entrance on the east front, hung from rods
    const F = face(p[3], p[4]), s0 = 1.95 + 2 * 2.77 - 0.35, s1 = s0 + 2.77 + 2.5
    box(dark, F, s0, s1, h(4.0), h(4.14), 0, 1.6, '')
    if (detail) for (const s of [s0 + 0.5, (s0 + s1) / 2, s1 - 0.5]) bar(dark, F.P(s, h(4.12), 1.45), F.P(s, h(5.6), 0.02), 0.07, false)
    for (const [x0, x1, y0, y1, z] of detail ? [[-1.4, 1.0, -31.4, -26.6, 25.2], [1.7, 2.9, -31.2, -27.6, 24.0], [10.5, 12.2, -32, -27.4, 24.4], [12.9, 14.4, -31.8, -28.2, 23.8], [18.7, 20.5, -40.3, -30.3, 24.4], [21.7, 23.2, -40.2, -30.2, 23.6], [15, 23.4, -29.8, -29.0, 23.2]] : [[-1.4, 2.9, -31.4, -26.6, 25.0], [10.5, 14.4, -32, -27.4, 24.3], [18.7, 23.2, -40.3, -30.3, 24.2]]) gear(stone, x0, x1, y0, y1, 22.3, z)
    // low wing on the south side
    const w: XY[] = [[-13.5, -43], [0, -43], [0, -44.4], [14.3, -44.4], [14.3, -43], [16.2, -43], [16.2, -33.6], [-13.5, -33.6]], q = grow(w, -W)
    w.forEach((a: XY, i: number) => {
      if (i === 5 || i === 6) return
      const b = w[(i + 1) % w.length], F = face(a, b), qa: XY = i === 7 ? [q[7][0], -33.6] : q[i], qb: XY = i === 4 ? [16.2, q[5][1]] : q[(i + 1) % w.length], o = detail ? 0.16 : 0
      panel(stone, F, { s0: 0, s1: F.L, z0: 0, z1: h(5.4) }, 0)
      poly(dark, [at(a, h(5.4)), at(b, h(5.4)), at(qb, h(5.4)), at(qa, h(5.4))], [0, 0, 1])
      poly(stone, [at(qa, h(5.4)), at(qb, h(5.4)), at(qb, h(4.85)), at(qa, h(4.85))], [-F.n[0], -F.n[1], 0])
      if (o) { box(dark, F, i === 2 || i === 0 || i === 7 ? 0 : 0, F.L, h(5.24), h(5.4), 0, 0.06, 'K') }
    })
    flat(roof, [q[0], q[1], q[2], q[3], q[4], [16.2, q[5][1]], [16.2, -33.6], [q[7][0], -33.6]], h(4.85))
  }

  // ----- Atrium: four storeys round a court open to the west ------------------------
  {
    const p: XY[] = [[-36, -5.3], [-0.9, -5.3], [-0.9, 36], [-36, 36], [-36, 21.7], [-16.4, 21.7], [-16.4, 9], [-36, 9]], TOP = 16.35
    const lists: Bay[][] = [spread(12, 35.1, 1.7), spread(14, 41.3, 2.2).map((b: Bay): Bay => ({ ...b, low: b.s - 5.3 > 8.4 - WW - 0.3 && b.s - 5.3 < 22.7 })), spread(12, 35.1, 1.7), spread(5, 14.3, 0.85), spread(7, 19.6, 0.8), spread(4, 12.7, 1.4), spread(7, 19.6, 0.8), spread(5, 14.3, 0.85)]
    p.forEach((a: XY, i: number) => { const F = face(a, p[(i + 1) % p.length]); front(F, 0, F.L, TOP, lists[i], 2) })
    lid(p, TOP, 15.35)
    for (const [x0, x1, y0, y1, z] of detail ? [[-17.9, -15.8, 23.2, 26, 17.0], [-14.8, -8.4, 19.0, 21.6, 18.1], [-15.6, -10.5, 6.0, 8.6, 18.2], [-14.8, -12.9, 13.0, 14.6, 16.4], [-31, -22, 3.6, 4.6, 17.0], [-31, -28, 2.0, 3.0, 16.6]] : [[-14.8, -8.4, 19.0, 21.6, 18.1], [-15.6, -10.5, 6.0, 8.6, 18.2], [-31, -22, 3.4, 4.6, 17.0]]) gear(stone, x0, x1, y0, y1, 15.35, z)
    if (detail) for (const [x, y] of [[-7.8, 11.2], [-10.4, 1.4], [-3.6, 0.4], [-28, 29.5], [-10, 29.2]]) { gear(stone, x, x + 1.4, y, y + 1.4, 15.35, 15.75); }
  }

  // ----- entrance hall, links and the two open porches ---------------------------------
  {
    const X0 = 3, X1 = 16.65, S = -19.3, N = 30.35, Y0 = 7.1, Y1 = 23.6
    // roof: one dark-edged slab from the Forum to the north porch
    block(dark, X0, X1, S, N, h(BASE), h(8.35), 'tbf')
    const q: XY[] = [[X0, S], [X1, S], [X1, N], [X0, N]]
    roofed(new Part(), roof, q, h(BASE), h(8.35), { h: 0.2, w: 0.4, rim: dark, skip: [0, 1, 2, 3] })
    flat(stone, q, h(BASE), false)
    // glazed hall
    const hall: XY[] = [[X0 + 0.5, Y0], [X1 - 0.5, Y0], [X1 - 0.5, Y1], [X0 + 0.5, Y1]]
    hall.forEach((a: XY, i: number) => {
      const F = face(a, hall[(i + 1) % 4]), n = Math.round(F.L / 2.75), z0 = i % 2 ? 0 : 0.2
      if (z0) panel(stone, F, { s0: 0, s1: F.L, z0: 0, z1: h(z0) }, 0)
      panel(win, F, { s0: 0, s1: F.L, z0: h(z0) - (z0 ? 0 : G), z1: h(BASE) }, 0)
      if (detail) { for (let k = 0; k <= n; k++) { const s = Math.min(F.L - 0.15, Math.max(0, (k * F.L) / n - 0.075)); box(stone, F, s, s + 0.15, 0, h(BASE), 0, 0.3, 'tb') } box(dark, F, 0.15, F.L - 0.15, h(4.9), h(5.05), 0, 0.1, 'lr') }
    })
    // vestibules under the porches
    for (const [y0, y1] of [[4.5, Y0], [Y1, 26.2]]) {
      const south = y0 < 10
      block(dark, 7.5, 12.15, y0, y1, h(4.4), h(4.8), south ? '' : 'f')
      block(win, 7.5, 12.15, y0, y1, 0, h(4.4), south ? 'tb' : 'tbf')
      if (detail) { const F = south ? face([7.5, y0], [12.15, y0]) : face([12.15, y1], [7.5, y1]); for (const s of [0, 1.45, 2.25, 3.05, 4.5]) box(dark, F, s, s + 0.15, 0, h(4.4), 0, 0.12, 'tb') }
    }
    // columns of the porches
    const post = (x: number, y: number) => block(stone, x - 0.22, x + 0.22, y - 0.35, y + 0.35, 0, h(BASE), 'tb')
    const step = detail ? 2.75 : 5.5
    for (let y = -17.9; y < 5; y += step) for (const x of [X0 + 0.35, X1 - 0.35]) post(x, y)
    for (const x of detail ? [X0 + 0.35, 6.6, 9.85, 13.1, X1 - 0.35] : [X0 + 0.35, 9.85, X1 - 0.35]) post(x, N - 0.55)
    if (detail) for (const x of [X0 + 0.35, X1 - 0.35]) post(x, N - 3.3)
    // low links to the Atrium and the tower
    for (const [x0, x1] of [[-0.9, X0 + 0.5], [X1 - 0.5, 20.55]]) for (const [y, dir] of [[8.4, 1], [22.4, -1]]) {
      const F = dir > 0 ? face([x0, y], [x1, y]) : face([x1, y], [x0, y])
      panel(stone, F, { s0: 0, s1: F.L, z0: 0, z1: h(0.2) }, 0); panel(win, F, { s0: 0, s1: F.L, z0: h(0.2), z1: h(4.3) }, 0); panel(dark, F, { s0: 0, s1: F.L, z0: h(4.3), z1: h(5.0) }, 0)
      if (detail) for (const s of [F.L / 3, (2 * F.L) / 3]) box(dark, F, s - 0.07, s + 0.07, h(0.2), h(4.3), 0, 0.12, 't')
      if (dir > 0) { const r: XY[] = [[x0, 8.4], [x1, 8.4], [x1, 22.4], [x0, 22.4]]; flat(roof, r, h(5.0)) }
    }
  }

  const parts: { part: Part; material: MaterialSpec }[] = [
    { part: stone, material: finish('westfalen-stone', 0xe6d5bf) },
    { part: dark, material: finish('westfalen-metal', 0x40494f) },
    { part: win, material: PALETTE.window },
    { part: roof, material: finish('westfalen-roof', 0x9a9180) },
    { part: blue, material: finish('westfalen-cooler', 0x4a86b8) },
  ]
  return parts
}

if (import.meta.main) {
  for (const detail of [false, true]) {
    const parts = build(detail), glb = writeGlb('Westfalentower', parts, { id: ID, lod: detail ? 'detail' : 'low' })
    writeFileSync(new URL(`../models/${ID}${detail ? '.detail' : ''}.glb`, import.meta.url), glb)
    console.log(detail ? 'detail' : 'low', parts.reduce((n: number, p: { part: Part }) => n + p.part.triangles, 0), 'triangles', glb.length, 'bytes')
  }
}
