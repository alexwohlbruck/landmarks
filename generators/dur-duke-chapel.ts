/**
 * Duke University Chapel (1930-1935, Julian Abele of the office of Horace
 * Trumbauer), West Campus, Durham, North Carolina — original procedural
 * geometry, CC0-1.0.
 * bun generators/dur-duke-chapel.ts        writes the low and detail models
 *
 * Frame: x, y, z up, metres; the front (tower and portal) looks to -y. The
 * anchor is the centroid of the OSM outline way/626679838, -78.9402321
 * 36.0018787, and the walls run at a bearing of 300. The church is symmetrical
 * about x = +0.6 (XC). Heights in the code are above the front pavement, which
 * stands at y = 2.5 over the lowest ground.
 *
 * Identity: the great square tower, 210 ft, on stepped angle buttresses with
 * pale gablets, dark Duke stone below and limestone above; pairs of tall
 * belfry openings; four octagonal corner turrets with open lanterns and
 * spirelets; then the long clerestory with a crocketed pinnacle on every
 * buttress, the transepts, the apsed memorial chapel at the left rear, the
 * limestone portal, and the two cloister arcades.
 *
 * Evidence
 *  - Published: 210 ft (64 m) tall (https://chapel.duke.edu/about-chapel/);
 *    tower 38 ft square at its base, nave 63 ft wide and 73 ft high inside,
 *    largest window 17.5 x 38 ft, Duke stone with Indiana limestone trim
 *    (https://en.wikipedia.org/wiki/Duke_Chapel).
 *  - Plan: the OSM outline, which NC OneMap orthophotos of 2010, 2012-15,
 *    2016-19, 2020-23 and the latest agree with; roof forms, colours, the
 *    sacristy and the arcades from the same orthophotos ("free and
 *    unrestricted use policy", https://www.nconemap.gov/pages/terms).
 *  - No lidar covers Durham. Heights come from pinhole camera fits to the
 *    outline, set to the published 210 ft:
 *    - front photo: the fit puts the turret tips at 64.7 m from the outline
 *      alone, against 64.0 published. Tower stages +-0.5 m; stair turrets,
 *      arcades +-0.5 m; transept parapet 23.7 m;
 *    - side photo: bays, windows, strings and buttress stages +-0.3 m, with
 *      the 23.5 m parapet of the front fit as its scale;
 *    - rear photo: transept gable 26.6, pinnacles 30.2, memorial chapel
 *      parapet 9.9 and pinnacles 12.6, all +-0.8 m.
 *  - Ground: the USGS 3DEP DEM and the map's terrain (z13 is the finest here)
 *    both have it 2.4 to 2.6 m lower at the left rear than at the front, so
 *    the front pavement is 2.5 m over y = 0. The rear photo suggests the
 *    ground right beside the memorial chapel is lower still, by up to 2 m, and
 *    shows basement windows there, which are left out.
 *  - Photos (Wikimedia Commons):
 *    - the front, head on: camera fit for every height of the tower:
 *      "2008-07-24 Duke Chapel.jpg", Ildar Sagdejev (Specious), CC BY-SA 4.0
 *      https://commons.wikimedia.org/wiki/File:2008-07-24_Duke_Chapel.jpg
 *    - the crown, close up: stages, openings, battlements, turrets:
 *      "Duke Chapel spire.jpg", Ildar Sagdejev (User:Specious), CC BY-SA 3.0
 *      https://commons.wikimedia.org/wiki/File:Duke_Chapel_spire.jpg
 *    - the tower from one corner:
 *      "Chapel afar.jpg", Bluedog423, Public domain
 *      https://commons.wikimedia.org/wiki/File:Chapel_afar.jpg
 *    - the crown from the garden: four turrets, open lanterns:
 *      "Duke Chapel, West Campus of Duke University in Durham, NC, USA (36368361504).jpg", Matt Walter, CC0
 *      https://commons.wikimedia.org/wiki/File:Duke_Chapel,_West_Campus_of_Duke_University_in_Durham,_NC,_USA_(36368361504).jpg
 *    - nave, stair turret and the side of the tower:
 *      "Duke Chapel, West Campus, Duke University, Durham, NC (48961064677).jpg", Warren LeMay, CC0
 *      https://commons.wikimedia.org/wiki/File:Duke_Chapel,_West_Campus,_Duke_University,_Durham,_NC_(48961064677).jpg
 *    - the nave wall square on: camera fit for the bays:
 *      "Duke Chapel, West Campus, Duke University, Durham, NC (48961063292).jpg", Warren LeMay, CC0
 *      https://commons.wikimedia.org/wiki/File:Duke_Chapel,_West_Campus,_Duke_University,_Durham,_NC_(48961063292).jpg
 *    - the left transept and its garden door:
 *      "Duke Chapel, West Campus, Duke University, Durham, NC (48960882011).jpg", Warren LeMay, CC0
 *      https://commons.wikimedia.org/wiki/File:Duke_Chapel,_West_Campus,_Duke_University,_Durham,_NC_(48960882011).jpg
 *    - the rear: camera fit; memorial chapel, choir, transept gable:
 *      "Duke University 08.jpg", Bjoertvedt, CC BY-SA 3.0
 *      https://commons.wikimedia.org/wiki/File:Duke_University_08.jpg
 *    - the rear from further back:
 *      "Duke Chapel (6986830102).jpg", Emory  Maiden, CC BY 2.0
 *      https://commons.wikimedia.org/wiki/File:Duke_Chapel_(6986830102).jpg
 *    - the front from the quad, 2026:
 *      "Duke University Chapel in Durham, North Carolina on 7 February 2026.jpg", Progress P, CC0
 *      https://commons.wikimedia.org/wiki/File:Duke_University_Chapel_in_Durham,_North_Carolina_on_7_February_2026.jpg
 *    - the front from close by, 2019:
 *      "Duke Chapel, West Campus, Duke University, Durham, NC (48961090317).jpg", Warren LeMay, CC0
 *      https://commons.wikimedia.org/wiki/File:Duke_Chapel,_West_Campus,_Duke_University,_Durham,_NC_(48961090317).jpg
 *    - the portal:
 *      "Entrance, Duke Chapel, West Campus, Duke University, Durham, NC (48961060587).jpg", Warren LeMay, CC0
 *      https://commons.wikimedia.org/wiki/File:Entrance,_Duke_Chapel,_West_Campus,_Duke_University,_Durham,_NC_(48961060587).jpg
 *    - the cloister arcade and front bay:
 *      "Duke Chapel (351116366).jpg", Brian Carlson, CC BY-SA 2.0
 *      https://commons.wikimedia.org/wiki/File:Duke_Chapel_(351116366).jpg
 *    - the tower at night:
 *      "Duke Chapel at night (351121617).jpg", Brian Carlson, CC BY-SA 2.0
 *      https://commons.wikimedia.org/wiki/File:Duke_Chapel_at_night_(351121617).jpg
 *    - the whole church at night, from the rear:
 *      "Duke Chapel at night (351121270).jpg", Brian Carlson, CC BY-SA 2.0
 *      https://commons.wikimedia.org/wiki/File:Duke_Chapel_at_night_(351121270).jpg
 *
 * Estimated: the sacristy's height (5 to 5.9 m; aerials only), the choir's
 * great window (its size is the published largest window; one oblique aerial
 * shows it), the right transept and the right side of the choir (mirrored
 * from the left, checked against aerials), the roof pitch behind the parapets
 * (from the transept gable), the depth of the portal (2 m).
 * Doubts: the right transept has a path to it on the aerials and may have a
 * door like the left one's; no photo shows it, so none is drawn.
 *
 * One building: the arcades meet the front bay above ground and OSM doesn't
 * map them, so they are drawn, as far as OSM's walls of Flowers on the left and
 * the Gray Building on the right, which stay the map's own. OSM has the Gray
 * Building's wall about 2.5 m further out than the orthophotos do, so the
 * right arcade ends in a plain stretch of wall that long.
 *
 * Left out: the mixed colours of the single Duke stones (scattered blocks
 * were tried, and read as confetti; the wall takes their average), leading in
 * the glass, downpipes, the carved panels of the crown, the portal's inner
 * statues, handrails, basement windows.
 * Night: floodlit white on the tower, brightest under the belfry, with the
 * pinnacles catching light and the belfry openings dark, as in the two night
 * photos.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { triangulate, type XY } from './chi-aon-center'

const ANCHOR: [number, number] = [36.0018787, -78.9402321]
const BEARING = 300
/** The axis of the church in the OSM outline's frame, and the front pavement above the lowest ground. */
const XC = 0.6, G = 2.5

type P2 = [number, number]
/** A wall frame: `s` metres to the viewer's right, `z` above the front pavement, `o` metres out of the wall. */
type Wall = { u: XY; n: XY; P: (s: number, z: number, o?: number) => V3 }
const wall = (x: number, y: number, u: XY): Wall => {
  const n: XY = [u[1], -u[0]]
  return { u, n, P: (s, z, o = 0) => [x + XC + u[0] * s + n[0] * o, y + u[1] * s + n[1] * o, z + G] }
}
const S: XY = [1, 0], E: XY = [0, 1], N: XY = [-1, 0], W: XY = [0, -1]
const between = (a: XY, b: XY): Wall & { L: number } => {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  return { ...wall(a[0], a[1], [(b[0] - a[0]) / L, (b[1] - a[1]) / L]), L }
}

function build(fine: boolean) {
  const stone = new Part(), lime = new Part(), lead = new Part(), win = new Part(), oak = new Part(), dark = new Part()
  const SEG = fine ? 5 : 3

  // -------------------------------------------------------------- helpers
  const quad = (p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, o = 0) =>
    p.quad(w.P(s0, z0, o), w.P(s1, z0, o), w.P(s1, z1, o), w.P(s0, z1, o))
  /** A flat polygon on a wall, counter-clockwise seen from outside. */
  const poly = (p: Part, w: Wall, r: P2[], o: number) => {
    for (const [a, b, c] of triangulate(r)) p.tri(w.P(r[a][0], r[a][1], o), w.P(r[b][0], r[b][1], o), w.P(r[c][0], r[c][1], o))
  }
  /** A box standing `o1` out of a wall from `o0`: front, sides, and top or bottom where asked. */
  const box = (p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, o1: number, o0 = 0, top = true, bottom = false, ends = true) => {
    quad(p, w, s0, s1, z0, z1, o1)
    if (ends) {
      p.quad(w.P(s0, z0, o0), w.P(s0, z0, o1), w.P(s0, z1, o1), w.P(s0, z1, o0))
      p.quad(w.P(s1, z0, o1), w.P(s1, z0, o0), w.P(s1, z1, o0), w.P(s1, z1, o1))
    }
    if (top) p.quad(w.P(s0, z1, o1), w.P(s1, z1, o1), w.P(s1, z1, o0), w.P(s0, z1, o0))
    if (bottom) p.quad(w.P(s0, z0, o0), w.P(s1, z0, o0), w.P(s1, z0, o1), w.P(s0, z0, o1))
  }
  /** A string course or coping along a wall. */
  const band = (p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, o: number) =>
    fine ? box(p, w, s0, s1, z0, z1, o, 0, true, true) : quad(p, w, s0, s1, z0, z1, 0.04)
  /** The pointed head over a springing line, from the right springer to the left; `h` is its rise. */
  const head = (c: number, wd: number, zs: number, h: number, seg = SEG): P2[] => {
    const r = (h * h + (wd / 2) ** 2) / wd, t = Math.asin(Math.min(1, h / r)), t1 = r > wd / 2 ? t : Math.PI - t
    const out: P2[] = []
    for (let i = 0; i <= seg; i++) out.push([c + wd / 2 - r + r * Math.cos((t1 * i) / seg), zs + r * Math.sin((t1 * i) / seg)])
    for (let i = seg - 1; i >= 0; i--) out.push([c - wd / 2 + r - r * Math.cos((t1 * i) / seg), zs + r * Math.sin((t1 * i) / seg)])
    return out
  }
  const arch = (c: number, wd: number, z0: number, zs: number, h: number, seg = SEG): P2[] =>
    [[c - wd / 2, z0], [c + wd / 2, z0], ...head(c, wd, zs, h, seg)]
  const bar = (w: Wall, a: P2, b: P2, wd: number, o: number, p = lime) => {
    const ds = b[0] - a[0], dz = b[1] - a[1], L = Math.hypot(ds, dz) || 1, x = (-dz / L) * wd / 2, y = (ds / L) * wd / 2
    p.quad(w.P(a[0] + x, a[1] + y, o), w.P(a[0] - x, a[1] - y, o), w.P(b[0] - x, b[1] - y, o), w.P(b[0] + x, b[1] + y, o))
  }
  /** A ring between two outlines with the same number of points, `o` proud, with its reveal and outer edge. */
  const ring = (w: Wall, a: P2[], b: P2[], o: number, back: number, p = lime) => {
    const m = a.length
    for (let i = 0; i < m; i++) {
      const j = (i + 1) % m
      p.quad(w.P(b[i][0], b[i][1], o), w.P(b[j][0], b[j][1], o), w.P(a[j][0], a[j][1], o), w.P(a[i][0], a[i][1], o))
      p.quad(w.P(a[i][0], a[i][1], o), w.P(a[j][0], a[j][1], o), w.P(a[j][0], a[j][1], back), w.P(a[i][0], a[i][1], back))
      p.quad(w.P(b[j][0], b[j][1], o), w.P(b[i][0], b[i][1], o), w.P(b[i][0], b[i][1], 0), w.P(b[j][0], b[j][1], 0))
    }
  }
  /**
   * A traceried window: glass `wd` wide from z0, springing at zs, apex at za,
   * in a limestone surround `f` wide, divided into `lights`.
   */
  const window = (w: Wall, s: number, wd: number, z0: number, zs: number, za: number, f: number, lights: number, o: { glass?: Part; transom?: number; ogee?: number } = {}) => {
    const g = o.glass ?? win, h = za - zs
    const inner = arch(s, wd, z0, zs, h), outer = arch(s, wd + 2 * f, z0 - f * 0.6, zs, h + f * 1.15, fine ? SEG : 2)
    const y = fine ? 0.1 : 0.09, bw = fine ? 0.15 : 0.19
    if (fine) { poly(g, w, inner, 0.05); ring(w, inner, outer, 0.24, 0.05) }
    else { poly(lime, w, outer, 0.03); poly(g, w, inner, 0.06) }
    const m = (i: number) => s - wd / 2 + (wd * i) / lights
    for (let i = 1; i < lights; i++) bar(w, [m(i), z0], [m(i), zs], bw, y)
    if (o.transom) bar(w, [s - wd / 2, o.transom], [s + wd / 2, o.transom], bw * 1.2, y + 0.01)
    if (lights < 2) return
    if (!fine) {
      if (lights === 2 && wd < 1.7) return
      // the fork of the tracery, and the bars that cross in it
      if (lights % 2 === 0) for (const k of [-1, 1]) bar(w, [s, zs], [s + k * wd * 0.29, zs + h * 0.6], bw, y)
      return
    }
    // each light's own pointed head
    const lw = wd / lights
    for (let i = 0; i < lights; i++) {
      const c = m(i) + lw / 2, top = Math.min(lw * 0.62, h * 0.5)
      bar(w, [m(i) + 0.03, zs], [c, zs + top], bw * 0.8, y); bar(w, [m(i + 1) - 0.03, zs], [c, zs + top], bw * 0.8, y)
    }
    // the quatrefoil at the top, and the bars that hold it
    const qr = Math.min(wd * 0.17, h * 0.23), qz = za - qr * 1.75
    const circle = (r: number): P2[] => Array.from({ length: 8 }, (_, i) => [s + r * Math.cos((i * Math.PI) / 4), qz + r * Math.sin((i * Math.PI) / 4)])
    const a = circle(qr), b = circle(qr + bw * 0.9)
    for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; lime.quad(w.P(b[i][0], b[i][1], y), w.P(b[j][0], b[j][1], y), w.P(a[j][0], a[j][1], y), w.P(a[i][0], a[i][1], y)) }
    for (const k of [-1, 1]) {
      if (lights % 2 === 0) bar(w, [s, zs + lw * 0.1], [s + k * qr * 0.9, qz - qr * 0.7], bw, y)
      else {
        bar(w, [s + (k * lw) / 2, zs], [s - k * lw * 0.05, qz - qr], bw, y)
        bar(w, [s + (k * lw) / 2, zs], [s + k * wd * 0.3, zs + h * 0.55], bw, y)
      }
    }
  }
  /** A wall with a pointed opening through it, `z1` its top; the reveal goes `d` deep. */
  const pierced = (p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, c: number, wd: number, zb: number, zs: number, h: number, o: number, d: number, reveal = lime, seg = SEG) => {
    const hd = head(c, wd, zs, h, seg), l = c - wd / 2, r = c + wd / 2
    quad(p, w, s0, l, z0, z1, o); quad(p, w, r, s1, z0, z1, o)
    if (zb > z0) quad(p, w, l, r, z0, zb, o)
    for (let i = 0; i < hd.length - 1; i++) {
      const [a, b] = [hd[i], hd[i + 1]]
      p.quad(w.P(b[0], b[1], o), w.P(a[0], a[1], o), w.P(a[0], z1, o), w.P(b[0], z1, o))
    }
    if (!d) return
    const loop: P2[] = [[l, zb], [r, zb], ...hd]
    for (let i = 1; i < loop.length; i++) {
      const a = loop[i], b = loop[(i + 1) % loop.length]
      reveal.quad(w.P(a[0], a[1], o), w.P(b[0], b[1], o), w.P(b[0], b[1], o - d), w.P(a[0], a[1], o - d))
    }
  }
  /** A turned or square spike shaded smoothly round its corners, which also shares its vertices. */
  const spike = (p: Part, rings: V3[][]) => {
    const m = rings[0].length, mid = rings.map((g) => [0, 1, 2].map((k) => g.reduce((q, v) => q + v[k], 0) / m) as V3)
    const rad = rings.map((g, i) => Math.hypot(g[0][0] - mid[i][0], g[0][1] - mid[i][1]))
    const nrm = rings.map((g, i) => {
      const a = Math.max(0, i - 1), b = Math.min(rings.length - 1, i + 1), dz = mid[b][2] - mid[a][2] || 1, k = Math.max(-0.8, Math.min(0.8, (rad[a] - rad[b]) / dz))
      const ref = rings[0].map((v) => [v[0] - mid[0][0], v[1] - mid[0][1]]), q = rad[0] || 1, l = Math.hypot(1, k)
      return g.map((_, j) => [ref[j][0] / q / l, ref[j][1] / q / l, k / l] as V3)
    })
    for (let i = 0; i < rings.length - 1; i++) for (let j = 0; j < m; j++) {
      const n = (j + 1) % m, [a, b, c, d] = [rings[i][j], rings[i][n], rings[i + 1][n], rings[i + 1][j]], [na, nb, nc, nd] = [nrm[i][j], nrm[i][n], nrm[i + 1][n], nrm[i + 1][j]]
      p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
      if (rad[i + 1] > 0.06) p.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
    }
  }
  /** A square shaft with a pyramid, on a wall frame; crocketed in the detail model. */
  const pinnacle = (w: Wall, s: number, o: number, hw: number, z0: number, zs: number, tip: number, crockets = 4) => {
    const sq = (r: number, z: number): V3[] => [w.P(s - r, z, o + r), w.P(s + r, z, o + r), w.P(s + r, z, o - r), w.P(s - r, z, o - r)]
    if (zs > z0 + 0.1) spike(lime, [sq(hw, z0), sq(hw, zs)])
    if (!fine || !crockets) {
      spike(lime, [sq(hw * (fine ? 1 : 1.12), zs), sq(0.03, tip)]); return
    }
    // gablets at the foot of the spire, then a zigzag of crockets
    const rings = [sq(hw, zs), sq(hw * 1.3, zs + 0.1), sq(hw * 0.85, zs + 0.45)]
    const H = tip - zs - 0.45
    for (let i = 0; i < crockets; i++) {
      const t = (i + 0.35) / crockets, r = hw * (0.85 - 0.68 * t)
      rings.push(sq(r * 0.9, zs + 0.45 + H * t), sq(r * 1.35 + 0.07, zs + 0.45 + H * (t + 0.3 / crockets)))
    }
    rings.push(sq(0.03, tip)); spike(lime, rings)
  }
  /** A stepped buttress: stages of [top, projection], each weathered back to the next; `gables` are the stages capped by a limestone gablet. */
  const buttress = (w: Wall, s: number, hw: number, z0: number, stages: P2[], gables: Record<number, number>, o: { narrow?: number; end?: number } = {}) => {
    let z = z0
    if (!fine) {
      // the low model keeps the gableted stages and the lowest and highest set-offs
      const keep = stages.map((_, i) => i).filter((i) => gables[i] || stages.length === 1), g2: Record<number, number> = {}
      keep.forEach((i, j) => { if (gables[i]) g2[j] = gables[i] })
      stages = keep.map((i) => stages[i]); gables = g2
    }
    stages.forEach(([z1, d], i) => {
      const last = i === stages.length - 1, next = stages[i + 1]?.[1] ?? o.end ?? 0, back = last ? Math.min(0, next) : next - 0.05, h = hw - i * (o.narrow ?? 0), h2 = i + 1 < stages.length ? hw - (i + 1) * (o.narrow ?? 0) : h
      box(stone, w, s - h, s + h, z, z1, d, 0, false)
      const g = gables[i]
      if (g) {
        // the gablet: a pale triangle in front of a small saddle roof
        const f = fine ? 0.07 : 0.03, hh = h + (fine ? 0.09 : 0.04)
        lime.tri(w.P(s - hh, z1, d + f), w.P(s + hh, z1, d + f), w.P(s, z1 + g, d + f))
        lime.quad(w.P(s + hh, z1, d + f), w.P(s + hh, z1, back), w.P(s, z1 + g, back), w.P(s, z1 + g, d + f))
        lime.quad(w.P(s - hh, z1, back), w.P(s - hh, z1, d + f), w.P(s, z1 + g, d + f), w.P(s, z1 + g, back))
        if (fine) {
          lime.quad(w.P(s - hh, z1, 0), w.P(s + hh, z1, 0), w.P(s + hh, z1, d + f), w.P(s - hh, z1, d + f))
          poly(stone, w, [[s - h * 0.42, z1 + 0.02], [s + h * 0.42, z1 + 0.02], [s, z1 + g * 0.55]], d + f + 0.03)
        }
      } else {
        // the weathering: a sloped limestone set-off
        const rise = (d - next) * 1.3 + 0.12, f = fine ? 0.08 : 0
        if (fine) box(lime, w, s - h - 0.05, s + h + 0.05, z1 - 0.28, z1, d + f, 0, false, true)
        const a = w.P(s - h - f * 0.6, z1, d + f), b = w.P(s + h + f * 0.6, z1, d + f), c = w.P(s + h2, z1 + rise, next), e = w.P(s - h2, z1 + rise, next)
        lime.quad(a, b, c, e)
        if (fine || d - next > 0.5) lime.tri(b, w.P(s + h + f * 0.6, z1, next), c); if (fine || d - next > 0.5) lime.tri(w.P(s - h - f * 0.6, z1, next), a, e)
      }
      z = z1
    })
  }
  /** A gabled roof between two eaves, ridge along u from s0 to s1. */
  const saddle = (p: Part, w: Wall, s0: number, s1: number, half: number, ze: number, zr: number) => {
    p.quad(w.P(s0, ze, 0), w.P(s1, ze, 0), w.P(s1, zr, -half), w.P(s0, zr, -half))
    p.quad(w.P(s1, ze, -2 * half), w.P(s0, ze, -2 * half), w.P(s0, zr, -half), w.P(s1, zr, -half))
  }

  // -------------------------------------------------------- nave and choir
  const NW = 7.0, AW = 9.8, NZ = 23.5, NR = 26.4, Y0 = -34.8, Y1 = 37.5
  const TX = 18.6, TY0 = 4.5, TY1 = 18.8, TC = (TY0 + TY1) / 2, TH = (TY1 - TY0) / 2
  const BASE = -G
  // the low model's roofs meet the wall tops; the detail model's sit behind real parapets
  const RO = fine ? 0.5 : 0, ZE = fine ? NZ - 0.6 : NZ, GA = fine ? NR + 0.35 : NR
  for (const sg of [-1, 1]) {
    const u = sg < 0 ? W : E, at = (x: number, y: number) => wall(sg * x, y, u)
    /** A wall coordinate from a y, on this side. */
    const sy = (y: number) => (sg < 0 ? -y : y)
    const span = (a: number, b: number): [number, number] => (sg < 0 ? [-b, -a] : [a, b])
    const clere = at(NW, 0), aisle = at(AW, 0)
    // clerestory walls, before and behind the transepts
    for (const [a, b, z0] of [[Y0, TY0, 9], [TY1, Y1, BASE]] as [number, number, number][]) {
      const [s0, s1] = span(a, b)
      quad(stone, clere, s0, s1, z0, NZ)
      band(lime, clere, s0, s1, NZ - 0.28, NZ, fine ? 0.14 : 0.08)
      if (fine) band(lime, clere, s0, s1, 22.0, 22.18, 0.1)
      if (fine) lime.quad(clere.P(s0, NZ, 0), clere.P(s1, NZ, 0), clere.P(s1, NZ, -0.5), clere.P(s0, NZ, -0.5))
      if (fine) stone.quad(clere.P(s1, NZ - 0.8, -0.5), clere.P(s0, NZ - 0.8, -0.5), clere.P(s0, NZ, -0.5), clere.P(s1, NZ, -0.5))
    }
    // aisle walls under a lead lean-to roof
    {
      const [s0, s1] = span(-34.4, TY0)
      quad(stone, aisle, s0, s1, BASE, 9.8)
      band(lime, aisle, s0, s1, 9.55, 9.8, fine ? 0.14 : 0.08)
      if (fine) { band(lime, aisle, s0, s1, 8.75, 8.93, 0.1); band(lime, aisle, s0, s1, 2.7, 2.9, 0.12) }
      if (fine) band(lime, aisle, s0, s1, 0.72, 0.95, 0.12)
      lead.quad(aisle.P(s0, 9.8, 0), aisle.P(s1, 9.8, 0), aisle.P(s1, 11.45, -(AW - NW)), aisle.P(s0, 11.45, -(AW - NW)))
      if (fine) for (let y = -33.6; y < TY0; y += 1.0) {
        const s = sy(y); lead.quad(aisle.P(s - 0.05, 9.9, 0), aisle.P(s + 0.05, 9.9, 0), aisle.P(s + 0.05, 11.55, -(AW - NW)), aisle.P(s - 0.05, 11.55, -(AW - NW)))
      }
      // the aisle's end wall against the tower
      const e = wall(0, -34.4, S), x = sg < 0 ? [-AW, -NW] : [NW, AW]
      quad(stone, e, x[0], x[1], BASE, 9.8)
      const t = sg < 0 ? [[x[0], 9.8], [x[1], 9.8], [x[1], 11.45]] : [[x[0], 9.8], [x[1], 9.8], [x[0], 11.45]]
      poly(stone, e, t as P2[], 0)
    }
    // bays: buttresses at the OSM outline's own spacing
    const piers = [-1.2, -7.2, -13.3, -19.3, -25.3, -31.3]
    const edges = [TY0, ...piers]
    for (let i = 0; i < 6; i++) {
      const y = (edges[i] + edges[i + 1]) / 2, s = sy(y)
      window(clere, s, 2.6, 11.95, 17.4, 20.0, 0.55, 3)
      window(aisle, s, i ? 1.75 : 1.6, 3.4, 6.0, 7.6, 0.5, 2)
      if (fine) for (const k of [-1.5, 1.5]) {
        const c = (r: number): P2[] => Array.from({ length: 8 }, (_, j) => [s + k + r * Math.cos((j * Math.PI) / 4), 22.72 + r * Math.sin((j * Math.PI) / 4)])
        poly(lime, clere, c(0.36), 0.05); poly(dark, clere, c(0.2), 0.08)
      }
    }
    for (const y of piers) {
      const s = sy(y)
      buttress(aisle, s, 0.85, BASE, [[2.8, 1.15], [6.4, 0.95], [9.95, 0.75]], { 2: 1.65 }, { narrow: 0.05, end: -2.7 })
      if (fine) box(lime, aisle, s - 0.95, s + 0.95, 0.72, 0.95, 1.27, 0, true, true)
    }
    const upper = (w: Wall, s: number, z0: number, tip: number) => {
      buttress(w, s, 0.55, z0, [[14.8, 1.25], [18.0, 0.95], [19.3, 0.75]], { 2: 1.45 }, { narrow: 0.03, end: 0.4 })
      pinnacle(w, s, 0.3, 0.3, 19.3, 24.7, tip)
    }
    for (const y of [...piers, -34.1]) upper(clere, sy(y), 10.5, 27.3)

    // ------------------------------------------------------ choir flanks
    const choir = [21.6, 28.1, 34.0]
    for (const y of choir) {
      const s = sy(y)
      window(clere, s, 2.6, 11.95, 17.4, 20.0, 0.55, 3)
      if (fine) for (const k of [-1.5, 1.5]) {
        const c = (r: number): P2[] => Array.from({ length: 8 }, (_, j) => [s + k + r * Math.cos((j * Math.PI) / 4), 22.72 + r * Math.sin((j * Math.PI) / 4)])
        poly(lime, clere, c(0.36), 0.05); poly(dark, clere, c(0.2), 0.08)
      }
    }
    // down to the memorial chapel's roof on the left, to the ground on the right
    for (const y of [24.9, 31.2]) upper(clere, sy(y), sg < 0 ? 9 : BASE, 27.3)

    // --------------------------------------------------------- transepts
    const end = at(TX, 0)
    {
      const [s0, s1] = span(TY0, TY1), c = sy(TC)
      poly(stone, end, [[s0, BASE], [s1, BASE], [s1, NZ], [c, GA], [s0, NZ]], 0)
      if (fine) band(lime, end, s0, s1, 0, 0.23, 0.12)
      // the gable's coping
      for (const [a, b] of [[s0, c], [c, s1]]) {
        const za = a === c ? GA : NZ, zb = b === c ? GA : NZ
        lime.quad(end.P(a, za - 0.3, 0.1), end.P(b, zb - 0.3, 0.1), end.P(b, zb, 0.1), end.P(a, za, 0.1))
        if (!fine) continue
        lime.quad(end.P(a, za, 0.1), end.P(b, zb, 0.1), end.P(b, zb, -0.5), end.P(a, za, -0.5))
        stone.quad(end.P(b, zb - 0.75, -0.5), end.P(a, za - 0.75, -0.5), end.P(a, za, -0.5), end.P(b, zb, -0.5))
        lime.quad(end.P(b, zb - 0.3, 0), end.P(a, za - 0.3, 0), end.P(a, za - 0.3, 0.1), end.P(b, zb - 0.3, 0.1))
      }
      window(end, c, 4.9, 7.6, 15.4, 19.6, 0.75, 4, { transom: 10.4 })
      if (fine) band(lime, end, s0, s1, 5.6, 5.8, 0.12)
      for (const y of [5.8, 17.2]) {
        buttress(end, sy(y), 0.85, BASE, [[2.8, 2.1], [6.2, 1.95], [10.2, 1.75], [15.2, 1.15], [18.4, 0.95], [20.2, 0.8]], { 2: 1.8, 5: 1.6 }, { narrow: 0.06, end: 0.3 })
        pinnacle(end, sy(y), 0.25, 0.34, 20.2, 26.0, 30.2, 6)
      }
    }
    for (const [u2, y, x0] of [[S, TY0, 9.8], [N, TY1, 7]] as [XY, number, number][]) {
      const f = wall(0, y, u2), k = sg * u2[0], [s0, s1] = k < 0 ? [-TX, -NW] : [NW, TX]
      void x0
      quad(stone, f, s0, s1, BASE, NZ)
      band(lime, f, s0, s1, NZ - 0.28, NZ, fine ? 0.14 : 0.08)
      if (fine) lime.quad(f.P(s0, NZ, 0), f.P(s1, NZ, 0), f.P(s1, NZ, -0.5), f.P(s0, NZ, -0.5))
      if (fine) stone.quad(f.P(s1, NZ - 0.8, -0.5), f.P(s0, NZ - 0.8, -0.5), f.P(s0, NZ, -0.5), f.P(s1, NZ, -0.5))
      if (fine) { band(lime, f, s0, s1, 22.0, 22.18, 0.1); band(lime, f, k < 0 ? s0 : k * 9.8, k < 0 ? k * 9.8 : s1, 8.75, 8.95, 0.1) }
      window(f, k * 12.0, 2.6, sg < 0 && y === TY1 ? 14.1 : 11.95, 17.4, 20.0, 0.55, 3)
      for (const x of [14.55, 17.05]) {
        buttress(f, k * x, 0.82, BASE, [[2.8, 2.1], [6.2, 1.95], [10.2, 1.75], [15.2, 1.15], [18.4, 0.95], [20.2, 0.8]], { 2: 1.8, 5: 1.6 }, { narrow: 0.06, end: 0.3 })
        pinnacle(f, k * x, 0.25, x > 16 ? 0.34 : 0.3, 20.2, x > 16 ? 26.0 : 24.7, x > 16 ? 30.2 : 27.6, x > 16 ? 6 : 4)
      }
      upper(f, k * 9.3, y === TY0 ? 9.4 : sg < 0 ? 9 : BASE, 27.3)
      if (fine) for (const q of [10.6, 13.0]) {
        const c = (r: number): P2[] => Array.from({ length: 8 }, (_, j) => [k * q + r * Math.cos((j * Math.PI) / 4), 22.72 + r * Math.sin((j * Math.PI) / 4)])
        poly(lime, f, c(0.36), 0.05); poly(dark, f, c(0.2), 0.08)
      }
      // the garden door under the left transept's front window
      if (u2 === S && sg < 0) {
        const c = -12.0
        poly(lime, f, arch(c, 3.5, 0, 4.9, 2.9), fine ? 0.05 : 0.03)
        if (fine) ring(f, arch(c, 2.5, 1.1, 4.9, 2.1), arch(c, 3.5, 1.1, 4.9, 2.9), 0.28, 0.06)
        poly(win, f, [[c - 1.25, 4.3], [c + 1.25, 4.3], ...head(c, 2.5, 4.9, 2.1)], 0.07)
        quad(oak, f, c - 1.25, c + 1.25, 1.1, 4.2, 0.07)
        bar(f, [c, 1.1], [c, 4.9], 0.22, 0.12)
        for (const q of [-1, 1]) bar(f, [c, 4.9], [c + q * 0.75, 6.1], 0.15, 0.12)
        for (let i = 0; i < 4; i++) box(lime, f, c - 1.5, c + 1.5, BASE, 1.1 - i * 0.28, 0.9 + i * 0.4, i ? 0.5 + i * 0.4 : 0, true)
      }
    }
    // transept roof, running into the nave's
    {
      const f = wall(0, TY0 + RO, S), half = TH - RO, a = sg < 0 ? -TX + RO : 0, b = sg < 0 ? 0 : TX - RO
      saddle(lead, f, a, b, half, ZE, NR)
      if (fine) for (let x = 7.6; x < TX - 0.6; x += 1.2) for (const [y0, y1] of [[TY0 + 0.5, TC], [TY1 - 0.5, TC]]) {
        const A: V3 = [sg * x + XC - 0.05, y0, NZ - 0.5 + G], B: V3 = [sg * x + XC + 0.05, y0, NZ - 0.5 + G], C: V3 = [B[0], y1, NR + 0.08 + G], D: V3 = [A[0], y1, NR + 0.08 + G]
        if (y0 < y1) lead.quad(A, B, C, D); else lead.quad(B, A, D, C)
      }
    }
  }
  // the parapets' inner corners at the crossing
  if (fine) for (const sx of [-1, 1]) for (const y of [TY0, TY1 - 0.5]) {
    const r = (z: number): V3[] => [[-0.25, 0], [0.25, 0], [0.25, 0.5], [-0.25, 0.5]].map(([a, b]) => [sx * (NW - 0.25) + a + XC, y + b, z + G] as V3)
    lime.loft([r(NZ - 0.9), r(NZ)]); lime.cap(r(NZ), true)
  }
  // the long lead roof
  {
    const f = wall(NW - RO, 0, E)
    saddle(lead, f, Y0, Y1 - RO, NW - RO, ZE, NR)
    if (fine) for (let y = Y0 + 1; y < Y1 - 0.5; y += 1.2) {
      if (y > TY0 - 0.5 && y < TY1 + 0.5) continue
      lead.quad(f.P(y - 0.05, NZ - 0.5), f.P(y + 0.05, NZ - 0.5), f.P(y + 0.05, NR + 0.08, -NW + 0.5), f.P(y - 0.05, NR + 0.08, -NW + 0.5))
      lead.quad(f.P(y + 0.05, NZ - 0.5, -2 * NW + 1), f.P(y - 0.05, NZ - 0.5, -2 * NW + 1), f.P(y - 0.05, NR + 0.08, -NW + 0.5), f.P(y + 0.05, NR + 0.08, -NW + 0.5))
    }
    // the nave's front gable behind the tower
    const g = wall(0, Y0, S)
    poly(stone, g, [[-NW, 9], [NW, 9], [NW, NZ], [0, NR + 0.2], [-NW, NZ]], 0)
  }
  // the choir's end wall with the great window
  {
    const f = wall(0, Y1, N)
    poly(stone, f, [[-NW, BASE], [NW, BASE], [NW, NZ], [0, GA], [-NW, NZ]], 0)
    for (const [a, b] of [[-NW, 0], [0, NW]]) {
      const za = a === 0 ? GA : NZ, zb = b === 0 ? GA : NZ
      lime.quad(f.P(a, za - 0.3, 0.1), f.P(b, zb - 0.3, 0.1), f.P(b, zb, 0.1), f.P(a, za, 0.1))
      if (!fine) continue
      lime.quad(f.P(a, za, 0.1), f.P(b, zb, 0.1), f.P(b, zb, -0.5), f.P(a, za, -0.5))
      stone.quad(f.P(b, zb - 0.75, -0.5), f.P(a, za - 0.75, -0.5), f.P(a, za, -0.5), f.P(b, zb, -0.5))
      lime.quad(f.P(b, zb - 0.3, 0), f.P(a, za - 0.3, 0), f.P(a, za - 0.3, 0.1), f.P(b, zb - 0.3, 0.1))
    }
    window(f, 0, 5.3, 8.6, 15.8, 20.2, 0.75, 4, { transom: 11.4 })
    if (fine) band(lime, f, -NW, NW, 0, 0.23, 0.12)
    pinnacle(f, 0, -0.2, 0.28, NR, NR + 0.7, NR + 2.0, 2)
    for (const s of [-5.5, 5.5]) {
      buttress(f, s, 0.8, BASE, [[2.8, 2.1], [6.2, 1.95], [10.2, 1.75], [15.2, 1.15], [18.4, 0.95], [20.2, 0.8]], { 2: 1.8, 5: 1.6 }, { narrow: 0.06, end: 0.3 })
      pinnacle(f, s, 0.25, 0.34, 20.2, 26.0, 30.6, 6)
    }
    for (const sg of [-1, 1]) {
      const w = wall(sg * NW, 0, sg < 0 ? W : E), s = (sg < 0 ? -1 : 1) * 36.0
      buttress(w, s, 0.8, BASE, [[2.8, 2.1], [6.2, 1.95], [10.2, 1.75], [15.2, 1.15], [18.4, 0.95], [20.2, 0.8]], { 2: 1.8, 5: 1.6 }, { narrow: 0.06, end: 0.3 })
      pinnacle(w, s, 0.25, 0.34, 20.2, 26.0, 30.6, 6)
    }
  }

  // ------------------------------------------- the memorial chapel, left rear
  {
    const v: XY[] = [[-7.0, 33.8], [-9.0, 35.4], [-11.9, 36.0], [-14.9, 35.2], [-17.1, 33.0], [-18.0, 29.9], [-18.0, 26.75], [-18.0, 23.6], [-18.0, 20.4], [-18.0, TY1]]
    const top = 9.9
    for (let i = 0; i < v.length - 1; i++) {
      const f = between(v[i], v[i + 1]), c = f.L / 2
      quad(stone, f, 0, f.L, BASE, top)
      band(lime, f, 0, f.L, top - 0.25, top, fine ? 0.14 : 0.08)
      if (fine) { band(lime, f, 0, f.L, 8.4, 8.6, 0.1); band(lime, f, 0, f.L, 0.2, 0.42, 0.12) }
      if (fine) band(lime, f, 0, f.L, -1.7, -1.4, 0.12)
      if (f.L > 2.4) window(f, c, 1.6, 1.0, 5.4, 7.2, 0.42, 2)
      if (!fine) continue
      stone.quad(f.P(f.L, top - 0.6, -0.4), f.P(0, top - 0.6, -0.4), f.P(0, top, -0.4), f.P(f.L, top, -0.4))
      lime.quad(f.P(0, top, 0), f.P(f.L, top, 0), f.P(f.L, top, -0.4), f.P(0, top, -0.4))
    }
    for (let i = 1; i < v.length - 1; i++) {
      // a buttress on each angle, looking out along its bisector
      const a = v[i - 1], b = v[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), f = wall(v[i][0], v[i][1], [(b[0] - a[0]) / L, (b[1] - a[1]) / L])
      buttress(f, 0, 0.52, BASE, fine ? [[0.3, 0.95], [3.6, 0.75], [5.4, 0.6]] : [[5.4, 0.7]], fine ? { 2: 0.8 } : {}, { narrow: 0.03, end: 0.25 })
      pinnacle(f, 0, 0.2, 0.24, 5.4, 10.4, 12.7, 3)
    }
    // the lead roof: a ridge, and a fan over the apse
    const rx = -12.2, rz = 13.6, ze = fine ? 9.4 : top, k = fine ? 0.05 : 0, ins = (p: XY): V3 => [p[0] + (rx - p[0]) * k + XC, p[1] + (30 - p[1]) * k, ze + G]
    const apex: V3 = [rx + XC, 30, rz + G], back: V3 = [rx + XC, TY1, rz + G]
    for (let i = 0; i < 5; i++) lead.tri(ins(v[i]), ins(v[i + 1]), apex)
    lead.quad(ins(v[5]), [v[9][0] + 6 * k + XC, TY1, ze + G], back, apex)
    lead.quad([-NW + XC, TY1, ze + G], [-NW + XC, 33.8, ze + G], apex, back)
  }

  // ---------------------------------------- the sacristy, two flat blocks, right rear
  for (const [y0, y1, z] of [[TY1, 24.2, 5.0], [24.2, 30.3, 5.9]]) {
    const r: XY[] = [[NW, y0], [13.8, y0], [13.8, y1], [NW, y1]]
    for (let i = 0; i < 3; i++) {
      const f = between(r[i], r[i + 1])
      quad(stone, f, 0, f.L, BASE, z); band(lime, f, 0, f.L, z - 0.3, z, fine ? 0.14 : 0.08)
    }
    const t = wall(NW, y0, S)
    lead.quad(t.P(0, z - 0.02), t.P(13.8 - NW, z - 0.02), t.P(13.8 - NW, z - 0.02, -(y1 - y0)), t.P(0, z - 0.02, -(y1 - y0)))
  }

  // ---------------------------------------------- front bay, stair turrets, arcades
  for (const sg of [-1, 1]) {
    // the low bay beside the tower
    const X = 9.9, r: XY[] = sg < 0 ? [[-X, -34.4], [-X, -39.4], [-5, -39.4]] : [[5, -39.4], [X, -39.4], [X, -34.4]]
    for (let i = 0; i < 2; i++) {
      const f = between(r[i], r[i + 1])
      quad(stone, f, 0, f.L, BASE, 6.2); band(lime, f, 0, f.L, 5.95, 6.2, fine ? 0.14 : 0.08); if (fine) band(lime, f, 0, f.L, 0.72, 0.95, 0.12)
    }
    const l = wall(sg * X, -36.9, sg < 0 ? W : E)
    lead.quad(l.P(-2.5, 6.2), l.P(2.5, 6.2), l.P(2.5, 7.6, -4.9), l.P(-2.5, 7.6, -4.9))
    stone.tri(...(sg < 0 ? [l.P(2.5, 6.2), l.P(2.5, 6.2, -4.9), l.P(2.5, 7.6, -4.9)] : [l.P(-2.5, 6.2, -4.9), l.P(-2.5, 6.2), l.P(-2.5, 7.6, -4.9)]) as [V3, V3, V3])

    // the octagonal stair turret
    const cx = sg * 10.9, cy = -32.65, oct = (R: number): XY[] => Array.from({ length: 8 }, (_, i) => [cx + R * Math.cos(((i + 0.5) * Math.PI) / 4), cy + R * Math.sin(((i + 0.5) * Math.PI) / 4)])
    const R = 2.25, o = oct(R), e = oct(R + 0.28)
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8, f = between(o[i], o[j])
      if (f.n[0] * sg < -0.5 && f.n[1] > -0.5) continue
      quad(stone, f, 0, f.L, BASE, 9.1); if (fine) band(lime, f, 0, f.L, 0.72, 0.95, 0.12)
      if (fine) band(lime, f, 0, f.L, 8.3, 8.5, 0.08)
      if (f.n[0] * sg > 0.3) for (const z of fine ? [2.6, 6.2] : [6.2]) {
        if (Math.abs(f.n[1]) > 0.5 && f.n[1] < 0 && z < 6) continue
        quad(lime, f, f.L / 2 - 0.48, f.L / 2 + 0.48, z - 0.25, z + 1.75, 0.03); quad(win, f, f.L / 2 - 0.26, f.L / 2 + 0.26, z, z + 1.5, 0.06)
      }
    }
    const at3 = (p: XY, z: number): V3 => [p[0] + XC, p[1], z + G]
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8
      if (fine) lead.quad(at3(e[i], 8.95), at3(e[j], 8.95), at3(e[j], 9.15), at3(e[i], 9.15))
      lead.quad(at3(o[i], 8.95), at3(o[j], 8.95), at3(e[j], fine ? 8.95 : 9.15), at3(e[i], fine ? 8.95 : 9.15))
      lead.tri(at3(e[i], 9.15), at3(e[j], 9.15), [cx + XC, cy, 11.5 + G])
    }

    // the cloister arcade that ties the chapel to its neighbour: four open bays
    const x0 = 5.35, x1 = sg < 0 ? 26.6 : 29.9, yF = -42.3, yB = -38.4
    for (const [y, u] of [[yF, S], [yB, N]] as [number, XY][]) {
      const f = wall(0, y, u), k = sg * u[0]
      // the innermost bay stands before the front bay's wall, so only its outer face shows
      for (let i = y === yF ? -1 : 0; i < 4; i++) {
        const a = i < 0 ? x0 : i === 0 && y !== yF ? 9.9 : 10.55 + 4.02 * i, b = i < 3 ? 10.55 + 4.02 * (i + 1) : x1, c = k * (12.56 + 4.02 * i)
        pierced(stone, f, Math.min(k * a, k * b), Math.max(k * a, k * b), BASE, 5.3, c, 2.75, BASE, 2.1, 1.85, 0, fine ? 0.75 : y !== yF ? 0 : i < 0 ? 2.9 : yB - yF, lime, fine ? SEG : 2)
        if (fine) {
          const ha = head(c, 2.75, 2.1, 1.85), hb = head(c, 3.35, 2.1, 2.2)
          for (let q = 0; q < ha.length - 1; q++) lime.quad(f.P(...hb[q], 0.1), f.P(...hb[q + 1], 0.1), f.P(...ha[q + 1], 0.1), f.P(...ha[q], 0.1))
          for (let q = 0; q < hb.length - 1; q++) lime.quad(f.P(...hb[q + 1], 0.1), f.P(...hb[q], 0.1), f.P(...hb[q], 0), f.P(...hb[q + 1], 0))
          for (const q of [-1, 1]) quad(lime, f, c + q * 1.525 - 0.15, c + q * 1.525 + 0.15, BASE, 2.1, 0.1)
        }
      }
      const xa = y === yF ? x0 : 9.9, lo = Math.min(k * xa, k * x1), hi = Math.max(k * xa, k * x1)
      band(lime, f, lo, hi, 5.08, 5.3, fine ? 0.14 : 0.08)
      if (fine) band(lime, f, lo, hi, 4.25, 4.4, 0.08)
      for (let i = 0; i < 4; i++) {
        const s = k * (10.55 + 4.02 * i)
        if (fine) buttress(f, s, 0.42, BASE, [[0.7, 0.95], [2.6, 0.75]], {}, { end: 0.3 })
        else if (y === yF) box(stone, f, s - 0.4, s + 0.4, BASE, 2.6, 0.7)
        pinnacle(f, s, fine ? 0.25 : -0.05, fine ? 0.22 : 0.3, fine ? 2.6 : 5.3, fine ? 5.6 : 5.3, 7.7, 3)
      }
      // the inner face of the wall, seen through the arches from the other side
      const inner = wall(0, y === yF ? yF + 0.75 : yB - 0.75, u === S ? N : S)
      if (fine) for (let i = 0; i < 4; i++) {
        const c = -k * (12.56 + 4.02 * i)
        pierced(stone, inner, c - 2.01, c + 2.01, BASE, 5.0, c, 2.75, BASE, 2.1, 1.85, 0, 0.02, stone)
      }
    }
    // ceiling and the low lead roof
    const f = wall(sg * (x0 + x1) / 2, yF, S), h = (x1 - x0) / 2
    if (fine) lime.quad(f.P(-h, 4.7, -3.2), f.P(h, 4.7, -3.2), f.P(h, 4.7, -0.7), f.P(-h, 4.7, -0.7))
    saddle(lead, wall(sg * (x0 + x1) / 2, yF + 0.1, S), -h, h, 1.85, 5.3, 6.4)
    // the end against the neighbouring building
    const ew = wall(sg * x1, (yF + yB) / 2, sg < 0 ? W : E)
    poly(stone, ew, [[-1.95, 4.7], [1.95, 4.7], [1.95, 5.3], [0, 6.4], [-1.95, 5.3]], 0)
    for (const q of [-1, 1]) quad(stone, ew, q > 0 ? 1.2 : -1.95, q > 0 ? 1.95 : -1.2, BASE, 4.7)
  }

  // -------------------------------------------------------------- the tower
  const CY = -40.2, H = 5.35 // centre, and half the width of the wall faces
  const Z = { base: 1.0, belfry: 37.2, cornice: 51.7, crenel: 53.3, merlon: 54.1 }
  const faces: { w: Wall; k: number }[] = [
    { w: wall(0, CY - H, S), k: 0 }, { w: wall(H, CY, E), k: 1 }, { w: wall(0, CY + H, N), k: 2 }, { w: wall(-H, CY, W), k: 3 },
  ]
  for (const { w, k } of faces) {
    const z0 = k === 2 ? 20 : BASE
    quad(stone, w, -H, H, z0, 36.2)
    quad(lime, w, -H, H, 36.2, Z.cornice)
    // the belfry: two tall two-light openings, dark, with a transom
    for (const s of [-1.6, 1.6]) {
      window(w, s, 1.76, 38.5, 45.8, 48.4, 0.42, 2, { glass: dark, transom: 41.1 })
      if (k !== 2) {
        // the long lower lancets
        window(w, s * 0.92, 0.76, 12.3, 16.4, 17.5, 0.36, 1)
        if (fine) bar(w, [s * 0.92, 15.6], [s * 0.92, 17.2], 0.1, 0.1)
      }
      if (fine) quad(dark, w, s * 0.92 - 0.14, s * 0.92 + 0.14, 23.8, 26.3, 0.05)
      if (fine) {
        // an ogee hood over each opening, the pierced band and the blind arches below
        for (const q of [-1, 1]) {
          bar(w, [s + q * 1.25, 46.6], [s + q * 0.62, 48.7], 0.16, 0.1); bar(w, [s + q * 0.62, 48.7], [s, 50.4], 0.16, 0.1)
          const c = s + q * 0.62, circ = Array.from({ length: 8 }, (_, j) => [c + 0.36 * Math.cos((j * Math.PI) / 4), 36.9 + 0.36 * Math.sin((j * Math.PI) / 4)] as P2)
          poly(dark, w, circ, 0.12)
          quad(dark, w, c - 0.07, c + 0.07, 32.6, 34.4, 0.05)
          poly(lime, w, [[c - 0.58, 34.7], [c - 0.45, 34.7], [c, 35.3], [c + 0.45, 34.7], [c + 0.58, 34.7], [c + 0.58, 35.9], [c - 0.58, 35.9]], 0.09)
        }
      } else for (const q of [-1, 1]) bar(w, [s + q * 1.2, 47.2], [s, 50.2], 0.22, 0.09)
    }
    // the deep joints between the shafts and the panels, a tone darker
    for (const s of [-3.0, 0, 3.0]) for (const q of [-1, 1]) quad(stone, w, s + q * 0.3 - 0.06, s + q * 0.3 + 0.06, 38.2, 51.2, 0.03)
    band(lime, w, -3.3, 3.3, 35.9, 36.25, fine ? 0.16 : 0.1)
    if (fine) { quad(lime, w, -3.3, 3.3, 36.2, 37.5, 0.08); band(lime, w, -3.3, 3.3, 37.5, 37.7, 0.16) }
    // the shafts that run up between the openings, starting on corbels
    for (const s of [-3.0, 0, 3.0]) {
      box(lime, w, s - 0.22, s + 0.22, 30.0, 54.4, 0.42, 0, fine, fine)
      if (fine) { pinnacle(w, s, 0.2, 0.3, 54.3, 54.9, 55.6, 0); pinnacle(w, s, 0.2, 0.2, 54.4, 55.1, 57.4, 0) } else pinnacle(w, s, 0.1, 0.32, 54.4, 54.4, 57.5, 0)
      if (fine) { box(lime, w, s - 0.32, s + 0.32, 37.9, 38.3, 0.55, 0, true, true); box(lime, w, s - 0.32, s + 0.32, 41.9, 42.2, 0.5, 0, true, true); pinnacle(w, s, 0.5, 0.17, 38.3, 39.0, 41.8, 3) }
    }
        // the flat strips of stone that run up the wall, one in the middle and one beside each buttress
    if (fine) for (const [s, hw] of [[0, 0.5], [-3.55, 0.35], [3.55, 0.35]]) box(stone, w, s - hw, s + hw, z0, s ? 36.2 : 30.0, 0.22, 0, true)
    // cornice and battlements
    band(lime, w, -H, H, Z.cornice - 0.3, Z.cornice, fine ? 0.35 : 0.28)
    quad(lime, w, -H, H, Z.cornice, Z.crenel, 0.05)
    const inner = -0.45
    lime.quad(w.P(H, Z.cornice - 0.6, inner), w.P(-H, Z.cornice - 0.6, inner), w.P(-H, Z.crenel, inner), w.P(H, Z.crenel, inner))
    lime.quad(w.P(-H, Z.crenel, 0.05), w.P(H, Z.crenel, 0.05), w.P(H, Z.crenel, inner), w.P(-H, Z.crenel, inner))
    for (const s of [-1.55, 1.55]) for (const [c, hw, zt] of fine ? [[s, 0.58, Z.merlon], [s - 1.28, 0.2, Z.merlon], [s + 1.28, 0.2, Z.merlon]] : [[s, 0.62, Z.merlon + 0.15]]) {
      box(lime, w, c - hw, c + hw, Z.crenel, zt, 0.05, fine ? inner : -0.3)
      if (fine) lime.quad(w.P(c + hw, Z.crenel, inner), w.P(c - hw, Z.crenel, inner), w.P(c - hw, zt, inner), w.P(c + hw, zt, inner))
      if (fine && hw > 0.5) quad(lime, w, c - hw - 0.05, c + hw + 0.05, zt - 0.14, zt, 0.1)
    }

    // the angle buttresses, two to a face, stepping back as they rise
    for (const q of [-1, 1]) {
      const s = q * 4.75, stages: P2[] = [[5.2, 2.85], [12.8, 2.75], [18.7, 2.25], [25.1, 2.05], [31.7, 1.72], [36.3, 1.52], [41.6, 1.06]]
      const gab = { 1: 1.6, 3: 1.75, 5: 1.45, 6: 1.35 } as Record<number, number>
      // above the belfry floor they turn from stone to limestone shafts
      buttress(w, s, 0.86, k === 2 ? 20 : BASE, k === 2 ? stages.slice(3) : stages, k === 2 ? { 0: 1.75, 2: 1.45, 3: 1.35 } : gab, { narrow: k === 2 ? 0.055 : 0.05, end: 0.62 })
      pinnacle(w, s, 0.55, 0.24, 41.6, 46.6, 49.3, 3)
      if (k !== 2 && fine) {
        box(lime, w, s - 0.96, s + 0.96, BASE, Z.base, 3.0, 0, true)
        if (fine) { box(lime, w, s - 0.92, s + 0.92, 4.4, 4.6, 2.93, 0, true, true); box(lime, w, s - 0.93, s + 0.93, 1.75, 2.0, 2.95, 0, true, true) }
      }
      if (fine) for (const [a, b] of [[37.5, 41.2]]) for (const e of [-1, 1]) quad(lime, w, s + e * 0.46 - 0.1, s + e * 0.46 + 0.1, a, b, 1.1)
    }
  }
  // corner turrets: octagonal shafts, cornice, open lantern, spirelet
  for (const [sx, sy] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
    const cx = sx * 4.62, cy = CY + sy * 4.62
    const oct = (a: number, z: number): V3[] => Array.from({ length: 8 }, (_, i) => {
      const R = a / Math.cos(Math.PI / 8), t = ((i + 0.5) * Math.PI) / 4
      return [cx + XC + R * Math.cos(t), cy + R * Math.sin(t), z + G] as V3
    })
    if (!fine) lime.loft([oct(1.3, 37.2), oct(1.36, 52.6), oct(1.1, 52.9), oct(0.95, 58.6)])
    if (!fine) spike(lime, [oct(0.95, 58.6), oct(0.75, 60.5), oct(0.5, 60.9), oct(0.04, 64.0)])
    if (fine) lime.loft([oct(1.3, 37.2), oct(1.3, 52.2), oct(1.44, 52.4), oct(1.44, 52.7), oct(1.16, 53.0), oct(1.12, 55.4), oct(1.0, 55.7), oct(1.0, 58.4)])
    if (fine) lime.loft([oct(1.0, 58.4), oct(0.8, 58.9), oct(0.8, 60.4), oct(0.9, 60.5), oct(0.53, 60.9)])
    if (fine) spike(lime, [oct(0.53, 60.9), oct(0.17, 63.2), oct(0.27, 63.4), oct(0.03, 64.0)])
    const r = oct(1.3, 0).map((p) => [p[0] - XC, p[1]] as XY), rl = oct(0.8, 0).map((p) => [p[0] - XC, p[1]] as XY), rm = oct(1.0, 0).map((p) => [p[0] - XC, p[1]] as XY)
    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8, f = between(r[i], r[j])
      const out = f.n[0] * sx > -0.2 && f.n[1] * sy > -0.2
      if (out) quad(stone, f, 0, f.L, sy > 0 ? 18 : BASE, 37.2)
      if (out && fine) {
        // strips of Duke stone up the limestone faces, and pale panels over them
        quad(stone, f, 0.24, f.L - 0.24, 38.4, 42.6, 0.03); quad(stone, f, 0.24, f.L - 0.24, 43.6, 48.6, 0.03)
        band(lime, f, 0.1, f.L - 0.1, 51.0, 51.2, 0.08)
      }
      // the lantern's slit openings
      const a = between(rm[i], rm[j]), b = between(rl[i], rl[j])
      if (fine || i % 2 === 1) quad(dark, a, a.L / 2 - (fine ? 0.09 : 0.15), a.L / 2 + (fine ? 0.09 : 0.15), 56.1, 58.0, 0.03)
      if (fine) {
        quad(dark, b, b.L / 2 - 0.08, b.L / 2 + 0.08, 59.1, 60.2, 0.03)
        const c = between(oct(1.12, 0).map((p) => [p[0] - XC, p[1]] as XY)[i], oct(1.12, 0).map((p) => [p[0] - XC, p[1]] as XY)[j])
        pinnacle(c, 0, -0.02, 0.12, 53.0, 57.4, 58.9, 0)
        if (i % 2) pinnacle(b, 0, 0.02, 0.09, 58.6, 60.3, 61.3, 0)
      } else if (i % 2 === 0) pinnacle(between(oct(1.12, 0).map((p) => [p[0] - XC, p[1]] as XY)[i], oct(1.12, 0).map((p) => [p[0] - XC, p[1]] as XY)[j]), 0.45, -0.02, 0.2, 52.8, 52.8, 58.9, 0)
    }
  }
  {
    const f = wall(-4.9, CY - 4.9, S)
    lead.quad(f.P(0, Z.cornice - 0.6), f.P(9.8, Z.cornice - 0.6), f.P(9.8, Z.cornice - 0.6, -9.8), f.P(0, Z.cornice - 0.6, -9.8))
    // the stair head on the tower's roof
    const r = wall(-1.9, CY + 1.0, S)
    if (fine) { box(lime, r, 0, 2.4, 51.1, 53.0, 0, -2.4, true); box(lime, wall(0.5, CY + 3.4, N), 0, 2.4, 51.1, 53.0, 0, -2.4, false) }
  }

  // ------------------------------------------------------- the portal and steps
  {
    const w = wall(0, CY - H, S), d = 2.0, FL = 0.8
    pierced(lime, w, -3.95, 3.95, FL, 10.4, 0, 5.2, FL, 4.9, 3.6, d, 0.45, stone)
    // a second order, stepped back
    const back = { ...w, P: (s: number, z: number, o = 0) => w.P(s, z, d - 0.45 + o) }
    pierced(lime, back, -2.6, 2.6, FL, 8.5, 0, 4.2, FL, 4.9, 2.65, 0, 0.9, stone)
    // tympanum, doors and the two traceried lights over them
    const deep = { ...w, P: (s: number, z: number, o = 0) => w.P(s, z, d - 1.35 + o) }
    quad(stone, deep, -2.1, 2.1, FL, 7.6) // in deep shade, so a tone darker than the limestone
    for (const s of [-0.98, 0.98]) {
      quad(oak, deep, s - 0.82, s + 0.82, FL, 3.65, 0.05)
      poly(win, deep, [[s - 0.8, 4.05], [s + 0.8, 4.05], ...head(s, 1.6, 4.1, 1.25)], 0.05)
      if (fine) {
        ring(deep, [[s - 0.8, 4.05], [s + 0.8, 4.05], ...head(s, 1.6, 4.1, 1.25)], [[s - 0.95, 3.9], [s + 0.95, 3.9], ...head(s, 1.9, 4.1, 1.5)], 0.16, 0.05)
        bar(deep, [s - 0.75, 4.12], [s, 4.95], 0.09, 0.09); bar(deep, [s + 0.75, 4.12], [s, 4.95], 0.09, 0.09); quad(lime, deep, s - 0.03, s + 0.03, FL, 3.65, 0.08)
      }
    }
    pinnacle(deep, 0, 0.18, 0.2, 5.2, 6.4, 7.1, 0)
    // the top of the frontispiece: a coping, the saints in their niches, shafts at the sides
    lime.quad(w.P(-3.95, 10.4, d), w.P(3.95, 10.4, d), w.P(3.95, 10.4, 0), w.P(-3.95, 10.4, 0))
    if (fine) {
      band(lime, { ...w, P: (s, z, o = 0) => w.P(s, z, d + o) }, -3.95, 3.95, 10.1, 10.4, 0.15)
      const front: Wall = { ...w, P: (s, z, o = 0) => w.P(s, z, d + o) }
      const ha = head(0, 5.2, 4.9, 3.6), hb = head(0, 5.9, 4.9, 4.05)
      for (let q = 0; q < ha.length - 1; q++) {
        lime.quad(front.P(...hb[q], 0.16), front.P(...hb[q + 1], 0.16), front.P(...ha[q + 1], 0.16), front.P(...ha[q], 0.16))
        lime.quad(front.P(...hb[q + 1], 0.16), front.P(...hb[q], 0.16), front.P(...hb[q], 0), front.P(...hb[q + 1], 0))
        lime.quad(front.P(...ha[q], 0.16), front.P(...ha[q + 1], 0.16), front.P(...ha[q + 1], 0), front.P(...ha[q], 0))
      }
      // the shadow line outside the arch's moulding, and the panels between the niches
      const hc = head(0, 6.2, 4.9, 4.25), hd = head(0, 5.9, 4.9, 4.05)
      for (let q = 0; q < hc.length - 1; q++) stone.quad(front.P(...hc[q], 0.03), front.P(...hc[q + 1], 0.03), front.P(...hd[q + 1], 0.03), front.P(...hd[q], 0.03))
      for (const s of [-1.02, 1.02, -2.65, 2.65]) for (const q of [-0.24, 0.24]) quad(stone, front, s + q - 0.05, s + q + 0.05, Math.abs(s) > 2 ? 8.4 : 9.4, 10.0, 0.03)
      const figure = (s: number, z: number, h: number) => {
        // a robed figure: corbel, body, shoulders, head, under a canopy
        const lathe = (prof: P2[]) => {
          const rg = prof.map(([r, zz]) => Array.from({ length: 6 }, (_, i) => front.P(s + r * Math.cos((i * Math.PI) / 3), z + zz, 0.32 + r * 0.8 * Math.sin((i * Math.PI) / 3 + Math.PI))) as V3[])
          spike(lime, rg)
        }
        lathe([[0.06, -0.6], [0.3, -0.12], [0.3, 0], [0.24, 0.02], [0.2, h * 0.45], [0.27, h * 0.76], [0.1, h * 0.84], [0.13, h * 0.92], [0.03, h]])
        for (const q of [-1, 1]) box(lime, front, s + q * 0.42 - 0.07, s + q * 0.42 + 0.07, z - 0.3, z + h + 0.5, 0.3, 0)
        box(lime, front, s - 0.42, s + 0.42, z + h + 0.12, z + h + 1.0, 0.62, 0, true, true)
      }
      figure(0, 9.1, 2.0); figure(-1.95, 8.4, 1.5); figure(1.95, 8.4, 1.5)
    } else {
      // the raised niche in the middle, over the arch's point
      box(lime, w, -0.55, 0.55, 8.7, 12.2, d + 0.3, 0, true, true)
      for (const s of [-1.95, 1.95]) box(lime, w, s - 0.35, s + 0.35, 8.0, 11.0, d + 0.2, 0, true, true)
    }
    for (const s of [-3.4, 3.4]) { box(lime, w, s - 0.5, s + 0.5, FL, 6.4, d + 0.35, 0, false); pinnacle({ ...w, P: (a, z, o = 0) => w.P(a, z, d - 0.1 + o) }, s, 0, 0.42, 6.4, 10.4, 12.0, fine ? 3 : 0) }
    if (fine) for (const s of [-4.75, 4.75]) {
      const l: Wall = { ...w, P: (a, z, o = 0) => w.P(a, z, 2.75 + o) }
      box(win, l, s - 0.17, s + 0.17, 3.5, 4.35, 0.42, 0.1, false, true); box(dark, l, s - 0.24, s + 0.24, 4.35, 4.55, 0.5, 0, true, true); box(dark, l, s - 0.05, s + 0.05, 3.3, 3.5, 0.32, 0, true, true)
    }
    // the front steps, running down to the lowest ground so they never float
    const n = fine ? 5 : 2
    for (let i = 0; i < n; i++) box(lime, w, -5.0 - (i * 0.9) / n, 5.0 + (i * 0.9) / n, BASE, FL - (FL * i) / n, 3.1 + ((i + 1) * 3.1) / n - 0.6, i ? 3.1 + (i * 3.1) / n - 0.6 : 0, true)
  }

  // ---------------------------------------------------------------- night
  // The tower is floodlit white, strongest from the clerestory to the belfry;
  // the pinnacles catch the light and the long walls stay dim.
  const lit = (p: V3, n: V3) => {
    const x = p[0] - XC, z = p[2] - G, up = n[2] > 0.7 ? 0.35 : 1
    if (p[1] < -33.2 && Math.abs(x) < 8.6 && !(p[1] > -34.9 && z < 27.5)) return up * (z < 8 ? 0.3 : z < 24 ? 0.3 + (0.6 * (z - 8)) / 16 : z < 40 ? 0.9 : 0.75)
    if (z > 24) return 0.6 * up
    return z > 0 ? 0.12 * up : 0.05
  }
  return [
    { part: stone, material: { ...finish('duke-stone', 0xac9f89), floodlight: lit } },
    { part: lime, material: { ...finish('limestone', 0xe9dfc9), floodlight: lit } },
    { part: lead, material: finish('lead-roof', 0xa9b0b2) },
    { part: win, material: PALETTE.window },
    { part: oak, material: finish('oak', 0xb98a56) },
    { part: dark, material: finish('opening', 0x6b7075) },
  ]
}

if (import.meta.main) {
  for (const [fine, file, maxTri, maxBytes] of [[false, 'dur-duke-chapel.glb', 8000, 250_000], [true, 'dur-duke-chapel.detail.glb', 40000, 1_500_000]] as [boolean, string, number, number][]) {
    const parts = build(fine), tri = parts.reduce((s, x) => s + x.part.triangles, 0)
    const glb = writeGlb('Duke University Chapel', parts, { frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING })
    console.log(file, tri, 'triangles', glb.length, 'bytes', parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
    if (tri > maxTri || glb.length > maxBytes) console.error('OVER BUDGET')
    await Bun.write(new URL(`../models/${file}`, import.meta.url).pathname, glb)
  }
}
