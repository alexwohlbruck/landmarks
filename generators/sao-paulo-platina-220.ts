/**
 * Platina 220 (São Paulo, Tatuapé; Königsberger Vannucchi, completed 2022)
 * — procedural, CC0-1.0.  bun generators/sao-paulo-platina-220.ts
 *
 * A slender white shaft, 172 m and 50 floors, its faces broken by dark
 * openings in a shifting "pixel" pattern (long balcony slots, single and
 * paired windows, slots that wrap the corners), rising out of a grey block
 * that wraps its sides and back to about 76 m. On the street front the
 * white face runs down to a deep entrance canopy over a glazed shop floor,
 * between the block's two narrow grey flanks; the right-hand flank carries
 * the hotel's lit sign. A dark plant band crowns the shaft.
 *
 * Frame: x along the plan's long side toward Rua Bom Sucesso (east-north-
 * east), y across it, z up, metres; placed at bearing 347.3 so x points to
 * 77.3 deg, the OSM outline's long edges. Anchor -46.5773757, -23.5426685,
 * the outline's centre.
 *
 * Writes a low model (the shaft's openings as bold flat panels, block
 * windows two floors to a panel) and a detail model for zoom 16 up (each
 * opening's head, sill and jambs standing 0.45 m proud so it reads as the
 * deep recess p5, p6 and p8 show, the balconies' top rails, the block's
 * windows floor by floor with rails and slab lines, the canopy's posts,
 * shopfront mullions).
 *
 * Sources:
 *  - OSM way/765992032 (height 172, building:levels 50, Q43685037): a
 *    rectangle 36.1 x 25.8 m with a 1.9 x 6 m bay on the back's north
 *    corner.
 *  - Published: 172 m, 50 floors (pt.wikipedia "Platina 220", Folha de
 *    S.Paulo 2022-08-30).
 *  - Photos (Wikimedia Commons, EVIDENCE):
 *    p1 "Platina 220 2.jpg", Vrsooo, CC BY-SA 4.0 (far, from the south-
 *       west: the block's top at 42% of the height);
 *    p4 "Platina 220 building in June 2024.jpg", Vrsooo, CC0 (night: lit
 *       windows, the sign);
 *    p5 "Platina220 0322-2.jpg", Vrsooo, CC BY-SA 4.0 (the street front
 *       square on: the white face between its grey flanks; its openings
 *       read floor by floor, below);
 *    p6 "Platina 220.jpg", Agent010, CC BY-SA 4.0 (the street front close:
 *       canopy, shop floor, sign);
 *    p8 "Platina 220 (2).jpg", Agent010, CC BY-SA 4.0 (the front and the
 *       right flank, the sign, the canopy);
 *    p9 "Platina220 0322-1.jpg", Vrsooo, CC BY-SA 4.0 (the long side: the
 *       block's six bays and floor bands, the shaft set back above it);
 *    p10 "Lateral Platina220.jpg", Vrsooo, CC BY-SA 4.0;
 *    p11 "Tatuapé skyline.jpg", Vrsooo, CC BY-SA 4.0 (far view).
 *  - Read off p5: each face of the shaft is split into modules about 5.4 m
 *    wide (three on the 18 m faces, five on the 30 m ones); on each floor a
 *    module holds a long slot (balcony), a window, a pair of small windows,
 *    a window and a small one, or nothing, and the corner module often
 *    holds a slot that wraps round the corner. The sequences below are the
 *    street face's upper floors read module by module from p5, repeated
 *    down the faces and shifted on the other faces (their photos are
 *    oblique and show the same grammar, not every window).
 *  - ESTIMATED: the block's top at 76 m (22 floors; p1, p9); the shaft 30 x
 *    18 m, flush with the street front, set 3.9 m in from the block's long
 *    faces (p9, p5: the white face is 18 m of the 25.8 m front); the shop
 *    floor 6.2 m and the canopy 4.5 m deep (p6, p8); the sign on the right
 *    flank 40-60 m up (p6).
 *  - Not modelled: the light-grey lower block left of the front in p5 and
 *    p10, a neighbouring building outside the outline.
 *
 * Night: the windows glow; the shop floor (entrance) and the sign (neon);
 * the white shaft is floodlit (p4).
 *
 * Rework 3: the openings enlarged to the photos' proportions (slots 2.3 m of
 * the 3.44 m floor, windows 2.6 x 2 m, small ones 1.2 x 1.6 m; p5, p6), the
 * grey cladding cooled to the slate of p5 and p8, the sign's column widened
 * to 2.2 m (p6).
 *
 * Still differs: the shaft's opening pattern repeats sequences read off
 * the street face's upper floors, not every window; the INTERCITY letters
 * are one lit band (not a famous sign); the block's back has no open photo.
 */
import { Part, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { face } from './bridge-kit'
import { writeBoth } from './dal-margaret-hunt-hill-bridge'

const H = 172, FLOOR = H / 50, H1 = 76, PODIUM = 6.2
const BX: [number, number] = [-16.1, 18.05], BY: [number, number] = [-12.9, 12.9]   // the block
const TX: [number, number] = [-12, 18.05], TY: [number, number] = [-9, 9]          // the white shaft

type P2 = [number, number]
/** A box's walls (and top, into `top`). */
function box(p: Part, [x0, x1]: P2, [y0, y1]: P2, z0: number, z1: number, top?: Part, under?: Part) {
  face(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0])
  face(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [1, 0, 0])
  face(p, [x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1], [0, 1, 0])
  face(p, [x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [-1, 0, 0])
  if (top) face(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1])
  if (under) face(under, [x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0], [0, 0, -1])
}

/** A wall seen from outside: its left corner, the unit to the right, the outward normal, its length. */
type Wall = { o: P2; u: P2; n: P2; len: number }
const wall = (n: P2, cx: number, cy: number, len: number): Wall => {
  const u: P2 = [-n[1], n[0]]
  return { o: [cx - (u[0] * len) / 2, cy - (u[1] * len) / 2], u, n, len }
}
/** A flush panel on a wall, s0..s1 along it, z0..z1, `off` out from it. */
function panel(p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number, off = 0.05) {
  const P = (s: number, z: number): V3 => [w.o[0] + w.u[0] * s + w.n[0] * off, w.o[1] + w.u[1] * s + w.n[1] * off, z]
  face(p, P(s0, z0), P(s1, z0), P(s1, z1), P(s0, z1), [w.n[0], w.n[1], 0])
}

// ---- The shaft's openings ----------------------------------------------------------
/** Module sequences read off p5, top floor first: S slot, W window, P pair, Ws window + small, s small, C corner slot, sC small + corner slot. */
const SEQ_L = ['S', 'P', 'Ws', 'W', 'P', 'S', 'Ws', 'P', 'Ws', 'W', 'S', 'S', 'Ws', 'P']
const SEQ_M = ['S', 'S', 'S', 'P', 'S', 'W', 'S', 'S', 'S', 'P', 'S', 'W', 'S']
const SEQ_R = ['-', 'W', 'C', 'sC', 'W', 'C', '-', 'W', 'C', 'sC', 'W', 'C']

const shaftWalls = [
  { w: wall([1, 0], TX[1], 0, TY[1] - TY[0]), z0: PODIUM + 0.6, shift: 0 },     // the street front, down to the canopy
  { w: wall([0, 1], (TX[0] + TX[1]) / 2, TY[1], TX[1] - TX[0]), z0: H1 + 0.4, shift: 5 },
  { w: wall([-1, 0], TX[0], 0, TY[1] - TY[0]), z0: H1 + 0.4, shift: 3 },
  { w: wall([0, -1], (TX[0] + TX[1]) / 2, TY[0], TX[1] - TX[0]), z0: H1 + 0.4, shift: 8 },
]
const TOP_FLOOR = 48   // floor 49 is the plant band

/** The reveals round an opening in the detail model: its head, sill and jambs standing 0.45 m proud of the
 * wall, so each opening reads as the deep recess p5 and p8 show. No jamb at a corner. */
function reveal(p: Part, w: Wall, s0: number, s1: number, z0: number, z1: number) {
  const D = 0.45, P = (s: number, z: number, off: number): V3 => [w.o[0] + w.u[0] * s + w.n[0] * off, w.o[1] + w.u[1] * s + w.n[1] * off, z]
  face(p, P(s0, z1, 0), P(s1, z1, 0), P(s1, z1, D), P(s0, z1, D), [0, 0, -1])
  face(p, P(s0, z0, 0), P(s1, z0, 0), P(s1, z0, D), P(s0, z0, D), [0, 0, 1])
  if (s0 > 0.01) face(p, P(s0, z0, 0), P(s0, z1, 0), P(s0, z1, D), P(s0, z0, D), [w.u[0], w.u[1], 0])
  if (s1 < w.len - 0.01) face(p, P(s1, z0, 0), P(s1, z1, 0), P(s1, z1, D), P(s1, z0, D), [-w.u[0], -w.u[1], 0])
}

function openings(win: Part, rail?: Part) {
  // Which floors each face's corner slot wraps round onto the next face's left edge.
  const wraps = shaftWalls.map(() => new Set<number>())
  const plan = shaftWalls.map(({ w, z0, shift }, k) => {
    const nMod = Math.round(w.len / 6), span = (w.len - 1.2) / nMod
    const cells: { a: number; b: number; t: string; fl: number; right: boolean }[] = []
    for (let fl = TOP_FLOOR; fl * FLOOR >= z0; fl--) {
      const i = TOP_FLOOR - fl + shift
      for (let m = 0; m < nMod; m++) {
        const a = 0.6 + m * span + 0.2, b = 0.6 + (m + 1) * span - 0.2
        const right = m === nMod - 1
        const seq = right ? SEQ_R : m % 2 === 0 ? SEQ_L : SEQ_M
        const t = seq[(i + 3 * m) % seq.length]
        cells.push({ a, b, t, fl, right })
        if (right && t.includes('C')) wraps[k].add(fl)
      }
    }
    return cells
  })
  plan.forEach((cells, k) => {
    const { w } = shaftWalls[k], prevWraps = wraps[(k + shaftWalls.length - 1) % shaftWalls.length]
    /** An opening: a dark panel, and in the detail model its reveals. */
    const hole = (s0: number, s1: number, z0: number, z1: number) => { panel(win, w, s0, s1, z0, z1); if (rail) reveal(rail, w, s0, s1, z0, z1) }
    for (const { a, b, t, fl } of cells) {
      const z = fl * FLOOR, lo = z + 0.8, hi = z + 2.8
      const sm = (s: number) => hole(s, s + 1.2, z + 1.0, z + 2.6)
      const wrapIn = prevWraps.has(fl) && a < 1
      /** A balcony's top rail across a slot at the reveals' face, in the detail model. */
      const railed = (s0: number, s1: number) => { if (rail) panel(rail, w, s0, s1, z + 1.55, z + 1.7, 0.3) }
      switch (t) {
        case 'S': if (!wrapIn) { hole(a, b, z + 0.6, z + 2.9); railed(a, b) } break
        case 'W': hole(a + (wrapIn ? 2.6 : 0.4), a + (wrapIn ? 5.0 : 3.0), lo, hi); break
        case 'P': if (!wrapIn) sm(a + 0.6); sm(a + 2.8); break
        case 'Ws': if (!wrapIn) hole(a + 0.4, a + 2.6, lo, hi); sm(b - 1.2); break
        case 's': sm(b - 1.2); break
        case 'C': hole(a + 1.0, w.len, z + 0.6, z + 2.9); railed(a + 1.0, w.len); break
        case 'sC': sm(a + 0.1); hole(a + 2.0, w.len, z + 0.6, z + 2.9); railed(a + 2.0, w.len); break
      }
      // The slot from the previous face's corner, wrapping onto this one.
      if (prevWraps.has(fl) && a < 1) { hole(0, 2.4, z + 0.6, z + 2.9); railed(0, 2.4) }
    }
  })
}

// ---- Build ---------------------------------------------------------------------------
function build(detail: boolean) {
  const white = new Part(), grey = new Part(), roof = new Part(), win = new Part(), shop = new Part(), neon = new Part()

  // Masses: the shaft, the block (with the bay on the back's north corner), the plant band.
  box(white, TX, TY, PODIUM, H, roof)
  // The block is a U round the shaft: its back, and the two flanks that reach the street front.
  box(grey, [BX[0], TX[0]], BY, PODIUM, H1, roof)
  box(grey, [TX[0], BX[1]], [BY[0], TY[0]], PODIUM, H1, roof)
  box(grey, [TX[0], BX[1]], [TY[1], BY[1]], PODIUM, H1, roof)
  box(grey, [-18.05, BX[0]], [6.9, BY[1]], 0, H1, roof)
  // The shaft's crown: a 1.2 m parapet, and the dark plant floor under it (p5).
  for (const [a, b, n] of [[[TX[0], TY[0]], [TX[1], TY[0]], [0, -1]], [[TX[1], TY[0]], [TX[1], TY[1]], [1, 0]], [[TX[1], TY[1]], [TX[0], TY[1]], [0, 1]], [[TX[0], TY[1]], [TX[0], TY[0]], [-1, 0]]] as [P2, P2, P2][])
    face(white, [a[0], a[1], H], [b[0], b[1], H], [b[0], b[1], H + 1.2], [a[0], a[1], H + 1.2], [n[0], n[1], 0])
  for (const { w } of shaftWalls) panel(roof, w, 0.4, w.len - 0.4, H - 2.9, H - 0.7)

  // The shop floor: glazed all round under the block and the shaft, set 0.8 m back (p6, p8).
  const sb = 0.8
  box(shop, [BX[0] + sb, BX[1] - sb], [BY[0] + sb, BY[1] - sb], 0, PODIUM)
  // Its soffit under the block's overhang.
  face(grey, [BX[0], BY[0], PODIUM], [BX[1], BY[0], PODIUM], [BX[1], BY[1], PODIUM], [BX[0], BY[1], PODIUM], [0, 0, -1])
  // Corner piers in the grey cladding, down to the ground.
  for (const x of [BX[0], BX[1] - 1.2]) for (const y of [BY[0], BY[1] - 1.2]) box(grey, [x, x + 1.2], [y, y + 1.2], 0, PODIUM)
  // The entrance canopy along the street front: a thin slab 4.5 m deep with a dark fascia (p6, p8).
  {
    const x0 = BX[1], x1 = BX[1] + 4.5, y0 = BY[0] - 1.5, y1 = BY[1] + 1.5, z0 = PODIUM - 0.2, z1 = PODIUM + 0.5
    box(roof, [x0, x1], [y0, y1], z0, z1, grey, grey)
    if (detail) for (const y of [y0 + 1, (y0 + y1) / 2, y1 - 1]) box(roof, [x1 - 0.8, x1 - 0.5], [y - 0.15, y + 0.15], 0, z0)
  }
  if (detail) {
    // Shopfront mullions every 2.4 m.
    for (const [w, len] of [[wall([1, 0], BX[1] - sb, 0, BY[1] - BY[0] - 2 * sb), BY[1] - BY[0] - 2 * sb], [wall([0, 1], (BX[0] + BX[1]) / 2, BY[1] - sb, BX[1] - BX[0] - 2 * sb), BX[1] - BX[0] - 2 * sb], [wall([0, -1], (BX[0] + BX[1]) / 2, BY[0] + sb, BX[1] - BX[0] - 2 * sb), BX[1] - BX[0] - 2 * sb]] as [Wall, number][]) {
      for (let s = 2.4; s < len - 0.5; s += 2.4) panel(grey, w, s - 0.1, s + 0.1, 0, PODIUM, 0.06)
      panel(grey, w, 0, len, 2.9, 3.1, 0.06)
    }
  }

  // The shaft's openings.
  openings(win, detail ? white : undefined)

  // The block's windows (p9): six bays on the long faces, floor by floor in the detail model, two floors a panel in the low one.
  const blockWalls: { w: Wall; skip?: P2 }[] = [
    { w: wall([0, -1], (BX[0] + BX[1]) / 2, BY[0], BX[1] - BX[0]) },
    { w: wall([0, 1], (BX[0] + BX[1]) / 2, BY[1], BX[1] - BX[0]) },
    { w: wall([-1, 0], BX[0], (BY[0] + 6.9) / 2, 6.9 - BY[0]) },
  ]
  const per = detail ? 1 : 2
  for (const { w } of blockWalls) {
    const bays = Math.max(1, Math.round(w.len / 5.8)), bw = w.len / bays
    for (let fl = 2; fl + per <= 22; fl += per) {
      const z0 = fl * FLOOR, z1 = (fl + per) * FLOOR
      for (let b = 0; b < bays; b++) {
        panel(win, w, b * bw + 0.7, (b + 1) * bw - 0.7, z0 + 0.8, z1 - (detail ? 0.9 : 1.6))
        if (detail) panel(white, w, b * bw + 0.7, (b + 1) * bw - 0.7, z0 + 0.8, z0 + 1.0, 0.09)    // balcony rails (p9)
      }
      if (detail) panel(white, w, 0.1, w.len - 0.1, z0 - 0.1, z0 + 0.15, 0.07)     // the slab lines between floors (p9)
    }
  }
  // The street flanks: the left one a column of dark balconies, the right one blank but for the sign (p5, p6, p8).
  const flankL = wall([1, 0], BX[1], (BY[0] + TY[0]) / 2, TY[0] - BY[0])
  for (let fl = 2; fl + per <= 22; fl += per) panel(win, flankL, 0.5, flankL.len - 0.5, fl * FLOOR + 0.8, (fl + per) * FLOOR - (detail ? 0.9 : 1.6))
  const flankR = wall([1, 0], BX[1], (BY[1] + TY[1]) / 2, BY[1] - TY[1])
  // The sign: a round logo under a column of letters (drawn as one lit band).
  {
    const c = flankR.len / 2, zc = 44, r = 1.8, seg = 16
    const P = (s: number, z: number): V3 => [flankR.o[0] + flankR.u[0] * s + 0.06, flankR.o[1] + flankR.u[1] * s, z]
    for (let i = 0; i < seg; i++) {
      const a0 = (2 * Math.PI * i) / seg, a1 = (2 * Math.PI * (i + 1)) / seg
      neon.tri(P(c, zc), P(c + r * Math.cos(a0), zc + r * Math.sin(a0)), P(c + r * Math.cos(a1), zc + r * Math.sin(a1)), undefined, undefined, undefined, [[1, 0, 0], [1, 0, 0], [1, 0, 0]])
    }
    panel(neon, flankR, c - 1.1, c + 1.1, zc + 2.8, zc + 15, 0.06)   // the letters' column, 2.2 m wide (p6)
  }
  return { white, grey, roof, win, shop, neon }
}

const low = build(false), det = build(true)
const mats = (b: ReturnType<typeof build>) => [
  { part: b.white, material: { ...finish('white-cladding', 0xf1ebe1), floodlight: (_p: V3, n: V3) => (Math.abs(n[2]) < 0.5 ? 0.6 : 0) } },   // the shaft floodlit (p4)
  { part: b.grey, material: finish('grey-cladding', 0x8b8d91) },
  { part: b.roof, material: PALETTE.roof },
  { part: b.win, material: PALETTE.window },
  { part: b.shop, material: PALETTE.entrance },
  { part: b.neon, material: finish('neon-intercity-orange', 0xd9825a) },
]
await writeBoth('sao-paulo-platina-220', 'Platina 220', mats(low), mats(det), {
  license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the outline centre', bearing: 347.3,
})
