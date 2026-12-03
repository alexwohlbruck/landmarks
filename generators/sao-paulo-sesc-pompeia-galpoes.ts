/**
 * SESC Pompeia factory sheds (galpões), São Paulo — procedural, CC0-1.0,
 * no textures. bun generators/sao-paulo-sesc-pompeia-galpoes.ts
 * Writes models/sao-paulo-sesc-pompeia-galpoes.glb (low) and .detail.glb
 * (detail: two-tier windows on concrete transoms with sills, the door's
 * boarded panel and sliding leaves, downpipes, the gables' concrete strips,
 * ridge rolls, the canopy as trusses).
 *
 * The 1938 brick sheds of the old drum factory, kept and opened up by Lina
 * Bo Bardi (1977-86) round a cobbled central street (en.wikipedia). The
 * concrete towers at the back are their own model, sao-paulo-sesc-pompeia.
 * Frame: x east, y north, bearing 0. Anchor -46.683501, -23.525910, the
 * middle of the sheds.
 *
 * From OSM, in this frame (all building=yes, no names):
 * - way/519784033, the west sheds: x -40.7..12.7 along the street, the
 *   main block y -32.5..62 and its north end to y 72, the south block
 *   y -68.4..-38 behind a cross passage (OSM 6.0 m);
 * - way/519784053, the east sheds: x 20.6..40.6 across the street,
 *   y -32.5..33.7, with a narrower north end (OSM 7.3 m);
 * - way/519784051, the north shed behind the main block, x -38.9..-2.7,
 *   y 61.6..81.5 (OSM 7.6 m);
 * - way/519784775, the south-east shed x 19.7..39.2, y -68.6..-39 (OSM
 *   6.5 m), and the small ways 519787429 and 519782801 beside it.
 *
 * The halls run across the site, east-west, so their gable ends face the
 * central street in a row on both sides (p1, p2, p3, p6: gable after gable
 * along the street), and the outermost halls show their long eaves walls
 * to the outside (p5: the south shed's long wall and tile roof under the
 * towers). Hall count from the gables' rhythm on the street, about 12-13 m
 * each (p3, p1): eight in the west main block, five in the east sheds,
 * three in the west south block and in the south-east shed, one each in
 * the north end blocks and the north shed. Eaves 5-5.5 m, roofs pitched
 * about 30° (p3, p6: steeper than first drawn), so ridges near 8.5-9.3 m
 * (OSM's 6-7.3 m read as averages over the roofs). Street gables (p3, p6):
 * every other hall a big boarded timber door in a concrete frame between
 * two tall steel windows, the halls between a row of four windows; concrete
 * piers at the party walls with a green downpipe each, a concrete band at
 * the eaves and a low plinth, concrete coping up the rakes and two concrete
 * strips up the gable (detail). The south-east shed's south wall has a band
 * of high windows under the eaves over its tall windows (p4). A flat steel
 * canopy on trusses spans the cross passage between the west blocks and on
 * across the street (p9, p10, p3; its length ESTIMATED). The
 * leisure hall (the west main block) has a glazed strip along each roof
 * slope near the ridge, seen from inside (p8); the other roofs are plain
 * tile (ESTIMATED: no aerial view was found).
 *
 * Colours: red-brown brick, terracotta tiles, grey concrete bands, dark
 * steel windows, timber doors, dark roof glazing.
 *
 * Photos (Wikimedia Commons; evidence):
 *  p1 Pompeia1 aussen.jpg — JanManu, CC BY-SA 3.0
 *  p2 Pom-aussen-Galpão.jpg — JanManu, CC BY-SA 3.0
 *  p3 Sesc pompeia.JPG — Nevinho, CC BY-SA 3.0
 *  p4 SESC Pompeia - São Paulo - 20220726143144.jpg — Joalpe, CC BY-SA 4.0
 *  p5 Pom-aussen-Sportturm.jpg — JanManu, CC BY-SA 3.0
 *  p6 SESC Pompeia - São Paulo - 20220726142155.jpg — Joalpe, CC BY-SA 4.0
 *  p8 SESC Pompeia, São Paulo, 01-03-2022.jpg — Jcornelius, CC BY-SA 4.0 (leisure hall, inside)
 *  p9 SESC Pompeia - São Paulo - 20220726142109.jpg — Joalpe, CC BY-SA 4.0 (canopy between two gables)
 *  p10 SESC Pompeia - São Paulo - 20220726141954.jpg — Joalpe, CC BY-SA 4.0 (truss over the street)
 * Look-only sources: none. Doubts: no aerial view was found, so the hall
 * widths are spread evenly over each OSM block and the far (outer) gable
 * ends, seen in no photo, are drawn plain with a window pair; which halls
 * have doors follows the mix p3 and p6 show, not a hall-by-hall survey; the
 * downpipes are drawn in the window slate (the model has six materials).
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { beam, box, faceOf, fblock, finishModel, fpanel, prism, rect, type Face, type XY } from './sao-paulo-ipiranga-west-kit'

// OSM frame offset: the anchor sits at OSM-local (-20.5, 10).
const X = (x: number) => x + 20.5, Y = (y: number) => y - 10
const PITCH = Math.tan((30 * Math.PI) / 180)

function build(D: boolean) {
  const brick = new Part(), tile = new Part(), win = new Part(), concrete = new Part(), door = new Part(), glass = new Part()

  /** A tall steel window (p3, p6): one panel in the low model; in detail two tiers on a concrete transom, with a sill. */
  const window = (f: Face, s0: number, s1: number, z0: number, z1: number) => {
    if (!D) return fpanel(win, f, s0, s1, z0, z1, 0.05)
    const zt = z0 + (z1 - z0) * 0.5
    fpanel(win, f, s0, s1, z0, zt - 0.15, 0.04)
    fpanel(win, f, s0, s1, zt + 0.15, z1, 0.04)
    fblock(concrete, f, s0, s1, zt - 0.15, zt + 0.15, 0, 0.08, { top: true, bottom: true })
    fblock(concrete, f, s0 - 0.12, s1 + 0.12, z0 - 0.2, z0, 0, 0.16, { top: true, bottom: true })
  }

  /**
   * Halls side by side along y (n of them) between y0 and y1, each running
   * east-west from x0 to x1 with its gable ends at x0 and x1; eaves e. The
   * end at `street` (x0 or x1) is the street front; `sky` adds the glazed
   * strips by the ridges; `high` puts a band of high windows under the eaves
   * of the south long wall.
   */
  function halls(x0: number, x1: number, y0: number, y1: number, n: number, e: number, street: number, o: { sky?: boolean; high?: boolean } = {}) {
    const w = (y1 - y0) / n, ov = 0.4, r = e + (w / 2) * PITCH
    const fS = street === x1 ? 1 : -1 // which way the street front faces (+x or -x)
    for (let i = 0; i < n; i++) {
      const a = y0 + w * i, b = a + w, m = (a + b) / 2
      box(brick, rect(x0, x1, a, b), 0, e, { top: false })
      // The two roof slopes, drawn both sides so the eaves read from below.
      const sS: V3[] = [[x0 - ov, a - ov, e - 0.25], [x1 + ov, a - ov, e - 0.25], [x1 + ov, m, r], [x0 - ov, m, r]]
      const sN: V3[] = [[x1 + ov, b + ov, e - 0.25], [x0 - ov, b + ov, e - 0.25], [x0 - ov, m, r], [x1 + ov, m, r]]
      for (const q of [sS, sN]) {
        tile.quad(q[0], q[1], q[2], q[3])
        tile.quad(q[1], q[0], q[3], q[2])
      }
      // Detail: the ridge tiles as a capping roll.
      if (D) beam(tile, [x0 - ov, m, r + 0.08], [x1 + ov, m, r + 0.08], 0.4, 0.22)
      if (o.sky) {
        // A glazed strip along each slope just below the ridge (p8), lifted off the tiles.
        for (const [ya, yb] of [[m - 1.9, m - 0.7], [m + 0.7, m + 1.9]]) {
          const z = (y: number) => r - Math.abs(y - m) * PITCH + 0.06
          const xa = x0 + 2, xb = x1 - 2
          if (ya < m) glass.quad([xa, ya, z(ya)], [xb, ya, z(ya)], [xb, yb, z(yb)], [xa, yb, z(yb)])
          else glass.quad([xb, yb, z(yb)], [xa, yb, z(yb)], [xa, ya, z(ya)], [xb, ya, z(ya)])
        }
      }
      // Gable triangles.
      brick.tri([x0, b, e], [x0, a, e], [x0, m, r])
      brick.tri([x1, a, e], [x1, b, e], [x1, m, r])
      const fW: Face = faceOf([x0, b], [x0, a]), fE: Face = faceOf([x1, a], [x1, b])
      const front = street === x1 ? fE : fW, back = street === x1 ? fW : fE
      const c = w / 2
      // The street gable (p3, p6): a wide timber door in a concrete frame with a
      // tall steel window either side, or on the halls between, a row of four
      // windows (p6); concrete piers at the party walls.
      const hasDoor = i % 2 === 0 || n === 1
      if (hasDoor) {
        fblock(concrete, front, c - 2.6, c + 2.6, 0, 4.9, 0, 0.12, { top: true })
        if (!D) fpanel(door, front, c - 2.3, c + 2.3, 0, 4.6, 0.16)
        else {
          // The fixed boarded panel over the opening and the two sliding leaves (p3).
          fblock(door, front, c - 2.3, c + 2.3, 3.0, 4.6, 0.12, 0.2, { top: false })
          fpanel(door, front, c - 2.3, c - 0.03, 0, 2.95, 0.16)
          fpanel(door, front, c + 0.03, c + 2.3, 0, 2.95, 0.16)
        }
      }
      for (const s of hasDoor ? [c - 4.0, c + 4.0] : [c - 4.2, c - 1.4, c + 1.4, c + 4.2]) if (s - 1.0 > 0.5 && s + 1.0 < w - 0.5) window(front, s - 1.0, s + 1.0, 1.2, e - 0.6)
      // Detail: the two concrete strips up the gable from the eaves band (p3).
      if (D) for (const s of [c - 2.4, c + 2.4]) {
        const top = e + (c - Math.abs(s - c)) * PITCH - 0.35
        fblock(concrete, front, s - 0.25, s + 0.25, e - 0.05, top, 0, 0.12, { top: false })
      }
      // The far gable, seen in no photo: a window pair.
      for (const s of [c - 1.6, c + 1.6]) window(back, s - 0.8, s + 0.8, 1.4, 3.6)
      // Piers at the party walls and the ends of the street front, and in
      // detail the green downpipe down each one (p3, p6).
      for (const s of i === 0 ? [0, w] : [w]) {
        const s0 = Math.max(0, s - 0.35), s1 = Math.min(w, s + 0.35)
        fblock(concrete, front, s0, s1, 0, e, 0, 0.18, { top: false })
        if (D && s === w && i < n - 1) {
          const px = street + fS * 0.32, py = a + s
          box(win, rect(px - 0.14, px + 0.14, py - 0.14, py + 0.14), 0.3, e - 0.5)
          box(win, rect(px - 0.3, px + 0.3, py - 0.3, py + 0.3), e - 0.9, e - 0.3, { bottom: true })
        }
      }
      // The concrete coping up the street gable's rakes (p3, p6).
      for (const [ya, yb] of [[a - 0.1, m], [b + 0.1, m]]) beam(concrete, [street + fS * 0.05, ya, e + 0.05], [street + fS * 0.05, yb, r + 0.18], 0.55, 0.32)
    }
    // The concrete band at the eaves and the plinth across the street front.
    const F = street === x1 ? faceOf([x1, y0], [x1, y1]) : faceOf([x0, y1], [x0, y0])
    fblock(concrete, F, 0, y1 - y0, e - 0.5, e - 0.05, 0, 0.22, { top: true, bottom: true })
    fblock(concrete, F, 0, y1 - y0, 0, 0.5, 0, 0.12, { top: true })
    // Windows along the two outer long walls.
    const L = x1 - x0, k = Math.max(1, Math.round(L / 4.6))
    for (const [f, south] of [[faceOf([x0, y0], [x1, y0]), true], [faceOf([x1, y1], [x0, y1]), false]] as [Face, boolean][]) {
      for (let j = 0; j < k; j++) {
        const s = (L * (j + 0.5)) / k
        window(f, s - 1.0, s + 1.0, 1.4, south && o.high ? 3.3 : 3.8)
        // The band of high windows under the eaves (p4), a light a bay.
        if (south && o.high) fpanel(win, f, s - (L / k) / 2 + 0.3, s + (L / k) / 2 - 0.3, e - 1.4, e - 0.55, 0.05)
      }
      if (south && o.high) fblock(concrete, f, 0, L, e - 0.5, e - 0.1, 0, 0.16, { top: true, bottom: true })
    }
  }

  // West sheds, main block (the leisure hall, its street front at x = -8) and the north end.
  halls(X(-59.8), X(-8.0), Y(-22.5), Y(71.8), 8, 5.0, X(-8.0), { sky: true })
  halls(X(-23.2), X(-7.4), Y(71.8), Y(80.6), 1, 5.0, X(-7.4))
  // The north shed (way/519784051) behind the main block, its north side cut on a slant.
  halls(X(-59.4), X(-23.2), Y(72.2), Y(81.4), 1, 5.0, X(-23.2))
  {
    const r = ([[-23.3, 81.4], [-56.4, 91.5], [-59.1, 89.3], [-59.2, 81.4]] as XY[]).map(([x, y]) => [X(x), Y(y)] as XY)
    prism(brick, r, 0, 5.0, { top: false })
    prism(concrete, r, 5.0, 5.4)
  }
  // West sheds, south block behind the cross passage.
  halls(X(-60.9), X(-9.0), Y(-58.0), Y(-28.0), 3, 5.0, X(-9.0))
  // East sheds across the street, their street front at x = 0.
  halls(X(0.2), X(19.6), Y(-22.5), Y(43.6), 5, 5.5, X(0.2))
  halls(X(7.4), X(20.1), Y(43.6), Y(54.4), 1, 5.5, X(7.4))
  // South-east shed and the small blocks beside it.
  halls(X(-0.7), X(18.5), Y(-58.6), Y(-29.0), 3, 5.0, X(-0.7), { high: true })
  {
    const small: [XY[], number][] = [
      [[[-0.7, -46.1], [-0.8, -55.6], [-9.0, -55.8], [-8.9, -46.2]], 4.6],
      [[[0.1, -58.6], [8.9, -58.6], [8.9, -62.1], [0.0, -62.0]], 3.2],
    ]
    for (const [ring, h] of small) {
      const r = ring.map(([x, y]) => [X(x), Y(y)] as XY)
      prism(brick, r, 0, h - 0.4, { top: false })
      prism(concrete, r, h - 0.4, h)
    }
  }

  // The steel canopy over the cross passage and on across the street, between
  // the gables at about 4.5 m (n13: a flat steel roof between two street
  // gables; n11, p3: dark steel trusses over the street). Steel in the dark
  // window slate.
  {
    const ya = Y(-28.0) + 0.1, yb = Y(-22.5) - 0.1, xa = X(-20.0), xb = X(0.2) - 0.05, z = 4.5
    if (!D) box(win, rect(xa, xb, ya, yb), z - 0.35, z, { bottom: true })
    else {
      box(win, rect(xa, xb, ya, yb), z - 0.08, z, { bottom: true })
      // Two trusses along the edges and cross beams every 3 m.
      for (const y of [ya + 0.15, yb - 0.15]) {
        beam(win, [xa, y, z - 0.2], [xb, y, z - 0.2], 0.2, 0.25)
        beam(win, [xa, y, z - 1.1], [xb, y, z - 1.1], 0.2, 0.2)
        const nb = Math.round((xb - xa) / 1.5)
        for (let k = 0; k < nb; k++) {
          const p = xa + ((xb - xa) * k) / nb, q = xa + ((xb - xa) * (k + 1)) / nb
          beam(win, [k % 2 ? p : q, y, z - 1.1], [k % 2 ? q : p, y, z - 0.2], 0.12, 0.12)
        }
      }
      for (let x = xa + 1.5; x < xb; x += 3) beam(win, [x, ya + 0.15, z - 0.25], [x, yb - 0.15, z - 0.25], 0.16, 0.22)
    }
  }

  return [
    { part: brick, material: finish('sesc-brick', 0xc99077) },
    { part: tile, material: PALETTE.terracotta },
    { part: win, material: PALETTE.window },
    { part: concrete, material: finish('sesc-concrete', 0xd3cec4) },
    { part: door, material: finish('sesc-timber', 0x9a6b47) },
    { part: glass, material: PALETTE.glass },
  ]
}

const ID = 'sao-paulo-sesc-pompeia-galpoes', extras = { osm: 'way/519784033', footprint: [81, 143], height: 9.7 }
await finishModel(ID, 'SESC Pompeia (factory sheds)', build(false), extras, 5000)
await finishModel(ID, 'SESC Pompeia (factory sheds)', build(true), extras, 40000, true)
