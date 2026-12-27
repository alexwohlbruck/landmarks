// Grundtvig's Church (Grundtvigs Kirke), Bispebjerg, Copenhagen. CC0-1.0.
// bun generators/copenhagen-grundtvigs-kirke.ts
// Writes models/copenhagen-grundtvigs-kirke.glb and models/copenhagen-grundtvigs-kirke.detail.glb.
//
// Map frame: x along the nave towards the apse (bearing 91.3), y to the north
// side, z up, metres; the placement's bearing 1.3 turns it onto the map.
// Origin: the area centroid of OSM way/25523430. P. V. Jensen-Klint, 1921-40,
// finished by Kaare Klint.
//
// Sources
// - OSM way/25523430 (outline) and its building:parts way/1011110604 to
//   1011110641 and 1090333437 to 1090333439: the plan, the bays, the apse and
//   its four fins, the ridges at 30 and 49 m.
//   https://www.openstreetmap.org/way/25523430
// - Published: tower 49 m, 76 m long, 35 m wide (Wikipedia,
//   https://en.wikipedia.org/wiki/Grundtvig%27s_Church).
// - Terrain (Mapterhorn): level within about 0.5 m round the walls.
// - Photos, Wikimedia Commons:
//   - "09-07-29-i1-Grundtvigs kirken (København)", Bococo, CC BY-SA 3.0
//     https://commons.wikimedia.org/wiki/File:09-07-29-i1-Grundtvigs_kirken_(K%C3%B8benhavn).jpg
//   - "Grundtvigs Kirke 2017-04-22", Guillaume Baviere, CC BY-SA 2.0
//     https://commons.wikimedia.org/wiki/File:Grundtvigs_Kirke_2017-04-22.jpg
//   - "Grundtvigs Kirke (West Face - 03)", Doyle of London, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Grundtvigs_Kirke_(West_Face_-_03).jpg
//   - "Grundtvigs Kirke (West Face Detail - 01)", Doyle of London, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Grundtvigs_Kirke_(West_Face_Detail_-_01).jpg
//   - "Grundtvigs Kirke (Southwest View - 01)", Doyle of London, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Grundtvigs_Kirke_(Southwest_View_-_01).jpg
//   - "Grundtvigs Kirke (South Face - 01)", Doyle of London, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Grundtvigs_Kirke_(South_Face_-_01).jpg
//   - "Grundtvigs Kirke (South Face - East End - 01)", Doyle of London, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Grundtvigs_Kirke_(South_Face_-_East_End_-_01).jpg
//   - "Grundtvigs Kirke Copenhagen 2", Jan Rasmussen, Public domain
//     https://commons.wikimedia.org/wiki/File:Grundtvigs_Kirke_Copenhagen_2.jpg
//   - "09-07-29-i91-Grundtvigs kirken (København)", Bococo, CC BY-SA 3.0
//     https://commons.wikimedia.org/wiki/File:09-07-29-i91-Grundtvigs_kirken_(K%C3%B8benhavn).jpg
//   - "09-07-29-i6-Grundtvigs kirken (København)", Bococo, CC BY-SA 3.0
//     https://commons.wikimedia.org/wiki/File:09-07-29-i6-Grundtvigs_kirken_(K%C3%B8benhavn).jpg
//   - "Grundtvigskirken-nord-2005", unknown (Danish Wikipedia uploader), CC BY-SA 3.0
//     https://commons.wikimedia.org/wiki/File:Grundtvigskirken-nord-2005.jpg
//   - "Grundtvigs Kirke - rear side detail", Esther Westerveld, CC BY 2.0
//     https://commons.wikimedia.org/wiki/File:Grundtvigs_Kirke_-_rear_side_detail.jpg
//   - "Grundtvig Church Front", BBQ14, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Grundtvig_Church_Front.jpg
//   - "Grundtvigs Kirke (West Face at a Distance - 01)", Doyle of London, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Grundtvigs_Kirke_(West_Face_at_a_Distance_-_01).jpg
//   - "Altarraum-in-der-Grundtvigskirche", Nortix08, CC BY-SA 4.0
//     https://commons.wikimedia.org/wiki/File:Altarraum-in-der-Grundtvigskirche.jpg
//
// Ground: Mapterhorn has a false hole 2.5 m deep under the nave (x 5 to 25);
// no photo shows one, and the street round the church is level. The map stands
// a model on the lowest ground under it, so the walls, buttresses and plinth
// run 2.8 m further down (FOOT) and everything above the ground line is lifted
// by as much. That extra depth is only for the hole. Heights in this file are
// above the real ground: the tower is its published 49 m there, 51.8 m in the
// GLB from y = 0.
//
// Counted in the photos: the tower's middle gable has 7 tops a side and 12
// slots, all 12 opened by the belfry; each side gable 6 tops outwards and 7
// slots, 6 of them open; the porch gable 13 tops a side; each aisle gable a
// pair of peaks and 15 slots.
// Photo-scaled (from the OSM widths and the 49 m tower, about +-0.5 m): every
// step, slot, opening and sill; the side gables' tops at 41.4 m, the porch at
// 15 m, the tower's eaves at 32 m, the aisle gables at 21.9 m, the aisle eaves
// at 14 m, the apse eaves at 20 m, the roundel at 24.4 m.
// Taken from symmetry: the north side of the apse (behind trees in the north
// photo); the bay east of the middle on the south side has basement windows.
// The east window is known from inside only ("Altarraum", below).
// OSM's aisle roof of 45 degrees is too flat against the photos; 53 is used.
// Colours: the brick from the sunlit photos, pulled light; its weathered dark
// caps, the granite plinth and the slots share one darker brick. The belfry's
// openings are dark by day and night. No licensed night photo was found, so
// nothing is floodlit.
// Left out: gutters and downpipes, the skylight and vents in the porch roof,
// the leaded grids (a mullion and a few bars stand for them), the plinth's
// lunettes under the chancel, the broken tile cap on the south stair (built as
// the whole one on the north), the housing of Paa Bjerget, which stands apart.
import { Part, type MaterialSpec, type V3 } from './mesh'
import { writeClosed } from './copenhagen-backs'
import { finish, PALETTE } from './palette'
import { bandTris, planar, report, type XY } from './sf-de-young'

const ID = 'copenhagen-grundtvigs-kirke'
/** Depth of the walls' foot below the real ground (see "Ground" above). */
const FOOT = 2.8

/** A wall: `o` its middle in plan, `u` to the viewer's right, `n` outwards. */
export type Face = { o: XY; u: XY; n: XY }
export const at = (f: Face, s: number, d: number, z: number): V3 => [f.o[0] + f.u[0] * s + f.n[0] * d, f.o[1] + f.u[1] * s + f.n[1] * d, z]
export const face = (x: number, y: number, nx: number, ny: number): Face => { const l = Math.hypot(nx, ny); return { o: [x, y], n: [nx / l, ny / l], u: [-ny / l, nx / l] } }
/** The wall from a to b, seen from the right of a→b (counter-clockwise plans). */
export const wallOf = (a: XY, b: XY): Face => face((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, b[1] - a[1], a[0] - b[0])

export const poly = (p: Part, f: Face, d: number, pts: XY[]) => planar(p, at(f, 0, d, 0), [f.u[0], f.u[1], 0], [0, 0, 1], pts)
export const rect = (s: number, w: number, z0: number, z1: number): XY[] => [[s - w / 2, z0], [s + w / 2, z0], [s + w / 2, z1], [s - w / 2, z1]]
/** A wall face with holes, cut into upright strips at every corner. */
export const cut = (p: Part, f: Face, d: number, rings: XY[][]) => {
  for (const t of bandTris(rings.map((r) => r.map(([s, z]) => [z, s] as XY)))) {
    const [a, b, c] = t.map(([z, s]) => at(f, s, d, z)); p.tri(a, c, b)
  }
}
/** The rim of an outline between two depths: outward for a block, inward for a hole. */
export const rim = (p: Part, f: Face, ring: XY[], d0: number, d1: number, skip: (a: XY, b: XY) => boolean = () => false) => ring.forEach((a, i) => {
  const b = ring[(i + 1) % ring.length]
  if (!skip(a, b)) p.quad(at(f, a[0], d0, a[1]), at(f, b[0], d0, b[1]), at(f, b[0], d1, b[1]), at(f, a[0], d1, a[1]))
})
/** A round head: jambs from z0, the crown at z1. */
export const round = (s: number, w: number, z0: number, z1: number, n: number): XY[] => {
  const r = w / 2
  return [[s - r, z0], [s + r, z0], ...Array.from({ length: n + 1 }, (_, k) => [s + r * Math.cos((Math.PI * k) / n), z1 - r + r * Math.sin((Math.PI * k) / n)] as XY)]
}
/** The church's low pointed head, `rise` high. */
export const lancet = (s: number, w: number, z0: number, z1: number, n: number, rise = w * 0.55): XY[] => {
  const r = w / 2, R = (r * r + rise * rise) / (2 * r), c = R - r, a = Math.atan2(rise, c)
  const right = Array.from({ length: n + 1 }, (_, k) => [s - c + R * Math.cos((a * k) / n), z1 - rise + R * Math.sin((a * k) / n)] as XY)
  return [[s - r, z0], [s + r, z0], ...right, ...right.slice(0, -1).reverse().map(([x, z]) => [2 * s - x, z] as XY)]
}

export function build(detail: boolean) {
  const brick = new Part(), shade = new Part(), win = new Part(), tile = new Part(), oak = new Part(), dark = new Part()

  const block = (p: Part, f: Face, s: number, w: number, z0: number, z1: number, d0: number, d1: number, top: Part = p) => {
    const q = rect(s, w, z0, z1)
    poly(p, f, d1, q)
    for (let i = z0 < 0.01 ? 1 : 0; i < 4; i++) { const a = q[i], b = q[(i + 1) % 4]; (i === 2 ? top : p).quad(at(f, a[0], d0, a[1]), at(f, b[0], d0, b[1]), at(f, b[0], d1, b[1]), at(f, a[0], d1, a[1])) }
  }
  /** A buttress: [top, projection] from the ground up, each stage shedding back over a slope. */
  const buttress = (f: Face, s: number, w: number, st: XY[], back = 0) => {
    const prof: XY[] = [[back, 0]]
    st.forEach(([z, d], k) => { prof.push([d, k ? st[k - 1][0] : 0], [d, z - (d - (st[k + 1]?.[1] ?? back)) * 1.2]) })
    prof.push([back, st[st.length - 1][0]])
    const g: Face = { o: at(f, s, 0, 0).slice(0, 2) as XY, u: f.n, n: [-f.u[0], -f.u[1]] }, h: Face = { ...g, u: [-f.n[0], -f.n[1]], n: f.u }
    poly(brick, g, w / 2, prof); poly(brick, h, w / 2, prof.map(([d, z]) => [-d, z] as XY))
    for (let i = 1; i < prof.length - 1; i++) {
      const [a, b] = [prof[i], prof[i + 1]]
      brick.quad(at(f, s - w / 2, a[0], a[1]), at(f, s + w / 2, a[0], a[1]), at(f, s + w / 2, b[0], b[1]), at(f, s - w / 2, b[0], b[1]))
    }
    if (detail) block(shade, f, s, w + 0.1, 0, 0.75, back, st[0][1] + 0.05)
  }
  const poly3 = (p: Part, ...v: V3[]) => { for (let i = 1; i + 1 < v.length; i++) p.tri(v[0], v[i], v[i + 1]) }

  // --- the wall with slots: what every gable here is made of ----------------
  /** A slot: centre, width, sill, head, an opening in it, and whether its head is a twin. */
  type Slot = { s: number; w: number; z0: number; z1: number; open?: XY; twin?: number }
  /** A stepped outline: [half width, top] from the apex out; `mid` lowers the middle for a double gable. */
  const DEEP = 0.4
  const slots = (f: Face, d: number, list: Slot[], real: boolean): XY[][] => list.map((q) => {
    const ring = detail ? round(q.s, q.w, q.z0, q.z1, 4) : rect(q.s, q.w, q.z0, q.z1)
    if (!real) { poly(shade, f, d + 0.04, ring); return [] }
    rim(shade, f, ring, d, d - DEEP)
    if (q.open) {
      const [a, b] = q.open
      poly(shade, f, d - DEEP, rect(q.s, q.w, q.z0, a))
      if (b < q.z1 - 0.1) poly(shade, f, d - DEEP, [[q.s - q.w / 2, b], [q.s + q.w / 2, b], ...ring.slice(2)])
      poly(dark, f, d - DEEP, rect(q.s, q.w, a, b))
    } else poly(shade, f, d - DEEP, ring)
    if (q.twin && detail) block(brick, f, q.s, 0.17, q.z1 - q.twin, q.z1 - 0.12, d - DEEP, d - 0.02)
    return ring
  })
  /** The steps of an outline get their own projecting brick caps. */
  const caps = (f: Face, ring: XY[], d0: number, d1: number, zmin: number) => {
    ring.forEach((a, i) => {
      const b = ring[(i + 1) % ring.length]
      if (Math.abs(a[1] - b[1]) > 0.01 || a[1] < zmin || b[0] > a[0]) return
      const s = (a[0] + b[0]) / 2, w = a[0] - b[0]
      if (detail) {
        block(shade, f, s, w + 0.12, a[1] - 0.2, a[1] + 0.06, d0 - 0.08, d1 + 0.08, brick)
        poly(shade, { o: f.o, u: [-f.u[0], -f.u[1]], n: [-f.n[0], -f.n[1]] }, 0.08 - d0, rect(-s, w + 0.12, a[1] - 0.2, a[1] + 0.06))
      }
      else if (w > 0.2) poly(shade, f, d1 + 0.04, rect(s, w, a[1] - 0.24, a[1]))
    })
  }
  /** A stepped gable wall standing `t` thick, its front at depth d, cut through by `slots`. */
  const gable = (f: Face, d: number, t: number, ring: XY[], list: Slot[], real: boolean, zBack: number, holes: XY[][] = []) => {
    const cuts = slots(f, d, list, real).filter((r) => r.length)
    cut(brick, f, d, [ring, ...cuts, ...holes])
    rim(brick, f, ring, d - t, d, (a, b) => a[1] < 0.01 && b[1] < 0.01)
    // the back of the parapet, above the roof
    const back: Face = { o: f.o, u: [-f.u[0], -f.u[1]], n: [-f.n[0], -f.n[1]] }
    const up: XY[] = ring.map(([s, z]) => [-s, Math.max(z, zBack)] as XY).reverse()
    cut(brick, back, t - d, [up.filter((p, i) => { const q = up[(i + 1) % up.length]; return Math.hypot(p[0] - q[0], p[1] - q[1]) > 0.01 })])
    caps(f, ring, d - t, d, zBack)
  }
  /** Half-steps [outer edge, top] to a full symmetric outline over a foot. */
  const stepped = (c: number, st: XY[], foot: XY[]): XY[] => {
    const R: XY[] = [...foot]
    for (let k = st.length - 1; k >= 0; k--) { R.push([st[k][0], R[R.length - 1][1]], [st[k][0], st[k][1]]) }
    const clean = R.filter((p, i) => !i || Math.hypot(p[0] - R[i - 1][0], p[1] - R[i - 1][1]) > 0.001)
    return [...clean.map(([s, z]) => [c + s, z] as XY), ...[...clean].reverse().map(([s, z]) => [c - s, z] as XY)]
  }

  /** A deep window or door: stepped brick reveals in the detail model, flush in the low one. */
  type Hole = { ring: (grow: number) => XY[]; fill: Part; reveals: number; step: number; sill?: boolean; bars?: [number, number[], XY] }
  const opening = (f: Face, d: number, h: Hole): XY[] | null => {
    if (!detail) { poly(shade, f, d + 0.04, h.ring(h.reveals * 0.75)); poly(h.fill, f, d + 0.08, h.ring(0)); return null }
    const outer = h.ring(h.reveals)
    for (let k = 0; k < h.step; k++) {
      const a = h.ring(h.reveals * (1 - k / h.step)), b = h.ring(h.reveals * (1 - (k + 1) / h.step)), z = d - k * 0.28
      rim(k ? shade : brick, f, a, z, z - 0.28)
      if (k < h.step - 1) cut(brick, f, z - 0.28, [a, b]); else cut(shade, f, z - 0.28, [a, h.ring(0)])
    }
    const back = d - h.step * 0.28
    poly(h.fill, f, back + 0.03, h.ring(0))
    if (h.bars) {
      const [s, zs, [w, top]] = h.bars, z0 = h.ring(0)[0][1]
      poly(shade, f, back + 0.06, rect(s, 0.13, z0, top - 0.1))
      for (const z of zs) poly(shade, f, back + 0.06, rect(s, w, z - 0.06, z + 0.06))
    }
    return outer
  }
  const lancetHole = (s: number, w: number, z0: number, z1: number, reveals = 0.3): Hole => {
    const n = Math.max(2, Math.round((z1 - z0) / 1.7))
    return { ring: (g) => lancet(s, w + 2 * g, z0 - g * (detail ? 1.6 : 1), z1 + g, detail ? 4 : 2), fill: win, reveals, step: 2, bars: [s, Array.from({ length: n - 1 }, (_, k) => z0 + ((k + 1) * (z1 - w * 0.55 - z0)) / (n - 1)), [w, z1]] }
  }
  const roundHole = (s: number, w: number, z0: number, z1: number, fill: Part, reveals = 0.25, step = 2): Hole =>
    ({ ring: (g) => round(s, w + 2 * g, fill === oak ? 0 : z0 - g, z1 + g, detail ? 8 : 6), fill, reveals, step })
  /** A plain wall between two plan points with openings. */
  const wall = (a: XY, b: XY, z0: number, z1: number, holes: (f: Face) => Hole[] = () => []) => {
    const f = wallOf(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1])
    cut(brick, f, 0, [rect(0, L, z0, z1), ...(holes(f).map((h) => opening(f, 0, h)).filter(Boolean) as XY[][])])
    return f
  }
  const plinth = (f: Face, s: number, w: number, d = 0) => { if (detail) block(shade, f, s, w, 0, 0.75, d, d + 0.06) }

  // --- the tower, west and east faces --------------------------------------
  const RI = 6.95 // the side gables' ridge
  // from the apex out: [outer edge, top]
  const CEN: XY[] = [0.87, 1.73, 2.49, 3.22, 3.86, 4.46, 5.05].map((e, k) => [e, 49 - 1.27 * k])
  const SID: XY[] = [0.82, 1.58, 2.26, 2.85, 3.38, 3.88].map((e, k) => [e, 41.4 - 1.31 * k])
  const cs = [0.41, 1.22, 2.02, 2.78, 3.47, 4.13], W = detail ? 0.42 : 0.46
  const cenSlots = (z: (k: number) => number): Slot[] => cs.flatMap((e, k) => [-1, 1].map((q) => ({ s: q * e, w: W, z0: z(k), z1: CEN[k + 1][1] - 0.3 })))
  const FLANK = 10.75
  for (const west of [true, false]) {
    const f = west ? face(-29.6, 0, -1, 0) : face(-17.2, 0, 1, 0)
    // centre: a tall slab that gathers in towards its gable
    const sides: XY[] = detail
      ? [[6.2, 0], [6.2, 22.2], [5.92, 22.7], [5.92, 29.1], [5.64, 29.6], [5.64, 33.6], [5.35, 34.1], [5.35, 37.2], [5.05, 37.7]]
      : [[6.2, 0], [6.2, 22.2], [5.64, 23.2], [5.64, 33.6], [5.05, 34.6]]
    const ring = stepped(0, CEN, west ? sides : [[6.2, 24], ...sides.filter((p) => p[1] > 24)])
    const list = cenSlots((k) => 30.4 - 0.82 * k)
    list.forEach((q, i) => { const k = i >> 1; q.open = [q.z0, 37.2 - 1.06 * k] })
    const holes: XY[][] = []
    if (west) {
      // the blind roundel: a pale disc in stepped rings
      const ro = (r: number, n = detail ? 24 : 14): XY[] => Array.from({ length: n }, (_, k) => [r * Math.cos((2 * Math.PI * k) / n), 24.4 + r * Math.sin((2 * Math.PI * k) / n)] as XY)
      if (detail) {
        holes.push(ro(1.9))
        ;[1.9, 1.76, 1.62, 1.48].forEach((r, k, A) => { rim(shade, f, ro(r), -0.2 * k, -0.2 * (k + 1)); if (A[k + 1]) cut(k % 2 ? brick : shade, f, -0.2 * (k + 1), [ro(r), ro(A[k + 1])]) })
        poly(brick, f, -0.8, ro(1.48))
      } else { poly(shade, f, 0.04, ro(1.95)); poly(brick, f, 0.09, ro(1.45)) }
    }
    gable(f, 0, 1.0, ring, list, west || detail, 40, holes)
    if (west) { plinth(f, -5.9, 0.6); plinth(f, 5.9, 0.6) }
    // the two side gables, set back behind it
    for (const q of [-1, 1]) {
      const g = west ? face(-28.6, 0, -1, 0) : face(-17.4, 0, 1, 0)
      const c = q * RI
      const inner: XY[] = SID.slice(0, 3)
      const out: XY[] = [[FLANK - RI, west ? 0 : 14], ...SID.slice().reverse().flatMap(([e, z], i, A): XY[] => [[e, i ? A[i - 1][1] : z], [e, z]])]
      const half: XY[] = [...out.filter((p, i) => !i || p[0] !== out[i - 1][0] || p[1] !== out[i - 1][1]), ...inner.flatMap(([e, z], i): XY[] => [[-e, z], [-e, inner[i + 1]?.[1] ?? (west ? 0 : 14)]])]
      const R = half.map(([s, z]) => [c + q * s, z] as XY)
      const ringS = q > 0 ? R : R.reverse()
      const ss = [[1.07, 2, 0], [0.36, 1, 1], [-0.36, 1, 2], [-1.07, 2, 3], [-1.75, 3, 4], [-2.4, 4, 5], [-3.03, 5, 6]]
      const lst: Slot[] = ss.map(([o, lv, n]) => {
        const zz = n === 0 ? 26 : 21.6 - 0.67 * (n - 1)
        return { s: c - q * o, w: W, z0: west ? zz : zz + 3, z1: SID[Math.min(lv, 5)][1] - (n === 6 ? 0.9 : 0.3), ...(west && n > 0 ? { open: [zz, 28.6 - 1.03 * (n - 1)] as XY } : {}) }
      })
      gable(g, 0, 1.0, ringS, lst, west || detail, 34)
    }
  }
  // the tower's roofs: the middle one steep, lean-tos on the side gables' line
  {
    const x0 = -28.6, x1 = -18.2, zr = 47.9, ye = 6.2, ze = 39.6, YS = 12.0, ZS = 32.0, xw = -28.1, xe = -17.9
    // the ends of the middle roof, seen in the valleys between the gables
    for (const g of [face(-28.55, 0, -1, 0), face(-18.25, 0, 1, 0)]) poly(brick, g, 0, [[-5.4, 37], [5.4, 37], [5.4, 40.6], [0, zr], [-5.4, 40.6]])
    for (const g of [face(xw + 0.03, 0, -1, 0), face(xe - 0.03, 0, 1, 0)]) for (const q of [-1, 1]) poly(brick, g, 0, [[q * 10.4, 31.9], [q * YS, 31.9], [q * YS, ZS], [q * 10.4, 34.15]])
    for (const q of [-1, 1]) {
      const A: V3 = [x0, 0, zr], B: V3 = [x1, 0, zr], C: V3 = [x1, q * ye, ze], D: V3 = [x0, q * ye, ze], E: V3 = [xe, q * YS, ZS], F: V3 = [xw, q * YS, ZS]
      const C2: V3 = [xe, C[1], ze + 0.35], D2: V3 = [xw, D[1], ze + 0.35]
      if (q < 0) { tile.quad(A, D, C, B); tile.quad(D2, F, E, C2); tile.quad(C, D, D2, C2) } else { tile.quad(A, B, C, D); tile.quad(D2, C2, E, F); tile.quad(D, C, C2, D2) }
      if (q < 0) brick.quad([xw, -YS, ZS - 0.35], [xe, -YS, ZS - 0.35], E, F); else brick.quad([xe, YS, ZS - 0.35], [xw, YS, ZS - 0.35], F, E)
    }
  }
  // the tower's north and south walls
  for (const q of [-1, 1]) {
    const TC = -23.0, f = face(TC, q * 11.7, 0, q), L = 5.6
    // the wall sheds back at each row of openings
    const stage = [[0, 3.2, 0.45], [3.2, 16.1, 0.45], [16.1, 24, 0.3], [24, 28, 0.15], [28, 32.2, 0]]
    const rows = [[3.9, 11.7, 1.3], [17.0, 18.9, 1.3], [25.0, 26.8, 1.3], [29.0, 30.8, 1.3]]
    stage.slice(1).forEach(([z0, z1, d], k) => {
      const holes: XY[][] = []
      for (const s of [-3.35, 3.35]) {
        const [a, b, w] = rows[k]
        const h = k ? roundHole(s, w, a, b, win, 0.35, 3) : lancetHole(s, w, a, b, 0.35)
        const o = opening(f, d, h); if (o) holes.push(o)
      }
      const zb = k ? z0 : 0
      cut(brick, f, d, [rect(0, 2 * L, zb, z1), ...holes])
      if (k < 3) { const d2 = stage[k + 2][2]; brick.quad(at(f, -L, d, z1), at(f, L, d, z1), at(f, L, d2, z1 + (detail ? 0.3 : 0.2)), at(f, -L, d2, z1 + (detail ? 0.3 : 0.2))) }
    })
    plinth(f, 0, 2 * L, 0.45)
    // corner buttresses, on the side walls and on the west and east faces
    const st: XY[] = [[15.8, 1.35], [23.2, 1.0], [27.4, 0.65], [32.6, 0.35]]
    for (const e of [-1, 1]) buttress(f, e * (L - 0.55), e * q > 0 ? 1.7 : 1.7, detail ? st : [st[0], st[2], [32.6, 0.35]])
    const wf = face(-28.6, q * 11.2, -1, 0), ef = face(-17.4, q * 11.2, 1, 0)
    buttress(wf, q * -0.05, 1.5, detail ? [[15.8, 1.25], [23.2, 0.95], [27.4, 0.6], [32.6, 0.3]] : [[15.8, 1.25], [27.4, 0.7], [32.6, 0.3]])
    buttress(ef, 0, 1.5, detail ? [[15.8, 1.0], [23.2, 0.75], [27.4, 0.5], [32.6, 0.3]] : [[15.8, 1.0], [32.6, 0.4]])
    for (const g of [wf, ef]) block(brick, g, 0, 1.5, 14, 32.6, -1, 0.02)
    // the stair turret between the windows, in tiers, under a tiled wedge
    const tiers = [[0, 13.2, 1.95, 2.35], [13.2, 21.4, 1.7, 2.0], [21.4, 25.2, 1.45, 1.7], [25.2, 27.8, 1.05, 1.4]]
    const plan = (h: number, o: number): XY[] => [[h, 0], [h, o - 0.95], [h - 0.85, o], [-(h - 0.85), o], [-h, o - 0.95], [-h, 0]]
    tiers.forEach(([z0, z1, h, o], k) => {
      const P = plan(h, o), N = tiers[k + 1] ? plan(tiers[k + 1][2], tiers[k + 1][3]) : null
      const V = (p: XY, z: number) => at(f, p[0], p[1], z)
      for (let i = 0; i < 5; i++) brick.quad(V(P[i + 1], z0), V(P[i], z0), V(P[i], z1), V(P[i + 1], z1))
      if (N) for (let i = 0; i < 5; i++) brick.quad(V(P[i + 1], z1), V(P[i], z1), V(N[i], z1 + 0.8), V(N[i + 1], z1 + 0.8))
      if (detail) {
        // slit windows up the stair, on the outer face and the two canted ones
        const zs = k === 0 ? [3.2, 7.2, 11.2] : k === 1 ? [15.4, 18.8] : [(z0 + z1) / 2]
        const o1 = wallOf(at(f, -(h - 0.85), o, 0).slice(0, 2) as XY, at(f, h - 0.85, o, 0).slice(0, 2) as XY)
        for (const z of zs) poly(dark, o1, 0.03, rect(0, 0.26, z, z + 0.95))
        if (k < 3) for (const e of [-1, 1]) {
          const a = at(f, e * (h - 0.85), o, 0).slice(0, 2) as XY, b = at(f, e * h, o - 0.95, 0).slice(0, 2) as XY
          const c1 = e > 0 ? wallOf(a, b) : wallOf(b, a)
          for (const z of zs) poly(dark, c1, 0.03, rect(0, 0.26, z + 1.3, z + 2.25 > z1 ? z1 - 0.2 : z + 2.25))
        }
      }
    })
    {
      // the wedge roof with its two low side walls
      const h = 1.36, zt = 31.4, zb = 27.8, o = 1.55
      const a = at(f, -h, 0, zt), b = at(f, h, 0, zt), c = at(f, h, o, zb), d = at(f, -h, o, zb)
      tile.quad(d, c, b, a)
      for (const e of [-1, 1]) {
        const g = face(...(at(f, e * 1.45, 0, 0).slice(0, 2) as XY), e * f.u[0], e * f.u[1])
        const pts: XY[] = [[0, 25.2], [e > 0 ? -1.4 : 1.4, 25.2], [e > 0 ? -1.4 : 1.4, 28.0], [0, 31.9]]
        const back: Face = { o: g.o, u: [-g.u[0], -g.u[1]], n: [-g.n[0], -g.n[1]] }
        // the outward direction is +n of the wall, which is -s or +s in g
        const sg = g.u[0] * f.n[0] + g.u[1] * f.n[1] > 0 ? 1 : -1
        const P2 = pts.map(([x, z]) => [Math.abs(x) * sg, z] as XY)
        poly(brick, g, 0.15, P2); poly(brick, back, 0.15, P2.map(([x, z]) => [-x, z] as XY))
        const lo = at(f, e * 1.45, 1.4, 28), hi = at(f, e * 1.45, 0, 31.9), w: XY = [f.u[0] * 0.17, f.u[1] * 0.17]
        tile.quad([lo[0] - w[0], lo[1] - w[1], lo[2]], [lo[0] + w[0], lo[1] + w[1], lo[2]], [hi[0] + w[0], hi[1] + w[1], hi[2]], [hi[0] - w[0], hi[1] - w[1], hi[2]])
        brick.quad(at(f, e * 1.45 - 0.15, 1.4, 25.2), at(f, e * 1.45 + 0.15, 1.4, 25.2), at(f, e * 1.45 + 0.15, 1.4, 28), at(f, e * 1.45 - 0.15, 1.4, 28))
      }
      brick.quad(at(f, -h, o - 0.15, 27), at(f, h, o - 0.15, 27), at(f, h, o - 0.02, zb), at(f, -h, o - 0.02, zb))
    }
  }

  // --- the west porch: a stepped gable of 13 steps a side -------------------
  {
    const f = face(-34.4, -0.1, -1, 0), T = 0.9, Z = 15.0, dz = 0.86, dy = 0.735
    const st: XY[] = Array.from({ length: 13 }, (_, k) => [0.82 + dy * k, Z - dz * k])
    const foot: XY[] = [[10.3, 0], [10.3, 2.9], [9.64, 3.9]]
    const ring = stepped(0, st, foot)
    const lst: Slot[] = Array.from({ length: 13 }, (_, k) => [-1, 1].map((q) => {
      const s = q * (0.36 + dy * k), inn = Math.abs(s) < 4.6
      return { s, w: detail ? 0.46 : 0.44, z0: k === 12 ? 3.75 : inn ? 5.3 : 3.6, z1: (st[k + 1]?.[1] ?? st[k][1] - dz) - 0.18, twin: k === 12 ? 0 : k === 0 ? 7.6 : Math.min(2, 13 - k) }
    })).flat().filter((q) => q.z1 - q.z0 > 0.35)
    // portals in their stepped orders
    const orders = (s: number, w: number, top: number, grow: number, n: number): XY[] | null => {
      const ringAt = (g: number) => round(s, w + 2 * g, 0, top + g, detail ? 12 : 8)
      if (!detail) { poly(shade, f, 0.04, ringAt(grow)); poly(oak, f, 0.09, ringAt(0)); return null }
      for (let k = 0; k < n; k++) {
        const a = ringAt(grow * (1 - k / n)), b = ringAt(grow * (1 - (k + 1) / n)), d = -k * 0.24
        rim(k % 2 ? shade : brick, f, a, d, d - 0.24, (p, q) => p[1] < 0.01 && q[1] < 0.01)
        // each order's face, as a band of quads
        for (let i = 1; i < a.length - 1; i++) (k % 2 ? brick : shade).quad(at(f, b[i][0], d - 0.24, b[i][1]), at(f, a[i][0], d - 0.24, a[i][1]), at(f, a[i + 1][0], d - 0.24, a[i + 1][1]), at(f, b[i + 1][0], d - 0.24, b[i + 1][1]))
        const m = a.length - 1
        ;(k % 2 ? brick : shade).quad(at(f, a[0][0], d - 0.24, 0), at(f, b[0][0], d - 0.24, 0), at(f, b[m][0], d - 0.24, b[m][1]), at(f, a[m][0], d - 0.24, a[m][1]))
      }
      poly(oak, f, -n * 0.24 + 0.02, ringAt(0))
      poly(dark, f, -n * 0.24 + 0.05, rect(s, 0.07, 0.1, top - 0.1))
      return ringAt(grow)
    }
    const holes = [orders(0, 2.4, 3.25, 1.15, 7), orders(-6.95, 1.25, 2.4, 0.42, 4), orders(6.95, 1.25, 2.4, 0.42, 4)].filter(Boolean) as XY[][]
    gable(f, 0, T, ring, lst, detail, 2.6, holes)
    if (detail) for (const [a, b] of [[-10.3, -8.0], [-5.9, -2.4], [2.4, 5.9], [8.0, 10.3]]) plinth(f, (a + b) / 2, b - a)
    // low doorsteps: half-round slabs
    if (detail) for (const [s, r] of [[0, 2.7], [-6.95, 1.35], [6.95, 1.35]]) {
      const n = 10, P = Array.from({ length: n + 1 }, (_, k): XY => [s - r * Math.cos((Math.PI * k) / n), 0.75 * Math.sin((Math.PI * k) / n)])
      for (let k = 0; k < n; k++) { shade.quad(at(f, P[k][0], P[k][1], 0), at(f, P[k + 1][0], P[k + 1][1], 0), at(f, P[k + 1][0], P[k + 1][1], 0.16), at(f, P[k][0], P[k][1], 0.16)); shade.tri(at(f, s, 0, 0.16), at(f, P[k][0], P[k][1], 0.16), at(f, P[k + 1][0], P[k + 1][1], 0.16)) }
    }
    // the roof behind, down to low side walls with three little windows
    const xa = -33.6, xb = -28.6, zr = 13.9, ye = 10.3, ze = 2.75
    for (const q of [-1, 1]) {
      const A: V3 = [xa, -0.1, zr], B: V3 = [xb, -0.1, zr], C: V3 = [xb, -0.1 + q * ye, ze], D: V3 = [xa, -0.1 + q * ye, ze]
      if (q < 0) tile.quad(A, D, C, B); else tile.quad(A, B, C, D)
      const y = -0.1 + q * 10.0, f2 = q < 0 ? wall([xa, y], [xb, y], 0, 3.0) : wall([xb, y], [xa, y], 0, 3.0)
      for (const s of [-1.1, 0, 1.1]) { if (detail) poly(shade, f2, 0.03, round(s, 0.8, 1.25, 2.65, 6)); poly(win, f2, 0.06, round(s, 0.55, 1.4, 2.5, detail ? 6 : 4)) }
      plinth(f2, 0, 5)
      // the gable's edge from behind, where it stands clear of this wall
      { const g = face(-33.5, -0.1 + q * 10.15, 1, 0); poly(brick, g, 0, rect(0, 0.3, 0, 2.9)) }
      // tile-topped steps where the roof runs into the tower
      if (detail) for (let k = 0; k < 5; k++) {
        const yy = q * (6.7 + k * 0.85), zz = zr - ((Math.abs(yy) - 0.1) * (zr - ze)) / ye + 1.35
        const g = face(-29.0, yy, -1, 0)
        block(brick, g, 0, 0.6, zz - 1.8, zz, 0, 0.75, tile)
      }
    }
  }

  // --- nave, aisles and apse -------------------------------------------------
  const X0 = -17.6
  const NAVE: XY[] = [[X0, -5], [33, -5], [35.9, -2.1], [35.9, 2.1], [33, 5], [X0, 5]]
  const APSE: XY[] = [[33.9, -7.2], [38, -3.0], [38, 3.0], [33.9, 7.2]]
  const zc = 23.7, za = 22.8, slope = 1.32, zAt = (y: number) => za - slope * (Math.abs(y) - 5)
  {
    // clerestory band and its brick eaves
    for (let i = 0; i < 5; i++) {
      const a = NAVE[i], b = NAVE[i + 1]
      brick.quad([...a, za - 0.3], [...b, za - 0.3], [...b, zc], [...a, zc])
    }
    const o = 0.35, E: XY[] = [[X0, -5 - o], [33.15, -5 - o], [35.9 + o, -2.25], [35.9 + o, 2.25], [33.15, 5 + o], [X0, 5 + o]]
    const zE = zc - 0.05, R0: V3 = [X0, 0, 30], R1: V3 = [31.1, 0, 30]
    for (let i = 0; i < 5; i++) {
      const a: V3 = [...E[i], zE], b: V3 = [...E[i + 1], zE]
      if (i === 0) tile.quad(a, b, R1, R0); else if (i === 4) tile.quad(a, b, R0, R1); else tile.tri(a, b, R1)
      brick.quad([...NAVE[i], zE - 0.3], [...NAVE[i + 1], zE - 0.3], b, a)
    }
    // the aisle roofs, hipped at their east ends, and the roof round the apse
    const H = 7.2, zH = zAt(H), zL = zAt(11.7)
    for (const q of [-1, 1]) {
      const P = (x: number, y: number, z: number): V3 => [x, q * y, z]
      const T = (...v: V3[]) => poly3(tile, ...(q < 0 ? v : v.reverse()))
      T(P(X0, 5, za), P(X0, 11.7, zL), P(26.7, 11.7, zL), P(24.6, H, zH), P(33.9, H, zH), P(33, 5, za))
      T(P(24.6, H, zH), P(26.7, 11.7, zL), P(28.9, 10.2, zL))
      T(P(24.6, H, zH), P(28.9, 10.2, zL), P(28.9, H, zL))
      T(P(33, 5, za), P(33.9, H, zH), P(38, 3, zH), P(35.9, 2.1, za))
      // aisle walls
      const w = (a: XY, b: XY, z1: number, holes: (f: Face) => Hole[] = () => []) => q < 0 ? wall([a[0], -a[1]], [b[0], -b[1]], 0, z1, holes) : wall(b, a, 0, z1, holes)
      const D = -q // u runs east on the south side, west on the north
      const fa = w([15.9, 11.4], [26.5, 11.4], zL + 0.3, () => [lancetHole(D * (18.6 - 21.2), 1.3, 3.6, 12.0), lancetHole(D * (23.6 - 21.2), 1.3, 3.6, 12.0)])
      plinth(fa, 0, 10.6)
      const fb = w([26.5, 11.4], [28.6, 10.0], zL + 0.3), fc = w([28.6, 10.0], [28.6, 7.0], zL + 0.1)
      plinth(fb, 0, 2.5); plinth(fc, 0, 3)
      const b3: XY[] = detail ? [[6.4, 1.1], [9.7, 0.75], [13.2, 0.45]] : [[6.4, 1.1], [13.2, 0.6]]
      buttress(fa, D * (21.1 - 21.2), 0.75, b3); buttress(fa, D * 4.85, 0.8, b3); buttress(fb, -D * 0.0 + D * 0.85, 0.75, b3)
      // the chancel's own wall over the aisle's end
      const fd = w([28.6, 7.0], [33.8, 7.0], zH + 0.2, () => [lancetHole(D * 0.2, 1.35, 4.6, 18.2)])
      plinth(fd, 0, 5.2)
      brick.quad(...((q < 0 ? [P(24.6, 7, 12), P(28.6, 7, 12), P(28.6, 7, zH + 0.2), P(24.6, 7, zH + 0.2)] : [P(28.6, 7, 12), P(24.6, 7, 12), P(24.6, 7, zH + 0.2), P(28.6, 7, zH + 0.2)]) as [V3, V3, V3, V3]))
    }
    // the east face's roof, the three great windows
    tile.quad([38, -3, zH], [38, 3, zH], [35.9, 2.1, za], [35.9, -2.1, za])
    const inn = (p: XY): XY => [p[0] - 0.2, p[1] * 0.965]
    for (let i = 0; i < 3; i++) { const f = wall(inn(APSE[i]), inn(APSE[i + 1]), 0, zH + 0.25, () => [lancetHole(0, 1.45, 4.5, 18.3, 0.35)]); plinth(f, 0, 5.5) }
    // four flying buttresses, each pierced by a tall arch and a doorway
    const fly: [XY, number][] = [[[33.7, -7.0], -68], [[37.7, -2.9], -26], [[37.7, 2.9], 26], [[33.7, 7.0], 68]]
    for (const [o, deg] of fly) {
      const c = Math.cos((deg * Math.PI) / 180), s = Math.sin((deg * Math.PI) / 180), Lf = 4.3, hw = 0.45
      const u: XY = [c, s], g: Face = { o, u, n: [s, -c] }, h: Face = { o, u: [-c, -s], n: [-s, c] }
      const prof: XY[] = [[-0.5, 0], [Lf + 0.5, 0], [Lf + 0.5, 6], [Lf + 0.25, 6.4], [Lf + 0.25, 10.4], [Lf, 10.8], [Lf, 15.4], [-0.5, zH - 0.3]]
      const hole = round(1.95, 1.2, 4.7, 14.6, detail ? 8 : 4), door = round(1.95, 1.0, 0, 2.7, detail ? 8 : 4)
      // the doorway is a bite out of the foot
      const bite: XY[] = [[-0.5, 0], [1.45, 0], ...door.slice(2).reverse(), [2.45, 0], ...prof.slice(1)]
      cut(brick, g, hw, [bite, hole])
      cut(brick, h, hw, [bite.map(([x, z]) => [-x, z] as XY).reverse(), hole.map(([x, z]) => [-x, z] as XY).reverse()])
      if (detail) for (const [q, m] of [[g, 1], [h, -1]] as [Face, number][]) block(shade, q, m * 3.65, 2.4, 0, 0.75, -hw, hw + 0.05)
      rim(shade, g, hole, hw, -hw)
      for (let i = 0; i < bite.length; i++) {
        const a = bite[i], b = bite[(i + 1) % bite.length]
        if ((a[1] < 0.01 && b[1] < 0.01) || a[0] < -0.4 || (b[0] < -0.4 && i === bite.length - 1)) continue
        const top = b[0] < -0.4 && a[1] > 15
        ;(top ? tile : i <= door.length - 1 ? shade : brick).quad(at(g, a[0], -hw, a[1]), at(g, b[0], -hw, b[1]), at(g, b[0], hw, b[1]), at(g, a[0], hw, a[1]))
      }
    }
  }

  // --- the double-gabled aisle bays ------------------------------------------
  const HB = 5.75, Zt = 21.85
  // half outline from the middle out: [outer edge, top]
  const DG: XY[] = [[0.3, 20.1], [1.0, 20.95], [2.15, Zt], [2.9, 20.95], [3.6, 19.95], [4.3, 18.85], [4.9, 17.65], [5.4, 16.45], [HB, 14.8]]
  const half = [[0.75, 20.55], [2.38, 20.55], [3.12, 19.55], [3.84, 18.45], [4.5, 17.25], [5.08, 16.05]]
  ;[-11.55, -0.5, 10.75].forEach((bx, b) => {
    for (const q of [-1, 1]) {
      const y = b === 1 ? 16.2 : 14.0, f = face(bx, q * y, 0, q)
      const east = f.u[0] // +1 where the viewer's right is east
      const R: XY[] = [[HB, 0]]
      for (let i = DG.length - 1; i >= 0; i--) { const [e, z] = DG[i], inE = DG[i - 1]?.[0]; if (R[R.length - 1][0] !== e) R.push([e, R[R.length - 1][1]]); if (R[R.length - 1][1] !== z) R.push([e, z]); if (inE !== undefined) R.push([inE, z]) }
      const ring = [...R, ...[...R].reverse().map(([s, z]) => [-s, z] as XY)].filter((p, i, A) => { const n = A[(i + 1) % A.length]; return Math.hypot(p[0] - n[0], p[1] - n[1]) > 0.001 })
      const lst: Slot[] = [{ s: 0, w: 0.4, z0: 13.7, z1: 18.7, twin: 4.8 }]
      for (const e of [-1, 1]) {
        half.forEach(([s, z], k) => lst.push({ s: e * s, w: 0.4, z0: k > 3 ? 12.2 : 13.0, z1: z - 0.25 }))
        lst.push({ s: e * 1.57, w: 0.42, z0: 13.7, z1: 20.7, twin: 6.6 })
      }
      const holes: XY[][] = []
      const add = (h: Hole) => { const o = opening(f, 0, h); if (o) holes.push(o) }
      for (const e of [-1, 1]) {
        add(lancetHole(e * 2.85, 1.3, 3.6, 11.8))
        // doors under the middle block's windows; elsewhere basement windows
        const door = b === 1 || (b === 2 && q > 0 && e * east > 0)
        add(door ? roundHole(e * 2.85, 1.3, 0, 2.4, oak, 0.25, 2) : roundHole(e * 2.85, 1.25, 0.85, 2.0, win, 0.22, 2))
        if (detail && b === 1) for (const t of [-1.6, -1.2, 1.2, 1.6]) poly(dark, f, 0.03, rect(e * 2.85 + t, 0.18, 1.2, 2.1))
      }
      gable(f, 0, 0.7, ring, lst, detail, 14, holes)
      if (detail) for (const [a, c] of b === 1 ? [[-5.75, -3.75], [-1.95, 1.95], [3.75, 5.75]] : [[-5.75, 5.75]]) if (b === 1) plinth(f, (a + c) / 2, c - a); else for (const [m, n] of [[-5.75, -3.8], [-1.9, 1.9], [3.8, 5.75]]) plinth(f, (m + n) / 2, n - m)
      const bs: XY[] = detail ? [[6.4, 1.15], [9.7, 0.8], [13.3, 0.45]] : [[6.4, 1.15], [13.3, 0.6]]
      for (const s of [-(HB - 0.42), 0, HB - 0.42]) buttress(f, s, 0.75, bs)
      // side walls and the double-ridged roof behind the gable
      const yi = 11.0, ys = y - 0.6
      for (const e of [-1, 1]) {
        const x = bx + e * (HB - 0.05), z1 = 14.1
        const a: XY = [x, q * yi], c: XY = [x, q * y], fs = e * q < 0 ? wallOf(c, a) : wallOf(a, c)
        poly(brick, fs, 0, rect(0, y - yi, 0, z1))
        if (detail) block(shade, fs, 0, y - yi + 0.1, 0, 0.75, 0, 0.11) // round the corner, clear of the gable and its buttress
        const V = (s: number, yy: number, z: number): V3 => [bx + s, q * yy, z]
        const yr = 5.4
        const Q = (p: V3, r: V3, t: V3, v: V3) => { const nz = (r[0] - p[0]) * (t[1] - p[1]) - (r[1] - p[1]) * (t[0] - p[0]); nz > 0 ? tile.quad(p, r, t, v) : tile.quad(p, v, t, r) }
        Q(V(e * 1.55, ys, 20.9), V(e * (HB + 0.15), ys, 13.9), V(e * (HB + 0.15), yr, 13.9), V(e * 1.55, yr, 20.9))
        Q(V(0, ys, 19.5), V(e * 1.55, ys, 20.9), V(e * 1.55, yr, 20.9), V(0, yr, 19.5))
      }
    }
  })

  // Everything above the ground line stands FOOT higher and the walls run down.
  // Doors keep their foot on the ground line, on a brick panel in their recess.
  for (let i = 0; i < oak.pos.length; i += 9) {
    const v = [0, 3, 6].map((k): V3 => [oak.pos[i + k], -oak.pos[i + k + 2], oak.pos[i + k + 1]])
    for (let k = 0; k < 3; k++) {
      const a = v[k], b = v[(k + 1) % 3]
      if (a[2] < 1e-6 && b[2] < 1e-6) shade.quad(a, b, [b[0], b[1], 1e-5], [a[0], a[1], 1e-5])
    }
  }
  for (let i = 1; i < oak.pos.length; i += 3) oak.pos[i] += FOOT
  for (const p of [brick, shade, tile, win, dark]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += FOOT

  const M = (part: Part, material: MaterialSpec) => ({ part, material })
  return [
    M(brick, finish('yellow-brick', 0xd2c7ab)),
    M(shade, finish('brick-shade', 0xa39a86)),
    M(tile, finish('red-tile', 0xc06d50)),
    M(win, PALETTE.window),
    M(oak, finish('oak', 0xa9683f)),
    M(dark, finish('belfry-dark', 0x565a5c)),
  ]
}

if (import.meta.main) for (const detail of [false, true]) {
  const parts = build(detail)
  const glb = writeClosed(ID, parts, { license: 'CC0-1.0' }, detail)
  const file = `models/${ID}${detail ? '.detail' : ''}.glb`
  await Bun.write(new URL(`../${file}`, import.meta.url), glb)
  const n = detail ? parts.reduce((s, { part }) => s + part.triangles, 0) : report(ID, parts, glb, 6500)
  console.log(file, n, 'triangles', glb.length, 'bytes', parts.map(({ part, material }) => `${material.name} ${part.triangles}`).join(', '))
}
