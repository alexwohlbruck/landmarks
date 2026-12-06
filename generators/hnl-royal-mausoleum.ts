/**
 * Mauna ʻAla, the Royal Mausoleum of Hawaiʻi, 2261 Nuʻuanu Avenue,
 * Honolulu: the Gothic Revival chapel (Theodore Heuck, 1865), built as
 * the mausoleum of the Kamehameha and Kalākaua dynasties and turned into
 * a chapel when the remains were moved to the underground crypts in 1910
 * and the 1920s — original procedural geometry, CC0-1.0, no textures.
 *   bun generators/hnl-royal-mausoleum.ts
 * writes models/hnl-royal-mausoleum.glb and .detail.glb.
 *
 * Frame: x across the nave (+x = bearing 135), y along it (+y = bearing
 * 45, from the entrance porch toward the rear gable); catalog bearing 45.
 * The front, with the porch and the steps, faces south-west (-y), down
 * toward Nuʻuanu Avenue. Anchor -157.8473133, 21.3252382: the OSM cross
 * plan's centre moved 0.85 m north-west and 0.5 m north-east onto the
 * lidar's ridges, so the OSM outline is used unchanged in that frame.
 *
 * Identity, in order: the cross-shaped plan with steep slate gable roofs
 * of equal ridge height over the nave and the transepts; the coped stone
 * gable ends with a cross on each apex; the small steep gabled porch on
 * the front with its pointed doorway and black iron gates, an oculus over
 * it and the flight of steps down the slope; the pale grey stone walls
 * with buttresses between narrow pointed lancet windows; the oculus in
 * each transept gable; the relief cross on the front gable.
 *
 * Evidence
 * - OSM way/440170139 (building=chapel, building:material=stone,
 *   height 8, roof:height 4, roof:material=slate) and its building:part
 *   ways 503011355-503011358 (height 8, the nave and transept arms) and
 *   503011354 (height 4, the porch). The cemetery is way/440166239
 *   (historic=tomb, wikidata Q5574219). These are the only buildings
 *   inside it; the Kalākaua and Kamehameha crypts are underground and
 *   not mapped as buildings, and the monuments are left to the map.
 * - Lidar: USGS 3DEP / NOAA HI_NOAAMauiOahu_2_B20 (2020), 0.5 m grid.
 *   Ground at the walls NAVD88 65.2 m (z = 0), falling about 1.3 m to the
 *   foot of the front steps. Measured: the nave ridge 9.9 m along its
 *   whole length and the transept ridge also 9.9; eaves about 4.4; the
 *   porch ridge 4.9; the plan 20 m long and 15.6 m across the transepts,
 *   matching OSM after the shift above.
 * - Colours sampled from sunlit photos: the pale grey stone (the walls
 *   are plastered basalt), the lighter copings, the lavender-grey slate
 *   (deepened so the roof holds against the walls at map scale), the
 *   black iron gates and crosses.
 *
 * Photos (evidence):
 *  - Chapel - Royal Mausoleum, Honolulu, HI, Daderot, CC BY-SA 3.0 (front
 *    corner: porch, front gable, transept)
 *    https://commons.wikimedia.org/wiki/File:Chapel_-_Royal_Mausoleum,_Honolulu,_HI.JPG
 *  - Chapel at Mauna Ala - Royal Mausoleum, Honolulu, HI, Cliff, CC BY 2.0
 *    (front with the steps)
 *    https://commons.wikimedia.org/wiki/File:Chapel_at_Mauna_Ala_-_Royal_Mausoleum,_Honolulu,_HI.jpg
 *  - The chapel at Mauna ‘Ala, the Royal Mausoleum, Cliff, CC BY 2.0
 *    (the side: transept gable with oculus, buttressed nave)
 *    https://commons.wikimedia.org/wiki/File:The_chapel_at_Mauna_%E2%80%98Ala,_the_Royal_Mausoleum.jpg
 *  - Mauna ʻAla Chapel, Mauna ʻAla, Nuuanu Avenue, Nuuanu, Honolulu, HI,
 *    w_lemay, CC BY-SA 2.0 (front, close)
 *    https://commons.wikimedia.org/wiki/File:Mauna_%CA%BBAla_Chapel,_Mauna_%CA%BBAla,_Nuuanu_Avenue,_Nuuanu,_Honolulu,_HI.jpg
 *  - Royal Mausoleum of Hawaii (8259058780), jericl cat, CC BY-SA 2.0
 *    (front)
 *    https://commons.wikimedia.org/wiki/File:Royal_Mausoleum_of_Hawaii_(8259058780).jpg
 * No commercial imagery.
 *
 * Estimated: the wall height under the eaves (from the photos against the
 * lidar's eave line); window, buttress and oculus sizes and spacing; the
 * copings' size; the number of steps.
 *
 * Low model: the cross plan with its walls and plinth, both gable roofs,
 * coped gable ends with apex crosses, buttresses, lancets and oculi, the
 * porch with its doorway and gates, the front steps, the relief cross.
 * Detail model adds: hood moulds over the lancets, kneelers, pinnacles on
 * the porch, the iron gates' bars and tracery, the steps' rails, a ridge
 * capping, the plinth's band.
 * Left out: the rear vestry lean-to (not mapped), the monuments, the
 * Kalākaua crypt's entrance, the gates and fence, the trees.
 */
import { Part, writeGlb, type V3 } from './mesh'
import { PALETTE, finish } from './palette'
import { cap, walls, type XY } from './chi-aon-center'
import { face, fbox, frame, slab, disc, P, N, type F } from './hnl-royal-hawaiian-hotel'

const ID = 'hnl-royal-mausoleum'
const ANCHOR: [number, number] = [21.3252382, -157.8473133]
const BEARING = 45

type M = { stone: Part; trim: Part; slate: Part; iron: Part; win: Part; door: Part }
const mats = (): M => ({ stone: new Part(), trim: new Part(), slate: new Part(), iron: new Part(), win: new Part(), door: new Part() })

// --- plan (OSM, in the frame) ---
const NX = 4.75, NY0 = -7.4, NY1 = 10.4 // nave
const TX = 7.75, TY0 = -0.2, TY1 = 7.2 // transepts
const TC = (TY0 + TY1) / 2, THW = (TY1 - TY0) / 2
const PX = 2.2, PY0 = -9.6 // porch, to the nave's front wall
const WT = 4.4, RZ = 9.9 // eaves, ridges
const PWT = 2.7, PRZ = 4.9 // porch
const BASE = -1.5 // walls run down into the slope
const OV = 0.35, RT = 0.22 // roof overhang, thickness
const COP = 0.32 // coping above the roof

const unit = (a: XY, b: XY): XY => { const l = Math.hypot(b[0] - a[0], b[1] - a[1]); return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] }

/** A pointed (equilateral) lancet on face f, centred at s, springing at zs. */
function lancet(p: Part, f: F, s: number, w: number, z0: number, zs: number, o = 0.04, seg = 3) {
  const pts: V3[] = [P(f, s - w / 2, o, z0), P(f, s + w / 2, o, z0)]
  for (let i = 0; i <= seg; i++) { const a = (Math.PI / 3) * (i / seg); pts.push(P(f, s - w / 2 + w * Math.cos(a), o, zs + w * Math.sin(a))) }
  for (let i = 1; i <= seg; i++) { const a = (2 * Math.PI) / 3 + (Math.PI / 3) * (i / seg); pts.push(P(f, s + w / 2 + w * Math.cos(a), o, zs + w * Math.sin(a))) }
  pts.pop() // the last point repeats s - w/2, zs
  pts.push(P(f, s - w / 2, o, zs))
  face(p, pts, N(f, 0, 1, 0))
}
/** A hood mould over a lancet: a thin pointed band. */
function hood(p: Part, f: F, s: number, w: number, zs: number, o = 0.08) {
  const r0 = w + 0.06, r1 = w + 0.2, seg = 3
  const arcP = (r: number, cs: number, a: number): XY => [cs + r * Math.cos(a), zs + r * Math.sin(a)]
  const right: XY[] = [], left: XY[] = []
  for (let i = 0; i <= seg; i++) { const a = (Math.PI / 3) * (i / seg); right.push(arcP(r0, s - w / 2, a)) }
  for (let i = 0; i <= seg; i++) { const a = (2 * Math.PI) / 3 + (Math.PI / 3) * (i / seg); left.push(arcP(r0, s + w / 2, a)) }
  const outer: XY[] = [], outerL: XY[] = []
  for (let i = 0; i <= seg; i++) { const a = (Math.PI / 3) * (i / seg); outer.push(arcP(r1, s - w / 2, a)) }
  for (let i = 0; i <= seg; i++) { const a = (2 * Math.PI) / 3 + (Math.PI / 3) * (i / seg); outerL.push(arcP(r1, s + w / 2, a)) }
  // right half band and left half band, each a strip of quads
  for (const [inn, out] of [[right, outer], [left, outerL]] as const)
    for (let i = 0; i < seg; i++)
      face(p, [P(f, inn[i][0], o, inn[i][1]), P(f, inn[i + 1][0], o, inn[i + 1][1]), P(f, out[i + 1][0], o, out[i + 1][1]), P(f, out[i][0], o, out[i][1])], N(f, 0, 1, 0))
}

/** A buttress against face f at s: a deep lower stage and a shallower upper one. */
function buttress(p: Part, f: F, s: number, z1: number, det: boolean) {
  const w = 0.32
  fbox(p, f, s - w, s + w, -0.05, 0.6, BASE, z1 * 0.55, 'bk')
  fbox(p, f, s - w, s + w, -0.05, 0.38, z1 * 0.55, z1, 'bk')
  if (det) {
    // sloped weatherings on the stage tops
    face(p, [P(f, s - w, 0.6, z1 * 0.55), P(f, s + w, 0.6, z1 * 0.55), P(f, s + w, 0.38, z1 * 0.55 + 0.3), P(f, s - w, 0.38, z1 * 0.55 + 0.3)], N(f, 0, 1, 1))
    face(p, [P(f, s - w, 0.38, z1), P(f, s + w, 0.38, z1), P(f, s + w, -0.05, z1 + 0.4), P(f, s - w, -0.05, z1 + 0.4)], N(f, 0, 1, 1))
  }
}

/** The coped gable end over face f (s from -hw to hw about the centre cs). */
function gable(m: M, f: F, cs: number, hw: number, wt: number, rz: number, det: boolean) {
  // the stone triangle
  slab(m.stone, f, [[cs - hw, wt], [cs + hw, wt], [cs, rz]], -0.3, 0, false)
  // coping: a chevron band riding above the roof
  const k = (rz - wt) / hw, e = 0.18
  const outer: XY[] = [[cs - hw - e, wt - e * k + COP * 0.5], [cs, rz + COP], [cs + hw + e, wt - e * k + COP * 0.5]]
  const inner: XY[] = [[cs + hw - 0.45, wt], [cs, rz - 0.4], [cs - hw + 0.45, wt]]
  slab(m.trim, f, [...outer, ...inner], -0.35, 0.12)
  // kneelers at the feet
  for (const sd of [-1, 1]) fbox(m.trim, f, cs + sd * (hw + e) - 0.35, cs + sd * (hw + e) + 0.35, -0.35, 0.14, wt - 0.5, wt - e * k + COP * 0.5 + (det ? 0.05 : 0), 'bk')
  // the apex cross (iron black)
  const t = 0.07
  fbox(m.iron, f, cs - t, cs + t, -0.15, -0.01, rz + COP, rz + COP + 1.0, 'b')
  fbox(m.iron, f, cs - 0.32, cs + 0.32, -0.15, -0.01, rz + COP + 0.6, rz + COP + 0.74, 'b')
}

/** A gable roof whose profile lies across `f` (s across, z up) and runs along o from o0 to o1. */
function roof(m: M, f: F, hw: number, wt: number, rz: number, o0: number, o1: number, det: boolean) {
  const k = (rz - wt) / hw
  const xe = hw + OV, ze = wt - OV * k
  const d = RT * Math.sqrt(1 + k * k)
  const prof: XY[] = [[-xe, ze], [0, rz], [xe, ze], [xe, ze - 0.12], [0, rz - d], [-xe, ze - 0.12]]
  slab(m.slate, f, prof, o0, o1)
  if (det) slab(m.trim, f, [[-0.12, rz - 0.05], [0.12, rz - 0.05], [0.12, rz + 0.1], [-0.12, rz + 0.1]], o0, o1)
}

function body(m: M, det: boolean) {
  const ring: XY[] = [[-NX, NY0], [NX, NY0], [NX, TY0], [TX, TY0], [TX, TY1], [NX, TY1], [NX, NY1], [-NX, NY1], [-NX, TY1], [-TX, TY1], [-TX, TY0], [-NX, TY0]]
  walls(m.stone, ring, BASE, WT)
  if (det) {
    // a plinth course, slightly proud: per segment boxes
    for (let i = 0; i < ring.length; i++) {
      const a = ring[i], b = ring[(i + 1) % ring.length], u = unit(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1])
      const f = frame(a, u)
      fbox(m.trim, f, -0.1, L + 0.1, -0.05, 0.1, BASE, 0.5, 'bk')
    }
  }
  // the segments: features per wall face
  type Seg = { i: number; lanc: number[]; butt: number[]; gable?: boolean; oculus?: boolean }
  const segs: Seg[] = [
    { i: 0, lanc: [1.35, 8.15], butt: [0.32, 9.18], gable: true }, // front (porch added separately)
    { i: 1, lanc: [1.25, 3.6, 5.95], butt: [0.32, 2.42, 4.78, 6.88] }, // east side, front bays
    { i: 2, lanc: [1.5], butt: [] },
    { i: 3, lanc: [2.35, 5.05], butt: [0.32, 7.08], gable: true, oculus: true }, // east transept end
    { i: 4, lanc: [1.5], butt: [] },
    { i: 5, lanc: [1.6], butt: [2.88] },
    { i: 6, lanc: [3.55, 4.75, 5.95], butt: [0.32, 9.18], gable: true, oculus: true }, // rear
    { i: 7, lanc: [1.6], butt: [0.32] },
    { i: 8, lanc: [1.5], butt: [] },
    { i: 9, lanc: [2.35, 5.05], butt: [0.32, 7.08], gable: true, oculus: true }, // west transept end
    { i: 10, lanc: [1.5], butt: [] },
    { i: 11, lanc: [1.25, 3.6, 5.95], butt: [0.32, 2.42, 4.78, 6.88] },
  ]
  for (const sg of segs) {
    const a = ring[sg.i], b = ring[(sg.i + 1) % ring.length]
    const u = unit(a, b), L = Math.hypot(b[0] - a[0], b[1] - a[1])
    const f = frame(a, u)
    const tall = sg.gable && sg.i !== 0
    for (const s of sg.lanc) {
      const w = sg.i === 6 ? (s === 4.75 ? 0.8 : 0.6) : 0.7
      const zs = sg.i === 6 && s === 4.75 ? 3.9 : tall ? 3.5 : 2.9
      lancet(m.win, f, s, w, 1.0, zs)
      if (det) hood(m.trim, f, s, w, zs)
    }
    for (const s of sg.butt) buttress(m.stone, f, s, sg.gable ? 3.8 : 3.4, det)
    if (sg.gable) {
      const hw = L / 2
      const rz = RZ
      gable(m, f, hw, hw, WT, rz, det)
      if (sg.oculus) {
        disc(m.trim, f, hw, sg.i === 6 ? 7.0 : 6.2, 0.62, 0.05, det ? 16 : 10)
        disc(m.win, f, hw, sg.i === 6 ? 7.0 : 6.2, 0.45, 0.08, det ? 16 : 10)
        if (det) lancet(m.win, f, hw, 0.25, 7.6, 7.9) // the little vent near the apex
      }
    }
  }
  // the relief cross on the front gable, black
  const ff = frame(ring[0], [1, 0])
  fbox(m.iron, ff, NX - 0.1, NX + 0.1, -0.02, 0.06, 5.0, 7.4, 'bk')
  fbox(m.iron, ff, NX - 0.6, NX + 0.6, -0.02, 0.06, 6.55, 6.75, 'bk')
  // roofs
  const fn = frame([0, 0], [1, 0]) // s = x, o = -y
  roof(m, fn, NX, WT, RZ, -(NY1 - 0.12), -(NY0 + 0.12), det)
  const ft = frame([0, TC], [0, 1]) // s = y - TC, o = x
  roof(m, ft, THW, WT, RZ, -(TX - 0.12), TX - 0.12, det)
}

function porch(m: M, det: boolean) {
  const ring: XY[] = [[-PX, PY0], [PX, PY0], [PX, NY0], [-PX, NY0]]
  walls(m.stone, ring, BASE, PWT)
  const f = frame([-PX, PY0], [1, 0])
  gable(m, f, PX, PX, PWT, PRZ, det)
  const fp = frame([0, 0], [1, 0])
  roof(m, fp, PX, PWT, PRZ, -(NY0 - 0.1), -(PY0 + 0.12), det)
  // doorway: the lit opening behind black gates
  lancet(m.trim, f, PX, 1.75, 0.3, 1.55, 0.06)
  lancet(m.door, f, PX, 1.45, 0.3, 1.55, 0.12)
  const bars = det ? 14 : 7
  for (let i = 1; i < bars; i++) {
    const s = PX - 0.72 + (1.44 * i) / bars
    const bw = det ? 0.025 : 0.045
    fbox(m.iron, f, s - bw, s + bw, 0.18, 0.22, 0.3, 1.55 + Math.sqrt(Math.max(0, 1.45 ** 2 - (Math.abs(s - PX) + 0.725) ** 2)) - 0.05, 'bk')
  }
  fbox(m.iron, f, PX - 0.72, PX + 0.72, 0.18, 0.22, 1.45, 1.55, 'bk')
  for (const z of det ? [0.45, 0.8, 1.15] : [0.7]) fbox(m.iron, f, PX - 0.72, PX + 0.72, 0.18, 0.22, z, z + 0.06, 'bk')
  // oculus over the door
  disc(m.trim, f, PX, 3.45, 0.32, 0.04, 10)
  disc(m.win, f, PX, 3.45, 0.2, 0.07, 10)
  // pilasters at the porch's front corners
  for (const s of [0.1, 2 * PX - 0.1]) {
    fbox(m.stone, f, s - 0.25, s + 0.25, -0.1, 0.25, BASE, PWT + 0.2, 'bk')
    if (det) fbox(m.trim, f, s - 0.18, s + 0.18, -0.03, 0.18, PWT + 0.2, PWT + 0.75, 'b')
  }
  // the steps down the slope, with low cheek walls
  const n = 7, tread = 0.4, rise = 0.17
  for (let i = 0; i < n; i++) {
    const y0 = PY0 - (i + 1) * tread, y1 = PY0 - i * tread, z1 = -rise * i
    const r: XY[] = [[-1.8, y0], [1.8, y0], [1.8, y1], [-1.8, y1]]
    walls(m.trim, r, BASE, z1)
    cap(m.trim, r, z1)
  }
  for (const sx of [-1, 1]) {
    const x0 = sx < 0 ? -2.15 : 1.8, x1 = sx < 0 ? -1.8 : 2.15
    slab(m.stone, frame([x0, 0], [0, 1]), [[PY0 - n * tread, BASE], [PY0, BASE], [PY0, 0.45], [PY0 - n * tread, -rise * (n - 1) + 0.35]], 0, x1 - x0)
    if (det) {
      // a handrail on posts
      const zt = (y: number) => 0.9 - ((PY0 - y) / (n * tread)) * rise * n
      for (const y of [PY0 - 0.1, PY0 - n * tread / 2, PY0 - n * tread + 0.1]) fbox(m.iron, frame([(x0 + x1) / 2 - 0.03, y - 0.03], [1, 0]), 0, 0.06, -0.06, 0, -rise * ((PY0 - y) / tread), zt(y) + 0.05, 'b')
      slab(m.iron, frame([(x0 + x1) / 2, 0], [0, 1]), [[PY0 - n * tread, zt(PY0 - n * tread)], [PY0, zt(PY0)], [PY0, zt(PY0) + 0.06], [PY0 - n * tread, zt(PY0 - n * tread) + 0.06]], -0.03, 0.03)
    }
  }
}

function build(det: boolean): M {
  const m = mats()
  body(m, det)
  porch(m, det)
  return m
}

function write(m: M, det: boolean) {
  const parts = [
    { part: m.stone, material: finish('mauna-ala-stone', 0xb9b6ad) },
    { part: m.trim, material: finish('mauna-ala-coping', 0xd6d3ca) },
    { part: m.slate, material: finish('mauna-ala-slate', 0x66636f) },
    { part: m.iron, material: finish('mauna-ala-iron', 0x26262a) },
    { part: m.win, material: PALETTE.window },
    { part: m.door, material: PALETTE.entrance },
  ].filter((x) => x.part.triangles > 0)
  const triangles = parts.reduce((s, x) => s + x.part.triangles, 0)
  const glb = writeGlb('Mauna ʻAla, the Royal Mausoleum chapel', parts, { license: 'CC0-1.0', frame: 'Y up, -Z north, +X east; metres; ground anchor', anchor: ANCHOR, bearing: BEARING, height: RZ + COP + 1.0 })
  const [maxT, maxB] = det ? [40000, 1_500_000] : [5000, 250_000]
  console.log(parts.map((x) => `${x.material.name}:${x.part.triangles}`).join(' '))
  if (triangles > maxT || glb.length > maxB) throw new Error(`${ID}${det ? ' detail' : ''}: budget exceeded: ${triangles} triangles / ${glb.length} bytes`)
  const out = new URL(`../models/${ID}${det ? '.detail' : ''}.glb`, import.meta.url).pathname
  Bun.write(out, glb)
  console.log(`${out}: ${triangles} triangles, ${glb.length} bytes`)
}
if (import.meta.main) for (const det of [false, true]) write(build(det), det)
