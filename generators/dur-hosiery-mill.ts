/**
 * Durham Hosiery Mill No. 1, 804 Angier Avenue, Durham, North Carolina, 1902,
 * with its annexes of 1904, 1906 and 1912; apartments since the 1980s under the
 * same name. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-hosiery-mill.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 *
 * IDENTITY: OSM way/119454479 (unnamed there) is the main mill with the tower,
 *   Annex No. 1 and the round-ended annex; way/119454517 is Annex No. 2. They are
 *   joined by covered links, so they are one model. Checked against the National
 *   Register nomination (800 block of Angier Avenue, between it and Walker
 *   Street), the HABS photos' street signs (South Elm Street, 804 Angier Ave.)
 *   and the aerials: tower, round end and trapezium are all there.
 * Frame: x towards Angier Avenue (76 degrees), y along it towards East Main
 *   Street, z up; placement bearing -14.39.
 *
 * MEASURED, by solving HABS photos 6, 7 and 8 together on the outline and the
 *   terrain grid (5 px in 3840), tied to the published storeys: main eaves
 *   18.3 m over the lowest ground (+/- 0.35), the tower's eaves 28.1 and
 *   peak 31.1 (+/- 0.6), its plan 9.4 x 6.9 m, belts, arches and windows, Annex
 *   No. 1's eaves 13.9, the round annex's 19.1, bays on the Angier Avenue side.
 * PUBLISHED, National Register nomination (1978), https://files.nc.gov/ncdcr/nr/DH0011.pdf:
 *   main block 104 ft wide on a raised basement, storeys of 12 ft 8 in, 14 ft 9 in,
 *   14 ft 8 in and 13 ft 6 in, 14 bays on one side of the tower and nine on the
 *   other; tower three bays by two, hip roof, dormers on all sides, coffers in
 *   threes and twos; Annex No. 2 150 ft long and 80 ft wide, storeys of 15, 15
 *   and 17 ft 10 in. OSM draws the main block 3.5 m too wide, taking in the
 *   leaning wall of its aerial, and Annex No. 2 as a rectangle.
 * ARCHITECT: unknown (HABS NC-328-A, part I, "Architect: Unknown"; the
 *   nomination leaves it blank). Nobody is credited.
 * PHOTOS (evidence): Historic American Buildings Survey NC-328, 14 photos,
 *   Library of Congress, public domain, https://commons.wikimedia.org/wiki/File:
 *   Durham_Hosiery_Mill,_800_Block_of_Angier_Avenue_and_Walker_Street,_Durham,_
 *   Durham_County,_NC_HABS_NC-328-n.tif; used here: 1 and 3 to 8.
 *   Aerials: NC OneMap 2016-19 and latest, "free and unrestricted use": plan,
 *   links, lift tower, buttresses, fire walls, roof colours, red brick.
 * TODAY: homes for the elderly since a renovation of about 1985 (text of
 *   https://www.opendurham.org/buildings/durham-hosiery-mill-no-1, cited for
 *   that fact), so every opening the HABS photos show is drawn glazed.
 * COLOURS: no open photo shows the mill in colour. Brick and roofs are from the
 *   aerials; the dark eaves, greyish frames and pale entrance follow the tones
 *   of the HABS photos and are ESTIMATED: they may have been repainted since.
 * LOOK-ONLY: that page's photos of 2007-13. No shape or colour rests on them.
 *
 * SIGN: "804 ANGIER AVE." over the arched entrance, from HABS photo 8.
 * NIGHT: no night photo; only windows are lit.
 * BARE METAL: none, and no lamps are shown by any photo.
 * ESTIMATED: Annex No. 2's eaves (from its storeys), the links and stair blocks
 *   (plan from the aerials, heights by eye), the lift tower (+/- 1 m), windows
 *   on the sides away from Angier Avenue, set out at the same spacing.
 * NOT SHOWN BY ANY PHOTO, so blank: the walls round the two courts.
 * LEFT OUT: gutters and pipes, roof fans, ruins of the engine house and the
 *   freestanding cooling-tower bases (separate structures), fences.
 */
import { Kit, Wall, type XY } from './dur-hill-building'
import { opening } from './dur-yuille-warehouse'
import { words } from './dur-chesterfield-building'
import { finish, PALETTE } from './palette'
import type { V3 } from './mesh'

/** Heights are over the terrain grid's zero; the lowest ground at the walls becomes z = 0. */
const GROUND = 2.05
const EAVE = 20.36, RIDGE = 21.6
const X0 = -16.1, X1 = 15.6, Y0 = -71.5, Y1 = 6.7
/** The tower: its middle, half sizes, and stages. */
const T = { x: 18.4, y: -26.75, hx: 3.47, hy: 4.72, base: 11.4, belt: 21.3, eave: 30.15, peak: 33.15 }
/** Sills and crowns of the main block's storeys. */
const ROWS = [[4.6, 6.8], [7.7, 11], [12.1, 15.75], [16.55, 20]] as const

function build(fine: boolean) {
  const k = new Kit({
    brick: finish('red-brick', 0xba7561),
    window: PALETTE.window,
    white: finish('pale-paint', 0xc9c4b8),
    eave: finish('dark-eaves', 0x6d6660),
    roof: PALETTE.roof,
    shade: finish('shadowed-brick', 0x8a5243),
  }, 'brick', fine)
  const rect = (x0: number, x1: number, y0: number, y1: number): XY[] => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
  const at = (r: XY[], z: number) => r.map(([x, y]) => [x, y, z] as V3)

  /** A window under a brick arch: rise r over its springing, 0.5 x width for a round head. */
  const light = (w: Wall, s: number, hw: number, z0: number, z1: number, r = 0.22, d = 0.02) => {
    const round = r >= hw - 0.01, n = round ? (fine ? 10 : 6) : fine ? 4 : 0
    const shape = (m: string, h: number, a: number, b: number, dd: number) => {
      if (!round) { opening(w, m, s, h, a, b, dd, r, n); return }
      const p = [[s - h, a], [s + h, a], ...Array.from({ length: n + 1 }, (_, i) => [s + h * Math.cos((Math.PI * i) / n), b - h + h * Math.sin((Math.PI * i) / n)])]
      for (let i = 1; i < p.length - 1; i++) k.parts[m].tri(w.p(p[0][0], p[0][1], dd), w.p(p[i][0], p[i][1], dd), w.p(p[i + 1][0], p[i + 1][1], dd))
    }
    if (!fine) { shape('window', hw, z0, z1, d + 0.01); return }
    shape('white', hw, z0, z1, d); shape('window', hw - 0.09, z0 + 0.09, z1 - 0.09, d + 0.02)
    w.rect('white', s - hw + 0.09, s + hw - 0.09, (z0 + z1) / 2 - 0.05, (z0 + z1) / 2 + 0.05, d + 0.035)
    w.rect('white', s - 0.035, s + 0.035, z0 + 0.09, z1 - 0.12, d + 0.035)
    w.rect('shade', s - hw - 0.06, s + hw + 0.06, z0 - 0.16, z0, d)
  }
  /** A low gable with its ridge along y, eaves standing out all round. */
  const gable = (r: { x0: number; x1: number; y0: number; y1: number }, eave: number, ridge: number, o = 0.7) => {
    const c = (r.x0 + r.x1) / 2, slope = (ridge - eave) / (c - r.x0), lo = eave - slope * o, x0 = r.x0 - o, x1 = r.x1 + o, y0 = r.y0 - o, y1 = r.y1 + o, t = 0.28, p = k.parts
    p.brick.tri([r.x0, r.y0, eave - 0.05], [r.x1, r.y0, eave - 0.05], [c, r.y0, ridge - 0.05]); p.brick.tri([r.x1, r.y1, eave - 0.05], [r.x0, r.y1, eave - 0.05], [c, r.y1, ridge - 0.05])
    for (const dz of [0, -t]) {
      const a: V3[] = [[x0, y0, lo + dz], [c, y0, ridge + dz], [c, y1, ridge + dz], [x0, y1, lo + dz]], b: V3[] = [[c, y0, ridge + dz], [x1, y0, lo + dz], [x1, y1, lo + dz], [c, y1, ridge + dz]]
      for (const q of [a, b]) if (dz) p.eave.quad(q[3], q[2], q[1], q[0]); else p.white.quad(q[0], q[1], q[2], q[3])
    }
    p.eave.quad([x1, y0, lo - t], [x1, y1, lo - t], [x1, y1, lo], [x1, y0, lo]); p.eave.quad([x0, y1, lo - t], [x0, y0, lo - t], [x0, y0, lo], [x0, y1, lo])
    for (const [y, a, b] of [[y0, x0, x1], [y1, x1, x0]] as const) { p.eave.quad([a, y, lo - t], [c, y, ridge - t], [c, y, ridge], [a, y, lo]); p.eave.quad([c, y, ridge - t], [b, y, lo - t], [b, y, lo], [c, y, ridge]) }
    if (fine) for (let y = r.y0 + 0.7; y < r.y1; y += 1.42) for (const [x, w] of [[r.x1, 1], [r.x0, -1]]) k.box(rect(Math.min(x, x + w * o * 0.8), Math.max(x, x + w * o * 0.8), y - 0.07, y + 0.07), eave - 0.62, eave - 0.4, 'eave', 'eave', true)
  }
  const ring = (r: XY[], top: number, mat = 'brick') => k.parts[mat].loft([at(r, GROUND), at(r, top)])

  // ---- The main mill
  ring(rect(X0, X1, Y0, Y1), EAVE - 0.05)
  gable({ x0: X0, x1: X1, y0: Y0, y1: Y1 }, EAVE, RIDGE)
  const E = k.wall([X1, Y0], [X1, Y1]), W = k.wall([X0, Y1], [X0, Y0]), S = k.wall([X0, Y0], [X1, Y0])
  // Fourteen bays before the tower and nine after it.
  const bays = [...Array.from({ length: 14 }, (_, i) => 2 + 2.8 * i), ...Array.from({ length: 9 }, (_, i) => 52.6 + 2.85 * i)]
  bays.forEach((s, i) => ROWS.forEach(([a, b], r) => { if (r || i < 14) light(E, s, 0.72, a, b) }))
  // The Walker Street side, clear of the dust stack and the lift tower.
  bays.forEach((s, i) => { const y = Y0 + s; if (y < -66.8 || (y > -31.6 && y < -21.4)) return; ROWS.forEach(([a, b], r) => { if (r || i < 12) light(W, Y1 - y, 0.72, a, b) }) })
  for (let i = 0; i < 12; i++) { const x = -12.6 + 2.4 * i; if (x > -13) ROWS.forEach(([a, b]) => light(S, x - X0, 0.66, a, b)) }
  k.box(rect(5.05, 5.75, Y0 - 0.3, Y0), GROUND, RIDGE + 0.7, 'brick')
  for (const y of [-57, -32.6, -7]) {
    // Fire walls rise through the roof.
    const c = (X0 + X1) / 2, h = 0.6, p = k.parts.white
    for (const [a, za, b, zb] of [[X0, EAVE, c, RIDGE], [c, RIDGE, X1, EAVE]]) {
      p.quad([a, y - 0.2, za], [b, y - 0.2, zb], [b, y - 0.2, zb + h], [a, y - 0.2, za + h]); p.quad([b, y + 0.2, zb], [a, y + 0.2, za], [a, y + 0.2, za + h], [b, y + 0.2, zb + h])
      p.quad([a, y - 0.2, za + h], [b, y - 0.2, zb + h], [b, y + 0.2, zb + h], [a, y + 0.2, za + h])
    }
    k.wall([X1, y - 0.2], [X1, y + 0.2]).rect('white', 0, 0.4, EAVE, EAVE + h); k.wall([X0, y + 0.2], [X0, y - 0.2]).rect('white', 0, 0.4, EAVE, EAVE + h)
  }
  for (const y of [-19.7, -33.7, -44.5, -52.7]) {
    // Buttresses, battered back to the wall at the top.
    const x = X0 - 1.9, h = 0.35, z = 14.5, b = k.parts.brick
    b.quad([x, y + h, GROUND], [x, y - h, GROUND], [x, y - h, z], [x, y + h, z]); b.quad([x, y + h, z], [x, y - h, z], [X0, y - h, z + 1.6], [X0, y + h, z + 1.6])
    b.quad([x, y - h, GROUND], [X0, y - h, GROUND], [X0, y - h, z], [x, y - h, z]); b.tri([x, y - h, z], [X0, y - h, z], [X0, y - h, z + 1.6])
    b.quad([X0, y + h, GROUND], [x, y + h, GROUND], [x, y + h, z], [X0, y + h, z]); b.tri([X0, y + h, z], [x, y + h, z], [X0, y + h, z + 1.6])
  }
  for (const w of [E, W, S]) { w.block('brick', 0, w.L, 11.25, 11.5, 0, 0.08, true); if (fine) w.rect('shade', 0, w.L, 11.13, 11.25, 0.015) }

  /** A flat-topped block with a coping. */
  const block = (r: XY[], top: number, coping = 0.25) => { ring(r, top - coping); k.parts.white.loft([at(r, top - coping), at(r, top - 0.1)]); k.roof(r, top, top - 0.35, 0.35, 'white', 0.1, 'white') }
  // The lift tower on the Walker Street side.
  const lift = rect(-20.2, -14.6, -30.5, -22.3)
  block(lift, 24.3)
  for (const y of [-28.2, -24.6]) light(k.wall([-20.2, -22.3], [-20.2, -30.5]), -22.3 - y, 0.55, 21.4, 23.3, 0.55)
  // The dust stack at the south corner: two brick shafts, the taller open at the top.
  for (const [a, b, top] of [[-23.3, -16.6, 23.4], [-16.6, -13.8, 24]]) {
    const r = rect(a, b, Y0 - 0.03, Y0 + 3.7)
    ring(r, top); k.lid(r, top, 'shade')
    for (const z of [16, 21.5]) if (fine) k.course(r, [[0, z - 0.15], [0.12, z], [0.12, z + 0.15], [0, z + 0.25]])
  }
  const arch = (w: Wall, s: number, hw: number, z0: number, z1: number, d = 0.02, m = 'shade') => {
    const n = fine ? 10 : 6, p = [[s - hw, z0], [s + hw, z0], ...Array.from({ length: n + 1 }, (_, i) => [s + hw * Math.cos((Math.PI * i) / n), z1 - hw + hw * Math.sin((Math.PI * i) / n)])]
    for (let i = 1; i < p.length - 1; i++) k.parts[m].tri(w.p(p[0][0], p[0][1], d), w.p(p[i][0], p[i][1], d), w.p(p[i + 1][0], p[i + 1][1], d))
  }
  arch(k.wall([-16.6, Y0 - 0.03], [-13.8, Y0 - 0.03]), 1.4, 0.45, 21.9, 23.2)
  for (const s of [1.05, 2.65]) arch(k.wall([-13.8, Y0], [-13.8, Y0 + 3.7]), s, 0.45, 21.9, 23.2)

  // ---- The tower
  {
    const { x, y, hx, hy, base, belt, eave, peak } = T, r = rect(x - hx, x + hx, y - hy, y + hy), p = k.parts
    ring(r, eave)
    if (fine) {
      k.course(r, [[0, base - 0.45], [0.09, base - 0.35], [0.09, base - 0.1], [0.2, base], [0.2, base + 0.3], [0, base + 0.5]])
      k.course(r, [[0, belt - 0.4], [0.1, belt - 0.3], [0.1, belt - 0.05], [0.22, belt], [0.22, belt + 0.25], [0.32, belt + 0.32], [0.32, belt + 0.6], [0, belt + 0.85]])
      for (const [z, o] of [[belt - 0.03, 0.105], [belt + 0.28, 0.225], [base - 0.05, 0.095]]) for (const w of k.ring(k.inset(r, -o))) w.rect('shade', 0, w.L, z - 0.07, z, 0.005)
      k.course(r, [[0, 29.55], [0.1, 29.6], [0.1, 29.75], [0.2, 29.8], [0.2, 29.95], [0.32, 30], [0.32, eave]])
    } else {
      k.course(r, [[0, base - 0.3], [0.2, base], [0.2, base + 0.3], [0, base + 0.5]])
      k.course(r, [[0, belt - 0.4], [0.32, belt + 0.1], [0.32, belt + 0.6], [0, belt + 0.85]])
      k.course(r, [[0, 29.4], [0.3, eave - 0.1], [0.3, eave]])
    }
    // Eaves, and the hip roof up to its short ridge.
    const o = k.inset(r, -0.95), top = peak - (eave + 0.25), l = 0.3
    k.parts.eave.loft([at(o, eave), at(o, eave + 0.25)]); k.parts.eave.cap(at(o, eave), false)
    const e = at(o, eave + 0.25), a: V3 = [x, y - l, peak], b: V3 = [x, y + l, peak]
    p.roof.tri(e[0], e[1], a); p.roof.quad(e[1], e[2], b, a); p.roof.tri(e[2], e[3], b); p.roof.quad(e[3], e[0], a, b)
    const walls = k.ring(r)
    for (const [i, w] of walls.entries()) {
      const c = w.L / 2, wide = i % 2 === 1, west = i === 3, h = wide ? hx : hy
      // A gabled dormer breaks the eaves over a window in every face.
      const gz = eave + 0.25, gp = gz + 1.2, g = 1.65, front = 1.0, run = (z: number) => -h + ((peak - z) * (h + 0.95)) / top - 0.02
      const f = [w.p(c - g, gz, front), w.p(c + g, gz, front), w.p(c, gp, front)], back = [w.p(c - g, gz, 0.9), w.p(c + g, gz, 0.9), w.p(c, gp, run(gp))]
      p.brick.tri(f[0], f[1], f[2]); p.roof.quad(f[1], back[1], back[2], f[2]); p.roof.quad(back[0], f[0], f[2], back[2])
      const v = 0.2
      for (const s of [-1, 1]) { const q = [w.p(c + s * g, gz, front + 0.03), w.p(c + s * (g - 0.35), gz, front + 0.03), w.p(c, gp - 0.28, front + 0.03), w.p(c, gp, front + 0.03)] as const; if (s < 0) p.eave.quad(...q); else p.eave.quad(q[1], q[0], q[3], q[2]) }
      w.block('eave', c - g, c + g, gz - v, gz, 0.9, front + 0.03, true)
      light(w, c, 0.52, 27.85, 29.45, 0.18)
      for (const u of wide ? [1.75, 2.7, 3.65] : [1.75, 2.6]) for (const s of [-1, 1]) w.rect('shade', c + s * u - 0.17, c + s * u + 0.17, 28.2, 29.2, 0.02)
      // The great arch: rings of brick one inside the other, on imposts.
      const zs = wide ? 23.5 : 24.25, im = 23.45, R = wide ? 3.5 : 2.65, n = fine ? 18 : 9
      const hoop = (ro: number, ri: number, m: string, d: number) => { for (let j = 0; j < n; j++) { const q = [j, j + 1].map((t) => (Math.PI * t) / n), pt = (rr: number, t: number) => w.p(c + rr * Math.cos(t), zs + rr * Math.sin(t), d); p[m].quad(pt(ri, q[0]), pt(ro, q[0]), pt(ro, q[1]), pt(ri, q[1])) }; for (const s of [-1, 1]) w.rect(m, Math.min(c + s * ri, c + s * ro), Math.max(c + s * ri, c + s * ro), belt + 0.85, zs, d) }
      const hoops = fine ? (wide ? [R, R - 0.45, R - 0.9] : [R, R - 0.42, R - 0.84]) : [R]
      for (const q of hoops) hoop(q, q - (fine ? 0.13 : 0.32), 'shade', 0.02)
      if (fine) for (const s of [-1, 1]) { const u = c + s * (R - 0.35); w.block('brick', u - 0.6, u + 0.6, im - 0.22, im, 0, 0.1, true); w.rect('shade', u - 0.6, u + 0.6, im - 0.3, im - 0.22, 0.015) }
      if (wide) {
        for (const s of [-1, 1]) { if (fine) arch(w, c + s * 1.32, 0.9, 22.2, 24.75); light(w, c + s * 1.32, 0.7, 22.25, 24.5, 0.7, 0.035) }
        const oval = (rr: number, m: string, d: number) => { const q = Array.from({ length: fine ? 16 : 8 }, (_, j, u = (2 * Math.PI * j) / (fine ? 16 : 8)) => w.p(c + rr * Math.cos(u), 25.1 + rr * Math.sin(u), d)); p[m].cap(q, true) }
        if (fine) { oval(0.75, 'shade', 0.04); oval(0.6, 'white', 0.05) }
        oval(fine ? 0.5 : 0.6, 'window', fine ? 0.065 : 0.05)
      } else { if (fine) arch(w, c, 1.3, 22.2, 24.9); light(w, c, 1.1, 22.25, 24.7, 1.1, 0.035) }
      if (west) continue
      // Below the belt: tall arched windows, three on the street and two on the sides.
      for (const u of wide ? [-2.65, 0, 2.65] : [-1.35, 1.35]) {
        // The side walls run into the mill, which hides nothing up to x = 15.6.
        const s = c + u
        if (wide) { arch(w, s, 0.95, base + 0.5, 20.3); arch(w, s, 0.82, base + 0.5, 20.17, 0.03, 'brick') }
        light(w, s, 0.56, 12.3, 15.6, 0.56, 0.045); light(w, s, 0.56, 16.7, 19.95, 0.56, 0.045)
        light(w, s, 0.7, 7.9, 10.4)
      }
    }
  }

  // ---- Annex No. 1, 1904
  const A = { x0: -18.9, x1: 21, y0: 15.6, y1: 38 }
  ring(rect(A.x0, A.x1, A.y0, A.y1), 16)
  {
    // Its low gable runs the other way, from Angier Avenue back.
    const c = (A.y0 + A.y1) / 2, o = 0.6, lo = 15.95, hi = 16.75, x0 = A.x0 - 0.3, x1 = A.x1 + o, p = k.parts.eave, t = 0.28
    for (const [ya, za, yb, zb] of [[A.y0 - o, lo, c, hi], [c, hi, A.y1 + o, lo]]) {
      k.parts.white.quad([x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb]); p.quad([x0, yb, zb - t], [x1, yb, zb - t], [x1, ya, za - t], [x0, ya, za - t])
      p.quad([x1, ya, za - t], [x1, yb, zb - t], [x1, yb, zb], [x1, ya, za]); p.quad([x0, yb, zb - t], [x0, ya, za - t], [x0, ya, za], [x0, yb, zb])
    }
    p.quad([x0, A.y0 - o, lo - t], [x1, A.y0 - o, lo - t], [x1, A.y0 - o, lo], [x0, A.y0 - o, lo]); p.quad([x1, A.y1 + o, lo - t], [x0, A.y1 + o, lo - t], [x0, A.y1 + o, lo], [x1, A.y1 + o, lo])
    k.parts.brick.tri([A.x1, A.y0, 15.9], [A.x1, A.y1, 15.9], [A.x1, c, 16.6]); k.parts.brick.tri([A.x0, A.y1, 15.9], [A.x0, A.y0, 15.9], [A.x0, c, 16.6])
    const w = k.wall([A.x1, A.y0], [A.x1, A.y1])
    for (let i = 0; i < 7; i++) { const s = 2.45 + 2.92 * i; light(w, s, 0.75, 7.9, 10.9); light(w, s, 0.75, 12.3, 15.55) }
    if (fine) for (let i = 0; i < 8; i++) w.block('brick', 0.75 + 2.92 * i, 1.2 + 2.92 * i, GROUND, 15.65, 0, 0.13)
  }
  block(rect(1.5, 9, A.y1, 40.4), 15.2)

  // ---- The round-ended annex of 1912
  {
    const n = fine ? 12 : 6, c: XY = [15.3, 83.5], q = 5, end = (133 * Math.PI) / 180
    const nose = Array.from({ length: n + 1 }, (_, i) => [c[0] + q * Math.cos((end * i) / n), c[1] + q * Math.sin((end * i) / n)] as XY)
    const r: XY[] = [[-12.1, 50.1], [20.3, 50.1], ...nose, [-5.2, 71], [-12.1, 60.5]]
    block(r, 21.5)
    const w = k.wall([20.3, 50.1], nose[0]), rows = [[8.4, 11.35], [12.45, 16.1], [17.15, 20.4]]
    for (let i = 0; i < 12; i++) {
      const s = 1.75 + 2.72 * i, gate = i > 5 && i < 9
      rows.forEach(([a, b], j) => { if (j || !gate) light(w, s, 0.75, a, b) })
      if (fine) { const foot = gate ? 12.5 : GROUND; w.block('brick', s - 1.55, s - 1.17, foot, 20.9, 0, 0.16); w.rect('shade', s - 1.17, s - 1.09, foot, 20.9, 0.015); w.rect('shade', s - 1.63, s - 1.55, foot, 20.9, 0.015) }
    }
    // The entrance: a white front with two round arches.
    const g = 20, zg = 7.2
    w.block('white', g - 3.1, g + 3.1, zg, 12.45, 0, 0.35, true)
    for (const s of [-1.22, 1.22]) { arch(w, g + s, 0.85, zg, 11.35, 0.37); if (fine) arch(w, g + s, 0.66, zg + 0.1, 11.1, 0.39, 'window') }
    if (fine) words(k.parts.shade, '804 ANGIER AVE', w, g - 1.3, g + 1.3, 11.85, 0.3, 0.37)
    // Three columns of windows round the end, then the railway side.
    for (const t of [22, 62, 102]) { const u = (t * Math.PI) / 180, m: XY = [c[0] + q * 0.995 * Math.cos(u), c[1] + q * 0.995 * Math.sin(u)], v: XY = [-Math.sin(u), Math.cos(u)], ww = k.wall([m[0] - v[0], m[1] - v[1]], [m[0] + v[0], m[1] + v[1]]); for (const [a, b] of rows) light(ww, 1, 0.5, a, b, 0.2, 0.1) }
    const side = [k.wall(nose[n], [-5.2, 71]), k.wall([-5.2, 71], [-12.1, 60.5])]
    for (const s of side) { const m = Math.round(s.L / 3.6); for (let i = 0; i < m; i++) for (const [a, b] of rows) light(s, ((i + 0.5) * s.L) / m, 0.65, a, b) }
    block(rect(-12.6, -9, 45.3, 50.1), 19.5)
    // The covered way to Annex No. 1.
    k.box(rect(-9, -5.3, A.y1, 50.1), GROUND, 10.8, 'brick', 'white')
    for (const [a, b] of [[[-5.3, A.y1], [-5.3, 50.1]], [[-9, 45.3], [-9, A.y1]]] as [XY, XY][]) { const v = k.wall(a, b); v.rect('window', 0.4, v.L - 0.4, 7.6, 10.3, 0.03) }
  }

  // ---- Annex No. 2, 1906, cut to the curve of a siding
  {
    const r: XY[] = [[-50.5, -10.3], [-24, -10.3], [-24, 37], [-37.5, 37], [-46.3, 14.5]], eave = 22, ridge = 23, xr = -34
    // Roof planes from the eaves up to a ridge parallel to the main mill.
    const o = k.inset(r, -0.6), z = (x: number) => ridge - (Math.abs(x - xr) * (ridge - eave)) / 14, s: XY[] = [[xr, o[0][1]], o[1], o[2], [xr, o[2][1]]], w: XY[] = [o[0], [xr, o[0][1]], [xr, o[2][1]], o[3], o[4]]
    k.parts.brick.loft([at(r, GROUND), r.map(([x, y]) => [x, y, Math.min(eave - 0.05, z(x) - 0.1)] as V3)])
    const up = (q: XY[], dz = 0) => q.map(([x, y]) => [x, y, z(x) + dz] as V3)
    for (const q of [s, w]) { k.parts.white.cap(up(q), true); k.parts.eave.cap(up(q, -0.28), false) }
    const rim: XY[] = [o[0], [xr, o[0][1]], o[1], o[2], [xr, o[2][1]], o[3], o[4]]
    k.parts.eave.loft([up(rim, -0.28), up(rim)])
    for (const [y, a, b] of [[r[0][1], -50.5, -24], [37, -24, -37.5]]) k.parts.brick.tri([a, y, Math.min(eave - 0.05, z(a) - 0.1)], [b, y, Math.min(eave - 0.05, z(b) - 0.1)], [xr, y, ridge - 0.1])
    const rows = [[7.9, 11.3], [12.9, 16.5], [17.9, 21.4]], set = (a: XY, b: XY, n: number) => { const v = k.wall(a, b); for (let i = 0; i < n; i++) for (const [lo, hi] of rows) light(v, ((i + 0.5) * v.L) / n, 0.72, lo, hi) }
    set(r[0], r[1], 9); set(r[1], [-24, 7], 6); set([-24, 17], r[2], 7); set(r[2], r[3], 4); set(r[3], r[4], 8); set(r[4], r[0], 8)
    for (const [a, b] of [[r[0], r[1]], [r[3], r[4]], [r[4], r[0]]]) { const v = k.wall(a, b); v.block('brick', 0, v.L, 11.9, 12.1, 0, 0.08, true) }
  }

  // ---- The glazed hall between the mill and its annexes
  k.box(rect(X0, -4.3, Y1, A.y0), GROUND, 11.8, 'brick', 'roof')
  k.wall([-4.3, Y1], [-4.3, A.y0]).rect('window', 0.7, 8.2, 7, 11.2, 0.03)
  k.box(rect(-24, X0, 7, 17), GROUND, 12.4, 'brick', 'white')
  if (fine) {
    for (const x of [-13.5, -10.5, -7.5]) k.box(rect(x - 0.9, x + 0.9, 12.4, 14.4), 11.8, 12.1, 'window')
    for (const x of [1.8, 5.3]) k.box(rect(x - 1.2, x + 1.2, -24.6, -23.2), 20.9, 21.9, 'white')
  }

  for (const q of Object.values(k.parts)) for (let i = 1; i < q.pos.length; i += 3) q.pos[i] -= GROUND
  return k.write('Durham Hosiery Mill No. 1', `dur-hosiery-mill${fine ? '.detail' : ''}.glb`, 0, 0)
}

if (import.meta.main) { await build(false); await build(true) }
