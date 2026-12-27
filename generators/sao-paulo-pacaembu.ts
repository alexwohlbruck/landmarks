/**
 * Estádio do Pacaembu, Estádio Municipal Paulo Machado de Carvalho (São
 * Paulo; Escritório Técnico Ramos de Azevedo, Severo & Villares, opened 27
 * April 1940; since 2024 Mercado Livre Arena Pacaembu) — procedural,
 * CC0-1.0, no textures.  bun generators/sao-paulo-pacaembu.ts
 *
 * Writes two levels of detail in the same frame: models/sao-paulo-pacaembu.glb
 * (low) and models/sao-paulo-pacaembu.detail.glb (from zoom 16: stepped seats,
 * the gallery's piers at 4.5 m and its parapet, a facade bay per round
 * window (52 across the front), the lamp racks' rails, the flag masts, a
 * rail on posts along the pitch wall).
 *
 * Map frame: x east, y north, z up, metres, bearing 359 (the horseshoe's
 * arms, OSM grandstand way/420948329, run at 179). Anchor -46.6653,
 * -23.5478, the point the OSM was read about; the horseshoe's curve is to
 * the north (y 11-46) on Praça Charles Miller, its arms run south to
 * y -182..-189.
 *
 * Identity, in order: the horseshoe of open concrete stands sunk in the
 * Pacaembu valley, closed to the north and open to the south (OSM; ebert,
 * aerial from the north); the Art Deco facade on the curve, facing the
 * praça (ebert, gawiga: tall pale pilasters, glazing between); the
 * colonnade along the rim of the north curve and its two flag pylons
 * (peel030); the plain concrete band of concourse buildings round the back
 * of the arms (OSM building=stadium way/376316140).
 *
 * Plan, from OSM in this frame (fitted by hand): the stands follow a path
 * along the horseshoe, the arms straight and the curve an ellipse about
 * (4.5, -35): seat front half-axes 53.3 x 46.3 (x -48 / 58.5 on the arms,
 * y 11 at the north apex), back of the seats 79 x 76 (x -74 / 84, y 41),
 * the outer band to 87.5 x 81.2 (x -82 / 93, y 46). The west entrance wing
 * (x -106..-82, y -92..-74) is part of the same OSM way.
 *
 * Heights: ESTIMATED. The seats rise from 1.5 m to 16 m (peel030 shows the
 * north curve's stand about 40 rows deep under the colonnade); the band
 * behind the arms and the back of the north stand 17 m above the field;
 * the facade 17 m, level with the stand's back, with the rim gallery
 * standing on it as its top storey, and its central portico 22.5 m
 * (soldon7, shimoto, hansen10: openings, round windows and plain wall,
 * then the gallery; the portico's top just over the gallery's); the
 * colonnade 4 m over the rim; the flag pylons to 35 m with masts to 40 m
 * in the detail model (soldon7: about twice the facade's height). OSM's heights (8.46 m for the band, 3.03 m for
 * the grandstand) are measured from the slopes round it, not the field.
 *
 * Elevation 0: the field lies at the bottom of the valley, about level with
 * Praça Charles Miller (ebert, gawiga: the facade stands on the praça and
 * the field shows behind it at the same level); the map's terrain
 * (Mapterhorn z12) reads the field and the praça within 2 m of each other
 * and the hillsides 15-40 m up to the west and east, so the arms' outer
 * walls sink into the hills, as the real stands are cut into them.
 *
 * Colours: the 1940 facade is pale render (ebert, gawiga); the seats in
 * the green, yellow and orange sectors of the latest open photos (2017;
 * the 2020-24 renovation may have changed them), pulled to the palette's
 * lightness; the glazing dark.
 *
 * terrain.ts check (z12): 2,200 of 24,700 m² of tops under the drawn
 * terrain, deepest 6.4 m, at the south ends of the arms and along the
 * arms' outer band, where the coarse terrain climbs the valley sides.
 * Kept true to the photos.
 *
 * Evidence (all EVIDENCE):
 *  - OSM: building=stadium way/376316140, grandstand way/420948329,
 *    leisure=stadium way/666148829 (Q655175), Museu do Futebol
 *    node/1770102280 under the north stands, Praça Charles Miller
 *    way/146401578.
 *  - Photos:
 *    - ebert: Carlos Ebert, "Pacaembu stadium" (Flickr 8705442229),
 *      CC BY 2.0: aerial from the north over the praça (2013, with the
 *      Tobogã still closing the south end).
 *      https://www.flickr.com/photos/42042512@N00/8705442229
 *    - peel012, peel030: Mike Peel, "Estádio do Pacaembu, Sao Paulo 2017
 *      012.jpg" and "030.jpg", CC BY-SA 4.0: the south end and the north
 *      curve with its colonnade and flag pylons.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Pacaembu,_Sao_Paulo_2017_030.jpg
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Pacaembu,_Sao_Paulo_2017_012.jpg
 *    - soldon1, soldon3, soldon9: Rodrigo Soldon, "Estádio do Pacaembu 1.jpg",
 *      "3.jpg" and "9.jpg", CC BY 2.0: the facade with its round windows
 *      and portico; the seat sectors, the rim gallery and the floodlight
 *      towers; the covered tribune on the west arm.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Pacaembu_1.jpg
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Pacaembu_3.jpg
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Pacaembu_9.jpg
 *    - hansen10: Eugenio Hansen, OFS, "Estádio do Pacaembu 10.jpg",
 *      CC BY-SA 4.0: the pilasters and a round window close up.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Pacaembu_10.jpg
 *    - peel040, peel011: Mike Peel, "Estádio do Pacaembu, Sao Paulo 2017
 *      040.jpg" and "011.jpg", CC BY-SA 4.0: a floodlight tower's lamp
 *      rack; the radio cabins under the tribune roof.
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Pacaembu,_Sao_Paulo_2017_040.jpg
 *      https://commons.wikimedia.org/wiki/File:Est%C3%A1dio_do_Pacaembu,_Sao_Paulo_2017_011.jpg
 *    - gawiga: Gawiga, "View from outside the Pacaembu Stadium.jpg",
 *      CC BY-SA 4.0: the praça from between the facade's pilasters.
 *      https://commons.wikimedia.org/wiki/File:View_from_outside_the_Pacaembu_Stadium.jpg
 *  - No lidar, NAIP or commercial imagery.
 *
 * Added in the rework: the seats in their painted sectors as the 2017
 * photos show them (soldon3, soldon9, peel030: the east arm orange, the
 * curve yellow on its east half and green on its west half, the west arm
 * yellow); the rim gallery's piers, lintel and roof right round the
 * horseshoe (soldon3, soldon9); six floodlight towers on the hillsides
 * behind the arms, with their lamp racks (soldon3, soldon9, peel040); the
 * covered tribune on the west arm with the press block's windows (soldon9,
 * peel011); the facade's pilasters standing proud, the round windows over
 * the wings' openings, the portico's deep entrance and the cornice
 * (soldon1, hansen10).
 *
 * Rework 3 (the detail bar): the facade raised from 12 m to 17 m so the rim
 * gallery reads as its top storey, as every front photo shows (soldon1,
 * soldon7, shimoto, hansen10), with no sloping roof terrace between; the
 * portico raised to a block 22.5 m high; the openings 8 m tall under a
 * band of larger round windows at 11.6 m; the two flag pylons moved from
 * the rim over the curve to the facade, flanking the portico from the
 * ground up (soldon1, hansen10: they stand on the portico's edges; peel030
 * shows them rising behind the gallery); the horseshoe sampled more finely.
 * Added photos: soldon7, soldon5 (Rodrigo Soldon, "Estádio do Pacaembu 7.jpg"
 * and "5.jpg", CC BY 2.0: the facade from the praça; the east arm and its
 * floodlight towers) and shimoto (joao batista Shimoto, "Estadio Municipal
 * do Pacaembú. - panoramio.jpg", CC BY-SA 3.0: the whole front).
 *
 * Not modelled: the building that replaced the Tobogã at the south end in
 * the 2020-24 renovation. OSM doesn't map it and no open photo of it was
 * found (Commons and Openverse searched again for this rework), so the
 * south end is left open, as the 1940 horseshoe was. Also simplified: the
 * blue seats under the tribune are yellow (six materials); the colours may
 * have changed in the renovation; the facade's relief lettering, the
 * stairs, the players' tunnel and the scoreboard are left out; the
 * towers' positions are spaced evenly along the arms by eye. Doubts:
 * every height (the towers' 46 m from the photos); the south end; the
 * west entrance wing's 30 m, which rests on the map's coarse terrain for
 * the hillside street's level.
 */
import { Part, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish, PALETTE, FLOODLIGHT } from './palette'
import { face, strip, nrm3, rayHit, vadd, vmul } from './seoul-world-cup-stadium'
import { beam, obox, rakeProfile } from './sao-paulo-morumbis'

const CX = 4.5, CY = -35, Y_END = -182
/** Radii (x, y) of the curve and the arms' offsets, at fraction f across the section (0 seat front .. 1 seat back .. BAND outer). */
const RX = (f: number) => 53.3 + (79 - 53.3) * f
const RY = (f: number) => 46.3 + (76 - 46.3) * f
const BAND_F = (87.5 - 53.3) / (79 - 53.3) // the band's outer face, in the same f

/**
 * A point on the horseshoe: s runs 0..1 along the east arm (from its south
 * end north), round the curve, and down the west arm; f across it.
 */
function H(s: number, f: number, z: number): V3 {
  const armLen = CY - Y_END, curveLen = Math.PI * 60, total = 2 * armLen + curveLen
  const u = s * total
  const rx = RX(f), ry = RY(f)
  if (u <= armLen) return [CX + rx, Y_END + u, z]
  if (u >= armLen + curveLen) return [CX - rx, CY - (u - armLen - curveLen), z]
  const t = ((u - armLen) / curveLen) * Math.PI
  return [CX + rx * Math.cos(t), CY + ry * Math.sin(t), z]
}
/** Outward horizontal normal at s. */
function Hn(s: number): V3 {
  const a = H(s - 1e-4, 0.5, 0), b = H(s + 1e-4, 0.5, 0)
  return nrm3([b[1] - a[1], -(b[0] - a[0]), 0])
}

type Lod = { detail: boolean }
const LOW: Lod = { detail: false }
const DETAIL: Lod = { detail: true }

export function build(L: Lod) {
  const D = L.detail
  const concrete = new Part(), render = new Part(), dark = new Part(), lamp = new Part(), green = new Part(), yellow = new Part(), orange = new Part()
  const armN = D ? 16 : 10, curveN = D ? 56 : 40
  const armLen = CY - Y_END, curveLen = Math.PI * 60, total = 2 * armLen + curveLen
  const c0 = armLen / total, c1 = (armLen + curveLen) / total
  const ss = [
    ...Array.from({ length: armN }, (_, i) => (i / armN) * c0),
    ...Array.from({ length: curveN }, (_, i) => c0 + (i / curveN) * (c1 - c0)),
    ...Array.from({ length: armN + 1 }, (_, i) => c1 + (i / armN) * (1 - c1)),
  ]
  const row = (f: number, z: number, xs = ss) => xs.map((s) => H(s, f, z))
  /** Outward hint: across the arms below the curve's centre, radial about it above. */
  const OUT = (q: V3): V3 => (q[1] < CY ? [Math.sign(q[0] - CX), 0, 0] : nrm3([(q[0] - CX) / RX(0.5) ** 2, (q[1] - CY) / RY(0.5) ** 2, 0]))
  const IN = (q: V3): V3 => { const o = OUT(q); return [-o[0], -o[1], 0] }

  // --- Pitch wall and the rake of seats, in its painted sectors (soldon3, soldon9, peel030; 2017): the east
  // arm orange, the curve yellow on its east half and green on its west half, the west arm yellow.
  strip(dark, row(0, 0), row(0, 1.5), IN, false, true)
  const sectors: Array<[number, number, Part]> = [[0, c0, orange], [c0, (c0 + c1) / 2, yellow], [(c0 + c1) / 2, c1, green], [c1, 1, yellow]]
  const prof = rakeProfile(0, 1.5, 1, 16, D ? 20 : 0) // (f, z): f across the section
  for (const [sa, sb, part] of sectors) {
    const xs = ss.filter((x) => x >= sa - 1e-9 && x <= sb + 1e-9)
    if (xs[xs.length - 1] < sb - 1e-9) xs.push(sb)
    for (let i = 0; i < prof.length - 1; i++) {
      const riser = prof[i + 1][0] - prof[i][0] < 1e-6
      strip(part, row(prof[i][0], prof[i][1], xs), row(prof[i + 1][0], prof[i + 1][1], xs), riser ? IN : (q) => { const v = IN(q); return [v[0] * 0.5, v[1] * 0.5, 1] }, false, riser)
    }
  }
  // --- Stairways down the rake every 12 m or so (peel030, soldon3: pale stairs between the seat blocks).
  {
    const nA = Math.round(total / 12), dS = 0.6 / total
    for (let k = 1; k < nA; k++) {
      const sk = k / nA
      const q = (s: number, f: number) => { const p = H(s, f, 1.5 + (16 - 1.5) * f); return [p[0], p[1], p[2] + (D ? 0.85 : 0.1)] as V3 }
      face(concrete, [q(sk - dS, 0.03), q(sk + dS, 0.03), q(sk + dS, 0.97), q(sk - dS, 0.97)], [0, 0, 1])
    }
  }

  // --- The band: a flat-roofed concourse building behind the arms, its walls to the field's level.
  strip(concrete, row(1, 16), row(1, 17), IN, false, true)
  const armRow = (f: number, z: number, east: boolean) => ss.filter((x) => (east ? x <= c0 + 1e-6 : x >= c1 - 1e-6)).map((x) => H(x, f, z))
  for (const east of [true, false]) {
    strip(concrete, armRow(1, 17, east), armRow(BAND_F, 17, east), () => [0, 0, 1], false, true)
    strip(concrete, armRow(BAND_F, 0, east), armRow(BAND_F, 17, east), OUT, false, true)
  }
  // the arms' south ends: walls closing the stands' section
  for (const s of [0, 1]) {
    const pr: Array<[number, number]> = [[0, 0], [0, 1.5], [1, 16], [1, 17], [BAND_F, 17], [BAND_F, 0]]
    face(concrete, pr.map(([f, z]) => H(s, f, z)), [0, -1, 0])
  }

  // --- The facade building on Praça Charles Miller (ebert, soldon1, hansen10): between the curved back of the
  // north stand and the OSM front (a segmental arc between two short straight wings at y 17). Tall pale
  // pilasters with dark glazing between them; on the wings a band of round windows over the openings; the
  // central portico taller, its six piers framing a deep dark entrance; a cornice along the top.
  const FRONT: Array<[number, number]> = [[93, -60], [93, 17.1], [76.5, 17.2], [66.2, 21.4], [57.1, 29.2], [49.6, 34.2], [41.6, 38.3],
    [33.3, 41.7], [24.6, 44.1], [15.8, 45.6], [6.8, 46.2], [-2.2, 45.8], [-11.1, 44.6], [-19.8, 42.4], [-28.2, 39.3], [-36.3, 35.3],
    [-43.9, 30.6], [-51.0, 25.0], [-55.0, 21.4], [-65.9, 17.1], [-82.2, 17.1], [-82.2, -60]]
  const fm = D ? 52 : 34
  const fts = Array.from({ length: fm + 1 }, (_, i) => (i / fm) * Math.PI)
  const back = fts.map((t) => [CX + RX(1) * Math.cos(t), CY + RY(1) * Math.sin(t)] as [number, number])
  const front = back.map(([x, y]) => {
    const phi = Math.atan2(y - CY, x - CX)
    const r = rayHit(FRONT.map(([fx, fy]) => [fx - CX, fy - CY] as [number, number]), phi)
    return [CX + r * Math.cos(phi), CY + r * Math.sin(phi)] as [number, number]
  })
  const ZF = 17, ZP = 22.5 // facade top (level with the stand's back, the gallery standing on it); the portico's top
  const portico = (x: number) => Math.abs(x - 4.5) < 14
  const zTop = (x: number) => (portico(x) ? ZP : ZF)
  const v3 = (p: [number, number], z: number): V3 => [p[0], p[1], z]
  for (let i = 0; i < fm; i++) {
    const zt = zTop((front[i][0] + front[i + 1][0]) / 2), por = portico((front[i][0] + front[i + 1][0]) / 2)
    // the roof between the stand's back and the facade (flat at 17 m; the portico's own roof at 22.5 m, its back wall over the rim)
    face(concrete, [v3(back[i], zt), v3(back[i + 1], zt), v3(front[i + 1], zt), v3(front[i], zt)], [0, 0, 1])
    if (por) face(render, [v3(back[i + 1], 17), v3(back[i], 17), v3(back[i], zt), v3(back[i + 1], zt)], [back[i][1] - back[i + 1][1], back[i + 1][0] - back[i][0], 0].map((v) => -v) as V3)
    const fa = front[i], fb = front[i + 1]
    const nrm: V3 = [fb[1] - fa[1], -(fb[0] - fa[0]), 0]
    face(render, [v3(fa, 0), v3(fb, 0), v3(fb, zt), v3(fa, zt)], nrm)
    const o = nrm3(nrm), Lp = (t: number, z: number, out = 0.06): V3 => [fa[0] + (fb[0] - fa[0]) * t + o[0] * out, fa[1] + (fb[1] - fa[1]) * t + o[1] * out, z]
    const segLen = Math.hypot(fb[0] - fa[0], fb[1] - fa[1])
    if (segLen < 2) continue
    // three storeys on the wings (soldon1, soldon7, hansen10): tall openings between the pilasters, a band of
    // round windows over them, and plain wall up to the gallery; in the portico, tall slots under the lettering
    face(dark, [Lp(0.2, 0.3), Lp(0.8, 0.3), Lp(0.8, por ? 15.5 : 8), Lp(0.2, por ? 15.5 : 8)], nrm)
    if (!por) {
      // a round window (an octagon, flush) over the opening
      const c = Lp(0.5, 11.6), rr = Math.min(1.4, segLen * 0.3)
      const tg = nrm3([fb[0] - fa[0], fb[1] - fa[1], 0])
      face(dark, Array.from({ length: 8 }, (_, k) => { const a = (k / 8) * 2 * Math.PI; return vadd(c, vadd(vmul(tg, Math.cos(a) * rr), [0, 0, Math.sin(a) * rr])) }), nrm)
    }
    // the pilaster at the segment's start, standing proud of the wall
    const pa = Lp(0, 0, 0.45)
    beam(render, [pa, [pa[0], pa[1], zt - 0.6]], por ? 1.6 : 1.1, 0.9, o)
  }
  // the cornice along the facade's top (two runs, wings and portico)
  {
    const cor = (i: number) => { const p = front[i], q = back[i], z = zTop(p[0]); const o = nrm3([p[0] - q[0], p[1] - q[1], 0]); return [p[0] + o[0] * 0.3, p[1] + o[1] * 0.3, z - 0.4] as V3 }
    let run: V3[] = []
    for (let i = 0; i <= fm; i++) {
      run.push(cor(i))
      const brk = i < fm && portico(front[i][0]) !== portico(front[i + 1][0])
      if (brk || i === fm) { if (run.length > 1) beam(render, run, 0.9, 0.8, [0, 0, 1]); run = brk ? [cor(i + 1)] : [] }
    }
  }
  // the portico's side walls where it steps up from the facade, and the two flag pylons flanking it, standing
  // on the facade from the ground (soldon1, soldon7, hansen10, peel030: slim tapering shafts with a mast)
  for (let i = 0; i < fm - 1; i++) {
    const pa = portico((front[i][0] + front[i + 1][0]) / 2), pb = portico((front[i + 1][0] + front[i + 2][0]) / 2)
    if (pa !== pb) {
      const f = front[i + 1], k = back[i + 1], sx = f[0] - 4.5 > 0 ? 1 : -1
      face(render, [v3(f, ZF), v3(k, ZF), v3(k, ZP), v3(f, ZP)], [sx, 0, 0])
      const o = nrm3([f[0] - k[0], f[1] - k[1], 0]), base: V3 = [f[0] + o[0] * 0.9, f[1] + o[1] * 0.9, 0]
      beam(render, [base, [base[0], base[1], 26]], 1.8, 1.4, o)
      beam(render, [[base[0], base[1], 26], [base[0], base[1], 35]], 1.1, 0.9, o)
      if (D) beam(concrete, [[base[0], base[1], 35], [base[0], base[1], 40]], 0.3, 0.3, o)
    }
  }

  // --- The rim gallery (soldon3, soldon9, peel030): square piers and a lintel along the stand's back, right
  // round the horseshoe, under a thin roof; and the two flag pylons over the north curve.
  const rimF = 1.05
  const gN = D ? Math.round(total / 4.5) : Math.round(total / 9)
  const gs = Array.from({ length: gN + 1 }, (_, i) => i / gN)
  for (const s of gs) {
    const p = H(s, rimF, 17)
    beam(render, [p, [p[0], p[1], 21]], 0.8, 0.8, Hn(s))
  }
  beam(render, gs.map((s) => H(s, rimF, 21.4)), 1.4, 0.9, [0, 0, 1])
  strip(concrete, gs.map((s) => H(s, rimF - 0.01, 21.85)), gs.map((s) => H(s, 1.16, 21.85)), () => [0, 0, 1], false, true)
  // detail: the gallery's parapet between the piers, and a rail on posts along the pitch wall's top (soldon3, soldon5)
  if (D) {
    beam(render, gs.map((s) => H(s, rimF, 17.6)), 0.5, 1.1, [0, 0, 1])
    const ps = Array.from({ length: Math.round(total / 3) + 1 }, (_, i) => i / Math.round(total / 3))
    beam(concrete, ps.map((s) => { const p = H(s, -0.004, 2.6); return p }), 0.12, 0.12, [0, 0, 1])
    for (const s of ps) { const p = H(s, -0.004, 1.5); beam(concrete, [p, [p[0], p[1], 2.6]], 0.12, 0.12, Hn(s)) }
  }

  // --- The covered tribune on the west arm (soldon9): a flat roof cantilevered from the band out over the
  // upper rows, on the press block's back wall, with the radio cabins' dark windows under it (peel011).
  {
    const sA = c1 + ((CY - -75) / armLen) * (1 - c1), sB = c1 + ((CY - -128) / armLen) * (1 - c1)
    const ts = [sA, (sA + sB) / 2, sB]
    strip(render, ts.map((s) => H(s, 0.6, 23.4)), ts.map((s) => H(s, 1.15, 24)), () => [0, 0, 1], false, true)
    strip(render, ts.map((s) => H(s, 0.6, 22.6)), ts.map((s) => H(s, 0.6, 23.4)), IN, false, true)
    strip(render, ts.map((s) => H(s, 0.6, 22.6)), ts.map((s) => H(s, 1.15, 22.6)), () => [0, 0, -1], false, true)
    // the press block: a wall from the stand's back up to the roof, glazed
    strip(render, ts.map((s) => H(s, 0.98, 15.5)), ts.map((s) => H(s, 0.98, 22.6)), IN, false, true)
    strip(dark, ts.map((s) => H(s, 0.975, 18)), ts.map((s) => H(s, 0.975, 21.6)), IN, false, true)
  }

  // --- Six floodlight towers on the hillsides behind the arms (soldon3, soldon9, peel040, peel043): tall slim
  // concrete shafts with a rack of lamps on their inner face at the top.
  for (const east of [true, false]) for (const y of [-55, -100, -145]) {
    const x = east ? CX + RX(BAND_F) + 4 : CX - RX(BAND_F) - 4, sx = east ? -1 : 1
    const c: V3 = [x, y, 0]
    obox(render, c, [0, 1, 0], [1, 0, 0], 1.8, 1.3, 0, 46, render, false)
    obox(concrete, [x + sx * 1.9, y, 0], [0, 1, 0], [1, 0, 0], 1.6, 0.6, 39, 45.5, concrete, false)
    { const f = x + sx * 2.55; face(lamp, [[f, y - 1.5, 39.2], [f, y + 1.5, 39.2], [f, y + 1.5, 45.3], [f, y - 1.5, 45.3]], [sx, 0, 0]) } // the lenses, toward the pitch
    if (D) for (let k = 0; k < 4; k++) beam(concrete, [[x + sx * 1.3, y - 1.8, 39.5 + k * 1.6], [x + sx * 2.6, y - 1.8, 39.5 + k * 1.6], [x + sx * 2.6, y + 1.8, 39.5 + k * 1.6], [x + sx * 1.3, y + 1.8, 39.5 + k * 1.6]], 0.25, 0.25, [0, 0, 1])
  }

  // --- The west entrance wing, up on the hillside street: the map's terrain puts that street 22-24 m above
  // the field, and OSM's 8.46 m for the building is from it, so its top is at 30 m and its walls run down
  // into the hill.
  const wing: Array<[number, number]> = [[-106.5, -90.2], [-82, -90.2], [-82, -74.2], [-106.5, -74.2]]
  const zw = 30
  for (let i = 0; i < 4; i++) {
    const [ax, ay] = wing[i], [bx, by] = wing[(i + 1) % 4]
    face(render, [[ax, ay, 0], [bx, by, 0], [bx, by, zw], [ax, ay, zw]], [by - ay, -(bx - ax), 0])
  }
  face(concrete, wing.map(([x, y]) => [x, y, zw] as V3), [0, 0, 1])
  // its street front's windows (the top floors over the street)
  face(dark, [[-106.56, -88, 23.5], [-106.56, -76.5, 23.5], [-106.56, -76.5, 27.5], [-106.56, -88, 27.5]], [-1, 0, 0])

  const lit = (_p: V3, n: V3) => (n[2] > 0.6 ? 0.1 : 0.7)
  if (!D) render.take(concrete) // the low model's six materials: the two pale tones share one
  const parts: Array<{ part: Part; material: MaterialSpec }> = [
    { part: concrete, material: finish('pacaembu-concrete', 0xc9c6be) },
    { part: render, material: { ...finish('pacaembu-render', 0xece2cf), floodlight: lit } },
    { part: dark, material: { ...PALETTE.window, color: 0x67737c } },
    { part: lamp, material: FLOODLIGHT },
    { part: green, material: finish('pacaembu-seat-green', 0x5f9a72) },
    { part: yellow, material: finish('pacaembu-seat-yellow', 0xe2c35a) },
    { part: orange, material: finish('pacaembu-seat-orange', 0xdc8a4e) },
  ]
  return parts
}

async function write(file: string, parts: Array<{ part: Part; material: MaterialSpec }>, maxTris: number, maxBytes: number) {
  const triangles = parts.reduce((t, { part }) => t + part.triangles, 0)
  if (process.env.DEBUG) console.log(file, parts.map((p) => `${p.material.name}:${p.part.triangles}`).join(' '))
  if (triangles > maxTris) throw new Error(`${file}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('Estádio do Pacaembu', parts, {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at ground anchor',
    bearing: 359, elevation: 0, height: 46,
  })
  if (glb.length > maxBytes) throw new Error(`${file}: size budget exceeded: ${glb.length} bytes`)
  const out = new URL(`../models/${file}`, import.meta.url).pathname
  await Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}

if (import.meta.main) {
  await write('sao-paulo-pacaembu.glb', build(LOW), 6500, 250_000)
  await write('sao-paulo-pacaembu.detail.glb', build(DETAIL), 40_000, 1536 * 1024)
}
