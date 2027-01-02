/**
 * Quermarkenfeuer Rotes Kliff, Kampen, Sylt: procedural, CC0-1.0, no textures.
 * bun generators/sylt-quermarkenfeuer.ts   (writes the low and the detail GLB)
 *
 * Cross light in the dunes behind the Red Cliff, built 1912-13, out of service since the 1970s: an
 * eight-sided concrete tower faced with red clinker, many of the bricks burnt nearly black, on a wider
 * brick foot under a zinc apron; a black gallery; a white lantern with zigzag glazing bars, a closed
 * panel with a porthole on the land side, a white ring walk and a green tent roof with a ball.
 *
 * Map frame: x east, y north, z up, metres, bearing 0. Azimuths are compass degrees. Anchor = centre of
 * the surveyed octagon and of the OSM outline, 8.3377945 54.9656725. The real ground is at y = LIFT, as
 * the map sets y = 0 below the lowest ground; the foot and the door cheeks run on down to y = 0.
 *
 * Measured, (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de: the octagon
 * (LoD2; circumradius 2.18 m, corners at 18.5 degrees and every 45), position, ground (DGM1), roof of
 * the lantern about 10 m over the ground (bDOM20 surface model, 2024).
 * From photos: one camera fit over five photos (01, 02, 04, Braukmann, Redeemer) against that octagon
 * gives all heights, radii and openings to about 0.1 m, and the azimuths: low window 221, middle window
 * 86, high window 311, door 131. Ball 11.65 m, tip of the rod 12.4 m over the ground.
 * Published: 1912-13, octagonal, concrete with red clinker, green copper roof, white lantern, lit at
 * night (de.wikipedia.org "Quermarkenfeuer Rotes Kliff", Wikidata Q1821460); height 13 m (OSM), which
 * is the fit's 12.4 m rounded up.
 *
 * Photos (evidence, https://commons.wikimedia.org/wiki/File:...)
 * - Quermarkenfeuer_Rotes_Kliff_Sylt_01.jpg to _04.jpg, Unukorno, CC BY 4.0 (2026, from the south-west)
 * - Quermarkenfeuer_Rotes_Kliff.jpg, Joerg Braukmann, CC BY-SA 4.0 (from the west)
 * - Sylt_Leuchtturm_Rotes_Kliff.jpg, Oberlausitzerin64, CC BY-SA 4.0 (from the south-west)
 * - Quermarkenfeuer_Sylt.jpg, Johannes Reimer, CC BY-SA 4.0 (door side, from the east)
 * - Quermarkenfeuer_Rotes_Kliff_Blaue_Stunde.jpg, Redeemer, CC BY-SA 4.0 (door side at night)
 * - Quermarkenfeuer_Rotes_Kliff_nachmittags.jpg, Sebastian Martin Dicke, CC BY-SA 4.0 (from the north-west)
 * - Rotes_Kliff_(Quermarkenfeuer).jpg, Thomas Dahlstroem Nielsen, CC BY-SA 4.0
 * No look-only sources.
 *
 * Brick: the burnt bricks are cut into the wall's own surface, so nothing overlaps. They stand in the
 * real share (about one in seven) at one and a half times the real course height; which bricks are dark is invented.
 * Colours: brick is the median of two sunlit photos, lightened; the roof lies between the faded green
 * of 2013-21 and the bright, peeling coat of 2026.
 * Night: brick, roof and ring walk are floodlit and the lantern glows, as in Redeemer's photo. The three
 * stair windows and the door stay dark.
 * Left out: camera, floodlight heads and dish on the gallery, vents, the earthing cable's loop, the
 * peeling paint, the brick paving round the foot. The lantern is empty; its ceiling is dark.
 * Doubts: no photo shows the two north faces low down; they are drawn plain.
 */
import { Part, type V3 } from './mesh'
import { finish } from './palette'
import { at, bar, block, hoop, turn, type Layer } from './sylt-leuchtturm-kampen'
import { outline, poly, rect, relief, write, type Face, type UZ } from './sylt-st-severin'

const LIFT = 0.35
const RAD = Math.PI / 180, C8 = Math.cos(22.5 * RAD), S8 = Math.sin(22.5 * RAD)
const FACES = [41, 86, 131, 176, 221, 266, 311, 356], DOOR = 131
/** Shaft and foot: circumradius; heights over the real ground. */
const R = 2.18, FOOT = 2.56, Z = { foot: 0.92, shaft: 1.44, top: 7.13, deck: 7.3, sill: 8.37, head: 9.8, eave: 9.98, cone: 11.2, ball: 11.65, tip: 12.42 }
const WINDOWS: Record<number, { sill: number; z0: number; z1: number }> = {
  221: { sill: 1.85, z0: 2.17, z1: 2.8 }, 86: { sill: 4.06, z0: 4.38, z1: 5.0 }, 311: { sill: 5.65, z0: 5.98, z1: 6.66 },
}
const WW = 0.52, DW = 0.95

/** Cuts a simple polygon into triangles, the best-shaped ear first. */
export function ears(ring: UZ[], tri: (a: UZ, b: UZ, c: UZ) => void) {
  const p = ring.filter((a, i) => { const b = ring[(i + 1) % ring.length]; return Math.hypot(a[0] - b[0], a[1] - b[1]) > 1e-6 })
  const area = (a: UZ, b: UZ, c: UZ) => (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
  while (p.length > 2) {
    let best = -1, score = 0
    for (let i = 0; i < p.length; i++) {
      const a = p[(i + p.length - 1) % p.length], b = p[i], c = p[(i + 1) % p.length], s = area(a, b, c)
      if (s < 1e-9) continue
      if (p.some((q) => q !== a && q !== b && q !== c && area(a, b, q) >= -1e-9 && area(b, c, q) >= -1e-9 && area(c, a, q) >= -1e-9)) continue
      const l = Math.max(Math.hypot(b[0] - a[0], b[1] - a[1]), Math.hypot(c[0] - b[0], c[1] - b[1]), Math.hypot(a[0] - c[0], a[1] - c[1]))
      if (s / l / l > score) { score = s / l / l; best = i }
    }
    if (best < 0) return
    tri(p[(best + p.length - 1) % p.length], p[best], p[(best + 1) % p.length])
    p.splice(best, 1)
  }
}

type Hole = { half: number; line: UZ[]; z0: number; z1: number }
/** One brick face, `half` wide each way, laid in courses of `cols` bricks in bond; some of them dark. */
function courses(P: Face, brick: Part, dark: Part, half: number, z0: number, z1: number, rows: number, cols: number, share: number, rnd: () => number, hole?: Hole) {
  const h = (z1 - z0) / rows, w = (2 * half) / cols
  const cuts = (r: number) => [-half, ...Array.from({ length: cols - 1 + (r & 1) }, (_, i) => -half + w * (i + 1 - (r & 1) / 2)), half]
  let r0 = 0, r1 = 0, hu = 0
  if (hole) { r0 = Math.max(0, Math.floor((hole.z0 - z0) / h + 1e-6)); r1 = Math.min(rows, Math.ceil((hole.z1 - z0) / h + 0.35)); hu = Math.min(half, w * (cols % 2 ? 0.5 : 0) + w * Math.ceil((hole.half + 0.05 - w * (cols % 2 ? 0.5 : 0)) / w)) }
  const inHole = (r: number) => !!hole && r >= r0 && r < r1
  const uniq = (a: number[]) => a.sort((p, q) => p - q).filter((u, i) => !i || u - a[i - 1] > 1e-5)
  /** Every corner on the bed joint under course r. */
  const joint = (r: number) => uniq([...(r > 0 ? cuts(r - 1) : [-half, half]), ...(r < rows ? cuts(r) : [-half, half]), ...(inHole(r) || inHole(r - 1) ? [-hu, hu, 0] : [])])
  const put = (part: Part) => (a: UZ, b: UZ, c: UZ) => part.tri(P(...a), P(...b), P(...c))
  let last = false, under: [number, number][] = []
  for (let r = 0; r < rows; r++) {
    const lo = z0 + r * h, hi = lo + h, bot = joint(r), top = joint(r + 1), c = uniq([...cuts(r), ...(inHole(r) ? [-hu, hu] : [])])
    const row: [number, number][] = []
    for (let i = 0; i < c.length - 1; i++) {
      const a = c[i], b = c[i + 1]
      if (inHole(r) && a > -hu - 1e-6 && b < hu + 1e-6) continue
      const d: boolean = !last && b - a > w * 0.4 && rnd() < share * 1.6 && !under.some((q) => q[0] < b - 1e-6 && q[1] > a + 1e-6); last = d
      if (d) row.push([a, b])
      const f = (u: number) => u > a - 1e-6 && u < b + 1e-6
      ears([...bot.filter(f).map((u): UZ => [u, lo]), ...top.filter(f).reverse().map((u): UZ => [u, hi])], put(d ? dark : brick))
    }
    under = row
  }
  if (!hole) return
  // the bricks round an opening, in two halves
  const lo = z0 + r0 * h, hi = z0 + r1 * h, open = hole.z0 < z0 + 1e-6
  const apex = hole.line.slice(2).reduce((m, p) => (Math.abs(p[0]) < Math.abs(m[0]) ? p : m)), arc = hole.line.slice(2)
  for (const s of [1, -1]) {
    const side = [] as UZ[]
    for (let r = r0; r <= r1; r++) side.push([s * hu, z0 + r * h])
    const bot = joint(r0).filter((u) => u * s > 1e-6 && u * s < hu - 1e-6 && (!open || u * s > hole.half)).sort((a, b) => (a - b) * s).map((u): UZ => [u, lo])
    const top = joint(r1).filter((u) => u * s > 1e-6 && u * s < hu - 1e-6).sort((a, b) => (b - a) * s).map((u): UZ => [u, hi])
    const jamb = arc.filter((p) => p[0] * s > 1e-6).sort((a, b) => (a[0] - b[0]) * s)
    const foot: UZ[] = open ? [[s * hole.half, lo]] : [[0, lo]], sill: UZ[] = open ? [] : [[s * hole.half, hole.z0], [0, hole.z0]]
    const ring = [...foot, ...bot, ...side, ...top, [0, hi] as UZ, apex, ...jamb, ...sill]
    ears(s > 0 ? ring : ring.reverse(), put(brick))
  }
}

export function build(detail: boolean): Layer[] {
  const brick = new Part(), dark = new Part(), white = new Part(), green = new Part(), zinc = new Part(), glass = new Part()
  let seed = 11; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647
  const N = detail ? 48 : 24, H = LIFT, arc = detail ? 8 : 4
  const wall = (az: number, r: number): Face => (u, z, d = 0) => at(az, r * C8 - d, u, z + H)
  const share = detail ? 0.15 : 0.1

  for (const az of FACES) {
    const door = az === DOOR, win = WINDOWS[az], P = wall(az, R), Q = wall(az, FOOT)
    // the shaft
    const line = door ? outline(0, DW, Z.shaft, 2.24, 'segment', arc) : win ? outline(0, WW, win.sill, win.z1, 'segment', arc) : undefined
    courses(P, brick, dark, R * S8, Z.shaft, Z.top, detail ? 50 : 22, detail ? 6 : 4, share, rnd, line && { half: (door ? DW : WW) / 2, line, z0: door ? Z.shaft : win.sill, z1: door ? 2.24 : win.z1 })
    if (win) {
      // splayed brick sill, white casement with a cross of bars, dark panes
      const d = 0.22, f = outline(0, WW, win.z0, win.z1, 'segment', arc), i = outline(0, WW - 0.1, win.z0 + 0.05, win.z1 - 0.05, 'segment', arc), h = WW / 2
      line!.forEach((p, k) => {
        if (!k) return // the sill
        const q = line![(k + 1) % line!.length], a = k === 1 ? [h, win.z0] as UZ : p, b = k === line!.length - 1 ? [-h, win.z0] as UZ : q
        if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-5) poly(brick, [P(...p), P(...q), P(...b, d), P(...a, d)], ((o: V3, m: V3): V3 => [o[0] - m[0], o[1] - m[1], o[2] - m[2]])(P(0, (win.z0 + win.z1) / 2), P((p[0] + q[0]) / 2, (p[1] + q[1]) / 2)))
      })
      brick.quad(P(-h, win.sill), P(h, win.sill), P(h, win.z0, d), P(-h, win.z0, d))
      f.forEach((p, k) => {
        const j = (k + 1) % f.length
        if (Math.hypot(p[0] - f[j][0], p[1] - f[j][1]) < 1e-5) return
        white.quad(P(...p, d), P(...f[j], d), P(...i[j], d), P(...i[k], d))
        white.quad(P(...i[k], d), P(...i[j], d), P(...i[j], d + 0.08), P(...i[k], d + 0.08))
      })
      dark.cap(i.map((p) => P(...p, d + 0.08)), true)
      const F: Face = (u, z, q = 0) => P(u, z, d + 0.08 + q), t = detail ? 0.018 : 0.03, m = (win.z0 + win.z1) / 2 - 0.02
      relief(white, F, rect(-t, t, win.z0 + 0.05, win.z1 - 0.055), 0.06); relief(white, F, rect(-WW / 2 + 0.05, WW / 2 - 0.05, m - t, m + t), 0.065)
    }
    // the brick foot under its zinc apron, both cut through at the door
    const fh = FOOT * S8, zs = Z.shaft + 0.1, spans: [number, number][] = door ? [[-fh, -DW / 2], [DW / 2, fh]] : [[-fh, fh]]
    for (const [a, b] of spans) {
      const c = (a + b) / 2, k = door ? 2 : detail ? 7 : 5
      courses((u, z, d = 0) => Q(u + c, z, d), brick, dark, (b - a) / 2, -H, Z.foot, detail ? 11 : 5, k, share, rnd)
      // apron: an upstand on the shaft, the slope, the drip
      const e = FOOT + 0.05, o = [[R + 0.03, zs], [R + 0.03, Z.shaft], [e, Z.foot + 0.03], [e, Z.foot - 0.05], [FOOT - 0.02, Z.foot - 0.05]]
      const cut = (u: number, r: number) => (Math.abs(Math.abs(u) - fh) < 1e-6 ? Math.sign(u) * r * S8 : u)
      const E = (u: number, k: number) => wall(az, o[k][0])(cut(u, o[k][0]), o[k][1])
      for (let q = 0; q < 4; q++) zinc.quad(E(a, q + 1), E(b, q + 1), E(b, q), E(a, q))
      poly(zinc, [E(a, 0), E(b, 0), wall(az, R - 0.02)(cut(b, R - 0.02), zs), wall(az, R - 0.02)(cut(a, R - 0.02), zs)], [0, 0, 1])
      // its ends beside the door
      if (door) {
        const u = Math.abs(a) < fh - 1e-6 ? a : b, inner = [[R, zs], [R, Z.shaft], [FOOT, Z.foot], [FOOT, Z.foot - 0.05]]
        const I = (k: number) => wall(az, inner[k][0])(u, inner[k][1])
        for (let q = 0; q < 3; q++) poly(zinc, [E(u, q), E(u, q + 1), I(q + 1), I(q)], at(az, 0, -Math.sign(u), 0))
      }
      // standing seams at the corners and between
      const w = detail ? 0.022 : 0.04
      for (const u of door ? [] : detail ? [-fh, 0] : [0]) {
        const g = (r: number, z: number, s: number, up: number): V3 => at(az, r * C8 + up * 0.7, cut(u, r) + s * w, z + H + up)
        const t = [g(R + 0.03, Z.shaft, 0, 0.05), g(e, Z.foot + 0.03, 0, 0.05)], l = [g(R + 0.03, Z.shaft, -1, -0.01), g(e, Z.foot + 0.03, -1, -0.01)], r = [g(R + 0.03, Z.shaft, 1, -0.01), g(e, Z.foot + 0.03, 1, -0.01)]
        const right = at(az, 0, 1, 0), up = at(az, 1, 0, 1)
        poly(zinc, [l[1], t[1], t[0], l[0]], [up[0] - 2 * right[0], up[1] - 2 * right[1], 1]); poly(zinc, [r[1], t[1], t[0], r[0]], [up[0] + 2 * right[0], up[1] + 2 * right[1], 1])
        poly(zinc, [l[1], r[1], t[1]], at(az, 1, 0, 0))
      }
    }
    if (door) {
      // the door: a green leaf 0.4 m back between brick cheeks, a step at the ground
      const d = 0.4, h = DW / 2, out = (R - FOOT) * C8, leaf = outline(0, DW, -H, 2.24, 'segment', arc)
      line!.forEach((p, k) => {
        if (!k) return
        const q = line![(k + 1) % line!.length]
        if (Math.hypot(p[0] - q[0], p[1] - q[1]) > 1e-5) brick.quad(P(...p), P(...q), P(...q, d), P(...p, d))
      })
      for (const s of [-1, 1]) poly(brick, [P(s * h, -H, d), P(s * h, -H, out), P(s * h, Z.foot, out), P(s * h, Z.shaft, 0), P(s * h, Z.shaft, d)], at(az, 0, -s, 0))
      green.cap(leaf.map((p) => P(...p, d)), true)
      relief(brick, (u, z, q = 0) => P(u, z, d + q), rect(-h, h, -H, 0.08), 0.5, 0)
      const L: Face = (u, z, q = 0) => P(u, z, d + q)
      relief(green, L, rect(-h, -h + 0.07, 0.08, 2.02), 0.06, 0); relief(green, L, rect(h - 0.07, h, 0.08, 2.02), 0.06, 0)
      if (detail) {
        relief(green, L, rect(-0.03, 0.03, 0.08, 2.1), 0.06, 0)
        block(dark, az, R * C8 - d, R * C8 - d + 0.1, 0.08, 0.13, H + 1.02, H + 1.14)
        // the plaque beside it
        relief(zinc, P, rect(-0.72, -0.53, 1.62, 1.95), 0.05)
      }
    }
  }

  // ---- gallery: a black deck with a chamfered lip, and its railing on two posts a side
  const oct = (r: number, z: number): V3[] => FACES.map((a) => at(a - 22.5, r, 0, z + H)).reverse()
  dark.loft([oct(R - 0.02, Z.top - 0.02), oct(2.31, Z.top + 0.04), oct(2.31, Z.deck - 0.03), oct(2.28, Z.deck)]); dark.cap(oct(2.28, Z.deck), true)
  const rr = 2.22, t = detail ? 0.022 : 0.04
  for (const z of detail ? [0.36, 0.7, 1.05] : [0.5, 1.05]) {
    // a square tube round the eight sides
    const s: V3[][] = [[rr - t, z - t], [rr + t, z - t], [rr + t, z + t], [rr - t, z + t], [rr - t, z - t]].map(([r, q]) => oct(r, Z.deck + q))
    dark.loft(s)
  }
  for (const a of FACES) for (const u of detail ? [-0.5, 0.5] : [-0.85]) block(dark, a, rr * C8 - t, rr * C8 + t, u - t, u + t, H + Z.deck - 0.05, H + Z.deck + 1.05 + t * 0.9)

  // ---- lantern: white base, glass drum with zigzag bars, the closed panel with its porthole
  const L = 1.39, Lz = (z: number) => z + H, A0 = 146, A1 = 202.5
  /** A piece of a drum between two azimuths, seen from outside or inside. */
  const drum = (p: Part, r: number, z0: number, z1: number, a0: number, a1: number, inside = false) => {
    const n = Math.max(2, Math.round(((a1 - a0) / 360) * N))
    for (let i = 0; i < n; i++) {
      const a = a0 + ((a1 - a0) * i) / n, b = a0 + ((a1 - a0) * (i + 1)) / n, s = inside ? -1 : 1
      const q = [at(a, r, 0, Lz(z0)), at(b, r, 0, Lz(z0)), at(b, r, 0, Lz(z1)), at(a, r, 0, Lz(z1))], m = [at(a, s, 0, 0), at(b, s, 0, 0)]
      p.tri(q[0], q[1], q[2], undefined, undefined, undefined, [m[0], m[1], m[1]]); p.tri(q[0], q[2], q[3], undefined, undefined, undefined, [m[0], m[1], m[0]])
    }
  }
  turn(white, [[L, Lz(Z.deck)], [L, Lz(Z.sill)], [L - 0.08, Lz(Z.sill)], [L - 0.08, Lz(Z.sill - 0.1)], [0, Lz(Z.sill - 0.1)]], N)
  hoop(white, L - 0.04, L + 0.06, Lz(Z.sill - 0.05), Lz(Z.sill + 0.03), N)
  drum(glass, L - 0.03, Z.sill, Z.head, A1, A0 + 360)
  drum(white, L, Z.sill, Z.head, A0, A1); drum(white, L - 0.08, Z.sill, Z.head, A0, A1, true)
  for (const a of [A0, A1]) block(white, a, L - 0.09, L + 0.05, -0.05, 0.05, Lz(Z.sill), Lz(Z.head))
  {
    const s = detail ? 14 : 8, c = (k: number, r: number) => Array.from({ length: s }, (_, i) => { const w = (2 * Math.PI * (i + 0.5)) / s, u = k * Math.cos(w); return at(168, Math.sqrt(L * L - u * u) + r, u, Lz(9.28) + k * Math.sin(w)) })
    const o = [c(0.2, -0.03), c(0.2, 0.12), c(0.135, 0.12), c(0.135, 0.08)]
    dark.loft(o); glass.cap(o[3], true); dark.cap(c(0.135, 0.01), true)
  }
  // bars: up at 225 and every 45 degrees, down between; the feet stand a little apart, as on the real one
  for (let i = 0; i < 8; i++) for (const s of [-1, 1]) {
    const up = 225 + 45 * i, foot = up + s * 20.5, g = (((foot - A0) % 360) + 360) % 360
    if (g < A1 - A0 + 1 || g > 359) continue
    bar(white, at(up + s * 2, L, 0, Lz(Z.head)), at(foot, L, 0, Lz(Z.sill)), detail ? 0.03 : 0.045)
  }
  // head ring, dark ceiling, the ring walk round the eaves on its perforated bracket
  turn(white, [[L - 0.09, Lz(Z.head)], [L + 0.03, Lz(Z.head)], [L + 0.03, Lz(Z.eave - 0.1)], [1.64, Lz(Z.eave - 0.02)], [1.64, Lz(Z.eave + 0.05)], [L, Lz(Z.eave + 0.05)]], N)
  dark.cap(Array.from({ length: N }, (_, i) => at((-360 * i) / N, L - 0.05, 0, Lz(Z.head + 0.02))), false)
  const ht = detail ? 0.014 : 0.03
  for (const z of detail ? [0.14, 0.23, 0.32] : [0.24]) hoop(white, 1.64 - ht, 1.64 + ht, Lz(Z.eave + z) - ht, Lz(Z.eave + z) + ht, N)
  for (let i = 0; i < (detail ? 12 : 8); i++) block(white, 15 + (i * 360) / (detail ? 12 : 8), 1.64 - ht, 1.64 + ht, -0.025, 0.025, Lz(Z.eave), Lz(Z.eave + (detail ? 0.33 : 0.25)))

  // ---- the green tent roof, twelve seams, the turned finial, the ball and the rod
  const CR = 1.45, cz = Z.eave + 0.03
  turn(green, [[CR, Lz(cz)], [0.27, Lz(Z.cone)]], detail ? 36 : 24)
  turn(green, [
    [0.25, Lz(Z.cone - 0.03)], [0.33, Lz(Z.cone - 0.01)], [0.33, Lz(Z.cone + 0.04)], [0.17, Lz(Z.cone + 0.13)], [0.15, Lz(Z.cone + 0.17)], [0.22, Lz(Z.cone + 0.19)], [0.22, Lz(Z.cone + 0.23)], [0.12, Lz(Z.cone + 0.26)],
    ...Array.from({ length: detail ? 8 : 5 }, (_, i): [number, number] => { const w = ((-52 + (142 * i) / (detail ? 7 : 4)) * Math.PI) / 180; return [Math.max(0, 0.205 * Math.cos(w)), Lz(Z.ball + 0.205 * Math.sin(w))] }),
  ], detail ? 20 : 12)
  for (let i = 0; i < (detail ? 12 : 8); i++) { const a = 18.5 + (i * 360) / (detail ? 12 : 8); bar(green, at(a, CR - 0.01, 0, Lz(cz + 0.01)), at(a, 0.27, 0, Lz(Z.cone + 0.01)), detail ? 0.035 : 0.05) }
  bar(dark, [0, 0, Lz(Z.ball + 0.15)], [0, 0, Lz(Z.tip)], detail ? 0.02 : 0.035)
  if (detail) {
    // the lightning cable, off the ball and down the corner between the low window and the path
    const c = 198.5, P = (r: number, z: number) => at(c, r, 0, Lz(z))
    const run = [P(0.1, Z.ball + 0.19), P(0.36, Z.ball + 0.12), P(0.36, Z.cone + 0.05), P(1.5, cz + 0.06)]
    for (let i = 0; i < run.length - 1; i++) bar(dark, run[i], run[i + 1], 0.014)
    bar(dark, P(R + 0.03, Z.top - 0.02), P(R + 0.03, Z.shaft + 0.08), 0.018); bar(dark, P(R + 0.06, Z.shaft + 0.08), P(FOOT + 0.09, Z.foot), 0.018); bar(dark, P(FOOT + 0.04, Z.foot), P(FOOT + 0.04, -H), 0.018)
  }
  const lit = (p: V3, n: V3) => {
    const z = p[2] - H
    if (n[2] < -0.7) return 0.2
    if (z < Z.top + 0.02) return z < Z.shaft + 0.15 ? 0.3 : 0.95 - 0.3 * Math.abs((z - 3) / 4.2)
    return z > Z.head - 0.05 && z < Z.ball + 0.3 ? 0.65 : 0.12
  }
  return [
    { part: brick, material: { ...finish('clinker', 0xaa614c), floodlight: lit } },
    { part: dark, material: { ...finish('clinker-dark', 0x57494a), floodlight: (p, n) => (p[2] - H < Z.top - 0.05 && p[2] - H > Z.shaft ? lit(p, n) : 0.05) } },
    { part: white, material: { ...finish('white-paint', 0xf3f2ed), floodlight: lit } },
    { part: green, material: { ...finish('green-copper', 0x4c9a6d), floodlight: lit } },
    { part: zinc, material: finish('zinc', 0x928a8e) },
    { part: glass, material: { name: 'window', color: 0x7d95a3, roughness: 0.24, opacity: 0.4, doubleSided: true } },
  ]
}

if (import.meta.main) for (const detail of [false, true]) await write('sylt-quermarkenfeuer', 'Quermarkenfeuer Rotes Kliff', detail, build(detail), { anchor: [54.9656725, 8.3377945], bearing: 0, elevation: 0, height: Z.tip + LIFT })
