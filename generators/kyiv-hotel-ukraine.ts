/**
 * Hotel Ukraine (Готель «Україна», opened 1961 as Hotel Moskva), Kyiv: the
 * stepped slab above Independence Square, by A. Dobrovolskyi, B. Pryimak,
 * V. Sozanskyi, A. Myletskyi and A. Kosenko.
 *
 * FRAME: x to the right seen from the square (south-west), -y to the square
 * (north-west), z up. Bearing 129.8. Everything is built from the lobby floor
 * (z 0) and raised by LIFT at the end.
 *
 * SOURCES
 * - OSM way 30643028 with parts 533340867, 548105346, 870674213, 1030908503
 *   (ODbL): the H-shaped plan, wings 11.8 x 42 m, body 21 m deep. Its "48 m"
 *   for the wings is right; "17 levels" for them is not.
 * - Published: 66 m, 16 storeys (Ukrainian Wikipedia, "Україна (готель, Київ)").
 * - Photos. Four cameras were fitted together to the OSM corners (error 1.6 to
 *   3 px in 3,500); the heights and widths below are read from them. The eave
 *   comes out 66.3 m over the lobby floor, which agrees with the published 66 m.
 *   [A] "Hotel Ukraine Kiev hnapel 01.jpg", Hnapel, CC BY-SA 4.0, 2018: front
 *   [B] "Hotel Ukraine Kiev hnapel 02.jpg", Hnapel, CC BY-SA 4.0, 2018: north
 *   [C] "Hotel Ukraina - panoramio.jpg", Mister No, CC BY 3.0: north-east side
 *   [D] "Eua inst 2014-02-28-0831 (13991466899).jpg", teteria sonnna, CC BY 2.0: rear
 *   [E] "Hotel Ukraine, Kyiv, May 6, 2025.jpg", Олександра О, CC0: signs, night
 *   [F] "2024.13.04 Готель «Україна».jpg", Hrybiuk, CC BY-SA 4.0: state in 2024
 *   (all on Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...)
 *
 * MEASURED from photos: storey height 3.58, bays 3.58 (body) and 3.72 (sides),
 * every row and axis above the trees, cornices, crown (10 columns along, 6
 * deep), the three signs and the swoosh, the glass front with its entrance.
 * ESTIMATED: depth of recesses, reveals and balconies; the crown's low roof;
 * the plinth and its windows (mostly behind trees); rows 11 to 13 of the rear
 * and the sides, continued downwards from the visible ones; colours.
 * NOT SEEN: the south-west side. It repeats the north-east one, which is what
 * the end views in [A], [B] and [D] suggest. Nothing is known of doors behind.
 * NOT MODELLED: air conditioners, aerials, the cinema-like light curtains, the
 * projected slogan and trident of 2025. In May 2026 an air attack broke
 * windows, which were boarded for a time (Ukrainian Wikipedia): left out.
 *
 * NIGHT: the three signs lit as in [G] 'Hotel "Ukraine", Kyiv.jpg', Maksym
 * Kozlenko, public domain, 2012. In the wartime photo [E] only УКРАЇНА is lit;
 * from it come the few lit rooms and the stone in weak street light instead of
 * the floodlights and fairy lights of [G].
 *
 * LIFT: the map's ground falls 10 m across the plan, from the back left to the
 * front right. The real forecourt is level, about 1.6 m under the lobby. LIFT
 * puts the forecourt at the drawn ground on the left of the steps. The steps
 * go on below the real eleven, cut off on the left where the ground rises over
 * them, so that they meet the drawn ground on its low side too. The bare
 * granite under the right wing's front is that fall, not something seen.
 */
import { Part, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'
import { strokes, type Pt } from './lettering'
import { block, box, lathe, mould, on, plane, plate, raise, save, type Plane } from './kyiv-saint-sophia-cathedral'

const LIFT = 6.5
const STONE = finish('ceramic-tile', 0xdcccae), GOLD = finish('cornice-ochre', 0xcaa869), IRON = finish('iron-dark', 0x54565b), BROWN = finish('sheet-brown', 0x85604f)
const GLASS = { name: 'glass', color: 0x717d85, roughness: 0.35 }, ROOM = { name: 'window', color: 0x717d85, roughness: 0.35 }, FASCIA = finish('fascia-copper', 0xe4c0a2), GRANITE = finish('granite-grey', 0xb5a994), PALE = { name: 'glass-2', color: 0x9aa5a2, roughness: 0.3 }
const NEON = finish('neon-sign-blue', 0x5fa6da), YELLOW = finish('neon-sign-yellow', 0xf2dc82)

type P2 = [number, number]
type M = { S: Part; SH: Part; GP: Part; G: Part; I: Part; B: Part; GL: Part; WI: Part; F: Part; GR: Part; N: Part; Y: Part }

const WX = 32, IX = 20.6, WY = 21, BY = 10.75, TX = 17.2, TY = 11.1, STEP = 3.58
/** Head of the windows of storey k, counted from the top row of the body. */
const head = (k: number) => 44.7 - STEP * (k - 3)
const PLINTH = 5.7, FRIEZE = 45.1, D = 0.32

const quad = (p: Part, P: Plane, u0: number, u1: number, z0: number, z1: number, d = 0) => { if (u1 - u0 > 1e-4 && z1 - z0 > 1e-4) p.quad(on(P, u0, z0, d), on(P, u1, z0, d), on(P, u1, z1, d), on(P, u0, z1, d)) }
let seed = 7
const lit = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648 < 0.05 }

type Win = { sill: number; top: number }
type Col = { u: number; w: number; wins: Win[] }
type Strip = { u: number; w: number; top: number; cols: Col[] }

/** A column of windows in a strip of wall from u0 to u1, set back `d`. */
function column(m: M, P: Plane, u0: number, u1: number, z0: number, z1: number, d: number, c: Col, fine: boolean) {
  const a = c.u - c.w / 2, b = c.u + c.w / 2, wins = [...c.wins].sort((p, q) => p.sill - q.sill)
  if (!fine) {
    quad(m.S, P, u0, u1, z0, z1, d)
    for (let i = 0; i < wins.length; i += 2) { const h = wins[Math.min(i + 1, wins.length - 1)]; quad(m.GL, P, a, b, wins[i].sill, h.top, d + 0.07) }
    return
  }
  quad(m.S, P, u0, a, z0, z1, d); quad(m.S, P, b, u1, z0, z1, d)
  let at = z0
  for (const { sill, top } of wins) {
    quad(m.S, P, a, b, at, sill, d); at = top
    const e = d - 0.2, g = lit() ? m.WI : m.GL, f = 0.07, mid = (a + b) / 2
    if (c.w > 1.25) { quad(g, P, a, mid - f, sill, top, e); quad(m.B, P, mid - f, mid + f, sill, top, e); quad(g, P, mid + f, b, sill, top, e) } else quad(g, P, a, b, sill, top, e)
    m.S.quad(on(P, a, sill, d), on(P, b, sill, d), on(P, b, sill, e), on(P, a, sill, e)); m.S.quad(on(P, a, top, e), on(P, b, top, e), on(P, b, top, d), on(P, a, top, d))
    m.S.quad(on(P, a, sill, d), on(P, a, sill, e), on(P, a, top, e), on(P, a, top, d)); m.S.quad(on(P, b, sill, e), on(P, b, sill, d), on(P, b, top, d), on(P, b, top, e))
  }
  quad(m.S, P, a, b, at, z1, d)
}

/** An upright wall with recessed strips between its piers. Returns the piers. */
function front(m: M, P: Plane, L: number, z0: number, z1: number, strips: Strip[], fine: boolean): P2[] {
  if (!fine && strips.length > 9) { strips.forEach((s, i) => column(m, P, i ? (strips[i - 1].u + s.u) / 2 : 0, i < strips.length - 1 ? (s.u + strips[i + 1].u) / 2 : L, z0, z1, 0, s.cols[0], false)); return [[0, L]] }
  const piers: P2[] = []; let at = 0
  for (const s of strips) {
    const a = s.u - s.w / 2, b = s.u + s.w / 2
    quad(m.S, P, at, a, z0, z1); piers.push([at, a]); at = b
    quad(m.S, P, a, b, s.top, z1)
    m.SH.quad(on(P, a, z0, 0), on(P, a, z0, -D), on(P, a, s.top, -D), on(P, a, s.top, 0)); m.SH.quad(on(P, b, z0, -D), on(P, b, z0, 0), on(P, b, s.top, 0), on(P, b, s.top, -D))
    m.SH.quad(on(P, a, s.top, -D), on(P, b, s.top, -D), on(P, b, s.top, 0), on(P, a, s.top, 0))
    if (!s.cols.length) quad(m.SH, P, a, b, z0, s.top, -D)
    s.cols.forEach((c, i) => column(m, P, i ? (s.cols[i - 1].u + c.u) / 2 : a, i < s.cols.length - 1 ? (c.u + s.cols[i + 1].u) / 2 : b, z0, s.top, -D, c, fine))
  }
  quad(m.S, P, at, L, z0, z1); piers.push([at, L])
  return piers
}

/** A balcony: slab, handrail and bars. `d` is the wall it hangs on. */
function balcony(m: M, P: Plane, u: number, half: number, floor: number, d: number, fine: boolean) {
  const I = m.I, a = u - half, b = u + half, o = 0.62
  if (!fine) { const z = floor - 0.28, t = floor + 0.75; quad(I, P, a, b, z, t, o); I.quad(on(P, a, z, d), on(P, a, z, o), on(P, a, t, o), on(P, a, t, d)); I.quad(on(P, b, z, o), on(P, b, z, d), on(P, b, t, d), on(P, b, t, o)); I.quad(on(P, a, t, o), on(P, b, t, o), on(P, b, t, d), on(P, a, t, d)); return }
  block(I, P, a, b, floor - 0.28, floor, d, o)
  // iron is double-sided, so a rail is two leaves and a bar one
  const z0 = floor + 0.93, z1 = floor + 1.02, i = o - 0.08, r = 0.07, e = o - 0.045, w = 0.03
  quad(I, P, a, b, z0, z1, o - 0.01); I.quad(on(P, a, z1, o - 0.01), on(P, b, z1, o - 0.01), on(P, b, z1, i), on(P, a, z1, i))
  for (const [x, y] of [[a, a + r], [b, b - r]]) { I.quad(on(P, Math.min(x, y), z1, i), on(P, Math.max(x, y), z1, i), on(P, Math.max(x, y), z1, d), on(P, Math.min(x, y), z1, d)); I.quad(on(P, x, z0, d), on(P, x, z0, o - 0.01), on(P, x, z1, o - 0.01), on(P, x, z1, d)) }
  const n = Math.round((2 * half) / 0.55)
  for (let k = 0; k <= n; k++) { const x = a + 0.03 + ((2 * half - 0.06) * k) / n; quad(I, P, x - w, x + w, floor, z0, e) }
  for (const x of [a + 0.035, b - 0.035]) I.quad(on(P, x, floor, 0.12), on(P, x, floor, 0.18), on(P, x, z0, 0.18), on(P, x, z0, 0.12))
}

/** The ochre belt over the seventh row and, on the wings, the thin one below it. */
function belts(m: M, P: Plane, piers: P2[], wing: boolean, fine: boolean) {
  for (const [a, b] of piers) {
    if (b - a < 0.2) continue
    if (fine) { m.S.quad(on(P, a, 29.95, 0), on(P, b, 29.95, 0), on(P, b + 0.14, 30.4, 0.18), on(P, a - 0.14, 30.4, 0.18)); block(m.G, P, a - 0.22, b + 0.22, 30.4, 31.0, 0, 0.3) } else { quad(m.G, P, a - 0.1, b + 0.1, 30.4, 31.0, 0.24); m.G.quad(on(P, a - 0.1, 31, 0.24), on(P, b + 0.1, 31, 0.24), on(P, b + 0.1, 31, 0), on(P, a - 0.1, 31, 0)); m.G.quad(on(P, a - 0.1, 30.4, 0), on(P, b + 0.1, 30.4, 0), on(P, b + 0.1, 30.4, 0.24), on(P, a - 0.1, 30.4, 0.24)) }
    if (wing && fine) block(m.S, P, a - 0.1, b + 0.1, 27.2, 27.55, 0, 0.18, false)
  }
}

const wins = (from: number, to: number, high = 2): Win[] => Array.from({ length: to - from + 1 }, (_, i) => ({ sill: head(from + i) - high, top: head(from + i) }))
/** A window row that opens on balconies: doors down to the slab from row `a` to `b`, windows before and after. */
const doors = (from: number, to: number, a: number, b: number): Win[] => Array.from({ length: to - from + 1 }, (_, i) => { const k = from + i; return { sill: head(k) - (k >= a && k <= b ? 2.8 : 2), top: head(k) } })
const LOW: Win = { sill: 3.3, top: 5.2 }

function wings(m: M, s: number, fine: boolean) {
  const P = (a: P2, b: P2) => plane([...a, 0], [...b, 0]), foot = -LIFT
  // the long outer side: eleven bays, balconies in the second and fourth from each end
  { const Q = s > 0 ? P([WX, -WY], [WX, WY]) : P([-WX, WY], [-WX, -WY]), L = 2 * WY, us = Array.from({ length: 11 }, (_, i) => L / 2 + (i - 5) * 3.72), has = (i: number) => [1, 3, 7, 9].includes(i)
    const piers = front(m, Q, L, PLINTH, FRIEZE, us.map((u, i) => ({ u, w: 2, top: 44.85, cols: [{ u, w: 1.35, wins: [...(has(i) ? doors(3, 13, 3, 12) : wins(3, 13)) ] }] })), fine)
    belts(m, Q, piers, true, fine)
    if (fine) us.forEach((u, i) => { if (has(i)) for (let k = 3; k <= 12; k++) balcony(m, Q, u, 0.9, head(k) - 2.85, -D, fine) })
    base(m, Q, L, us.map((u) => [u, 1.35]), fine, s > 0) }
  // the two ends: a pair of glazed doors on a broad balcony between grooves
  for (const f of [-1, 1]) {
    const a: P2 = [s * IX, f * WY], b: P2 = [s * WX, f * WY], Q = s * f < 0 ? P(a, b) : P(b, a), L = WX - IX, c = L / 2, rows = [...doors(3, 13, 3, 12)]
    const piers = front(m, Q, L, PLINTH, FRIEZE, [{ u: c - 3.45, w: 0.42, top: 44.85, cols: [] }, { u: c, w: 3.3, top: 44.95, cols: [c - 0.78, c + 0.78].map((u) => ({ u, w: 1.15, wins: rows })) }, { u: c + 3.45, w: 0.42, top: 44.85, cols: [] }], fine)
    belts(m, Q, piers, true, fine)
    for (let k = 3; k <= 12; k++) balcony(m, Q, c, 1.8, head(k) - 2.85, -D, fine)
    base(m, Q, L, [[c - 0.78, 1.15], [c + 0.78, 1.15]], fine, s > 0, f < 0 ? (s > 0 ? 0 : 1) : s > 0 ? 2 : -1)
    // the inner side, narrow windows
    const g: P2 = [s * IX, f * WY], h: P2 = [s * IX, f * BY], R = s * f > 0 ? P(g, h) : P(h, g), l = WY - BY, us = [1.8, 4.85, 8.0].map((t) => (s * f > 0 ? WY - 10.75 - t : t))
    const ord = us.sort((x, y) => x - y), cut = [0, (ord[0] + ord[1]) / 2, (ord[1] + ord[2]) / 2, l], lo = f < 0 ? 11 : 13
    ord.forEach((u, i) => column(m, R, cut[i], cut[i + 1], f > 0 ? PLINTH : foot, FRIEZE, 0, { u, w: 1, wins: wins(3, lo) }, fine)); belts(m, R, [[0, l]], true, fine); if (f > 0) base(m, R, l, [], fine)
  }
}

/** The grey stone ground floor of a wall, a hand's breadth in front of it, on its plinth. */
function base(m: M, P: Plane, L: number, windows: P2[], fine: boolean, ledge = false, end = -1) {
  const G = m.GR, g = { ...m, S: G }, d = 0.15, w = windows.length ? windows : [[L / 2, 1] as P2], cut = [-d, ...w.slice(1).map((c, i) => (w[i][0] + c[0]) / 2), L + d]
  w.forEach(([u, wd], i) => column(g, P, cut[i], cut[i + 1], -LIFT, PLINTH, d, { u, w: wd, wins: windows.length ? [LOW] : [] }, fine))
  G.quad(on(P, -d, PLINTH, d), on(P, L + d, PLINTH, d), on(P, L + d, PLINTH, -D), on(P, -d, PLINTH, -D))
  const close = (u: number, right: boolean, q: P2[]) => { const c = q.map(([o, z]) => on(P, u, z, o)); G.cap(right ? c : [...c].reverse(), true) }
  for (const right of end === 3 ? [false, true] : end >= 0 ? [end > 0] : []) {
    if (end !== 2) close(right ? L + d : -d, right, [[d, ledge && fine ? 0.14 : -LIFT], [-0.3, ledge && fine ? 0.14 : -LIFT], [-0.3, PLINTH], [d, PLINTH]])
    if (ledge && fine) { const [a, b] = right ? [L + d, L + 0.32] : [-0.32, -d]; G.quad(on(P, a, 0.14, d), on(P, b, 0.14, d), on(P, b, 0.14, -0.3), on(P, a, 0.14, -0.3)); if (right) G.tri(on(P, b, 0, 0.32), on(P, b, 0.14, d), on(P, a, 0.14, d)); else G.tri(on(P, a, 0, 0.32), on(P, b, 0.14, d), on(P, a, 0.14, d)); close(right ? L + 0.32 : -0.32, right, [[0.32, -LIFT], [-0.3, -LIFT], [-0.3, 0.14], [d, 0.14], [0.32, 0]]) }
  }
  if (fine && ledge) { const o = 0.32; G.quad(on(P, -o, -LIFT, o), on(P, L + o, -LIFT, o), on(P, L + o, 0, o), on(P, -o, 0, o)); G.quad(on(P, -o, 0, o), on(P, L + o, 0, o), on(P, L + d, 0.14, d), on(P, -d, 0.14, d)) }
}

function body(m: M, fine: boolean) {
  const P = (a: P2, b: P2) => plane([...a, 0], [...b, 0])
  for (const f of [-1, 1]) {
    const Q = f < 0 ? P([-TX, -TY], [TX, -TY]) : P([TX, TY], [-TX, TY]), L = 2 * TX, foot = f < 0 ? 11.4 : PLINTH, last = f < 0 ? 11 : 13
    const at = Array.from({ length: 9 }, (_, i) => i - 4), strips = at.filter((i) => f < 0 || i !== 0).map((i) => {
      const u = L / 2 + i * STEP, even = i % 2 === 0, attic = f < 0 ? even : Math.abs(i) !== 3, rows = [...(even ? doors(1, last, 3, f < 0 ? 10 : 12) : wins(1, last))]
      if (attic) rows.push({ sill: 52.95, top: 54.05 })
      return { u, w: 1.88, top: 54.3, cols: [{ u, w: 1.4, wins: rows }] }
    })
    const piers = front(m, Q, L, foot, 57.2, strips, fine)
    belts(m, Q, piers, false, fine); if (f > 0) base(m, Q, L, at.filter((i) => i).map((i) => [L / 2 + i * STEP, 1.4]), fine, false, 3)
    for (const [a, b] of piers) { if (b - a > 3) continue; if (fine) { block(m.G, Q, Math.max(-0.02, a - 0.1), Math.min(L + 0.02, b + 0.1), 52.3, 52.75, 0, 0.16); block(m.G, Q, Math.max(-0.04, a - 0.22), Math.min(L + 0.04, b + 0.22), 52.75, 53.35, 0, 0.32) } else block(m.G, Q, Math.max(0, a - 0.1), Math.min(L, b + 0.1), 52.4, 53.3, 0, 0.24) }
    for (const s of strips) {
      const i = Math.round((s.u - L / 2) / STEP), even = i % 2 === 0
      if (fine) { block(m.G, Q, s.u - 0.9, s.u + 0.9, 44.95, 45.25, -D, -0.02); if (!even) block(m.G, Q, s.u - 0.9, s.u + 0.9, 30.5, 30.9, -D, 0.12) }
      if (even) for (let k = 3; k <= (f < 0 ? 10 : 12); k++) balcony(m, Q, s.u, 0.86, head(k) - 2.85, -D, fine)
    }
    if (f > 0) stairs(m, fine)
    // the lower links to the wings
    for (const s of [-1, 1]) {
      const a: P2 = [s * TX, f * BY], b: P2 = [s * IX, f * BY], R = s * f < 0 ? P(a, b) : P(b, a), l = IX - TX, x = 0.8, u = s * f < 0 ? x : l - x
      column(m, R, 0, l, foot, FRIEZE, 0, { u, w: 1.3, wins: wins(3, last) }, fine); belts(m, R, [[0, l]], false, fine); if (f > 0) base(m, R, l, [[u, 1.3]], fine)
      if (fine) block(m.G, R, u - 0.95, u + 0.95, 44.95, FRIEZE - 0.02, 0, 0.2)
      const c: P2 = [s * TX, f * TY], S = s * f < 0 ? P(c, a) : P(a, c); quad(m.S, S, 0, TY - BY, f < 0 ? foot : -LIFT, 48.2)
    }
  }
  // the sides of the tall block over the wings' roofs: set back between corner piers, under a flush frieze
  for (const s of [-1, 1]) {
    const Q = s > 0 ? P([TX, -TY], [TX, TY]) : P([-TX, TY], [-TX, -TY]), L = 2 * TY, w = 1.7, e = -0.9, z = 47.6
    quad(m.S, Q, 0, w, z, 57.2); quad(m.S, Q, L - w, L, z, 57.2); quad(m.S, Q, w, L - w, 54.6, 57.2); quad(m.S, Q, w, L - w, z, 54.6, e)
    m.S.quad(on(Q, w, 54.6, e), on(Q, L - w, 54.6, e), on(Q, L - w, 54.6, 0), on(Q, w, 54.6, 0)); m.S.quad(on(Q, w, z, 0), on(Q, w, z, e), on(Q, w, 54.6, e), on(Q, w, 54.6, 0)); m.S.quad(on(Q, L - w, z, e), on(Q, L - w, z, 0), on(Q, L - w, 54.6, 0), on(Q, L - w, 54.6, e))
    if (fine) for (let i = 0; i < 4; i++) { const u = w + ((L - 2 * w) * (i + 1)) / 5; block(m.S, Q, u - 0.6, u + 0.6, z, 54.6, e, e + 0.4, false); block(m.G, Q, u - 0.75, u + 0.75, 52.3, 53.3, e, e + 0.6) }
  }
}

/** The glazed stair bay up the middle of the rear. */
function stairs(m: M, fine: boolean) {
  const r: P2[] = [[1.75, TY - 0.05], [1.05, TY + 0.95], [-1.05, TY + 0.95], [-1.75, TY - 0.05]], z1 = 54.6
  for (let i = 0; i < 3; i++) {
    const Q = plane([...r[i], 0], [...r[i + 1], 0]), L = Math.hypot(r[i][0] - r[i + 1][0], r[i][1] - r[i + 1][1])
    quad(m.GR, Q, 0, L, -LIFT, 3); quad(m.GP, Q, 0, L, 3, z1)
    for (let z = 3; z < z1 - 1; z += STEP) block(m.GR, Q, 0, L, z, z + (fine ? 0.75 : 0.9), 0, 0.08)
    if (fine) for (const u of i === 1 ? [0, L / 3, (2 * L) / 3, L] : [L / 2]) block(m.B, Q, u - 0.05, u + 0.05, 3.05, z1, 0, 0.13, false)
  }
  const t = r.map(([x, y]) => [x * 1.2, y + (y > TY ? 0.35 : 0)] as P2); m.I.loft([t.map((c) => [...c, z1] as V3), t.map((c) => [...c, z1 + 0.4] as V3)]); m.I.cap(t.map((c) => [...c, z1 + 0.4] as V3), true); m.I.cap(t.map((c) => [...c, z1] as V3), false)
}

/** A moulding along an open line: [out, z] steps, outside to the right of the way. */
function sweep(p: Part, pts: P2[], prof: P2[]) {
  const n = pts.length, e = (a: P2, b: P2): P2 => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[1] - a[1]) / l, -(b[0] - a[0]) / l] }
  const at = (i: number, [o, z]: P2): V3 => { const a = i ? e(pts[i - 1], pts[i]) : e(pts[0], pts[1]), b = i < n - 1 ? e(pts[i], pts[i + 1]) : a, d = 1 + a[0] * b[0] + a[1] * b[1]; return [pts[i][0] + ((a[0] + b[0]) * o) / d, pts[i][1] + ((a[1] + b[1]) * o) / d, z] }
  for (let i = 0; i + 1 < n; i++) for (let k = 0; k + 1 < prof.length; k++) p.quad(at(i, prof[k]), at(i + 1, prof[k]), at(i + 1, prof[k + 1]), at(i, prof[k + 1]))
}

function roofs(m: M, fine: boolean) {
  const T0 = TX - 0.95, T1 = TX - 0.01
  for (const s of [-1, 1]) {
    // the mouldings pass the tall block's front by a third of a metre; their ends are closed there
    for (const f of [-1, 1]) { const c = [[-0.4, 48.2], [0, 46.85], ...(fine ? [[0.16, 46.92], [0.22, 47.1], [0.5, 47.25], [0.5, 47.4]] : []), [0.68, 47.55], [0.74, 47.6], [0.74, 47.95]].map(([o, z]) => [s * T1, f * (BY + o), z] as V3); m.B.cap(s * f > 0 ? [...c].reverse() : c, true) }
    let line: P2[] = [[T1, -BY], [IX, -BY], [IX, -WY], [WX, -WY], [WX, WY], [IX, WY], [IX, BY], [T1, BY]]; if (s < 0) line = line.map(([x, y]) => [-x, y] as P2).reverse()
    sweep(m.S, line, [[0, FRIEZE], [0, 46.95]])
    if (fine) sweep(m.G, line, [[0, 45.02], [0.14, 45.08], [0.14, 45.28], [0, 45.36]])
    sweep(m.G, line, fine ? [[0, 46.85], [0.16, 46.92], [0.22, 47.1], [0.5, 47.25], [0.5, 47.4], [0.68, 47.55]] : [[0, 46.85], [0.68, 47.55]])
    sweep(m.B, line, [[0.68, 47.55], [0.74, 47.6], [0.74, 47.95], [-0.4, 48.2]])
    const cap = (x0: number, x1: number, y: number) => { const [a, b] = s > 0 ? [x0, x1] : [-x1, -x0]; m.B.quad([a, -y, 48.2], [b, -y, 48.2], [b, y, 48.2], [a, y, 48.2]) }
    cap(IX + 0.4, WX - 0.4, WY - 0.4); cap(T0, IX + 0.4, BY - 0.4)
    if (fine) for (const y of [-9, 11]) { box(m.B, s * 26.3 - 1.7, s * 26.3 + 1.7, y - 1.3, y + 1.3, 48.1, 49.2, 'z-z+'); box(m.B, s * 26.3 - 1.95, s * 26.3 + 1.95, y - 1.55, y + 1.55, 49.2, 49.45) }
  }
  // the top of the tall block
  const ring: P2[] = [[-TX, -TY], [TX, -TY], [TX, TY], [-TX, TY]]
  mould(m.G, [...ring], fine ? [[0, 55.65], [0.14, 55.75], [0.2, 56.05], [0.42, 56.25], [0.42, 56.5], [0.6, 56.75], [0.6, 57.0], [-0.5, 57.12]] : [[0, 55.65], [0.6, 56.8], [0.6, 57.0], [-0.5, 57.12]])
  if (fine) mould(m.G, ring, [[0, 54.78], [0.1, 54.84], [0.1, 55.0], [0, 55.06]])
  const Z = 58.65, X = TX - 0.1, Y = TY - 0.45
  box(m.S, -X, X, -Y, Y, 57.05, Z, 'z-')
  // the crown: glass hall, round columns, broad eaves
  const gx = 14.7, gy = 7.9, E = 66.0
  box(m.GL, -gx, gx, -gy, gy, Z, E, 'z-z+')
  for (const [a, b, n] of [[[-gx, -gy], [gx, -gy], 18], [[gx, -gy], [gx, gy], 9], [[gx, gy], [-gx, gy], 18], [[-gx, gy], [-gx, -gy], 9]] as [P2, P2, number][]) {
    const Q = plane([...a, 0], [...b, 0]), L = Math.hypot(a[0] - b[0], a[1] - b[1]), k = fine ? n : 0
    for (let i = 0; i <= k; i++) { const u = (L * i) / (k || 1), w = i % 3 ? 0.045 : 0.09; block(m.I, Q, u - w, u + w, Z, E, 0, 0.1, false) }
    if (fine) for (const z of [Z + 0.12, 60.4, 62.6, 64.6]) block(m.I, Q, 0, L, z - 0.05, z + 0.05, 0, 0.08)
  }
  const cx = 16.35, cy = 9.9, n = fine ? 8 : 5, posts: P2[] = [...Array.from({ length: 10 }, (_, i) => -cx + (2 * cx * i) / 9).flatMap((x) => [[x, -cy], [x, cy]] as P2[]), ...[1, 2, 3, 4].flatMap((i) => [[-cx, -cy + (2 * cy * i) / 5], [cx, -cy + (2 * cy * i) / 5]] as P2[])]
  for (const c of posts) lathe(m.S, c, [[0.37, Z], [0.37, E]], n, true)
  const eave = (x: number, y: number, z: number): V3[] => [[-x, -y, z], [x, -y, z], [x, y, z], [-x, y, z]]
  m.I.cap(eave(18.25, 11.75, E), false); m.I.loft([eave(18.25, 11.75, E), eave(18.25, 11.75, E + 0.34)]); m.B.loft([eave(18.25, 11.75, E + 0.34), eave(13.5, 7, E + 1.0)]); m.B.cap(eave(13.5, 7, E + 1.0), true)
  // flag of Ukraine
  if (fine) { lathe(m.I, [0, 0], [[0.09, E + 0.9], [0.05, 75.8], [0, 75.9]], 6, true); const Q = plane([0, 0, 0], [1, 0, 0]); for (const [p, a, b] of [[m.Y, 74.1, 74.9], [m.N, 74.9, 75.7]] as [Part, number, number][]) { block(p, Q, 0.04, 2.3, a, b, -0.03, 0.03); p.quad(on(Q, 2.3, a, -0.03), on(Q, 0.04, a, -0.03), on(Q, 0.04, b, -0.03), on(Q, 2.3, b, -0.03)) } }
}

/** The glass front between the wings, its canopy, doors and steps. */
function lobby(m: M, fine: boolean) {
  const P = plane([-IX, -20.9, 0], [IX, -20.9, 0]), L = 2 * IX, back = -BY - 0.1
  quad(m.GR, P, 0, L, -LIFT, 0.4, 0.06); m.GR.quad(on(P, 0, 0.4, 0.06), on(P, L, 0.4, 0.06), on(P, L, 0.4, 0), on(P, 0, 0.4, 0)); quad(m.GP, P, 0, L, 0.4, 10.3)
  if (fine) { for (let i = 0; i <= 23; i++) { const u = Math.max(0.06, Math.min(L - 0.06, (L * i) / 23)); block(m.B, P, u - 0.05, u + 0.05, 0.4, 10.3, 0, 0.08, false) } for (const z of [2.6, 4.62, 5.3, 6.75]) block(m.B, P, 0, L, z - 0.05, z + 0.05, 0, 0.06) }
  // two copper-coloured bands: a slab over the glass, the parapet behind it
  box(m.F, -21.1, 21.1, -21.75, -20.4, 10.3, 10.9); box(m.F, -20.45, 20.45, -20.45, back, 10.9, 12.05, 'z-z+y+')
  const r = (d: number, z: number): V3[] => [[-20.45 + d, -20.45 + d, z], [20.45 - d, -20.45 + d, z], [20.45 - d, back, z], [-20.45 + d, back, z]]
  m.F.quad(r(0, 12.05)[0], r(0, 12.05)[1], r(0.35, 12.05)[1], r(0.35, 12.05)[0]); m.F.quad(r(0, 12.05)[1], r(0, 12.05)[2], r(0.35, 12.05)[2], r(0.35, 12.05)[1]); m.F.quad(r(0, 12.05)[3], r(0, 12.05)[0], r(0.35, 12.05)[0], r(0.35, 12.05)[3])
  m.I.cap(r(0.35, 11.7), true); m.F.quad(r(0.35, 11.7)[1], r(0.35, 11.7)[0], r(0.35, 12.05)[0], r(0.35, 12.05)[1]); for (const [a, b] of [[2, 1], [0, 3]]) m.F.quad(r(0.35, 11.7)[a], r(0.35, 11.7)[b], r(0.35, 12.05)[b], r(0.35, 12.05)[a])
  if (fine) for (let i = 1; i < 17; i++) { const Q = plane([-20.45, -20.45, 0], [20.45, -20.45, 0]), u = (40.9 * i) / 17; block(m.F, Q, u - 0.03, u + 0.03, 10.95, 12.0, 0, 0.07, false) }
  // the porch: four granite posts, three glazed doorways, a ribbed canopy
  const y = -22.6, Q = plane([-6.2, y, 0], [6.2, y, 0])
  box(m.GR, -6.2, 6.2, y, -20.8, 3.35, 3.85, 'y+z+'); for (const x of [-5.9, -1.9, 1.9, 5.9]) box(m.GR, x - 0.3, x + 0.3, y, y + 0.7, 0, 3.35, 'z-z+')
  for (const s of [-1, 1]) { const S = s > 0 ? plane([6.2, y + 0.7, 0], [6.2, -20.9, 0]) : plane([-6.2, -20.9, 0], [-6.2, y + 0.7, 0]); quad(m.GP, S, 0, 1.0, 0, 3.35, -0.1) }
  for (const c of [-3.9, 0, 3.9]) { const h = c ? 1.7 : 1.6, a = c - h + 6.2, b = c + h + 6.2; quad(m.WI, Q, a, b, 0, 3.35, -0.35); block(m.B, Q, a, b, 2.45, 2.62, -0.35, -0.2); if (fine) for (let i = 0; i <= 4; i++) { const u = a + (2 * h * i) / 4; block(m.B, Q, Math.max(a, u - 0.09), Math.min(b, u + 0.09), 0, 3.35, -0.35, -0.23, false) } if (fine) block(m.B, Q, a, b, 0, 0.25, -0.35, -0.24) }
  box(m.G, -7.5, 7.5, -25, -20.95, 3.7, 4.5); if (fine) for (let i = 0; i < 22; i++) { const C = plane([-7.5, -25, 0], [7.5, -25, 0]), u = 0.2 + (14.6 * i) / 21; block(m.G, C, u - 0.09, u + 0.09, 3.75, 4.45, 0, 0.07, false) }
  // platform and steps: eleven real ones, then more, each cut off on the left where the drawn ground rises over it
  const G = m.GR, k = fine ? 1 : 4, n = 28 / k, rise = 0.16 * k, run = 0.33 * k, w = 12, y0 = -25.2; G.quad([-w, y0, 0], [w, y0, 0], [w, -20.95, 0], [-w, -20.95, 0])
  const left = (i: number) => Math.max(-w, Math.min(w - 0.6, (3.6 - LIFT + rise * i) / 0.104))
  for (let i = 0; i <= n; i++) {
    const a = y0 - i * run, z = -i * rise, x0 = left(i), x1 = i < n ? left(i + 1) : w, under = i < n ? z - rise : -LIFT
    if (x1 > x0) G.quad([x0, a, -LIFT], [x1, a, -LIFT], [x1, a, z], [x0, a, z])
    if (i === n) break
    G.quad([x1, a, under], [w, a, under], [w, a, z], [x1, a, z]); G.quad([x1, a - run, under], [w, a - run, under], [w, a, under], [x1, a, under])
    if (x1 > -w) G.quad([x1, a, -LIFT], [x1, a - run, -LIFT], [x1, a - run, under], [x1, a, under])
  }
  // cheek walls close the steps on both sides
  for (const s of [-1, 1]) { const len = s < 0 ? 11 * 0.33 : 28 * 0.33 + 0.1, e = y0 - len, prof: P2[] = [[-20.85, -LIFT], [-20.85, 0.35], [y0 - 0.1, 0.35], [e, 0.35 - (len - 0.1) * (0.16 / 0.33)], [e, -LIFT]], x = s * (w + 0.25), a = x - 0.25, b = x + 0.25, f = prof.map(([v, z]) => [b, v, z] as V3), g = prof.map(([v, z]) => [a, v, z] as V3)
    m.GR.cap(f, true); m.GR.cap(g, false); for (let i = 1; i < 4; i++) m.GR.quad(g[i], g[i + 1], f[i + 1], f[i]) }
}

// ------------------------------------------------------------------ lettering, traced from [A]: bold serif capitals

type Stroke = { p: Pt[]; w: number; square?: boolean } // square: ends inside its letter, so not cut level
const arcs = (c: Pt, rx: number, ry: number, a0: number, a1: number, n: number): Pt[] => Array.from({ length: n + 1 }, (_, i) => { const t = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180; return [c[0] + rx * Math.cos(t), c[1] + ry * Math.sin(t)] })
/** One letter in a box of width w and height 1; stems k thick. */
function letter(ch: string, w: number, fine: boolean): Stroke[] {
  const k = 0.17, t = 0.075, n = fine ? 8 : 5, o: Stroke[] = [], s = (width: number, ...p: Pt[]) => o.push({ p, w: width }), arm = (...p: Pt[]) => o.push({ p, w: k, square: true })
  const foot = (x: number, z: number, r = 0.15) => { if (fine) s(0.055, [x - r, z ? 0.9725 : 0.0275], [x + r, z ? 0.9725 : 0.0275]) }, stem = (x: number) => { s(k, [x, 0], [x, 1]); foot(x, 0); foot(x, 1) }
  const a = k / 2 + 0.06, b = w - a
  if (ch === 'У') { arm([a, 0.97], [w * 0.52, 0.36]); s(t, [b, 0.97], [w * 0.52, 0.36], [w * 0.36, 0.08], [w * 0.2, 0.04], [w * 0.1, 0.12]); foot(a, 1); foot(b, 1, 0.12); s(0.13, [w * 0.08, 0.1], [w * 0.2, 0.1]) }
  if (ch === 'К') { stem(a); s(t, [a, 0.48], [b - 0.02, 0.97]); arm([a + 0.16, 0.56], [b, 0.065]); foot(b - 0.02, 1, 0.12); foot(b, 0, 0.13) }
  if (ch === 'Р') { stem(a); o.push({ p: [[a, 0.955], ...arcs([w - 0.36, 0.7], 0.28, 0.255, 90, -90, n), [a, 0.445]], w: 0.1 }); s(0.13, [w - 0.09, 0.82], [w - 0.09, 0.58]) }
  if (ch === 'А') { s(t, [a - 0.03, 0], [w * 0.47, 0.96]); s(k, [w * 0.47, 0.97], [b, 0]); s(t, [w * 0.24, 0.33], [w * 0.7, 0.33]); foot(a - 0.02, 0, 0.12); foot(b, 0) }
  if (ch === 'Ї') { stem(w / 2); for (const x of [-0.13, 0.13]) s(0.13, [w / 2 + x, 1.1], [w / 2 + x, 1.23]) }
  if (ch === 'Н' || ch === 'H') { stem(a); stem(b); s(t, [a, 0.51], [b, 0.51]) }
  if (ch === 'Г') { stem(a); s(0.07, [a, 0.965], [w, 0.965]); s(0.07, [w - 0.035, 0.96], [w - 0.035, 0.74]) }
  if (ch === 'О' || ch === 'O') { o.push({ p: arcs([w / 2, 0.5], w / 2 - 0.07, 0.445, 0, 360, n * 2), w: 0.11 }); if (fine) for (const x of [0.085, w - 0.085]) s(0.16, [x, 0.34], [x, 0.66]) }
  if (ch === 'Т' || ch === 'T') { s(k, [w / 2, 0], [w / 2, 1]); foot(w / 2, 0); s(0.07, [0, 0.965], [w, 0.965]); for (const x of [0.035, w - 0.035]) s(0.07, [x, 0.96], [x, 0.76]) }
  if (ch === 'Е' || ch === 'E') { stem(a); s(0.07, [a, 0.965], [w - 0.03, 0.965], [w - 0.03, 0.78]); s(0.07, [a, 0.035], [w, 0.035], [w, 0.24]); s(t, [a, 0.52], [w * 0.75, 0.52]) }
  if (ch === 'Л') { s(k, [b, 0], [b, 1]); foot(b, 0); foot(b, 1, 0.13); s(0.07, [w * 0.3, 0.965], [b, 0.965]); s(t, [w * 0.36, 0.96], [w * 0.3, 0.3], [w * 0.2, 0.06], [0.05, 0.08]) }
  if (ch === 'Ь') { stem(a); o.push({ p: [[a, 0.545], ...arcs([w - 0.34, 0.29], 0.27, 0.255, 90, -90, n), [a, 0.035]], w: 0.1 }) }
  if (ch === 'L') { stem(a); s(0.07, [a, 0.035], [w - 0.03, 0.035], [w - 0.03, 0.26]) }
  return o
}
function word(p: Part, text: [string, number, number][], h: number, z: number, y: number, depth: number, fine: boolean) {
  for (const [ch, x0, x1] of text) for (const s of letter(ch, (x1 - x0) / h, fine)) strokes(p, [s.p], { width: s.w, depth, back: true, flat: !fine, lines: [s.w / 2, 1 - s.w / 2], figure: s.square, place: (u, v, w) => [x0 + u * h, y - w, z + v * h] })
}

function signs(m: M, fine: boolean) {
  const y = -10.6
  word(m.N, [['У', -10.1, -7.2], ['К', -6.9, -3.95], ['Р', -3.55, -1.6], ['А', -1.5, 1.5], ['Ї', 1.85, 3.25], ['Н', 3.85, 6.35], ['А', 7.1, 10.1]], 3, 60.95, y, 0.3, fine)
  const Q = plane([0, y, 0], [1, y, 0]), leaf = (p: Part, q: P2[]) => { plate(p, Q, q, 0.0, 0.36); p.cap([...q].reverse().map((c) => on(Q, ...c, 0)), true) }
  leaf(m.N, [[4.81, 60.04], [5.96, 60.22], [7.29, 60.15], [8.99, 60.12], [10.31, 60.55], [11.11, 61.14], [9.75, 60.94], [7.67, 60.86], [5.96, 60.76]])
  leaf(fine ? m.Y : m.G, [[3.87, 58.75], [4.82, 58.83], [6.15, 58.99], [7.85, 59.01], [9.17, 59.44], [10.04, 60.05], [8.23, 59.79], [6.34, 59.7], [5.01, 59.27]])
  for (const z of fine ? [60.3, 61.5, 63.2] : [61.5]) box(m.I, -10.3, 11, -10.55, -10.2, z, z + 0.12)
  const yw = -21.2
  word(m.N, [['Г', -31.0, -29.75], ['О', -29.6, -27.85], ['Т', -27.7, -26.15], ['Е', -26.0, -24.65], ['Л', -24.6, -22.9], ['Ь', -22.7, -21.4]], 1.95, 48.6, yw, 0.22, fine)
  word(m.N, [['H', 21.95, 23.75], ['O', 24.35, 26.2], ['T', 26.4, 27.95], ['E', 28.1, 29.4], ['L', 29.6, 31.0]], 1.95, 48.6, yw, 0.22, fine)
  for (const s of [-1, 1]) { const c = s * 26.3, x0 = c - 4.8, x1 = c + 4.8; box(m.I, x0, x1, yw - 0.16, yw - 0.04, 48.5, 48.62); for (let i = 0; i < (fine ? 7 : 3); i++) { const x = x0 + 0.3 + (9 * i) / (fine ? 6 : 2); box(m.I, x - 0.06, x + 0.06, yw - 0.15, yw - 0.05, 47.9, 48.5, 'z-z+') } }
}

export function model(fine: boolean) {
  seed = 7
  const n = () => new Part(), S = n(), G = n(), I = n(), GL = n(), N = n(), B = n(), one = (p: Part) => (fine ? n() : p)
  const m: M = { S, SH: S, GP: one(GL), G, I, GL, N, B, WI: one(GL), F: one(G), GR: one(S), Y: one(G) }
  if (fine) m.SH = m.GR // grooves and recess sides in the darker stone tone, for the shadow they hold
  if (!fine) { m.F = S }
  for (const s of [-1, 1]) wings(m, s, fine)
  body(m, fine); roofs(m, fine); lobby(m, fine); signs(m, fine)
  raise([...new Set(Object.values(m))], LIFT)
  const street = (p: V3, q: V3) => (q[1] < -0.5 ? 0.3 : Math.abs(q[2]) > 0.5 ? 0.06 : 0.12) * (p[2] > LIFT + 58.6 ? 0.7 : 1)
  const list: { part: Part; material: MaterialSpec }[] = [
    { part: S, material: { ...STONE, floodlight: street } }, { part: G, material: GOLD }, { part: I, material: { ...IRON, doubleSided: true } }, { part: GL, material: GLASS }, { part: N, material: { ...NEON, doubleSided: !fine } }, { part: B, material: BROWN },
  ]
  if (fine) list.push({ part: m.GP, material: PALE }, { part: m.WI, material: ROOM }, { part: m.F, material: FASCIA }, { part: m.GR, material: GRANITE }, { part: m.Y, material: YELLOW })
  return list
}

if (import.meta.main) for (const fine of process.argv[2] ? [process.argv[2] === 'detail'] : [false, true]) save('kyiv-hotel-ukraine', 'Hotel Ukraine', model(fine), fine)
