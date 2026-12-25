/**
 * Copenhagen City Hall (Københavns Rådhus) — procedural, CC0-1.0, no
 * textures. Writes the low model and the detail model.
 * bun generators/copenhagen-city-hall.ts
 *
 * Martin Nyrop's city hall of 1892–1905, National Romantic with Siena's
 * town hall in mind: a palace block to the square with corner oriels, a
 * gilded Absalon over the portal and a battlemented wall standing behind
 * its roof; two long wings and three cross ranges around a glazed hall and
 * an open garden court; and the clock tower on the Vester Voldgade side.
 *
 * Map frame: x = model east, y = model north, z up, metres. Placed at bearing
 * 311.5°: +y is the front to Rådhuspladsen (north-west), +x Vester Voldgade,
 * −x H.C. Andersens Boulevard. Anchor 12.570317, 55.675270, the outline's
 * centroid. The garden court is open to the ground. The shared wall, turning
 * and shipping helpers come from copenhagen-rosenborg.ts.
 *
 * Evidence
 * - OSM relation/52142 (outline with the court as its hole) and its parts
 *   985093983, 1011067031–1011067074, 1011444255–256, 1011532485–486: the
 *   plan, and the heights of roofs and battlements (front eaves 25, ledge 31,
 *   battlements 37–39, wings 19/29/32, court eaves 23, corner turrets 50,
 *   cross gable 37).
 * - Published: tower 105.6 m; architect; 1892–1905 (en.wikipedia
 *   "Copenhagen City Hall", which cites waymarking.com for the height).
 * - Photos, all Wikimedia Commons, all EVIDENCE:
 *   - Bob Collowan, "Town Hall of Copenhagen (aerial view).jpg", CC BY-SA 4.0 — from above, from the south-east.
 *     https://commons.wikimedia.org/wiki/File:Town_Hall_of_Copenhagen_(aerial_view).jpg
 *   - Jakub Hałun, "Copenhagen City Hall, view from Ny Carlsberg Glyptotek, 20220618 1135 7113.jpg", CC BY-SA 4.0 — the roofs and turrets from the south.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_City_Hall,_view_from_Ny_Carlsberg_Glyptotek,_20220618_1135_7113.jpg
 *   - Torbjorn Toby Jorgensen, "Copenhagen City Hall (46985271872).jpg", CC BY-SA 2.0 — the front at night.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_City_Hall_(46985271872).jpg
 *   - Jens Cederskjold from København S, Danmark, "Copenhagen City Hall - Københavns Rådhus (1892-1905).jpg", CC BY-SA 2.0 — the front, straight on.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_City_Hall_-_K%C3%B8benhavns_R%C3%A5dhus_(1892-1905).jpg
 *   - Peter Collins from Maidenhead, UK, "Copenhagen City Hall - Rådhushaven.jpg", CC BY-SA 2.0 — the court, stair tower and council range.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_City_Hall_-_R%C3%A5dhushaven.jpg
 *   - European Commission, "Copenhagen City Hall on Rådhuspladsen (City Hall Square) 2.jpg", CC BY 4.0 — from above the square.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_City_Hall_on_R%C3%A5dhuspladsen_(City_Hall_Square)_2.jpg
 *   - Ray Swi-hymn from Sijhih-Taipei, Taiwan, "Copenhagen Townhall 20190621.jpg", CC BY-SA 2.0 — the Vester Voldgade side.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_Townhall_20190621.jpg
 *   - Kieran Gallagher, "Copenhagen brick building.jpg", CC BY 2.0 — the rear front.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_brick_building.jpg
 *   - Dornum72, "Copenhagen townhall tower clock 4.jpg", CC BY-SA 3.0 — the tower top.
 *     https://commons.wikimedia.org/wiki/File:Copenhagen_townhall_tower_clock_4.jpg
 *   - Christian Bickel, "Kbh Rathaus 04.jpg", CC BY-SA 2.0 de — an oriel.
 *     https://commons.wikimedia.org/wiki/File:Kbh_Rathaus_04.jpg
 *   - Christian Bickel, "Kbh Rathaus Eingang.jpg", CC BY-SA 2.0 de — the portal.
 *     https://commons.wikimedia.org/wiki/File:Kbh_Rathaus_Eingang.jpg
 *   - Jorge Láscar from Melbourne, Australia, "Københavns Rådhus (37896574981).jpg", CC BY 2.0 — the south-west gable.
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavns_R%C3%A5dhus_(37896574981).jpg
 *   - Jorge Láscar from Melbourne, Australia, "Københavns Rådhus - Copenhagen City Hall (37866795452).jpg", CC BY 2.0 — the south corner.
 *     https://commons.wikimedia.org/wiki/File:K%C3%B8benhavns_R%C3%A5dhus_-_Copenhagen_City_Hall_(37866795452).jpg
 *   - Photo Gallery, "Ratusz w Kopenhadze I.jpg", CC BY-SA 4.0 — the council range from the garden.
 *     https://commons.wikimedia.org/wiki/File:Ratusz_w_Kopenhadze_I.jpg
 *   - Nils Jepsen /user:Nico, "Rådhushaven København.jpg", CC BY-SA 4.0 — the wings around the court.
 *     https://commons.wikimedia.org/wiki/File:R%C3%A5dhushaven_K%C3%B8benhavn.jpg
 *
 * Measured, scaled by the OSM widths and the 105.6 m: the front's storeys and
 * window columns, ledge, watchmen and pipes on Cederskjold's straight view;
 * the tower's stages (balcony 59, clock centre 65.4, eaves 70.4, bell stage
 * 77.7–83, spire foot 97) on the same view and Dornum72's close one.
 *
 * Estimated: storey heights and window columns on the wings and in the court
 * (spread evenly over counted or estimated bays); the rear turrets' tips; the
 * spired turret beside the tower; the pitch of the hall's glass roof.
 *
 * Simplified: glazing bars reduced to one cross; brick patterns, wall ties,
 * corbel arches and dragons left out; crowns and statues as plain figures.
 * The forecourt wall, lamp posts and flagpoles in front, the garden and its
 * fountain are not part of the building.
 *
 * Doubts: the front turrets' spires look brown in some photos and green in
 * others, and are green here. The low model has fewer battlements on the
 * rear wings than the detail model.
 *
 * Ground: heights are above the pavement at the rear (south-east); the square
 * in front lies about 1.9 m higher (Mapterhorn), so the portal's sill is at
 * 2.5. The map's terrain has a false pit of 2.5 m inside the south-west wing and
 * stands the model on its floor, so the walls run 2.65 m further down (FOOT)
 * and the model is 108.25 m tall with the vane at 105.6 over the pavement.
 *
 * Night: Jorgensen's photo shows the front, the front battlements and the
 * tower's top under warm floodlight and the dials lit; the floodlight mask
 * and the glowing dials follow it.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { type XY, Wall, arc, arched, face, figure, grow, ngon, prism, rectRing, ship, turned, up, wallsOf } from './copenhagen-rosenborg'

/** Depth of the foot below the south-east pavement (see "Ground" above). */
const FOOT = 2.65

function build(detail: boolean) {
  const brick = new Part(), pale = new Part(), slate = new Part(), copper = new Part(), win = new Part(), gilt = new Part()
  const q = detail ? 8 : 4

  // ---------------------------------------------------------------- plan
  const X = 37.15, YF = 64.4, YB = -64.4 // outer walls
  const XI0 = -26.9, XI1 = 29.6, YI = 50.4, YR = -57.5 // outer faces of the battlemented walls
  const T = 1.0 // their thickness
  const G0 = 8.85, G1 = 20.8 // the cross range: south-west gable, and the tower opposite
  const E1 = 25, E2 = 19.6 // eaves of the front block and of the rear wings
  const W1 = 37.1, W2 = 30.4 // wall-walk level of the battlements

  /** A window: pane, and in the detail model its frame and glazing cross. */
  function pane(w: Wall, u: number, hw: number, z0: number, z1: number, kind: 'white' | 'dark' | 'arch' | 'lunette' | 'twin' = 'white', d = 0) {
    const frame = kind === 'dark' ? slate : pale
    if (!detail) {
      if (kind === 'arch' && hw > 0.9) { w.poly(win, arched(u, hw, z0, z1 - hw, 3), d + 0.05); return }
      w.rect(win, u - hw, u + hw, z0, z1, d + 0.05)
      return
    }
    const f = 0.14, b = 0.065
    if (kind === 'arch') {
      const sp = z1 - hw
      w.poly(frame, arched(u, hw + f, z0 - f, sp, 7), d + 0.09)
      w.poly(win, arched(u, hw, z0, sp, 7), d + 0.12)
      w.rect(frame, u - b, u + b, z0, z1 - 0.05, d + 0.15); w.rect(frame, u - hw, u + hw, sp - b, sp + b, d + 0.15)
      return
    }
    if (kind === 'lunette') {
      // A square light under a dark round-headed panel.
      const top = z1 - hw * 0.8
      w.poly(slate, arched(u, hw + 0.12, z0, top, 7).map(([a, z]) => [a, z > top ? top + (z - top) * 0.8 : z] as XY), d + 0.06)
      z1 = top
    }
    if (kind === 'twin') for (const s of [-1, 1]) w.poly(slate, arched(u + s * hw * 0.52, hw * 0.52 + 0.06, z0, z1, 6), d + 0.06)
    w.rect(frame, u - hw - f, u + hw + f, z0 - f, z1 + f, d + 0.09)
    w.rect(win, u - hw, u + hw, z0, z1, d + 0.12)
    for (const m of kind === 'dark' ? [-hw / 3, hw / 3] : [0]) w.rect(frame, u + m - b, u + m + b, z0, z1, d + 0.15)
    const zs = kind === 'dark' ? [0.36, 0.7] : [0.42]
    for (const t of zs) w.rect(frame, u - hw, u + hw, z0 + (z1 - z0) * t - b, z0 + (z1 - z0) * t + b, d + 0.15)
  }
  /** A moulding along a wall: a chamfered ledge close up, a flat band from afar. */
  function band(p: Part, w: Wall, z0: number, z1: number, d = 0.16, u0 = 0, u1 = w.L) {
    if (detail) w.box(p, u0, u1, z0, z1, 0, d)
    else w.rect(p, u0, u1, z0, z1, 0.06)
  }
  const wall = (w: Wall, z1: number, z0 = 0) => w.rect(brick, 0, w.L, z0, z1)
  const plinth = (w: Wall, h = 3.6) => {
    if (detail) { w.box(slate, -0.18, w.L + 0.18, 0, h, 0, 0.18) } else w.rect(slate, 0, w.L, 0, h, 0.06)
  }
  /** Small arches along a ledge, as solid blocks. */
  function corbels(p: Part, w: Wall, z0: number, z1: number, step: number, wide: number, d: number, u0 = 0, u1 = w.L) {
    if (!detail) return
    const n = Math.round((u1 - u0) / step)
    for (let i = 0; i < n; i++) { const u = u0 + ((i + 0.5) * (u1 - u0)) / n; w.box(p, u - wide / 2, u + wide / 2, z0, z1, 0, d) }
  }

  // ---------------------------------------------------------------- outer walls
  const front = new Wall([X, YF], [-X, YF])
  const swF = new Wall([-X, YF], [-X, G1]), swR = new Wall([-X, G0], [-X, YB])
  const rear = new Wall([-X, YB], [X, YB])
  const neR = new Wall([X, YB], [X, G0]), neF = new Wall([X, 19.2], [X, YF])

  // The front block: palace storeys under a deep frieze.
  const hall = [4.35, 8.8, 13.25, 17.6, 22.2, 26.35]
  const low = [8.8, 13.2, 17.7, 22.8, 26.1]
  const sideY = Array.from({ length: 8 }, (_, i) => 25.2 + i * 4.67)
  for (const w of [front, swF, neF]) {
    wall(w, E1); plinth(w)
    band(slate, w, 13.2, 13.5)
    band(slate, w, 21.35, 21.65, 0.3); corbels(brick, w, 20.8, 21.35, 1.15, 0.6, 0.26)
    // Frieze windows between brick strips.
    const n = Math.round(w.L / 4.65)
    for (let i = 0; i < n; i++) {
      const u = ((i + 0.5) * w.L) / n
      w.rect(pale, u - 0.52, u + 0.52, 22.15, 23.6, 0.05); if (detail) w.rect(win, u - 0.36, u + 0.36, 22.3, 23.45, 0.1)
      if (detail) for (const k of [-1.6, -0.8, 0.8, 1.6]) w.rect(slate, u + k - 0.09, u + k + 0.09, 22.0, 24.0, 0.11)
    }
    if (detail) w.box(brick, 0, w.L, 24.0, 24.75, 0, 0.3)
    const us = w === front ? [...hall.map((x) => w.ux(x)), ...hall.map((x) => w.ux(-x))] : sideY.map((y) => w.uy(y))
    for (const u of us) {
      pane(w, u, 1.3, 13.8, 17.5, 'dark')
      if (!detail) continue
      // The low relieving arch over each great window, on carved stops.
      const o = arc(u, 17.6, 2.0, 25, 155, 8), i = arc(u, 17.6, 1.78, 25, 155, 8)
      for (let k = 0; k < 8; k++) w.poly(slate, [o[k], o[k + 1], i[k + 1], i[k]], 0.05)
      w.box(slate, u - 1.6, u + 1.6, 17.95, 18.12, 0, 0.12)
    }
    const ls = w === front ? [...low.map((x) => w.ux(x)), ...low.map((x) => w.ux(-x))] : sideY.map((y) => w.uy(y))
    for (const u of ls) { pane(w, u, 0.92, 8.9, 11.4, 'twin'); pane(w, u, 0.95, 4.3, 7.2, 'lunette') }
    if (detail) {
      for (const u of [...ls]) pane(w, u, 0.45, 2.3, 3.2, 'white', 0.18)
      // Rainwater pipes.
      if (w === front) for (const x of [19.9, -19.9]) w.rect(slate, w.ux(x) - 0.13, w.ux(x) + 0.13, 0, 24.7, 0.24)
    }
  }
  // The corner oriels of the front, corbelled out under copper caps.
  for (const x of [31.6, -31.6]) {
    const c: XY = [x, YF], n = detail ? 8 : 4
    const half = (r: number, z: number): V3[] => Array.from({ length: n + 1 }, (_, i) => {
      const a = (i / n) * Math.PI
      return [c[0] + r * Math.cos(a), c[1] + r * Math.sin(a) * 0.95, z]
    })
    const skin = (p: Part, prof: XY[]) => {
      for (let k = 0; k < prof.length - 1; k++) for (let i = 0; i < n; i++) {
        const a = half(Math.max(prof[k][1], 0.02), prof[k][0]), b = half(Math.max(prof[k + 1][1], 0.02), prof[k + 1][0])
        const mx = (i + 0.5) / n * Math.PI, dz = prof[k + 1][0] - prof[k][0], dr = prof[k + 1][1] - prof[k][1]
        face(p, [a[i], a[i + 1], b[i + 1], b[i]], [Math.cos(mx) * dz, Math.sin(mx) * dz, -dr])
      }
    }
    skin(slate, [[8.9, 0.05], [10.2, 0.45], [11.2, 1.4], [12.0, 1.95]])
    skin(brick, [[12.0, 1.85], [18.3, 1.85]])
    skin(slate, [[13.2, 1.92], [13.5, 1.92]])
    skin(copper, [[18.3, 2.4], [18.9, 2.3], [21.0, 0.05]]); skin(slate, [[18.0, 1.86], [18.3, 2.4]])
    for (let i = 0; i < n; i++) {
      const a = half(1.85, 0)[i], b = half(1.85, 0)[i + 1]
      const w = new Wall([a[0], a[1]], [b[0], b[1]])
      if (detail ? i > 0 && i < n - 1 : true) w.rect(win, 0.09, w.L - 0.09, 13.9, 17.3, 0.06)
      if (detail) {
        const g = half(2.42, 18.5)[i], h = half(2.42, 18.5)[i + 1], m: V3 = [(g[0] + h[0]) / 2, (g[1] + h[1]) / 2, 19.35]
        face(gilt, [g, h, m], [m[0] - c[0], m[1] - c[1], 0])
        if (i > 0 && i < n - 1) for (const z of [15.1, 16.3]) w.rect(slate, 0.09, w.L - 0.09, z - 0.06, z + 0.06, 0.1)
      }
    }
  }
  // The portal, the balcony and Bishop Absalon's gilded niche over them.
  {
    const u = front.ux(0)
    front.solid(pale, arched(u, 3.15, 0, 6.5, detail ? 12 : 8), 0, 0.45)
    front.poly(win, arched(u, 2.05, 5.2, 6.45, detail ? 10 : 6), 0.5)
    front.rect(slate, u - 2.05, u + 2.05, 2.5, 5.0, 0.5) // dark door leaves in a pale stone surround
    if (detail) {
      front.rect(pale, u - 0.07, u + 0.07, 2.5, 5.0, 0.56); front.rect(slate, u - 0.07, u + 0.07, 5.25, 8.4, 0.56); front.rect(pale, u - 2.05, u + 2.05, 5.0, 5.25, 0.56)
    }
    for (let i = 0; i < (detail ? 3 : 1); i++) {
      const k = detail ? 3 : 1, z = 2.55 - i * 0.17
      front.box(slate, u - 3.4 - i * 0.3, u + 3.4 + i * 0.3, 0, z, 0.0, 1.4 + (i * 2.2) / k)
    }
    front.box(slate, u - 3.1, u + 3.1, 11.6, 12.0, 0, 1.25)
    if (detail) {
      corbels(slate, front, 11.0, 11.6, 1.2, 0.35, 0.9, u - 3, u + 3)
      front.box(slate, u - 3.1, u + 3.1, 12.85, 13.0, 1.1, 1.25)
      for (let i = 0; i <= 10; i++) { const a = u - 3.05 + i * 0.6; front.box(slate, a, a + 0.1, 12.0, 12.85, 1.12, 1.22) }
      for (const s of [-1, 1]) { front.box(slate, u + s * 3.05 - 0.07, u + s * 3.05 + 0.07, 12.85, 13, 0, 1.2); front.box(slate, u + s * 4.4 - 0.35, u + s * 4.4 + 0.35, 10.6, 11.0, 0, 0.8); figure(copper, s * 4.4, YF + 0.45, 11.0, 2.2) }
      front.poly(brick, arched(u, 0.55, 12.0, 13.8, 6), 0.06)
    } else front.rect(slate, u - 3.1, u + 3.1, 12.0, 12.9, 1.2)
    front.box(gilt, u - 1.25, u + 1.25, 14.8, 19.7, 0, 0.45)
    if (detail) { front.rect(slate, u - 0.95, u + 0.95, 15.2, 19.3, 0.5); figure(gilt, 0, YF + 0.75, 15.3, 3.7); front.box(gilt, u - 0.9, u + 0.9, 14.9, 15.3, 0, 1.0) }
    turned(copper, 0, YF + 0.35, [[19.6, 1.55], [20.0, 1.5], [21.0, 0.7], [22.0, 0.03]], 8)
  }

  // The rear wings: office storeys, fifteen bays to each front.
  const bay = Array.from({ length: 15 }, (_, i) => -33.25 + i * 4.75)
  const bayY = Array.from({ length: 15 }, (_, i) => -60.7 + i * 4.75)
  for (const w of [swR, rear, neR]) {
    wall(w, E2); plinth(w, w === rear ? 1.2 : 3.4)
    band(pale, w, 14.35, 14.65, 0.1)
    w.rect(pale, 0.4, w.L - 0.4, 18.0, 18.95, 0.05)
    if (detail) {
      for (let u = 1.2; u < w.L - 0.8; u += 1.2) w.rect(brick, u - 0.13, u + 0.13, 17.9, 19.2, 0.1)
      w.box(brick, 0, w.L, 19.1, 19.6, 0, 0.25)
      for (const z of [5.4, 6.4, 7.4]) w.rect(pale, 0.02, w.L - 0.02, z - 0.07, z + 0.07, 0.03)
      band(slate, w, 3.4, 3.8, 0.12)
    }
    const us = w === rear ? bay.map((x) => w.ux(x)) : bayY.map((y) => w.uy(y))
    us.forEach((u, i) => {
      const middle = w === rear && i === 7, gate = w === swR && i === 13
      pane(w, u, 1.0, 14.95, 17.4)
      pane(w, u, 1.0, 10.3, 13.2, 'arch')
      if (!middle && !gate) { pane(w, u, 1.0, 5.1, 8.5, 'lunette'); if (detail) pane(w, u, 0.85, 1.4, 3.1, 'white', w === rear ? 0 : 0.18) }
      else {
        const h = gate ? 2.0 : 1.5
        w.solid(pale, arched(u, h + 0.5, 0, 3.4 + (gate ? 0.3 : 0), detail ? 9 : 6), 0, 0.3)
        w.poly(slate, arched(u, h, 0, 3.4 + (gate ? 0.3 : 0), detail ? 9 : 6), 0.34)
        if (detail) w.rect(pale, u - 0.07, u + 0.07, 0, 3.4 + h * 0.9, 0.38)
      }
      if (gate) {
        // The bay window over the garden gate.
        w.box(brick, u - 1.9, u + 1.9, 9.2, 14.0, 0, 1.1); w.box(slate, u - 1.7, u + 1.7, 8.4, 9.2, 0, 0.9)
        w.rect(win, u - 1.4, u + 1.4, 10.2, 13.1, 1.16)
        w.poly(copper, [[u - 2.1, 14.0], [u + 2.1, 14.0], [u + 2.1, 14.3], [u - 2.1, 14.3]], 1.3)
        face(copper, [w.at(u - 2.1, 14.3, 1.3), w.at(u + 2.1, 14.3, 1.3), w.at(u + 1.8, 15.0, 0), w.at(u - 1.8, 15.0, 0)], [w.n[0], w.n[1], 1])
        if (detail) for (const k of [-0.47, 0.47]) w.rect(slate, u + k - 0.06, u + k + 0.06, 10.2, 13.1, 1.2)
      }
      if (i % 3 === 1) dormer(w, u, i === 7 && w === rear)
    })
  }
  /** A gabled dormer rising flush from the wall, with its slate roof running back. */
  function dormer(w: Wall, u: number, balcony: boolean) {
    const h = 2.5, z0 = E2 - 1.7, ze = 22.1, zt = 27.3, d = 0.12
    const g5: XY[] = [[u - h, z0], [u + h, z0], [u + h, ze], [u, zt], [u - h, ze]]
    if (detail) w.solid(brick, g5, -0.6, d); else w.poly(brick, g5, d)
    // Pale stripes under small arches, and the attic window.
    if (detail) {
      for (const [z, k] of [[22.4, 2.1], [23.3, 1.6], [24.2, 1.15]]) w.rect(pale, u - k, u + k, z - 0.13, z + 0.13, d + 0.04)
      for (const s of [-1, 0, 1]) { w.poly(brick, arched(u + s * 0.8, 0.32, 22.1, s ? 23.4 : 24.2, 5), d + 0.08) }
    } else w.poly(pale, [[u - 1.6, 22.7], [u + 1.6, 22.7], [u + 0.9, 23.9], [u - 0.9, 23.9]], d + 0.05)
    pane(w, u, 0.95, 19.4, 21.1, 'white', d)
    const run = w === swR ? X + XI0 : w === neR ? X - XI1 : YR - YB, slope = (29 - E2) / run
    const back = (z: number) => -(z - E2) / slope
    for (const s of [-1, 1]) {
      const over = 0.25
      face(slate, [w.at(u + s * (h + 0.2), ze - 0.2, d + over), w.at(u, zt + 0.08, d + over), w.at(u, zt + 0.08, back(zt)), w.at(u + s * (h + 0.2), ze - 0.2, back(ze - 0.2))], [w.t[0] * s, w.t[1] * s, 1])
      face(slate, [w.at(u + s * (h + 0.2), ze - 0.2, d + over), w.at(u, zt + 0.08, d + over), w.at(u, zt + 0.08, 0), w.at(u + s * (h + 0.2), ze - 0.2, 0)], [-w.t[0] * s, -w.t[1] * s, -1]) // the verge from below
      face(brick, [w.at(u + s * h, E2 - 0.2, 0), w.at(u + s * h, ze, 0), w.at(u + s * h, ze, back(ze))], [w.t[0] * s, w.t[1] * s, 0])
    }
    const t = w.at(u, zt, 0.1)
    if (detail) turned(copper, t[0], t[1], [[zt - 0.1, 0.14], [zt + 0.7, 0.1], [zt + 0.9, 0.2], [zt + 1.1, 0.02]], 6)
    if (balcony && detail) { w.box(slate, u - 2.3, u + 2.3, 17.55, 17.9, 0, 1.3); w.box(slate, u - 2.3, u + 2.3, 18.75, 18.9, 1.2, 1.3); for (let i = 0; i < 9; i++) w.box(slate, u - 2.25 + i * 0.55, u - 2.15 + i * 0.55, 17.9, 18.75, 1.2, 1.28) }
  }

  // ---------------------------------------------------------------- the outer roofs
  const ov = 0.95
  const eave = (w: Wall, z: number, a = 0, b = 0) => {
    w.rect(slate, -a, w.L + b, z - 0.3, z + 0.05, ov)
    face(slate, [w.at(-a, z - 0.3, ov), w.at(w.L + b, z - 0.3, ov), w.at(w.L + b, z - 0.3, 0), w.at(-a, z - 0.3, 0)], [0, 0, -1])
    if (detail) for (let u = 0.6; u < w.L; u += 2.6) w.box(w === front || w === swF || w === neF ? copper : slate, u - 0.16, u + 0.16, z + 0.05, z + 0.42, ov - 0.2, ov)
  }
  const A = X + ov, B = YF + ov, C = YB - ov, R1 = 34.6
  eave(front, E1, ov, ov); eave(swF, E1, ov, 0); eave(neF, E1, 0, ov)
  eave(swR, E2, 0, ov); eave(rear, E2, ov, ov); eave(neR, E2, ov, 0)
  // Front slope to its parapet, the lead flat behind it, then up to the battlements.
  const t0 = (31 - E1) / (R1 - E1), yp = B + (54.7 - B) * t0, xa = A + (XI1 - A) * t0, xb = -A + (XI0 + A) * t0
  const up1: V3 = [0, 1, 1]
  face(slate, [[A, B, E1 + 0.05], [-A, B, E1 + 0.05], [xb, yp, 31], [xa, yp, 31]], up1)
  face(slate, [[xa, yp, 31], [24.5, yp, 31], [XI1 - 1, 54.7, R1], [XI1, 54.7, R1]], up1)
  face(slate, [[xb, yp, 31], [-22.2, yp, 31], [XI0 + 1, 54.7, R1], [XI0, 54.7, R1]], up1)
  face(slate, [[24.5, yp, 31], [-22.2, yp, 31], [-22.2, 54, 30.9], [24.5, 54, 30.9]], [0, 0, 1])
  face(slate, [[24.5, 54, 30.9], [-22.2, 54, 30.9], [XI0 + 1, YI, 33.2], [XI1 - 1, YI, 33.2]], up1)
  face(slate, [[24.5, yp, 31], [24.5, 54, 30.9], [XI1 - 1, YI, 33.2], [XI1 - 1, 54.7, R1]], [-1, 0, 1])
  face(slate, [[-22.2, yp, 31], [-22.2, 54, 30.9], [XI0 + 1, YI, 33.2], [XI0 + 1, 54.7, R1]], [1, 0, 1])
  face(slate, [[A, B, E1 + 0.05], [A, 19.2, E1 + 0.05], [XI1, 19.2, R1], [XI1, 54.7, R1]], [1, 0, 1])
  face(slate, [[-A, B, E1 + 0.05], [-A, G1, E1 + 0.05], [XI0, G1, R1], [XI0, 54.7, R1]], [-1, 0, 1])
  face(slate, [[XI1, 54.7, R1], [XI1 - 1, 54.7, R1], [XI1 - 1, YI, R1], [XI1, YI, R1]], [0, 0, 1])
  face(slate, [[XI0, 54.7, R1], [XI0 + 1, 54.7, R1], [XI0 + 1, YI, R1], [XI0, YI, R1]], [0, 0, 1])
  // The sides of those corner pieces over the valley.
  face(slate, [[XI1 - 1, 54.7, R1], [XI1 - 1, YI, R1], [XI1 - 1, YI, 33.2]], [-1, 0, 0])
  face(slate, [[XI0 + 1, 54.7, R1], [XI0 + 1, YI, R1], [XI0 + 1, YI, 33.2]], [1, 0, 0])
  // The south-west slope's end over the cross range.
  face(brick, [[-A, G1, E1 + 0.05], [XI0, G1, E1 + 0.05], [XI0, G1, R1]], [0, -1, 0])
  const zr = E2 + 0.05
  face(slate, [[A, C, zr], [A, G0, zr], [XI1, G0, 29], [XI1, YR, 29]], [1, 0, 1])
  face(slate, [[-A, C, zr], [-A, G0, zr], [XI0, G0, 29], [XI0, YR, 29]], [-1, 0, 1])
  face(slate, [[A, C, zr], [-A, C, zr], [XI0, YR, 29], [XI1, YR, 29]], [0, -1, 1])
  // The gilt-edged parapet with the watchmen and the city arms.
  {
    const p = new Wall([24.5, yp], [-22.2, yp]), y = yp
    p.rect(copper, 0, p.L, 31, 31.75, 0.06); face(copper, [[24.5, y, 31.75], [-22.2, y, 31.75], [-22.2, y - 0.4, 31.75], [24.5, y - 0.4, 31.75]], [0, 0, 1])
    face(copper, [[24.5, y - 0.4, 30.9], [-22.2, y - 0.4, 30.9], [-22.2, y - 0.4, 31.75], [24.5, y - 0.4, 31.75]], [0, -1, 0])
    if (detail) p.box(gilt, 0, p.L, 31.55, 31.75, 0.06, 0.2)
    for (const x of [-20.8, -11.6, -3.6 - 0.2, 5.9, 14.4, 23.4]) {
      prism(copper, rectRing(x - 0.28, y - 0.2, x + 0.28, y + 0.36), 30.6, 32.4)
      figure(copper, x, y + 0.08, 32.4, 2.7, detail)
    }
    const s: XY[] = [[-1.7, 31.4], [1.7, 31.4], [1.75, 33.2], [1.2, 34.4], [0, 35.4], [-1.2, 34.4], [-1.75, 33.2]]
    p.solid(gilt, s.map(([a, z]) => [p.ux(0.7) + a, z] as XY), -0.3, 0.3)
    face(gilt, s.map(([a, z]) => p.at(p.ux(0.7) + a, z, -0.3)), [0, -1, 0])
    if (detail) for (const [a, h] of [[-0.75, 33.4], [0, 34.2], [0.75, 33.4]]) p.box(copper, p.ux(0.7) + a - 0.26, p.ux(0.7) + a + 0.26, 32.0, h, 0.3, 0.42)
  }
  // Roof lights on the slopes.
  if (detail) {
    const strip = (P: (u: number, t: number) => V3, us: number[], out: V3, t0: number, t1: number, hw: number) => {
      for (const u of us) face(win, [P(u - hw, t0), P(u + hw, t0), P(u + hw, t1), P(u - hw, t1)], out)
    }
    for (const s of [-1, 1]) {
      const xi = s > 0 ? XI1 : XI0
      const Pf = (u: number, t: number): V3 => [s * A + (xi - s * A) * t, u, E1 + 0.17 + (R1 - E1) * t]
      const Pr = (u: number, t: number): V3 => [s * A + (xi - s * A) * t, u, E2 + 0.17 + (29 - E2) * t]
      strip(Pf, sideY.slice(0, 7).flatMap((y) => [-1.1, 0, 1.1].map((k) => y + k)), [s, 0, 1], 0.2, 0.42, 0.4)
      strip(Pr, bayY.filter((_, i) => i % 3 === 2 && i < 14).flatMap((y) => [-1.1, 0, 1.1].map((k) => y + 2.375 + k)), [s, 0, 1], 0.16, 0.36, 0.4)
    }
    const Pb = (u: number, t: number): V3 => [u, C + (YR - C) * t, E2 + 0.17 + (29 - E2) * t]
    strip(Pb, bay.filter((_, i) => i % 3 === 2 && i < 14).flatMap((x) => [-1.1, 0, 1.1].map((k) => x + 2.375 + k)), [0, -1, 1], 0.2, 0.42, 0.4)
  }

  // ---------------------------------------------------------------- battlements
  /** A wall with a walk and merlons, from a to b along its outer face; `foot` is where it meets the roofs. */
  function battlement(a: XY, b: XY, foot: number, z: number, n: number, m = 2.1, trimEnds = 0) {
    const w = new Wall(a, b)
    w.rect(brick, 0, w.L, foot, z)
    face(brick, [w.at(0, foot, -T), w.at(w.L, foot, -T), w.at(w.L, z, -T), w.at(0, z, -T)], [-w.n[0], -w.n[1], 0])
    face(slate, [w.at(0, z, 0), w.at(w.L, z, 0), w.at(w.L, z, -T), w.at(0, z, -T)], [0, 0, 1])
    if (detail) w.rect(pale, 0, w.L, z - 0.45, z - 0.15, 0.08)
    const step = (w.L - trimEnds * 2) / n
    for (let i = 0; i < n; i++) {
      const u = trimEnds + (i + 0.5) * step, h = z > 34 ? 1.95 : 1.6
      const r: XY[] = [w.at(u - m / 2, 0, 0.1), w.at(u + m / 2, 0, 0.1), w.at(u + m / 2, 0, -T - 0.1), w.at(u - m / 2, 0, -T - 0.1)].map(([x, y]) => [x, y] as XY)
      if (!detail) { brick.loft([up(r, z - 0.1), up(r, z + h)]); slate.cap(up(r, z + h), true); continue }
      prism(brick, r, z - 0.1, z + h - 0.75, null)
      // The dark granite head: a pierced rail between two upturned horns.
      prism(slate, r, z + h - 0.75, z + h - 0.3)
      for (const s of [-1, 1]) w.box(slate, u + s * (m / 2 - 0.16) - 0.16, u + s * (m / 2 - 0.16) + 0.16, z + h - 0.3, z + h + 0.12, -T - 0.1, 0.1)
      if (z > 34) for (const k of [-0.6, 0, 0.6]) w.rect(slate, u + k - 0.07, u + k + 0.07, z - 1.6, z + h - 0.8, 0.15)
    }
    return w
  }
  const bf = battlement([XI1 - 0.2, YI], [XI0 + 0.2, YI], 27, W1, 12, 2.1, 2.2)
  battlement([XI0, YI], [XI0, G1 - 0.2], 29, W1, 6, 2.1, 2)
  face(brick, [[XI0, G1 - 0.2, 29], [XI0 + T, G1 - 0.2, 29], [XI0 + T, G1 - 0.2, W1], [XI0, G1 - 0.2, W1]], [0, -1, 0])
  battlement([XI1, 19.2], [XI1, YI], 29, W1, 6, 2.1, 2)
  battlement([XI0, G0 + 0.2], [XI0, YR], 27, W2, detail ? 14 : 11, detail ? 2.0 : 2.3, 1)
  battlement([XI1, YR], [XI1, G0 + 0.2], 27, W2, detail ? 14 : 11, detail ? 2.0 : 2.3, 1)
  battlement([XI0, YR], [XI1, YR], 27, W2, detail ? 12 : 9, detail ? 2.0 : 2.3, 1.4)
  // White roundels and slits on the front battlement.
  for (let i = 0; i < 11; i++) {
    const u = 2.2 + ((i + 1) * (bf.L - 4.4)) / 12
    if (i % 2 === 0) bf.poly(pale, arc(u, 35.0, 0.62, 0, 360, detail ? 12 : 6).slice(0, -1), 0.05)
    else if (detail) bf.box(pale, u - 0.3, u + 0.3, 34.4, 35.4, 0, 0.05), bf.rect(win, u - 0.17, u + 0.17, 34.6, 35.2, 0.08)
  }
  // The granite bears at the two roof corners.
  if (detail) for (const x of [XI1 + 0.6, XI0 - 0.6]) {
    prism(slate, rectRing(x - 0.6, 53.2, x + 0.6, 54.6), 33, 36.4); prism(slate, rectRing(x - 0.4, 53.4, x + 0.4, 55.2), 36.4, 37.3); prism(slate, rectRing(x - 0.28, 54.6, x + 0.28, 55.8), 37.1, 37.8)
  }
  // Flagpole.
  turned(brick, 0.7, YI - 0.5, [[W1, 0.16], [52, 0.09]], detail ? 6 : 4); if (detail) turned(gilt, 0.7, YI - 0.5, [[51.9, 0.05], [52.2, 0.25], [52.5, 0.02]], 4)

  /** A lantern turret on a corner of the battlements: open granite stage, broach spire. */
  function lantern(x: number, y: number, z: number, tip: number, foot: number) {
    // On the floodlit front the base stands clear of the battlement's face.
    const fy = y > 0 ? 0.05 : 0
    const r = rectRing(x - 1.35, y - 1.35, x + 1.35, y + 1.35 + fy), s = rectRing(x - 1.1, y - 1.1, x + 1.1, y + 1.1), zc = z + 2.9
    prism(brick, r, foot, z + 0.4, slate)
    const ws = wallsOf(s)
    for (const w of ws) {
      const hw = 0.62, inner = -0.3 // the stage is seen through, so close up its piers have inner faces
      for (const [a, b] of [[0, w.L / 2 - hw], [w.L / 2 + hw, w.L]]) {
        w.rect(slate, a, b, z + 0.4, zc)
        if (detail) face(slate, [w.at(a, z + 0.4, inner), w.at(b, z + 0.4, inner), w.at(b, zc, inner), w.at(a, zc, inner)], [-w.n[0], -w.n[1], 0])
      }
      const A1 = arc(w.L / 2, z + 1.95, hw, 180, 0, detail ? 6 : 3)
      for (let i = 0; i < A1.length - 1; i++) {
        const s: XY[] = [A1[i], A1[i + 1], [A1[i + 1][0], zc], [A1[i][0], zc]]
        w.poly(slate, s); if (detail) face(slate, s.map(([a, z]) => w.at(a, z, inner)), [-w.n[0], -w.n[1], 0])
      }
      if (detail) {
        for (const e of [-1, 1]) face(slate, [w.at(w.L / 2 + e * hw, z + 0.4, 0), w.at(w.L / 2 + e * hw, z + 0.4, -0.3), w.at(w.L / 2 + e * hw, z + 1.95, -0.3), w.at(w.L / 2 + e * hw, z + 1.95, 0)], [-w.t[0] * e, -w.t[1] * e, 0])
        w.box(slate, w.L / 2 - hw, w.L / 2 + hw, z + 0.4, z + 0.9, -0.2, 0)
      }
    }
    const H = tip - 1.6
    copper.loft([up(grow(s, 0.4), zc), up(grow(s, 0.05), zc + 1.0), up(grow(s, -0.99), H)])
    if (detail) slate.loft([up(s, zc - 0.25), up(grow(s, 0.4), zc)])
    turned(copper, x, y, detail ? [[H - 0.1, 0.1], [H + 0.5, 0.09], [H + 0.8, 0.24], [H + 1.1, 0.06], [tip, 0.02]] : [[H - 0.1, 0.12], [tip, 0.03]], detail ? 6 : 4)
  }
  lantern(XI0 + 1.35, YI - 1.35, 38.4, 49.8, 30); lantern(XI1 - 1.35, YI - 1.35, 38.4, 49.8, 30)
  lantern(XI0 + 1.3, YR + 1.3, 31.4, 43.4, 26); lantern(XI1 - 1.3, YR + 1.3, 31.4, 43.4, 26)

  // ---------------------------------------------------------------- the cross range: gable, stair tower
  {
    const x0 = -37.6, ym = (G0 + G1) / 2, ze = 27.6, zt = 36.9
    const g = new Wall([x0, G1], [x0, G0]), L = g.L, u = L / 2
    const face5: XY[] = [[0, 0], [L, 0], [L, ze], [u, zt], [0, ze]]
    g.poly(brick, face5)
    for (const [y, s] of [[G1, 1], [G0, -1]] as XY[]) {
      face(brick, [[x0, y, 0], [XI0, y, 0], [XI0, y, ze], [x0, y, ze]], [0, s, 0])
      face(slate, [[x0 - 0.15, y + s * 0.35, ze - 0.35], [XI0, y + s * 0.35, ze - 0.35], [XI0, ym, zt - 0.15], [x0 - 0.15, ym, zt - 0.15]], [0, s, 1])
      // Its counterpart on the court side of the battlements.
      face(slate, [[XI0, y + s * 0.2, ze - 0.2], [-20.35, y + s * 0.2, ze - 0.2], [-20.35, ym, zt - 0.6], [XI0, ym, zt - 0.6]], [0, s, 1])
      face(brick, [[XI0, y, 20], [-20.4, y, 20], [-20.4, y, ze - 0.1], [XI0, y, ze - 0.1]], [0, s, 0])
      face(slate, [[22.65, (y === G1 ? 19.2 : 8.9) + s * 0.2, ze - 0.2], [28.8, (y === G1 ? 19.2 : 8.9) + s * 0.2, ze - 0.2], [28.8, 14.05, zt - 0.6], [22.65, 14.05, zt - 0.6]], [0, s, 1])
      face(brick, [[22.7, y === G1 ? 19.2 : 8.9, 20], [28.8, y === G1 ? 19.2 : 8.9, 20], [28.8, y === G1 ? 19.2 : 8.9, ze - 0.1], [22.7, y === G1 ? 19.2 : 8.9, ze - 0.1]], [0, s, 0])
    }
    face(brick, [[-20.4, G0, 20], [-20.4, G1, 20], [-20.4, G1, ze], [-20.4, ym, zt - 0.6], [-20.4, G0, ze]], [1, 0, 0])
    face(brick, [[22.7, 8.9, 20], [22.7, 19.2, 20], [22.7, 19.2, ze], [22.7, 14.05, zt - 0.6], [22.7, 8.9, ze]], [-1, 0, 0])
    if (detail) g.box(slate, -0.15, L + 0.15, 0, 3.6, 0, 0.18); else g.rect(slate, 0, L, 0, 3.6, 0.06)
    // Verges, the kneelers and the finial cross.
    for (const s of [-1, 1]) {
      const a: XY = [u + s * (u + 0.25), ze - 0.25], b: XY = [u, zt + 0.15]
      g.solid(slate, s < 0 ? [a, [a[0] + 0.55, a[1]], [u, zt - 0.4], b] : [b, [u, zt - 0.4], [a[0] - 0.55, a[1]], a], -0.25, 0.2)
    }
    g.box(slate, u - 0.2, u + 0.2, zt, zt + 1.3, -0.2, 0.1); g.box(slate, u - 0.5, u + 0.5, zt + 0.55, zt + 0.95, -0.2, 0.1)
    // The great window under its copper-hooded arch, the lower window, the gable's white niches.
    band(slate, g, 14.4, 14.75, 0.2)
    if (detail) g.box(brick, u - 3.1, u + 3.1, 14.75, 20.4, 0, 0.3)
    const d = detail ? 0.3 : 0
    g.rect(slate, u - 2.0, u + 2.0, 15.0, 19.6, d + 0.05); g.rect(win, u - 1.7, u + 1.7, 15.2, 19.35, d + 0.1)
    if (detail) { for (const k of [-0.85, 0, 0.85]) g.rect(slate, u + k - 0.06, u + k + 0.06, 15.2, 19.35, d + 0.14); for (const z of [16.6, 18]) g.rect(slate, u - 1.7, u + 1.7, z - 0.06, z + 0.06, d + 0.14) }
    g.solid(copper, arc(u, 20.4, 3.2, 0, 180, detail ? 12 : 7), 0, d + 0.4)
    g.poly(brick, arc(u, 20.45, 2.75, 0, 180, detail ? 12 : 7), d + 0.45)
    if (detail) { g.poly(pale, arc(u, 20.6, 1.7, 0, 180, 9), d + 0.48); g.poly(brick, arc(u, 20.6, 1.35, 0, 180, 9), d + 0.52) }
    pane(g, u, 1.35, 6.9, 10.9, 'dark')
    if (detail) { g.solid(brick, arc(u, 10.9, 1.9, 0, 180, 9).map(([a, z]) => [a, 10.9 + (z - 10.9) * 0.55] as XY), 0, 0.12); for (const z of [4.7, 5.5, 6.3]) g.rect(pale, 0.05, L - 0.05, z - 0.1, z + 0.1, 0.03) }
    g.rect(pale, u - 3.7, u + 3.7, 24.1, 25.4, 0.06)
    if (detail) for (const k of [-2.5, 0, 2.5]) { g.rect(win, u + k - 0.4, u + k + 0.4, 24.2, 25.1, 0.1); for (const e of [-0.75, 0.75]) g.box(brick, u + k + e - 0.12, u + k + e + 0.12, 23.9, 25.8, 0, 0.14) }
    g.poly(pale, arched(u, 0.6, 26.8, 31.5, q), 0.06)
    for (const s of [-1, 1]) g.poly(pale, arched(u + s * 1.9, 0.55, 26.8, 28.8, q), 0.06)
    if (detail) { g.rect(win, u - 0.28, u + 0.28, 29.8, 30.6, 0.1); for (const s of [-1, 1]) g.rect(win, u + s * 1.9 - 0.28, u + s * 1.9 + 0.28, 27.3, 28.1, 0.1); g.box(slate, u - 3.7, u + 3.7, 26.35, 26.6, 0, 0.14) }

    // The octagonal stair tower: white blind arcade, copper gallery and cone.
    const sx = -27.5, sy = 9.0
    const oct = (z0: number, z1: number, r: number, p = brick) => p.loft([up(ngon(sx, sy, r), z0), up(ngon(sx, sy, r), z1)])
    oct(18, 41.6, 1.95); wallsOf(ngon(sx, sy, 1.95)).forEach((w) => {
      if (detail) { for (const k of [0.3, 0.7]) w.poly(pale, arched(w.L * k, 0.24, 37.4, 40.0, 5), 0.05); w.rect(pale, 0.05, w.L - 0.05, 36.6, 36.85, 0.04); w.box(slate, w.L / 2 - 0.3, w.L / 2 + 0.3, 35.0, 35.9, 0, 0.05) }
      else w.rect(pale, 0.3, w.L - 0.3, 37.4, 40.2, 0.05)
    })
    turned(slate, sx, sy, detail ? [[41.0, 1.95], [41.5, 2.3], [42.0, 2.3]] : [[41.2, 1.95], [42.0, 2.35]]); turned(copper, sx, sy, detail ? [[42.0, 2.35], [42.4, 1.75], [43.3, 1.45]] : [[42.0, 2.35], [43.3, 1.45]])
    turned(slate, sx, sy, [[43.3, 1.3], [44.1, 1.3]]); turned(copper, sx, sy, detail ? [[44.1, 1.7], [44.35, 1.55], [50.2, 0.12]] : [[44.1, 1.7], [50.6, 0.05]], 8, detail)
    if (detail) turned(copper, sx, sy, [[50.1, 0.12], [50.9, 0.1], [51.3, 0.32], [51.7, 0.02]], 6)
  }

  // ---------------------------------------------------------------- inside the front block: the glazed hall roof
  {
    const y0 = 19.9, y1 = YI - T, z0 = 27.2, z1 = 35.6, x0 = -19.4, x1 = 21.6
    const P = (x: number, t: number, l = 0): V3 => [x, y0 + (y1 - y0) * t, z0 + (z1 - z0) * t + l]
    face(copper, [P(x0, 0), P(x1, 0), P(x1, 1), P(x0, 1)], [0, -1, 1])
    for (const [x, xw, s] of [[x0, XI0 + T, -1], [x1, XI1 - T, 1]]) {
      face(copper, [P(x, 0), P(x, 1), [x, y1, 28.5], [x, y0, 26]], [s, 0, 0])
      face(slate, [[x, y0 - 1.1, 25.8], [x, y1, 28.5], [xw, y1, 34.5], [xw, y0 - 1.1, 34.4]], [-s, 0, 1])
      face(slate, [[x, y0 - 1.1, 25.8], [xw, y0 - 1.1, 25.8], [xw, y0 - 1.1, 34.4]], [0, -1, 0])
      if (s < 0) face(slate, [[xw, y0 - 1.1, 25.8], [xw, G1 - 0.2, 25.8], [xw, G1 - 0.2, 34.4], [xw, y0 - 1.1, 34.4]], [-1, 0, 0])
    }
    face(copper, [P(x0, 0), P(x1, 0), [x1, y0, 24], [x0, y0, 24]], [0, -1, 0])
    // A deck under the valleys around the cross range, so no gap shows the ground.
    face(slate, [[XI0 + T, 8.95, 22.4], [XI1 - T, 8.95, 22.4], [XI1 - T, y1, 22.4], [XI0 + T, y1, 22.4]], [0, 0, 1])
    // Eight glazed ridges down the slope.
    const n = 8, w = (x1 - x0 - 3) / n
    for (let i = 0; i < n; i++) {
      const a = x0 + 1.5 + i * w
      if (!detail) { face(slate, [P(a + 0.4, 0.1, 0.08), P(a + w * 0.68, 0.1, 0.08), P(a + w * 0.68, 0.82, 0.08), P(a + 0.4, 0.82, 0.08)], [0, -1, 1]); continue }
      const m = a + w / 2, h = 1.25
      face(slate, [P(a + 0.25, 0.1, 0.05), P(m, 0.1, h), P(m, 0.82, h), P(a + 0.25, 0.82, 0.05)], [-1, -0.2, 1])
      face(copper, [P(a + w - 0.25, 0.1, 0.05), P(m, 0.1, h), P(m, 0.82, h), P(a + w - 0.25, 0.82, 0.05)], [1, -0.2, 1])
      face(copper, [P(a + 0.25, 0.1, 0.05), P(a + w - 0.25, 0.1, 0.05), P(m, 0.1, h)], [0, -1, 0]); face(copper, [P(a + 0.25, 0.82, 0.05), P(a + w - 0.25, 0.82, 0.05), P(m, 0.82, h)], [0, 1, 0])
    }
  }

  // ---------------------------------------------------------------- the garden court (open to the ground)
  const K0 = -20.35, K1 = 22.65, KB = -37.3, KF = 8.9
  const cw = new Wall([K0, KB], [K0, KF]), ce = new Wall([K1, KF], [K1, KB]), cs = new Wall([K1, KB], [K0, KB])
  const EC = 23
  for (const w of [cw, ce, cs]) {
    wall(w, EC); plinth(w, 2.6)
    const mid = w === cs ? [] : [w.uy(-8.4)]
    const n = Math.round(w.L / 4.3)
    for (let i = 0; i < n; i++) {
      const u = ((i + 0.5) * w.L) / n
      if (mid.some((m) => Math.abs(m - u) < 4.2)) continue
      pane(w, u, 1.25, 3.6, 7.2, 'arch'); pane(w, u, 0.9, 9.6, 12.2, 'twin'); pane(w, u, 0.95, 14.0, 16.4)
      // The glazed gallery under the eaves, except beside the front block.
      if (w !== cs && w.at(u, 0)[1] > -4) { if (detail) for (const k of [-0.5, 0.5]) w.rect(win, u + k - 0.35, u + k + 0.35, 19.2, 20.4, 0.05); continue }
      if (detail) for (const k of [-1.08, 1.08]) { w.poly(slate, arched(u + k, 0.95, 18.3, 20.0, 6), 0.05); w.poly(win, arched(u + k, 0.8, 18.5, 20.0, 6), 0.09); w.rect(slate, u + k - 0.05, u + k + 0.05, 18.5, 20.8, 0.12) }
      else w.rect(win, u - 1.9, u + 1.9, 18.4, 20.7, 0.05)
    }
    band(pale, w, 13.4, 13.6, 0.08); band(slate, w, EC - 0.3, EC, 0.3)
    if (detail) { band(slate, w, 17.8, 18.05, 0.12); band(pale, w, 8.2, 8.4, 0.05) }
  }
  const zi = W2 - 0.4
  face(slate, [[K0 + 0.4, KB, EC], [K0 + 0.4, KF, EC], [XI0 + T, KF, zi], [XI0 + T, YR + T, zi], [K0 + 0.4, YR + T, EC]], [1, 0, 1])
  face(slate, [[K1 - 0.4, KB, EC], [K1 - 0.4, KF, EC], [XI1 - T, KF, zi], [XI1 - T, YR + T, zi], [K1 - 0.4, YR + T, EC]], [-1, 0, 1])
  // The rear hall's copper roof with its rows of lights.
  {
    const P = (x: number, t: number, l = 0): V3 => [x, KB + 0.4 + (YR + T - KB - 0.4) * t, EC + (zi - EC) * t + l]
    face(copper, [P(K0 - 0.2, 0), P(K1 + 0.2, 0), P(XI1 - T, 1), P(XI0 + T, 1)], [0, 1, 1])
    const n = detail ? 9 : 5, w = 40 / n
    for (let i = 0; i < n; i++) for (const [t0, t1] of [[0.18, 0.42], [0.54, 0.78]]) {
      const a = K0 + 1.5 + i * w
      face(slate, [P(a + 0.35, t0, 0.1), P(a + w - 0.35, t0, 0.1), P(a + w - 0.35, t1, 0.1), P(a + 0.35, t1, 0.1)], [0, 1, 1])
    }
  }
  // The two octagonal stair towers in the court, under tall slate caps.
  for (const s of [-1, 1]) {
    const x = s < 0 ? -18.6 : 20.9 - 2.2, y = s < 0 ? -8.35 : -8.6, r = ngon(x, y, 3.05), ws = wallsOf(r)
    // Without the side buried in the wing.
    for (const w of ws) if (w.n[0] * s < 0.9) w.rect(brick, 0, w.L, 0, 24)
    for (const w of wallsOf(grow(r, 0.06))) if (w.n[0] * s < 0.9) w.rect(slate, 0, w.L, 0, 2.6)
    for (const w of ws) if (w.n[0] * -s > -0.1) {
      for (const z of detail ? [4.4, 5.4, 6.4, 7.4, 8.4, 13.5] : [5.4, 7.4, 13.5]) w.rect(pale, 0, w.L, z - 0.16, z + 0.16, 0.04)
      if (detail) band(pale, w, 21.0, 21.35, 0.12)
      for (const z of [9.4, 14.3, 18.0]) pane(w, w.L / 2, 0.45, z, z + 1.7)
      pane(w, w.L / 2, 0.4, 22.0, 23.1)
    }
    turned(slate, x, y, [[23.7, 3.05], [24, 3.6], [25.2, 2.95], [33.2, 0.15]])
    turned(copper, x, y, [[33.0, 0.18], [34.6, 0.1], [34.9, 0.02]], 4)
  }
  // The council range across the court: round gable, domed bay, arched hall windows.
  {
    const m0 = -14.65, m1 = 17.05, ym = 7.65, yb = 20, w = new Wall([m0, ym], [m1, ym]), c = 1.2, uc = c - m0
    const Z = 25
    wall(w, Z); w.rect(slate, 0, w.L, 0, 2.6, 0.06)
    for (const [x, s] of [[m0, -1], [m1, 1]]) face(brick, [[x, ym, 0], [x, yb, 0], [x, yb, Z], [x, ym, Z]], [s, 0, 0])
    // Links to the wings: two storeys of open arches.
    for (const [a, b] of [[K0, m0], [m1, K1]]) {
      const l = new Wall([a, KF], [b, KF]), u = l.L / 2
      wall(l, EC - 0.5); face(slate, [[a, KF, EC - 0.5], [b, KF, EC - 0.5], [b, yb, EC + 1], [a, yb, EC + 1]], [0, -1, 1])
      l.poly(pale, arched(u, 2.3, 0, 6.2, q + 2), 0.04); l.poly(slate, arched(u, 1.95, 0, 6.2, q + 2), 0.08)
      l.poly(pale, arched(u, 2.3, 11.2, 14.2, q + 2), 0.04); l.poly(slate, arched(u, 1.95, 11.2, 14.2, q + 2), 0.08)
      l.box(slate, 0.1, l.L - 0.1, 10.5, 11.0, 0, 1.0); if (detail) { l.box(slate, 0.1, l.L - 0.1, 11.8, 12.0, 0.8, 1.0); for (let k = 0; k < 9; k++) l.box(slate, 0.25 + k * 0.6, 0.42 + k * 0.6, 11, 11.8, 0.82, 0.98) }
      l.rect(pale, 0.3, l.L - 0.3, 18.3, 19.7, 0.04)
      if (detail) for (const k of [-1.5, 0, 1.5]) l.rect(win, u + k - 0.5, u + k + 0.5, 18.5, 19.4, 0.08)
    }
    const o = 0.6, z = Z
    const e: V3[] = [[m0 - o, ym - o, z], [m1 + o, ym - o, z], [m1 + o, yb + o, z], [m0 - o, yb + o, z]], r0: V3 = [m0 + 6.5, 13.8, 30.6], r1: V3 = [m1 - 6.5, 13.8, 30.6]
    face(slate, [e[0], e[1], r1, r0], [0, -1, 1]); face(slate, [e[1], e[2], r1], [1, 0, 1]); face(slate, [e[2], e[3], r0, r1], [0, 1, 1]); face(slate, [e[3], e[0], r0], [-1, 0, 1])
    w.rect(copper, -o, w.L + o, z - 0.35, z + 0.1, o)
    band(slate, w, 13.2, 13.5); w.rect(pale, 2.2, w.L - 2.2, 22.5, 23.8, 0.05)
    for (const k of [-6.9, -3.45, 3.45, 6.9].map((v) => v * 1.45)) {
      const u = uc + k
      pane(w, u, 1.25, 14.0, 18.1, 'dark')
      if (detail) {
        const O = arc(u, 18.9, 2.35, 0, 180, 10), I = arc(u, 18.9, 1.95, 0, 180, 10)
        for (let i = 0; i < 10; i++) w.poly(pale, [O[i], O[i + 1], I[i + 1], I[i]], 0.05)
        w.poly(slate, [[u - 1.5, 18.3], [u + 1.5, 18.3], [u, 20.2]], 0.1)
      }
      pane(w, u, 1.0, 8.9, 11.6, 'twin')
    }
    for (const k of [-2, -1, 0, 1, 2]) { if (detail) w.poly(pale, arched(uc + k * 4.4, 1.95, 2.6, 5.4, 9), 0.04); pane(w, uc + k * 4.4, 1.6, 2.9, 6.9, 'arch') }
    for (const s of [-1, 1]) for (const [a, b] of [[4, 5.8], [9, 11.4], [14.4, 16.7]]) pane(w, uc + s * 14, 0.75, a, b)
    // Round-headed copper gable and the bay under its crown dome.
    w.solid(brick, [[uc - 3.4, 22], [uc + 3.4, 22], ...arc(uc, 25.0, 3.4, 0, 180, detail ? 12 : 7)], -4, 0.35)
    const Oa = arc(uc, 25.0, 3.8, 0, 180, detail ? 12 : 7)
    w.solid(copper, Oa, -4.2, 0.3)
    if (detail) face(copper, Oa.map(([a, z]) => w.at(a, z, -4.2)), [0, 1, 0])
    w.poly(brick, arc(uc, 25.0, 3.3, 0, 180, detail ? 12 : 7), 0.4)
    if (detail) { w.rect(win, uc - 1.4, uc - 0.7, 25.5, 26.4, 0.45); w.rect(win, uc + 0.7, uc + 1.4, 25.5, 26.4, 0.45); w.box(copper, uc - 0.6, uc + 0.6, 28.5, 30.0, -0.3, 0.3) }
    const n = detail ? 16 : 6, by = ym - 0.1
    turned(brick, c, by, [[12.4, 2.55], [21.6, 2.55]], n); turned(slate, c, by, [[11.0, 1.2], [12.4, 2.55]], n)
    turned(slate, c, by, [[13.2, 2.62], [13.5, 2.62]], n); turned(copper, c, by, [[21.6, 2.95], [22.3, 2.75], [23.4, 1.95], [23.9, 1.2]], n, detail)
    turned(gilt, c, by, [[23.7, 1.3], [24.5, 1.45], [24.5, 0.02]], n)
    const bw = wallsOf(ngon(c, by, 2.55, n)).filter((v) => v.n[1] < -0.6)
    for (const v of bw) v.rect(win, 0.08, v.L - 0.08, 14.0, 18.2, 0.05)
  }

  // ---------------------------------------------------------------- the tower
  {
    const x0 = 28.8, x1 = 38.7, y0 = 8.9, y1 = 19.2, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2
    const r = rectRing(x0, y0, x1, y1), ws = wallsOf(r), EV = 70.4
    brick.loft([up(r, 0), up(r, 50), up(r, EV)]) // a ring at 50, where the floodlight dies away
    // Granite foot, where it stands clear of the wings.
    for (const w of [ws[1], new Wall([X, y0], [x1, y0]), new Wall([x1, y1], [X, y1])]) w.rect(slate, 0, w.L, 0, 4.4, 0.08)
    ws.forEach((w, i) => {
      const u = w.L / 2, east = i === 1
      // Corbelled balcony and triple arcade under each clock.
      w.box(slate, u - 2.85, u + 2.85, 58.9, 59.35, 0, 1.25)
      if (detail) {
        for (let k = 0; k < 5; k++) { const a = u - 2.6 + k * 1.3; w.solid(slate, [[a - 0.2, 56.6], [a + 0.2, 56.6], [a + 0.2, 58.9], [a - 0.2, 58.9]], 0, 0.55); w.box(slate, a - 0.2, a + 0.2, 57.9, 58.9, 0.55, 1.1) }
        w.box(slate, u - 2.85, u + 2.85, 60.35, 60.55, 1.05, 1.25)
        for (let k = 0; k <= 8; k++) w.box(slate, u - 2.8 + k * 0.68, u - 2.62 + k * 0.68, 59.35, 60.35, 1.08, 1.22)
        for (const s of [-1, 1]) w.box(slate, u + s * 2.78 - 0.08, u + s * 2.78 + 0.08, 59.35, 60.5, 0, 1.05)
        w.box(slate, 0, w.L, 57.2, 57.5, 0, 0.2); w.box(slate, 0, w.L, 62.95, 63.15, 0, 0.12)
        corbels(brick, w, 56.7, 57.2, 0.8, 0.34, 0.18)
      } else {
        w.solid(slate, [[u - 2.7, 58.9], [u - 2.7, 56.9], [u + 2.7, 56.9], [u + 2.7, 58.9]], 0, 0.5)
        w.rect(slate, u - 2.85, u + 2.85, 59.35, 60.5, 1.2)
      }
      w.rect(slate, u - 2.3, u + 2.3, 59.35, 62.9, 0.06)
      for (const k of [-1.45, 0, 1.45]) w.poly(win, arched(u + k, 0.52, 60.0, 61.8, q), 0.1)
      // The clock: gilt square, dark glass dial lit at night, gilt ring and hands.
      w.box(copper, u - 2.35, u + 2.35, 63.05, 67.75, 0, 0.22)
      w.rect(gilt, u - 2.15, u + 2.15, 63.25, 67.55, 0.28)
      const n = detail ? 24 : 10, disc = (R: number) => arc(u, 65.4, R, 0, 360, n).slice(0, n)
      w.poly(win, disc(1.9), 0.33)
      const ring = (R0: number, R1: number, d: number) => { const a = arc(u, 65.4, R1, 0, 360, n), b = arc(u, 65.4, R0, 0, 360, n); for (let k = 0; k < n; k++) w.poly(gilt, [a[k], a[k + 1], b[k + 1], b[k]], d) }
      ring(1.65, 1.9, 0.38)
      if (detail) {
        ring(1.02, 1.12, 0.38)
        for (let k = 0; k < 12; k++) { const a = (k * Math.PI) / 6, s = Math.sin(a), c = Math.cos(a), t = 0.07; w.poly(gilt, [[u + c * 1.1 - s * t, 65.4 + s * 1.1 + c * t], [u + c * 1.68 - s * t, 65.4 + s * 1.68 + c * t], [u + c * 1.68 + s * t, 65.4 + s * 1.68 - c * t], [u + c * 1.1 + s * t, 65.4 + s * 1.1 - c * t]], 0.38) }
      }
      // Hands at ten past ten.
      for (const [deg, L, t] of [[150, 1.0, 0.13], [30, 1.55, 0.09]]) {
        const a = (deg * Math.PI) / 180, s = Math.sin(a), c = Math.cos(a)
        w.poly(gilt, [[u - s * t, 65.4 + c * t], [u + s * t, 65.4 - c * t], [u + c * L + (s * t) / 2, 65.4 + s * L - (c * t) / 2], [u + c * L - (s * t) / 2, 65.4 + s * L + (c * t) / 2]], 0.43)
      }
      // White blind arcade under the eaves.
      w.rect(pale, 0.5, w.L - 0.5, 68.1, 69.7, 0.05)
      if (detail) { for (let k = 0; k <= 11; k++) { const a = 0.5 + (k * (w.L - 1)) / 11; w.box(brick, a - 0.09, a + 0.09, 68.1, 69.5, 0, 0.12) } w.box(brick, 0, w.L, 69.55, 70.2, 0, 0.18); w.box(slate, 0, w.L, 67.85, 68.05, 0, 0.14) }
      else for (let k = 1; k < 6; k++) { const a = 0.5 + (k * (w.L - 1)) / 6; w.rect(brick, a - 0.16, a + 0.16, 68.1, 69.7, 0.09) }
      // Shaft: one tall window high up, slits climbing below.
      const clear = i === 1 ? 26 : i === 3 ? 38 : 30
      pane(w, u, 0.75, 51.4, 53.9, 'arch')
      for (const z of [47.5, 43.2, 38.9, 34.6, 30.3, 26]) if (z > clear && detail) pane(w, u, 0.28, z, z + 1.0)
      if (east) { pane(w, u, 1.35, 14.4, 21.4, 'arch'); pane(w, u, 1.2, 7.0, 11.4, 'arch'); band(slate, w, 13.3, 13.7) }
    })
    // Copper spire: swept skirt, square bell stage, steep pyramid.
    const sq = (h: number, z: number) => up(rectRing(cx - h, cy - h, cx + h, cy + h), z)
    const sk: XY[] = detail ? [[EV, 5.85], [EV + 0.25, 5.85], [71.7, 4.95], [73.1, 4.15], [74.6, 3.55], [76.2, 3.15], [77.7, 2.98]] : [[EV, 5.85], [EV + 0.25, 5.85], [72.4, 4.5], [74.6, 3.55], [77.7, 2.98]]
    slate.loft([sq(5.1, EV - 0.35), sq(5.85, EV)])
    copper.loft(sk.map(([z, h]) => sq(h, z)))
    const b = rectRing(cx - 2.98, cy - 2.98, cx + 2.98, cy + 2.98)
    for (const w of wallsOf(b)) {
      const u = w.L / 2, hw = 0.95, zs = 77.7, sp = 80.6, zc = 83
      // Open bell arch: the stage's wall around it, seen through to the far side.
      for (const [a, e] of [[0, u - hw], [u + hw, w.L]]) { w.rect(copper, a, e, zs, zc); face(copper, [w.at(a, zs, -0.5), w.at(e, zs, -0.5), w.at(e, zc, -0.5), w.at(a, zc, -0.5)], [-w.n[0], -w.n[1], 0]) }
      const O = arc(u, sp, hw, 180, 0, detail ? 8 : 4)
      for (let i = 0; i < O.length - 1; i++) { w.poly(copper, [O[i], O[i + 1], [O[i + 1][0], zc], [O[i][0], zc]]); if (detail) face(copper, [w.at(O[i][0], O[i][1], 0), w.at(O[i + 1][0], O[i + 1][1], 0), w.at(O[i + 1][0], O[i + 1][1], -0.5), w.at(O[i][0], O[i][1], -0.5)], [0, 0, -1]) }
      for (const s of [-1, 1]) face(copper, [w.at(u + s * hw, zs, 0), w.at(u + s * hw, zs, -0.5), w.at(u + s * hw, sp, -0.5), w.at(u + s * hw, sp, 0)], [-w.t[0] * s, -w.t[1] * s, 0])
      // The bowed balcony below, with its arms.
      const p = w.at(u, 0, 0), nn = detail ? 12 : 6
      turned(copper, p[0], p[1], detail ? [[75.4, 0.15], [76.4, 0.9], [77.3, 1.5], [77.5, 1.7], [78.5, 1.7], [78.5, 1.45], [77.9, 1.45], [77.9, 0.02]] : [[75.4, 0.1], [77.4, 1.65], [78.4, 1.65], [78.4, 0.02]], nn)
      if (detail) {
        const d = 0.06, O2 = arc(u, sp, 1.35, 0, 180, 8), I2 = arc(u, sp, 1.1, 0, 180, 8)
        for (let i = 0; i < 8; i++) w.poly(copper, [O2[i], O2[i + 1], I2[i + 1], I2[i]], d + 0.1)
        for (const s of [-1, 1]) { w.box(copper, u + s * 2.6 - 0.25, u + s * 2.6 + 0.25, zs, zc, 0, 0.16); w.box(copper, u + s * 2.75 - 0.2, u + s * 2.75 + 0.2, 80.5, 81.0, 0, 0.6) }
        // Lucarnes on the skirt and on the spire.
        for (const s of [-1, 1]) {
          const a = u + s * 2.0
          w.solid(slate, [[a - 0.45, 72.0], [a + 0.45, 72.0], [a + 0.45, 72.8], [a, 73.6], [a - 0.45, 72.8]], 0.5, 2.0, copper); w.rect(win, a - 0.25, a + 0.25, 72.15, 72.75, 2.03)
        }
        w.solid(slate, [[u - 0.4, 85.4], [u + 0.4, 85.4], [u + 0.4, 86.1], [u, 86.9], [u - 0.4, 86.1]], -0.8, 0.0, copper)
      }
    }
    if (detail) turned(slate, cx, cy, [[79.0, 0.72], [79.3, 0.62], [80.2, 0.42], [80.8, 0.06]], 8) // the hour bell
    copper.loft([sq(2.98, 82.9), sq(3.3, 83.2), sq(3.3, 83.5), sq(2.92, 83.7), sq(0.55, 97.0)])
    face(copper, sq(2.98, 82.9), [0, 0, -1]); copper.cap(sq(2.95, 77.75), true)
    turned(copper, cx, cy, [[96.8, 0.72], [97.3, 0.7], [99.6, 0.24], [100.1, 0.24], [100.5, 0.5], [100.9, 0.2], [101.6, 0.14]], detail ? 8 : 4)
    turned(gilt, cx, cy, [[101.5, 0.1], [101.9, 0.55], [102.7, 0.68], [102.7, 0.05]], detail ? 8 : 6)
    turned(gilt, cx, cy, [[102.6, 0.09], [104.2, 0.06]], 4)
    // The weathercock.
    const cock: XY[][] = [[[-0.75, 104.3], [0.1, 104.0], [0.65, 104.45], [0.6, 105.0], [-0.2, 104.7]], [[0.35, 104.7], [0.75, 104.75], [0.95, 105.2], [0.62, 105.6], [0.4, 105.3]], [[-1.0, 105.3], [-0.95, 104.3], [-0.4, 104.4]]]
    for (const c of cock) for (const s of [-1, 1]) face(gilt, c.map(([a, z]) => [cx + a, cy, z] as V3), [0, s, 0])

    // The small stair turret against the tower's court corner.
    const tx = 28.6, ty = 8.6
    brick.loft([up(ngon(tx, ty, 1.6), 24), up(ngon(tx, ty, 1.6), 40.6)])
    for (const w of wallsOf(ngon(tx, ty, 1.6))) if (w.n[1] < 0.3 && w.n[0] < 0.8) w.rect(pale, 0.22, w.L - 0.22, 36.8, 39.4, 0.05)
    turned(slate, tx, ty, [[40.3, 1.6], [40.8, 1.9], [41.2, 1.85], [45.4, 0.05]])
  }

  // The low model drops the slivers at the spires' tips, a few centimetres wide, and undersides on the ground.
  if (!detail) for (const p of [slate, copper, gilt, pale]) {
    const keep = Array.from({ length: p.triangles }, (_, t) => t).filter((t) => {
      const [a, b, c] = [0, 3, 6].map((k) => p.pos.slice(t * 9 + k, t * 9 + k + 3))
      if (Math.max(a[1], b[1], c[1]) < 1e-6) return false
      const e = b.map((v, k) => v - a[k]), f = c.map((v, k) => v - a[k])
      return Math.hypot(e[1] * f[2] - e[2] * f[1], e[2] * f[0] - e[0] * f[2], e[0] * f[1] - e[1] * f[0]) > 0.15
    })
    p.pos = keep.flatMap((t) => p.pos.slice(t * 9, t * 9 + 9)); p.nrm = keep.flatMap((t) => p.nrm.slice(t * 9, t * 9 + 9)); p.uv = keep.flatMap((t) => p.uv.slice(t * 6, t * 6 + 6))
  }

  // Everything above the ground line stands FOOT higher; the walls run down.
  for (const p of [brick, pale, slate, copper, win, gilt]) for (let i = 1; i < p.pos.length; i += 3) if (p.pos[i] > 1e-6) p.pos[i] += FOOT
  const lit = (q: V3, n: V3) => {
    const p: V3 = [q[0], q[1], q[2] - FOOT]
    const wallish = Math.abs(n[2]) < 0.6
    if (!wallish) return 0
    if (p[2] > 56 && p[2] < 71 && p[0] > 27) return 0.95
    if (p[1] > 48 && p[2] > 30.7 && p[2] < 46 && n[1] > 0.5) return 1
    if (p[1] > 62 && p[2] < 25 && n[1] > 0.3) return 0.7 - Math.max(0, p[2] - 10) * 0.02
    return 0
  }
  ship('Copenhagen City Hall', detail ? 'copenhagen-city-hall.detail' : 'copenhagen-city-hall', [
    { part: brick, material: { ...finish('raadhus-brick', 0xb0705a), floodlight: lit } },
    { part: pale, material: { ...PALETTE.stone, floodlight: lit } },
    { part: slate, material: { ...finish('raadhus-slate', 0x5b6168), floodlight: lit } },
    { part: copper, material: finish('raadhus-copper', 0x8fbfa8) },
    { part: win, material: PALETTE.window },
    { part: gilt, material: { ...finish('raadhus-gilt', 0xd8b25a), floodlight: lit } },
  ], { bearing: 311.5, osm: 'relation/52142', height: 105.6 }, detail ? 40000 : 5000, detail ? 1_500_000 : 250_000)
}

if (import.meta.main) { build(false); build(true) }
