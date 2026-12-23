/**
 * Royal Danish Playhouse (Skuespilhuset), Copenhagen — procedural, CC0-1.0,
 * no textures. Writes the low model and the detail model.
 * bun generators/copenhagen-skuespilhuset.ts
 *
 * Lundgaard & Tranberg's playhouse of 2008 on the inner harbour: a body of
 * thin dark bricks with a few slots; a dark glass foyer on the water side; a
 * long storey of green and clear glass lying over both and reaching past
 * the foyer; a stage tower in lapped brown copper; and an oak promenade on
 * leaning posts round the water side.
 *
 * Map frame: x = model east, y = model north, z up, metres. Placed at bearing
 * 114.4°: +y is the front to the harbour (east-south-east), +x the south end.
 * Anchor 12.594702, 55.680072, the outline's centroid. The wall and shipping
 * helpers come from copenhagen-rosenborg.ts.
 *
 * Evidence
 * - OSM way/25701472 (outline) and its parts 541675797 (tower), 541675798
 *   (glazed storey), 541675799 (brick) and 541675800 (foyer): the plan. The
 *   promenade's plan is OSM way/401613384 (pier).
 * - Published: architects and dates (en.wikipedia "Royal Danish Playhouse");
 *   a copper tower of 35 m (dac.dk "Skuespilhuset"), see Doubts.
 * - Photos, all Wikimedia Commons, all EVIDENCE:
 *   - Bjoertvedt, "Copenhagen Skuespilhuset IMG 5471", CC BY-SA 3.0 — the south and harbour sides; the main fitted view.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Skuespilhuset_IMG_5471.jpg
 *   - FlügelRad., "Copenhagen playhouse", CC BY-SA 3.0 — the same corner, wider, with the deck on its posts.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_playhouse.jpg
 *   - Jorge Láscar from Melbourne, Australia, "Copenhagen (37639278500)", CC BY 2.0 — the north and harbour sides.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_(37639278500).jpg
 *   - Fred Romero from Paris, France, "København - Skuespilhuset (30697635860)", CC BY 2.0 — the harbour front, straight on.
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_-_Skuespilhuset_(30697635860).jpg
 *   - Dornum72, "Kopenhagen Mai 2009 PD 084", CC BY-SA 3.0 — the south side square on, before the posters.
 *     https://commons.wikimedia.org/wiki/File:Kopenhagen_Mai_2009_PD_084.JPG
 *   - cjreddaway, "110916 Lundgaard & Tranberg Playhouse 09 (7000167296)", CC BY 2.0 — the south side and the ramp from the quay.
 *     https://commons.wikimedia.org/wiki/File:110916_Lundgaard_%26_Tranberg_Playhouse_09_(7000167296).jpg
 *   - European Commission, "Copenhagen Harbour 2", CC BY 4.0 — from above, from the north: the roof, the north side, the deck.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Harbour_2.jpg
 *   - Fred Romero from Paris, France, "København - Skuespilhuset (30698103120)", CC BY 2.0 — the north side from Ofelia Plads.
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavn_-_Skuespilhuset_(30698103120).jpg
 *   - cjreddaway, "110916 Lundgaard & Tranberg Playhouse 07 (7000168344)", CC BY 2.0 — the south brick wall close up, its slots and recesses.
 *     https://commons.wikimedia.org/wiki/File:110916_Lundgaard_%26_Tranberg_Playhouse_07_(7000168344).jpg
 *   - cjreddaway, "110916 Lundgaard & Tranberg Playhouse 04 (7146256933)", CC BY 2.0 — the north brick wall standing in the water.
 *     https://commons.wikimedia.org/wiki/File:110916_Lundgaard_%26_Tranberg_Playhouse_04_(7146256933).jpg
 *   - Johan Wessman / News Oresund, "20160812 Skuespilhuset Kobenhavn 0223 (28959120676)", CC BY 2.0 — the corner, the opening lights and an entrance lobby.
 *     https://commons.wikimedia.org/wiki/File:20160812_Skuespilhuset_Kobenhavn_0223_(28959120676).jpg
 *   - Johan Wessman / News Oresund, "20201103 Skuespilhuset i Kobenhamn 0148 (50579953861)", CC BY 2.0 — the north side at night.
 *     https://commons.wikimedia.org/wiki/File:20201103_Skuespilhuset_i_Kobenhamn_0148_(50579953861).jpg
 *   - Alabama / Martin Künzel, "Kopenhagens neues Schauspielhaus am Abend", CC BY 3.0 — the tower and glazed storey at dusk.
 *     https://commons.wikimedia.org/wiki/File:Kopenhagens_neues_Schauspielhaus_am_Abend.JPG
 *
 * Measured on the photos: eight of them were fitted together with one set of
 * points, scaled by the OSM outline, and agree within about 0.3 m. From that,
 * above the deck: soffit 7.9, roof edge 13.4, tower 30.7; the tower's plan,
 * which stands about 2 m north of OSM's; the foyer's bays and transoms; every
 * brick slot and recess on the two ends; the loading block; the lobbies. The
 * glazed storey's panels, joints and opening lights were read one by one off
 * rectified photos of the front, the north side and the south side as far as
 * y = -18, and the struts behind the glass from the same. The rooflights are
 * placed from the aerial photo.
 *
 * Estimated: the south side's glazing west of y = -18, behind a neighbour in
 * every photo; the heights and sizes of single rooflights; the depth of the
 * recesses; which way each copper course steps (the joints are measured, the
 * steps follow a fixed random pattern); the posts away from the front.
 *
 * Not seen: the west side, on a narrow street. OSM carries the glazed storey
 * round it, so it repeats the front's panels, over plain brick.
 *
 * Simplified: clear, tinted and deep green panes share one colour, and the
 * opening lights are darker as they look by day; the rooflights are dark. The
 * storey's narrowest panes are joined to their neighbours, its opening lights
 * stand shut at two heights instead of five, and the struts run on up to the
 * glass head, where the real ones pass behind the ceiling. The
 * theatre posters on the brick change with the programme and are left out, as
 * are the lettering on the lobbies, the timber parapet behind the glass, the
 * lamps on the roof edge, deck furniture and the mooring posts.
 *
 * Doubts: 35 m is the published tower height; the photos give 30.7 above the
 * deck and 33.6 above the water, and are followed. The roof south of the
 * tower has a low dark structure in the aerial photo that is not clear
 * enough to model.
 *
 * Ramps: both come down on the quays, the photos show, with their sides
 * closed. Each foot is solid down to the water, as the quay wall is there.
 * A short slope takes each foot down to the ground.
 *
 * Ground: the deck lies 2.9 m above the water and about 0.95 m over the
 * quays, in the photos and in Mapterhorn alike. The walls and posts run down
 * to the model's lowest level (FOOT), about 0.25 m under the water, so the
 * model is 34.2 m tall to the tower's edge.
 *
 * Raised on purpose: the deck stands up to 0.35 m and the ramps 0.05 to 0.35 m
 * over the lidar terrain (Mapterhorn), and the whole building goes up with the
 * deck, by 0.30 m. That terrain holds the real deck and ramps, and the
 * viewer's Map view draws it as it is, so at the measured height it covers
 * them. Once https://github.com/alexwohlbruck/landmarks/issues/332
 * is solved, go back to the measured height: FOOT 3.2, N_END and S_END -0.95.
 *
 * Night: lamps on the roof wash the copper from below, the glazed storey and
 * the foyer glow with the struts dark against them, and the soffit catches
 * the foyer's light, as in the night photos.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, Wall, face, rectRing, ship, up, wallsOf } from './copenhagen-rosenborg'

/** How far the walls and posts run down below the promenade deck (see "Ground" above). */
const FOOT = 3.5

// ---------------------------------------------------------------- measured frame
// x runs along the harbour front to the south-south-west, y out over the water,
// z up from the promenade deck.
const XS = 43.09, XN = -41.38, YF = 42.87, YB = -41.85 // the glazed storey
const ZS = 7.9, ZG = 8.42, ZH = 13.22, ZT = 13.4 // soffit, glass sill and head, roof edge
const FS = 38.25, FN = -36.53, FF = 37.46 // the foyer's glass
const YP = 18.9 // the brick body's harbour side
const YW = YB + 0.05 // the brick on the west side
const QUAY = -0.95
const TOWER: XY[] = [[-4.71, -16.66], [21.54, -16.66], [23.47, 8.45], [-6.74, 8.45]], TZ = 30.68

/**
 * The glazed storey's panels, read off rectified photos: each entry is the
 * coordinate where a panel ends, then its kind. P whole pane; g deep green
 * pane, G the same with a joint at mid height; 1 2 3 joint near the head;
 * A B C D E an opening light at one of five heights.
 */
const EAST = '42.35g 40.75P 39.95A 38.35P 37.5B 36.75P 35.95 1 35.15A 33.5P 32.75B 31.55P 30.35 1 29.55B 28.75P 27.95A 26.75P 25.65M 24.7P 23.9A 22.7P 22.1 2 21.35B 19.85P 18.85 3 17.95C 16.95P 16.4G 15.6A 14P 13.05 3 12.05C 11.05P 10.45G 9.65B 8.2P 7.6 2 6.5D 5.3 1 4.75G 3.95A 2.35P 1.4 3 .4C -.6P -1.2 3 -2.25D -3.4 1 -4.05G -4.8B -6.3P -7.5P -8.25B -9.25 2 -10.8P -11.6A -12.6P -13.5E -14.45 3 -16.05P -16.95C -17.55G -18.3A -19.8P -20.8 3 -21.65C -22.6P -24.1P -24.85B -25.5G -26.65P -27.45A -28.45 2 -30P -30.8B -31.95P -32.75A -33.55 1 -35.1P -35.9 1 -36.7B -38.25P -39.05A -40.65P -41.38g'
const SOUTH = '-40.2P -39.4B -37.9P -36.9C -36.3G -35.2P -34.4A -32.8P -31.6 1 -30.8B -29.2P -28.2P -27.4A -26.2 3 -25.1C -24.5G -23.1P -22.3B -20.7P -19.7P -18.9A -17.9P -16.9P -15.7D -15.1G -14.1P -13.3B -11.9P -10.95P -9.35P -8.5P -7.3P -6.05P -5.35A -4.75 2 -3.7P -2.05P -1.2A .05P 1.25 1 2.1B 3.75P 4.35G 5.4P 6.2A 7.45C 8.7P 9.5B 11.15P 11.95A 13P 13.6 2 15.25P 16.05B 17.65P 18.5P 19.7 1 20.9C 21.5G 22.3B 23.3P 24.1A 25.75P 26.5B 27.5P 28.1G 29.7P 30.5A 31.65E 32.85P 33.6B 35.2P 35.95A 36.95P 37.5G 38.3A 39.85P 40.6B 42.1P 42.87g'
const NORTH = '42.05g 40.45P 39.65B 38.05P 37.25A 36.25P 35.45B 34.85 2 33.25P 32.45A 31.3C 30.1P 28.95 1 27.75C 26.95A 25.4P 24.8G 24B 23P 21.85E 20.7P 19.7P 18.95B 18.3G 17.55A 16P 15.15A 13.6P 13.05G 12.1P 11.3B 9.7P 8.95A 7.75P 6.6C 6 2 5.25A 4.25P 3.1P 1.9C 1.1A -.45P -1.05 2 -1.85B -2.8P -3.75P -4.55A -5.15G -5.9B -7.5P -8.1 2 -8.85B -9.85P -11.45P -12.25A -13.4E -14.6P -15.2 2 -16.15P -16.95B -18.15 1 -19.35P -20.15A -21.7P -22.3G -23.1B -24.1P -25.3 1 -26.55P -27.75C -28.9P -29.5G -31.35P -32.55C -33.7P -34.4G -35.4B -36.2A -37.8P -38.6B -39.45P -41P -41.85g'
/** Sill and head of the opening lights. The five heights measured are drawn as the two common ones, so the storey reads calm. */
const HIGH: XY = [9.9, 11.8], LOW: XY = [9.3, 11.2]
const LIGHTS: Record<string, XY> = { A: HIGH, B: LOW, C: LOW, D: HIGH, E: HIGH }
const read = (s: string) => [...s.matchAll(/(-?[\d.]+?)\s?([A-Zg]|(?<=\s)[123](?=\s|$))(?=\s|$)/g)].map((m): [number, string] => [+m[1], m[2]])

/**
 * The panels as drawn: the narrow panes with a joint (1 2 3 G M) lose the joint
 * and join the plain pane before them, where the two stay under 2.6 m.
 */
const panels = (code: string) => {
  const all = read(code), out: [number, string][] = []
  let from = NaN // where the last pane drawn starts
  for (const [v, k] of all) {
    const last = out[out.length - 1], kind = LIGHTS[k] || k === 'g' ? k : 'P'
    if (last && kind === 'P' && last[1] === 'P' && Math.abs(v - from) < 2.6) { last[0] = v; continue }
    from = last ? last[0] : NaN
    out.push([v, kind])
  }
  return out
}

/** Where the tower's copper courses step, as shares of each face's length. */
const STEPS: number[][] = [
  [0.105, 0.18, 0.3, 0.455, 0.575, 0.65, 0.81, 0.89], // west, not seen: the front's joints, reversed
  [0.13, 0.22, 0.4, 0.49, 0.68, 0.77, 0.91], [0.11, 0.19, 0.35, 0.425, 0.545, 0.7, 0.82, 0.895], [0.09, 0.23, 0.32, 0.505, 0.6, 0.78, 0.87],
]

/** Brick openings as [from, to, sill, head] along x or y. */
type Hole = [number, number, number, number]
const S_MAIN: Hole[] = [[13.6, 17.4, 6.17, 6.68], [13.6, 17.4, 3.18, 3.65], [8.35, 11.6, 3.12, 4.12], [3.95, 7.2, 3.1, 3.55], [-1.4, 1.9, 3.6, 4.1], [11.3, 15.65, -0.8, 1.35], [-4.9, 7.65, QUAY, 1.25]]
const S_BLOCK: Hole[] = [[-11.5, -8.75, 6.1, 6.65], [-13.2, -9.95, 3.7, 4.25], [-18.7, -16.4, 3.1, 3.55], [-14.2, -8.7, QUAY, 0.7]]
const N_MAIN: Hole[] = [[16.5, 18.1, 6.25, 6.75], [7.1, 9.65, 6.25, 6.7], [11.6, 14.8, 4.45, 4.95], [12.1, 15.2, 3.25, 3.75], [7.4, 10.5, 3.85, 4.25], [2.95, 5.95, 3.3, 4.25], [11.4, 15.6, -0.7, 1.45], [-0.6, 7.85, QUAY, 1.4]]
const N_REAR: Hole[] = [[-38.2, -35.2, 6.35, 6.8], [-40.9, -38.9, 4.6, 5], [-37.3, -34.1, 3.2, 4.2], [-31.5, -26, QUAY, 1.1]]

/** Rooflights on the main roof, from the aerial photo: centres. */
const ROOFLIGHTS: XY[] = [[30.1, 35.2], [16, 34.1], [5.2, 33.9], [-8.3, 35], [-27.5, 35.2], [-28, 31.1], [-20.6, 26.6], [-28.9, 23.9], [-18.8, 19.1], [-28.1, 17.7], [-18, 11.9], [-9.4, 5.4], [-10, 1.6], [-30.1, 13.3], [-36.1, 13.2], [-26.5, 8.6], [-14, 3.8], [-9, -4], [-16, -0.1], [-24.6, 3.1], [-29.5, 1.8], [-18, -4.4], [-9.4, -10.4], [-29.5, -2.8], [-7.2, -15], [-24.4, -7.8], [-32, -6.3], [-17.2, -13.7], [-25.3, -11.5], [-31.5, -10.9], [-3.4, -24.7], [-21.6, -17.7], [-7.4, -26.5], [-15.4, -22.8], [-31, -15.1], [17.4, -38.6], [-4.1, -30.2], [-21.8, -22.7], [-2.7, -34.8], [-11.7, -31.2], [-23.4, -27.3], [-32, -23.5], [-14, -35.4], [-20.6, -32], [-33.5, -28], [-24, -34.6], [-15.9, -39.8]]

/** The promenade deck in convex pieces: x, y, z. The two ramps come down to the quays. */
const N_END = -0.88, S_END = -0.78, D0 = 0.04
const DECK: V3[][] = [
  [[-21.9, FF, D0], [FS, FF, D0], [36.3, 44.95, D0], [-21.9, 44, D0]],
  [[-18.7, 44, D0], [30.6, 44.85, D0], [29.7, 47.6, D0], [-18.6, 46.2, D0]],
  [[FS, YP, D0], [47.8, 18.7, D0], [50.3, 22.9, D0], [FS, FF, D0]],
  [[50.3, 22.9, D0], [64.6, 28.2, D0], [64, 42.6, D0], [40.7, 51.8, D0], [36.3, 45, D0], [FS, FF, D0]],
  [[50.3, 22.9, D0], [76.7, 8.9, S_END], [91.5, 8.7, S_END], [64.6, 28.2, D0]],
  [[-43.7, 19.5, D0], [FN, YP, D0], [FN, FF, D0], [-44.4, 26.8, D0]],
  [[-44.4, 26.8, D0], [FN, FF, D0], [-51.4, 54.5, D0], [-49, 27.6, D0]],
  [[FN, FF, D0], [-21.9, FF, D0], [-21.9, 44, D0], [-22.7, 51, D0], [-51.4, 54.5, D0]],
  [[-51.4, 54.5, D0], [-57.8, 29.5, D0], [-49, 27.6, D0]],
  [[-57.8, 29.5, D0], [-63, 9.3, N_END], [-56.2, 9.2, N_END], [-49, 27.6, D0]],
]
/** Its free edge, in order round the water side from the south quay to the north one, and the two inner edges. */
const EDGES: V3[][] = [
  [[91.5, 8.7, S_END], [64.6, 28.2, D0], [64, 42.6, D0], [40.7, 51.8, D0], [36.3, 45, D0], [30.6, 44.85, D0], [29.7, 47.6, D0], [-18.6, 46.2, D0], [-18.7, 44, D0], [-21.9, 44, D0], [-22.7, 51, D0], [-51.4, 54.5, D0], [-57.8, 29.5, D0], [-63, 9.3, N_END]],
  [[-56.2, 9.2, N_END], [-49, 27.6, D0], [-44.4, 26.8, D0], [-43.7, 19.5, D0], [-41.4, 19.45, D0]],
  [[43.1, 18.75, D0], [47.8, 18.7, D0], [50.3, 22.9, D0], [76.7, 8.9, S_END]],
]
/** Posts along the harbour front, read off the straight-on photo. */
const FRONT_POSTS = [28.1, 24.5, 20.9, 15.8, 14.7, 8.2, 6.5, 2.1, -6.1, -10.6, -12, -16.9]

function build(detail: boolean) {
  const brick = new Part(), copper = new Part(), dark = new Part(), glass = new Part(), pane = new Part(), oak = new Part()
  let seed = 7
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647

  const box = (p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number) => {
    const r = rectRing(x0, y0, x1, y1)
    p.loft([up(r, z0), up(r, z1)]); p.cap(up(r, z1), true)
  }
  /** A brick wall with real recesses, `holes` in the wall's own u, glazed at `depth` behind the face. */
  const pierced = (w: Wall, holes: Hole[], z1 = ZS) => {
    const us = [...new Set([0, w.L, ...holes.flatMap((h) => [h[0], h[1]])])].sort((a, b) => a - b)
    for (let i = 0; i < us.length - 1; i++) {
      const [a, b] = [us[i], us[i + 1]], m = (a + b) / 2
      let z = -FOOT
      for (const h of holes.filter((h) => h[0] < m && h[1] > m).sort((p, q) => p[2] - q[2])) { w.rect(brick, a, b, z, h[2]); z = h[3] }
      w.rect(brick, a, b, z, z1)
    }
    for (const [a, b, s, h] of holes) {
      const big = h - s > 1.7, deep = big ? 1.6 : 0.4
      w.rect(big ? brick : glass, a, b, s, h, -deep)
      const q = (p0: V3, p1: V3, p2: V3, p3: V3, m: V3) => face(brick, [p0, p1, p2, p3], m)
      q(w.at(a, s), w.at(b, s), w.at(b, s, -deep), w.at(a, s, -deep), [0, 0, 1])
      q(w.at(a, h), w.at(b, h), w.at(b, h, -deep), w.at(a, h, -deep), [0, 0, -1])
      q(w.at(a, s), w.at(a, h), w.at(a, h, -deep), w.at(a, s, -deep), [w.t[0], w.t[1], 0])
      q(w.at(b, s), w.at(b, h), w.at(b, h, -deep), w.at(b, s, -deep), [-w.t[0], -w.t[1], 0])
    }
  }

  // ---------------------------------------------------------------- brick body
  // South: the main wall, the block standing 2.7 m out, and the set-back rear corner.
  const s1 = new Wall([XS, -5], [XS, YP]), s2 = new Wall([45.8, -32.5], [45.8, -5]), s3 = new Wall([42.5, YW], [42.5, -32.5])
  const local = (h: Hole[], f: (v: number) => number): Hole[] => h.map(([a, b, s, t]) => [Math.min(f(a), f(b)), Math.max(f(a), f(b)), s, t])
  pierced(s1, local(S_MAIN, (y) => y + 5)); pierced(s2, local(S_BLOCK, (y) => y + 32.5)); pierced(s3, [])
  pierced(new Wall([45.8, -5], [XS, -5]), []); pierced(new Wall([42.5, -32.5], [45.8, -32.5]), [])
  // North: the same, with the loading block about 6.5 m out, a little out of square.
  const NB: XY[] = [[-48.2, -0.7], [-46.7, -25.3]]
  const n1 = new Wall([XN, YP], [XN, -0.7]), n2 = new Wall(NB[0], NB[1]), n3 = new Wall([XN, -25.3], [XN, YW])
  pierced(n1, local(N_MAIN, (y) => YP - y)); pierced(n2, []); pierced(n3, local(N_REAR, (y) => -25.3 - y))
  pierced(new Wall([XN, -0.7], NB[0]), []); pierced(new Wall(NB[1], [XN, -25.3]), [])
  // Harbour side: a wall behind the foyer, showing at both ends; west side plain, no photo shows it.
  const e1 = new Wall([XS, YP], [FS, YP]), e2 = new Wall([FN, YP], [XN, YP])
  pierced(e1, [[XS - 42.5, XS - 40.3, 6.3, 7.05], [XS - 42.5, XS - 40.3, 3.2, 4.1], [XS - 42.5, XS - 41.3, 0.05, 1.95]])
  pierced(e2, [[1.7, 3.9, 3.3, 4.2], [2.7, 3.9, 0.05, 1.95]])
  pierced(new Wall([XN, YW], [42.5, YW]), [])
  // The blocks' own tops, just under the glazed storey.
  face(dark, [[XN, -0.7, ZS], [XN, -25.3, ZS], [...NB[1], ZS], [...NB[0], ZS]], [0, 0, 1])
  face(dark, [[XS, -5, ZS], [45.8, -5, ZS], [45.8, -32.5, ZS], [42.5, -32.5, ZS]], [0, 0, 1])
  // Loading door in the north block, and the doors and windows at the back of the recesses.
  n2.rect(copper, 16.2, 20.6, QUAY, 5.1, 0.08)
  s1.rect(glass, 1.6, 5.9, -0.85, 1.05, -1.5); s1.rect(dark, 8.5, 10.4, QUAY, 0.95, -1.5)
  s1.rect(glass, 16.9, 19.9, 0.1, 1.05, -1.5)
  s2.rect(dark, 18.7, 23.4, QUAY, 0.55, -1.5)
  n1.rect(glass, YP - 15, YP - 12.9, 0.35, 1.2, -1.5); n1.rect(glass, YP - 12.5, YP - 11.7, 0.35, 1.2, -1.5)
  n1.rect(dark, YP - 4, YP - 0.2, QUAY, 1.1, -1.5); n1.rect(glass, YP - 7.4, YP - 4.6, QUAY, 1.1, -1.5)
  n3.rect(dark, 1, 5.8, QUAY, 0.95, -1.5)
  if (detail) for (const [w, a, b] of [[s1, 16.3, 20.65], [n1, YP - 15.6, YP - 11.4]] as [Wall, number, number][]) for (const z of [-0.25, 0.3]) w.box(dark, a, b, z, z + 0.06, -0.3, -0.24)

  // ---------------------------------------------------------------- glazed storey
  const ring = rectRing(XN, YB, XS, YF)
  const [W, S, F, N] = wallsOf(ring) // west, south, front, north
  const glazed = (w: Wall, code: string, u: (v: number) => number, struts: { at: (k: number) => number; dir: number } | null) => {
    w.rect(dark, 0, w.L, ZS, ZT)
    const G = 0.06, H = 0.05 // the panes stand in front of the frame, which shows as the mullions
    // The frame's head and sill rails, which close the slot between panes and frame.
    for (const [z0, z1] of [[ZS, ZG], [ZH, ZT]]) w.box(dark, 0, w.L, z0, z1, 0, 0.16)
    // The struts stand in Vs from the floor to the ceiling: feet 1.3 m apart, heads almost meeting the next V's.
    const strips: XY[][] = []
    if (struts) for (let k = -9; k < 10; k++) {
      const a = struts.at(k), d = struts.dir, hw = 0.17
      for (const [t, b] of [[a - 0.45 * d, a + 1.5 * d], [a + 4.5 * d, a + 2.8 * d]]) {
        const lo = u(b), hi = u(t)
        if (Math.min(lo, hi) > 0.6 && Math.max(lo, hi) < w.L - 0.6) strips.push([[lo - hw, ZG], [lo + hw, ZG], [hi + hw, ZH], [hi - hw, ZH]])
      }
    }
    let from = 0
    for (const [v, kind] of panels(code)) {
      const to = u(v), a = from + H, b = to - H
      const lay = (p: Part, z0: number, z1: number) => {
        w.rect(p, a, b, z0, z1, G)
        for (const s of strips) {
          // The strut behind the glass, cut to this pane so that the frame stays in front of it.
          const at = (q: number, z: number) => s[q][0] + ((s[3 - q][0] - s[q][0]) * (z - ZG)) / (ZH - ZG)
          let poly: XY[] = [[at(0, z0), z0], [at(1, z0), z0], [at(1, z1), z1], [at(0, z1), z1]]
          for (const [lim, sg] of [[a, 1], [b, -1]]) {
            const out: XY[] = []
            poly.forEach((p0, i) => {
              const p1 = poly[(i + 1) % poly.length], d0 = (p0[0] - lim) * sg, d1 = (p1[0] - lim) * sg
              if (d0 >= 0) out.push(p0)
              if (d0 * d1 < 0) { const t = d0 / (d0 - d1); out.push([p0[0] + (p1[0] - p0[0]) * t, p0[1] + (p1[1] - p0[1]) * t]) }
            })
            poly = out
            if (!poly.length) break
          }
          if (poly.length > 2) w.poly(oak, poly, G + 0.05)
        }
      }
      if (LIGHTS[kind]) {
        // An opening light: a sash the full width of its narrow bay, with the frame above and below it.
        const [s, h] = LIGHTS[kind]
        lay(pane, ZG, s - H); lay(glass, s + H, h - H); lay(pane, h + H, ZH)
      } else lay(pane, ZG, ZH)
      from = to
    }
  }
  glazed(F, EAST, (x) => XS - x, null)
  glazed(S, SOUTH, (y) => y - YB, { at: (k) => -0.66 + 4.82 * k, dir: 1 })
  glazed(N, NORTH, (y) => YF - y, { at: (k) => 41.8 - 4.77 * (k + 9), dir: -1 })
  // The west side stands on a narrow street no photo shows; it carries on the other sides' rhythm.
  glazed(W, EAST, (x) => XS - x, null)
  // Soffit, cut round the walls below it, and the roof inside a low kerb.
  const under = (x0: number, x1: number, y0: number, y1: number) => face(dark, [[x0, y0, ZS], [x1, y0, ZS], [x1, y1, ZS], [x0, y1, ZS]], [0, 0, -1])
  under(XN, FN, YP, YF); under(FN, FS, FF, YF); under(FS, XS, YP, YF); under(42.5, XS, YB, -32.5)
  const ZR = ZT - 0.12 // the roof, a little below its kerb
  const inner = rectRing(XN + 0.4, YB + 0.4, XS - 0.4, YF - 0.4)
  ring.forEach((a, i) => { const j = (i + 1) % 4; face(dark, [[...a, ZT], [...ring[j], ZT], [...inner[j], ZT], [...inner[i], ZT]], [0, 0, 1]); face(dark, [[...inner[i], ZT], [...inner[j], ZT], [...inner[j], ZR], [...inner[i], ZR]], [-(a[0] + ring[j][0] - XS - XN), -(a[1] + ring[j][1] - YF - YB), 0]) })
  face(brick, up(inner, ZR), [0, 0, 1])

  // ---------------------------------------------------------------- roof
  ROOFLIGHTS.forEach(([x, y], i) => {
    const a = 0.75 + 0.3 * rnd(), b = 0.55 + 0.25 * rnd(), h = 0.35 + 0.35 * rnd()
    const r = rectRing(x - b, y - a, x + b, y + a)
    // Each is a small box with its glass tilted, no two quite alike.
    const low = i % 2 ? [h, h, h + 0.45, h + 0.45] : [h, h + 0.45, h + 0.45, h]
    const top = r.map(([p, q], k): V3 => [p, q, ZT + low[k]])
    if (detail) dark.loft([up(r, ZR - 0.05), top])
    else top.forEach((p) => { p[2] = ZR + 0.12 })
    dark.cap(top, true)
  })
  {
    // The long hipped rooflight over the foyer's stair and the two flat ones behind it.
    const [x0, x1, y0, y1, h] = [-5.5, 29.5, 24.4, 30.2, 1.7], ym = (y0 + y1) / 2, A: V3 = [x0 + 3.5, ym, ZT + h], B: V3 = [x1 - 1, ym, ZT + h]
    const c = up(rectRing(x0, y0, x1, y1), ZR)
    face(dark, [c[0], c[1], B, A], [0, -1, 1]); face(dark, [c[3], c[2], B, A], [0, 1, 1]); face(dark, [c[0], c[3], A], [-1, 0, 1]); face(dark, [c[1], c[2], B], [1, 0, 1])
    if (detail) for (let k = 1; k < 13; k++) for (const s of [-1, 1]) {
      const x = x0 + 3.5 + (k * (x1 - x0 - 4.5)) / 13, e = s < 0 ? y0 : y1
      face(oak, [[x - 0.07, e, ZT + 0.1], [x + 0.07, e, ZT + 0.1], [x + 0.07, ym, ZT + h + 0.06], [x - 0.07, ym, ZT + h + 0.06]], [0, s, 1])
    }
    for (const [a, b, c2, d] of [[-6, 6.3, 16, 21], [-5.6, 6.4, 10.2, 13.6]]) {
      box(dark, a, b, c2, d, ZR - 0.05, ZT + 0.6)
      const n = detail ? 4 : 1
      for (let k = 0; k < n; k++) { const q = (b - a) / n; face(dark, up(rectRing(a + k * q + 0.15, c2 + 0.2, a + (k + 1) * q - 0.15, d - 0.2), ZT + 0.7), [0, 0, 1]) }
    }
  }

  // ---------------------------------------------------------------- stage tower
  wallsOf(TOWER).forEach((w, f) => {
    w.rect(copper, 0, w.L, ZR - 0.05, TZ)
    const js = [0, ...STEPS[f], 1].map((s) => s * w.L), rows = detail ? 16 : 12, pitch = (TZ - ZT) / rows
    const line: number[][] = Array.from({ length: rows + 1 }, (_, k) => {
      let o = 0
      return js.slice(1).map((_, s) => { if (s === 0 || rnd() < 0.5) o = [-0.36, 0, 0.36][Math.floor(rnd() * 3)]; return k === 0 ? 0 : k === rows ? 0 : o })
    })
    for (let k = 0; k < rows; k++) for (let s = 0; s < js.length - 1;) {
      let e = s + 1
      while (e < js.length - 1 && line[k][e] === line[k][s] && line[k + 1][e] === line[k + 1][s]) e++
      const z0 = ZT + k * pitch + line[k][s], z1 = ZT + (k + 1) * pitch + line[k + 1][s], a = js[s], b = js[e], d = 0.4
      // A lapped course: hard against the wall at its head, standing off it at the foot.
      face(copper, [w.at(a, z0, d), w.at(b, z0, d), w.at(b, z1, 0.06), w.at(a, z1, 0.06)], w.out)
      face(dark, [w.at(a, z0, 0), w.at(b, z0, 0), w.at(b, z0, d), w.at(a, z0, d)], [0, 0, -1])
      for (const [u, g] of [[a, -1], [b, 1]]) if (detail || u === 0 || u === w.L) face(copper, [w.at(u, z0, 0), w.at(u, z0, d), w.at(u, z1, 0.06), w.at(u, z1, 0)], [w.t[0] * g, w.t[1] * g, 0])
      s = e
    }
  })
  {
    const cx = 8.4, cy = -4.1, in_ = TOWER.map(([x, y]): XY => [x + (cx > x ? 0.5 : -0.5), y + (cy > y ? 0.5 : -0.5)])
    const lip = TOWER.map(([x, y]): XY => [x + (cx > x ? -0.08 : 0.08), y + (cy > y ? -0.08 : 0.08)]) // over the heads of the top course
    TOWER.forEach((a, i) => { const j = (i + 1) % 4; face(copper, [[...lip[i], TZ], [...lip[j], TZ], [...in_[j], TZ], [...in_[i], TZ]], [0, 0, 1]); face(copper, [[...in_[i], TZ], [...in_[j], TZ], [...in_[j], TZ - 0.5], [...in_[i], TZ - 0.5]], [cx - (a[0] + TOWER[j][0]) / 2, cy - (a[1] + TOWER[j][1]) / 2, 0]) })
    face(dark, up(in_, TZ - 0.5), [0, 0, 1])
    for (const [x, w2, h] of [[11.6, 1.2, 0.2], [7.4, 1.3, 0.5], [3, 1.3, 0.2]]) box(dark, x - w2 / 2, x + w2 / 2, 4.5, 6.5, TZ - 0.5, TZ + h)
  }

  // ---------------------------------------------------------------- foyer
  const foyer = [new Wall([FS, YP], [FS, FF]), new Wall([FS, FF], [FN, FF]), new Wall([FN, FF], [FN, YP])]
  const fm = [35.6, 30.2, 24.8, 19.4, 14.1, 8.7, 3.3, -2, -7.3, -12.7, -17.9, -23.3, -28.5, -33.9]
  const side = [34.7, 29.2, 23.9, 21.5]
  foyer.forEach((w, i) => {
    w.rect(glass, 0, w.L, 0, ZS)
    const us = i === 1 ? fm.map((x) => FS - x) : i === 0 ? side.map((y) => y - YP) : side.map((y) => FF - y)
    const bar = (u0: number, u1: number, z0: number, z1: number) => (detail ? w.box(dark, u0, u1, z0, z1, 0, 0.14) : w.rect(dark, u0, u1, z0, z1, 0.12))
    for (const u of [0.07, ...us, w.L - 0.07]) bar(u - 0.07, u + 0.07, 0, ZS)
    for (const z of [2.1, 3.2, 5, 6.45]) bar(0, w.L, z - 0.05, z + 0.05)
    if (detail) for (let k = 0; k < us.length - 1; k++) { const m = (us[k] + us[k + 1]) / 2; w.rect(dark, m - 0.05, m + 0.05, 0, 2.1, 0.1) } // doors and side lights
  })
  // The entrance lobbies, copper boxes standing out of both ends of the foyer.
  for (const [x0, x1, y0, y1] of [[FS - 0.5, 41.9, 26.4, 29.4], [-39.6, FN + 0.5, 25.6, 29.8]]) {
    box(copper, x0, x1, y0, y1, 0, 2.3)
    box(dark, x0 - 0.15, x1 + 0.15, y0 - 0.5, y1 + 0.1, 2.3, 2.5)
    new Wall([x0, y0], [x1, y0]).rect(glass, 0.35, x1 - x0 - 0.35, 0.1, 2.1, 0.1)
  }

  // ---------------------------------------------------------------- promenade
  for (const p of DECK) {
    face(oak, p, [0, 0, 1]); face(dark, p.map(([x, y, z]): V3 => [x, y, z - 0.6]), [0, 0, -1])
  }
  // The foot of each ramp stands on the quay: solid down to the water, with its end closed.
  // [toe, head] of the outer and of the inner side; the solid part is the first SOLID of the length.
  const SOLID = 0.36
  for (const [a, b, c, d] of [[[91.5, 8.7, S_END], [64.6, 28.2, D0], [76.7, 8.9, S_END], [50.3, 22.9, D0]], [[-56.2, 9.2, N_END], [-49, 27.6, D0], [-63, 9.3, N_END], [-57.8, 29.5, D0]]] as V3[][]) {
    const mid = (p: V3, q: V3): V3 => [p[0] + (q[0] - p[0]) * SOLID, p[1] + (q[1] - p[1]) * SOLID, p[2] + (q[2] - p[2]) * SOLID]
    const e = mid(a, b), f = mid(c, d), low = (p: V3): V3 => [p[0], p[1], -FOOT], dz = (p: V3, h: number): V3 => [p[0], p[1], p[2] + h]
    const o: V3 = [a[0] - c[0], a[1] - c[1], 0], back: V3 = [0, 1, 0]
    face(brick, [dz(a, -0.6), dz(e, -0.6), low(e), low(a)], o); face(brick, [dz(c, -0.6), dz(f, -0.6), low(f), low(c)], [-o[0], -o[1], 0])
    face(brick, [dz(e, -0.5), dz(f, -0.5), low(f), low(e)], back)
    // A short slope takes the oak down to the ground as the viewer fills it in under the model.
    const [len, fall] = a[2] === S_END ? [3.3, 0.84] : [2.8, 0.62], run = (p: V3): V3 => [p[0], p[1] - len, p[2] - fall], g = run(a), h = run(c), side: V3 = [Math.sign(o[0]), 0, 0]
    face(oak, [a, c, h, g], [0, 0, 1]); face(brick, [a, low(a), low(g), g], side); face(brick, [c, low(c), low(h), h], [-side[0], 0, 0]); face(brick, [g, h, low(h), low(g)], [0, -1, 0])
  }
  const post = (x: number, y: number, z: number, lx: number, ly: number) => {
    const r = 0.17, sq: XY[] = [[-r, -r], [r, -r], [r, r], [-r, r]]
    dark.loft([sq.map(([a, b]): V3 => [x + lx + a, y + ly + b, -FOOT]), sq.map(([a, b]): V3 => [x + a, y + b, z - 0.55])])
  }
  EDGES.forEach((e, n) => {
    for (let i = 0; i < e.length - 1; i++) {
      const a = e[i], b = e[i + 1], L = Math.hypot(b[0] - a[0], b[1] - a[1]), t: XY = [(b[0] - a[0]) / L, (b[1] - a[1]) / L]
      // Going south to north round the water side the water is on the right hand; on the inner edges, on the right too.
      const m: V3 = [t[1], -t[0], 0]
      const at = (p: V3, z: number, d: number): V3 => [p[0] + m[0] * d, p[1] + m[1] * d, p[2] + z]
      face(oak, [at(a, 0, 0), at(b, 0, 0), at(b, -0.2, 0), at(a, -0.2, 0)], m)
      face(dark, [at(a, -0.2, 0), at(b, -0.2, 0), at(b, -0.6, 0), at(a, -0.6, 0)], m)
      if (detail && n > 0 && L > 5) { // the low timber kerb along the inner edges
        const o = at(a, 0, -0.4), q = at(b, 0, -0.4), h = 0.25
        face(oak, [at(a, h, 0), at(b, h, 0), [q[0], q[1], q[2] + h], [o[0], o[1], o[2] + h]], [0, 0, 1])
        face(oak, [at(a, 0, 0), at(b, 0, 0), at(b, h, 0), at(a, h, 0)], m)
        face(oak, [o, q, [q[0], q[1], q[2] + h], [o[0], o[1], o[2] + h]], [-m[0], -m[1], 0])
        for (const [p, i2, g] of [[a, o, -1], [b, q, 1]] as [V3, V3, number][]) face(oak, [p, i2, [i2[0], i2[1], i2[2] + h], at(p, h, 0)], [t[0] * g, t[1] * g, 0])
      }
      if (n === 0 && i === 6) continue // the straight front has its posts from the photo
      if (L < 4) continue
      const c = Math.round(L / (detail ? 3.4 : 5))
      for (let k = 0; k < c; k++) {
        const s = (k + 0.3 + 0.4 * rnd()) / c, z = a[2] + (b[2] - a[2]) * s
        if (z < N_END + SOLID * (D0 - N_END) + 0.05) continue // the solid foot of a ramp
        const lean = (rnd() - 0.5) * 1.5
        post(a[0] + (b[0] - a[0]) * s - m[0] * 0.6, a[1] + (b[1] - a[1]) * s - m[1] * 0.6, z, t[0] * lean, t[1] * lean)
      }
    }
  })
  FRONT_POSTS.forEach((x, i) => { post(x, 45.6, D0, [0.6, -0.4, 0.1, 0.8, -0.2][i % 5], -0.2); if (detail) post(x - 2, 41.5, D0, [-0.5, 0.7, 0.2][i % 3], 0.3) })
  // The shadow under the building: its own wall stands back below the foyer.
  for (const w of [new Wall([FS, YP], [FS, 36.5]), new Wall([FS, 36.5], [FN, 36.5]), new Wall([FN, 36.5], [FN, YP])]) for (let k = 0, c = Math.ceil(w.L / 6); k < c; k++) w.rect(dark, (k * w.L) / c, ((k + 1) * w.L) / c, -FOOT, D0)

  for (const p of [brick, copper, dark, glass, pane, oak]) for (let i = 0; i < p.pos.length; i += 3) p.pos[i + 1] += FOOT

  // Night: lights along the roof wash the copper from below, and the foyer lights the soffit.
  const wash = (p: V3, m: V3) => (p[2] > FOOT + ZT - 1 && Math.abs(m[2]) < 0.7 ? 0.85 - (0.4 * (p[2] - FOOT - ZT)) / (TZ - ZT) : 0)
  const soffit = (p: V3, m: V3) => (m[2] < -0.5 && Math.abs(p[2] - FOOT - ZS) < 0.1 ? 0.45 : 0)
  ship('Royal Danish Playhouse', detail ? 'copenhagen-skuespilhuset.detail' : 'copenhagen-skuespilhuset', [
    { part: brick, material: finish('skuespilhuset-brick', 0x736b67) },
    { part: copper, material: { ...finish('skuespilhuset-copper', 0x735a50), floodlight: wash } },
    { part: dark, material: { ...finish('skuespilhuset-frame', 0x4b4f50), floodlight: soffit } },
    { part: glass, material: { ...PALETTE.window, color: 0x4e5f63 } },
    { part: pane, material: { name: 'window-2', color: 0x89a3a2, roughness: 0.35 } },
    { part: oak, material: finish('skuespilhuset-oak', 0xbcb4a8) },
  ], { bearing: 114.4, osm: 'way/25701472', height: TZ + FOOT }, detail ? 40000 : 6500, detail ? 1_500_000 : 250_000)
}

if (import.meta.main) { build(false); build(true) }
