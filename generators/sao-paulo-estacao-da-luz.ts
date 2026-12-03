/**
 * Estação da Luz (with the Museu da Língua Portuguesa), São Paulo —
 * procedural, CC0-1.0, no textures.
 * bun generators/sao-paulo-estacao-da-luz.ts
 *
 * Writes two levels of detail in the same frame and materials:
 *  - models/sao-paulo-estacao-da-luz.glb (low, under 250 KB): the masses,
 *    every bay with its windows grouped as one arched panel across the
 *    second and third floors (pavilions and turrets likewise), the Flemish
 *    gables, pinnacles and mansards, the clock tower's stages, the shed's
 *    skylight bands and dark end screens, the iron canopy;
 *  - models/sao-paulo-estacao-da-luz.detail.glb (detailZoom 16, the detail
 *    bar of STYLE.md): the same building one step finer — each floor's own
 *    windows (square-headed on floor 2, paired arches on floor 3, the
 *    pavilions' big and triple arches, the turrets' fan lunettes), the
 *    pilasters between bays, window surrounds and keystones, the
 *    balustrade's piers and ball finials, the canopy's fascia and brackets,
 *    iron cresting on the mansards, the tower's lantern railing and clock
 *    hands, and the end screens' iron mullions and lattice girder.
 *
 * Rework 3 (detail bar): the low model's per-floor windows and the end
 * screens' mullions moved to the detail model; the red brick panels now stop
 * at the second floor, as l13 and l25 show the top floor ochre; the canopy
 * and the end screens are drawn dark, as in l11, l12 and l25.
 *
 * Frame: x along the tracks (model east = compass bearing 105.5°), y across
 * them (model north faces Praça da Luz and the Jardim da Luz), z up, metres.
 * Placed at bearing 15.5°. Anchor -46.63527, -23.53516, near the middle of
 * the OSM outline. y = 0 is street level; the sunken tracks are the map's.
 *
 * Masses, from the OSM outline way/8105832 (height 19.2 m, Prefeitura de
 * São Paulo survey) and its parts, read in this frame:
 * - North range (Museu da Língua Portuguesa), part way/453409290: x -70..57,
 *   y 17..34. Three storeys east of the clock tower (ground arcade behind the
 *   iron canopy, a floor of square-headed windows on brick panels, a floor of
 *   paired round-headed windows; l13, l15, l25), cornice 18.4 m and a
 *   balustrade band, with a central pavilion under a broad slate hip and a
 *   Flemish gable between pinnacles (l13); two storeys between the tower and
 *   the west end pavilion (l13).
 * - End pavilions (east x 50.5..57, west x -70..-60): the range's storeys
 *   (big arched windows on floor 2, triple arched windows on floor 3; l25,
 *   l17) under a crown of Flemish gables and pinnacle turrets and two steep
 *   slate pavilion roofs with tall spikes, one at each end of the pavilion
 *   (l15 before the 2015 fire, l24 and l25 after the restoration; l11 for
 *   the west one). The old model drew these as four corner towers; the
 *   photos show gables and pinnacles round two mansards, now drawn so.
 *   Heights from l25 against the 18.4 m range cornice: gables to 24.2 m,
 *   mansards to 26.6 m, spikes to 32 m. ESTIMATED from photos.
 * - Clock tower, way/1466919862: 7 x 7.2 m at x -31..-24, flush with the
 *   north front. Re-measured from the close-ups l1, l2–l6 and l10 against
 *   its 7 m width: shaft to the entablature at 31 m (three tall arched
 *   lights over a single one, in a brick panel between rusticated corner
 *   piers); clock stage 31.8–39.6 m with the dial (4.1 m across in its
 *   ring) between pilasters; a narrower belfry, 5 m square, to 46.4 m with
 *   corner pinnacles at its foot and a louvred arched opening; a lantern
 *   3.4 m square behind an iron railing to 50 m; a lead dome to 52.2 m, its
 *   finial to 53 m and the rod to 57 m. No published height: ESTIMATED.
 *   The old model's clock and belfry stages were too short.
 * - Train shed: 40 m span, 150 m long, 25 m high over the (sunken) tracks
 *   (pt.wikipedia, "Estação da Luz"). Here y -22.4..16.8, x -79..66,
 *   springing 8.5 m and crown 20 m above the street, with a glazed ridge
 *   lantern and two glazed bands down the slopes (interior l8, l9, l16),
 *   and glazed arched end screens divided by iron mullions over a lattice
 *   girder, open below for the trains (l11, l12).
 * - Four square corner turrets at the shed ends, 8.5 x 9 m from the
 *   outline's notches: walls to 16.5 m in three stages (ground arch, a big
 *   arch with a fan lunette, paired arched lights), a small gable on each
 *   face, corner pinnacles, and a slate pyramid to 24.4 m with a rod to 30 m.
 *   Measured from l11 and l12 against their 8.5 m width; the old model's
 *   spires were about twice too tall.
 * - Rua Mauá side: a long red-brick arcade wall with ochre arched surrounds
 *   (l14), ~10 m, and the central entrance block in the outline's bulge.
 * - The iron canopy along the north front and round the east end (l7, l25),
 *   on cast-iron posts; at the west end the low red-tiled pavilion
 *   (building=roof way/1466919858; l12) and at the east end the flat modern
 *   entrance canopy (way/1466919863; l7, l25), which the old model drew as
 *   a second tiled pavilion.
 *
 * Colours from the daylight photos: ochre-yellow render, red brick panels and
 * tower shaft, dark blue-grey slate mansards and spires, dark grey shed roof
 * (folded into the slate). Night: the north front and tower are floodlit and
 * the clock faces glow (l12 at dusk).
 *
 * Photos (Wikimedia Commons; evidence):
 *  l1 Clock tower of the Estação da Luz, São Paulo.jpg — Wilfredor, CC0
 *  l2–l5 Estação da Luz São Paulo - Torre do Relógio 1–4.JPG — HTPF, public domain
 *  l6 Torre relógio Estação a Luz.jpg — Nanci Medeiros, CC BY-SA 4.0
 *  l7 Estação da Luz, São Paulo (0001 50).jpg — Wilfredor, CC0
 *  l8 Luz Train Station, Sao Paulo.jpg — Wilfredor, CC0
 *  l9 Luz Station, Sao Paulo.jpg — Wilfredor, CC0
 *  l10 Estação da Luz in São Paulo.jpg — Wilfredor, CC0
 *  l11 Webysther 20150509172554 - Estação da Luz.jpg — Webysther Nunes, CC BY-SA 4.0
 *  l12 2015-07-22-Estacao da Luz-01.jpg — M. B., Jr., CC BY-SA 4.0
 *  l13 Estação da Luz, vista do Parque da Luz.jpg — PedroBDoprattsen, CC BY-SA 4.0
 *  l14 Rua Maua - atraz da Estaçao da Luz - panoramio.jpg — Paulo Humberto, CC BY-SA 3.0
 *  l15 Estação da Luz-edit-01.jpg — Cralize / Gaf.arq, public domain
 *  l16 Estação da Luz 2015.jpg — Wilfredor, CC BY-SA 4.0
 *  l17 Estação da Luz four months after the Museu da Língua Portuguesa fire, São Paulo.jpg — Wilfredor, CC0
 *  l24 Estação da Luz, São Paulo (SP).jpg — Marcos Elias de Oliveira Júnior, CC0
 *  l25 Vista da Estação da Luz, São Paulo SP.jpg — HVL, CC BY-SA 4.0
 * No lidar here (tools/lidar.py is US-only). Look-only sources: none.
 * Doubts: all heights above the cornice (tower, mansards, turret spires) are
 * scaled from photos; the two-storey stretch west of the tower is from l13
 * alone; the Rua Mauá side and the shed's south face are from one street
 * photo (l14); the pavilions' south faces, under the shed roof, are plain.
 */
import { Part, type V3 } from './mesh'
import { fp } from './berlin-kit'
import { PALETTE, finish } from './palette'
import {
  archFill, barrel, box, faceOf, faces, farch, fblock, fdisc, fgable, flemish, fpanel, frail, fsym, grow, hip, ledge, pinnacle, pyramid,
  rect, saveLods, spike, windowRow, type Face, type Parts, type Rect,
} from './sao-paulo-luz-kit'

const Y0 = 17, Y1 = 34 // the range's south (shed side) and north (street) walls
const CORNICE = 18.4

function build(D: boolean): Parts {
  const ochre = new Part(), brick = new Part(), slate = new Part(), win = new Part(), glass = new Part(), clock = new Part()
  const an = D ? 8 : 4 // segments in a small arch head
  const flen = (f: Face) => Math.hypot(f.b[0] - f.a[0], f.b[1] - f.a[1])

  /** An arched window with, in the detail model, its ochre archivolt and keystone. */
  function arched(f: Face, s: number, w: number, z0: number, z1: number, d = 0.09) {
    const zs = z1 - w / 2
    if (D) {
      farch(ochre, f, s, w + 0.5, z0 - 0.2, zs, 0.06, an)
      fblock(ochre, f, s - 0.2, s + 0.2, z1 + 0.05, z1 + 0.45, 0, 0.16)
    }
    farch(win, f, s, w, z0, zs, d, an)
  }
  /** A square-headed window with, in the detail model, its frame and sill. */
  function square(f: Face, s: number, w: number, z0: number, z1: number) {
    if (D) {
      fpanel(ochre, f, s - w / 2 - 0.25, s + w / 2 + 0.25, z0 - 0.1, z1 + 0.5, 0.06)
      fblock(ochre, f, s - w / 2 - 0.4, s + w / 2 + 0.4, z0 - 0.35, z0 - 0.1, 0, 0.2, { bottom: true })
    }
    fpanel(win, f, s - w / 2, s + w / 2, z0, z1, 0.1)
  }
  /** Pilasters between bays (detail only). */
  function pilasters(f: Face, s0: number, s1: number, n: number, z0: number, z1: number) {
    if (!D) return
    for (let i = 0; i <= n; i++) {
      const s = s0 + ((s1 - s0) * i) / n
      fblock(ochre, f, s - 0.3, s + 0.3, z0, z1, 0, 0.18, { top: false })
    }
  }

  // ---------------------------------------------------------------------------
  // North range

  /** One three-storey bay: ground arch, brick panel, a square-headed window, two arched windows. */
  function bay3(f: Face, s: number, w: number) {
    farch(win, f, s, 2.8, 0.6, 3.9, 0.06, an)
    fpanel(brick, f, s - w * 0.42, s + w * 0.42, 6.7, 12.2, 0.04) // red brick on the second floor only; the top floor is ochre (l13, l25)
    if (!D) { farch(win, f, s, 2.0, 8.0, 16.2, 0.09, an); return } // low: one panel grouped across floors 2 and 3
    square(f, s, 1.4, 8.0, 11.4)
    for (const e of [-0.62, 0.62]) arched(f, s + e, 0.9, 13.3, 16.2)
  }
  /** One two-storey bay: ground arch, brick panel, a square-headed window. */
  function bay2(f: Face, s: number, w: number) {
    farch(win, f, s, 2.8, 0.6, 3.9, 0.06, an)
    fpanel(brick, f, s - w * 0.42, s + w * 0.42, 6.7, 12.2, 0.04)
    square(f, s, 1.4, 8.0, 11.2)
  }
  function bays(f: Face, s0: number, s1: number, n: number, kind: 2 | 3) {
    const pitch = (s1 - s0) / n
    for (let i = 0; i < n; i++) (kind === 3 ? bay3 : bay2)(f, s0 + pitch * (i + 0.5), pitch)
    pilasters(f, s0, s1, n, 6.7, kind === 3 ? CORNICE : 12.8)
  }

  // East three-storey block, tower to the east end pavilion.
  const east = rect(-24, 50.5, Y0, Y1)
  box(ochre, east, 0, CORNICE)
  ledge(ochre, east, 6.2, 0.35, 0.5)
  ledge(ochre, east, 12.4, 0.3, 0.4)
  ledge(ochre, east, CORNICE, 0.6, 1.0)
  box(ochre, rect(-24, 50.5, Y0 + 0.4, Y1 - 0.4), CORNICE + 1.0, 20.2) // balustrade band
  if (D) {
    // the balustrade's piers over each bay, with ball finials (l13, l25)
    const bf = faceOf([50.5, Y1 - 0.4], [-24, Y1 - 0.4])
    for (const [s0, s1, n] of [[0, 25, 6], [43, 74.5, 7]] as [number, number, number][]) for (let i = 0; i <= n; i++) {
      const s = s0 + ((s1 - s0) * i) / n
      fblock(ochre, bf, s - 0.3, s + 0.3, CORNICE + 1.0, 20.7, 0, 0.25)
      fblock(ochre, bf, s - 0.17, s + 0.17, 20.7, 21.1, 0.04, 0.21)
    }
  }
  hip(slate, rect(-23.6, 50.1, Y0 + 0.8, Y1 - 0.8), 20.2, 1.6, 2.2)
  {
    const F = faces(east)
    // North front: s runs east to west from x = 50.5. The central pavilion (x 7.5..25.5) is drawn on its own.
    bays(F.n, 0, 25, 6, 3)
    bays(F.n, 43, 74.5, 7, 3)
    // Shed side: only the top floor shows over the shed roof.
    windowRow(win, F.s, 0, 74.5, 16, 1.4, 13.2, 16.4, true)
  }

  // Central pavilion, a metre proud of the front, under a broad slate hip with a Flemish gable (l13).
  {
    const pav = rect(7.5, 25.5, Y0, Y1 + 1)
    box(ochre, pav, 0, 20.4)
    ledge(ochre, pav, 6.2, 0.35, 0.5)
    ledge(ochre, pav, 12.4, 0.3, 0.4)
    ledge(ochre, pav, 20.4, 0.6, 1.0, true)
    hip(slate, rect(8.2, 24.8, Y0 + 0.7, Y1 + 0.3), 21.4, 5.6, 3.2)
    const F = faces(pav)
    bays(F.n, 0, 18, 4, 3)
    fsym(ochre, F.n, 9, flemish(3.2, 21.4, 5.2, D ? 4 : 2), -1.2, 0.2)
    arched(F.n, 9, 1.4, 22.0, 24.6, 0.26)
    for (const x of [8.0, 13.0, 20.0, 25.0]) pinnacle(ochre, x, Y1 + 0.55, 0.4, 20.4, 25.2, D)
    spike(slate, 16.5, (Y0 + Y1) / 2, 0.25, 27.0, 31)
  }

  /** An end pavilion: the range's storeys under a crown of Flemish gables, pinnacles and two slate mansards. */
  function endPavilion(x0: number, x1: number, outward: 1 | -1) {
    const r = rect(x0, x1, Y0, Y1), top = 18.9
    box(ochre, r, 0, top)
    ledge(ochre, r, 6.2, 0.35, 0.5)
    ledge(ochre, r, 12.4, 0.3, 0.4)
    ledge(ochre, r, top, 0.6, 0.9, true)
    const F = faces(r), endFace = outward > 0 ? F.e : F.w, W = x1 - x0, Ld = Y1 - Y0
    const fronts: [Face, number][] = [[F.n, W < 8 ? 1 : 2], [endFace, 3]]
    for (const [f, n] of fronts) {
      const L = flen(f), pitch = L / n
      for (let i = 0; i < n; i++) {
        const s = pitch * (i + 0.5)
        farch(win, f, s, 2.4, 0.6, 3.6, 0.06, an)
        fpanel(brick, f, s - pitch * 0.38, s + pitch * 0.38, 6.9, 12.0, 0.04)
        if (!D) { farch(win, f, s, 2.4, 7.8, 16.4, 0.09, an); continue } // low: grouped across floors 2 and 3
        arched(f, s, 1.8, 7.8, 11.6)
        for (const e of [-1, 1]) fdisc(ochre, f, s + e * pitch * 0.3, 11.2, 0.3, 0.07, 8)
        for (const e of [-1.05, 0, 1.05]) arched(f, s + e, 0.8, 13.4, 16.4)
      }
      pilasters(f, 0, L, n, 6.7, top)
    }
    // Parapet band, then the two mansards at the pavilion's north and south ends.
    box(ochre, rect(x0 + 0.3, x1 - 0.3, Y0 + 0.3, Y1 - 0.3), top + 0.9, top + 1.5)
    const cx = (x0 + x1) / 2, m = 3.05
    for (const cy of [Y1 - 3.6, Y0 + 3.6]) {
      const mr = rect(cx - m, cx + m, cy - m, cy + m)
      const [tr, tz] = mansard(slate, mr, top + 1.5, 6.2)
      spike(slate, cx, cy, 0.18, top + 7.7, 32)
      if (D) for (const f of Object.values(faces(tr))) frail(slate, f, 0, flen(f), tz, tz + 0.7, 0.55, 0.08, -0.05) // iron cresting
    }
    // Flemish gables: one on the north front, one before each mansard on the end front.
    const gables: [Face, number, number][] = [[F.n, W / 2, W < 8 ? 2.0 : 2.4], [endFace, 3.4, 2.1], [endFace, Ld - 3.4, 2.1]]
    for (const [f, s, hw] of gables) {
      fsym(ochre, f, s, flemish(hw, top + 0.9, 4.4, D ? 4 : 2), -0.8, 0.15)
      arched(f, s, 1.0, top + 1.5, top + 3.4, 0.21)
      if (D) fsym(ochre, f, s, [[top + 5.3, 0.25], [top + 5.9, 0.12], [top + 6.1, 0]], -0.2, 0.05)
    }
    // Pinnacle turrets at the corners and between the gables.
    const ex = outward > 0 ? x1 - 0.5 : x0 + 0.5, ix = outward > 0 ? x0 + 0.5 : x1 - 0.5
    for (const [x, y] of [[ex, Y1 - 0.5], [ex, Y0 + 0.5], [ix, Y1 - 0.5], [ex, (Y0 + Y1) / 2]] as [number, number][]) pinnacle(ochre, x, y, 0.45, top + 0.9, top + 5.6, D)
    hip(slate, rect(x0 + 0.6, x1 - 0.6, Y0 + 6.4, Y1 - 6.4), top + 1.5, 1.2)
  }
  endPavilion(50.5, 57, 1)
  endPavilion(-70, -60, -1)

  // Two-storey stretch between the west end pavilion and the tower (l13).
  {
    const westMid = rect(-60, -31, Y0, Y1)
    box(ochre, westMid, 0, 12.8)
    ledge(ochre, westMid, 6.2, 0.35, 0.5)
    ledge(ochre, westMid, 12.8, 0.5, 0.8)
    box(ochre, rect(-60, -31, Y0 + 0.3, Y1 - 0.3), 13.6, 14.4)
    hip(slate, rect(-60, -31, Y0 + 0.6, Y1 - 0.6), 14.4, 2.4, 3.5)
    bays(faces(westMid).n, 0, 29, 6, 2)
  }

  // The iron canopy over the north pavement and round the east end, on slender cast-iron posts.
  {
    const strips: [Rect, 'n' | 'e'][] = [[rect(-70, 57, Y1, Y1 + 3.6), 'n'], [rect(57, 60.6, Y0 + 1, Y1 + 3.6), 'e']]
    for (const [c, side] of strips) {
      box(slate, c, 5.8, 6.6, { bottom: true }) // painted iron and sheet roof, dark in l13, l25
      const pitch = D ? 4.2 : 8.4
      if (side === 'n') {
        for (let x = c.x0 + 2; x <= c.x1 - 1; x += pitch) {
          box(slate, rect(x - 0.13, x + 0.13, Y1 + 3.05, Y1 + 3.31), 0, 5.8, { top: false })
          if (D) fblock(slate, faces(rect(x - 0.08, x + 0.08, Y1, Y1 + 3.2)).e, 0.4, 3.0, 4.6, 5.8, -0.16, 0, { bottom: true })
        }
        if (D) fpanel(slate, faces(c).n, 0, c.x1 - c.x0, 5.3, 5.8, 0.02) // the fringed fascia
      } else for (let y = c.y0 + 2; y <= c.y1 - 1; y += pitch) box(slate, rect(c.x1 - 0.43, c.x1 - 0.17, y - 0.13, y + 0.13), 0, 5.8, { top: false })
    }
  }

  // ---------------------------------------------------------------------------
  // Clock tower (l1–l6, l10)

  {
    const T = rect(-31, -24, 27, Y1 + 0.2), cx = -27.5, cy = (27 + Y1 + 0.2) / 2
    box(ochre, T, 0, 31)
    const F = faces(T)
    for (const f of [F.n, F.e, F.w, F.s]) {
      const L = flen(f)
      fpanel(brick, f, 1.2, L - 1.2, 19.6, 30.0, 0.04)
      for (const s of [L / 2 - 1.45, L / 2, L / 2 + 1.45]) arched(f, s, 0.95, 22.6, 28.9)
      arched(f, L / 2, 0.9, 19.9, 21.7)
      if (D) for (const z of [21, 23.5, 26, 28.5]) for (const s of [0.6, L - 0.6]) fblock(ochre, f, s - 0.62, s + 0.62, z, z + 0.18, 0, 0.06) // rustication
    }
    fpanel(brick, F.n, 1.2, 5.8, 8.0, 18.8, 0.04)
    ledge(ochre, T, 18.9, 0.3, 0.5)
    ledge(ochre, T, 31, 0.5, 0.8)
    // Clock stage: corner pilasters, brick infill, the dial in its pale ring, a small window under it.
    const C = rect(-31.3, -23.7, 26.7, Y1 + 0.5)
    box(ochre, C, 31.8, 39.6)
    for (const f of Object.values(faces(C))) {
      const L = flen(f)
      fpanel(brick, f, 1.15, L - 1.15, 32.4, 39.0, 0.04)
      fdisc(ochre, f, L / 2, 36.2, 2.05, 0.07, D ? 20 : 12)
      fdisc(clock, f, L / 2, 36.2, 1.65, 0.11, D ? 20 : 12)
      fpanel(win, f, L / 2 - 0.35, L / 2 + 0.35, 32.9, 33.6, 0.08)
      if (D) {
        fpanel(slate, f, L / 2 - 0.06, L / 2 + 0.06, 36.2, 37.5, 0.13) // hands
        fpanel(slate, f, L / 2 - 0.06, L / 2 + 0.95, 36.14, 36.26, 0.13)
        for (const s of [0.55, L - 0.55]) fblock(ochre, f, s - 0.55, s + 0.55, 38.6, 39.2, 0, 0.2) // capitals
      }
    }
    ledge(ochre, C, 39.6, 0.55, 0.8)
    // Belfry, 5 m square, with corner pinnacles at its foot.
    const B = rect(cx - 2.5, cx + 2.5, cy - 2.5, cy + 2.5)
    box(ochre, B, 40.4, 46.4)
    for (const f of Object.values(faces(B))) {
      fpanel(brick, f, 0.9, 4.1, 40.9, 45.8, 0.04)
      arched(f, 2.5, 1.2, 41.6, 45.0)
      if (D) for (const s of [0.45, 4.55]) fblock(ochre, f, s - 0.4, s + 0.4, 40.4, 46.4, 0, 0.15, { top: false })
    }
    for (const [x, y] of [[-3.3, -3.4], [3.3, -3.4], [3.3, 3.4], [-3.3, 3.4]]) pinnacle(ochre, cx + x, cy + y, 0.32, 40.4, 44.2, D)
    ledge(ochre, B, 46.4, 0.5, 0.6)
    // Lantern behind its railing, then the lead dome.
    const Lt = rect(cx - 1.7, cx + 1.7, cy - 1.7, cy + 1.7)
    box(ochre, Lt, 47.0, 50.0)
    for (const f of Object.values(faces(Lt))) arched(f, 1.7, 0.9, 47.4, 49.4)
    for (const [x, y] of [[-2.6, -2.6], [2.6, -2.6], [2.6, 2.6], [-2.6, 2.6]]) box(ochre, rect(cx + x - 0.22, cx + x + 0.22, cy + y - 0.22, cy + y + 0.22), 47.0, 48.1)
    if (D) for (const f of Object.values(faces(rect(cx - 2.6, cx + 2.6, cy - 2.6, cy + 2.6)))) frail(slate, f, 0.3, 4.9, 47.0, 47.9, 0.5, 0.06, -0.06)
    ledge(ochre, Lt, 50.0, 0.3, 0.4)
    domeOn(slate, cx, cy, 1.95, 50.4, 1.8, D ? 16 : 10, D ? 5 : 3)
    box(slate, rect(cx - 0.25, cx + 0.25, cy - 0.25, cy + 0.25), 52.2, 53.0)
    spike(slate, cx, cy, 0.08, 53.0, 57)
  }

  // ---------------------------------------------------------------------------
  // Train shed

  const SX0 = -79, SX1 = 66, SY0 = -22.4, SY1 = Y0 - 0.2, SPRING = 8.5, RISE = 11.5, SEG = D ? 18 : 12
  {
    const sky = D ? [4, 5, 12, 13] : [3, 8]
    const prof = barrel(slate, SX0, SX1, SY0, SY1, SPRING, RISE, SEG, (k) => (sky.includes(k) ? glass : slate))
    // Underside, so the vault reads from inside its open ends too.
    const under = new Part()
    barrel(under, SX0, SX1, SY0, SY1, SPRING - 0.05, RISE, SEG)
    for (let i = 0; i < under.pos.length; i += 9) {
      const a: V3 = [under.pos[i], -under.pos[i + 2], under.pos[i + 1]]
      const b: V3 = [under.pos[i + 3], -under.pos[i + 5], under.pos[i + 4]]
      const c: V3 = [under.pos[i + 6], -under.pos[i + 8], under.pos[i + 7]]
      slate.tri(a, c, b)
    }
    // Glazed ridge lantern along the crown.
    const yc = (SY0 + SY1) / 2, R = 6.8 / 2
    const half = (SY1 - SY0) / 2, Rv = (half * half + RISE * RISE) / (2 * RISE)
    const zAt = (y: number) => SPRING + RISE - Rv + Math.sqrt(Rv * Rv - (y - yc) * (y - yc))
    const zl = zAt(yc + R), zt = SPRING + RISE + 1.3
    const lan = rect(SX0 + 4, SX1 - 4, yc - R, yc + R)
    const LF = faces(lan)
    for (const f of [LF.s, LF.n]) fpanel(glass, f, 0, SX1 - SX0 - 8, zl - 0.1, zt, 0)
    for (const f of [LF.e, LF.w]) fpanel(slate, f, 0, 2 * R, zl - 0.1, zt, 0)
    hip(slate, rect(SX0 + 3.6, SX1 - 3.6, yc - R - 0.4, yc + R + 0.4), zt, 1.1)
    // End screens: dark glazing (window colour; the screens read dark in l11, l12) divided by iron mullions over a lattice girder; open below for the trains.
    const GB = 6.9, GT = 7.8
    for (const [x, outward] of [[SX1, true], [SX0, false]] as [number, boolean][]) {
      const o = outward ? 0.35 : -0.35
      archFill(win, x - o, prof.map(([y, z]) => [y, Math.max(z, GT)] as [number, number]), GT, outward)
      box(slate, rect(x - 0.5, x + 0.5, SY0, SY1), GB, GT, { bottom: true })
      for (let k = 0; k < prof.length - 1; k++) {
        const [ya, za] = prof[k], [yb, zb] = prof[k + 1]
        xquad(slate, x + o, ya, yb, za - 0.9, za, zb - 0.9, zb, outward)
      }
      const nm = D ? 15 : 0 // iron mullions: detail only
      for (let i = 1; i <= nm; i++) {
        const y = SY0 + ((SY1 - SY0) * i) / (nm + 1)
        xquad(slate, x + o * 0.6, y - 0.13, y + 0.13, GT, GT, zAt(y) - 0.8, zAt(y) - 0.8, outward)
      }
      if (D) {
        // a transom arc a third of the way up, and the girder's lattice
        const zr = (y: number) => GT + (zAt(y) - GT) * 0.45
        for (let i = 0; i < 16; i++) {
          const ya = SY0 + 2 + ((SY1 - SY0 - 4) * i) / 16, yb = SY0 + 2 + ((SY1 - SY0 - 4) * (i + 1)) / 16
          xquad(slate, x + o * 0.6, ya, yb, zr(ya) - 0.12, zr(ya) + 0.12, zr(yb) - 0.12, zr(yb) + 0.12, outward)
        }
        for (let y = SY0; y < SY1 - 0.1; y += 1.8) {
          xquad(slate, x + o * 1.6, y, y + 1.8, GB - 1.0, GB - 0.85, GB - 0.15, GB, outward)
          xquad(slate, x + o * 1.6, y, y + 1.8, GB - 0.15, GB, GB - 1.0, GB - 0.85, outward)
        }
        box(slate, rect(x - 0.4, x + 0.4, SY0, SY1), GB - 1.15, GB - 0.9, { bottom: true })
      }
    }
  }

  // Rua Mauá side: brick arcade wall with ochre arched surrounds, and the entrance block.
  {
    const w = rect(SX0, SX1, -23.2, SY0)
    box(brick, w, 0, 10.4)
    ledge(ochre, w, 10.0, 0.5, 0.6, true)
    const F = faces(w)
    for (const [s0, s1] of [[0, 53.6], [90.4, 145]]) {
      const n = Math.round((s1 - s0) / 5.6)
      for (let i = 0; i < n; i++) {
        const s = s0 + ((s1 - s0) / n) * (i + 0.5)
        farch(ochre, F.s, s, 3.6, 1.6, 6.6, 0.05, an)
        farch(win, F.s, s, 2.8, 2.0, 6.6, 0.09, an)
        if (D) fblock(ochre, F.s, s + 2.8 - 0.35, s + 2.8 + 0.35, 0, 10.0, 0, 0.2, { top: false })
      }
    }
    const e = rect(-24.9, 11.4, -27, -23.2)
    box(ochre, e, 0, 11.6)
    ledge(ochre, e, 5.8, 0.3, 0.4)
    ledge(ochre, e, 11.6, 0.5, 0.7)
    hip(slate, rect(-24.9, 11.4, -27, -22.4), 12.3, 2.0, 1.4)
    const EF = faces(e)
    for (let i = 0; i < 6; i++) {
      const s = 3 + i * 6.06
      farch(win, EF.s, s, 2.6, 0.6, 4.6, 0.08, an)
      arched(EF.s, s, 1.6, 7.0, 10.6)
    }
    pilasters(EF.s, 0, 36.3, 6, 0, 11.6)
  }

  // Corner turrets at the shed ends (l11, l12): three stages, gables, corner pinnacles, a slate pyramid.
  for (const t of [rect(-87.5, -79, -24, -15), rect(-87.3, -79, 10.9, 19.6), rect(66, 74.2, -24.3, -15.3), rect(66, 74.3, 10.7, 19.7)]) {
    const H = 16.5
    box(ochre, t, 0, H)
    ledge(ochre, t, 6.2, 0.3, 0.4)
    ledge(ochre, t, 12.6, 0.3, 0.4)
    ledge(ochre, t, H, 0.45, 0.5, true)
    const F = faces(t)
    const out = t.x0 > 0 ? F.e : F.w
    for (const f of [out, F.n, F.s]) {
      const L = flen(f), s = L / 2
      farch(win, f, s, 2.4, 0.4, 4.4, 0.08, an)
      fpanel(brick, f, 1.0, L - 1.0, 6.9, 12.2, 0.04)
      if (!D) { farch(win, f, s, 2.6, 7.4, 15.6, 0.09, an); fgable(ochre, f, s - 2.2, s + 2.2, H + 0.5, 1.8, -0.6, 0.1); continue } // low: grouped across stages 2 and 3
      // the big arch: two small lights under a fan lunette
      farch(ochre, f, s, 4.2, 7.1, 9.6, 0.06, an)
      farch(win, f, s, 3.4, 9.6, 9.6, 0.1, an)
      for (const e of [-0.8, 0.8]) arched(f, s + e, 0.9, 7.4, 9.3)
      if (D) for (let k = 1; k < 6; k++) {
        const a = (Math.PI * k) / 6
        fbar(slate, f, s + 0.3 * Math.cos(a), 9.6 + 0.3 * Math.sin(a), s + 1.65 * Math.cos(a), 9.6 + 1.65 * Math.sin(a), 0.1, 0.13)
      }
      for (const e of [-0.7, 0.7]) arched(f, s + e, 0.85, 13.2, 15.6)
      fgable(ochre, f, s - 2.2, s + 2.2, H + 0.5, 1.8, -0.6, 0.1)
    }
    for (const [x, y] of [[t.x0, t.y0], [t.x1, t.y0], [t.x1, t.y1], [t.x0, t.y1]]) pinnacle(ochre, x + (x === t.x0 ? 0.4 : -0.4), y + (y === t.y0 ? 0.4 : -0.4), 0.35, H + 0.5, H + 2.9, D)
    pyramid(slate, grow(t, 0.3), H + 0.5, 7.4)
    spike(slate, (t.x0 + t.x1) / 2, (t.y0 + t.y1) / 2, 0.14, H + 7.8, 30)
  }

  // West end: the low red-tiled pavilion (l12).
  {
    const r = rect(-93.8, -70.4, 19.4, 30.9)
    box(ochre, r, 0, 5.6)
    ledge(ochre, r, 5.6, 0.5, 0.5)
    hip(brick, grow(r, 0.4), 6.1, 3.0)
    const F = faces(r)
    for (const f of [F.n, F.w]) {
      const L = flen(f)
      windowRow(win, f, 0.6, L - 0.6, Math.max(2, Math.round(L / 4.2)), 2.2, 0.6, 4.4, true)
    }
  }
  // East end: the flat modern entrance canopy on slim posts (l7, l25).
  {
    const r = rect(60.6, 81.4, 19.9, 31.0)
    box(ochre, r, 4.6, 5.1, { bottom: true })
    for (const x of [64, 72, 80]) for (const y of [21, 30]) box(slate, rect(x - 0.15, x + 0.15, y - 0.15, y + 0.15), 0, 4.6, { top: false })
  }

  // Floodlit: the north front and the tower brightly, the other fronts dimly.
  const lit = (p: V3, n: V3): number => {
    if (p[0] > -31.5 && p[0] < -23.5 && p[1] > 26) return n[2] > 0.7 ? 0.3 : 0.95
    if (n[2] > 0.7) return 0.1
    return n[1] > 0.5 && p[1] > Y1 - 1 ? 0.85 : 0.3
  }
  return [
    { part: ochre, material: { ...finish('luz-ochre', 0xe2c991), floodlight: lit } },
    { part: brick, material: { ...finish('luz-brick', 0xc0846a), floodlight: lit } },
    { part: slate, material: finish('luz-slate', 0x6c7482) },
    { part: win, material: PALETTE.window },
    { part: glass, material: { ...PALETTE.glass, color: 0x8597a6, doubleSided: true } },
    { part: clock, material: finish('neon-luz-clock', 0xf1ead8) },
  ]
}

/** A quad in the plane x = x between y ya..yb, its bottom and top edges free (za0..za1 at ya, zb0..zb1 at yb), facing ±x. */
function xquad(p: Part, x: number, ya: number, yb: number, za0: number, za1: number, zb0: number, zb1: number, east: boolean) {
  const A: V3 = [x, ya, za0], B: V3 = [x, yb, zb0], C: V3 = [x, yb, zb1], Dd: V3 = [x, ya, za1]
  if (east) p.quad(A, B, C, Dd)
  else p.quad(B, A, Dd, C)
}

/** A thin flush bar on a face from (s0, z0) to (s1, z1), w wide, d proud. */
function fbar(p: Part, f: Face, s0: number, z0: number, s1: number, z1: number, w: number, d: number) {
  const L = Math.hypot(s1 - s0, z1 - z0), ns = (-(z1 - z0) / L) * (w / 2), nz = ((s1 - s0) / L) * (w / 2)
  p.quad(fp(f, s0 - ns, z0 - nz, d), fp(f, s1 - ns, z1 - nz, d), fp(f, s1 + ns, z1 + nz, d), fp(f, s0 + ns, z0 + nz, d))
}

/** A steep slate pavilion roof: bellied sides up to a low, nearly flat top. Returns the top's rectangle and height. */
function mansard(p: Part, r: Rect, z: number, h: number): [Rect, number] {
  const cx = (r.x0 + r.x1) / 2, cy = (r.y0 + r.y1) / 2, hx = (r.x1 - r.x0) / 2, hy = (r.y1 - r.y0) / 2
  const lvl = (k: number): Rect => rect(cx - hx * k, cx + hx * k, cy - hy * k, cy + hy * k)
  const ring = (q: Rect, zz: number): V3[] => [[q.x0, q.y0, zz], [q.x1, q.y0, zz], [q.x1, q.y1, zz], [q.x0, q.y1, zz]]
  p.loft([ring(lvl(1), z), ring(lvl(0.9), z + h * 0.45), ring(lvl(0.68), z + h * 0.82)])
  pyramid(p, lvl(0.68), z + h * 0.82, h * 0.18)
  return [lvl(0.68), z + h * 0.82]
}

/** A dome on a circle: smooth half-ellipsoid, r wide and h tall. */
function domeOn(p: Part, x: number, y: number, r: number, z: number, h: number, n: number, rows: number) {
  const pt = (i: number, j: number): V3 => {
    const a = (2 * Math.PI * i) / n, b = (Math.PI / 2) * (j / rows)
    return [x + r * Math.cos(b) * Math.cos(a), y + r * Math.cos(b) * Math.sin(a), z + h * Math.sin(b)]
  }
  for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) {
    if (j === rows - 1) p.tri(pt(i, j), pt(i + 1, j), pt(i, j + 1))
    else p.quad(pt(i, j), pt(i + 1, j), pt(i + 1, j + 1), pt(i, j + 1))
  }
}

await saveLods('sao-paulo-estacao-da-luz', 'Estação da Luz', build(false), build(true), { bearing: 15.5, osm: 'way/8105832', footprint: [175, 65], height: 57 }, 6500)
