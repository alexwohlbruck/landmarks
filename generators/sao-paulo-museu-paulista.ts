/**
 * Museu Paulista (Museu do Ipiranga), São Paulo — procedural, CC0-1.0, no
 * textures. bun generators/sao-paulo-museu-paulista.ts
 * Writes models/sao-paulo-museu-paulista.glb (low) and .detail.glb (detail:
 * round columns with capitals, balusters, the wing loggias' small columns,
 * urns, the parapet and ridge cresting, archivolts and window cornices, the
 * wing roofs' ribs, the portico's rusticated piers and window aedicules).
 *
 * Rework 3 (detail bar), from the aerial p14: the end pavilions carry big
 * grey hipped roofs with a short cresting ridge and a dormer front and back
 * (the old model had a small 2.6 m pyramid; ridge ESTIMATED 3.2 m over the
 * roof deck, the aerial shows the slope but gives no height); the front
 * pavilion has a low grey hip behind the pediment, kept under its apex as
 * the ground photos show no roof over it; the flanking sections have low
 * grey hips behind their parapets; the wing roofs show three transverse
 * ribs (detail). From p1: the portico's ground-floor piers are banded and
 * the upper windows stand in aedicules with small columns and a cartouche
 * under each oculus (detail).
 *
 * Frame: x along the 123 m front (model east), y across it, the garden
 * front and its portico facing +y; placed at bearing 355, so the front
 * faces 355° (the gardens and the Monumento à Independência). Anchor
 * -46.60972, -23.58556, the middle of the OSM outline way/166784137.
 *
 * Tommaso Gaudenzio Bezzi's palace (1885-90), restored and reopened in
 * 2022. pt.wikipedia: 123 m long, 16 m deep. Plan from the OSM outline and
 * its 66 building:parts (relations 11191986/7), in this frame:
 * - end pavilions x ±44.6..61.5, y -11.0..6.2, 17.2 m, a low pyramidal
 *   lantern on each (OSM 17.7);
 * - wings x ±21.3..44.6, y -10.1..5.3, 13 m;
 * - flanking sections x ±12.5..21.3, y -11.6..6.8, 17.7 m;
 * - the central block x -12.5..13, y -11.6..6.8, its attic to 20.7-21 m;
 * - the front pavilion y 6.8..12.8 and the portico y 12.7..16.7: a 7 m
 *   arcaded base, eight columns (OSM parts, 14 m) on the upper storey, the
 *   entablature to ~17.5 m and a pediment;
 * - the rear pavilion y -20.6..-11.6, gabled to 18.7 m.
 * Heights read off p3 against the OSM wing and pavilion heights: wings
 * 13.4, pavilions 17.2, entablature 17, pediment apex 20.2, attic 21.5 m.
 *
 * Facade, from the photos (p1, p3, p8, p11 close-ups; p2 and p5 for the
 * wings and pavilions):
 * - portico: four pairs of Corinthian columns on the arcaded base, three
 *   round-arched doors with fanlights between rusticated piers, a
 *   balustraded balcony, a window with an oculus over it in an arched niche
 *   in each of the three bays, the entablature and a pediment (p1, p11);
 * - flanking sections: one bay each, an arched ground-floor window and, in
 *   an arched niche framed by pilasters, a balcony window and an oculus
 *   (p3 crop, p8); a cresting on the parapet;
 * - wings: five bays (counted on p3 and p2: arch pitch 4.6 m), arched
 *   windows below, an open arched loggia above with a pair of small columns
 *   at each pier and a balustrade, a cresting on the parapet and a low
 *   grey hipped roof behind it (p2, p5);
 * - end pavilions: three bays on the garden front, the middle one a
 *   serliana (arched light between two narrow ones) over an arched window;
 *   a top storey over the main cornice with two oculi and three square
 *   windows; urns on the parapet at the corners and over the centre bay's
 *   pilasters (p2 crops);
 * - attic over the centre: three windows each side of the pediment apex,
 *   corner plinths, and a railing round its roof, which is a lookout (p1,
 *   p3, people on it in p8);
 * - the front stair from the garden terrace up to the doors, between two
 *   stone cheek plinths (p11).
 * ESTIMATED: the rear (south) front and the end pavilions' side fronts are
 * not seen in any photo; they repeat the garden front's window rhythm
 * without its columns. The roofs are only glimpsed (p2): wing roofs are
 * low hips, the rest flat behind the parapets.
 *
 * Colours from p1-p3: ochre render with cream columns, cornices and
 * balustrades, a grey roof, dark wood doors. Night: the facade is
 * floodlit (p13).
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Museu do Ipiranga 2018 001.jpg — Mike Peel, CC BY-SA 4.0
 *  p2 Museu do Ipiranga em outubro de 2026.jpg — Boaventuravinicius, CC BY-SA 3.0
 *  p3 Museu do Ipiranga, São Paulo (SP).jpg — Marcos Elias de Oliveira Júnior, CC0
 *  p4 Visão lateral do Museu do Ipiranga.jpg — Enohlar, CC0
 *  p5 Museu do Ipiranga - 17-09-22.jpg — Lia Ximenes, CC BY-SA 4.0
 *  p8 Museu do Ipiranga - Fachada.jpg — José Marcos Oliva, CC BY-SA 4.0
 *  p9 Museu do Ipiranga (4267840826).jpg — Rodrigo Soldon, CC BY 2.0
 *  p11 Museu do Ipiranga (4267830292).jpg — Rodrigo Soldon, CC BY 2.0
 *  p13 Museu do Ipiranga, noturna 1.jpg — Victor Sounds, CC BY-SA 2.0
 *  p14 Parque da Independência - vista aerea.jpg — Webysther, CC BY-SA 4.0 (aerial from the north)
 * Look-only sources: none.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { bbox, box, faces, farch, fblock, fgable, finishModel, flen as len, fpanel, lathe, ledge, parapet, rect, type Face, type Rect } from './sao-paulo-ipiranga-west-kit'
import { fp } from './berlin-kit'

const ID = 'sao-paulo-museu-paulista'
const PLINTH = 1.8 // the raised basement the palace stands on
const sym = (x0: number, x1: number, y0: number, y1: number): Rect[] => [rect(x0, x1, y0, y1), rect(-x1, -x0, y0, y1)]

function build(D: boolean) {
  const wall = new Part(), trim = new Part(), win = new Part(), roof = new Part(), door = new Part()
  const AR = D ? 10 : 6 // segments in a semicircular arch head

  /** n bays across a face between s0 and s1. */
  const bays = (s0: number, s1: number, n: number, fn: (s: number, i: number) => void) => {
    const p = (s1 - s0) / n
    for (let i = 0; i < n; i++) fn(s0 + p * (i + 0.5), i)
  }
  /** A flat semicircular ring (archivolt) on a face: inner radius r, t wide, d proud. */
  const archivolt = (f: Face, s: number, zs: number, r: number, t: number, d: number) => {
    for (let i = 0; i < AR; i++) {
      const a0 = (Math.PI * i) / AR, a1 = (Math.PI * (i + 1)) / AR
      const P = (a: number, rr: number) => fp(f, s + rr * Math.cos(a), zs + rr * Math.sin(a), d)
      trim.quad(P(a1, r), P(a0, r), P(a0, r + t), P(a1, r + t))
    }
  }
  /** A round panel (oculus) on a face. */
  const oculus = (f: Face, s: number, z: number, r: number, frame = true) => {
    const n = D ? 16 : 8
    const ring = (rr: number, d: number) => Array.from({ length: n }, (_, i) => fp(f, s + rr * Math.cos((2 * Math.PI * i) / n), z + rr * Math.sin((2 * Math.PI * i) / n), d))
    const g = ring(r, 0.09), c = fp(f, s, z, 0.09)
    for (let i = 0; i < n; i++) win.tri(c, g[i], g[(i + 1) % n])
    if (frame) {
      const a = ring(r, 0.05), b = ring(r + 0.3, 0.05)
      for (let i = 0; i < n; i++) trim.quad(a[(i + 1) % n], a[i], b[i], b[(i + 1) % n])
    }
  }
  /** An arched window with a cream surround (archivolt in detail) and sill. */
  const arched = (f: Face, s: number, w: number, z0: number, z1: number) => {
    const zs = z1 - w / 2
    farch(win, f, s, w, z0, zs, 0.09, AR)
    if (D) {
      archivolt(f, s, zs, w / 2, 0.3, 0.12)
      fblock(trim, f, s - w / 2 - 0.3, s - w / 2, z0, zs, 0, 0.12, { top: false })
      fblock(trim, f, s + w / 2, s + w / 2 + 0.3, z0, zs, 0, 0.12, { top: false })
      fblock(trim, f, s - 0.22, s + 0.22, z1 - 0.1, z1 + 0.45, 0, 0.2) // keystone
      fblock(trim, f, s - w / 2 - 0.4, s + w / 2 + 0.4, z0 - 0.25, z0, 0, 0.2, { bottom: true })
    } else farch(trim, f, s, w + 0.6, z0 - 0.2, zs, 0.05, AR)
  }
  /** A square-headed window with a surround and, in detail, a little cornice over it. */
  const square = (f: Face, s: number, w: number, z0: number, z1: number, cornice = true) => {
    fpanel(win, f, s - w / 2, s + w / 2, z0, z1, 0.09)
    if (D) {
      fblock(trim, f, s - w / 2 - 0.25, s - w / 2, z0, z1, 0, 0.12, { top: false })
      fblock(trim, f, s + w / 2, s + w / 2 + 0.25, z0, z1, 0, 0.12, { top: false })
      fblock(trim, f, s - w / 2 - 0.35, s + w / 2 + 0.35, z0 - 0.2, z0, 0, 0.18, { bottom: true })
      if (cornice) fblock(trim, f, s - w / 2 - 0.45, s + w / 2 + 0.45, z1, z1 + 0.3, 0, 0.3, { bottom: true })
    } else fpanel(trim, f, s - w / 2 - 0.3, s + w / 2 + 0.3, z0 - 0.3, z1 + 0.3, 0.05)
  }
  /** A balustrade along a face: solid in the low model; plinth, balusters and rail in detail. */
  const balustrade = (f: Face, s0: number, s1: number, z: number, h: number, d0: number, d1: number) => {
    if (!D) return fblock(trim, f, s0, s1, z, z + h, d0, d1, { ends: true })
    fblock(trim, f, s0, s1, z, z + 0.18, d0, d1)
    fblock(trim, f, s0, s1, z + h - 0.16, z + h, d0, d1, { bottom: true })
    const n = Math.max(2, Math.round((s1 - s0) / 0.42))
    for (let i = 0; i < n; i++) {
      const s = s0 + ((s1 - s0) * (i + 0.5)) / n
      fblock(trim, f, s - 0.08, s + 0.08, z + 0.18, z + h - 0.16, d0 + (d1 - d0) * 0.25, d1 - (d1 - d0) * 0.25, { top: false })
    }
  }
  /** A cornice, parapet (with cresting in detail) and roof over a block. */
  const top = (r: Rect, z: number, bal = 1.1, crest = true) => {
    ledge(trim, r, z - 0.9, 0.55, 0.9)
    parapet(trim, rect(r.x0 + 0.1, r.x1 - 0.1, r.y0 + 0.1, r.y1 - 0.1), z, z + bal, 0.35)
    box(roof, rect(r.x0 + 0.4, r.x1 - 0.4, r.y0 + 0.4, r.y1 - 0.4), z - 0.5, z + 0.1, { top: true })
    if (D && crest) {
      // The parapet cresting: a row of small palmette blocks (p3, p2).
      const F = faces(rect(r.x0 + 0.1, r.x1 - 0.1, r.y0 + 0.1, r.y1 - 0.1))
      for (const f of [F.n, F.s, F.e, F.w]) bays(0.3, len(f) - 0.3, Math.round(len(f) / 0.9), (s) => {
        fblock(trim, f, s - 0.14, s + 0.14, z + bal, z + bal + 0.45, -0.3, -0.05)
      })
    }
  }
  /** Plinth and string course round a block. */
  const base = (r: Rect, z1: number, course = 7.0) => {
    box(wall, r, 0, z1, { top: false })
    ledge(trim, r, 0, 0.25, PLINTH)
    ledge(trim, r, course, 0.2, 0.45)
  }
  /** A free column with base, shaft and capital, abacus on top at z1. */
  const column = (x: number, y: number, z0: number, z1: number, r: number) => {
    if (D) {
      lathe(trim, x, y, [[r * 1.25, z0], [r * 1.25, z0 + 0.25], [r * 1.05, z0 + 0.4], [r, z0 + 0.55], [r * 0.9, z1 - 0.95], [r * 0.98, z1 - 0.85], [r * 1.35, z1 - 0.3]], 16)
      box(trim, rect(x - r * 1.5, x + r * 1.5, y - r * 1.5, y + r * 1.5), z1 - 0.3, z1, { bottom: true })
      box(trim, rect(x - r * 1.4, x + r * 1.4, y - r * 1.4, y + r * 1.4), z0 - 0.15, z0, { top: false })
    } else {
      lathe(trim, x, y, [[r, z0], [r * 0.92, z1 - 0.5]], 8)
      box(trim, rect(x - r * 1.3, x + r * 1.3, y - r * 1.3, y + r * 1.3), z1 - 0.5, z1, { bottom: true })
    }
  }
  /** An engaged column (detail) or pilaster (low) on a face. */
  const engaged = (f: Face, s: number, z0: number, z1: number, r: number) => {
    if (D) {
      const n = 8
      const ring = (z: number, rr: number) => Array.from({ length: n + 1 }, (_, i) => fp(f, s + rr * Math.cos((Math.PI * i) / n), z, rr * Math.sin((Math.PI * i) / n)))
      const a = ring(z0, r), b = ring(z1 - 0.6, r * 0.92), c = ring(z1 - 0.1, r * 1.3)
      for (let i = 0; i < n; i++) {
        trim.quad(a[i + 1], a[i], b[i], b[i + 1])
        trim.quad(b[i + 1], b[i], c[i], c[i + 1])
      }
      fblock(trim, f, s - r * 1.45, s + r * 1.45, z1 - 0.1, z1 + 0.2, 0, r * 1.45, { bottom: true })
    } else fblock(trim, f, s - r, s + r, z0, z1, 0, r * 0.7, { top: false })
  }
  /** An urn on a pedestal (detail), a plain pedestal and knob (low). */
  const urn = (x: number, y: number, z: number) => {
    box(trim, rect(x - 0.4, x + 0.4, y - 0.4, y + 0.4), z, z + 0.7)
    if (D) lathe(trim, x, y, [[0.2, z + 0.7], [0.18, z + 0.8], [0.38, z + 1.05], [0.42, z + 1.3], [0.3, z + 1.55], [0.16, z + 1.62], [0.2, z + 1.72], [0.08, z + 1.95], [0, z + 2.05]], 10)
    else lathe(trim, x, y, [[0.32, z + 0.7], [0.36, z + 1.2], [0, z + 1.8]], 6)
  }
  /** Doors under a fanlight in a round-headed opening. */
  const doorway = (f: Face, s: number, w: number, z0: number, z1: number) => {
    const zs = z1 - w / 2
    fpanel(door, f, s - w / 2, s + w / 2, z0, zs - 0.4, 0.09)
    fpanel(win, f, s - w / 2, s + w / 2, zs - 0.4, zs, 0.09)
    farch(win, f, s, w, zs, zs, 0.09, AR)
    if (D) archivolt(f, s, zs, w / 2, 0.35, 0.12)
    else farch(trim, f, s, w + 0.7, z0, zs, 0.05, AR)
  }

  /** A hipped roof over q from z, rise high, its ridge (ridge long) along the axis. */
  const hipRoof = (q: Rect, z: number, rise: number, axis: 'x' | 'y', ridge: number) => {
    const cx = (q.x0 + q.x1) / 2, cy = (q.y0 + q.y1) / 2, h = ridge / 2
    const A: V3 = axis === 'x' ? [cx - h, cy, z + rise] : [cx, cy - h, z + rise]
    const B: V3 = axis === 'x' ? [cx + h, cy, z + rise] : [cx, cy + h, z + rise]
    const k: V3[] = [[q.x0, q.y0, z], [q.x1, q.y0, z], [q.x1, q.y1, z], [q.x0, q.y1, z]]
    if (axis === 'x') {
      roof.quad(k[0], k[1], B, A); roof.quad(k[2], k[3], A, B); roof.tri(k[1], k[2], B); roof.tri(k[3], k[0], A)
    } else {
      roof.quad(k[1], k[2], B, A); roof.quad(k[3], k[0], A, B); roof.tri(k[2], k[3], B); roof.tri(k[0], k[1], A)
    }
  }
  /** The iron cresting along a ridge (detail): small cream blocks on a bar. */
  const ridgeCrest = (a0: number, a1: number, c: number, z: number, axis: 'x' | 'y') => {
    const R = (u0: number, u1: number, v0: number, v1: number) => (axis === 'x' ? rect(u0, u1, v0, v1) : rect(v0, v1, u0, u1))
    box(trim, R(a0 - 0.1, a1 + 0.1, c - 0.06, c + 0.06), z - 0.1, z + 0.08)
    const n = Math.max(2, Math.round((a1 - a0) / 0.5))
    for (let i = 0; i <= n; i++) {
      const u = a0 + ((a1 - a0) * i) / n
      box(trim, R(u - 0.06, u + 0.06, c - 0.06, c + 0.06), z, z + 0.5, { top: true })
    }
  }
  /** A small gabled dormer on a slope facing ±y, its sill at z. */
  const dormer = (x: number, y: number, dir: number, z: number) => {
    const r = rect(x - 1.0, x + 1.0, y - 0.8, y + 0.8)
    box(wall, r, z - 1.0, z + 1.1, { top: false }) // its foot runs down into the slope
    const F = faces(r), f = dir > 0 ? F.n : F.s
    fgable(roof, f, -0.15, 2.15, z + 1.1, 0.65, -1.75, 0.15, true)
    fpanel(win, f, 0.6, 1.4, z + 0.1, z + 0.95, 0.06)
    if (D) fgable(trim, f, -0.2, 2.2, z + 1.05, 0.7, 0.0, 0.18)
  }

  // --- Wings: arched windows below, the open arched loggia above, five bays.
  for (const r of sym(21.3, 44.6, -10.1, 5.3)) {
    base(r, 12.3)
    top(r, 12.3)
    // Low hipped roof behind the parapet (glimpsed in p2).
    const q = rect(r.x0 + 0.6, r.x1 - 0.6, r.y0 + 0.6, r.y1 - 0.6), zr = 12.4, rise = 1.3, ym = (q.y0 + q.y1) / 2
    const k: V3[] = [[q.x0, q.y0, zr], [q.x1, q.y0, zr], [q.x1, q.y1, zr], [q.x0, q.y1, zr]]
    const rA: V3 = [q.x0 + (q.y1 - q.y0) / 2, ym, zr + rise], rB: V3 = [q.x1 - (q.y1 - q.y0) / 2, ym, zr + rise]
    roof.quad(k[0], k[1], rB, rA)
    roof.quad(k[2], k[3], rA, rB)
    roof.tri(k[1], k[2], rB)
    roof.tri(k[3], k[0], rA)
    // The roof's three transverse ribs over the cross walls (aerial p14), and a
    // cresting along the ridge.
    if (D) {
      for (const u of [0.25, 0.5, 0.75]) {
        const x = q.x0 + (q.x1 - q.x0) * u, w = 0.15, hh = (q.y1 - q.y0) / 2
        for (const e of [-1, 1]) {
          const y0 = ym + e * hh, y1 = ym
          const P = (xx: number, yy: number, zz: number): V3 => [xx, yy, zz]
          const lift = 0.18, za = zr, zb = zr + rise
          const a = P(x - w, y0, za + lift), b = P(x + w, y0, za + lift), c = P(x + w, y1, zb + lift), d = P(x - w, y1, zb + lift)
          if (e > 0) roof.quad(a, b, c, d); else roof.quad(b, a, d, c)
          const a0 = P(x - w, y0, za), b0 = P(x + w, y0, za), c0 = P(x + w, y1, zb), d0 = P(x - w, y1, zb)
          if (e > 0) { roof.quad(a0, a, d, d0); roof.quad(b, b0, c0, c) } else { roof.quad(a, a0, d0, d); roof.quad(b0, b, c, c0) }
        }
      }
      ridgeCrest(rA[0], rB[0], ym, zr + rise, 'x')
    }
    const F = faces(r)
    const L = len(F.n), P0 = 0.4, pitch = (L - 2 * P0) / 5
    for (const f of [F.n, F.s]) {
      const front = f === F.n
      bays(P0, L - P0, 5, (s) => {
        arched(f, s, 1.8, PLINTH + 1.0, 6.3)
        if (front) {
          // Loggia arch: a dark opening on its impost, balustrade across its foot.
          farch(win, f, s, 3.0, 7.6, 9.9, 0.05, AR)
          if (D) archivolt(f, s, 9.9, 1.5, 0.3, 0.1)
          else farch(trim, f, s, 3.5, 7.45, 9.9, 0.03, AR)
          balustrade(f, s - 1.5, s + 1.5, 7.45, 1.0, 0, 0.3)
          if (D) for (const e of [-1, 1]) {
            // The pair of small columns at the arch's springing.
            const [x, y] = fp(f, s + e * 1.75, 0, 0.35)
            column(x, y, 7.6, 9.9, 0.17)
          }
        } else arched(f, s, 1.8, 8.0, 11.4)
      })
      // Pilasters at the piers between bays.
      for (let i = 0; i <= 5; i++) {
        const s = P0 + pitch * i
        fblock(trim, f, s - 0.35, s + 0.35, 7.45, 11.4, 0, 0.16, { top: false })
      }
    }
  }

  // --- End pavilions: three storeys, the serliana in the middle bay, urns on top.
  for (const r of sym(44.6, 61.5, -11.0, 6.2)) {
    base(r, 16.2)
    top(r, 16.2, 1.1, false)
    ledge(trim, r, 12.0, 0.45, 0.7) // main cornice, level with the wings'
    const F = faces(r)
    const outer = r.x0 > 0 ? F.e : F.w
    for (const f of [F.n, F.s, outer]) {
      const L = len(f), garden = f === F.n
      for (const u of [0.15, 0.85]) {
        arched(f, u * L, 1.6, PLINTH + 1.0, 5.9)
        square(f, u * L, 1.5, 8.0, 10.9)
        oculus(f, u * L, 14.0, 0.75)
      }
      arched(f, 0.5 * L, 1.8, PLINTH + 1.0, 6.2)
      if (garden) {
        // Serliana: an arched light between two narrow square-headed ones.
        farch(win, f, 0.5 * L, 2.0, 7.9, 10.4, 0.09, AR)
        if (D) archivolt(f, 0.5 * L, 10.4, 1.0, 0.3, 0.12)
        for (const e of [-1, 1]) fpanel(win, f, 0.5 * L + e * 1.55 - 0.4, 0.5 * L + e * 1.55 + 0.4, 7.9, 10.3, 0.09)
        balustrade(f, 0.5 * L - 2.2, 0.5 * L + 2.2, 7.4, 0.9, 0, 0.3)
        // Pilasters framing the middle bay.
        for (const e of [-1, 1]) fblock(trim, f, 0.5 * L + e * 3.0 - 0.4, 0.5 * L + e * 3.0 + 0.4, PLINTH, 12.0, 0, 0.2, { top: false })
      } else square(f, 0.5 * L, 1.5, 8.0, 10.9)
      for (const u of [0.42, 0.5, 0.58]) square(f, u * L, 1.0, 13.3, 14.7, false)
      // Corner pilasters.
      for (const s of [0.9, L - 0.9]) fblock(trim, f, s - 0.7, s + 0.7, PLINTH, 15.3, 0, 0.18, { top: false })
    }
    // Urns: at the four corners and over the middle bay's pilasters, front and back.
    const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2
    for (const y of [r.y0 + 0.5, r.y1 - 0.5]) for (const x of [r.x0 + 0.5, cx - 3.0, cx + 3.0, r.x1 - 0.5]) urn(x, y, 17.3)
    // The grey slate hipped roof over the whole pavilion, a short ridge along
    // the front with a cresting, a dormer on the garden and rear slopes (aerial p14).
    const q = rect(r.x0 + 0.7, r.x1 - 0.7, r.y0 + 0.7, r.y1 - 0.7)
    hipRoof(q, 16.3, 3.2, 'x', 2.0)
    if (D) ridgeCrest(cx - 1.0, cx + 1.0, cy, 19.5, 'x')
    for (const e of [-1, 1]) dormer(cx, e > 0 ? q.y1 - 1.6 : q.y0 + 1.6, e, 17.4)
  }

  // --- Flanking sections of the centre: one bay in an arched niche between pilasters.
  for (const r of sym(12.5, 21.3, -11.6, 6.8)) {
    base(r, 16.8)
    top(r, 16.8, 0.9)
    // A low grey hip behind the parapet (aerial p14).
    hipRoof(rect(r.x0 + 0.6, r.x1 - 0.6, r.y0 + 0.6, r.y1 - 0.6), 16.9, 1.7, 'y', 10.8)
    const F = faces(r)
    for (const f of [F.n, F.s]) {
      const L = len(f), m = L / 2
      arched(f, m, 1.9, PLINTH + 0.9, 6.2)
      if (f === F.n) {
        // Niche with the balcony window and an oculus over it (p3 crop, p8).
        farch(trim, f, m, 4.6, 7.45, 12.0, 0.04, AR)
        square(f, m, 1.6, 8.3, 11.0)
        oculus(f, m, 12.6, 0.7)
        balustrade(f, m - 2.6, m + 2.6, 7.45, 1.0, 0, 0.35)
        for (const s of [0.9, L - 0.9]) engaged(f, s, 7.45, 15.6, 0.45)
        fblock(trim, f, 0.3, L - 0.3, 15.8, 16.0, 0, 0.15, { bottom: true })
      } else {
        square(f, m, 1.6, 8.3, 12.6)
        for (const s of [0.6, L - 0.6]) fblock(trim, f, s - 0.6, s + 0.6, PLINTH, 15.9, 0, 0.18, { top: false })
      }
    }
  }

  // --- Central block with the attic (a lookout with a railing).
  {
    const r = rect(-12.5, 13.0, -11.6, 6.8)
    base(r, 17.4)
    ledge(trim, r, 16.6, 0.6, 0.9)
    box(roof, rect(-12.4, 12.9, -11.5, 6.7), 17.2, 17.45)
    const att = rect(-11.0, 11.5, -10.2, 5.4)
    bbox(wall, att, 17.4, 21.0, 0.3)
    ledge(trim, att, 20.6, 0.4, 0.9, true)
    box(roof, rect(-10.6, 11.1, -9.8, 5.0), 21.45, 21.6)
    const A = faces(att)
    for (const f of [A.n, A.s]) {
      const L = len(f)
      for (const s of [2.4, 3.9, 5.4, L - 5.4, L - 3.9, L - 2.4]) fpanel(win, f, s - 0.5, s + 0.5, 18.4, 19.8, 0.06)
    }
    // Plinths on the attic's front corners (p1).
    for (const x of [-10.6, 11.1]) bbox(trim, rect(x - 0.9, x + 0.9, 3.6, 5.2), 21.4, 22.4, 0.15)
    // Lookout railing round the attic roof.
    const rr = rect(-10.9, 11.4, -10.1, 5.3), RF = faces(rr)
    for (const f of [RF.n, RF.s, RF.e, RF.w]) {
      if (D) {
        fblock(trim, f, 0, len(f), 22.4, 22.5, -0.06, 0, { bottom: true })
        bays(0, len(f), Math.round(len(f) / 1.8), (s) => fblock(trim, f, s - 0.04, s + 0.04, 21.5, 22.4, -0.06, 0, { top: false }))
      } else fblock(trim, f, 0, len(f), 21.5, 22.3, -0.12, 0)
    }
    const F = faces(r)
    bays(1.5, len(F.s) - 1.5, 5, (s) => {
      arched(F.s, s, 1.6, PLINTH + 0.9, 6.0)
      square(F.s, s, 1.6, 8.3, 12.6)
    })
  }

  // --- Front pavilion and portico: arcaded base, eight columns, entablature, pediment.
  {
    const back = rect(-11.3, 11.8, 6.8, 12.8)
    box(wall, back, 0, 17.4, { top: false })
    const pr = rect(-12.5, 13.0, 12.7, 16.7)
    base(pr, 7.0, 6.4)
    box(trim, rect(-12.3, 12.8, 12.7, 16.5), 6.4, 7.0)
    const P = faces(pr)
    // Three doors between rusticated piers, lamp panels with little pediments between them.
    for (const s of [6.5, 12.75, 19.0]) doorway(P.n, s, 2.6, PLINTH, 6.0)
    for (const s of [3.0, 9.6, 15.9, 22.5]) {
      fblock(trim, P.n, s - 1.0, s + 1.0, PLINTH, 6.3, 0, 0.12, { top: false })
      // Rusticated pier: banded joints (p1).
      if (D) for (let z = PLINTH + 0.6; z < 6.0; z += 0.75) fblock(trim, P.n, s - 1.05, s + 1.05, z, z + 0.2, 0.12, 0.18, { bottom: true })
      if (D) {
        fpanel(wall, P.n, s - 0.6, s + 0.6, 3.6, 5.2, 0.16)
        fgable(trim, P.n, s - 0.75, s + 0.75, 5.3, 0.45, 0.12, 0.3)
        fblock(trim, P.n, s - 0.75, s + 0.75, 5.2, 5.3, 0.12, 0.3, { bottom: true })
      }
    }
    for (const f of [P.e, P.w]) arched(f, 2.0, 1.8, PLINTH + 0.6, 5.6)
    // The upper storey wall behind the columns: window, oculus and arched niche in each bay.
    const wallR = rect(-11.8, 12.3, 12.7, 14.6)
    box(wall, wallR, 7.0, 14.2, { top: false })
    const W = faces(wallR)
    for (const s of [5.4, 12.05, 18.7]) {
      square(W.n, s, 1.9, 8.0, 11.0)
      if (D) {
        // The window's aedicule: a small column each side, a cartouche under the oculus (p1).
        for (const e of [-1, 1]) engaged(W.n, s + e * 1.45, 7.9, 11.0, 0.17)
        fblock(trim, W.n, s - 0.6, s + 0.6, 11.3, 11.9, 0, 0.25)
      }
      oculus(W.n, s, 12.4, 0.75)
      if (D) archivolt(W.n, s, 11.9, 1.75, 0.3, 0.06)
      else farch(trim, W.n, s, 4.1, 11.9, 11.9, 0.04, AR)
    }
    // Balcony across the portico, between the column pairs and outside them.
    const B = faces(rect(-12.4, 12.9, 12.7, 16.8))
    balustrade(B.n, 0.3, len(B.n) - 0.3, 7.0, 1.0, -0.5, -0.1)
    // Paired Corinthian columns (OSM column parts), 1 m diameter, on the arcade.
    for (const x of [-11.3, -9.8, -4.1, -2.6, 3.0, 4.5, 10.2, 11.7]) column(x, 16.0, 7.0, 14.5, 0.5)
    // Entablature and pediment; the raking cornice proud of the tympanum.
    bbox(trim, rect(-12.4, 12.9, 12.6, 16.8), 14.5, 17.0, 0.25, true)
    const E = faces(rect(-12.4, 12.9, 12.6, 16.8))
    fgable(trim, E.n, 0, 25.3, 17.0, 3.2, -4.0, 0.15, true)
    if (D) {
      fblock(wall, E.n, 0.3, 25.0, 15.3, 16.2, 0, 0.04, { top: false }) // frieze
      fgable(trim, E.n, -0.3, 25.6, 16.95, 3.4, 0.0, 0.45)
      fgable(wall, E.n, 1.2, 24.1, 17.35, 2.55, 0.15, 0.2)
    }
    // Front pavilion roof: a grey hip behind the pediment, its ridge below the
    // pediment's apex (aerial p14).
    box(roof, rect(-11.3, 11.8, 6.8, 12.8), 17.2, 17.4, { top: false })
    hipRoof(rect(-11.3, 11.8, 6.8, 12.8), 17.4, 1.5, 'x', 17.1)
    // The front stair from the garden terrace, between two cheek plinths (p11).
    const nSteps = D ? 9 : 3, run = 4.5 / nSteps
    for (let i = 0; i < nSteps; i++) {
      const y0 = 16.7 + run * i
      box(trim, rect(-9.0, 9.5, y0, y0 + run), 0, PLINTH * (1 - i / nSteps), { top: true })
    }
    for (const x of [-10.5, 11.0]) bbox(trim, rect(x - 1.5, x + 1.5, 16.7, 21.2), 0, PLINTH + 1.0, 0.2)
  }

  // --- Rear pavilion (south), gabled (ESTIMATED: not seen in any photo).
  {
    const r = rect(-12.0, 12.5, -20.6, -11.6)
    base(r, 17.0)
    ledge(trim, r, 16.2, 0.5, 0.8)
    const F = faces(r)
    bays(2, len(F.s) - 2, 3, (s) => {
      arched(F.s, s, 2.0, PLINTH + 0.9, 6.2)
      arched(F.s, s, 1.9, 8.2, 13.0)
    })
    fgable(trim, F.s, 0, len(F.s), 17.0, 2.0, -9.0, 0, true)
    for (const f of [F.e, F.w]) bays(1, len(f) - 1, 2, (s) => square(f, s, 1.5, 8.2, 12.4))
  }

  const lit = (_p: V3, n: V3) => (n[2] > 0.7 ? 0.15 : n[1] > 0.5 ? 0.9 : 0.55)
  return [
    { part: wall, material: { ...finish('ipiranga-ochre', 0xe6c98c), floodlight: lit } },
    { part: trim, material: { ...PALETTE.trim, floodlight: lit } },
    { part: win, material: PALETTE.window },
    { part: roof, material: PALETTE.roof },
    { part: door, material: finish('museu-door-oak', 0x8c6d50) },
  ]
}

const extras = { bearing: 355, osm: 'way/166784137', footprint: [123, 41.8], height: 22.5 }
await finishModel(ID, 'Museu Paulista (Museu do Ipiranga)', build(false), extras, 6500)
await finishModel(ID, 'Museu Paulista (Museu do Ipiranga)', build(true), extras, 40000, true)
