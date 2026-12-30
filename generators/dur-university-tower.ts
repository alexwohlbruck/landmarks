/**
 * University Tower ("the Pickle"), 3100 Tower Boulevard, Durham, North
 * Carolina: a 17-storey office tower in green mirror glass, 1986, by Durwood
 * Pickle for the Texas developer Tommy F. Stone. Original procedural
 * geometry, CC0-1.0.
 *
 *   bun generators/dur-university-tower.ts
 *
 * The plan is an octagon, the same on all four sides: four wide fronts, each
 * under a glass gable with a bay standing out of it, and four narrow corners
 * where dark glass is set back behind the green. Two crossed gable roofs of
 * striped metal rise to a needle. One quarter is built and turned four times.
 * x and y are metres along the fronts, z is up from the lowest ground.
 *
 * PLAN: OSM way/142488161 (fronts 20 m, corners 9.5 m, 33.4 m across; bearing
 *   15.77), which agrees to 1% with the proportions in photo 3 and with four
 *   years of NC OneMap orthophotos.
 * HEIGHTS (no lidar covers Durham):
 *   published: 356 ft / 108.5 m to the tip, 17 floors (CTBUH, Wikipedia).
 *   measured: the parts between the foot of the glass and the tip, by a joint
 *     camera fit of photos 1, 3 and 5 (2-2.5 px in 1920): tip 96.5 m above the
 *     foot of the glass, roof centre 76.4, gables 68.6, eaves 58.0, dark beam
 *     54.4; floors 3.82 m. Errors about 0.5 m between neighbours.
 *   The foot of the glass is then 12 m above the ground. Terrain at things
 *     of known place in photos 5 and 1 gives 11.4 and 9.8 (+/- 2.5). The lean
 *     of the tower in the aerials gives 5 +/- 2, which photo 2 contradicts
 *     (at least 5.3 m of base shows there above the trees).
 * ESTIMATED: the ground storeys below the two white bands. Trees hide them in
 *   every open photo, so they are plain dark glass between white piers, with
 *   no doors: the walks in the aerials lead to the east and west fronts, but
 *   nothing open shows an entrance.
 * COLOUR: the glass mirrors the sky. Its own green is from the overcast
 *   photos 2, 4, 6 and 7; above the eaves the panes are paler and greyer.
 * METAL: none. The roof is painted or coated sheet and shows no shine.
 * SIGN: none on the building in any photo from 2005 to April 2023.
 * NIGHT: no open night photo. Office glass glows, the crown's glass stays dark; the red beads are the
 *   obstruction lights seen lit in photo 5.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Ildar Sagdejev (Specious), CC BY-SA 4.0:
 *     1 2008-08-11_University_Tower_across_Durham-Chapel_Hill_Blvd.jpg (front)
 *     3 2008-08-11_University_Tower_from_US_15-501_Bypass_offramp.jpg (corner)
 *   Ildar Sagdejev (Specious), CC BY-SA 3.0: 2 2008-06-23_University_Tower.jpg
 *   Discover Durham, CC BY 4.0: 5 ICON092_University_Tower_DiscoverDurham.jpg
 *   DiscoA340, CC BY-SA 4.0: 4 University_Tower,_Durham_(April_2023).jpg,
 *     6 University_Tower,_Durham_(April_2023)_2.jpg
 *   Atlpedia, CC BY-SA 3.0: 7 Durham's_University_Tower.jpg
 * Aerials: NC OneMap, terms: free and unrestricted use.
 */
import { type MaterialSpec, type V3 } from './mesh'
import { PALETTE, finish, windowVariant } from './palette'
import { Kit, type XY } from './dur-hill-building'

/** Half the length of a front, and its distance from the middle. */
const A = 10, B = 16.68
/** The bay: half its width at the wall and at its face, and how far it stands out. */
const BAY = 6.1, FRONT = 4.75, OUT = 1.35, NOTCH = 0.75
/** How far the corners' dark glass is set back, measured along the fronts. */
const SET = 1.45
const FOOT = 12, BEAM = 66.4, SHOULDER = 69.45, EAVE = 70, GABLE = 80.6, TOP = 88.4, TIP = 108.5
const FLOOR = 3.82, ROW = FLOOR / 2
/** Fall of the roof along a ridge, and across it. */
const ALONG = (TOP - GABLE) / B, ACROSS = (TOP - EAVE - ALONG * B) / A
/** Where a valley meets the eaves. */
const VALLEY = (TOP - EAVE) / (ALONG + ACROSS)

function build(detail: boolean) {
  const swatches: Record<string, MaterialSpec> = {
    window: { name: 'window', color: 0x7db1ac, roughness: 0.3 },
    pale: { ...PALETTE.glass, color: 0xb4c4c8 },
    dark: windowVariant(2, 0x575c68),
    // The sloping glass over the bay, which mirrors the bright sky overhead.
    chevron: { ...PALETTE.glass, name: 'glass-2', color: 0xdbe4e6 },
    white: finish('painted-metal', 0xe9ebea),
    grey: finish('roof-stripe', 0xbcc3c4),
    ...(detail ? { frame: finish('glazing-bar', 0x4d6f6d), louvre: finish('louvre', 0x54585c), red: finish('neon-red', 0xd8443a) } : {}),
  }
  const k = new Kit(swatches, 'white', detail)
  for (let q = 0; q < 4; q++) {
    const c = [1, 0, -1, 0][q], s = [0, 1, 0, -1][q]
    const T = (x: number, y: number): XY => [x * c - y * s, x * s + y * c]
    const V = (x: number, y: number, z: number): V3 => [...T(x, y), z]
    const poly = (m: string, ...p: V3[]) => { for (let i = 1; i < p.length - 1; i++) k.parts[m].tri(p[0], p[i], p[i + 1]) }
    // Seen from outside, a front at +y runs from +x to -x.
    const wall = (x0: number, y0: number, x1: number, y1: number) => k.wall(T(x0, y0), T(x1, y1))

    // ---- The front: flat glass each side of the bay, the gable behind it.
    const F = B + OUT
    const line: [number, number][] = [[A, B], [BAY, B], [FRONT, F], [NOTCH, F], [0, F - NOTCH], [-NOTCH, F], [-FRONT, F], [-BAY, B], [-A, B]]
    line.slice(0, -1).forEach(([x, y], i) => {
      const w = wall(x, y, ...line[i + 1]), top = i === 0 || i === 7 ? BEAM + 0.2 : SHOULDER
      w.rect('window', 0, w.L, FOOT, top)
      if (!detail) return
      for (let z = BEAM + 0.2 - ROW; z > FOOT + 0.5; z -= ROW) w.rect('frame', 0, w.L, z - 0.06, z + 0.06, 0.05)
      if (top === SHOULDER) w.rect('frame', 0, w.L, BEAM + 0.14, BEAM + 0.26, 0.05)
      w.rect('frame', 0, 0.09, FOOT, top, 0.05)
      const n = Math.round(w.L / 1.5)
      for (let j = 1; j < n; j++) w.rect('frame', w.L * j / n - 0.05, w.L * j / n + 0.05, FOOT, top, 0.05)
    })
    // Pale glass from the shoulders up to the gable, round the bay's roof.
    const peak = SHOULDER + BAY, crest = SHOULDER + FRONT
    for (const g of [1, -1]) {
      const p: V3[] = [V(g * A, B, BEAM + 0.2), V(g * BAY, B, BEAM + 0.2), V(g * BAY, B, SHOULDER), V(0, B, peak), V(0, B, GABLE), V(g * A, B, EAVE)]
      const pick = (...i: number[]) => poly('pale', ...(g > 0 ? i : i.reverse()).map((j) => p[j]))
      pick(0, 1, 2, 5); pick(5, 2, 3, 4)
      // The bay's glass roof, at 45 degrees, and the small lid on its notch.
      const r: V3[] = [V(g * BAY, B, SHOULDER), V(g * FRONT, F, SHOULDER), V(0, F, crest), V(0, B, peak)]
      poly('chevron', ...(g > 0 ? r : r.reverse()))
    }
    poly('pale', V(FRONT, F, SHOULDER), V(-FRONT, F, SHOULDER), V(0, F, crest))
    poly('white', V(0, F - NOTCH, SHOULDER), V(-NOTCH, F, SHOULDER), V(NOTCH, F, SHOULDER))
    if (detail) {
      // Glazing bars on the pale glass, cut to the slopes.
      const bar = (y: number, x0: number, x1: number, z0: number, z1: number) => { if (x0 - x1 > 0.08 && z1 - z0 > 0.08) poly('frame', V(x0, y, z0), V(x1, y, z0), V(x1, y, z1), V(x0, y, z1)) }
      const wide = (z: number) => z < EAVE ? A : A * (GABLE - z) / (GABLE - EAVE)
      for (let i = 0; i < 8; i++) {
        const z = BEAM + 0.2 + ROW * i, inner = z < SHOULDER ? BAY : Math.max(0, peak - z), x = wide(z + 0.06)
        if (i === 0) { for (const g of [1, -1]) bar(B + 0.04, g > 0 ? A : -BAY, g > 0 ? BAY : -A, z - 0.12, z + 0.12); continue }
        if (inner > 0) { bar(B + 0.05, x, inner + 0.06, z - 0.05, z + 0.05); bar(B + 0.05, -inner - 0.06, -x, z - 0.05, z + 0.05) } else bar(B + 0.05, x, -x, z - 0.05, z + 0.05)
        const front = crest - z - 0.05
        if (z > SHOULDER && front > 0.3) bar(F + 0.05, front, -front, z - 0.05, z + 0.05)
      }
      for (let i = -6; i <= 6; i++) {
        const x = i * 1.5, a = Math.abs(x) + 0.05, z1 = Math.min(EAVE + (A - a) * (GABLE - EAVE) / A, GABLE)
        bar(B + 0.05, x + 0.05, x - 0.05, a < BAY ? peak - a + 0.1 : BEAM + 0.2, z1)
        if (a < FRONT) bar(F + 0.05, x + 0.05, x - 0.05, SHOULDER, crest - a)
      }
    }

    // ---- The corner on the left of the front, between it and the next one:
    // a flush beam of dark glass, and below it the glass set back.
    const beam = wall(B, A, A, B)
    beam.rect('dark', 0, beam.L, BEAM, EAVE)
    const back = wall(B - SET, A, A, B - SET)
    back.rect('dark', 0, back.L, FOOT, BEAM)
    wall(B, A, B - SET, A).rect('window', 0, SET, FOOT, BEAM); wall(A, B - SET, A, B).rect('window', 0, SET, FOOT, BEAM)
    poly('dark', V(B, A, BEAM), V(B - SET, A, BEAM), V(A, B - SET, BEAM), V(A, B, BEAM))
    // The pale double line at each floor.
    if (detail) {
      for (let z = 64.8; z > FOOT + 1; z -= FLOOR) { back.rect('white', 0, back.L, z - 0.1, z + 0.1, 0.04); if (z - 2.9 > FOOT) back.rect('white', 0, back.L, z - 3, z - 2.8, 0.04) }
      for (let j = 1; j < 5; j++) back.rect('frame', back.L * j / 5 - 0.05, back.L * j / 5 + 0.05, FOOT, BEAM, 0.05)
      beam.rect('frame', 0, beam.L, BEAM + 1.86, BEAM + 1.96, 0.05)
      for (let j = 0; j <= 6; j++) { const t = Math.min(beam.L - 0.09, beam.L * j / 6); beam.rect('frame', t, t + 0.09, BEAM, EAVE, 0.05) }
    } else for (let z = 61; z > FOOT + 2; z -= FLOOR * 2) back.rect('white', 0, back.L, z - 0.3, z + 0.3, 0.05)

    // ---- The roof over that corner: two slopes meeting in a valley, and a
    // flat gutter where they reach the eaves.
    const over = 0.45, lift = 0.25, e = B + over
    const roofZ = (across: number, along: number) => TOP + lift - ALONG * along - ACROSS * across
    const edge = (y: number) => y <= VALLEY ? y : VALLEY + (A - VALLEY) * (y - VALLEY) / (e - VALLEY)
    const pairs = detail ? 14 : 5, step = e / (pairs * 2)
    for (let i = 0; i < pairs * 2; i++) {
      const cuts = [i * step, ...(VALLEY > i * step && VALLEY < (i + 1) * step ? [VALLEY] : []), (i + 1) * step]
      for (let j = 0; j < cuts.length - 1; j++) {
        const [y0, y1] = [cuts[j], cuts[j + 1]], m = i % 2 ? 'white' : 'grey'
        const p: [number, number][] = [[0, y0], [edge(y0), y0], [edge(y1), y1], [0, y1]]
        const on = y0 < 1e-6 ? p.slice(1) : p
        poly(m, ...on.map(([x, y]) => V(x, y, roofZ(x, y))))
        poly(m, ...on.map(([x, y]) => V(y, x, roofZ(x, y))).reverse())
      }
    }
    const v = V(VALLEY, VALLEY, EAVE + lift), a0 = V(A, e, roofZ(A, e)), b0 = V(e, A, roofZ(A, e))
    poly('white', v, b0, a0)
    // The edges: a metal band down each rake and along the eaves.
    const h = 0.7, dn = (p: V3, d = h): V3 => [p[0], p[1], p[2] - d]
    const band = (p: V3, r: V3) => poly('white', dn(p), dn(r), r, p)
    band(b0, a0)
    const g1 = V(0, e, roofZ(0, e)), g2 = V(e, 0, roofZ(0, e))
    band(a0, g1); band(g2, b0)
    poly('white', dn(g1), dn(a0), V(A, B, EAVE + lift - h), V(0, B, GABLE + lift - h))
    poly('white', dn(b0), dn(g2), V(B, 0, GABLE + lift - h), V(B, A, EAVE + lift - h))
    poly('white', dn(a0), dn(b0), V(B, A, EAVE + lift - h), V(A, B, EAVE + lift - h))
    if (detail) {
      // Louvred openings in a ring round the needle.
      for (const [y0, y1, x0, x1] of [[3.9, 4.7, 0.5, 3.6], [2.3, 2.9, 0.5, 1.9]]) {
        const p: [number, number][] = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]]
        poly('louvre', ...p.map(([x, y]) => V(x, y, roofZ(x, y) + 0.05))); poly('louvre', ...p.map(([x, y]) => V(y, x, roofZ(x, y) + 0.05)).reverse())
      }
      // Phone aerials stand on the gutter.
      for (const t of [-1.6, 0.1, 1.5]) { const x = 12.7 - t, y = 12.7 + t; k.box([T(x - 0.14, y - 0.14), T(x + 0.14, y - 0.14), T(x + 0.14, y + 0.14), T(x - 0.14, y + 0.14)], EAVE + lift, EAVE + 2.3, 'white') }
    }

    // ---- The foot: two white bands with dark glass between, over tall
    // ground storeys of dark glass and white piers.
    const plan = (o: number): [number, number][] => { const t = o * Math.SQRT2 - o; return [[B + o, A + t], [A + t, B + o], [BAY + t, B + o], [FRONT + t, F + o], [-FRONT - t, F + o], [-BAY - t, B + o], [-A - t, B + o]] }
    // The ground storeys' wall, set back under the ledges.
    const g = B - 0.9, t = A - 0.37
    const ledge = (o: number, z0: number, z1: number) => {
      const p = plan(o)
      for (let i = 0; i < p.length - 1; i++) {
        const w = wall(...p[i], ...p[i + 1]); w.rect('white', 0, w.L, z0, z1)
      }
      for (const [z, up] of [[z1, true], [z0, false]] as const) {
        const i: [number, number][] = up ? plan(z === FOOT ? -0.02 : -0.32) : [[g, t], [t, g], [BAY, g], [FRONT, g], [-FRONT, g], [-BAY, g], [-t, g]]
        for (let j = 0; j < p.length - 1; j++) { const r = [V(...p[j], z), V(...p[j + 1], z), V(...i[j + 1], z), V(...i[j], z)]; poly('white', ...(up ? r : r.reverse())) }
      }
    }
    ledge(0.5, FOOT - 0.7, FOOT); ledge(0.5, FOOT - 2.1, FOOT - 1.6)
    // The corners' set-back glass and the notch each leave a floor behind.
    poly('white', V(0, F - NOTCH, FOOT), V(NOTCH, F, FOOT), V(-NOTCH, F, FOOT))
    poly('white', V(B, A, FOOT), V(A, B, FOOT), V(A, B - SET, FOOT), V(B - SET, A, FOOT))
    const strip = plan(-0.3)
    for (let i = 0; i < strip.length - 1; i++) { const w = wall(...strip[i], ...strip[i + 1]); w.rect('dark', 0, w.L, FOOT - 1.6, FOOT - 0.7) }
    const c0 = wall(g, t, t, g), f0 = wall(t, g, -t, g)
    c0.rect('dark', 0, c0.L, 0, FOOT - 2.1); f0.rect('dark', 0, f0.L, 0, FOOT - 2.1)
    const at = [0, 5.2, f0.L - 5.2, f0.L]
    for (const x of at) f0.block('white', Math.max(0, x - 0.5), Math.min(f0.L, x + 0.5), 0, FOOT - 2.1, 0, 0.9)
    for (const x of [0, c0.L]) c0.block('white', Math.max(0, x - 0.5), Math.min(c0.L, x + 0.5), 0, FOOT - 2.1, 0, 0.9)
    if (detail) for (const w of [c0, f0]) {
      for (let j = 1; j < Math.round(w.L / 1.6); j++) w.rect('frame', w.L * j / Math.round(w.L / 1.6) - 0.05, w.L * j / Math.round(w.L / 1.6) + 0.05, 0, FOOT - 2.1, 0.05)
      w.rect('frame', 0, w.L, 5, 5.15, 0.05)
    }
  }

  // ---- The needle: four sides facing the corners, 1.36 m wide at the roof.
  const ring = (r: number, z: number): V3[] => [[r, 0, z], [0, r, z], [-r, 0, z], [0, -r, z]]
  k.parts.white.loft([ring(1, TOP - 0.6), ring(0.14, TIP)]); k.parts.white.cap(ring(0.14, TIP), true)
  if (detail) {
    const beads: [number, number][] = [[0.75, 0], [-0.75, 0]]
    k.box([[-1, -0.05], [1, -0.05], [1, 0.05], [-1, 0.05]], TIP - 1.7, TIP - 1.58, 'louvre', 'louvre', true)
    for (const [x, y] of beads) { k.box([[x - 0.16, y - 0.16], [x + 0.16, y - 0.16], [x + 0.16, y + 0.16], [x - 0.16, y + 0.16]], 100.6, 101.05, 'red', 'red', true) }
    k.box([[-0.8, -0.05], [0.8, -0.05], [0.8, 0.05], [-0.8, 0.05]], 100.45, 100.6, 'louvre', 'louvre', true)
  }
  return k
}

for (const detail of [false, true]) await build(detail).write('University Tower', `dur-university-tower${detail ? '.detail' : ''}.glb`, 0, 0)
