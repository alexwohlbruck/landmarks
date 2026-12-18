/**
 * Kattwykbrücke (1973), the vertical-lift bridge over the Süderelbe between
 * Moorburg and Wilhelmsburg, Hamburg — procedural, CC0-1.0, no textures.
 * bun generators/hamburg-kattwykbruecke.ts
 *
 * The whole old bridge as one placement, inside its OSM man_made=bridge
 * outline (way/610529301, 288 m by 12.8 m): two sky-blue steel lift towers on
 * pill-shaped river piers, each a portal of two deep box legs with
 * crossbeams, the raised counterweights and a cream machine house on top;
 * the yellow parallel-chord Warren truss of the lift span between them, shown
 * lowered; the two yellow trapezoidal Warren trusses of the side spans; the
 * blue floor under the roadway; the walkways outside the trusses; the red
 * control cabins on the towers' upstream (north-west) side. Writes a low model
 * and a detail model (top lateral bracing, portal bracing, floor beams, lift
 * ropes, railings on the walkways and the tower platforms), which a map draws
 * from detailZoom 16 up.
 *
 * Not drawn: the Neue Bahnbrücke Kattwyk (2020) 50-60 m to the north, a
 * separate lift bridge on its own piers with nothing above ground joining it
 * to this one (OSM ways 764851282-284, lift piers 785708241/242); the fender
 * dolphins in the river; the abutment way/610529149 west of the outline.
 *
 * Frame: x across the bridge (+x to the south-east, the right going
 * north-east), y along it (bearing 65.28, the outline's long edges), z up,
 * metres. Anchor 9.9517386, 53.4943302, the outline's area centroid. The
 * towers stand at y = ±54.3 (the centres of the lift_pier ways 473419217 and
 * 473419218, 108.8 m apart; published span 106 m between bearings).
 *
 * Height. z = 0 is the Süderelbe's water as the map's terrain (Mapterhorn)
 * draws it (it reads 0.0 m, about NHN). Roadway built to: 10.6 m over that
 * water, level over the whole bridge (ESTIMATED: the published navigation
 * clearance with the span raised is 53 m and the lift 46 m, so 7 m clear
 * under the lowered span over mean high water; MThw about 2.1 m over the
 * map's water, as for the Köhlbrandbrücke in this batch; plus the 1.5 m
 * floor. Check: photo "Kattwykbrücke Hamburg 4" scales the floor's underside
 * at about a tenth of the tower's height over the water). The tower top,
 * published 70 m, is taken over the same MThw datum: 72.1 m. Check: the lift
 * span's top chord, raised the published 46 m, then reaches 66.3 m, the
 * machine house's underside (66.1 m), where a lift span stops. LGV's LoD2
 * service timed out, so no laser height was used. OSM has no height or ele on the
 * bridge; until ele tags are added (docs/bridge-heights.md) the map guesses
 * its roadway from the ground.
 *
 * Sources:
 * - OSM (ODbL): the outline way/610529301 (man_made=bridge,
 *   bridge:structure=truss, wikidata Q14552136), the lift piers
 *   way/473419217 and way/473419218 (bridge:support=lift_pier, 25.5 x 7.6 m
 *   pills); no building or building:part under the outline.
 * - LGV Hamburg orthophoto 2024 (DOP, 20 cm; Freie und Hansestadt Hamburg,
 *   LGV, Datenlizenz Deutschland Namensnennung 2.0, dl-de/by-2-0): the
 *   machine houses' roofs 16.7 x 6.2 m with three skylights, the red cabins
 *   (about 9.7 m along the bridge by 4 m) off the north-west end of both
 *   towers, the truss lines about 10 m apart, the walkways outside them.
 * - Mapterhorn terrain (as the map draws it): water (0) from y = -100 to
 *   100; the banks rise to 2.5 m (NE end) and 3.2 m (SW end) at the
 *   outline's ends. The ends stand on end walls footed on that ground.
 * - Published (de.wikipedia "Kattwykbrücke"): opened 21 March 1973; 290 m
 *   long; three openings; main span 106 m; 70 m high end portals (the
 *   towers); lift 46 m; navigation clearance 53 m and width 96 m; trapezoidal
 *   trusses over the side openings, a parallel-chord truss over the main
 *   opening hung from 32 steel ropes; road and rail together until 2020, road
 *   only since.
 * - Photos (Wikimedia Commons, all evidence):
 *   - "Kattwykbrücke Hamburg 1.jpg" to "... 5.jpg", NordNordWest,
 *     CC BY-SA 3.0 de (2012): the towers from the river (1-3, span raised),
 *     from the south-west bank, south side, with the span lowered (4) and along the roadway (5):
 *     two box legs to a tower, the crossbeams with platforms, the
 *     counterweight under the machine house, the house's proportions, the
 *     inclined end posts of the side spans, the red cabins, the colours.
 *     https://commons.wikimedia.org/wiki/File:Kattwykbr%C3%BCcke_Hamburg_1.jpg (… _2 … _5)
 *   - "Kattwykbrücke (Hamburg).1.phb.ajb.jpg" and
 *     "Kattwykbrücke (Hamburg).Mittelteil.phb.ajb.jpg", Ajepbah,
 *     CC BY-SA 3.0 de (2013): aerials; the lift span's ten Warren panels and
 *     its depth (about 9.5 m), the towers' solid narrow faces (about 5.6 m
 *     along the bridge), the side spans' panels.
 *     https://commons.wikimedia.org/wiki/File:Kattwykbr%C3%BCcke_(Hamburg).Mittelteil.phb.ajb.jpg
 *     https://commons.wikimedia.org/wiki/File:Kattwykbr%C3%BCcke_(Hamburg).1.phb.ajb.jpg
 *   - "Kattwykbrücke.jpg", Bernhard Diener, CC BY-SA 4.0 (2018): the tower's
 *     across face from the west approach.
 *     https://commons.wikimedia.org/wiki/File:Kattwykbr%C3%BCcke.jpg
 *   - "Kattwykbrücke", greenoid (Flickr), CC BY-SA 2.0 (2022): both bridges
 *     side by side; the old one's colours unchanged after 2020.
 *     https://www.flickr.com/photos/76254519@N08/52023258197
 * - Look-only (not used for shape): "Leuchtfeuer Elbe - Kattwykbrücke",
 *   sozl (Flickr), CC BY-NC-SA 2.0: the towers from afar.
 *
 * Replaces: the outline way/610529301 and the two lift piers the model
 * draws, way/473419217 and way/473419218.
 *
 * Estimated from the photos, scaled by the published heights:
 * - towers: top 72.1 m (published 70 m over MThw); machine house
 *   17 x 6.4 m, 6 m tall; legs 1.8 m across by 5.6 m along, outer faces
 *   8.4 m off the axis; counterweight 12 x 3.2 m, 9 m tall, hanging under
 *   the house (it is up while the span is down); crossbeams with platforms
 *   tops at 56.3, 47.0, 36.7 and 26.3 m (photo 4, scaled by the
 *   tower over the roadway); pier caps 4 m over the water;
 * - trusses: chord centre lines 4.8 m off the axis; lift span ten panels of
 *   10.3 m, top chord 9.2 m over the roadway; side spans eight panels of
 *   10.7 m, inclined end posts at both ends (trapezoidal; photos 1-3);
 *   floor 1.55 m deep under the roadway; walkways 1.1 m wide outside
 *   each truss (drawn in the concrete, not the map's path material, to
 *   leave a material for the windows);
 * - windows: a row on each across face of the machine houses (photos 4, 5)
 *   and a glazing band round the cabins (photo 2), in `window`;
 * - red cabins 9.6 x 4 m, 4.4 m tall, standing on a post on the pier's end
 *   at roadway level;
 * - colours from the daylight photos, pulled to the palette's lightness:
 *   towers sky blue, trusses pale lemon yellow, machine houses cream, cabins
 *   signal red, pier caps white concrete.
 *
 * Doubts:
 * - The side spans' diagonals: some photos read as a double Warren; drawn as
 *   a single Warren with the panel count from the aerial.
 * - The piers' sheet-pile caissons (dark brown below the white caps) are
 *   drawn in the caps' concrete: the six materials go to the blue, yellow,
 *   cream, red, concrete and the windows.
 * - Night: no night photo was found. The machine houses' windows and the
 *   manned control cabins' glazing glow (`window`); the road lamps hanging
 *   in the trusses are not drawn (no material left).
 * - Bearings, the rope sheaves, signal lights, the overhead line and the
 *   KATTWYKBRÜCKE lettering on the portals are not drawn.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { finish } from './palette'
import { footedLoft, merged, piecewise } from './bridge-kit'
import { beam, box, countParts, one } from './sf-golden-gate-bridge'

// ---- Frame and evidence ----------------------------------------------------------

const BEARING = 65.28
const R = 10.6                      // the roadway (estimated; see the header)
const END = 143.9                   // the outline's ends, ±y
const TOWER = 54.3                  // tower centres, ±y (OSM lift piers)
const TOP = 72.1                    // tower top (published 70 m, over MThw: +2.1)
const HOUSE0 = 66.1                 // machine house underside
const LEG_IN = 6.6, LEG_OUT = 8.4   // legs' faces, across
const LEG_HALF = 2.8                // legs' half-depth along the bridge
const TRUSS = 4.8                   // truss chord centre lines, ±x
const TRUSS_H = 9.2                 // top chord centre over the roadway
const DECK = 6.4                    // half the floor's width (the outline)
const WALK_IN = 5.3                 // walkways from here out to 6.3

/** The map's ground (Mapterhorn, metres over its water) along the bridge. */
const groundY = piecewise([[-150, 4.8], [-140, 3.2], [-130, 1.7], [-120, 0.7], [-110, 0.2], [-100, 0],
  [100, 0], [110, 0.2], [120, 0.6], [130, 1.4], [140, 2.5], [150, 3.7]])
const ground = (_x: number, y: number) => groundY(y)

// ---- Parts --------------------------------------------------------------------------

const blue = new Part(), yellow = new Part(), cream = new Part(), red = new Part(), concrete = new Part(), glazing = new Part()
const B = one(blue), Y = one(yellow), C = one(cream), RD = one(red), K = one(concrete), G = one(glazing)

/** A truss member in the plane x = const: w in the plane, t across. */
const member = (a: V3, b: V3, w: number, t: number) => beam(Y, a, b, w, t, [1, 0, 0])

/**
 * One truss plane at x: bottom panel points `bot`, top panel points `top`,
 * the top chord from top[0] to top[last], the bottom chord from bot[0] to
 * bot[last], diagonals zigzagging bot0-top0-bot1-…, and verticals at the ends
 * where a top point stands over a bottom one.
 */
function trussPlane(x: number, bot: number[], top: number[], detail: boolean) {
  const zb = R - 0.2, zt = R + TRUSS_H
  const chord = detail ? 0.75 : 0.9, web = detail ? 0.55 : 0.75
  member([x, bot[0], zb], [x, bot[bot.length - 1], zb], chord, 0.8)
  member([x, top[0], zt], [x, top[top.length - 1], zt], chord, 0.8)
  // the zigzag
  const pts: V3[] = [
    ...bot.map((y) => [x, y, zb] as V3),
    ...top.filter((t) => bot.every((b) => Math.abs(t - b) > 0.5)).map((y) => [x, y, zt] as V3),
  ].sort((a, b) => a[1] - b[1])
  for (let i = 0; i + 1 < pts.length; i++) {
    if (pts[i][2] === pts[i + 1][2]) continue
    member(pts[i], pts[i + 1], web, 0.62)
  }
  // verticals where a top point stands over a bottom one
  for (const t of top) for (const b of bot) if (Math.abs(t - b) < 0.5) member([x, b, zb], [x, t, zt], chord, 0.7)
}

/** Panel points from a to b in n panels. */
const panels = (a: number, b: number, n: number) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n)

function trusses(detail: boolean) {
  // Lift span: parallel chords, ten panels, verticals at both ends.
  const L0 = -TOWER + LEG_HALF + 0.3, L1 = TOWER - LEG_HALF - 0.3
  const lb = panels(L0, L1, 10)
  const lt = [L0, ...lb.slice(0, -1).map((y, i) => (y + lb[i + 1]) / 2), L1]
  // Side spans: trapezoidal, eight panels, inclined end posts at both ends.
  const S0 = TOWER + LEG_HALF + 0.3, S1 = END - 0.6
  const sb = panels(S0, S1, 8)
  const st = sb.slice(0, -1).map((y, i) => (y + sb[i + 1]) / 2)
  const spans: [number[], number[]][] = [
    [lb, lt],
    [sb, st],
    [sb.map((y) => -y).reverse(), st.map((y) => -y).reverse()],
  ]
  for (const [bot, top] of spans) {
    for (const s of [-1, 1]) trussPlane(s * TRUSS, bot, top, detail)
    // transverse struts over the roadway at the top panel points
    const zt = R + TRUSS_H
    const strutAt = detail ? top : top.filter((_, i) => i % 2 === 0 || i === top.length - 1)
    for (const y of strutAt) beam(Y, [-TRUSS, y, zt], [TRUSS, y, zt], 0.6, 0.5, [0, 1, 0])
    if (detail) {
      // top lateral bracing: an X in each top panel
      for (let i = 0; i + 1 < top.length; i++) {
        beam(Y, [-TRUSS + 0.4, top[i], zt + 0.05], [TRUSS - 0.4, top[i + 1], zt + 0.05], 0.3, 0.3, [0, 0, 1])
        beam(Y, [TRUSS - 0.4, top[i], zt - 0.05], [-TRUSS + 0.4, top[i + 1], zt - 0.05], 0.3, 0.3, [0, 0, 1])
      }
      // portal knee braces at the end verticals / end posts
      for (const y of [top[0], top[top.length - 1]]) for (const s of [-1, 1])
        beam(Y, [s * (TRUSS - 0.3), y, zt - 3.2], [s * (TRUSS - 2.2), y, zt - 0.3], 0.4, 0.4, [0, 1, 0])
    }
  }
}

// ---- Floor, walkways, end walls ---------------------------------------------------------

function floor(detail: boolean) {
  // The floor's box under the roadway: its top 0.35 m under the map's road.
  box(B, -DECK, DECK, -END, END, R - 1.9, R - 0.35, { r: 0 })
  // Walkways outside the trusses (the model's own walking surfaces).
  for (const s of [-1, 1]) {
    const [x0, x1] = s < 0 ? [-DECK + 0.1, -WALK_IN] : [WALK_IN, DECK - 0.1]
    box(K, x0, x1, -END + 0.1, END - 0.1, R - 0.6, R + 0.15, { r: 0 })
    if (detail) {
      const xr = s * (DECK - 0.25)
      beam(B, [xr, -END + 0.3, R + 1.15], [xr, END - 0.3, R + 1.15], 0.14, 0.14, [1, 0, 0])
      for (let y = -END + 0.3; y <= END - 0.2; y += (2 * END - 0.6) / 72)
        beam(B, [xr, y, R + 0.1], [xr, y, R + 1.1], 0.12, 0.12, [1, 0, 0])
    }
  }
  if (detail) {
    // floor beams under the floor at the panel rhythm
    for (let y = -END + 3; y < END - 2; y += 5.35)
      if (Math.abs(Math.abs(y) - TOWER) > LEG_HALF + 0.5) box(B, -DECK + 0.3, DECK - 0.3, y - 0.3, y + 0.3, R - 2.5, R - 1.8, { r: 0 })
  }
  // End walls under the deck's ends, footed on the banks.
  for (const s of [-1, 1]) {
    const y0 = s < 0 ? -END + 0.2 : END - 2.6, y1 = s < 0 ? -END + 2.6 : END - 0.2
    const plan: [number, number][] = [[-DECK + 0.2, y0], [DECK - 0.2, y0], [DECK - 0.2, y1], [-DECK + 0.2, y1]]
    footedLoft(concrete, ground, [{ plan, z: 'ground' }, { plan, z: R - 1.0 }], 2.5)
  }
}

// ---- Towers ----------------------------------------------------------------------------------

/** A pill: two semicircles of radius r at x = ±(half - r), CCW from above. */
function pill(yc: number, half: number, r: number, seg = 8): [number, number][] {
  const out: [number, number][] = []
  for (const s of [1, -1]) {
    const cx = s * (half - r)
    for (let i = 0; i <= seg; i++) {
      const a = (s > 0 ? -Math.PI / 2 : Math.PI / 2) + (Math.PI * i) / seg
      out.push([cx + r * Math.cos(a), yc + r * Math.sin(a)])
    }
  }
  return out
}

function tower(yc: number, detail: boolean) {
  // The river pier: a white concrete pill 25.5 x 7.6 m, cap 4 m over the water.
  footedLoft(concrete, ground, [{ plan: pill(yc, 12.75, 3.8, detail ? 8 : 6), z: 'ground' }, { plan: pill(yc, 12.75, 3.8, detail ? 8 : 6), z: 4.0 }], 3)
  const y0 = yc - LEG_HALF, y1 = yc + LEG_HALF
  // Two deep box legs from the pier to the machine house.
  for (const s of [-1, 1]) {
    const [x0, x1] = s < 0 ? [-LEG_OUT, -LEG_IN] : [LEG_IN, LEG_OUT]
    box(B, x0, x1, y0, y1, 3.9, HOUSE0 + 0.2, { r: 0.3 })
  }
  // Under the floor: a cross girder on the pier, the floor resting on it.
  box(B, -LEG_IN - 0.2, LEG_IN + 0.2, yc - 2.4, yc + 2.4, 3.9, R - 1.7, { r: 0 })
  // Crossbeams with their platforms.
  for (const [za, zb] of [[54.7, 56.3], [45.4, 47.0], [35.1, 36.7], [24.7, 26.3]]) {
    box(B, -LEG_IN - 0.2, LEG_IN + 0.2, yc - 2.4, yc + 2.4, za, zb, { r: 0 })
    if (detail) for (const sy of [-1, 1]) {
      const yr = yc + sy * 2.3
      beam(B, [-LEG_IN + 0.1, yr, zb + 1.1], [LEG_IN - 0.1, yr, zb + 1.1], 0.12, 0.12, [0, 1, 0])
      for (let x = -LEG_IN + 0.4; x <= LEG_IN - 0.3; x += (2 * LEG_IN - 0.8) / 8)
        beam(B, [x, yr, zb - 0.05], [x, yr, zb + 1.1], 0.12, 0.12, [0, 1, 0])
    }
  }
  // The counterweight, up under the house while the span is down.
  box(B, -6.0, 6.0, yc - 1.6, yc + 1.6, 56.6, HOUSE0, { r: 0.15 })
  // The machine house and its grey roof.
  box(C, -8.5, 8.5, yc - 3.2, yc + 3.2, HOUSE0, TOP - 0.3, { r: 0.3 })
  box(K, -8.2, 8.2, yc - 2.9, yc + 2.9, TOP - 0.35, TOP, { r: 0.2 })
  // The red control cabin off the upstream (north-west) end, on a post from the pier.
  box(B, -11.6, -9.4, yc - 1.4, yc + 1.4, 3.9, R + 0.6, { r: 0.2 })
  box(RD, -12.6, -LEG_OUT - 0.15, yc - 4.8, yc + 4.8, R + 0.5, R + 4.9, { r: 0.3 })
  box(RD, -12.8, -LEG_OUT - 0.15, yc - 5.0, yc + 5.0, R + 4.9, R + 5.3, { r: 0.2 })
  // The cabin's glazing band on its outer face and both ends, 6 cm proud.
  box(G, -12.66, -12.3, yc - 4.2, yc + 4.2, R + 2.0, R + 4.3, { r: 0 })
  for (const sy of [-1, 1]) {
    const yf = yc + sy * 4.8
    box(G, -12.1, -9.2, sy < 0 ? yf - 0.06 : yf - 0.3, sy < 0 ? yf + 0.3 : yf + 0.06, R + 2.0, R + 4.3, { r: 0 })
  }
  // The machine house's window row, on both across faces, 6 cm proud.
  for (const sy of [-1, 1]) {
    const yf = yc + sy * 3.2
    box(G, -2.1, 2.1, sy < 0 ? yf - 0.06 : yf - 0.3, sy < 0 ? yf + 0.3 : yf + 0.06, TOP - 2.6, TOP - 1.5, { r: 0 })
  }
  if (detail) {
    // Lift ropes from the house down to the lift span's ends (four a tower).
    // They hang inside the house's footprint and land in the span's end node.
    const yEnd = yc - Math.sign(yc) * 3.0
    for (const s of [-1, 1]) for (const dx of [-0.22, 0.22])
      beam(B, [s * (TRUSS + 0.1 + dx), yEnd, HOUSE0 + 0.3], [s * (TRUSS + 0.1 + dx), yEnd, R + TRUSS_H], 0.26, 0.26, [0, 1, 0], 4)
  }
}

// ---- Build --------------------------------------------------------------------------------------

function build(detail: boolean) {
  for (const p of [blue, yellow, cream, red, concrete, glazing]) { p.pos.length = 0; p.nrm.length = 0; p.uv.length = 0 }
  trusses(detail)
  floor(detail)
  for (const yc of [-TOWER, TOWER]) tower(yc, detail)
}

const BLUE = finish('tower-blue', 0x5b8bcb, 0.6)
const YELLOW = finish('truss-yellow', 0xd8cc63, 0.6)
const CREAM = finish('machine-house', 0xe2d9ae)
const RED = finish('cabin-red', 0xb9473d)
const CONCRETE = finish('concrete', 0xdcd9d0)
const WINDOW = finish('window', 0x64798a, 0.35)

const extras = {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the outline centroid, on the water',
  bearing: BEARING, elevation: 0, roadway: R,
}

if (import.meta.main) {
  const out: [string, number, number][] = []
  for (const detail of [false, true]) {
    build(detail)
    const list = [
      { part: merged(blue), material: BLUE }, { part: merged(yellow), material: YELLOW },
      { part: merged(cream), material: CREAM }, { part: merged(red), material: RED },
      { part: merged(concrete), material: CONCRETE }, { part: merged(glazing), material: WINDOW },
    ]
    const file = detail ? 'hamburg-kattwykbruecke.detail.glb' : 'hamburg-kattwykbruecke.glb'
    const [maxTris, maxBytes] = detail ? [40000, 1536 * 1024] : [5000, 250 * 1024]
    const tris = countParts(list)
    const glb = writeGlb('Kattwykbrücke', list, extras)
    if (tris > maxTris) throw new Error(`${file}: ${tris} triangles, over ${maxTris}`)
    if (glb.length > maxBytes) throw new Error(`${file}: ${glb.length} bytes, over ${maxBytes}`)
    await Bun.write(new URL(`../models/${file}`, import.meta.url), glb)
    out.push([file, tris, glb.length])
  }
  for (const [f, t, b] of out) console.log(`${f}: ${t} triangles, ${b} bytes`)
}
