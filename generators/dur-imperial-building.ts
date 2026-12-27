/**
 * Imperial Building (Imperial Tobacco Company Factory), 215 Morris Street,
 * Durham, North Carolina, 1916. Original procedural geometry, CC0-1.0.
 *
 *   bun generators/dur-imperial-building.ts
 *
 * Writes the low model and, from the same massing, the detail model.
 *
 * IDENTITY: OSM way/30886191 "Imperial Building". Its name banners (photos 1-4)
 *   and item 12 of the Bright Leaf Historic District nomination, DH0071 (C. R.
 *   Brown, 1999), https://files.nc.gov/ncdcr/nr/DH0071.pdf, confirm it: a
 *   three-storey block on Morris Street and a second block behind it, joined
 *   at both ends round a narrow court, a long two-storey wing on Fernway
 *   Avenue, a small two-storey office at the south end with a hooded door on
 *   Tuscan columns, curved and gabled parapets, white stone squares and diamonds.
 * Frame: x 4.25 degrees south of east (away from Morris Street is -x), y north
 *   along Morris Street, z up; placement bearing 4.25; origin at the OSM
 *   outline's centroid. Z counts from the zero of the terrain grid (116.36 m);
 *   z = 0 in the model is BASE, just under the lowest ground, at the north-west
 *   corner. On the terrain check 0.7 m2 of a bay's sill at the south-east corner
 *   lies 0.26 m under the pavement, within the error on the level.
 *
 * PLAN: the OSM outline, +/- 0.4 m; roofs, courts, skylights and the chimney
 *   from NC OneMap orthophotos of 2016-19 and the latest year, moved 2.2 m
 *   south, by which their roofs lean off the outline.
 * HEIGHTS: no lidar covers Durham and none is published but the storeys. They
 *   come from one camera fit of photos 1, 2, 5 and 6 to the outline and the
 *   terrain (residuals 4 to 6 px of 1,280): +/- 0.1 m between features, but only
 *   +/- 0.4 m on the level, as cars and fences hide the walls' feet. The fit's
 *   pavement lies 0.5 m under the terrain's on both streets, so BASE raises the
 *   whole building by that. Photo 7, added after, fits to 2 px. Main block: gutter
 *   16.5, corner piers 17.9, arches 18.7, gable 18.25, storeys 4.2 apart; so the
 *   gutter is 12.9 over the Morris Street pavement. Office 11.75, tower 15.4,
 *   south wing 15.2, Fernway Avenue wing 12.3, chimney 29.7 (+/- 1).
 *   A check: three storeys of 13 ft 9 in, as at Brightleaf Square, make 12.6 m.
 * NOT SHOWN BY ANY PHOTO: the west fronts and the courts, drawn with the
 *   pilastered bays that the nomination says run all round, without windows. The
 *   west half of the Fernway Avenue front is behind trees; its window rhythm
 *   carries on from the part that shows. Heights of the middle halls (13) are
 *   from shadows, +/- 1 m.
 * ARCHITECT: none is named in the nomination, by Open Durham or by the Durham
 *   County Library, which gives T. H. Lawrence as the builder.
 *
 * PHOTOS (evidence), all by Warren LeMay, 2019, CC0,
 *   https://commons.wikimedia.org/wiki/File:Imperial_Tobacco_Company_Building,_Durham,_NC_(...).jpg
 *  1 49139675488 (south-east corner)       2 49140365912 (the same, upright)
 *  3 49140367387 (Morris Street, banners, awning)
 *  4 49139674808 (south-east corner)       5 49140374007 (north front)
 *  6 49140176846 (the same, upright)       7 49139682668 (Fernway Avenue)
 *  8 49140171741, 49139678593, 49140367872 (Morris Street, windows, gutter)
 *  9 49140178211 (north front and Fernway Avenue, second hooded door)
 *  Aerials: NC OneMap, https://services.nconemap.gov, "free and unrestricted use".
 *
 * SIGNS: IMPERIAL BUILDING 1916 on the two banners is the building's own name and
 *   its only name sign, so it is lettered, traced from photo 3. This goes beyond
 *   STYLE.md, "Famous signs", as the user asked for real lettering. The Bullpen
 *   and Duke I&E blade sign is a tenant's and is left out.
 * LEFT OUT: the iron fence and flagpole, the walled plant yard at the west end
 *   (outside the outline), glazing bars beyond one cross in each sash window.
 */
import { Kit, Wall, type XY } from './dur-hill-building'
import { ink, loops, opening } from './dur-yuille-warehouse'
import { finish, PALETTE } from './palette'
import type { V3 } from './mesh'

const BASE = -0.15, z = (v: number) => v - BASE
const XE = 32.6, XW = 13, YS = -33.4, YN = 33.9
const GUTTER = 16.5, PIER = 17.9, DIP = 17.55, CROWN = 18.7, SHOULDER = 17.95, PEAK = 18.25
/** Window sills and heads of the three storeys. */
const ROWS: XY[] = [[3.6, 6.11], [7.66, 10.24], [11.84, 14.44]]
const D = 0.18
const BANNER = {
  name: loops('69,493 60,488 54,478 39,491 28,491 19,485 13,471 13,434 22,443 46,443 84,441 90,438 92,431 95,432 94,478 84,490|19,462 20,471 36,475 48,472 52,460 23,459|24,34 22,26 26,1 30,2 32,9 106,7 114,0 119,1 115,30 110,29 109,22 50,24 29,26|94,348 86,342 38,328 34,324 96,297 96,311 90,306 80,310 81,327 90,329 93,323 96,324|77,401 89,388 90,374 42,375 37,381 37,355 41,360 70,360 87,359 92,352 96,353 95,397|37,294 37,268 42,274 63,274 90,272 94,265 98,266 96,292 90,286 79,286 43,288|96,261 71,244 59,255 43,254 37,246 37,209 40,208 42,213 74,213 94,211 100,205 99,232 93,226 72,227 99,244 99,259|83,199 95,187 95,171 73,173 74,180 85,183 83,186 62,187 55,187 55,184 64,182 67,173 45,173 42,179 44,189 58,197 37,196 40,154 44,159 84,159 95,158 100,151 104,152 101,196|41,556 39,542 44,547 81,546 90,539 91,526 85,521 46,522 40,529 39,502 44,508 81,506 94,513 98,520 98,536 90,546 74,551 46,551|42,590 40,567 49,571 79,570 98,563 98,590 92,584 47,585|41,230 40,235 52,241 63,239 68,232 67,227|82,646 81,643 93,633 94,619 52,618 42,624 41,600 50,604 81,603 92,601 95,595 99,597 100,643|53,150 41,142 41,106 46,110 73,110 96,109 104,103 108,104 105,128 99,122 80,123 74,143 66,149|67,711 54,707 47,700 42,656 47,661 70,661 93,659 99,652 102,674 99,695 88,707|44,101 44,83 86,69 83,65 47,56 47,37 52,41 91,41 105,40 111,34 115,35 112,50 106,44 65,45 112,60 112,63 60,81 100,81 110,74 108,99 101,94 91,94 49,96|49,806 47,791 53,796 77,793 46,773 45,755 50,758 97,757 103,750 104,768 97,761 63,762 60,765 108,799 53,800|47,747 45,720 48,725 85,725 97,723 99,717 104,719 103,746 96,739 82,739 51,740|83,868 81,843 90,850 105,846 103,835 88,828 64,829 54,833 50,838 50,848 68,862 47,863 50,858 46,847 48,827 54,819 66,813 91,814 101,820 109,832 108,861 105,864 88,864|47,678 46,685 50,690 65,695 86,693 96,683 94,674|46,126 48,135 64,136 72,131 73,124|57,459 57,468 65,475 82,475 90,468 89,457|60,318 60,321 76,323 75,313'),
  year: loops('36,65 13,58 23,54 23,25 17,17 43,17 36,24 39,57 39,64|73,65 60,58 57,45 66,34 80,33 75,26 59,17 82,24 96,44 96,54 90,61|71,48 71,60 79,62 83,52 82,40 73,39|126,65 109,59 115,55 115,43 112,22 107,18 129,19 124,24 128,56|173,64 156,59 145,48 142,30 147,21 159,18 173,27 173,43 166,48 157,47 160,55|154,33 154,43 162,43 162,22 154,24'),
}

function build(fine: boolean) {
  const k = new Kit({
    brick: finish('brown-brick', 0xa6725f),
    window: PALETTE.window,
    trim: finish('white-stone', 0xf2ede2),
    roof: finish('pale-roof', 0xdcdad4),
    gutter: finish('orange-gutter', 0xc4674e),
    blue: finish('blue-canvas', 0x2f4f9f),
    ...(fine ? { shade: finish('shadowed-brick', 0x7d5248), glass: PALETTE.glass } : {}),
  }, 'brick', fine)
  const box = (x0: number, x1: number, y0: number, y1: number, a: number, b: number, m: string, top = m, under = false) => k.box([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], z(a), z(b), m, top, under)

  /** A white sash window with a segmental head and a stone sill, d in front of the wall. */
  const sash = (w: Wall, s: number, [lo, hi]: XY, hw = 0.55, d = -D) => {
    opening(w, 'trim', s, hw, z(lo), z(hi), d + 0.03, 0.2, fine ? 4 : 0)
    opening(w, 'window', s, hw - 0.12, z(lo) + 0.1, z(hi) - 0.12, d + 0.055, 0.16, fine ? 4 : 0)
    if (!fine) return
    const m = (lo + hi) / 2 - 0.06
    w.rect('trim', s - hw + 0.12, s + hw - 0.12, z(m), z(m) + 0.09, d + 0.07)
    w.rect('trim', s - 0.03, s + 0.03, z(lo) + 0.1, z(hi) - 0.14, d + 0.07)
    w.block('trim', s - hw - 0.08, s + hw + 0.08, z(lo) - 0.16, z(lo), d, d + 0.12, true)
  }
  /** A blind window: its arch and its stone sill only. */
  const blind = (w: Wall, s: number, [lo, hi]: XY, hw = 0.55, d = -D) => {
    if (!fine) return
    opening(w, 'shade', s, hw, z(lo), z(hi), d + 0.02, 0.2, 4)
    w.block('trim', s - hw - 0.05, s + hw + 0.05, z(lo) - 0.14, z(lo), d, d + 0.1, true)
  }
  /** Brick wall with bays sunk between pilasters; pendants hang in each bay's head. */
  type Bay = [number, number]
  const front = (w: Wall, top: number, bays: Bay[], foot: number, head: number, s0 = 0, s1 = w.L) => {
    w.face(s0, s1, 0, z(top), bays.map(([a, b]) => ({ s: (a + b) / 2, w: b - a, z0: z(foot), z1: z(head), depth: D, sheet: 'brick' })))
    if (fine) for (const [a, b] of bays) w.rect('shade', a, b, z(head) - 0.14, z(head), -D + 0.015)
    if (fine) for (const [a, b] of bays) for (const s of b - a > 2.4 ? [a + 0.22, (a + b) / 2, b - 0.22] : []) w.block('brick', s - 0.2, s + 0.2, z(head) - (s === (a + b) / 2 ? 0.45 : 0.75), z(head), -D, 0, true)
  }
  /** A white coping along a wall's top, over a parapet t thick. */
  const coping = (w: Wall, a: number, b: number, h: number, t = 0.4) => {
    w.block('trim', a, b, z(h) - 0.22, z(h), 0, 0.08, true); w.level('trim', a, b, z(h), -t - 0.08, 0)
    w.behind('trim', a, b, z(h) - 0.22, z(h), -t - 0.08); w.cross('trim', a, z(h) - 0.22, z(h), -t - 0.08, 0, false); w.cross('trim', b, z(h) - 0.22, z(h), -t - 0.08, 0, true)
  }
  /** A parapet standing on the wall from `foot` up to a profile, capped in white. */
  const parapet = (w: Wall, prof: XY[], foot: number, t = 0.45) => {
    const p = k.parts.trim, e = 0.09, c = 0.24
    for (let i = 0; i + 1 < prof.length; i++) {
      const [s0, h0] = prof[i], [s1, h1] = prof[i + 1], v0 = z(h0), v1 = z(h1), f = z(foot)
      if (s1 - s0 < 1e-6) {
        // A step: white on its rising face, brick below the coping's depth.
        const up = h1 > h0, [lo, hi] = up ? [v0, v1] : [v1, v0]
        w.cross('trim', s0, lo - c, hi, -t - e, e, !up)
        continue
      }
      k.parts.brick.quad(w.p(s0, f), w.p(s1, f), w.p(s1, v1 - c), w.p(s0, v0 - c)); k.parts.brick.quad(w.p(s1, f, -t), w.p(s0, f, -t), w.p(s0, v0 - c, -t), w.p(s1, v1 - c, -t))
      p.quad(w.p(s0, v0 - c, e), w.p(s1, v1 - c, e), w.p(s1, v1, e), w.p(s0, v0, e)); p.quad(w.p(s1, v1 - c, -t - e), w.p(s0, v0 - c, -t - e), w.p(s0, v0, -t - e), w.p(s1, v1, -t - e))
      p.quad(w.p(s0, v0, e), w.p(s1, v1, e), w.p(s1, v1, -t - e), w.p(s0, v0, -t - e))
      if (fine) { p.quad(w.p(s1, v1 - c, e), w.p(s0, v0 - c, e), w.p(s0, v0 - c, 0), w.p(s1, v1 - c, 0)); p.quad(w.p(s0, v0 - c, -t - e), w.p(s1, v1 - c, -t - e), w.p(s1, v1 - c, -t), w.p(s0, v0 - c, -t)) }
    }
    const [a, b] = [prof[0], prof.at(-1)!]
    w.cross('brick', a[0], z(foot), z(a[1]) - c, -t, 0, false); w.cross('brick', b[0], z(foot), z(b[1]) - c, -t, 0, true)
    w.cross('trim', a[0], z(a[1]) - c, z(a[1]), -t - e, e, false); w.cross('trim', b[0], z(b[1]) - c, z(b[1]), -t - e, e, true)
  }
  /** Half an ellipse from s - r to s + r, rising from DIP to CROWN. */
  const arch = (s: number, r: number): XY[] => { const n = fine ? 12 : 8; return Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * (1 - i / n); return [s + r * Math.cos(a), DIP + (CROWN - DIP) * Math.sin(a)] as XY }) }
  /** White stone squares and diamonds set in the brick. */
  const stone = (w: Wall, s: number, h: number, diamond: boolean, d = 0.03) => {
    const r = diamond ? 0.25 : 0.13, q: XY[] = diamond ? [[0, -r], [r, 0], [0, r], [-r, 0]] : [[-r, -r], [r, -r], [r, r], [-r, r]]
    const [a, b, c, e] = q.map(([u, v]) => w.p(s + u, z(h) + v, d)); k.parts.trim.quad(a, b, c, e)
  }
  const spout = (w: Wall, s: number, lo: number, hi: number) => w.block('gutter', s - 0.1, s + 0.1, z(lo), z(hi), 0, 0.16)
  /** An arched white hood over a door, on consoles or (`legs`) on columns. */
  const hood = (w: Wall, s: number, foot: number, spring: number, r: number, out: number, legs = false) => {
    const n = fine ? 8 : 5, p = k.parts.trim, t = 0.2, at = (a: number, q: number, d: number) => w.p(s - q * Math.cos(a), z(spring) + q * Math.sin(a), d)
    for (let i = 0; i < n; i++) {
      const a = (Math.PI * i) / n, b = (Math.PI * (i + 1)) / n
      p.quad(at(a, r + t, out), at(b, r + t, out), at(b, r + t, 0), at(a, r + t, 0)); p.quad(at(b, r + t, out), at(a, r + t, out), at(a, r, out), at(b, r, out))
      p.quad(at(b, r, out), at(a, r, out), at(a, r, 0), at(b, r, 0))
    }
    for (const g of [-1, 1]) {
      const c = s + g * (r + t / 2)
      if (legs) {
        w.block('trim', c - 0.24, c + 0.24, z(spring) - 0.45, z(spring), 0, out, true)
        for (const d of fine ? [out - 0.45, 0.02] : [out - 0.45]) w.block('trim', c - 0.14, c + 0.14, z(foot), z(spring) - 0.45, d, d + 0.28)
        w.behind('trim', c - 0.14, c + 0.14, z(foot), z(spring) - 0.45, out - 0.45)
      } else w.block('trim', c - 0.16, c + 0.16, z(spring) - 1.05, z(spring), 0, out * 0.6, true)
    }
    const q = Math.min(r - 0.1, 0.72)
    if (fine) w.rect('shade', s - q, s + q, z(foot), z(spring), 0.03)
    w.rect('trim', s - q + 0.08, s + q - 0.08, z(foot), z(spring) - 0.08, 0.04)
    const fan: V3[] = Array.from({ length: n + 1 }, (_, i) => w.p(s + q * Math.cos((Math.PI * i) / n), z(spring) + q * Math.sin((Math.PI * i) / n), 0.04))
    for (let i = 0; i < n; i++) k.parts[legs ? 'trim' : 'window'].tri(w.p(s, z(spring), 0.04), fan[i], fan[i + 1])
    if (fine) for (const g of [-0.24, 0.24]) w.rect('window', s + g - 0.17, s + g + 0.17, z(foot) + 1.55, z(foot) + 2.15, 0.045)
  }

  // ==== The main block on Morris Street, three storeys
  const east = k.wall([XE, YS], [XE, YN]), north = k.wall([XE, YN], [XW, YN]), west = k.wall([XW, YN], [XW, YS]), south = k.wall([XW, YS], [XE, YS])
  const PAV = 6.8, pitch = (east.L - 2 * PAV) / 10.85, mids = Array.from({ length: 11 }, (_, i) => PAV + (i + 0.425) * pitch)
  const door = 5, pav: Bay[] = [[1.05, 5.75], [east.L - 5.75, east.L - 1.05]]
  front(east, GUTTER, [...pav, ...mids.map((s): Bay => [s - 1.95, s + 1.95])], 3.6, 15.75)
  for (const c of [3, east.L - 3, ...mids]) for (const o of [-1.02, 1.02]) ROWS.forEach((r, i) => sash(east, c + o, r, i ? 0.5 : 0.52))
  // The orange gutter between the end pavilions, and its downspouts.
  east.block('gutter', PAV, east.L - PAV, z(GUTTER) - 0.5, z(GUTTER), 0, 0.3, true); east.level('gutter', PAV, east.L - PAV, z(GUTTER), -0.3, 0)
  for (let i = 0; i < 10; i += fine ? 1 : 2) if (![2, 5, 8].includes(i)) spout(east, mids[i] + pitch / 2, 3.6, GUTTER - 0.4)
  // Curved parapets over the pavilions, and on the two end walls with a gable between.
  for (const s of [0, east.L - PAV]) {
    const m = (a: number) => (s ? s + PAV - a : a), prof: XY[] = [[0, PIER], [1, PIER], [1, DIP], ...arch(3.25, 2), [5.75, DIP], [5.75, PIER], [PAV, PIER]]
    parapet(east, s ? prof.map(([a, h]): XY => [m(a), h]).reverse() : prof, GUTTER)
    for (const [a, d] of [[2.2, false], [3.25, true], [4.3, false]] as const) stone(east, m(a), 17.05, d)
  }
  const crown: XY[] = [[0, PIER], [0.8, PIER], [0.8, DIP], ...arch(3.15, 1.85), [5.5, DIP], [5.5, SHOULDER], [9.8, PEAK], [14.1, SHOULDER], [14.1, DIP], ...arch(16.45, 1.85), [18.8, DIP], [18.8, PIER], [19.6, PIER]]
  for (const w of [north, south]) {
    front(w, GUTTER, [[1.3, 5], [7.7, 11.9], [14.6, 18.3]], 3.3, 15.75)
    parapet(w, crown, GUTTER)
    for (const [a, d] of [[2.1, false], [3.15, true], [4.2, false], [6.5, false], [8.8, true], [10.8, true], [13.1, false], [15.4, false], [16.45, true], [17.5, false]] as const) stone(w, a, 17.05, d)
    // The long corbelled panel under the gable.
    if (fine) { w.rect('shade', 5.9, 13.7, z(16.42), z(16.5), 0.015); w.block('brick', 5.9, 13.7, z(16.5), z(16.68), 0, 0.09, true) }
  }
  for (const s of [8.75, 10.75, 15.5, 17.5]) for (const r of ROWS) sash(north, s, r)
  for (const s of [2.1, 4.2]) for (const r of ROWS.slice(1)) blind(north, s, r)
  hood(north, 2.75, 3.2, 5.85, 0.78, 0.9)
  // South front: the office and the tower hide its lower west part.
  for (const s of [15.5, 17.5]) for (const r of ROWS) sash(south, s, r)
  for (const s of [8.75, 10.75]) sash(south, s, ROWS[2])
  blind(south, 4.2, ROWS[2])
  const wb = (w: Wall, n: number, a = 0.6): Bay[] => { const g = (w.L - a) / n; return Array.from({ length: n }, (_, i): Bay => [a + i * g, (i + 1) * g]) }
  front(west, GUTTER, fine ? wb(west, 13) : [], 5, 15.75)
  // Roof: a low gable behind the parapets.
  const mid = (XE + XW) / 2, rf = k.parts.roof, r0: V3 = [mid, YS + 0.4, z(17.3)], r1: V3 = [mid, YN - 0.4, z(17.3)]
  rf.quad([XE, YS + 0.4, z(GUTTER)], [XE, YN - 0.4, z(GUTTER)], r1, r0); rf.quad([XW, YN - 0.4, z(GUTTER)], [XW, YS + 0.4, z(GUTTER)], r0, r1)
  for (const y of [22, 11.7, -11, -21.3]) box(15.4, 17.4, y - 1.5, y + 1.5, 16.4, 18, 'trim')
  // The front door: an awning across its bay, and the name banners on the pilasters beside it.
  const dc = mids[door], awn = [dc - 2.45, dc + 2.45], b = k.parts.blue
  b.quad(east.p(awn[0], z(6.35), 1.7), east.p(awn[1], z(6.35), 1.7), east.p(awn[1], z(7.45), 0), east.p(awn[0], z(7.45), 0))
  b.quad(east.p(awn[1], z(6.35), 1.7), east.p(awn[0], z(6.35), 1.7), east.p(awn[0], z(7.45), -0.01), east.p(awn[1], z(7.45), -0.01))
  east.rect('blue', awn[0], awn[1], z(6.1), z(6.35), 1.7); east.behind('blue', awn[0], awn[1], z(6.1), z(6.35), 1.7)
  for (const [s, f] of [[awn[0], false], [awn[1], true]] as const) {
    const q = [east.p(s, z(6.1), 0), east.p(s, z(6.1), 1.7), east.p(s, z(6.35), 1.7), east.p(s, z(7.45), 0)]
    for (const o of [[0, 1, 2], [0, 2, 3]]) { const [m, n, l] = o.map((i) => q[i]); if (f) b.tri(n, m, l); else b.tri(m, n, l) }
  }
  for (const s of [dc - pitch / 2, dc + pitch / 2]) {
    const [lo, hi, d0, d1] = [8.3, 13.75, 0.2, 1.3], y = YS + s
    for (const g of [-1, 1]) {
      // Each banner hangs square to the wall and reads upwards on both faces.
      const f = new Wall(k, g < 0 ? [XE + d0, y - 0.02] : [XE + d1, y + 0.02], g < 0 ? [XE + d1, y - 0.02] : [XE + d0, y + 0.02])
      f.rect('blue', 0, 1.1, z(lo), z(hi))
      // Too small to read in the low model, which keeps the plain banners.
      if (fine) ink(k.parts.trim, BANNER.name, (u, v) => f.p(u + 0.17, z(lo) + 0.88 + v, 0.02))
      if (fine) ink(k.parts.trim, BANNER.year, (u, v) => f.p(u + 0.08, z(lo) + 0.22 + v, 0.02))
    }
    for (const h of fine ? [lo, hi] : []) box(XE, XE + 1.4, y - 0.035, y + 0.035, h - 0.04, h + 0.04, 'trim', 'trim', true)
  }

  // ==== The office and the tower at the south end
  const OX = 27.7, OS = -39.4, OW = 15.2, OT = 11.75
  const os = k.wall([OW, OS], [OX, OS]), oe = k.wall([OX, OS], [OX, YS])
  const ox = (x: number) => x - OW, WIN: XY = [6.7, 8.95]
  front(os, OT - 0.2, [[0.5, 3.1], [3.6, 5.2], [6.3, 8.4], [9.1, 11.2]].map(([a, c]): Bay => [a, c]), 6.2, 10.6)
  for (const x of [18.9, 20.1, 22, 23.15, 25.1, 26.2]) { sash(os, ox(x), WIN, 0.38); if (x < 21) sash(os, ox(x), [3.2, 4.85], 0.35, 0) }
  sash(os, ox(15.75), WIN, 0.36); if (fine) blind(os, ox(16.8), WIN, 0.38)
  for (const x of [16, 19.2, 22.3, 25.4]) stone(os, ox(x), 10.7, true)
  if (fine) for (const x of [15.6, 17.2, 18.8, 20, 21.9, 23.1, 24.9, 26.1]) stone(os, ox(x), 9.85, false)
  for (const x of [17.45, 23.65]) spout(os, ox(x), 3, 10)
  front(oe, OT - 0.2, [[0.35, 2.3]], 6.2, 10.6)
  for (const s of [0.75, 1.75]) sash(oe, s, WIN, 0.33)
  for (const [s, d] of [[1.4, true], [4.1, true]] as const) stone(oe, s, 10.65, d)
  hood(oe, 4.5, 5.65, 8.45, 1.12, 1.1, true)
  // The porch and its steps down to Morris Street.
  oe.block('trim', 3.05, 5.95, 0, z(5.65), 0, 1.5)
  for (let i = 1, n = fine ? 5 : 2; i <= n; i++) oe.block('trim', 3.6, 5.4, 0, z(5.65 - (i * 1.75) / n), 1.5 + ((i - 1) * 2.4) / n, 1.5 + (i * 2.4) / n)
  coping(os, 0, os.L - 0.9, OT); coping(oe, 0.9, oe.L - 0.6, OT)
  box(OX - 0.9, OX + 0.06, OS - 0.06, OS + 0.9, OT - 0.3, OT + 0.2, 'brick'); box(OX - 0.98, OX + 0.12, OS - 0.12, OS + 0.98, OT + 0.2, OT + 0.4, 'trim', 'trim', true)
  k.lid([[OW, OS + 0.4], [OX - 0.4, OS + 0.4], [OX - 0.4, YS], [OW, YS]], z(OT - 0.6), 'roof')
  k.wall([OX, OS + 0.4], [OW, OS + 0.4]).rect('brick', 0, OX - OW, z(OT - 0.6), z(OT) - 0.2); k.wall([OX - 0.4, YS], [OX - 0.4, OS]).rect('brick', 0, YS - OS, z(OT - 0.6), z(OT) - 0.2)
  const TX = 12.2, TT = 15.2, tower: XY[] = [[TX, OS], [OW, OS], [OW, YS], [TX, YS]]
  const tw = k.ring(tower)
  front(tw[0], TT - 0.2, [[0.6, 2.4]], 4.8, 14)
  for (const r of [[9.95, 12.1], [5.6, 7.75]] as XY[]) sash(tw[0], 1.5, r, 0.42)
  tw[1].rect('brick', 0, tw[1].L, 0, z(TT) - 0.2); tw[3].rect('brick', 0, tw[3].L, 0, z(TT) - 0.2)
  for (const i of [0, 1, 3]) coping(tw[i], i ? 0.7 : 0.7, tw[i].L - 0.7, TT)
  for (const x of [TX, OW - 0.7]) { box(x - 0.05, x + 0.75, OS - 0.05, OS + 0.7, TT - 0.4, TT + 0.15, 'brick'); box(x - 0.12, x + 0.82, OS - 0.12, OS + 0.77, TT + 0.15, TT + 0.35, 'trim', 'trim', true) }
  k.lid(tower, z(TT - 0.35), 'roof')

  // ==== The south wing, three storeys, with the loading canopy along it
  const ST = 15.2, SX = -27.4, SN = -24.3
  const sw: XY[] = [[SX, YS], [TX, YS], [XW, YS], [XW, SN], [-25.3, SN], [SX, -27]], sr = k.ring(sw)
  const sBays = Array.from({ length: 9 }, (_, i) => 2.4 + i * 4.3)
  front(sr[0], ST, sBays.map((s): Bay => [s - 1.65, s + 1.65]), 7.9, 14.5)
  for (const s of sBays) for (const o of [-0.8, 0.8]) for (const r of [[11.3, 13.85], [8, 10]] as XY[]) sash(sr[0], s + o, r, 0.46)
  for (const [i, n] of [[3, 9], [4, 1], [5, 2]]) front(sr[i], ST, fine ? wb(sr[i], n) : [], 4, 14.5)
  sr[0].block('gutter', 0, sr[0].L, z(ST) - 0.4, z(ST), 0, 0.28, true); sr[0].level('gutter', 0, sr[0].L, z(ST), -0.2, 0)
  for (const i of [3, 4, 5]) coping(sr[i], 0, sr[i].L, ST + 0.4)
  for (const i of [3, 4, 5]) { sr[i].rect('brick', 0, sr[i].L, z(ST), z(ST) + 0.2); sr[i].behind('brick', 0, sr[i].L, z(ST), z(ST) + 0.2, -0.4) }
  k.lid(sw, z(ST) - 0.02, 'roof')
  // The canopy: a flat roof on posts, with a blue front and a railing.
  const CX = -24.9, CE = 12.2, CS = -42.8, CT = 7.4
  box(CX, CE, CS, YS, CT - 0.5, CT, 'blue', 'roof', true)
  for (let i = 0, n = fine ? 8 : 4; i <= n; i++) { const x = CX + 0.4 + ((CE - CX - 0.8) * i) / n; box(x - 0.13, x + 0.13, CS + 0.3, CS + 0.56, BASE, CT - 0.5, 'gutter') }
  if (fine) {
    const rail = k.wall([CX, CS + 0.1], [CE, CS + 0.1])
    for (const h of [0.35, 0.75]) { rail.block('gutter', 0, rail.L, z(CT) + h - 0.05, z(CT) + h, -0.03, 0.03, true); rail.behind('gutter', 0, rail.L, z(CT) + h - 0.05, z(CT) + h, -0.03) }
    for (let i = 0; i <= 12; i++) { const s = Math.max(0.04, Math.min(rail.L - 0.04, (rail.L * i) / 12)); rail.block('gutter', s - 0.04, s + 0.04, z(CT), z(CT) + 0.75, -0.03, 0.03); rail.behind('gutter', s - 0.04, s + 0.04, z(CT), z(CT) + 0.75, -0.03) }
    for (let i = 0; i < 4; i++) sr[0].rect('shade', 4 + i * 9, 8.5 + i * 9, z(3.2), z(6.3), 0.03)
  }

  // ==== The middle halls and the court
  const HW = -11.7, HE = 6.5, HT = 13, HR = -2.6
  const halls = k.ring([[HW, SN], [HE, SN], [HE, 21.8], [HW, 21.8]])
  front(halls[3], HT, fine ? wb(halls[3], 11) : [], 4, 12.2); halls[1].rect('brick', 0, halls[1].L, 0, z(HT))
  // Their north end shows over the lower roof of the avenue wing.
  halls[2].rect('brick', 0, halls[2].L, z(11), z(HT)); k.parts.brick.tri(halls[2].p(0, z(HT)), halls[2].p(halls[2].L, z(HT)), halls[2].p(HE - HR, z(HT) + 0.5))
  rf.quad([HR, SN, z(HT) + 0.5], [HE, SN, z(HT)], [HE, 21.8, z(HT)], [HR, 21.8, z(HT) + 0.5]); rf.quad([HW, SN, z(HT)], [HR, SN, z(HT) + 0.5], [HR, 21.8, z(HT) + 0.5], [HW, 21.8, z(HT)])
  box(HR - 0.25, HR + 0.25, -21, 21.8, HT + 0.3, HT + 1, 'trim')
  // Hipped rooflights, dark at night; the low model has no material to spare for their glass.
  const light = (x: number, y: number, hx: number, hy: number, at: number, h = 1.7) => {
    const m = fine ? 'glass' : 'roof', q = (u: number, v: number, a: number): V3 => [x + u, y + v, z(at) + a], g = k.parts[m], r = hy - hx
    box(x - hx, x + hx, y - hy, y + hy, at - 0.3, at + 0.3, 'trim')
    const [a, b2, c, d] = [q(-hx, -hy, 0.3), q(hx, -hy, 0.3), q(hx, hy, 0.3), q(-hx, hy, 0.3)], e = q(0, -r, h), f = q(0, r, h)
    g.tri(a, b2, e); g.quad(b2, c, f, e); g.tri(c, d, f); g.quad(d, a, e, f)
  }
  light(-6.8, 0.4, 1.6, 4.4, HT); light(2.2, 0.4, 1.6, 4.4, HT)
  if (fine) for (const [x, y] of [[-6.9, 19.4], [2.1, 19.4]]) light(x, y, 0.95, 2.6, HT, 1.1)
  for (const [x, y] of [[-8.4, 16.5], [3.3, 16.5], [-8.4, -19.8], [3.3, -19.8]]) box(x - 1.3, x + 1.3, y - 0.8, y + 0.8, HT, HT + 1.6, 'trim')
  // The court between the blocks, built over in the middle.
  box(HE, XW, -12.2, 3.2, BASE, 10.5, 'brick', 'roof'); box(HE, 10.2, 3.2, 12.8, BASE, 9.5, 'brick', 'roof')
  // The two rooms by the chimney, and the round chimney.
  const RT = 9.5, rooms = k.ring([[-35.3, 4.9], [HW, 4.9], [HW, 13.8], [-35.3, 13.8]])
  for (const i of [0, 3]) { front(rooms[i], RT, fine ? wb(rooms[i], i ? 2 : 5) : [], 3, 8.6); coping(rooms[i], 0, rooms[i].L, RT + 0.2); rooms[i].behind('brick', 0, rooms[i].L, z(RT) - 0.3, z(RT), -0.4) }
  k.lid([[-35.3, 4.9], [HW, 4.9], [HW, 13.8], [-35.3, 13.8]], z(RT) - 0.3, 'roof')
  light(-29.2, 9.4, 2, 3, RT); light(-16.1, 9.4, 2, 3, RT)
  {
    const n = fine ? 16 : 10, ring = (r: number, h: number): V3[] => Array.from({ length: n }, (_, i) => { const a = (i * 2 * Math.PI) / n; return [-20.9 + r * Math.cos(a), 11.9 + r * Math.sin(a), z(h)] })
    const prof: XY[] = [[1.75, RT - 0.4], [1.4, 28.3], ...(fine ? [[1.62, 28.5], [1.62, 29.1], [1.42, 29.3]] as XY[] : []), [1.42, 29.7]], rings = prof.map(([r, h]) => ring(r, h))
    k.parts.brick.loft(rings); k.parts[fine ? 'shade' : 'brick'].cap(rings.at(-1)!, true)
  }

  // ==== The two-storey fronts on Fernway Avenue
  const UP: XY = [7.6, 10.27], LOW: XY = [3.6, 6.05]
  // The link, set back a little, its upper windows blind.
  const link = k.wall([XW, YN - 0.5], [9.3, YN - 0.5])
  link.rect('brick', 0, link.L, 0, z(11.2)); link.block('gutter', 0, link.L, z(11.2) - 0.35, z(11.2), 0, 0.25, true)
  for (const s of [1.1, 2.7]) { sash(link, s, LOW, 0.5, 0); blind(link, s, UP, 0.5, 0) }
  rf.quad([9.3, YN - 0.5, z(11.2)], [9.3, 28, z(11.6)], [XW, 28, z(11.6)], [XW, YN - 0.5, z(11.2)])
  box(9.3, XW, 24, 28, 9, 14.6, 'brick', 'roof')
  for (const w of k.ring([[9.3, 24], [XW, 24], [XW, 28], [9.3, 28]])) coping(w, 0, w.L, 14.7)
  /** A wing on the avenue: gutter in the middle, raised parapets at both ends. */
  const wing = (x0: number, x1: number, y0: number, end: number, mids: number[], o: number, hw: number, skip: number) => {
    const T = 12.3, P = 13.5, r = k.ring([[x0, y0], [x1, y0], [x1, YN], [x0, YN]]), w = r[2]
    front(w, T, mids.map((s): Bay => [s - o - hw - 0.3, s + o + hw + 0.3]), 3.2, 11.6)
    mids.forEach((s, i) => { for (const d of [-o, o]) for (const q of [LOW, UP]) if (i !== skip || q === UP) sash(w, s + d, q, hw) })
    for (const i of [0, 1, 3]) front(r[i], T, fine && i === 3 ? wb(r[i], Math.max(2, Math.round(r[i].L / 4.4))) : [], 3, 11.6)
    for (const s of [0, w.L - end]) parapet(w, [[s, P + 0.25], [s + 0.9, P + 0.25], [s + 0.9, P], [s + end - 0.9, P], [s + end - 0.9, P + 0.25], [s + end, P + 0.25]], T)
    w.block('gutter', end, w.L - end, z(T) - 0.35, z(T), 0, 0.28, true); w.level('gutter', end, w.L - end, z(T), -0.2, 0)
    for (const i of [1, 3]) { const e = r[i]; e.rect('brick', 0, e.L, z(T), z(P) - 0.2); e.behind('brick', 0, e.L, z(T), z(P) - 0.2, -0.4); coping(e, 0, e.L, P) }
    k.lid([[x0, y0], [x1, y0], [x1, YN], [x0, YN]], z(T) - 0.02, 'roof')
    return w
  }
  const c = wing(-11.4, 9.3, 21.8, 4.9, [2.75, 6.9, 10.9, 14.9, 18.4].map((s) => s - 0.1), 0.78, 0.45, -1)
  for (const s of [4.75, 8.9]) spout(c, s, 2.6, 12)
  const d = wing(-49.6, -12.6, 13.8, 5.5, Array.from({ length: 8 }, (_, i) => 3.3 + i * 4.35), 0.8, 0.45, 0)
  for (const s of [9.8, 18.5, 27.2]) spout(d, s, 1.8, 12)
  hood(d, 2.5, 1.35, 3.9, 0.7, 1)
  // The slot between the two wings.
  box(-12.6, -11.4, 21.8, YN - 1.2, BASE, 11.4, 'brick', 'roof')
  box(-49.2, -13, 24, 24.5, 12.2, 13.2, 'trim')
  if (fine) for (const [x, y] of [[-34, 29.5], [-25.4, 29.5], [-16.8, 29.5], [-38.2, 26.3], [-29.8, 26.3], [-21.4, 26.3], [-42.4, 23.2], [-32.8, 23.2], [-18.8, 23.2], [-37.6, 19.2], [-28, 19.2], [-23, 19.2]]) { const e = 0.95; box(x - e, x + e, y - 0.6, y + 0.6, 12.2, 12.65, 'trim', 'glass') }
  box(-31.6, -29, 20.6, 22.6, 12.2, 13.7, 'trim')
  // The low roof house on the avenue block.
  box(-3.8, -0.9, 28, 30, 12.2, 14, 'trim', 'blue')
  return k
}

if (import.meta.main) {
  for (const fine of [false, true]) {
    const k = build(fine)
    console.log(Object.entries(k.parts).map(([n, p]) => `${n} ${p.triangles}`).join(', '))
    await k.write('dur-imperial-building', `dur-imperial-building${fine ? '.detail' : ''}.glb`, 0, 0)
  }
}
