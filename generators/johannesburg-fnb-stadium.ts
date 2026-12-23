/**
 * FNB Stadium (Soccer City; Boogertman + Partners with Populous, rebuilt
 * 2006-2009 for the 2010 FIFA World Cup), Nasrec, Johannesburg: original
 * procedural geometry, CC0-1.0, no textures.
 *   bun generators/johannesburg-fnb-stadium.ts
 *
 * Map frame: x east, y north, z up, metres; y = 0 is the pitch. Anchor =
 * the centre of the OSM roof ring (relation/1639587, building=roof; outer
 * way/119208352, inner way/119208354), which the pitch opening of relation/
 * 952173 shares, lng 27.9826420, lat -26.2347326. Bearing 2: the long axes
 * of the roof ring (3.2), the roof opening (2.9) and the pitch opening
 * (-1.6), averaged.
 *
 * Identity, in order: the calabash, a bulging pot-shaped shell clad in a
 * mosaic of earth-toned fibre-cement panels with small glazed openings; the
 * vertical glazed lines through the mosaic; the pale ring roof over the
 * stands with its arched bays and oval opening; the orange seats of the bowl inside.
 *
 * Evidence
 *  - Plan (superellipses fitted to the OSM nodes, in this frame): the
 *    roof ring's outer edge 117.8 x 133.0 m half-axes, exponent 2.8, drawn
 *    as the calabash at its widest; the roof opening 87.7 x 103.1,
 *    exponent 3.1; the stadium's inner ring (the pitch surround) 48.1 x
 *    63.4, exponent 4.7. The stadium's outer way (way/48848017, a 300 m
 *    circle) is the podium round the calabash: drawn in the detail model only.
 *  - Sunken bowl: the map's terrain (Mapterhorn, z12 only here; z13-z15
 *    404) shows the pitch in a pit 13-14 m below the podium round it. The
 *    model is built on that: y = 0 the pitch, the calabash rising from the
 *    podium at +13.5 m (its walls run down to the pitch level, out of
 *    sight). Elevation 0: the terrain already puts the pitch at its
 *    lowest point. No section drawing was found to confirm the 13.5 m.
 *  - Heights, a PHOTO ESTIMATE, +-2 m (corrected December 2026: the first
 *    version stood 64 m over the pitch, 50.5 m over the podium, about 19 m
 *    too tall):
 *    - c1 (25 mm on a full-frame sensor, level, from the south, both side
 *      silhouettes and the ring canopy in view) was solved for its camera:
 *      325 m from the centre, eye 12.9 m over the podium. The rim comes out
 *      31.8 m over the podium at 0.93 of the widest plan, the widest ring
 *      19.9 m over it, the foot at 0.96 (at +4.5 m); left over: at most
 *      6 px in 3500. The shell's side silhouette is 0.13-0.14 of its width
 *      there and 0.12 in k2. The profile (nearly upright below, a round
 *      shoulder rolling in to the rim) follows c1's traced silhouettes.
 *    - k2, solved from its four slots and silhouettes: rim about 31 m over
 *      the podium; vant (40 mm on APS-C, about 1.5 km away): 28-30 m.
 *    - The podium at +13.5 m is the map terrain's (above), so the rim is
 *      drawn at 45 m over the pitch. Cross-checks: f7, scaled on the goal
 *      and the field, puts the opening's edge at 45 m. Published: sbp (the roof's engineers) gives "Height:
 *      40 m above the field", e-architect twelve concrete shafts "40
 *      metres high" under the ring truss; the 40 m may be the truss's
 *      bearing level or count from another field level, so it is not used.
 *  - Slots: published as ten, aimed at the nine other 2010 venues and Berlin
 *    (e-architect). Drawn at those bearings, computed from the venues'
 *    coordinates. PHOTOS CONFIRM EIGHT, within about 4 deg: Pretoria 24.2,
 *    Polokwane 30.5, Johannesburg Ellis Park 62.2 and Berlin 350.9 (k2),
 *    the same without Ellis Park and with Rustenburg 311.4 (vant, f2),
 *    Durban 143.9, Port Elizabeth 194.4, Bloemfontein 208.2 (k4). From the
 *    PUBLISHED STORY ALONE: Mbombela 74.4 and Cape Town 224.9 (and so the
 *    number ten). k2 and vant show them running the full height, from the
 *    canopy to the roof's band; about 2.5 m wide (k2; the low model draws
 *    3.4 m to be seen).
 *  - The mosaic: f1 (sunlit, close) shows panels in about eight earth
 *    tones, reds, oranges, tans and browns, with dark openings, and f8
 *    (night) the openings lit; published 1.2 x 3.6 m glass-fibre concrete
 *    panels (Tensinet). The low model draws facets of three tones plus the
 *    openings, 9 high, by a fixed hash so neighbours differ.
 *  - Photos (EVIDENCE):
 *    - f1 Kabelo Serutle, "FNB Stadium (The Calabash).jpg", CC BY-SA 4.0
 *      — the mosaic, its colours, the shell's curve.
 *      https://commons.wikimedia.org/wiki/File:FNB_Stadium_(The_Calabash).jpg
 *    - f2 fading, "FNB Stadium and mooifontein Arrial View - panoramio.jpg",
 *      CC BY-SA 3.0 — aerial: the ring roof, the opening, the podium.
 *      https://commons.wikimedia.org/wiki/File:FNB_Stadium_and_mooifontein_Arrial_View_-_panoramio.jpg
 *    - f3 Hendrik van den Berg, "Toy Run Bikers with Soccercity in the
 *      background - panoramio.jpg", CC BY 3.0 — level: the shell's
 *      profile, a glazed line.
 *      https://commons.wikimedia.org/wiki/File:Toy_Run_Bikers_with_Soccercity_in_the_background_-_panoramio.jpg
 *    - f7, f8 Celso Flores, "Soccer City - Johannesburg" (Flickr), CC BY
 *      2.0 — the orange seats and the roof underside; night, the lit
 *      openings. https://www.flickr.com/photos/17509603@N00/4719161222
 *      https://www.flickr.com/photos/17509603@N00/4719159322
 *    - k2 Andreas Wulff, "\"Soccer City\" FNB Stadium", CC BY 2.0, 4 Oct
 *      2018, from the north-north-east: profile, slots, colours, the band,
 *      the canopy. https://www.flickr.com/photos/andreaswulff/49081279541
 *    - c1 Marcello Casal Jr/ABr, "Soccer City 2010 jun 10 4.jpg", CC BY 3.0
 *      br, from the south: the height, the profile, the roof's bays.
 *      https://commons.wikimedia.org/wiki/File:Soccer_City_2010_jun_10_4.jpg
 *    - vant Al Jazeera English, "Vantage point - Flickr", CC BY-SA 2.0,
 *      11 July 2010, from the north: slots, colours by height, the bays.
 *      https://commons.wikimedia.org/wiki/File:Vantage_point_-_Flickr_-_Al_Jazeera_English.jpg
 *    - k4 Shine 2010, "Soccer City stadium night view", CC BY 2.0: three
 *      slots, the floodlit shell. https://www.flickr.com/photos/shine2010/4757515013
 *    - k1 martha_chapa95, "Soccer Stadium", CC BY 2.0, 2 July 2010: the
 *      bowl looking south. https://www.flickr.com/photos/56192190@N05/5203688754
 *    - k5 Shine 2010, "Soccer City Stadium turnstile entrances", CC BY 2.0:
 *      the canopy's orange underside. https://www.flickr.com/photos/shine2010/4574312701
 *    - o1 Marcello Casal Jr/ABr, "Outside Soccer City before South Africa &
 *      Mexico match at World Cup 2010-06-11 1.jpg", CC BY 3.0 br.
 *      https://commons.wikimedia.org/wiki/File:Outside_Soccer_City_before_South_Africa_%26_Mexico_match_at_World_Cup_2010-06-11_1.jpg
 *  - Published: sbp.de "Soccer City Stadium"; tensinet.com project 4471
 *    (three-chord ring truss clad in polycarbonate, 12 shafts, radial
 *    arches under a PTFE membrane, 36-38 m cantilever, three tiers);
 *    e-architect.com "Soccer City Stadium".
 *  Look-only: Marlon Dutra, "FNB Stadium - Soccer City" (CC BY-NC-ND), not
 *  used for any shape. No commercial imagery. No lidar here.
 *
 * Low model, simplified: the stands are plain surfaces at the detail
 * model's tier heights; the roof is a level ring a little proud between rim
 * and opening, for the arched bays; the podium is left out.
 *
 * DETAIL MODEL (buildDetail; same frame, plan, profile, rim, opening, slots):
 *  - the shell in panels of about 3 x 2.5 m (some twice as tall) in five
 *    colours, sand toward the rim, red in the middle, red-brown at the foot
 *    (k2, vant), with half-height dark openings, thickest in the middle
 *    rows (f1, k2, f8). WHICH panel has which colour is a hash, not a copy;
 *  - the roof: the grey band over the ring truss (its top pale, f2), 60
 *    arched membrane bays (spacing about 10 m from c1 and vant), the lower
 *    membrane with its dark ribs, the raking struts in the gap over the
 *    last row (f7), the lamps on the opening's edge: groups over the sides
 *    and corners, none behind the goals (f7, k1; their number estimated);
 *  - the bowl (f7, 11 June 2010, before the seats fill): the gently sloped
 *    lower tier, the walkway with its dark concourse, the middle tier, two
 *    storeys of suites, the steep upper tier; orange seats, pale aisles;
 *    the LINES OF DARK SEATS through all tiers. f7 shows the three to
 *    Berlin, Pretoria and Polokwane at the slots' bearings; the other seven
 *    are drawn from the published story ("ten black lines ... nine aligned
 *    with the other stadiums") and the slots. They run straight from the
 *    centre, across the aisles, as f7 shows;
 *  - four corner tunnels (two in f7, the southern two in k1), entrances
 *    through the middle tier, a video wall behind each goal (f7 north, k1
 *    south), its content left out;
 *  - the podium with the ring canopy over the turnstiles, orange-red below
 *    (f8, k5; c1, k2 for its height and 150 m radius, with OSM).
 * NOT AS MEASURED, for the map's sake (both models): f7 puts the front row
 * about 1.3 m over the pitch and the lower tier's back at 8.6 m, the middle
 * tier at 11-15 m. The map's terrain here is z12 and smears the pit's sides
 * inward; at those heights up to 4 m of seats lay under it. So the front
 * row stands at 5.7 m behind a plain wall (as in the first version), the
 * lower tier ends at 11.2, the middle tier runs 13.4-16.2, and the suites
 * and the upper tier close the difference (22.4 against f7's 22; its top,
 * 34.6, and the roof are as measured).
 * SEAT LETTERING: none seen (f7, k1, fin, and the aerials f2, f2b).
 * ESTIMATED: tier depths and heights (f7, +-1.5 m), 44 aisles, the number of
 * middle-tier entrances and lamps, the canopy's posts and screens.
 * LEFT OUT: the "pit of fire" sunk at the shell's foot (published, no photo
 * shows its shape), the ramps between shell and bowl (only glimpsed through
 * the openings), the stairs and terraces outside the podium, the free-
 * standing gate pylons, the red event banners on the tier fronts, the press
 * desks and tunnel tent of 2010, the pitch.
 * Colours: low: red #c4604a, ochre #cf9a6a, tan #dcc6a4 (f1, pulled to the
 * palette's lightness), seats #c8683f (f7), roof #dcdcd6 (f2). Detail: the
 * same red, a browner brown, one sand for panels and membrane (published:
 * chosen to match; k2), seats #d26f38, one grey for the band, the dark
 * seats and steel. Night: windows glow in slots and openings, the shell is
 * washed from the podium (k4).
 * Doubts: the pit's depth, and with it every height over the pitch; two
 * slots and seven seat lines without a photo; the bowl's west side (VIP
 * boxes), drawn like the east.
 */
import { Part, type V3 } from './mesh'
import { finish, PALETTE } from './palette'
import { writeModel, type Slot } from './pretoria-union-buildings'

const ID = 'johannesburg-fnb-stadium'
const NAME = 'FNB Stadium'
const ANCHOR: [number, number] = [27.982642, -26.2347326]
const BEARING = 2
const TAU = 2 * Math.PI

/** Polar radius of a superellipse. */
const se = (t: number, a: number, b: number, e: number) => Math.pow(Math.pow(Math.abs(Math.cos(t) / a), e) + Math.pow(Math.abs(Math.sin(t) / b), e), -1 / e)
const SHELL = (t: number) => se(t, 117.8, 133.0, 2.8)
const OPEN = (t: number) => se(t, 87.7, 103.1, 3.1)
const PITCH = (t: number) => se(t, 48.1, 63.4, 4.7)
const at = (t: number, r: number, z: number): V3 => [r * Math.cos(t), r * Math.sin(t), z]
const hash = (i: number, j: number) => { const h = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return h - Math.floor(h) }

// Heights over the pitch: the podium, the shell at its widest, its rim; the
// opening's edge, above and below. Solved from c1, k2 and f7 (header).
const ZP = 13.5, ZW = 33.4, ZR = 45, ZO = 45.6, ZC = 42.7
const F_FOOT = 0.95, F_RIM = 0.93
/** The calabash's width factor at height z: nearly upright from its foot, then a round shoulder rolling in to the rim (c1's side silhouettes). */
const prof = (z: number) => {
  if (z <= ZP) return F_FOOT
  if (z <= ZW) return F_FOOT + (1 - F_FOOT) * Math.sin(((Math.PI / 2) * (z - ZP)) / (ZW - ZP))
  const s = Math.min(1, (z - ZW) / (ZR - ZW))
  return F_RIM + (1 - F_RIM) * Math.pow(Math.max(0, 1 - 0.98 * Math.pow(s, 1.7)), 1 / 1.7)
}
const shellAt = (t: number, z: number) => at(t, SHELL(t) * prof(z), z)
/** Outward normal of the shell at a point on it. */
const shellN = (q: V3): V3 => {
  const t = Math.atan2(q[1], q[0]), z0 = Math.max(ZP, q[2] - 0.4), z1 = Math.min(ZR, Math.max(ZP, q[2]) + 0.4)
  const dr = q[2] < ZP ? 0 : (SHELL(t) * (prof(z1) - prof(z0))) / (z1 - z0), e = 0.01
  const a = at(t - e, SHELL(t - e), 0), b = at(t + e, SHELL(t + e), 0), l = Math.hypot(b[0] - a[0], b[1] - a[1])
  const n: V3 = [(b[1] - a[1]) / l, -(b[0] - a[0]) / l, -dr], m = Math.hypot(...n)
  return [n[0] / m, n[1] / m, n[2] / m]
}

/** True bearings to the other nine 2010 venues and Berlin: the ten glazed slots and the ten lines of dark seats (header: which of them a photo shows). */
const VENUES = [24.2, 30.5, 62.2, 74.4, 143.9, 194.4, 208.2, 224.9, 311.4, 350.9]
/** A true bearing as an angle in the model's plan (from +x, counter-clockwise). */
const planAngle = (brg: number) => { const a = ((90 - (brg - BEARING)) * Math.PI) / 180; return ((a % TAU) + TAU) % TAU }
/** Arc length round the shell's widest ring, both ways. */
const ARC = (() => {
  const n = 7200, acc = [0], q = (k: number) => at((k / n) * TAU, SHELL((k / n) * TAU), 0)
  for (let k = 0; k < n; k++) { const a = q(k), b = q(k + 1); acc.push(acc[k] + Math.hypot(b[0] - a[0], b[1] - a[1])) }
  const L = acc[n]
  return {
    L,
    toAngle: (s: number) => { s = ((s % L) + L) % L; let lo = 0, hi = n; while (hi - lo > 1) { const m = (lo + hi) >> 1; if (acc[m] <= s) lo = m; else hi = m } return ((lo + (s - acc[lo]) / (acc[lo + 1] - acc[lo])) / n) * TAU },
    toArc: (t: number) => { const k = (t / TAU) * n, i = Math.min(n - 1, Math.floor(k)); return acc[i] + (acc[i + 1] - acc[i]) * (k - i) },
  }
})()
/** The shell's columns: the slots at their bearings, `slot` m wide, and whole panels of about `panel` m between them. */
function columns(slot: number, panel: number) {
  const mid = VENUES.map((b) => ARC.toArc(planAngle(b))).sort((a, b) => a - b), out: { t: number; slot: boolean }[] = []
  mid.forEach((s, i) => {
    const a = s + slot / 2, b = (i + 1 < mid.length ? mid[i + 1] : mid[0] + ARC.L) - slot / 2, n = Math.max(1, Math.round((b - a) / panel))
    out.push({ t: ARC.toAngle(s - slot / 2), slot: true })
    for (let k = 0; k < n; k++) out.push({ t: ARC.toAngle(a + ((b - a) * k) / n), slot: false })
  })
  return out
}

/** A smooth quad strip between two point functions over angle. */
function quadCell(p: Part, a0: V3, a1: V3, b1: V3, b0: V3, outward: (q: V3) => V3) {
  const g = (q: V3) => outward(q)
  p.tri(a0, a1, b1, undefined, undefined, undefined, [g(a0), g(a1), g(b1)])
  p.tri(a0, b1, b0, undefined, undefined, undefined, [g(a0), g(b1), g(b0)])
}

/** The low model. */
function build() {
  const red = new Part(), ochre = new Part(), tan = new Part(), win = new Part(), roof = new Part(), seats = new Part()
  const cols = columns(3.4, 8.8), NA = cols.length, NZ = 9
  const T = (k: number) => cols[k % NA].t
  const P = (k: number, z: number) => shellAt(T(k), z)
  const zs = Array.from({ length: NZ + 1 }, (_, j) => ZP + ((ZR - ZP) * j) / NZ)
  // the hidden wall from the pitch level to the podium
  for (let k = 0; k < NA; k++) quadCell(tan, P(k, 0), P(k + 1, 0), P(k + 1, ZP), P(k, ZP), shellN)
  let prev: number[] = []
  for (let j = 0; j < NZ; j++) {
    const row: number[] = []
    for (let k = 0; k < NA; k++) {
      let tone = Math.floor(hash(k, j) * 3)
      if (tone === prev[k] || (k > 0 && tone === row[k - 1])) tone = (tone + 1 + Math.floor(hash(j, k) * 2)) % 3
      if (k === NA - 1 && tone === row[0]) tone = (tone + 1) % 3
      row.push(tone)
      const open = cols[k].slot || hash(k + 7, j + 3) < 0.045
      const part = open ? win : [red, ochre, tan][tone]
      quadCell(part, P(k, zs[j]), P(k + 1, zs[j]), P(k + 1, zs[j + 1]), P(k, zs[j + 1]), shellN)
    }
    prev = row
  }
  // the roof: level from the shell's rim to the opening, a little proud
  // between, where the membrane bays arch; its underside; the opening's edge
  for (let k = 0; k < NA; k++) {
    const t0 = T(k), t1 = T(k + 1)
    const rim = (t: number, z: number) => at(t, SHELL(t) * prof(ZR), z)
    const opn = (t: number, z: number) => at(t, OPEN(t), z)
    const mid = (t: number, z: number) => at(t, (SHELL(t) * prof(ZR) + OPEN(t)) / 2, z)
    const up = (): V3 => [0, 0, 1], dn = (): V3 => [0, 0, -1]
    const inn = (q: V3): V3 => { const t = Math.atan2(q[1], q[0]); return [-Math.cos(t), -Math.sin(t), 0] }
    quadCell(roof, rim(t0, ZR), rim(t1, ZR), mid(t1, ZR + 2.2), mid(t0, ZR + 2.2), up)
    quadCell(roof, mid(t0, ZR + 2.2), mid(t1, ZR + 2.2), opn(t1, ZO), opn(t0, ZO), up)
    quadCell(seats, opn(t0, ZC), opn(t1, ZC), mid(t1, 41), mid(t0, 41), dn)
    quadCell(seats, mid(t0, 41), mid(t1, 41), rim(t1, 36.6), rim(t0, 36.6), dn)
    quadCell(roof, opn(t0, ZC), opn(t1, ZC), opn(t1, ZO), opn(t0, ZO), inn)
    // the stands: a low wall at the pitch, the lower tier, the middle tier, the suites' band, the upper tier
    const inw = (q: V3): V3 => { const t = Math.atan2(q[1], q[0]); return [-Math.cos(t), -Math.sin(t), 1.2] }
    const R = (t: number, f: number) => PITCH(t) + (SHELL(t) * 0.9 - PITCH(t)) * f
    const S = (t: number, f: number, z: number) => at(t, R(t, f), z)
    const run = (p: Part, f0: number, z0: number, f1: number, z1: number, n: (q: V3) => V3) => quadCell(p, S(t0, f0, z0), S(t1, f0, z0), S(t1, f1, z1), S(t0, f1, z1), n)
    run(tan, 0, 0, 0, 5.7, inn)
    run(seats, 0, 5.7, 0.52, 11.2, inw)
    run(tan, 0.52, 11.2, 0.54, 13.6, inn)
    run(seats, 0.54, 13.6, 0.72, 16.2, inw)
    run(tan, 0.72, 16.2, 0.74, 22.4, inn)
    run(seats, 0.74, 22.4, 0.99, 34.6, inw)
    run(tan, 0.99, 34.6, 1, 40.4, inn)
  }
  return [
    { part: red, material: finish('fnb-panel-red', 0xc4604a) },
    { part: ochre, material: finish('fnb-panel-ochre', 0xcf9a6a) },
    { part: tan, material: finish('fnb-panel-tan', 0xdcc6a4) },
    { part: win, material: PALETTE.window },
    { part: roof, material: finish('fnb-roof', 0xdcdcd6) },
    { part: seats, material: finish('fnb-seats', 0xc8683f) },
  ] as Slot[]
}

// ---------------------------------------------------------------------------
// DETAIL MODEL: same plan, profile, rim, opening and slots.

const add = (a: V3, b: V3, k = 1): V3 => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k]
const lerp3 = (a: V3, b: V3, t: number): V3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
const unit = (a: V3): V3 => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l] }
const UP3: V3 = [0, 0, 1], DN3: V3 = [0, 0, -1]

function quadN(p: Part, a: V3, b: V3, c: V3, d: V3, na: V3, nb = na, nc = nb, nd = na) {
  p.tri(a, b, c, undefined, undefined, undefined, [na, nb, nc])
  p.tri(a, c, d, undefined, undefined, undefined, [na, nc, nd])
}
function fanN(p: Part, poly: V3[], n: V3) {
  for (let i = 1; i + 1 < poly.length; i++) {
    const [a, b, c] = [poly[0], poly[i], poly[i + 1]]
    if (Math.abs((b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0])) > 1e-6) p.tri(a, b, c, undefined, undefined, undefined, [n, n, n])
  }
}
/** A flat-shaded quad, turned to agree with `hint`. */
function facet(p: Part, a: V3, b: V3, c: V3, d: V3, hint: V3) {
  const u = [c[0] - a[0], c[1] - a[1], c[2] - a[2]], v = [d[0] - b[0], d[1] - b[1], d[2] - b[2]]
  let n = unit([u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]])
  if (n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0) n = [-n[0], -n[1], -n[2]]
  quadN(p, a, b, c, d, n)
}
/** A bar between two four-point cross-sections, closed at its ends unless told not to. */
function bar4(p: Part, s0: V3[], s1: V3[], ends = true, skip = -1) {
  const mid = (s: V3[]) => s.reduce((q, v) => add(q, v, 0.25), [0, 0, 0] as V3), m = lerp3(mid(s0), mid(s1), 0.5)
  const q = (a: V3, b: V3, c: V3, d: V3) => { const f = mid([a, b, c, d]); facet(p, a, b, c, d, [f[0] - m[0], f[1] - m[1], f[2] - m[2]]) }
  for (let i = 0; i < 4; i++) if (i !== skip) q(s0[i], s0[(i + 1) % 4], s1[(i + 1) % 4], s1[i])
  if (ends) { q(s0[0], s0[1], s0[2], s0[3]); q(s1[0], s1[1], s1[2], s1[3]) }
}
/** A box in a turned plan frame: centre c, tangent u and outward v, half sizes, heights. */
function boxUV(p: Part, c: V3, u: V3, v: V3, hu: number, hv: number, z0: number, z1: number, ends = true) {
  const s = (z: number): V3[] => [[-hu, -hv], [hu, -hv], [hu, hv], [-hu, hv]].map(([a, b]) => [c[0] + u[0] * a + v[0] * b, c[1] + u[1] * a + v[1] * b, z] as V3)
  bar4(p, s(z0), s(z1), ends)
}

// The bowl's plan: the pitch surround (OSM) offset outward along its normals,
// so aisles run square to the straights and fan at the corners. d = metres
// back from the front row; d 58 falls on 0.9 of the calabash's width.
const DENSE = 2880
const FRONT: { p: [number, number]; n: [number, number] }[] = Array.from({ length: DENSE }, (_, k) => {
  const t = (k / DENSE) * TAU, r = PITCH(t), x = r * Math.cos(t), y = r * Math.sin(t)
  const gx = (Math.sign(x) * Math.pow(Math.abs(x) / 48.1, 3.7)) / 48.1, gy = (Math.sign(y) * Math.pow(Math.abs(y) / 63.4, 3.7)) / 63.4, l = Math.hypot(gx, gy)
  return { p: [x, y], n: [gx / l, gy / l] }
})
const wrap = (k: number, n: number) => ((k % n) + n) % n
const dense = (k: number, d: number): [number, number] => { const f = FRONT[wrap(k, DENSE)]; return [f.p[0] + f.n[0] * d, f.p[1] + f.n[1] * d] }
const denseAt = (k: number, d: number): [number, number] => { const i = Math.floor(k), f = k - i, a = dense(i, d), b = dense(i + 1, d); return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f] }
/** `count` dense indices at equal steps of arc on the ring d, and the index step per metre there. */
function evenIndices(count: number, d: number) {
  const acc = [0]
  for (let k = 0; k < DENSE; k++) { const a = dense(k, d), b = dense(k + 1, d); acc.push(acc[k] + Math.hypot(b[0] - a[0], b[1] - a[1])) }
  const ks: number[] = []
  for (let i = 0, j = 0; i < count; i++) { const s = ((i + 0.5) / count) * acc[DENSE]; while (acc[j + 1] < s) j++; ks.push(j + (s - acc[j]) / (acc[j + 1] - acc[j])) }
  return { ks, perMetre: (k: number) => { const i = wrap(Math.floor(k), DENSE); return 1 / (acc[i + 1] - acc[i]) } }
}

function buildDetail(): Slot[] {
  const red = new Part(), brown = new Part(), sand = new Part(), win = new Part(), grey = new Part(), seats = new Part()
  /** An even hash of a cell, 0-1, without the stripes a sine hash leaves. */
  const mix = (i: number, j: number, k: number) => { let h = Math.imul(i + 1, 374761393) ^ Math.imul(j + 7, 668265263) ^ Math.imul(k + 3, 1274126177); h = Math.imul(h ^ (h >>> 13), 1103515245); h ^= h >>> 15; h = Math.imul(h, 2246822519 | 0); return ((h ^ (h >>> 13)) >>> 0) / 4294967296 }
  /** Smooth noise, 0-1: the drifts of one colour across the shell. */
  const noise = (x: number, y: number) => {
    const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, s = (v: number) => v * v * (3 - 2 * v), l = (a: number, b: number, t: number) => a + (b - a) * t
    return l(l(hash(i, j + 90), hash(i + 1, j + 90), s(f)), l(hash(i, j + 91), hash(i + 1, j + 91), s(f)), s(g))
  }

  // --- The calabash: panels about 3.0 x 2.5 m. The cells are one surface in
  // several colours, so nothing lies on top of anything.
  const cols = columns(2.6, 3.0), NC = cols.length, NR = 14
  const zs = (() => { // rows of equal length up the curve
    const n = 400, acc = [0], pt = (k: number): [number, number] => { const z = ZP + ((ZR - ZP) * k) / n; return [124 * prof(z), z] }
    for (let k = 0; k < n; k++) { const a = pt(k), b = pt(k + 1); acc.push(acc[k] + Math.hypot(b[0] - a[0], b[1] - a[1])) }
    return Array.from({ length: NR + 1 }, (_, i) => { if (i === NR) return ZR; const s = (acc[n] * i) / NR; let k = 0; while (k < n - 1 && acc[k + 1] < s) k++; return ZP + ((ZR - ZP) * (k + (s - acc[k]) / (acc[k + 1] - acc[k]))) / n })
  })()
  const P = (i: number, z: number) => shellAt(cols[i % NC].t, z)
  let below: Part[] = []
  for (let j = 0; j < NR; j++) {
    const row: Part[] = [], h = (j + 0.5) / NR
    // sand toward the rim, red in the middle, brown-red at the foot (k2, vant)
    const pSand = h > 0.72 ? 0.8 : h > 0.5 ? 0.42 : 0.2
    for (let i = 0; i < NC; i++) {
      const a = P(i, zs[j]), b = P(i + 1, zs[j]), c = P(i + 1, zs[j + 1]), d = P(i, zs[j + 1])
      const na = shellN(a), nb = shellN(b), nc = shellN(c), nd = shellN(d)
      const drift = (noise((i / NC) * 60, h * 6) - 0.5) * 0.6, r = mix(i, j, 2), r2 = mix(i, j, 3)
      let part: Part
      if (mix(i, j, 1) < 0.2 && below[i]) part = below[i]
      else if (r < pSand + drift) part = sand
      else if (r2 < 0.08) part = grey
      else if (r2 < 0.13) part = seats
      else if (r2 < (h < 0.35 ? 0.62 : 0.42)) part = brown
      else part = red
      row.push(part)
      if (cols[i].slot) { quadN(win, a, b, c, d, na, nb, nc, nd); continue }
      // openings: low dark lights half a panel high, thick through the middle rows (f1, k2, f8)
      if (mix(i, j, 4) < (j < 1 ? 0.05 : j < 9 ? 0.18 : j < 12 ? 0.08 : 0.02)) {
        const e = lerp3(a, d, 0.5), f = lerp3(b, c, 0.5), ne = unit(add(na, nd)), nf = unit(add(nb, nc)), up = mix(i, j, 5) < 0.5
        quadN(up ? part : win, a, b, f, e, na, nb, nf, ne)
        quadN(up ? win : part, e, f, c, d, ne, nf, nc, nd)
      } else quadN(part, a, b, c, d, na, nb, nc, nd)
    }
    below = row
  }

  // --- The roof: arched membrane bays between the grey polycarbonate band
  // over the ring truss and the opening's edge.
  const BAYS = 60, SUB = 4, NT = BAYS * SUB, ZE = 46.2, ZB = 47.1, EDGE = 1.5
  // stations at equal steps along the opening's edge; from each the bay runs
  // square to that edge, so the arches fan at the corners (c1, k2, f2)
  const ros = (() => {
    const n = 7200, pt = (k: number) => at((k / n) * TAU, OPEN((k / n) * TAU), 0), acc = [0]
    for (let k = 0; k < n; k++) { const a = pt(k), b = pt(k + 1); acc.push(acc[k] + Math.hypot(b[0] - a[0], b[1] - a[1])) }
    return Array.from({ length: NT }, (_, i) => {
      const s = (i / NT) * acc[n]; let j = 0; while (acc[j + 1] < s) j++
      const f = j + (s - acc[j]) / (acc[j + 1] - acc[j]), a = pt(f - 2), b = pt(f + 2), l = Math.hypot(b[0] - a[0], b[1] - a[1])
      return { p: pt(f), n: [(b[1] - a[1]) / l, -(b[0] - a[0]) / l, 0] as V3 }
    })
  })()
  const RO = (k: number) => ros[wrap(k, NT)], outw = (k: number) => RO(k).n
  /** Where station k's line crosses the ring r(t), as metres out from the opening. */
  const reach = (k: number, r: (t: number) => number) => {
    const { p, n } = RO(k); let lo = -2, hi = 60
    for (let i = 0; i < 40; i++) { const m = (lo + hi) / 2, q = add(p, n, m); if (Math.hypot(q[0], q[1]) < r(Math.atan2(q[1], q[0]))) lo = m; else hi = m }
    return lo
  }
  const table = (r: (t: number) => number) => Array.from({ length: NT }, (_, k) => reach(k, r))
  const rimD = table((t) => SHELL(t) * prof(ZR) + 0.1), bandD = table((t) => SHELL(t) * 0.88), ceilD = table((t) => SHELL(t) * 0.95)
  const RP3 = (k: number, d: number, z: number): V3 => { const q = add(RO(k).p, RO(k).n, d); return [q[0], q[1], z] }
  // arch crest at each fourth station; heights over the level ring, from the band to the edge
  const cusp = [1, 0.36, 0.08, 0.36], FR = [0, 0.16, 0.5, 1], CREST = [0, 1.9, 3.2, 1.6]
  const mem = (k: number, f: number): V3 => {
    const d0 = bandD[wrap(k, NT)]
    return RP3(k, d0 + (EDGE - d0) * FR[f], ZB + (ZO - ZB) * FR[f] + CREST[f] * cusp[wrap(k, SUB)])
  }
  /** Smooth along the bay and out toward the edge; the crest itself keeps the mean of its two sides. */
  const memN = (k: number, f: number): V3 => {
    const a = mem(k - 1, f), b = mem(k + 1, f), c = mem(k, Math.max(0, f - 1)), d = mem(k, Math.min(3, f + 1))
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [d[0] - c[0], d[1] - c[1], d[2] - c[2]], n = unit([u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]])
    return n[2] < 0 ? [-n[0], -n[1], -n[2]] : n
  }
  const CF = [0, 0.3, 0.65, 1], ceilZ = (f: number) => 36.4 + (ZC - 36.4) * Math.sin((Math.PI / 2) * f)
  const ceil = (k: number, f: number): V3 => RP3(k, ceilD[wrap(k, NT)] * (1 - f), ceilZ(f))
  for (let k = 0; k < NT; k++) {
    const l = k + 1, o0 = outw(k), o1 = outw(l), i0: V3 = [-o0[0], -o0[1], 0], i1: V3 = [-o1[0], -o1[1], 0], r0 = rimD[k], r1 = rimD[l % NT]
    // the rim's lip, its foot inside the shoulder of the panels: the band, dark from below (k2), pale from above (f2)
    quadN(grey, RP3(k, r0, ZR - 0.6), RP3(l, r1, ZR - 0.6), RP3(l, r1, ZE), RP3(k, r0, ZE), o0, o1)
    quadN(sand, RP3(k, r0, ZE), RP3(l, r1, ZE), mem(l, 0), mem(k, 0), UP3)
    for (let f = 0; f < 3; f++) quadN(sand, mem(k, f), mem(l, f), mem(l, f + 1), mem(k, f + 1), memN(k, f), memN(l, f), memN(l, f + 1), memN(k, f + 1))
    // the opening's edge: the membrane's end wall, a grey walkway, the fascia
    quadN(sand, RP3(k, EDGE, ZO), RP3(l, EDGE, ZO), mem(l, 3), mem(k, 3), i0, i1)
    quadN(grey, RP3(k, EDGE, ZO), RP3(l, EDGE, ZO), RP3(l, 0, ZO), RP3(k, 0, ZO), UP3)
    quadN(grey, RP3(k, 0, ZC), RP3(l, 0, ZC), RP3(l, 0, ZO), RP3(k, 0, ZO), i0, i1)
  }
  // the lower membrane over the seats, with its dark arched ribs (f7)
  for (let k = 0; k < NT; k += 2) for (let f = 0; f < 3; f++) {
    quadN(sand, ceil(k, CF[f]), ceil(k + 2, CF[f]), ceil(k + 2, CF[f + 1]), ceil(k, CF[f + 1]), DN3)
    // at the opening it meets the fascia at every one of the fascia's points
    if (f === 2) sand.tri(ceil(k, 1), ceil(k + 2, 1), ceil(k + 1, 1), undefined, undefined, undefined, [DN3, DN3, DN3])
  }
  for (let b = 0; b < BAYS; b++) {
    const o = outw(b * SUB), u: V3 = [-o[1], o[0], 0]
    const sec = (f: number): V3[] => { const c = ceil(b * SUB, f); return [add(add(c, u, -0.28), UP3, 0.35), add(add(c, u, 0.28), UP3, 0.35), add(add(c, u, 0.28), UP3, -0.55), add(add(c, u, -0.28), UP3, -0.55)] }
    const g = [0.13, 0.3, 0.65, 0.97]
    for (let f = 0; f < 3; f++) bar4(grey, sec(g[f]), sec(g[f + 1]), false, 0)
    const e = sec(0.97), s = sec(0.13)
    quadN(grey, e[0], e[1], e[2], e[3], [-o[0], -o[1], 0])
    quadN(grey, s[0], s[1], s[2], s[3], o)
  }
  // floodlights on the opening's edge: eight over each long side, four at each
  // corner, none behind the goals (f7, k1); the lit faces look at the pitch
  const lamp = (b: number) => {
    const k = b * SUB + 2, o = outw(k), u: V3 = [-o[1], o[0], 0], c = RP3(k, 0, 0)
    boxUV(grey, add(c, o, -0.45), u, o, 2.8, 0.75, ZC - 0.5, ZC + 1.3)
    boxUV(win, add(c, o, -1.26), u, o, 2.55, 0.1, ZC - 0.3, ZC + 1.1)
  }
  for (let b = 0; b < BAYS; b++) {
    const p = RO(b * SUB + 2).p, a = (Math.atan2(Math.abs(p[1]), Math.abs(p[0])) * 180) / Math.PI
    if (a < 24 || (a > 46 && a < 68)) lamp(b)
  }

  // --- The bowl: stations round it, 44 aisles 1.6 m wide and chords between.
  const even = evenIndices(44, 44), st: { k: number; aisle: boolean }[] = []
  even.ks.forEach((k, i) => {
    const next = i + 1 < even.ks.length ? even.ks[i + 1] : even.ks[0] + DENSE, a = k + 0.8 * even.perMetre(k), b = next - 0.8 * even.perMetre(next)
    st.push({ k: k - 0.8 * even.perMetre(k), aisle: true }, { k: a, aisle: false })
    const f0 = FRONT[Math.floor(k) % DENSE].n, f1 = FRONT[Math.floor(next) % DENSE].n, bend = Math.acos(Math.min(1, f0[0] * f1[0] + f0[1] * f1[1]))
    const n = bend > 0.05 ? 2 : 1 // more chords where it turns
    for (let j = 1; j < n; j++) st.push({ k: a + ((b - a) * j) / n, aisle: false })
  })
  const NS = st.length
  if (process.env.TRIS) console.log('stations', NS, 'columns', NC)
  const S2 = (i: number, d: number) => denseAt(st[wrap(i, NS)].k + DENSE, d)
  const S3 = (i: number, d: number, z: number): V3 => { const q = S2(i, d); return [q[0], q[1], z] }
  const SN = (i: number): V3 => { const f = FRONT[wrap(Math.round(st[wrap(i, NS)].k), DENSE)]; return [f.n[0], f.n[1], 0] }
  const inN = (i: number): V3 => { const n = SN(i); return [-n[0], -n[1], 0] }

  /** A straight strip across the bowl from its centre: a line of dark seats, or a corner tunnel (part null: cut out). */
  type Strip = { dir: [number, number]; half: number; part: Part | null; d1: number }
  const lines: Strip[] = VENUES.map((b) => { const a = planAngle(b); return { dir: [Math.cos(a), Math.sin(a)], half: 1.4, part: grey, d1: 99 } })
  const TUNNEL_D = 20.6
  const tunnels: Strip[] = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([sx, sy]) => ({ dir: [0.6 * sx, 0.8 * sy] as [number, number], half: 3, part: null, d1: TUNNEL_D }))
  const clip = (poly: V3[], g: (q: V3) => number) => {
    const out: V3[] = []
    poly.forEach((a, i) => { const b = poly[(i + 1) % poly.length], x = g(a), y = g(b); if (x >= 0) out.push(a); if ((x > 0 && y < 0) || (x < 0 && y > 0)) out.push(lerp3(a, b, x / (x - y))) })
    return out
  }
  /** Lay one convex face of a row, split where a strip crosses it. */
  const lay = (base: Part, poly: V3[], d: number, emit: (p: Part, poly: V3[]) => void, strips: Strip[]) => {
    let rest = [poly]
    for (const s of strips) {
      const off = (q: V3) => q[0] * -s.dir[1] + q[1] * s.dir[0]
      if (d >= s.d1 || !poly.some((q) => q[0] * s.dir[0] + q[1] * s.dir[1] > 0) || poly.every((q) => off(q) > s.half) || poly.every((q) => off(q) < -s.half)) continue
      const next: V3[][] = []
      for (const r of rest) {
        const lo = clip(r, (q) => -s.half - off(q)), hi = clip(r, (q) => off(q) - s.half), mid = clip(clip(r, (q) => off(q) + s.half), (q) => s.half - off(q))
        if (lo.length > 2) next.push(lo)
        if (hi.length > 2) next.push(hi)
        if (mid.length > 2 && s.part) emit(s.part, mid)
      }
      rest = next
    }
    for (const r of rest) emit(base, r)
  }
  const flat = (p: Part, poly: V3[]) => fanN(p, poly, UP3)
  const upright = (i: number) => (p: Part, poly: V3[]) => {
    const n0 = inN(i), n1 = inN(i + 1), whole = poly.length === 4
    for (let k = 1; k + 1 < poly.length; k++) {
      const [a, b, c] = [poly[0], poly[k], poly[k + 1]]
      if (Math.hypot(b[0] - a[0], b[1] - a[1]) + Math.hypot(c[0] - a[0], c[1] - a[1]) > 1e-3) p.tri(a, b, c, undefined, undefined, undefined, whole ? (k === 1 ? [n0, n1, n1] : [n0, n1, n0]) : [n0, n0, n0])
    }
  }
  /** A tier of steps, riser then tread, from (d0, z0) to (d1, z1). */
  const tier = (d0: number, z0: number, d1: number, z1: number, steps: number, strips: Strip[]) => {
    const dd = (d1 - d0) / steps, dz = (z1 - z0) / steps
    for (let r = 0; r < steps; r++) for (let i = 0; i < NS; i++) {
      const a = d0 + dd * r, b = a + dd, zl = z0 + dz * r, zh = zl + dz, base = st[i].aisle ? sand : seats
      lay(base, [S3(i, a, zl), S3(i + 1, a, zl), S3(i + 1, a, zh), S3(i, a, zh)], a, upright(i), strips)
      lay(base, [S3(i, a, zh), S3(i + 1, a, zh), S3(i + 1, b, zh), S3(i, b, zh)], a, flat, strips)
    }
  }
  /** A plain ring between two (d, z) points, facing the pitch, up, down or away from the pitch. */
  const ring = (p: Part | ((i: number) => Part), d0: number, z0: number, d1: number, z1: number, dir: 'in' | 'up' | 'down' | 'back', strips: Strip[] = []) => {
    for (let i = 0; i < NS; i++) {
      const q = [S3(i, d0, z0), S3(i + 1, d0, z0), S3(i + 1, d1, z1), S3(i, d1, z1)], part = typeof p === 'function' ? p(i) : p
      if (dir === 'up' || dir === 'in') lay(part, q, d0, dir === 'up' ? flat : upright(i), strips)
      else quadN(part, q[0], q[1], q[2], q[3], dir === 'down' ? DN3 : SN(i))
    }
  }
  /** A tier's front wall with its parapet. */
  const front = (d: number, z0: number, zTop: number, zRow: number, soffitTo: number) => {
    ring(brown, d, z0, d, zTop, 'in')
    ring(grey, d, z0, soffitTo, z0, 'down')
    ring(grey, d, zTop, d + 0.4, zRow, 'up') // the parapet's top, falling to the first row
  }

  // the lower tier, its walkway and the dark concourse behind
  const L0 = 5.7, L1 = 11.2, DL = 29.6
  ring(sand, 0, 0, 0, L0, 'in', tunnels)
  ring(sand, 0, L0, 0.8, L0, 'up', tunnels)
  tier(0.8, L0, DL, L1, 7, [...tunnels, ...lines])
  ring(sand, DL, L1, 34, L1, 'up')
  ring(grey, 34, L1, 34, 12.6, 'in')
  // the middle tier
  front(31, 12.6, 14.1, 13.4, 34)
  tier(31.4, 13.4, 41.4, 16.2, 3, lines)
  // two storeys of suites: glass between pale piers, a balcony with a row of seats
  const glazed = (i: number) => (st[i].aisle ? sand : win)
  ring(grey, 41.4, 16.2, 44, 16.2, 'up')
  ring(glazed, 44, 16.2, 44, 18.4, 'in')
  front(40.6, 18.4, 19.7, 19.0, 44)
  ring((i) => (st[i].aisle ? sand : seats), 41, 19.0, 42.6, 19.4, 'up', lines)
  ring(grey, 42.6, 19.4, 44, 19.4, 'up')
  ring(glazed, 44, 19.4, 44, 21.6, 'in')
  // the upper tier, up to the gap where the ring truss shows
  front(40, 21.6, 23.1, 22.4, 44)
  tier(40.4, 22.4, 57, 34.6, 7, lines)
  ring(grey, 57, 34.6, 58.4, 34.6, 'up')
  ring(grey, 58.4, 34.6, 58.4, 41, 'in') // through the ceiling, so nothing opens at the corners
  for (let i = 0; i < NS; i++) if (st[i].aisle) for (const s of [-1, 1]) {
    const j = i + (s > 0 ? 1 : 0), n = SN(j), u: V3 = [-n[1], n[0], 0], c = S3(j, 57.9, 0)
    const sec = (off: number, z: number): V3[] => [[-0.2, -0.2], [0.2, -0.2], [0.2, 0.2], [-0.2, 0.2]].map(([a, b]) => { const q = add(add(c, u, off + a), n, b); return [q[0], q[1], z] as V3 })
    bar4(sand, sec(0, 34.5), sec(s * 3.4, 38.6), false)
  }

  // the four corner tunnels: a floor, side walls standing over the seats, a dark portal
  const zLow = (d: number) => L0 + ((L1 - L0) * Math.max(0, d - 0.8)) / (DL - 0.8)
  for (const s of tunnels) {
    const v: V3 = [s.dir[0], s.dir[1], 0], u: V3 = [-v[1], v[0], 0]
    const along = (d: number, w = 0) => { // where the line w beside the tunnel's axis meets the ring d
      for (let i = 0; i < NS; i++) { const a = S2(i, d), b = S2(i + 1, d), x = a[0] * u[0] + a[1] * u[1] - w, y = b[0] * u[0] + b[1] * u[1] - w; if (x * y <= 0 && a[0] * v[0] + a[1] * v[1] > 0) { const f = x / (x - y); return (a[0] + (b[0] - a[0]) * f) * v[0] + (a[1] + (b[1] - a[1]) * f) * v[1] } }
      return 0
    }
    const r0 = Math.min(along(0), along(0, 3.3), along(0, -3.3)) - 0.3, r1 = along(TUNNEL_D) + 1.5, zt = zLow(TUNNEL_D) + 1.2, p = (r: number, w: number, z: number): V3 => [v[0] * r + u[0] * w, v[1] * r + u[1] * w, z]
    quadN(grey, p(r0, -2.87, 0.12), p(r1, -2.87, 0.12), p(r1, 2.87, 0.12), p(r0, 2.87, 0.12), UP3)
    quadN(grey, p(r0, -2.87, 0), p(r0, 2.87, 0), p(r0, 2.87, 0.12), p(r0, -2.87, 0.12), [-v[0], -v[1], 0])
    quadN(grey, p(r1 - 1.3, -3.1, 0), p(r1 - 1.3, 3.1, 0), p(r1 - 1.3, 3.1, zt - 1.1), p(r1 - 1.3, -3.1, zt - 1.1), [-v[0], -v[1], 0])
    boxUV(sand, p(r1 + 0.4, 0, 0), u, v, 3.3, 2, zt - 1.2, zt)
    for (const w of [-1, 1]) {
      const sec = (r: number, z: number): V3[] => [p(r, w * 2.85, 0), p(r, w * 3.3, 0), p(r, w * 3.3, z), p(r, w * 2.85, z)]
      bar4(sand, sec(r0, L0 + 0.9), sec(r1 + 2, zt + 0.5))
    }
  }
  // entrances through the middle tier: a low box with a dark door at every second aisle (f7)
  for (let i = 0, a = 0; i < NS; i++) if (st[i].aisle && a++ % 2 === 0) {
    const n = SN(i), u: V3 = [-n[1], n[0], 0], c = lerp3(S3(i, 35.5, 0), S3(i + 1, 35.5, 0), 0.5)
    boxUV(sand, c, u, n, 1.7, 1.7, 13.6, 16.2)
    boxUV(grey, add(c, n, -1.72), u, n, 1.1, 0.08, 14.0, 15.9)
  }
  // the two video walls in the suites' storeys behind the goals (f7: north, k1: south)
  for (const s of [1, -1]) {
    const v: V3 = [0, s, 0], u: V3 = [-s, 0, 0], y = 63.4 + 39.2
    boxUV(grey, [0, s * (y + 0.4), 0], u, v, 7.6, 0.8, 16, 22.2)
    boxUV(win, [0, s * (y - 0.42), 0], u, v, 7, 0.1, 16.6, 21.7)
  }

  // --- The podium and the ring canopy over its gates (c1, k2, f8, k5).
  const RP = 150.4, NP = 96
  for (let k = 0; k < NP; k++) {
    const t0 = (k / NP) * TAU, t1 = ((k + 1) / NP) * TAU, o0: V3 = [Math.cos(t0), Math.sin(t0), 0], o1: V3 = [Math.cos(t1), Math.sin(t1), 0]
    quadN(brown, at(t0, RP, 0), at(t1, RP, 0), at(t1, RP, ZP), at(t0, RP, ZP), o0, o1)
    quadN(brown, at(t0, SHELL(t0) * 0.93, ZP), at(t1, SHELL(t1) * 0.93, ZP), at(t1, RP, ZP), at(t0, RP, ZP), UP3)
    // the canopy: grey above, orange-red below, falling inward
    const sec = (t: number): V3[] => [at(t, 141.8, 17.3), at(t, 150.2, 18.1), at(t, 150.2, 18.6), at(t, 141.8, 17.7)], a = sec(t0), b = sec(t1)
    quadN(red, a[0], b[0], b[1], a[1], DN3)
    quadN(grey, a[1], b[1], b[2], a[2], o0, o1)
    quadN(grey, a[3], b[3], b[2], a[2], UP3)
    quadN(grey, a[0], b[0], b[3], a[3], [-o0[0], -o0[1], 0], [-o1[0], -o1[1], 0])
    if (k % 2) continue
    const u: V3 = [-o0[1], o0[0], 0], arm = (r: number, z: number, h: number): V3[] => [add(at(t0, r, z), u, -0.2), add(at(t0, r, z), u, 0.2), add(at(t0, r, z + h), u, 0.2), add(at(t0, r, z + h), u, -0.2)]
    boxUV(grey, at(t0, 145.2, 0), u, o0, 0.28, 0.28, ZP - 0.2, 17.85, false)
    bar4(grey, arm(145.3, 15.6, 0.6), arm(149.6, 17.9, 0.4), false)
    // screens between the posts, every fourth bay an open gate
    if ((k / 2) % 4 !== 3) { const tm = t0 + TAU / NP, om: V3 = [Math.cos(tm), Math.sin(tm), 0]; boxUV(grey, at(tm, 145.0, 0), [-om[1], om[0], 0], om, 3.4, 0.1, ZP - 0.1, 16.1) }
  }

  // Night: the panels are washed from the podium, strongest low down (k4).
  const flood = (p: V3, n: V3) => {
    const q = Math.hypot(p[0], p[1]) / SHELL(Math.atan2(p[1], p[0]))
    return p[2] >= ZP && p[2] < ZR - 0.4 && q > 0.925 && q < 1.004 && n[2] < 0.97 ? 0.85 - (0.5 * (p[2] - ZP)) / (ZR - ZP) : 0
  }
  return [
    { part: red, material: { ...finish('fnb-panel-red', 0xc05844), floodlight: flood } },
    { part: brown, material: { ...finish('fnb-panel-brown', 0xa67a63), floodlight: flood } },
    { part: sand, material: { ...finish('fnb-sand', 0xdfd0b0), floodlight: flood } },
    { part: win, material: { ...PALETTE.window, color: 0x556673 } },
    { part: grey, material: { ...finish('fnb-grey', 0x62676c) } },
    { part: seats, material: { ...finish('fnb-seats', 0xd26f38) } },
  ] as Slot[]
}

if (import.meta.main) {
  await writeModel(`${ID}.glb`, NAME, build(), { anchor: ANCHOR, bearing: BEARING }, 6500, 250_000)
  await writeModel(`${ID}.detail.glb`, NAME, buildDetail(), { anchor: ANCHOR, bearing: BEARING }, 40_000, 1_500_000)
}
