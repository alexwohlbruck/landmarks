/**
 * Former Craven Hotel, 614-618 South Elm Street, Greensboro, North Carolina,
 * about 1923, architect unknown. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/gso-craven-hotel.ts
 *
 * Writes the low and the detail model. Frame: x along the plot, y along Elm
 * Street (bearing 3.4), metres about the middle of OSM way/324689643. y = 0 is
 * the pavement at the south-east corner, the lowest ground; it rises about 0.5
 * to the north end of the front.
 *
 * PLAN: 27.6 by 15.0, from NC OneMap orthophotos of 2010 to now. OSM's outline
 *   (26.8 by 14.6) is up to 0.8 m short on the west and 0.3 m on the north.
 * HEIGHTS (no lidar covers Greensboro; none published): a camera fit of three
 *   photos solved together with that plan, residuals mostly under 3 px of 1920:
 *   front parapet 12.64, side parapet 12.3, window heads 10.0 and 7.13, sills
 *   8.4 and 5.2, shop cornice 4.45; each +/- 0.1. Check: the door of 616 is 2.05 m.
 * DUCTS: two large bare-metal ducts stand on the south wall in the photos of 2019
 *   and in the newest orthophoto, not in the one of 2016-19. Their distance from
 *   the wall is ESTIMATED from the parallax between photo and orthophoto.
 * ROOF: light membrane, light well, hatches and units from the newest
 *   orthophoto; heights ESTIMATED. The torn membrane hanging over the parapet in
 *   2019 is left out as a passing state.
 * UNSEEN: the west and north walls, drawn as plain brick. The north wall stands
 *   against a neighbour as tall in front and lower behind. The south wall's
 *   ground floor is partly behind cars and bins.
 * LEFT OUT: the white band's lettering, too faded to read (perhaps "PRINT..." and
 *   "COMPA..."); wall lanterns, wrought-iron vines on the doors, tenants' signs,
 *   railing, flower baskets, street lamps, wires.
 *
 * COLOUR: front of dark red brick, south wall of a lighter tan brick, as in every
 *   photo. The low model has six materials: roof, painted band and ducts share
 *   one pale grey, sills and coping the white, and dark brick and doors one brown.
 * METAL: the ducts, bare sheet metal that shines in both photos of that side.
 * NIGHT: windows only; no night photo was found.
 *
 * PHOTOS (evidence), https://commons.wikimedia.org/wiki/File:...
 *   Warren LeMay, CC0 (11 Oct 2019): Elm_Street,_Southside,_Greensboro,_NC_(...).jpg:
 *     48987513623, 48988072191, 48988268042, 48988268602
 * Aerials: NC OneMap, terms: free and unrestricted use.
 * FACTS: National Register nomination GF0042 (name, date, three storeys).
 */
import { Kit, type Hole, type Wall, type XY } from './dur-hill-building'
import { sash, segment } from './gso-cascade-saloon'
import { plate } from './gso-woolworth'
import { PALETTE, finish } from './palette'

const W = -14.2, E = 13.4, S = -7.4, N = 7.6
const FRONT = 12.64, SIDE = 12.3, RET = 1.55, T = 0.35, DECK = 11.35
const LEDGE: [number, number] = [10.7, 11.0]

function build(detail: boolean) {
  const low = { brick: finish('red-brown-brick', 0x9c6552), tan: finish('tan-brick', 0xba8f6b), white: finish('white-paint', 0xeeece4), dark: detail ? finish('charcoal', 0x4f5560) : finish('dark-brown', 0x5f4d47), window: { ...PALETTE.window, color: 0x7f97aa }, pale: finish('pale-grey', 0xcdd6d6) }
  const k = new Kit(detail ? { ...low, burnt: finish('dark-brick', 0x74503f), shop: finish('painted-brick', 0xae614a), cream: finish('cream-paint', 0xe4dcc8), stone: finish('tan-stone', 0xc2b294), duct: finish('sheet-metal', 0xd9d6cf, 0.42, 1), roof: { ...PALETTE.roof, color: 0xc3c5c0 } } : low, 'brick', detail)
  if (!detail) Object.assign(k.parts, { burnt: k.parts.dark, shop: k.parts.brick, cream: k.parts.white, stone: k.parts.white, duct: k.parts.pale, roof: k.parts.pale })
  const P = k.parts, south = k.wall([W, S], [E, S]), front = k.wall([E, S], [E, N]), north = k.wall([E, N], [W, N]), west = k.wall([W, N], [W, S]), L = front.L

  // ---- Front: two rows of six sash windows in plain brick
  const SHOP = 4.05, WIN = [1.7, 4.1, 6.4, 8.45, 10.74, 13.17]
  const holes = WIN.flatMap((s) => [[8.4, 10.0], [5.2, 7.13]].map(([z0, z1]): Hole => ({ s, w: 1.0, z0, z1, depth: 0.12, sheet: 'window' })))
  front.face(0, L, SHOP, FRONT - 0.12, holes)
  for (const h of holes) {
    if (detail) { sash(front, h.s, 0.5, h.z0, h.z1, -0.12, 'cream', 'cream', 0.1); front.rect('shop', h.s - 0.5, h.s + 0.5, h.z1, h.z1 + 0.2, 0.012) }
    front.block(detail ? 'burnt' : 'dark', h.s - 0.5, h.s + 0.5, h.z0 - 0.09, h.z0, 0, 0.04, true)
  }
  front.rect('pale', 3.6, 11.25, 7.22, 8.29, 0.02)

  // ---- Shops: white timber and glass between brick piers, under a striped cornice
  const D = -0.12, HEAD = 3.75, SILL = 0.45, bays: [number, number][] = [[1.15, 6.97], [7.85, 14.05]]
  for (const [a, b] of [[0, 1.15], [6.97, 7.85], [14.05, L]]) front.rect('shop', a, b, 0, SHOP)
  for (const [a, b] of bays) { front.rect('white', a, b, 0, HEAD, D); front.cross('shop', a, 0, HEAD, D, 0, true); front.cross('shop', b, 0, HEAD, D, 0, false) }
  const pane = (a: number, b: number, z0: number, z1: number, m = 'window', d = 0.02) => front.rect(m, a, b, z0, z1, D + d)
  if (detail) {
    for (const [a, b] of [[1.3, 2.2], [2.35, 3.25], [3.4, 4.3], [4.6, 5.6], [5.9, 6.85], [8.02, 9.0], [9.32, 10.3], [10.6, 11.6], [11.9, 12.9]]) pane(a, b, 3.27, 3.68)
    // Carriage doors, two tall sashes, the door of 616, its shop window over brick, and the hotel stair's door.
    pane(1.65, 3.98, 0.12, 2.7, 'dark'); pane(2.8, 2.83, 0.12, 2.7, 'white', 0.03)
    for (const c of [2.25, 3.4]) { pane(c - 0.45, c + 0.45, 1.8, 2.58, 'window', 0.03); for (const e of [-0.15, 0.15]) pane(c + e - 0.02, c + e + 0.02, 1.8, 2.58, 'dark', 0.04); pane(c - 0.45, c + 0.45, 2.17, 2.21, 'dark', 0.04) }
    for (const [a, b] of [[4.62, 5.58], [5.88, 6.82]]) { pane(a, b, 0.85, 3.0); pane(a, b, 1.98, 2.06, 'white', 0.03) }
    pane(8.12, 9.0, SILL - 0.1, 2.42, 'dark'); pane(8.24, 8.88, 1.35, 2.3, 'window', 0.03)
    for (const [a, b] of [[9.32, 11.05], [11.13, 12.95]]) pane(a, b, 1.0, 2.92)
    front.block('shop', 9.25, 13.0, 0, 0.9, D, 0)
    pane(13.12, 13.92, SILL, 2.35, 'dark'); pane(13.12, 13.92, 2.5, 2.92)
    front.block('burnt', 7.8, 9.25, 0, SILL - 0.1, D, 0.5)
  } else {
    for (const [a, b, z0, z1] of [[1.3, 6.85, 3.25, 3.7], [8.0, 12.9, 3.25, 3.7], [4.6, 6.85, 0.85, 3.0], [9.3, 12.95, 1.0, 2.92]]) pane(a, b, z0, z1)
    pane(1.65, 3.98, 0, 2.7, 'dark'); pane(8.12, 9.0, 0, 2.42, 'dark'); pane(13.12, 13.92, 0, 2.35, 'dark'); front.rect('shop', 9.25, 13.0, 0, 0.9, D + 0.03)
  }
  front.block('white', 0.35, L - 0.35, HEAD, SHOP, D, 0.08, true)
  front.block('dark', -0.05, L + 0.05, SHOP, 4.38, 0, 0.2, true)
  front.block('white', -0.12, L + 0.12, 4.38, 4.47, 0, 0.38, true)
  for (let i = 0; i <= 25; i++) {
    // White modillions with dark gaps as wide as themselves.
    const s = -0.02 + (i * (L + 0.04)) / 25, a = Math.max(-0.12, s - 0.16), b = Math.min(L + 0.12, s + 0.16)
    if (detail) front.block('white', a, b, SHOP + 0.02, 4.38, 0.2, 0.32, true); else front.rect('white', a, b, SHOP, 4.38, 0.22)
  }
  if (detail) for (const s of [0.55, L - 0.55]) front.block('white', s - 0.13, s + 0.13, 3.62, SHOP, 0, 0.18, true)

  // ---- South wall: arched windows in tan brick, seven bays
  const BAYS = [3.0, 6.65, 10.3, 14.05, 17.8, 21.45, 25.3], hw = 0.48
  const hole = (s: number, z0: number, z1: number, h = hw): Hole => ({ s, w: 2 * h, z0, z1, depth: 0.16, sheet: 'window' })
  const upper = BAYS.flatMap((s) => [hole(s, 8.42, 9.95), hole(s, 5.2, 7.0)]), ground = BAYS.filter((_, i) => i !== 1 && i !== 3).map((s) => hole(s, 1.2, 3.7))
  const small = hole(6.7, 2.5, 3.6, 0.4)
  south.face(0, south.L, 0, 4.5, [...ground, small], 'tan'); south.face(0, south.L, 4.5, SIDE - 0.1, upper, 'tan')
  for (const h of [...upper, ...ground, small]) {
    const a = h.s - h.w / 2, b = h.s + h.w / 2
    plate(P.white, south, segment(a, b, h.z1, 0.2, detail ? 5 : 3), 0.012)
    south.block('stone', a - 0.12, b + 0.12, h.z0 - 0.14, h.z0, 0, 0.09, true)
    if (!detail) continue
    sash(south, h.s, h.w / 2, h.z0, h.z1, -0.16, 'white', 'white', 0.09)
    if (ground.includes(h)) south.rect('white', a, b, 3.0, 3.14, -0.12)
    // Rowlock arch over the head.
    const arc = segment(a - 0.02, b + 0.02, h.z1 + 0.02, 0.21, 5).slice(2), far = segment(a - 0.12, b + 0.12, h.z1 + 0.14, 0.32, 5).slice(2)
    for (let i = 0; i < 5; i++) plate(P.burnt, south, [arc[i], arc[i + 1], far[i + 1], far[i]], 0.014)
  }
  south.rect('white', 5.95, 7.2, 0.1, 2.05, 0.02)
  south.block('pale', 13.4, 14.65, 1.0, 3.2, 0, 0.04)

  // ---- Brick ornament: soldier ledge round both fronts, a corbel table, rusticated corners
  for (const w of [front, south]) {
    const isFront = w === front, z = isFront ? 0 : -0.05
    const a = isFront ? -0.1 : 0, b = isFront ? w.L : w.L + 0.1
    w.block(detail ? 'burnt' : 'dark', a, b, LEDGE[0] + z, LEDGE[1] + z, 0, 0.1, true)
    const c0 = isFront ? 0.95 : 0, c1 = isFront ? L - 1.0 : south.L - 1.25, up = isFront ? 0 : 0.08
    if (!detail) { w.block('dark', c0, c1, 11.45 + up, 11.87 + up, 0, 0.13, true); continue }
    w.rect('dark', a, b, LEDGE[0] + z + 0.13, LEDGE[0] + z + 0.16, 0.106)
    w.block('burnt', c0, c1, 11.4 + up, 11.52 + up, 0, 0.06, true); w.block(isFront ? 'brick' : 'tan', c0, c1, 11.74 + up, 11.87 + up, 0, 0.17, true)
    const n = Math.round((c1 - c0) / 0.45)
    for (let i = 0; i < n; i++) { const s = c0 + ((i + 0.5) / n) * (c1 - c0); w.block('burnt', s - 0.11, s + 0.11, 11.52 + up, 11.74 + up, 0, 0.13, true) }
    for (const s of isFront ? [2.9, 6.05, 9.0, 12.0] : [2.8, 6.6, 10.2, 21.4, 25.3]) w.rect('dark', s - 0.14, s + 0.14, 11.02 + z, 11.18 + z, 0.012)
  }
  if (detail) {
    // Raised courses at the corners, grooves between them; painted red beside the shops.
    for (let z = 0.35; z < 10.5; z += 0.35) {
      if (z > 3.6 && z < 4.4) continue
      const m = z < 3.7 ? 'shop' : 'brick', q = z < 3.7 ? 1.1 : 0.58
      front.block(m, 0, q, z, z + 0.29, 0, 0.035, true); front.block(m, L - q, L, z, z + 0.29, 0, 0.035, true)
      south.block(z < 4.2 ? 'shop' : 'tan', south.L - (z < 4.2 ? 0.85 : 0.58), south.L, z, z + 0.29, 0, 0.035, true)
      if (z < 3.6) front.block('shop', 7.0, 7.82, z, z + 0.29, 0, 0.035, true)
    }
    for (const [a, b] of [[0, 0.57], [L - 0.62, L]]) front.block('brick', a, b, LEDGE[1], 12.15, 0, 0.05)
    south.rect('shop', south.L - 0.85, south.L, 0, 4.38, 0.01)
  }

  // ---- Party walls, parapets and coping
  north.rect('brick', 0, north.L, 0, SIDE - 0.1); west.rect('tan', 0, west.L, 0, SIDE - 0.1)
  const cope = (w: Wall, a: number, b: number, z: number) => { w.rect('stone', a, b, z - 0.12, z, 0.03); w.level('stone', a, b, z, -T, 0.03); w.level('stone', a, b, z - 0.12, 0, 0.03, false); w.behind('brick', a, b, DECK, z, -T) }
  cope(front, 0, L, FRONT); cope(west, 0, west.L, SIDE)
  for (const [w, a, b, tall0, tall1, end] of [[south, 0, south.L - RET, south.L - RET, south.L, false], [north, RET, north.L, 0, RET, true]] as [Wall, number, number, number, number, boolean][]) {
    cope(w, a, b, SIDE); cope(w, tall0, tall1, FRONT)
    w.rect(w === south ? 'tan' : 'brick', tall0, tall1, SIDE - 0.1, FRONT - 0.12)
    w.cross('stone', end ? RET : tall0, SIDE, FRONT, -T, 0.03, end)
  }
  const inner: XY[] = [[W + T, S + T], [E - T, S + T], [E - T, N - T], [W + T, N - T]]
  k.lid(inner, DECK, 'roof')
  const box = (x: number, y: number, hx: number, hy: number, h: number, m: string, top = m) => k.box([[x - hx, y - hy], [x + hx, y - hy], [x + hx, y + hy], [x - hx, y + hy]], DECK, DECK + h, m, top)
  // The light well at the party wall, as a dark opening in a low kerb; hatches and units.
  box(-4.3, 6.1, 1.8, 1.12, 0.3, 'roof', 'dark'); box(9.8, 0, 1.05, 0.75, 1.1, 'white')
  if (detail) { for (const [x, y] of [[3.3, 5.3], [6.5, 4.4]]) box(x, y, 0.45, 0.7, 0.3, 'dark'); for (const y of [4.3, 5.8]) box(-10.8, y, 0.45, 0.45, 0.9, 'white') }

  // ---- Two kitchen ducts up the south wall and over the parapet
  const d0 = 0.15, d1 = 0.52, up = 13.0
  for (const c of [12.9, 15.75]) {
    const a = c - 0.31, b = c + 0.31, z0 = c < 14 ? 3.75 : 3.15
    south.block('duct', a, b, z0, up, d0, d1, true); south.behind('duct', a, b, z0, up, d0)
    // Over the wall and down to the roof.
    south.rect('duct', a, b, 12.5, up, d0); south.level('duct', a, b, up, -3.2, d0); south.level('duct', a, b, 12.5, -3.2, d0, false)
    south.cross('duct', a, 12.5, up, -3.2, d0, false); south.cross('duct', b, 12.5, up, -3.2, d0, true); south.behind('duct', a, b, DECK, up, -3.2)
    south.rect('duct', a, b, DECK, 12.5, -2.7); south.cross('duct', a, DECK, 12.5, -3.2, -2.7, false); south.cross('duct', b, DECK, 12.5, -3.2, -2.7, true)
    if (detail) for (const z of [6.2, 8.9]) for (const e of [a - 0.09, b + 0.02]) { south.block('dark', e, e + 0.07, z + 0.4, z + 0.48, 0, d1 + 0.04, true); plate(P.dark, south, [[e, z], [e + 0.07, z], [e + 0.07, z + 0.4], [e, z + 0.4]], 0.05, 0) }
  }
  {
    // The lower elbow slopes across to the second duct.
    const s0 = 12.59, s1 = 13.21, e = 15.44, p = (s: number, z: number, d: number) => south.p(s, z, d), D = P.duct
    D.quad(p(s0, 3.75, d1), p(e, 3.15, d1), p(e, 3.62, d1), p(s1, 3.75, d1)); D.quad(p(s1, 3.75, d0), p(e, 3.62, d0), p(e, 3.15, d0), p(s0, 3.75, d0))
    D.quad(p(s0, 3.75, d0), p(e, 3.15, d0), p(e, 3.15, d1), p(s0, 3.75, d1)); D.quad(p(s1, 3.75, d1), p(e, 3.62, d1), p(e, 3.62, d0), p(s1, 3.75, d0))
  }
  return k
}

if (import.meta.main) {
  for (const detail of [false, true]) await build(detail).write('gso-craven-hotel', `gso-craven-hotel${detail ? '.detail' : ''}.glb`, 0, 0)
}
