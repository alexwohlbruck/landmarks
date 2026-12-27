/**
 * A pool of the National September 11 Memorial ("Reflecting Absence",
 * Michael Arad with Peter Walker, 2011), Lower Manhattan. One model, placed
 * twice: the North and the South Pool are the same size, on the same bearing.
 * Procedural, CC0-1.0.
 *   bun generators/nyc-911-memorial-pool.ts
 *
 * Writes two GLBs in one frame:
 * - models/nyc-911-memorial-pool.glb, for closed ground and from far away:
 *   the paving, the bronze parapet and the lip. It leaves the pool's surface to
 *   the map, which has it as water;
 * - models/nyc-911-memorial-pool.below.glb, for a map that opens its ground
 *   (`opening`, docs/reference.md): the whole pool, sunk as it is.
 *
 * What makes it itself, and the photo each comes from:
 * 1. a huge square basin sunk in a flat plaza, dark granite all round (a, b);
 * 2. a second, small square drop in its middle, its floor out of sight,
 *    inside a flat granite border the water runs over (a, b, c);
 * 3. water falling down all four walls in thin separate strands, white at
 *    the foot (b, c, d, e);
 * 4. the parapet of dark bronze panels carrying the names, tilted to the
 *    reader over a recessed base (d, f);
 * 5. inside it a shallow table of still water, the pale rounded lip it runs
 *    over, and an L-shaped block on each corner of the lip (b, g).
 *
 * Frame: authored x east, y north, z up, metres (mesh.ts converts), square
 * to the pool: bearing 29.2. Origin: the pool's centre, z = 0 the plaza.
 *
 * Measured, from OpenStreetMap (ODbL, fetched 2026-12-25):
 * - the pool inside the parapet, way/697722178 (north) and way/697722181
 *   (south): 54.17 x 54.33 m, bearing 29.20; drawn 54.25 m square. ENR's
 *   31,264 sq ft is 53.9 m square;
 * - the outer weir, way/795916383 and way/795916380: 50.2-50.45 m, drawn 50.35;
 * - the central drop, way/795916382 and way/795916381: 12.54-12.67 m, drawn 12.6.
 * Published:
 * - the water falls 30 ft (9.14 m) into the basin, then 20 ft (6.1 m) more
 *   into the central void (https://www.911memorial.org/visit/memorial/about-memorial);
 * - 152 bronze parapet panels on the two pools, so 19 a side
 *   (https://www.enr.com/articles/483-9-11-memorial-is-centerpiece-of-world-trade-center-redevelopment).
 * Measured from photos, so less exact:
 * - the border round the drop, 1.5 m wide (a, scaled by the weir's 50.35 m);
 * - the corner blocks: arms 2.6 m, 1.1 m wide, 0.4 m tall (b, scaled by the
 *   1.95 m between lip and parapet).
 * Estimated:
 * - the parapet: panels 1.5 m deep, rising from 0.8 m at the reader's edge
 *   to 1.05 m, on a base set back 0.5 m;
 * - the water table 0.5 m above the plaza, so the basin's water is 8.64 m
 *   below the plaza and the void's 14.74 m;
 * - the paving, 5.5 m wide outside the parapet: the plaza is paved alike
 *   far beyond it. It is here because open elevation data (Mapterhorn) has
 *   the pit dug out, sloping from 5 m outside the parapet; the opening goes
 *   under the paving, so the slope is covered;
 * - the lip's section, and the strands' widths, lengths and places, which
 *   are invented: falling water has none to copy.
 * Left out: the names (too fine for the map at any zoom), the joints of the
 *   granite, the two swamp white oak groves and the plaza, which are the map's.
 *
 * Water: STYLE.md leaves water surfaces to the map. A sunk pool is the
 * exception, since the map has no surface at its height. The three level
 * surfaces are the material `water`; the falling sheets are `falls`, not
 * water, because a reader may mirror the sky in anything named water.
 *
 * Colour: the granite is nearly black in the photos, the bronze too. Both
 * are pulled up to the style's charcoal.
 *
 * Night (c, e): the falls are lit from the basin and are by far the
 * brightest thing there, the granite behind them glows less, and the drop
 * stays black. So falls, foam and the basin's walls carry `floodlight`,
 * strongest at the foot, and the drop carries none.
 *
 * Photos (Wikimedia Commons; all EVIDENCE):
 * - a "2015 06 14 nyc-wtc 042z - Flickr id 18720699798.jpg", Doc Searls,
 *   CC BY 2.0: the South Pool from above.
 * - b "Corner of North reflecting pool of the National September 11
 *   Memorial, New York City.jpg", Christian David, CC BY-SA 4.0.
 * - c "Void (25927517210).jpg", Billie Grace Ward, CC BY 2.0: night.
 * - d "National September 11 Memorial North Pool looking from south.jpeg",
 *   Dough4872, CC BY-SA 4.0.
 * - e "NYC 911 memorial in September 2018.jpg", Sbhusan123, CC BY-SA 4.0: night.
 * - f "4.28.11National9-11MemorialSouthPoolByLuigiNovi3.jpg", Nightscream,
 *   public domain: the parapet from the plaza.
 * - g "9-11 Memorial South Fountain 6 (6176818704).jpg", Tony Hisgett,
 *   CC BY 2.0: the lip and a wall from close by.
 */
import { Part, square, writeGlb, type MaterialSpec, type V3 } from './mesh'
import { finish } from './palette'

const POOL = 54.25 / 2 // inside the parapet
const WEIR = 50.35 / 2 // the lip's outer edge, where the water falls
const VOID = 12.6 / 2 // the central drop
const BORDER = 1.5 // the granite round it
const BASE = POOL + 1.0 // the parapet's recessed base
const PANEL = POOL + 1.5 // the panels' outer edge
const APRON = POOL + 7 // the paving round it, past where elevation data still has the pit
const OPEN = APRON - 0.4 // the opening, under the paving's edge
const Z_APRON = 0.1
const Z_OUT = 0.8, Z_IN = 1.05, THICK = 0.14 // the panels
const Z_TABLE = 0.5 // the still water inside the parapet
const Z_POOL = Z_TABLE - 9.14
const Z_VOID = Z_POOL - 6.1
const Z_FOOTING = -0.9 // under the closed pool's middle
const PANELS = 19 // a side

const PARTS = ['granite', 'bronze', 'stone', 'water', 'falls', 'foam'] as const
type Parts = Record<(typeof PARTS)[number], Part>
const fresh = () => Object.fromEntries(PARTS.map((k) => [k, new Part()])) as Parts

/** The four sides, each as a map from (along, out, up); along runs anticlockwise seen from above. */
const SIDES = [0, 1, 2, 3].map((k) => {
  const c = [1, 0, -1, 0][k], s = [0, 1, 0, -1][k]
  return (a: number, o: number, z: number): V3 => [a * c + o * s, a * s - o * c, z]
})
/** A flat square ring facing up. */
const flat = (p: Part, inner: number, outer: number, z: number) => {
  const i = square(inner, z), o = square(outer, z)
  for (let k = 0; k < 4; k++) p.quad(i[k], o[k], o[(k + 1) % 4], i[(k + 1) % 4])
}
/** Four walls facing the middle. */
const inward = (p: Part, half: number, z0: number, z1: number) => p.loft([square(half, z0).reverse(), square(half, z1).reverse()])
/** A box in a side's own coordinates, without its underside. */
function block(p: Part, at: (a: number, o: number, z: number) => V3, a0: number, a1: number, o0: number, o1: number, z0: number, z1: number) {
  p.quad(at(a0, o1, z1), at(a1, o1, z1), at(a1, o0, z1), at(a0, o0, z1))
  p.quad(at(a0, o1, z0), at(a1, o1, z0), at(a1, o1, z1), at(a0, o1, z1))
  p.quad(at(a1, o0, z0), at(a0, o0, z0), at(a0, o0, z1), at(a1, o0, z1))
  p.quad(at(a1, o1, z0), at(a1, o0, z0), at(a1, o0, z1), at(a1, o1, z1))
  p.quad(at(a0, o0, z0), at(a0, o1, z0), at(a0, o1, z1), at(a0, o0, z1))
}

/** The parapet: tilted panels over a recessed base. `panels` a side, with a joint between. */
function parapet(p: Parts, panels: number) {
  // The base goes on up under the panels, so their joints show dark granite.
  const hid = 0.05
  p.granite.loft([square(BASE, 0), square(BASE, Z_OUT - THICK + 0.02), square(PANEL - hid, Z_OUT - THICK + 0.02), square(PANEL - hid, Z_OUT - 0.06), square(POOL + hid, Z_IN - hid), square(POOL + hid, Z_TABLE - hid)])
  for (const at of SIDES) {
    const gap = panels > 1 ? 0.03 : 0
    for (let k = 0; k < panels; k++) {
      // The joints run square to the edge, and mitre at the corners.
      const cut = (i: number, o: number) => (i === 0 ? -o : i === panels ? o : -POOL + (i / panels) * 2 * POOL)
      const a0 = (o: number) => cut(k, o) + (k ? gap : 0), a1 = (o: number) => cut(k + 1, o) - (k < panels - 1 ? gap : 0)
      const edge = 0.05 // a small bevel along the reader's edge
      const row = (o: number, z: number): [V3, V3] => [at(a0(o), o, z), at(a1(o), o, z)]
      const under = row(PANEL, Z_OUT - THICK), low = row(PANEL, Z_OUT - edge), lip = row(PANEL - edge, Z_OUT), top = row(POOL, Z_IN), back = row(POOL, Z_TABLE - 0.05)
      for (const [a, b] of [[under, low], [low, lip], [lip, top], [top, back]]) p.bronze.quad(a[0], a[1], b[1], b[0])
      const foot = row(BASE, Z_OUT - THICK)
      p.bronze.quad(foot[0], foot[1], under[1], under[0]) // the overhang's underside
    }
  }
}

/** The lip and the blocks on its corners. */
function lip(p: Parts, foot: number) {
  const r = 0.22, rise = 0.1
  // a rounded section, from the table over to the fall
  const section: [number, number][] = [[WEIR + 2 * r, foot], [WEIR + 1.6 * r, Z_TABLE + rise * 0.8], [WEIR + r, Z_TABLE + rise], [WEIR + 0.3 * r, Z_TABLE + rise * 0.6], [WEIR, Z_TABLE - 0.15], [WEIR, foot]]
  for (const at of SIDES)
    for (let k = 0; k < section.length - 1; k++) {
      const [[o0, z0], [o1, z1]] = [section[k], section[k + 1]]
      p.stone.quad(at(-o0, o0, z0), at(o0, o0, z0), at(o1, o1, z1), at(-o1, o1, z1))
    }
  for (const at of SIDES) {
    // Two arms a corner: this side's right-hand one takes the corner, the next side's stops at it.
    const o0 = WEIR - 0.12, o1 = o0 + 1.1, z0 = Z_TABLE - 0.1, z1 = Z_TABLE + 0.4
    block(p.granite, at, WEIR - 2.5, o1, o0, o1, z0, z1)
    block(p.granite, at, -o0, -(WEIR - 2.5), o0, o1, z0, z1)
  }
}

/** The plaza's paving next to the parapet. Its edge goes down to `foot`, for ground that isn't level. */
function apron(p: Parts, foot: number) {
  flat(p.stone, BASE - 0.05, APRON, Z_APRON)
  p.stone.loft([square(APRON, foot), square(APRON, Z_APRON)])
}

/** Repeatable numbers from 0 to 1 for the strands. */
let seed = 911
const chance = () => (seed = (seed * 48271) % 2147483647) / 2147483647

/** Falling water on one ring of walls: a thin sheet, and strands over it. */
function falls(p: Parts, half: number, top: number, bottom: number, strands: number) {
  for (const at of SIDES) {
    // The sheet leaves the wall a little as it falls.
    const out = (t: number) => half - 0.1 - 0.3 * t * t
    const z = (t: number) => top + (bottom - top) * t
    const strip = (a0: number, a1: number, t0: number, t1: number, d: number) =>
      p.falls.quad(at(a1, out(t1) - d, z(t1)), at(a0, out(t1) - d, z(t1)), at(a0, out(t0) - d, z(t0)), at(a1, out(t0) - d, z(t0)))
    const w = half - 0.12
    for (let k = 0; k < 3; k++) strip(-w, w, k / 3, (k + 1) / 3, 0)
    const step = (2 * w) / strands
    for (let k = 0; k < strands; k++) {
      // Each strand starts as a point, somewhere in the upper part, and widens.
      const a = -w + step * (k + 0.1 + 0.35 * chance()), wide = step * (0.2 + 0.35 * chance())
      const from = 0.45 * chance() * chance(), full = from + (1 - from) * (0.3 + 0.3 * chance())
      p.falls.tri(at(a + wide, out(full) - 0.05, z(full)), at(a, out(full) - 0.05, z(full)), at(a + wide / 2, out(from) - 0.05, z(from)))
      strip(a, a + wide, full, 1, 0.05)
    }
  }
}

// ------------------------------------------------------------ on closed ground
const base = fresh()
parapet(base, 1)
lip(base, 0)
apron(base, 0)
flat(base.granite, WEIR + 0.44, POOL, 0.3) // the table under its water
// No central square: the map's water lies on its own ground, so at any height
// a part of the square would stick out of it. Specks of a footing there, out
// of sight, instead: a map stands a model on the lowest ground it touches, and
// without any in the middle the rim would stand up through the water.
for (const x of [-1, 0, 1])
  for (const y of [-1, 0, 1]) {
    const [cx, cy] = [x * (VOID + BORDER), y * (VOID + BORDER)]
    base.granite.tri([cx - 0.05, cy - 0.05, Z_FOOTING], [cx + 0.05, cy - 0.05, Z_FOOTING], [cx, cy + 0.05, Z_FOOTING])
  }

// ------------------------------------------------------------ opened
const below = fresh()
parapet(below, PANELS)
lip(below, Z_TABLE - 0.2)
apron(below, -1)
flat(below.water, WEIR + 0.3, POOL + 0.02, Z_TABLE)
inward(below.granite, WEIR + 0.02, Z_POOL - 0.2, Z_TABLE - 0.1)
falls(below, WEIR, Z_TABLE - 0.02, Z_POOL, 52)
// the white water at the foot, thrown up a little against the wall
for (const at of SIDES) {
  const n = 28
  for (let k = 0; k < n; k++) {
    const a = (i: number) => -(WEIR - 0.45) + (i / n) * 2 * (WEIR - 0.45)
    const reach = (i: number) => (i === 0 || i === n ? 0.95 : 0.7 + 0.3 * (((i * 7) % 5) / 4))
    const z = Z_POOL + 0.03
    const cut = (i: number) => (i === 0 ? -(WEIR - reach(i)) : i === n ? WEIR - reach(i) : a(i))
    below.foam.quad(at(cut(k + 1), WEIR - reach(k + 1), z), at(cut(k), WEIR - reach(k), z), at(a(k), WEIR - 0.45, z + 0.35), at(a(k + 1), WEIR - 0.45, z + 0.35))
  }
}
flat(below.water, VOID + BORDER, WEIR + 0.02, Z_POOL)
// the border stands a hand's breadth over the water, bevelled
below.granite.loft([square(VOID + BORDER, Z_POOL - 0.1), square(VOID + BORDER, Z_POOL + 0.04), square(VOID + BORDER - 0.1, Z_POOL + 0.1)])
flat(below.granite, VOID, VOID + BORDER - 0.1, Z_POOL + 0.1)
inward(below.granite, VOID, Z_VOID, Z_POOL + 0.1)
falls(below, VOID, Z_POOL + 0.08, Z_VOID, 12)
below.water.cap(square(VOID, Z_VOID), true)

// ------------------------------------------------------------ write
/** Lit from the basin: 1 at its water, less toward the lip; nothing in the drop. */
const lit = (most: number, least: number) => (p: V3) => (p[2] < Z_POOL - 0.15 || Math.max(Math.abs(p[0]), Math.abs(p[1])) < WEIR - 2 || p[2] > Z_TABLE ? 0 : least + (most - least) * (1 - (p[2] - Z_POOL) / (Z_TABLE - Z_POOL)))
const LOOK: Record<(typeof PARTS)[number], MaterialSpec> = {
  granite: { ...finish('granite', 0x5c636a, 0.7), floodlight: lit(0.55, 0.15) },
  bronze: finish('bronze', 0x59565a, 0.45),
  stone: finish('stone', 0xcfc7b8, 0.7),
  water: finish('water', 0x4f6d73, 0.1),
  falls: { ...finish('falls', 0xdfe9ee, 0.5), opacity: 0.17, doubleSided: true, floodlight: lit(1, 0.7) },
  foam: { ...finish('foam', 0xeaf1f3, 0.8), floodlight: () => 1 },
}
async function write(name: string, parts: Parts, most: number) {
  const used = PARTS.filter((k) => parts[k].triangles).map((k) => ({ part: parts[k], material: LOOK[k] }))
  const triangles = used.reduce((n, { part }) => n + part.triangles, 0)
  if (triangles > most) throw new Error(`${name}: triangle budget exceeded: ${triangles}`)
  const glb = writeGlb('National September 11 Memorial pool', used, {
    license: 'CC0-1.0', bearing: 29.2, elevation: 0, height: Z_IN,
    frame: 'Y up, -Z north, +X east, metres; origin at the anchor on the ground',
  })
  if (glb.length > 250_000) throw new Error(`${name}: file budget exceeded: ${glb.length}`)
  await Bun.write(new URL(`../models/${name}.glb`, import.meta.url).pathname, glb)
  console.log(`${name}: ${triangles} triangles, ${glb.length} bytes`)
}
await write('nyc-911-memorial-pool', base, 1000)
await write('nyc-911-memorial-pool.below', below, 5000)
console.log(`opening: ${JSON.stringify([square(OPEN, 0).map(([x, y]) => [x, -y])])}`)
