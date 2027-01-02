/**
 * Hotel Miramar, Westerland, Sylt: procedural, CC0-1.0.
 * bun generators/sylt-hotel-miramar.ts
 *
 * The Art Nouveau hotel of 1903 on the promenade: grey render between cream
 * bays with red-brown window surrounds, a yellow band under the eaves, a dark
 * standing-seam mansard with round-headed dormers; in the middle of the north
 * front a curved gable over a tall yellow niche with the name on its arch, bow
 * balconies and a copper-roofed glass porch; a chamfered corner over a round
 * bay; a veranda with segmental arches on the sea side.
 *
 * Frame: bearing 0. Authored in the survey's frame, metres from 8.2985 E,
 * 54.9074 N and heights in metres NHN, then moved (SHIFT) onto the OSM
 * outline, whose centroid is the anchor; the outline lies 2.6 m east and 0.4 m
 * south of the survey. y = 0 is 7.69 m NHN, 0.3 m under the lowest ground at
 * the south-east corner; the ground rises to 10 m in the north and west.
 *
 * Sources
 * - Surface model bDOM20, terrain DGM1, LoD2 building model, aerial:
 *   (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de
 * - OSM way/187989905 (ODbL), identity and place. Wikidata Q111852103.
 * - Photos, all on https://commons.wikimedia.org/wiki/File:...
 *   20231014_xl_1801-Hotel_Miramar.jpg, Molgreen, CC BY-SA 4.0 (north and west front, 2023)
 *   Westerland_Miramar.jpg, Uwe Barghaan, CC BY 3.0 (gable, 2008)
 *   Near_Westerland.JPG, FerencHsu802, public domain (north-east corner)
 *   Westerländer_Seepromenade_im_April_2012_–_2.jpg, Sebastian Martin Dicke, CC BY-SA 4.0 (north)
 *   Aerial_photograph_8135_DxO.jpg, Walter Rademacher, CC BY-SA 3.0 (west, 2012)
 *   Luftaufnahmen_Nordseekueste_2012-05-by-RaBoe-162.jpg, Ra Boe / Wikipedia, CC BY-SA 3.0 de (north-west, 2012)
 *
 * Measured (surface model, LoD2): plan, flat roof at 27.8 m, plant boxes, low
 *   wing, veranda and court levels, porch, gable crest. Measured by a joint
 *   camera fit of four photos, facades rectified (0.1 to 0.3 m): all bays,
 *   floors, windows and dormers of the north, north-east and west fronts and of
 *   the northern half of the east front, the gable, the veranda's arches, the
 *   west side of the east wing.
 * Estimated: depth of the niche, columns and porch glazing, rear dormers.
 * Invented: the southern half of the east front, the south end's lower floors
 *   and the court walls, in the rhythm of the visible sides; no photo shows them.
 * One dark colour stands for the mansard and the green copper of porch and
 * balconies, one cream for trim, plinth and window frames (six materials).
 * Left out: the bar's sign lettering, awnings, beach chairs, fences, flagpole.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { lettering } from './block-letters'
import { bar as rod } from './sylt-leuchtturm-kampen'
import { archBand, box, flat, outline, poly, rect, relief, round, stroke, wall, write, type Face, type Head, type Layer, type Opening, type UZ } from './sylt-st-severin'
import { inset } from './sylt-st-niels'
import { bar, plate } from './sylt-rathaus'

type P2 = [number, number]
const BASE = 7.69
/** The OSM outline's centroid from the survey's origin. */
const CENTRE: P2 = [-0.26, 8.89]
const SHIFT: V3 = [2.6 - CENTRE[0], -0.4 - CENTRE[1], -BASE]

// the main block, counter-clockwise from the chamfered north-east corner
const MAIN: P2[] = [
  [12.15, 20.9], [9.56, 24.13], [-20.3, 24.13], [-20.3, 2.73], [-11.8, 2.73], [-11.8, 11.18], [-0.6, 11.18], [-1.85, 2.73],
  [-2.39, -0.58], [-5.21, -0.14], [-6.06, -5.3], [-7.25, -12.57], [6.31, -14.75], [7.48, -7.43], [9.24, 3.64], [9.74, 3.56], [10.86, 13.36], [11.35, 13.27],
]
const EAVE = 25.05, FLAT = 27.8, OVER = 0.35, IN = 1.05

/** A closed outline moved d metres outwards (counter-clockwise ring). */
function grow(ring: P2[], d: number): P2[] {
  const n = ring.length
  return ring.map((p, i) => {
    const a = ring[(i + n - 1) % n], b = ring[(i + 1) % n], u = unit(a, p), v = unit(p, b), k = 1 + u[0] * v[0] + u[1] * v[1]
    return [p[0] + ((u[1] + v[1]) * d) / k, p[1] - ((u[0] + v[0]) * d) / k]
  })
}
const unit = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }
/** The wall from a to b, the outside on the right. */
const side = (a: P2, b: P2): { P: Face; L: number } => { const t = unit(a, b); return { P: flat(a[0], a[1], t[0], t[1]), L: Math.hypot(b[0] - a[0], b[1] - a[1]) } }
/** A level polygon of any shape, facing up, by clipping ears. */
function level(part: Part, ring: P2[], z: number) {
  const r = [...ring], turn = (a: P2, b: P2, c: P2) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])
  while (r.length > 2) {
    const i = r.findIndex((p, k) => {
      const a = r[(k + r.length - 1) % r.length], c = r[(k + 1) % r.length]
      return turn(a, p, c) > 1e-9 && r.every((q) => q === a || q === p || q === c || turn(a, p, q) < 0 || turn(p, c, q) < 0 || turn(c, a, q) < 0)
    })
    if (i < 0) break
    const t = [r[(i + r.length - 1) % r.length], r[i], r[(i + 1) % r.length]]
    poly(part, t.map(([x, y]): V3 => [x, y, z]), [0, 0, 1]); r.splice(i, 1)
  }
}

type Bay = { /** Painted, not moulded cornices, as on the sea side. */ flush?: boolean; u: number; /** Spacing of the railing's bars. */ step?: number; kind: 'win' | 'bal'; from?: number; doors?: boolean; dormer?: number | false }

function build(detail: boolean): Layer[] {
  const grey = new Part(), cream = new Part(), brown = new Part(), yellow = new Part(), dark = new Part(), glass = new Part()
  const D = 0.28

  // ================================================================ windows
  const arch = (u: number, w: number, z1: number, head: Head) => (x: number) => (head === 'segment' ? z1 - w * 0.2 * ((2 * (x - u)) / w) ** 2 : z1)
  /** White casement or French window set back in its opening; from afar a pane on the wall. */
  const win = (P: Face, u: number, w: number, z0: number, z1: number, head: Head, o: { door?: boolean; cols?: number; reveal?: Part; lights?: boolean } = {}): Opening[] => {
    if (!detail) {
      relief(glass, P, outline(u, w, z0, z1, head, 3), 0.14)
      return []
    }
    const Q = inset(P, D), top = arch(u, w, z1, head), f = 0.09, h = w / 2, cols = o.cols ?? 2, zt = z0 + (z1 - z0) * (o.door ? 0.72 : 0.62), spring = head === 'segment' ? z1 - w * 0.2 : z1
    for (const s of [-1, 1]) bar(cream, Q, rect(Math.min(u + s * h, u + s * (h - f)), Math.max(u + s * h, u + s * (h - f)), z0, spring + 0.02), 0.09)
    bar(cream, Q, rect(u - h, u + h, z0, z0 + f), 0.09); bar(cream, Q, rect(u - h, u + h, zt - 0.05, zt + 0.05), 0.1)
    if (head === 'segment') { const k = [-1, -0.5, 0, 0.5, 1].map((i) => u + i * h); for (let i = 0; i < 4; i++) { const [a, b] = [k[i], k[i + 1]], y = top(a), z = top(b); cream.quad(Q(a, y - f, -0.09), Q(b, z - f, -0.09), Q(b, z, -0.09), Q(a, y, -0.09)); cream.quad(Q(a, y - f, 0.03), Q(b, z - f, 0.03), Q(b, z - f, -0.09), Q(a, y - f, -0.09)) } }
    else bar(cream, Q, rect(u - h, u + h, z1 - f, z1), 0.09)
    const post = (x: number, a: number, b: number, t = 0.07) => bar(cream, Q, rect(x - t / 2, x + t / 2, a, b), 0.075)
    if (o.door) { post(u - w * 0.2, z0, zt); post(u + w * 0.2, z0, zt) }
    else if (cols === 2) post(u, zt, top(u) - 0.03)
    else for (let i = 1; i < cols; i++) post(u - h + (i * w) / cols, z0, top(u - h + (i * w) / cols) - 0.03, 0.09)
    if (o.lights) { const n = Math.round(w / 0.28); for (let i = 1; i < n; i++) post(u - h + (i * w) / n, zt, top(u - h + (i * w) / n) - 0.03, 0.035); bar(cream, Q, rect(u - h, u + h, (zt + spring) / 2 + 0.03, (zt + spring) / 2 + 0.065), 0.065) }
    return [{ u, w, z0, z1, head, n: 6, fill: glass, depth: D, reveal: o.reveal ?? brown }]
  }
  /** A flat surround round an arched opening: jambs and head, or the head alone. */
  const rim = (part: Part, P: Face, u: number, w: number, z0: number, z1: number, t: number, head: Head, out = 0.07, jambs = true) => {
    const n = detail ? 6 : 2, cut = (l: UZ[]) => (jambs ? [l[1], ...l.slice(2), l[0]] : l.slice(2)), a = cut(outline(u, w, z0, z1, head, n)), b = cut(outline(u, w + 2 * t, z0, z1 + t, head, n))
    if (!detail) { relief(part, P, outline(u, w + 2 * t, jambs ? z0 : z1 - w * 0.2, z1 + t, head, 3), out); return }
    const q = (k: UZ, l: UZ, d0: number, d1: number, m: UZ = k, o: UZ = l) => part.quad(P(...k, d0), P(...l, d0), P(...o, d1), P(...m, d1))
    for (let i = 0; i < a.length - 1; i++) { q(a[i], b[i], -out, -out, a[i + 1], b[i + 1]); q(b[i], b[i + 1], 0, -out); q(a[i + 1], a[i], 0, -out) }
    const e = a.length - 1; q(a[0], b[0], 0, -out); q(b[e], a[e], 0, -out)
  }
  const sill = (P: Face, u: number, w: number, z: number, h = 0.14, out = 0.12) => relief(brown, P, rect(u - w / 2, u + w / 2, z - h, z), out)

  // ================================================================ balconies
  /** White iron railing along a line, its bars bellied outwards. */
  /** A thin flat bar along the railing, seen from both sides. */
  const wire = (l: V3[], t: P2, q: number) => { for (let i = 0; i < l.length - 1; i++) { const e = (p: V3, k: number): V3 => [p[0] + t[0] * k * q, p[1] + t[1] * k * q, p[2]], [a, b] = [l[i], l[i + 1]]; cream.quad(e(a, -1), e(a, 1), e(b, 1), e(b, -1)); cream.quad(e(a, 1), e(a, -1), e(b, -1), e(b, 1)) } }
  const railing = (pts: [number, number][], z: number, h: number, step: number, belly = 0.13) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], t = unit(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1]), n = detail ? Math.max(1, Math.round(L / step)) : 1
      rod(cream, [...a, z + h], [...b, z + h], detail ? 0.025 : 0.04, 3)
      if (detail) rod(cream, [...a, z + 0.1], [...b, z + 0.1], 0.018, 3)
      for (let k = 0; k < n; k++) {
        const x = a[0] + (t[0] * L * k) / n, y = a[1] + (t[1] * L * k) / n, o = (d: number, q: number): V3 => [x + t[1] * d, y - t[0] * d, z + h * q]
        if (!detail || k === 0) rod(cream, o(0, 0), o(0, 1), detail ? 0.022 : 0.035, 3)
        else { const l = belly ? [o(0, 0.1), o(belly, 0.24), o(belly * 0.75, 0.42), o(0, 0.64), o(0, 1)] : [o(0, 0.1), o(0, 1)]; wire(l, t, 0.018) }
      }
    }
    const e = pts[pts.length - 1]; rod(cream, [...e, z], [...e, z + h], detail ? 0.022 : 0.035, 3)
  }
  const balcony = (P: Face, u: number, z: number, step = 0.48) => {
    const at = (a: number, d: number): P2 => { const p = P(a, 0, -d); return [p[0], p[1]] }, w = 1.5
    const ring = [at(u - w, -0.03), at(u - w, 1), at(u + w, 1), at(u + w, -0.03)]
    plate(cream, ring.map(([x, y]): V3 => [x, y, z - 0.35]), [0, 0, 0.35])
    // the wall's right hand is the outside, so the line runs with it
    if (!detail) return
    railing([at(u - w + 0.05, 0.05), at(u - w + 0.05, 0.95), at(u + w - 0.05, 0.95), at(u + w - 0.05, 0.05)], z, 0.98, step)
  }

  // ================================================================ one front: grey fields between cream bays
  const X = 1e6, HB = 1.08, HC = 1.28
  const front = (P: Face, L: number, bays: Bay[], ground: Opening[] = [], u0 = 0, top = EAVE + 0.02) => {
    // the plinth is a wall of its own: its openings are wider than the bays above
    const Z = 14.1
    let at = u0
    wall(P, [u0, L], () => Z, [{ part: cream, to: () => X }], ground)
    const high = (a: number, b: number, bands: [Part, number][], o: Opening[] = []) => {
      if (b - a < 1e-3 || !bands.length) return
      // walls start at z = 0, so lift the frame: heights here count from Z
      wall((u, z, d) => P(u, z + Z, d), [a, b], () => top - Z, bands.map(([part, to]) => ({ part, to: () => to - Z })), o.map((w) => ({ ...w, z0: w.z0 - Z, z1: w.z1 - Z, back: undefined })))
    }
    const field: [Part, number][] = [[grey, 23.22], [cream, 23.5], [yellow, X]], edge: [Part, number][] = [[cream, 23.5], [yellow, X]]
    for (const b of [...bays].sort((p, q) => p.u - q.u)) {
      const u = b.u, from = b.from ?? 0, o: Opening[] = []
      const e = detail ? HC : HB
      high(at, u - e, field); high(u - HC, u - HB, detail ? edge : []); high(u + HB, u + HC, detail ? edge : []); at = u + e
      const w = 1.5, F = b.kind === 'bal'
      if (detail) relief(cream, P, rect(u - 1.38, u + 1.38, 24.02, 24.2), b.flush ? 0.07 : 0.18)
      if (!detail) {
        const quad = (part: Part, a: number, c: number, z0: number, z1: number) => part.quad(P(u + a, z0), P(u + c, z0), P(u + c, z1), P(u + a, z1))
        const ring = (part: Part, a: UZ[], c: UZ[]) => { for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; part.quad(P(...a[i]), P(...a[j]), P(...c[j]), P(...c[i])) } }
        const pane = (z0: number, z1: number, a: number, c: number) => {
          const l = rect(u - HB, u + HB, z0, z1), m = rect(u - w / 2, u + w / 2, a, c), i = rect(u - w / 2 + 0.13, u + w / 2 - 0.13, a + 0.13, c - 0.13)
          ring(brown, l, m); ring(cream, m, i); glass.quad(P(...i[0]), P(...i[1]), P(...i[2]), P(...i[3]))
        }
        const z = [Z]
        if (from < 1) { pane(Z, 16.95, 14.35, 16.25); z[0] = 16.95 }
        if (F) { if (from < 2) { quad(cream, -HB, HB, z[0], 17.1); pane(17.1, 20.35, 17.2, 19.7) } else quad(cream, -HB, HB, z[0], 20.35); pane(20.35, 23.52, 20.45, 23.2) }
        else { if (from < 2) { quad(cream, -HB, HB, z[0], 17.25); pane(17.25, 20.1, 18, 19.85); z[0] = 20.1 } quad(cream, -HB, HB, z[0], 21.15); pane(21.15, 23.52, 21.45, 23.2) }
        quad(grey, -HB, HB, 23.52, 24); quad(cream, -HB, HB, 24, 24.2); quad(yellow, -HB, HB, 24.2, top)
        if (!F && from < 2) relief(grey, P, [[u - 0.85, 20.15], [u + 0.85, 20.15], [u + 0.45, 20.75], [u - 0.45, 20.75]], 0.07)
        if (F) { if (from < 1) balcony(P, u, 17.1); balcony(P, u, 20.35) }
        if (b.dormer !== false) dormer(P, u + (b.dormer ?? 0))
        continue
      }
      const onRoof = from === 1 && b.doors // French windows on to a roof terrace
      if (from < 1) o.push(...win(P, u, w, b.doors ? 14.25 : 14.35, 16.35, 'segment', { door: b.doors }))
      if (from < 2) o.push(...(F || onRoof ? win(P, u, w, from ? 17.4 : 17.2, 19.7, 'flat', { door: true }) : win(P, u, w, 18, 19.85, 'flat')))
      o.push(...(F ? win(P, u, w, 20.45, 23.2, 'flat', { door: true }) : win(P, u, w, 21.45, 23.2, 'flat')))
      high(u - HB, u + HB, F ? [[brown, 23.52], [grey, 24], [yellow, X]] : [[brown, 16.98], [cream, 17.25], [brown, 20.1], [cream, 21.15], [brown, 23.52], [grey, 24], [yellow, X]], o)
      if (F) { if (from < 1) balcony(P, u, 17.1, b.step); balcony(P, u, 20.35, b.step) } else {
        const n = 6, lobe = (x: number, r: number, h: number): UZ[] => Array.from({ length: n + 1 }, (_, i): UZ => [x + r * Math.cos((Math.PI * i) / n), 20.12 + h * Math.sin((Math.PI * i) / n)])
        relief(grey, P, lobe(u, 0.55, 0.62), 0.07)
        for (const s of [-1, 1]) relief(grey, P, lobe(u + s * 0.52, 0.43, 0.42), 0.07)
        if (from < 2 && !onRoof) relief(grey, P, rect(u - 0.75, u + 0.75, 17.42, 17.75), 0.07)
        if (from < 2) { relief(cream, P, rect(u - 1.4, u + 1.4, 17.02, 17.2), b.flush ? 0.07 : 0.16); if (!onRoof) sill(P, u, 2.36, 17.98) }
        if (detail) sill(P, u, 2.2, 21.42, 0.16)
      }
      if (detail && from < 1) { relief(cream, P, [[u - 0.09, 16.36], [u + 0.09, 16.36], [u + 0.16, 16.9], [u - 0.16, 16.9]], 0.12); if (!b.doors) sill(P, u, 2.1, 14.3, 0.2) }
      if (b.dormer !== false) dormer(P, u + (b.dormer ?? 0))
    }
    high(at, L, field)
    return P
  }
  /** Dark round-headed dormer with a white four-light window. */
  const dormer = (P: Face, u: number) => {
    const Q = inset(P, -0.2)
    if (!detail) {
      const l: UZ[] = [[u - 0.7, 25.25], [u + 0.7, 25.25], [u + 0.7, 26.72], [u, 27.02], [u - 0.7, 26.72]], m: UZ[] = [[u - 0.46, 25.5], [u + 0.46, 25.5], [u + 0.46, 26.45], [u, 26.72], [u - 0.46, 26.45]]
      for (let i = 0; i < 5; i++) { const j = (i + 1) % 5; cream.quad(Q(...l[i]), Q(...l[j]), Q(...m[j]), Q(...m[i])); if (i) dark.quad(Q(...l[i], 1.3), Q(...l[j], 1.3), Q(...l[j]), Q(...l[i])) }
      glass.cap(m.map((p) => Q(...p)), true); return
    }
    relief(dark, Q, outline(u, 1.52, 25.25, 27.02, 'segment', 6), 0, 1.3)
    relief(cream, Q, outline(u, 1.16, 25.42, 26.86, 'segment', 6), 0.07)
    const q = (x: number) => 26.77 - 0.2 * ((x - u) / 0.48) ** 2
    for (const s of [-1, 1]) {
      const a = u + s * 0.035, b = u + s * 0.48, m = (a + b) / 2
      relief(glass, Q, rect(Math.min(a, b), Math.max(a, b), 25.52, 26.26), 0.13); relief(glass, Q, [[a, 26.33], [b, 26.33], [b, q(b)], [m, q(m)], [a, q(a)]], 0.13)
    }
  }
  /** The grey string course over the plinth. */
  const course = (P: Face, a: number, b: number) => { relief(cream, P, rect(a, b, 13.35, 13.62), 0.13); if (detail) relief(cream, P, rect(a, b, 13.58, 13.68), 0.2) }

  const S = MAIN.map((a, i) => side(a, MAIN[(i + 1) % MAIN.length]))
  const shop = (P: Face, u: number, w: number, z0: number, z1: number, cols: number, lights: boolean) => { rim(brown, P, u, w, z0, z1, 0.24, 'segment'); if (detail) relief(cream, P, rect(u - 0.12, u + 0.12, z1 + 0.02, z1 + 0.3), 0.12); return win(P, u, w, z0, z1, 'segment', { cols, lights }) }
  const plainWin = (P: Face, u: number, z0 = 10.1, z1 = 12.1) => { rim(brown, P, u, 1.25, z0, z1, 0.2, 'flat'); if (detail) sill(P, u, 1.75, z0); return win(P, u, 1.25, z0, z1, 'flat') }

  // chamfered corner over the round bay
  front(S[0].P, S[0].L, [{ u: S[0].L / 2, kind: 'bal', doors: true, step: 0.27 }])
  // ---------------------------------------------------------------- north front
  {
    const { P, L } = S[1], g0 = 11.37, g1 = 19.09
    front(P, g0, [{ u: 2.65, kind: 'win' }, { u: 6.3, kind: 'bal', step: 0.27 }, { u: 10.02, kind: 'win', dormer: -0.15 }], [...shop(P, 2.1, 2.1, 10, 12.3, 2, false), ...shop(P, 7.7, 2.7, 10, 12.3, 2, false)])
    front(P, L, [{ u: 21.4, kind: 'win' }, { u: 26.6, kind: 'bal', step: 0.27 }], [...shop(P, 21.45, 3, 10.35, 12.75, 1, true), ...shop(P, 26.65, 3.15, 10.35, 12.75, 1, true)], g1)
    course(P, 0.02, g0); course(P, g1, L)
    if (detail) { sill(P, 2.1, 2.7, 9.97); sill(P, 7.7, 3.3, 9.97) }
    if (detail) relief(dark, P, rect(23.45, 24.65, 11.55, 12.4), 0.09)
  }
  // ---------------------------------------------------------------- west front, over the veranda
  front(S[2].P, S[2].L, [{ u: 1.9, kind: 'win', flush: true }, { u: 5.3, kind: 'bal', step: 0.27, doors: true, flush: true }, { u: 9.3, kind: 'win', doors: true, flush: true }, { u: 14.3, kind: 'bal', step: 0.27, doors: true, flush: true }, { u: 18.5, kind: 'win', doors: true, flush: true }])
  // ---------------------------------------------------------------- court and west side of the east wing
  front(S[3].P, S[3].L, []); front(S[4].P, S[4].L, [{ u: 4, kind: 'win', from: 1, doors: true, dormer: false }])
  front(S[5].P, S[5].L, [{ u: 4.2, kind: 'win', dormer: false }, { u: 8.2, kind: 'win', dormer: false }])
  { const P = front(S[6].P, S[6].L, []); for (const u of [1.2, 3.2, 7.4]) dormer(P, u) }
  front(S[7].P, S[7].L, []); front(S[8].P, S[8].L, [])
  front(S[9].P, S[9].L, [{ u: 2.4, kind: 'win', from: 1, doors: true, dormer: -0.2 }]); dormer(S[9].P, 4.35); front(S[10].P, S[10].L, [{ u: 1.35, kind: 'win', from: 1, doors: true, dormer: false }, { u: 5.5, kind: 'bal', from: 1, dormer: false }])
  // yellow stack rising from the court
  box(yellow, -2.35, -0.9, 5.4, 6.8, 13.8, 29.3); box(dark, -2.45, -0.8, 5.3, 6.9, 29.3, 29.45, true)
  // ---------------------------------------------------------------- south end and east front
  {
    const { P, L } = S[11]
    front(P, L, [{ u: 3.4, kind: 'win' }, { u: 10.3, kind: 'win' }], plainWin(P, 10.3)); course(P, 0.02, L)
    const E = [[12, [1.9, 5.5]], [13, [1.9, 5.6, 9.3]], [15, [2.45, 6.35]]] as [number, number[]][]
    for (const [i, us] of E) { const { P, L } = S[i]; front(P, L, us.map((u, k) => ({ u, kind: i === 15 || (i === 13 && k === 1) || (i === 12 && k === 0) ? 'bal' : 'win' })), us.flatMap((u) => plainWin(P, u))); course(P, 0.02, L) }
    for (const i of [14, 16]) { front(S[i].P, S[i].L, []) }
    const N = S[17]
    const cellar = detail ? win(N.P, 1.7, 0.95, 8.3, 8.95, 'segment') : []
    front(N.P, N.L, [{ u: 1.75, kind: 'win' }, { u: 5.4, kind: 'win' }], [...shop(N.P, 1.7, 1.3, 9.95, 12.2, 3, true), ...shop(N.P, 5.3, 1.95, 9.95, 12.35, 3, true), ...cellar]); course(N.P, 0.02, N.L)
    if (detail) { rim(brown, N.P, 1.7, 0.95, 8.3, 8.95, 0.16, 'segment'); sill(N.P, 1.7, 1.75, 9.9); sill(N.P, 5.3, 2.4, 9.9) }
  }

  // ================================================================ mansard, gutter and flat roof
  {
    const out = grow(MAIN, OVER), inn = grow(MAIN, -IN), lip = grow(MAIN, -0.03), n = MAIN.length
    MAIN.forEach((_, i) => {
      const j = (i + 1) % n, a = out[i], b = out[j], t = unit(MAIN[i], MAIN[j]), o: V3 = [t[1], -t[0], 0]
      // the north front's mansard and gutter stop at the gable, whose niche reaches in behind them; only the slope's upper part runs through
      const mid = i === 1, g = (x: number, q: P2): P2 => (mid ? [x, q[1]] : q), z0 = EAVE + 0.12, zm = 26.6, ym = a[1] - ((OVER + IN) * (zm - z0)) / (FLAT - z0)
      for (const [p, q, e0, e1, l0, l1] of mid ? [[a, g(-3.25, a), inn[i], g(-3.25, inn[i]), lip[i], g(-3.25, lip[i])], [g(-8.09, a), b, g(-8.09, inn[i]), inn[j], g(-8.09, lip[i]), lip[j]]] : [[a, b, inn[i], inn[j], lip[i], lip[j]]]) {
        poly(dark, [[...p, z0], [...q, z0], [...e1, FLAT], [...e0, FLAT]], [o[0], o[1], 0.5])
        poly(dark, [[...p, EAVE - 0.05], [...q, EAVE - 0.05], [...q, z0], [...p, z0]], o)
        poly(dark, [[...p, EAVE - 0.05], [...q, EAVE - 0.05], [...l1, EAVE - 0.05], [...l0, EAVE - 0.05]], [0, 0, -1])
      }
      if (mid) poly(dark, [[-3.25, ym, zm], [-8.09, ym, zm], [-8.09, inn[i][1], FLAT], [-3.25, inn[i][1], FLAT]], [0, 1, 0.5])
      if (!detail) return
      const L = Math.hypot(b[0] - a[0], b[1] - a[1]), k = Math.floor(L / 0.62), M = Math.hypot(OVER + IN, FLAT - EAVE)
      for (let s = 1; s < k; s++) { // standing seams
        const f = (L * s) / k, p = [a[0] + t[0] * f, a[1] + t[1] * f], c = [inn[i], inn[j]].map((q) => (q[0] - a[0]) * t[0] + (q[1] - a[1]) * t[1])
        const g = Math.min(1, f < c[0] ? f / c[0] : f > c[1] ? (L - f) / (L - c[1]) : 1)
        if (g < 0.12 || (mid && p[0] < -1.7 && p[0] > -9.65)) continue
        const at = (v: number, e: number, h: number): V3 => [p[0] + t[0] * e - o[0] * (OVER + IN) * v + (o[0] * h * (FLAT - EAVE)) / M, p[1] + t[1] * e - o[1] * (OVER + IN) * v + (o[1] * h * (FLAT - EAVE)) / M, EAVE + 0.12 + (FLAT - EAVE - 0.12) * v + (h * (OVER + IN)) / M]
        for (const e of [-1, 1]) poly(dark, [at(0, 0, 0.06), at(g, 0, 0.06), at(g, e * 0.035, -0.02), at(0, e * 0.035, -0.02)], [t[0] * e + o[0], t[1] * e + o[1], 0.3])
      }
    })
    level(dark, inn, FLAT)
    box(dark, -0.7, 2.3, 13.6, 18.4, FLAT - 0.1, 30.6); box(dark, -6, -2, -10.3, -5.4, EAVE - 0.1, 31.1)
    for (const [x, y, w, d, h] of [[-14.5, 14, 1.2, 1, 0.35], [3.8, 9.4, 0.6, 0.6, 0.9], [1.6, 3.4, 1.4, 1, 0.35], [2.4, -11.5, 1.2, 1, 0.35]]) box(cream, x - w / 2, x + w / 2, y - d / 2, y + d / 2, FLAT - 0.05, FLAT + h, true)
    // the name in standing letters over the corner
    const t = unit(MAIN[0], MAIN[1]), q = grow(MAIN, -IN - 0.8), w = 4.34, k = 4.3 / w, a: P2 = [(q[0][0] + q[1][0]) / 2 - t[0] * 1.55, (q[0][1] + q[1][1]) / 2 - t[1] * 1.55]
    if (detail) for (const s of [1, -1]) lettering(yellow, 'MIRAMAR', detail ? 3 : 1, 0.06, (u, v, d) => [a[0] + t[0] * (u * k - 0.85) + t[1] * s * d, a[1] + t[1] * (u * k - 0.85) - t[0] * s * d, FLAT + 0.1 + v * 0.65])
    if (detail) for (const u of [0.1, 1.2, 2.2, 3.3, 4.1]) rod(dark, [a[0] + t[0] * (u * k - 0.85), a[1] + t[1] * (u * k - 0.85), FLAT - 0.05], [a[0] + t[0] * (u * k - 0.85), a[1] + t[1] * (u * k - 0.85), FLAT + 0.45], 0.04, 3)
  }

  // ================================================================ round bay at the corner
  {
    const cx = 11.2, cy = 22.6, r = 2.05, mid = Math.atan2(2.59, 3.23), R = round(cx, cy, r), n = detail ? 24 : 8, us = Array.from({ length: n + 1 }, (_, i) => (mid + (-1.85 + (3.7 * i) / n)) * r)
    const ow = [-0.82, 0, 0.82].map((a) => (mid + a) * r)
    wall(R, us, () => 13.3, [{ part: cream, to: () => X }], detail ? ow.map((u): Opening => ({ u, w: 0.8, z0: 10, z1: 12.3, head: 'round', n: 8, fill: glass, depth: 0.22, reveal: brown })) : [])
    for (const u of ow) {
      rim(brown, R, u, 0.8, 10, 12.3, 0.17, 'round')
      if (detail) { const Q = inset(R, 0.22); sill(R, u, 1.2, 9.97, 0.15); bar(cream, Q, rect(u - 0.4, u + 0.4, 11.35, 11.45), 0.08); for (const s of [-1, 1]) bar(cream, Q, rect(u + s * 0.36 - 0.04, u + s * 0.36 + 0.04, 10, 11.95), 0.08); bar(cream, Q, rect(u - 0.4, u + 0.4, 10, 10.08), 0.08) } else relief(glass, R, outline(u, 0.8, 10, 12.3, 'round', 3), 0.14)
    }
    const at = (i: number, q: number, z: number): V3 => { const a = us[i] / r; return [cx + q * Math.cos(a), cy + q * Math.sin(a), z] }
    const hoop = (r0: number, r1: number, z0: number, z1: number) => { for (let i = 0; i < n; i++) { cream.quad(at(i, r1, z0), at(i + 1, r1, z0), at(i + 1, r1, z1), at(i, r1, z1)); cream.quad(at(i + 1, r0, z0), at(i, r0, z0), at(i, r0, z1), at(i + 1, r0, z1)); cream.quad(at(i, r1, z1), at(i + 1, r1, z1), at(i + 1, r0, z1), at(i, r0, z1)); cream.quad(at(i + 1, r1, z0), at(i, r1, z0), at(i, r0, z0), at(i + 1, r0, z0)) } }
    if (detail) { hoop(r - 0.3, r + 0.17, 13.1, 13.42); hoop(r - 0.2, r + 0.12, 14.02, 14.2) }
    poly(cream, us.map((_, i) => at(i, r - 0.1, 13.32)), [0, 0, 1])
    if (!detail) hoop(r - 0.12, r + 0.08, 13.25, 14.2)
    else for (let k = 0; k < 24; k++) { const a = mid - 1.75 + (3.5 * k) / 23, x = cx + (r - 0.04) * Math.cos(a), y = cy + (r - 0.04) * Math.sin(a), ring = (q: number, z: number) => Array.from({ length: 4 }, (_, i): V3 => [x + q * Math.cos((i * Math.PI) / 2), y + q * Math.sin((i * Math.PI) / 2), z]); cream.loft([ring(0.05, 13.4), ring(0.1, 13.64), ring(0.055, 14.04)]) }
  }

  // ================================================================ the middle gable
  {
    const Y = 24.62, W = 7.72, c = W / 2, x0 = -1.81, G = flat(x0, Y, -1, 0), Nd = 0.85
    const half: UZ[] = [[0, 28.3], [0.55, 28.2], [1, 27.93], [1.5, 27.42], [1.9, 27.18], [2.42, 27.12], [2.44, 26.45], [2.7, 26.02], [3.1, 25.8], [c, 25.74]]
    const crest: UZ[] = [...half.map(([a, z]): UZ => [c - a, z]).reverse(), ...half.slice(1).map(([a, z]): UZ => [c + a, z])]
    const zc = (u: number) => { for (let i = 0; i < crest.length - 1; i++) if (u <= crest[i + 1][0] + 1e-9) { const [a, p] = crest[i], [b, q] = crest[i + 1]; return p + ((q - p) * (u - a)) / (b - a) } return 25.74 }
    const niche: Opening = { u: c, w: 5.2, z0: 13.4, z1: 25.86, head: 'round', n: detail ? 20 : 8, fill: cream, depth: Nd, back: { w: 3.3, z0: 13.4, z1: 25 }, reveal: yellow }
    wall(G, crest.map((p) => p[0]), (u) => zc(u) - 0.08, [{ part: cream, to: () => 13.4 }, { part: grey, to: () => 23.1 }, { part: cream, to: () => X }], [niche])
    for (const [x, s] of [[x0, 1], [x0 - W, -1]]) {
      const F = s > 0 ? flat(x, 0, 0, 1) : flat(x, 0, 0, -1), a = s > 0 ? 24 : -Y, b = s > 0 ? Y : -24
      wall(F, [a, b], () => 25.7, [{ part: cream, to: () => 13.4 }, { part: grey, to: () => 23.1 }, { part: cream, to: () => X }])
      poly(dark, [[x, 24.1, 25], [x, 22.2, 25], [x, 22.2, 25.72], [x, 24.1, 25.72]], [s, 0, 0])
    }
    // coping of dark metal running back as the gable's roof, a yellow band under it
    const off = (d: number): UZ[] => crest.map((p, i) => {
      const a = crest[Math.max(0, i - 1)], b = crest[Math.min(crest.length - 1, i + 1)], l1 = Math.hypot(p[0] - a[0], p[1] - a[1]) || 1, l2 = Math.hypot(b[0] - p[0], b[1] - p[1]) || 1
      let t: UZ = i === 0 ? [1, 0] : i === crest.length - 1 ? [1, 0] : [(p[0] - a[0]) / l1 + (b[0] - p[0]) / l2, (p[1] - a[1]) / l1 + (b[1] - p[1]) / l2]
      const l = Math.hypot(...t), n: UZ = [t[1] / l, -t[0] / l], v = i === 0 || i === crest.length - 1 ? 0 : i, q: UZ = v ? [(p[0] - a[0]) / l1, (p[1] - a[1]) / l1] : [1, 0], k = 1 / Math.max(0.5, Math.abs(t[0] * q[0] + t[1] * q[1]) / l)
      return [p[0] + n[0] * d * k, p[1] + n[1] * d * k]
    })
    const clear = ([u, z]: UZ): UZ => [Math.min(W - 0.04, Math.max(0.04, u)), z]
    const lo = off(0.14), y1 = off(0.13).map(clear), y2 = off(0.46).map(clear)
    for (let i = 0; i < crest.length - 1; i++) {
      const [a, b, p, q] = [crest[i], crest[i + 1], lo[i], lo[i + 1]], A = (u: UZ, d: number) => G(u[0], u[1], d), nrm: V3 = [b[1] - a[1], 0, b[0] - a[0]]
      poly(dark, [A(a, -0.24), A(b, -0.24), A(b, 2.5), A(a, 2.5)], nrm)
      poly(dark, [A(a, -0.24), A(b, -0.24), A(q, -0.24), A(p, -0.24)], [0, 1, 0])
      poly(dark, [A(p, -0.24), A(q, -0.24), A(q, 0.05), A(p, 0.05)], [-nrm[0], 0, -nrm[2]])
      poly(dark, [G(a[0], 25, 2.5), G(b[0], 25, 2.5), A(b, 2.5), A(a, 2.5)], [0, -1, 0])
      relief(yellow, G, [y1[i], y1[i + 1], y2[i + 1], y2[i]], 0.09)
    }
    for (const [p, q, s] of [[crest[0], lo[0], 1], [crest[crest.length - 1], lo[lo.length - 1], -1]] as [UZ, UZ, number][]) poly(dark, [G(p[0], p[1], -0.24), G(p[0], p[1], 0), G(q[0], q[1], 0), G(q[0], q[1], -0.24)], [s, 0, 0])
    // the name on the arch
    lettering(brown, 'MIRAMAR', detail ? 4 : 1, 0.07, (u, v, d) => { const a = ((131 - (82 * u) / 4.34) * Math.PI) / 180, r = 2.84 + v * 0.6; return G(c + r * Math.cos(a), 23.24 + r * Math.sin(a), -d) })
    if (detail) archBand(cream, G, c, 23.26, 2.6, 2.7, 0.07, 20)
    // back of the niche: twin windows on three floors under a lunette with an apple tree
    const Q = inset(G, Nd)
    relief(grey, Q, outline(c, 3.24, 21.3, 24.96, 'round', detail ? 16 : 6), 0.06)
    relief(brown, Q, rect(c - 1.62, c + 1.62, 20.28, 20.46), 0.12); relief(grey, Q, rect(c - 1.6, c + 1.6, 20.46, 21.1), 0.07); relief(brown, Q, rect(c - 1.62, c + 1.62, 21.1, 21.36), 0.14)
    const pane = (u: number, w: number, z0: number, z1: number, head: Head, t: number) => {
      if (!detail) { relief(brown, Q, rect(u - w / 2 - t, u + w / 2 + t, z0, z1 + t), 0.12); relief(glass, Q, outline(u, w, z0 + 0.05, z1, head, 3), 0.2); return }
      relief(brown, Q, outline(u, w + 2 * t, z0, z1 + t, head, 6), 0.12); relief(cream, Q, outline(u, w, z0 + 0.05, z1, head, 6), 0.19)
      const zt = z0 + (z1 - z0) * 0.62, h = w / 2 - 0.08
      relief(glass, Q, rect(u - h, u + h, z0 + 0.14, zt - 0.04), 0.26)
      if (head === 'flat') for (const s of [-1, 1]) relief(glass, Q, rect(Math.min(u + s * 0.03, u + s * h), Math.max(u + s * 0.03, u + s * h), zt + 0.04, z1 - 0.08), 0.26)
      else relief(glass, Q, outline(u, 2 * h, zt + 0.04, z1 - 0.08, head, 6), 0.26)
    }
    for (const s of [-1, 1]) { pane(c + s * 0.84, 0.98, 21.36, 23.05, 'flat', 0.22); pane(c + s * 0.84, 0.86, 17.75, 19.75, 'round', 0.22); pane(c + s * 0.84, 0.86, 13.75, 16.1, 'round', 0.22) }
    if (detail) {
      archBand(cream, Q, c, 23.95, 0.5, 0.6, 0.12, 10, -10, 190)
      for (const s of [-1, 1]) archBand(cream, Q, c + s * 0.86, 23.32, 0.52, 0.62, 0.12, 8, s > 0 ? 0 : 75, s > 0 ? 105 : 180)
      stroke(dark, Q, [c, 21.36], [c, 23.6], 0.09, 0.12)
      for (const [x, z, r] of [[0, 24, 0.36], [-0.3, 23.72, 0.26], [0.32, 23.74, 0.26], [-0.75, 23.46, 0.25], [0.77, 23.47, 0.25], [-1.12, 23.36, 0.14], [1.13, 23.36, 0.14]]) relief(dark, Q, Array.from({ length: 7 }, (_, i): UZ => [c + x + r * Math.cos(i * 0.9 + x), z + 0.08 + r * 0.7 * Math.sin(i * 0.9 + x)]), 0.13)
      const scroll: UZ[] = Array.from({ length: 13 }, (_, i): UZ => [c - 1.45 + i * 0.242, 20.78 + 0.13 * Math.sin(i * 1.25)])
      for (let i = 0; i < 12; i++) if (i !== 5 && i !== 6) stroke(dark, Q, scroll[i], scroll[i + 1], 0.07, 0.14)
      relief(cream, Q, rect(c - 0.24, c + 0.24, 20.62, 20.95), 0.14)
    }
    // bow balcony and the deeper platform over the entrance
    const bow = (h: number, d0: number, d1: number): P2[] => { const n = detail ? 14 : 6; return Array.from({ length: n + 1 }, (_, i) => { const s = -1 + (2 * i) / n, p = G(c + s * h, 0, -(d0 + (d1 - d0) * Math.sqrt(Math.max(0, 1 - s * s)))); return [p[0], p[1]] }) }
    const deck = (line: P2[], z0: number, z1: number, h: number) => {
      const up = line.map(([x, y]): V3 => [x, y, z1]), back: V3[] = [[line[line.length - 1][0], Y - 0.02, z1], [line[0][0], Y - 0.02, z1]]
      const ring = [...up, ...back], low = ring.map(([x, y]): V3 => [x, y, z0])
      poly(cream, low, [0, 0, -1]); poly(dark, ring, [0, 0, 1])
      ring.forEach((p, i) => { const j = (i + 1) % ring.length, q = ring[j], n: V3 = [q[1] - p[1], p[0] - q[0], 0]; poly(dark, [low[i], low[j], q, p], n) })
      // floor inside the niche
      plate(cream, [[x0 - c - 2.6, Y, z0], [x0 - c + 2.6, Y, z0], [x0 - c + 1.66, Y - Nd - 0.01, z0], [x0 - c - 1.66, Y - Nd - 0.01, z0]], [0, 0, z1 - z0 - 0.07])
      const e = [line[0], ...line.filter((_, i) => i % 2 === 0 && i > 0 && i < line.length - 1), line[line.length - 1]]
      if (detail) railing([[line[0][0], Y + 0.05], ...e, [line[line.length - 1][0], Y + 0.05]], z1, h, 0.27, 0.1)
    }
    deck(bow(2.75, 0.35, 1.5), 17, 17.62, 1.0)
    deck(bow(3.75, 0.75, 1.55), 12.98, 13.6, 1.0)
    for (const u of detail ? [c - 3.45, c - 2.95, c + 2.95, c + 3.45] : [c - 3.2, c + 3.2]) {
      const p = G(u, 0, -0.62), ring = (q: number, z: number) => { const n = detail ? 8 : 4; return Array.from({ length: n }, (_, i): V3 => [p[0] + q * Math.cos((2 * Math.PI * i) / n), p[1] + q * Math.sin((2 * Math.PI * i) / n), z]) }
      cream.loft([ring(0.2, 0), ring(0.17, 12.45)]); cream.loft([ring(0.17, 12.45), ring(0.29, 13)])
      if (!detail) continue
      cream.loft([ring(0.21, 12.42), ring(0.21, 12.5)]); poly(cream, ring(0.21, 12.42), [0, 0, -1])
    }
    // glass porch with its copper roof
    const cx = x0 - c, foot: P2[] = [[cx + 1.7, 24.3], [cx + 1.7, 28.1], [cx + 0.85, 29], [cx - 0.85, 29], [cx - 1.7, 28.1], [cx - 1.7, 24.3]]
    for (let i = 0; i < 5; i++) {
      const { P, L } = side(foot[i], foot[i + 1]), n = Math.max(1, Math.round(L / (detail ? 0.95 : 4)))
      wall(P, [0, L], () => 11.95, [{ part: cream, to: () => X }])
      const z = 9.75
      for (let k = 0; k < n; k++) {
        const a = (L * k) / n + 0.08, b = (L * (k + 1)) / n - 0.08
        relief(glass, P, rect(a, b, z + 0.5, detail ? 11.15 : 11.8), 0.07)
        if (detail) { relief(glass, P, rect(a, b, 11.25, 11.8), 0.07); for (const s of [-1, 0, 1]) stroke(cream, P, [(a + b) / 2 + s * 0.06, 11.25], [(a + b) / 2 + s * (b - a) * 0.32, 11.8], 0.035, 0.13) }
      }
    }
    const ring = (d: number, z: number) => grow([...foot], d).map(([x, y]): V3 => [x, Math.max(y, 24.3), z]), a = ring(0.3, 11.85), b = ring(0.3, 12.35), t = ring(-0.75, 12.95)
    poly(dark, a, [0, 0, -1]); poly(dark, t, [0, 0, 1])
    for (let i = 0; i < 5; i++) {
      const n: V3 = [foot[i + 1][1] - foot[i][1], foot[i][0] - foot[i + 1][0], 0], l = Math.hypot(n[0], n[1]), m: V3 = [n[0] / l, n[1] / l, 0]
      poly(dark, [a[i], a[i + 1], b[i + 1], b[i]], m); poly(dark, [b[i], b[i + 1], t[i + 1], t[i]], [m[0], m[1], 1])
      if (detail) rod(dark, b[i + 1], t[i + 1], 0.04, 4)
    }
  }

  // ================================================================ veranda on the sea side, with a terrace on its roof
  {
    const V: P2[] = [[-20.28, 23.95], [-21.4, 23.5], [-22.69, 22.2], [-22.69, -10.2], [-20.28, -11.2]], TOP = 14.45, DECK = 14
    const O = [[2.2, 2.8], [6.1, 2.6], [10.1, 3.6], [14.4, 3.6], [18.3, 2.5], [21.6, 2.5], [25.2, 2.5], [28.8, 2.5]]
    const inner = [[-20.28, 23.7], [-21.28, 23.3], [-22.44, 22.1], [-22.44, -10], [-20.28, -10.95]] as P2[]
    for (let i = 0; i < 4; i++) {
      const { P, L } = side(V[i], V[i + 1]), o: Opening[] = []
      if (i === 1) o.push({ u: L / 2 + 0.1, w: 1.15, z0: 10, z1: 12.7, head: 'flat', fill: grey, depth: 0.7, reveal: cream })
      if (i === 2) O.forEach(([u, w], k) => {
        const z1 = 13.12
        rim(brown, P, u, w, 10, z1, 0.26, 'segment', 0.07, false)
        if (!k) o.push({ u, w, z0: 10, z1, head: 'segment', n: 6, fill: grey, depth: 1.1, reveal: cream })
        else o.push(...win(P, u, w, k > 5 ? 11.6 : 10.9, z1, 'segment', { cols: Math.round(w), reveal: cream }))
      })
      wall(P, [0, L], () => TOP, [{ part: cream, to: () => X }], o)
      poly(cream, [[...V[i], TOP], [...V[i + 1], TOP], [...inner[i + 1], TOP], [...inner[i], TOP]], [0, 0, 1])
      const n = unit(V[i], V[i + 1]); poly(cream, [[...inner[i], DECK], [...inner[i + 1], DECK], [...inner[i + 1], TOP], [...inner[i], TOP]], [-n[1], n[0], 0])
      if (detail && i === 2) {
        for (const u of [0.45, 4.1, 8, 12.3, 16.4, 20, 23.4, 27, 31.4]) { const p = P(u, 0), y = p[1]; box(cream, -22.74, -22.39, y - 0.42, y + 0.42, TOP - 0.02, TOP + 0.24, true) }
        // wind screens between the rooms' terraces
        for (const u of [8, 12.3, 16.4, 20.2, 23.4, 27]) { const y = P(u, 0)[1]; plate(grey, [[-20.3, y - 0.04, DECK], [-20.3, y - 0.04, 15.7], [-22, y - 0.04, 14.9], [-22, y - 0.04, DECK]], [0, 0.08, 0]) }
      }
    }
    poly(dark, inner.map(([x, y]): V3 => [x, y, DECK]), [0, 0, 1])
  }
  // ================================================================ low south-west wing, court
  {
    const A: P2 = [-20.3, 2.73], B: P2 = [-20.3, -11.2], C: P2 = [-7, -12.64], { P, L } = side(A, B), s = side(B, C), Z = 16.35, R = 17.25, o: Opening[] = []
    for (const u of [2.85, 6.85, 10.9]) { o.push(...win(P, u, 1.5, 14.1, 16, 'segment', { door: true })); rim(brown, P, u, 1.5, 14.1, 16, 0.26, 'segment'); if (detail) relief(cream, P, rect(u - 0.1, u + 0.1, 15.98, 16.3), 0.12) }
    wall(P, [0, L], () => Z, [{ part: cream, to: () => X }], o); wall(s.P, [0, s.L], () => Z, [{ part: cream, to: () => X }])
    const e: V3[] = [[-20.65, 2.75, Z], [-20.65, -11.55, Z], [-7.1, -13, Z]], t: V3[] = [[-19.2, 2.75, R], [-19.2, -10.4, R], [-7, -11.6, R]]
    for (let i = 0; i < 2; i++) {
      const n: V3 = i ? [-0.1, -1, 0] : [-1, 0, 0], d = (p: V3): V3 => [p[0], p[1], Z - 0.14]
      poly(dark, [e[i], e[i + 1], t[i + 1], t[i]], [n[0], n[1], 1]); poly(dark, [d(e[i]), d(e[i + 1]), e[i + 1], e[i]], n)
      poly(dark, [d(e[i]), d(e[i + 1]), i ? [-7.2, -12.55, Z - 0.14] : [-20.25, -11.15, Z - 0.14], i ? [-20.25, -11.15, Z - 0.14] : [-20.25, 2.75, Z - 0.14]], [0, 0, -1])
    }
    poly(dark, [e[0], [-20.65, 2.75, Z - 0.14], [-20.2, 2.75, Z - 0.14], t[0]], [0, 1, 0]); poly(dark, [e[2], [-7.1, -13, Z - 0.14], [-7.1, -12.5, Z - 0.14], t[2]], [1, 0, 0])
    level(dark, [[-19.2, 2.8], [-19.2, -10.4], [-7, -11.6], [-5.9, -5.3], [-5.1, 0.1], [-9, 2.8]], R)
    // step down to the court, whose floor lies a storey lower
    level(dark, [[-11.85, 2.79], [-9, 2.79], [-9, 11.2], [-11.85, 11.2]], 17)
    poly(cream, [[-9, 2.79, 13.8], [-9, 11.2, 13.8], [-9, 11.2, 17], [-9, 2.79, 17]], [1, 0, 0]); poly(cream, [[-9, 2.8, 13.8], [-5.1, 0.1, 13.8], [-5.1, 0.1, R], [-9, 2.8, R]], [0.57, 0.82, 0])
    poly(cream, [[-11.8, 2.8, 16.9], [-9, 2.8, 16.9], [-9, 2.8, R], [-11.8, 2.8, R]], [0, 1, 0])
    level(dark, [[-9, 11.2], [-9, 2.79], [-5.1, 0], [-2.3, -0.6], [-0.5, 11.2]], 13.9)
    // sunk roof terrace
    box(cream, -19.1, -16.6, -1.4, 2.4, R - 0.02, R + 0.08); if (detail) railing([[-19.1, 2.4], [-19.1, -1.4], [-16.6, -1.4], [-16.6, 2.4]], R, 0.75, 0.4, 0)
  }
  // rainwater pipes
  if (detail) for (const [x, y, z] of [[11.3, 13.05, 0], [-20.5, 24.3, 0], [9.75, 3.35, 0], [-20.45, 2.6, 14], [-1.7, 24.3, 13.7]]) rod(dark, [x, y, z], [x, y, EAVE], 0.06, 5)

  const layers = [
    { part: grey, material: finish('grey-render', 0xb1b4b5) }, { part: cream, material: finish('cream', 0xefe9d8) }, { part: brown, material: finish('red-brown', 0x8a4a3c) },
    { part: yellow, material: finish('ochre', 0xe2bd75) }, { part: dark, material: finish('mansard', 0x585f5f) }, { part: glass, material: PALETTE.window },
  ]
  for (const { part } of layers) for (let i = 0; i < part.pos.length; i += 3) { part.pos[i] += SHIFT[0]; part.pos[i + 2] -= SHIFT[1]; part.pos[i + 1] = Math.max(0, part.pos[i + 1] + SHIFT[2]) }
  return layers
}

if (import.meta.main) for (const detail of [false, true]) await write('sylt-hotel-miramar', 'Hotel Miramar, Westerland', detail, build(detail), { bearing: 0, height: 23.41 })
