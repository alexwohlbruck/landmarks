/**
 * Kit for the Birkerød Gymnasium models (birkerod-gymnasium,
 * birkerod-gymnasium-slab, birkerod-gymnasium-kostskole). Each building is a
 * set of rectangular masses in its own frame, square to the school's grid,
 * which runs at 43° (mod 90°) to north; the catalog bearing turns it back.
 *
 * Map frame: x east, y north, z up, metres; origin at the anchor on the
 * ground. A mass only draws the parts of its walls that a neighbouring mass
 * doesn't cover, so wings, links and halls meet without seams, and windows,
 * copings and fascias follow the exposed runs. Windows are flush slate
 * panels: continuous ribbons, punched openings or curtain walls, per band.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish, PALETTE, type Swatch } from './palette'

export type Rect = [x0: number, y0: number, x1: number, y1: number]
export type Side = 's' | 'e' | 'n' | 'w'
export type WallMat = 'brick' | 'dark'

export type Band = {
  z: [number, number]
  sides: Side[]
  kind: 'ribbon' | 'punched' | 'curtain'
  /** Punched: window width and centre spacing. Ribbon and curtain: mullion spacing in the detail model. */
  width?: number
  pitch?: number
  frame?: 'dark' | 'trim'
  /** Distance kept clear of each run end. */
  margin?: number
}

export type Roof =
  | { kind: 'flat' }
  | { kind: 'gable'; axis: 'x' | 'y'; rise: number }
  | { kind: 'mono'; low: Side; drop: number }
  | { kind: 'vault'; axis: 'x' | 'y' }
  /** Two planes falling to a valley along x at y = `at`: eaves `y0` (south) and `y1` (north). */
  | { kind: 'butterfly'; at: number; valley: number; y0: number; y1: number }
  /** A pointed arch across y, springing at `spring`, with its apex at the mass's h. */
  | { kind: 'pointed'; spring: number }

export type Mass = {
  name: string
  r: Rect
  /** Eave (flat: coping top; gable and mono: the high eave; vault: apex). */
  h: number
  wall?: WallMat
  roof?: Roof
  /** Roof material: the shared grey, or the dark cladding (standing seam). */
  roofMat?: 'roof' | 'dark'
  bands?: Band[]
  /** Sides clad in pale panels between the ribbons, over a brick plinth, rather than brick. */
  panelled?: Side[]
  /**
   * The ground at this mass, above the building's reference ground. Windows,
   * plinths and doors start from it, so on the uphill side they sit on the
   * real ground rather than below it; the walls still run down to y = 0.
   */
  ground?: number
  /** Only stands in for a shape the extras draw, so its neighbours' walls stop at it. */
  hidden?: boolean
}

export type Door = { mass: string; side: Side; at: number; width: number; height: number }

export type Parts = Record<'brick' | 'dark' | 'roof' | 'window' | 'trim' | 'glass', Part>

export type Building = {
  id: string
  name: string
  anchor: [number, number]
  bearing: number
  materials?: Partial<Record<keyof Parts, Swatch>>
  masses: Mass[]
  doors?: Door[]
  /**
   * How far the ground the heights were measured from stands above the
   * map's y = 0 (0.3 m under the lowest ground under the footprint). Every
   * height is raised by it and the walls run down to y = 0, so the uphill
   * walls sink into the slope as STYLE asks and the eaves land at their
   * real height.
   */
  lift?: number
  /** Domes, skylights, chimneys, railings: drawn after the masses. */
  extras?: (P: Parts, detail: boolean, top: (x: number, y: number) => number) => void
}

export const BRICK = finish('yellow-brick', 0xe6d4a6)
export const DARK = finish('charcoal-cladding', 0x50555c)

// ---------------------------------------------------------------------------
// Geometry helpers

const EPS = 0.02

const contains = (m: Mass, x: number, y: number) =>
  x > m.r[0] + EPS && x < m.r[2] - EPS && y > m.r[1] + EPS && y < m.r[3] - EPS

/** The roof surface height of a mass at (x, y). */
export function topAt(m: Mass, x: number, y: number): number {
  const [x0, y0, x1, y1] = m.r
  const roof = m.roof ?? { kind: 'flat' }
  if (roof.kind === 'gable') {
    const t = roof.axis === 'x' ? Math.abs(y - (y0 + y1) / 2) / ((y1 - y0) / 2) : Math.abs(x - (x0 + x1) / 2) / ((x1 - x0) / 2)
    return m.h + roof.rise * (1 - Math.min(1, t))
  }
  if (roof.kind === 'mono') return m.h - roof.drop * lowness(m, x, y)
  if (roof.kind === 'vault') {
    const R = roof.axis === 'x' ? (y1 - y0) / 2 : (x1 - x0) / 2
    const d = roof.axis === 'x' ? y - (y0 + y1) / 2 : x - (x0 + x1) / 2
    return m.h - R + Math.sqrt(Math.max(0, R * R - d * d))
  }
  if (roof.kind === 'butterfly') {
    return y <= roof.at
      ? roof.y0 + ((roof.valley - roof.y0) * (y - y0)) / (roof.at - y0)
      : roof.valley + ((roof.y1 - roof.valley) * (y - roof.at)) / (y1 - roof.at)
  }
  if (roof.kind === 'pointed') return pointedZ(y1 - y0, roof.spring, m.h, Math.min(y - y0, y1 - y))
  return m.h
}

/** A pointed arch of span w from `spring` to `apex`: its height `d` in from either side. */
export function pointedZ(w: number, spring: number, apex: number, d: number) {
  const hw = w / 2, rise = apex - spring
  const R = (hw * hw + rise * rise) / (2 * hw)
  const t = Math.min(Math.max(d, 0), hw)
  return spring + Math.sqrt(Math.max(0, R * R - (R - t) * (R - t)))
}

/** 1 on a mono roof's low side, 0 on its high side. */
function lowness(m: Mass, x: number, y: number) {
  const [x0, y0, x1, y1] = m.r
  const roof = m.roof as { kind: 'mono'; low: Side }
  switch (roof.low) {
    case 'w': return (x1 - x) / (x1 - x0)
    case 'e': return (x - x0) / (x1 - x0)
    case 's': return (y1 - y) / (y1 - y0)
    case 'n': return (y - y0) / (y1 - y0)
  }
}

/** The face of a rectangle on a side: start, end (counter-clockwise from above), outward normal. */
function face(r: Rect, side: Side) {
  const [x0, y0, x1, y1] = r
  const f = {
    s: { a: [x0, y0], b: [x1, y0], n: [0, -1] },
    e: { a: [x1, y0], b: [x1, y1], n: [1, 0] },
    n: { a: [x1, y1], b: [x0, y1], n: [0, 1] },
    w: { a: [x0, y1], b: [x0, y0], n: [-1, 0] },
  }[side]
  const L = Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1])
  const u = [(f.b[0] - f.a[0]) / L, (f.b[1] - f.a[1]) / L]
  const P = (t: number, z: number, out = 0): V3 => [f.a[0] + u[0] * t + f.n[0] * out, f.a[1] + u[1] * t + f.n[1] * out, z]
  return { L, P, n: f.n, u }
}

/** The wall top along a face: the eave, or the sloping eave of a mono roof's side. */
function wallTop(m: Mass, side: Side, x: number, y: number) {
  const roof = m.roof ?? { kind: 'flat' }
  if (roof.kind === 'gable') return m.h
  if (roof.kind === 'pointed') return roof.spring
  if (roof.kind === 'vault') {
    const [x0, y0, x1, y1] = m.r
    return m.h - (roof.axis === 'x' ? (y1 - y0) / 2 : (x1 - x0) / 2)
  }
  return topAt(m, x, y)
}

type Run = { t0: number; t1: number; hn: number }

/**
 * Runs along a face with the same neighbouring height outside: hn is how
 * high the tallest other mass covers the wall there (0 where open).
 */
function runs(b: Building, m: Mass, side: Side): Run[] {
  const { L, P } = face(m.r, side)
  const n = Math.max(1, Math.round(L / 0.25)), dt = L / n
  const out: Run[] = []
  for (let k = 0; k < n; k++) {
    const t = (k + 0.5) * dt
    const [x, y] = P(t, 0, 0.06)
    let hn = 0
    for (const o of b.masses) if (o !== m && contains(o, x, y)) hn = Math.max(hn, topAt(o, x, y))
    hn = Math.round(hn * 20) / 20
    const last = out[out.length - 1]
    if (last && Math.abs(last.hn - hn) < 0.01) last.t1 = (k + 1) * dt
    else out.push({ t0: k * dt, t1: (k + 1) * dt, hn })
  }
  return out
}

// ---------------------------------------------------------------------------
// Drawing

const wallPart = (P: Parts, m: Mass) => (m.wall === 'dark' ? P.dark : P.brick)

function drawMass(P: Parts, b: Building, m: Mass, detail: boolean) {
  if (m.hidden) return
  const roof = m.roof ?? { kind: 'flat' }
  const sides: Side[] = ['s', 'e', 'n', 'w']
  const W = wallPart(P, m)
  const coping = 0.3 // trim band at the top of the walls
  for (const side of sides) {
    const F = face(m.r, side)
    const top = (t: number) => { const p = F.P(t, 0); return wallTop(m, side, p[0], p[1]) }
    let rs = runs(b, m, side)
    if (roof.kind === 'butterfly' && (side === 'e' || side === 'w')) {
      // The wall's top kinks at the valley: cut the runs there so each piece is straight.
      const tv = side === 'e' ? roof.at - m.r[1] : m.r[3] - roof.at
      rs = rs.flatMap((r) => (r.t0 < tv - 0.01 && r.t1 > tv + 0.01 ? [{ ...r, t1: tv }, { ...r, t0: tv }] : [r]))
    }
    for (const run of rs) {
      const zt0 = top(run.t0), zt1 = top(run.t1)
      const zb = Math.max(0, run.hn)
      if (Math.max(zt0, zt1) - zb < 0.05) {
        // A neighbour as tall covers this run: carry the flat roof out to the edge to meet it.
        if (roof.kind === 'flat') (m.roofMat === 'dark' ? P.dark : P.roof).quad(F.P(run.t0, m.h, 0), F.P(run.t1, m.h, 0), F.P(run.t1, m.h, -0.12), F.P(run.t0, m.h, -0.12))
        continue
      }
      const c0 = Math.max(zb, zt0 - coping), c1 = Math.max(zb, zt1 - coping)
      const plinth = (m.ground ?? 0) + 0.5
      // Walls on the ground are cut into pieces of at most 3 m, so the map,
      // which finds a model's ground from its lowest vertex in each cell of
      // a plan grid, sees the base all along the wall and not window sills.
      const pieces = zb < 0.01 ? Math.ceil((run.t1 - run.t0) / 3) : 1
      for (let q = 0; q < pieces; q++) {
        const ta = run.t0 + ((run.t1 - run.t0) * q) / pieces, tb = run.t0 + ((run.t1 - run.t0) * (q + 1)) / pieces
        const ca = c0 + ((c1 - c0) * q) / pieces, cb = c0 + ((c1 - c0) * (q + 1)) / pieces
        if (m.panelled?.includes(side) && Math.min(ca, cb) > plinth && zb < plinth) {
          W.quad(F.P(ta, zb), F.P(tb, zb), F.P(tb, plinth), F.P(ta, plinth))
          P.trim.quad(F.P(ta, plinth), F.P(tb, plinth), F.P(tb, cb), F.P(ta, ca))
        } else if (m.panelled?.includes(side)) P.trim.quad(F.P(ta, zb), F.P(tb, zb), F.P(tb, cb), F.P(ta, ca))
        else W.quad(F.P(ta, zb), F.P(tb, zb), F.P(tb, cb), F.P(ta, ca))
      }
      // The coping or fascia: a pale band with a small chamfer, so the edge catches the light.
      if (roof.kind === 'vault') {
        W.quad(F.P(run.t0, c0), F.P(run.t1, c1), F.P(run.t1, zt1), F.P(run.t0, zt0))
      } else {
        const ch = 0.12
        P.trim.quad(F.P(run.t0, c0), F.P(run.t1, c1), F.P(run.t1, zt1 - ch), F.P(run.t0, zt0 - ch))
        P.trim.quad(F.P(run.t0, zt0 - ch), F.P(run.t1, zt1 - ch), F.P(run.t1, zt1, -ch), F.P(run.t0, zt0, -ch))
      }
      // A gable's end triangle above the eave, where it is open.
      if (roof.kind === 'gable' && ((roof.axis === 'x') === (side === 'e' || side === 'w'))) gableEnd(W, P.trim, m, F, run)
      if (roof.kind === 'vault' && ((roof.axis === 'x') === (side === 'e' || side === 'w'))) vaultEnd(P, m, F, run, detail)
      for (const band of m.bands ?? []) if (band.sides.includes(side)) drawBand(P, m, F, run, band, detail)
    }
  }
  drawRoof(P, b, m, detail)
}

function gableEnd(W: Part, trim: Part, m: Mass, F: ReturnType<typeof face>, run: Run) {
  const roof = m.roof as { kind: 'gable'; rise: number }
  const mid = F.L / 2
  if (run.hn >= m.h + roof.rise - 0.05) return
  // Only the part of the triangle over this run.
  const t0 = run.t0, t1 = run.t1
  const zAt = (t: number) => m.h + roof.rise * (1 - Math.abs(t - mid) / mid)
  const base = Math.max(m.h, run.hn)
  const pts: [number, number][] = []
  for (const t of [t0, ...(t0 < mid && t1 > mid ? [mid] : []), t1]) pts.push([t, zAt(t)])
  for (let i = 0; i < pts.length - 1; i++) {
    const [ta, za] = pts[i], [tb, zb] = pts[i + 1]
    if (Math.max(za, zb) <= base) continue
    W.quad(F.P(ta, base), F.P(tb, base), F.P(tb, Math.max(base, zb)), F.P(ta, Math.max(base, za)))
  }
}

function vaultEnd(P: Parts, m: Mass, F: ReturnType<typeof face>, run: Run, detail: boolean) {
  const R = F.L / 2, spring = m.h - R, seg = 10
  if (run.t0 > 0.01 || run.t1 < F.L - 0.01) return // only a fully open end gets its fan
  const c = F.P(R, spring, 0.02)
  for (let k = 0; k < seg; k++) {
    const a0 = Math.PI * k / seg, a1 = Math.PI * (k + 1) / seg
    const p0 = F.P(R - R * Math.cos(a0), spring + R * Math.sin(a0), 0.02)
    const p1 = F.P(R - R * Math.cos(a1), spring + R * Math.sin(a1), 0.02)
    P.glass.tri(c, p1, p0)
  }
  if (detail) {
    // Radiating glazing bars, in the dark frame colour.
    for (let k = 1; k < 6; k++) {
      const a = Math.PI * k / 6
      bar(P.dark, F.P(R, spring, 0.05), F.P(R - R * Math.cos(a) * 0.98, spring + R * Math.sin(a) * 0.98, 0.05), F.n, 0.09)
    }
  }
}

/** A flat bar between two points on a wall, `w` wide, facing `n`. */
function bar(p: Part, a: V3, b: V3, n: number[], w: number) {
  const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]
  // In-plane perpendicular: cross(d, n) with n horizontal.
  const nn: V3 = [n[0], n[1], 0]
  let s: V3 = [d[1] * nn[2] - d[2] * nn[1], d[2] * nn[0] - d[0] * nn[2], d[0] * nn[1] - d[1] * nn[0]]
  const sl = Math.hypot(s[0], s[1], s[2]) || 1
  s = [s[0] / sl * w / 2, s[1] / sl * w / 2, s[2] / sl * w / 2]
  const A: V3 = [a[0] - s[0], a[1] - s[1], a[2] - s[2]], B: V3 = [a[0] + s[0], a[1] + s[1], a[2] + s[2]]
  const C: V3 = [b[0] + s[0], b[1] + s[1], b[2] + s[2]], D: V3 = [b[0] - s[0], b[1] - s[1], b[2] - s[2]]
  // Explicit normals make Part.tri wind the bar to face out of the wall.
  p.tri(A, B, C, undefined, undefined, undefined, [nn, nn, nn])
  p.tri(A, C, D, undefined, undefined, undefined, [nn, nn, nn])
}

function drawBand(P: Parts, m: Mass, F: ReturnType<typeof face>, run: Run, band: Band, detail: boolean) {
  const z0 = band.z[0] + (m.ground ?? 0), z1 = band.z[1] + (m.ground ?? 0)
  if (run.hn > z0 - 0.1) return
  const margin = band.margin ?? 0.6
  const t0 = run.t0 + margin, t1 = run.t1 - margin
  if (t1 - t0 < 0.8) return
  const out = 0.03
  if (band.kind === 'punched') {
    const w = band.width ?? 1.2, pitch = band.pitch ?? 2.6
    const n = Math.floor((t1 - t0 - w) / pitch) + 1
    if (n < 1) return
    const start = (t0 + t1) / 2 - ((n - 1) * pitch) / 2
    for (let k = 0; k < n; k++) {
      const c = start + k * pitch
      P.window.quad(F.P(c - w / 2, z0, out), F.P(c + w / 2, z0, out), F.P(c + w / 2, z1, out), F.P(c - w / 2, z1, out))
      if (detail) {
        // A pale sill under each window.
        P.trim.quad(F.P(c - w / 2 - 0.08, z0 - 0.14, 0.05), F.P(c + w / 2 + 0.08, z0 - 0.14, 0.05), F.P(c + w / 2 + 0.08, z0 - 0.02, 0.05), F.P(c - w / 2 - 0.08, z0 - 0.02, 0.05))
      }
    }
    return
  }
  P.window.quad(F.P(t0, z0, out), F.P(t1, z0, out), F.P(t1, z1, out), F.P(t0, z1, out))
  if (!detail) return
  // Mullions at the real spacing, in white (ribbons) or the dark frame (curtain walls).
  const frame = band.frame === 'dark' || (band.kind === 'curtain' && m.wall === 'dark') ? P.dark : P.trim
  const pitch = band.pitch ?? 1.5
  const n = Math.max(1, Math.round((t1 - t0) / pitch))
  for (let k = 0; k <= n; k++) {
    const t = t0 + ((t1 - t0) * k) / n
    const w = k === 0 || k === n ? 0.16 : 0.1
    frame.quad(F.P(t - w / 2, z0, 0.06), F.P(t + w / 2, z0, 0.06), F.P(t + w / 2, z1, 0.06), F.P(t - w / 2, z1, 0.06))
  }
  // Head and sill rails.
  for (const z of [z0, z1]) frame.quad(F.P(t0, z - 0.06, 0.06), F.P(t1, z - 0.06, 0.06), F.P(t1, z + 0.06, 0.06), F.P(t0, z + 0.06, 0.06))
  // A transom every storey on tall curtain walls.
  if (z1 - z0 > 4.5) {
    const k = Math.round((z1 - z0) / 3.6)
    for (let i = 1; i < k; i++) {
      const z = z0 + ((z1 - z0) * i) / k
      frame.quad(F.P(t0, z - 0.1, 0.06), F.P(t1, z - 0.1, 0.06), F.P(t1, z + 0.1, 0.06), F.P(t0, z + 0.1, 0.06))
    }
  }
}

function drawRoof(P: Parts, b: Building, m: Mass, detail: boolean) {
  const [x0, y0, x1, y1] = m.r
  const roof = m.roof ?? { kind: 'flat' }
  const R = m.roofMat === 'dark' ? P.dark : P.roof
  if (roof.kind === 'flat') {
    // Inside the coping's chamfer, which the walls drew; covered edges get a strip there.
    const z = m.h, i = 0.12
    R.quad([x0 + i, y0 + i, z], [x1 - i, y0 + i, z], [x1 - i, y1 - i, z], [x0 + i, y1 - i, z])
    return
  }
  if (roof.kind === 'mono') {
    const q = (x: number, y: number): V3 => [x, y, topAt(m, x, y)]
    R.quad(q(x0, y0), q(x1, y0), q(x1, y1), q(x0, y1))
    return
  }
  if (roof.kind === 'butterfly') {
    R.quad([x0, y0, roof.y0], [x1, y0, roof.y0], [x1, roof.at, roof.valley], [x0, roof.at, roof.valley])
    R.quad([x0, roof.at, roof.valley], [x1, roof.at, roof.valley], [x1, y1, roof.y1], [x0, y1, roof.y1])
    return
  }
  if (roof.kind === 'pointed') return
  if (roof.kind === 'gable') {
    const top = m.h + roof.rise
    if (roof.axis === 'x') {
      const ym = (y0 + y1) / 2
      R.quad([x0, y0, m.h], [x1, y0, m.h], [x1, ym, top], [x0, ym, top])
      R.quad([x1, y1, m.h], [x0, y1, m.h], [x0, ym, top], [x1, ym, top])
    } else {
      const xm = (x0 + x1) / 2
      R.quad([x1, y0, m.h], [x1, y1, m.h], [xm, y1, top], [xm, y0, top])
      R.quad([x0, y1, m.h], [x0, y0, m.h], [xm, y0, top], [xm, y1, top])
    }
    return
  }
  // Vault: a glass half-cylinder along its axis, with dark ribs in the detail model.
  const seg = 10
  const along = roof.axis === 'x'
  const R0 = along ? (y1 - y0) / 2 : (x1 - x0) / 2
  const spring = m.h - R0
  const c = along ? (y0 + y1) / 2 : (x0 + x1) / 2
  const pt = (s: number, a: number): V3 => along
    ? [s, c - R0 * Math.cos(a), spring + R0 * Math.sin(a)]
    : [c + R0 * Math.cos(a), s, spring + R0 * Math.sin(a)]
  const [s0, s1] = along ? [x0, x1] : [y0, y1]
  for (let k = 0; k < seg; k++) {
    const a0 = (Math.PI * k) / seg, a1 = (Math.PI * (k + 1)) / seg
    const nrm = (a: number): V3 => along ? [0, -Math.cos(a), Math.sin(a)] : [Math.cos(a), 0, Math.sin(a)]
    P.glass.tri(pt(s0, a0), pt(s1, a0), pt(s1, a1), undefined, undefined, undefined, [nrm(a0), nrm(a0), nrm(a1)])
    P.glass.tri(pt(s0, a0), pt(s1, a1), pt(s0, a1), undefined, undefined, undefined, [nrm(a0), nrm(a1), nrm(a1)])
  }
  if (detail) {
    const ribs = Math.round((s1 - s0) / 1.8)
    for (let i = 0; i <= ribs; i++) {
      const s = s0 + ((s1 - s0) * i) / ribs
      for (let k = 0; k < seg; k++) {
        const a0 = (Math.PI * k) / seg, a1 = (Math.PI * (k + 1)) / seg
        const lift = (p: V3, a: number): V3 => along
          ? [p[0], c - (R0 + 0.06) * Math.cos(a), spring + (R0 + 0.06) * Math.sin(a)]
          : [c + (R0 + 0.06) * Math.cos(a), p[1], spring + (R0 + 0.06) * Math.sin(a)]
        const w = 0.06
        const A = lift(pt(s - w, a0), a0), B = lift(pt(s + w, a0), a0), C = lift(pt(s + w, a1), a1), D = lift(pt(s - w, a1), a1)
        P.dark.quad(A, B, C, D)
      }
    }
  }
}

function drawDoor(P: Parts, b: Building, d: Door) {
  const m = b.masses.find((x) => x.name === d.mass)
  if (!m) throw new Error(`${b.id}: door on unknown mass ${d.mass}`)
  const F = face(m.r, d.side)
  const a = d.at - d.width / 2, c = d.at + d.width / 2
  // A pale surround, then the glazed doors over it.
  // Drawn from just above the mass's ground, so the lift raises the door to the wall's own ground.
  const g = (m.ground ?? 0) + 0.001
  P.trim.quad(F.P(a - 0.2, g, 0.04), F.P(c + 0.2, g, 0.04), F.P(c + 0.2, g + d.height + 0.2, 0.04), F.P(a - 0.2, g + d.height + 0.2, 0.04))
  P.window.quad(F.P(a, g, 0.06), F.P(c, g, 0.06), F.P(c, g + d.height, 0.06), F.P(a, g + d.height, 0.06))
}

// ---------------------------------------------------------------------------
// Shared small parts for extras

/** An axis-aligned box from (x0, y0, z0) to (x1, y1, z1), with its top. */
export function box(p: Part, x0: number, y0: number, z0: number, x1: number, y1: number, z1: number, top: Part = p) {
  p.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1])
  p.quad([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1])
  p.quad([x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1])
  p.quad([x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1])
  top.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1])
}

/** A low dome (a domed rooflight) on a short kerb, smooth-shaded. */
export function dome(kerb: Part, glass: Part, cx: number, cy: number, z: number, r: number, kerbH: number, rise: number, seg: number) {
  const ring = (rr: number, zz: number) => Array.from({ length: seg }, (_, i) => {
    const a = (2 * Math.PI * i) / seg
    return [cx + rr * Math.cos(a), cy + rr * Math.sin(a), zz] as V3
  })
  const k0 = ring(r, z), k1 = ring(r, z + kerbH)
  for (let i = 0; i < seg; i++) {
    const j = (i + 1) % seg
    kerb.quad(k0[i], k0[j], k1[j], k1[i])
  }
  const rows = 3
  for (let q = 0; q < rows; q++) {
    const a0 = (Math.PI / 2) * (q / rows), a1 = (Math.PI / 2) * ((q + 1) / rows)
    const r0 = ring(r * Math.cos(a0), z + kerbH + rise * Math.sin(a0)), r1 = ring(r * Math.cos(a1), z + kerbH + rise * Math.sin(a1))
    for (let i = 0; i < seg; i++) {
      const j = (i + 1) % seg
      const nrm = (p: V3): V3 => { const d: V3 = [(p[0] - cx) / r, (p[1] - cy) / r, (p[2] - z - kerbH) / rise]; const l = Math.hypot(...d); return [d[0] / l, d[1] / l, d[2] / l] }
      if (q === rows - 1) glass.tri(r0[i], r0[j], r1[i], undefined, undefined, undefined, [nrm(r0[i]), nrm(r0[j]), [0, 0, 1]])
      else {
        glass.tri(r0[i], r0[j], r1[j], undefined, undefined, undefined, [nrm(r0[i]), nrm(r0[j]), nrm(r1[j])])
        glass.tri(r0[i], r1[j], r1[i], undefined, undefined, undefined, [nrm(r0[i]), nrm(r1[j]), nrm(r1[i])])
      }
    }
  }
}

/** A rail on posts along a line at height z..z+h (detail models only). */
export function railing(p: Part, a: [number, number], b: [number, number], z: number, h: number, spacing = 2) {
  const L = Math.hypot(b[0] - a[0], b[1] - a[1])
  const u = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
  const n = Math.max(1, Math.round(L / spacing))
  for (let i = 0; i <= n; i++) {
    const x = a[0] + u[0] * (L * i) / n, y = a[1] + u[1] * (L * i) / n
    box(p, x - 0.05, y - 0.05, z, x + 0.05, y + 0.05, z + h)
  }
  const w = 0.07
  const nx = -u[1] * w, ny = u[0] * w
  box(p, Math.min(a[0], b[0]) - Math.abs(nx), Math.min(a[1], b[1]) - Math.abs(ny), z + h - 0.08, Math.max(a[0], b[0]) + Math.abs(nx), Math.max(a[1], b[1]) + Math.abs(ny), z + h)
}

// ---------------------------------------------------------------------------
// Writer

function render(b: Building, detail: boolean) {
  const P: Parts = { brick: new Part(), dark: new Part(), roof: new Part(), window: new Part(), trim: new Part(), glass: new Part() }
  for (const m of b.masses) drawMass(P, b, m, detail)
  for (const d of b.doors ?? []) drawDoor(P, b, d)
  const top = (x: number, y: number) => {
    let h = 0
    for (const m of b.masses) if (contains(m, x, y)) h = Math.max(h, topAt(m, x, y))
    return h
  }
  b.extras?.(P, detail, top)
  // Raise everything but the base by the lift. glTF keeps up in the second coordinate.
  const lift = b.lift ?? 0
  for (const part of Object.values(P)) for (let i = 1; i < part.pos.length; i += 3) if (part.pos[i] > 1e-6) part.pos[i] += lift
  const mats: Record<keyof Parts, Swatch> = {
    brick: BRICK, dark: DARK, roof: PALETTE.roof, window: PALETTE.window, trim: PALETTE.trim, glass: PALETTE.glass,
    ...b.materials,
  }
  return (Object.keys(P) as (keyof Parts)[]).map((k) => ({ part: P[k], material: mats[k] })).filter((x) => x.part.triangles > 0)
}

async function write(b: Building, file: string, detail: boolean, maxTris: number, maxBytes: number) {
  const parts = render(b, detail)
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  if (parts.length > 6) throw new Error(`${file}: ${parts.length} materials`)
  const glb = writeGlb(b.name, parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    anchor: b.anchor, bearing: b.bearing,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes, ${parts.length} materials`)
  return triangles
}

export async function writeBuilding(b: Building) {
  const low = await write(b, `${b.id}.glb`, false, 5000, 250_000)
  const hi = await write(b, `${b.id}.detail.glb`, true, 40_000, 1536 * 1024)
  if (hi === low) throw new Error(`${b.id}: the detail model adds nothing`)
}
