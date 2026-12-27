/**
 * 300 North Greene Street (First Union Tower, later the Wachovia and Wells
 * Fargo Tower), Greensboro, North Carolina. Odell Associates, 1989. Original
 * procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-300-north-greene.ts
 *
 * Writes the low and the detail model, and exports `ribbon`, the banded glazing
 * that `gso-renaissance-plaza.ts` builds with too. Frame: x along the tower's
 * south front, y north (bearing 4.5), metres about the centre of OSM
 * way/414234839; z = 0 on the lowest ground here, the north-west corner.
 *
 * HEIGHTS (no lidar covers Greensboro). Top of the roof 100.2 m / 329 ft, 21
 *   floors: published, CTBUH,
 *   https://www.skyscrapercenter.com/building/300-north-greene-street/12089
 *   A camera solved from photo 1 with the OSM outline gives 93.9 +/- 2.3 with
 *   nothing held, and fits better (106 against 145 px^2 over 16 points) with
 *   the published figure held; 21 storeys at the measured 3.94 m need it too.
 *   Everything else comes from that fit, +/- 0.3 m against the top: masts 87.25,
 *   eave of the roof 89.45, inner corner bays 83.65, outer ones 71.95, bay in
 *   each front 75.95, window heads 85.43 less 3.94 a storey.
 * PLAN: the fit (+/- 0.2 m), checked on the NC OneMap orthophotos of 2012-15
 *   and "latest": two masts a side, a glass slot between them, three bays
 *   stepping out of every corner, a cross-gabled roof with an open well on top.
 *   All four sides and corners are alike in the aerials.
 * STOREYS: 4 rows of windows show above the outer corner bays, 13 in all in
 *   photo 1; the rest follow at the same pitch, as 21 floors require.
 * PUBLISHED: architect, 21 storeys, "three pairs of masts consisting of
 *   punched-window elements clad in stone", glass curtain walls, metal cap:
 *   North Carolina Architecture (AIA NC), May/June 1989, p. 10,
 *   https://www.usmodernist.org/AIANC/AIANC-1989-05-06.pdf (its pictures have
 *   no open licence: looked at only, nothing here rests on them).
 * ESTIMATED: everything below the third floor (ground floor 7.6 m by
 *   subtraction, its glazing, piers); the height of the glazed infill across
 *   each corner's foot, about 11 m from its lean in the 2010 orthophoto; depth
 *   of the reveals.
 * NOT SEEN in any open photo: the north front, the east front below the
 *   corner bays, and the ground floor. They copy the south one; no door is drawn.
 * The small brackets on the masts' tops are window-washing davits, there in
 *   photos 2 and 4 but not yet in photo 1.
 * LEFT OUT: any sign. The Wells Fargo name is gone and no source shows a new
 *   one; the lobby's outdoor furniture, dishes and small aerials on the roofs.
 * COLOUR: stone from the sunlit front of photo 2 (mauve-grey masts, paler
 *   bands), lightened; the roof is white painted metal, so it stays matte.
 *
 * PHOTOS
 *   1 https://commons.wikimedia.org/wiki/File:Wells_Fargo_Tower_Greensboro.jpg
 *     Ptncsu12, CC BY-SA 3.0 (2014, from the south-south-east)
 *   2 https://commons.wikimedia.org/wiki/File:Market_Street,_Greensboro,_NC_(48993247161).jpg
 *     Warren LeMay, CC0 (2019, from the south-south-west)
 *   3 https://commons.wikimedia.org/wiki/File:NewBridgeBankPark.jpg
 *     Badbadb, CC BY 2.5 (2005, from the west)
 *   4 https://commons.wikimedia.org/wiki/File:Greensboro_banner_Skyline.jpg
 *     Mx. Granger, CC0 (2018, from the south-east)
 *   5 https://commons.wikimedia.org/wiki/File:Yadkin_Bank_Park.jpg
 *     Indy beetle, CC BY-SA 4.0 (from the west)
 *   NC OneMap orthoimagery 2010, 2012-15, 2016-19, latest
 *     https://services.nconemap.gov/secure/rest/services/Imagery
 */
import { Kit, type Wall, type XY } from './dur-hill-building'
import type { V3 } from './mesh'
import { PALETTE, finish } from './palette'

/** An open run of walls moved in by t, square at its ends. */
export function inward(path: XY[], t: number): XY[] {
  const n = path.slice(1).map((b, i): XY => { const a = path[i], l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(a[1] - b[1]) / l, (b[0] - a[0]) / l] })
  return path.map(([x, y], i) => {
    const p = n[Math.max(0, i - 1)], q = n[Math.min(n.length - 1, i)], d = 1 + p[0] * q[0] + p[1] * q[1]
    return [x + (t * (p[0] + q[0])) / d, y + (t * (p[1] + q[1])) / d]
  })
}

export type Ribbon = {
  z0: number; z1: number
  /** Stone bands across the glass, [foot, head]. */
  bands: [number, number][]
  mat: string; depth?: number
  /** Panes along each wall, for the detail model's bars. */
  panes?: number[]; bar?: string
  /** Stone piers at a wall's ends: [wall, from, to]. */
  piers?: [number, number, number][]
}

/** Glass in one sheet a wall, set back behind level bands of stone that turn the corners. */
export function ribbon(k: Kit, path: XY[], o: Ribbon) {
  const t = o.depth ?? 0.12, back = inward(path, t)
  for (let i = 0; i + 1 < path.length; i++) {
    const w = k.wall(path[i], path[i + 1]), g = k.wall(back[i], back[i + 1])
    // The run's two ends go on behind the wall they meet, so no slit shows there; a pier at an end covers it already.
    const pier = (s: number) => o.piers?.some(([j, a, b]) => j === i && a <= s + 0.01 && b >= s - 0.01)
    g.rect('window', i === 0 && !pier(0) ? -3 * t : 0, g.L + (i === path.length - 2 && !pier(w.L) ? 3 * t : 0), o.z0, o.z1)
    for (const [a, b] of o.bands) {
      w.rect(o.mat, 0, w.L, a, b)
      if (k.detail && b < o.z1 - 0.01) k.parts[o.mat].quad([...path[i], b], [...path[i + 1], b], [...back[i + 1], b], [...back[i], b])
    }
    for (const [j, a, b] of o.piers ?? []) if (j === i) {
      // Between the bands only, so that no two faces share a plane.
      const cuts = [o.z0, ...[...o.bands].sort((p, q) => p[0] - q[0]).flat(), o.z1]
      for (let c = 0; c + 1 < cuts.length; c += 2) w.rect(o.mat, a, b, cuts[c], cuts[c + 1])
      if (k.detail) { w.cross(o.mat, a, o.z0, o.z1, -t, 0, false); w.cross(o.mat, b, o.z0, o.z1, -t, 0, true) }
    }
    const n = o.panes?.[i] ?? 1
    if (k.detail) for (let j = 1; j < n; j++) g.rect(o.bar!, (g.L * j) / n - 0.04, (g.L * j) / n + 0.04, o.z0, o.z1, 0.05)
  }
}

const PITCH = 3.94, HEAD = 85.43, TALL = 2.97
const head = (k: number) => HEAD - PITCH * (k - 1), foot = (k: number) => head(k) - TALL
/** Half width over the masts, the masts' sides, the slot's back, the corner bays' fronts. */
const H = 21.2, M1 = 2.6, M2 = 9.48, Y = 17.95, C = 14.87, O = 20.7, CUT = 2.1, BAY = 20.4
const MAST = 87.25, EAVE = 89.45, APEX = 100.2, INNER = 83.65, OUTER = 71.95, BAYTOP = 75.95, INFILL = 11.4, A = 2.46
/** Foot of the mesh slopes between the roof's arms, and how far they lie under the arms. */
const D = 15.8, SINK = 1.1, FOOT = EAVE + ((APEX - EAVE) * (Y - D)) / (Y - A)

function build(detail: boolean) {
  const k = new Kit({
    mast: finish('mauve-granite', 0xb9aaa5),
    band: finish('pale-granite', 0xd8cdc5),
    window: { ...PALETTE.window, color: 0x68859e },
    white: finish('white-metal-roof', 0xeef0ef, 0.6),
    screen: finish('roof-mesh', 0xe6ebec, 0.7),
    deck: { ...PALETTE.roof, color: 0xaaa9a5 },
  }, 'mast', detail)
  /** Boundary under storey k, thicker and at every second one in the low model. */
  const under = (from: number, to: number): [number, number][] => {
    const out: [number, number][] = []
    for (let i = from; i < to; i++) if (detail || (i - from) % 2 === 1) out.push(detail ? [head(i + 1), foot(i)] : [head(i + 1) - 0.2, foot(i) + 0.2])
    return out
  }
  const window = (w: Wall, s: number, width: number, z0: number, z1: number) => {
    const h = width / 2
    if (!detail) return w.rect('window', s - h, s + h, z0, z1, 0.05)
    w.rect('white', s - h, s + h, z0, z1, 0.05)
    const low = z0 + 0.7
    w.rect('window', s - h + 0.12, s - 0.05, low + 0.08, z1 - 0.12, 0.1); w.rect('window', s + 0.05, s + h - 0.12, low + 0.08, z1 - 0.12, 0.1)
    w.rect('window', s - h + 0.12, s + h - 0.12, z0 + 0.1, low, 0.1)
  }
  /** Rows from storey a down to b, two to a panel in the low model; nothing under `floor`. */
  const rows = (w: Wall, s: number, width: number, a: number, b: number, floor = 0) => {
    const step = detail ? 1 : 2
    for (let i = a; i <= b; i += step) { const z0 = Math.max(floor, foot(Math.min(b, i + step - 1))); if (head(i) - z0 > 0.6) window(w, s, width, z0, head(i)) }
  }

  for (let side = 0; side < 4; side++) {
    const r = ([x, y]: XY): XY => (side === 0 ? [x, y] : side === 1 ? [-y, x] : side === 2 ? [-x, -y] : [y, -x])
    const wall = (a: XY, b: XY) => k.wall(r(a), r(b)), ring = (...p: XY[]) => p.map(r), at = (x: number, y: number, z: number): V3 => [...r([x, y]), z]

    // ---- Two stone masts with paired windows
    for (const e of [-1, 1]) {
      const w = e < 0 ? wall([-M2, -H], [-M1, -H]) : wall([M1, -H], [M2, -H])
      w.rect('mast', 0, w.L, 0, MAST - 0.15)
      for (const o of [-1.51, 1.51]) {
        rows(w, w.L / 2 + o, 2.14, 1, 20)
        w.rect('window', w.L / 2 + o - 1.07, w.L / 2 + o + 1.07, 0.9, 6.3, 0.05)
      }
      // Its wall in the glass slot, and the sliver beside the bay below.
      const s = e < 0 ? wall([-M1, -H], [-M1, -Y]) : wall([M1, -Y], [M1, -H]), v = (y: number) => (e < 0 ? H - y : y - Y)
      s.rect('mast', 0, s.L, BAYTOP - 1, MAST - 0.15); s.rect('mast', ...(e < 0 ? [0, H - BAY] : [BAY - Y, s.L]) as [number, number], 0, BAYTOP - 1)
      rows(s, v(19.35), 1.7, 1, 3, BAYTOP + 0.3)
      if (detail) w.block('deck', w.L / 2 - 0.16, w.L / 2 + 0.16, MAST - 0.5, MAST + 0.4, -0.4, 0.25, true)
    }

    // ---- The glass bay between them, and the taller slot behind it
    const bay = wall([-M1, -BAY], [M1, -BAY])
    bay.rect('window', 0, bay.L, 0.5, BAYTOP - 0.45); bay.rect('band', 0, bay.L, 0, 0.5); bay.rect('white', 0, bay.L, BAYTOP - 0.45, BAYTOP - 0.1)
    bay.block('white', bay.L / 2 - (detail ? 0.13 : 0.2), bay.L / 2 + (detail ? 0.13 : 0.2), 0.5, BAYTOP + 0.4, 0, 0.3)
    if (detail) {
      for (const s of [1.3, 3.9]) bay.rect('white', s - 0.04, s + 0.04, 0.5, BAYTOP - 0.45, 0.05)
      for (let i = 4; i <= 20; i++) for (const z of [head(i), foot(i)]) bay.rect('white', 0, bay.L, z - 0.05, z + 0.05, 0.05)
    }
    k.roof(ring([-M1, -BAY], [M1, -BAY], [M1, -Y], [-M1, -Y]), BAYTOP, BAYTOP - 0.7, 0.25, 'deck', 0.1, 'white')
    const slot = wall([-M1, -Y], [M1, -Y])
    slot.rect('window', 0, slot.L, BAYTOP - 0.8, HEAD); slot.rect('white', 0, slot.L, HEAD, EAVE)
    if (detail) {
      for (const s of [1.3, 2.6, 3.9]) slot.rect('white', s - 0.04, s + 0.04, BAYTOP - 0.7, HEAD, 0.05)
      for (const z of [foot(1), head(2), foot(2), head(3)]) slot.rect('white', 0, slot.L, z - 0.05, z + 0.05, 0.05)
      slot.rect('screen', 0, slot.L, 87.3, 87.4, 0.04)
    }

    // ---- The corner on the right: masts' returns, then bays stepping out and down
    const ret = [wall([M2, -H], [M2, -M2 - CUT]), wall([M2 + CUT, -M2], [H, -M2])]
    ret.forEach((w, j) => {
      const u = (d: number) => (j === 0 ? H - d : d - M2 - CUT)
      w.rect('mast', ...(j === 0 ? [0, H - C] : [C - M2 - CUT, w.L]) as [number, number], OUTER - 1, MAST - 0.15)
      w.rect('mast', ...(j === 0 ? [0, H - O] : [O - M2 - CUT, w.L]) as [number, number], 0, OUTER - 1)
      w.rect('mast', ...(j === 0 ? [H - C, w.L] : [0, C - M2 - CUT]) as [number, number], INNER - 1, MAST - 0.15)
      rows(w, u(19.35), 2, 1, 4, OUTER + 0.2); rows(w, u(16.3), 2, 1, 4, OUTER + 0.2); rows(w, u(13.6), 1.5, 1, 1, INNER + 0.2)
    })
    const cut = wall([M2, -M2 - CUT], [M2 + CUT, -M2])
    cut.rect('mast', 0, cut.L, INNER - 1, MAST - 0.15)
    for (const s of detail ? [0.85, cut.L - 0.85] : []) window(cut, s, 1.1, INNER + 0.2, HEAD)

    const mull = { mat: 'band', bar: 'white', depth: 0.15 }
    ribbon(k, ring([M2, -C], [C, -C], [C, -M2]), { ...mull, z0: OUTER - 1, z1: INNER - 0.12, bands: [...under(2, 4), [head(2), INNER - 0.12]], panes: [4, 4] })
    ribbon(k, ring([M2, -O], [C, -O], [C, -C], [O, -C], [O, -M2]), { ...mull, z0: 0, z1: OUTER - 0.12, bands: [[0, 0.5], [6.7, foot(20)], ...under(5, 20), [head(5), OUTER - 0.12]], panes: [4, 4, 4, 4] })
    for (const [q, top] of [[ring([M2, -C], [C, -C], [C, -M2], [M2 + CUT, -M2], [M2, -M2 - CUT]), INNER], [ring([M2, -O], [C, -O], [C, -C], [M2, -C]), OUTER], [ring([C, -C], [O, -C], [O, -M2], [C, -M2]), OUTER]] as [XY[], number][]) k.roof(q, top, top - 0.9, 0.35, 'deck', 0.12, 'band')
    if (detail) for (const [a, b, z] of [[[M2, -C], [C, -C], INNER], [[C, -C], [C, -M2], INNER], [[M2, -O], [C, -O], OUTER], [[C, -O], [C, -C], OUTER], [[C, -C], [O, -C], OUTER], [[O, -C], [O, -M2], OUTER]] as [XY, XY, number][]) {
      const w = wall(a, b).out(-0.18)
      w.rect('white', 0.1, w.L - 0.1, z + 0.35, z + 0.47); w.behind('white', 0.1, w.L - 0.1, z + 0.35, z + 0.47, -0.06)
      for (const s of [0.25, w.L / 2, w.L - 0.25]) w.rect('white', s - 0.04, s + 0.04, z - 0.02, z + 0.4, 0.01)
    }
    // Glazed infill across the corner's foot.
    const p: XY = [C, -19.3], q: XY = [19.3, -C]
    ribbon(k, ring(p, q), { ...mull, z0: 0, z1: INFILL, bands: [[0, 0.5], [6.7, foot(20)], [INFILL - 0.8, INFILL]], panes: [4] })
    k.lid(ring(p, q, [C, -C]), INFILL, 'band')

    // ---- Mast roofs, and a quarter of the cross-gabled cap
    k.roof(ring([M1, -H], [M2, -H], [M2, -M2 - CUT], [M2 + CUT, -M2], [H, -M2], [H, -M1], [D, -M1], [M1, -D]), MAST, MAST - 0.75, 0.35, 'deck')
    const low = MAST - 0.8, z = FOOT - SINK, up = APEX - SINK
    wall([M1, -D], [D, -M1]).rect('white', 0, Math.SQRT2 * (D - M1), low, z)
    k.parts.screen.tri(at(M1, -D, z), at(D, -M1, z), at(A, -A, up))
    k.parts.white.quad(at(-M1, -Y, EAVE), at(M1, -Y, EAVE), at(A, -A, APEX), at(-A, -A, APEX))
    // The arms' sides: down to the mast roofs outside the mesh, a step above it.
    k.parts.white.quad(at(M1, -Y, low), at(M1, -D, low), at(M1, -D, FOOT), at(M1, -Y, EAVE)); k.parts.white.quad(at(M1, -D, z), at(A, -A, up), at(A, -A, APEX), at(M1, -D, FOOT))
    k.parts.white.quad(at(D, -M1, low), at(Y, -M1, low), at(Y, -M1, EAVE), at(D, -M1, FOOT)); k.parts.white.quad(at(A, -A, up), at(D, -M1, z), at(D, -M1, FOOT), at(A, -A, APEX))
    if (detail) {
      const [x, y] = r([A - 0.15, -A + 0.15]), n = 5, c = (z: number) => Array.from({ length: n }, (_, i): V3 => [x + 0.09 * Math.cos((2 * Math.PI * i) / n), y + 0.09 * Math.sin((2 * Math.PI * i) / n), z])
      k.parts.white.loft([c(APEX - 0.1), c(107.3)]); k.parts.white.cap(c(107.3), true)
    }
  }
  k.roof([[-A, -A], [A, -A], [A, A], [-A, A]], APEX, APEX - 1, 0.25, 'deck', 0.01, 'white')
  return k
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('gso-300-north-greene', `gso-300-north-greene${detail ? '.detail' : ''}.glb`, 0, 0)
}
