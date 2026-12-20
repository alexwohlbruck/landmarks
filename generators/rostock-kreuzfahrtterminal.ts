/**
 * Warnemünde Cruise Center (Kreuzfahrt-Terminal Warnemünde), Am Passagierkai,
 * Rostock-Warnemünde: original procedural geometry, CC0-1.0, no textures.
 *   bun generators/rostock-kreuzfahrtterminal.ts
 *
 * Writes two levels of detail in the same frame:
 * - models/rostock-kreuzfahrtterminal.glb, the low model;
 * - models/rostock-kreuzfahrtterminal.detail.glb: the curtain walls'
 *   mullions and transoms, the struts as round posts with foot plates, the
 *   skylights' glazed tops, the doors in the end frames and in the land
 *   wall, the land wall's gutter line.
 *
 * Frame: x toward compass 70.9 degrees (across the hall, toward the
 * Seekanal), y toward compass 340.9 (along the quay, toward the sea), z up,
 * metres; placed with bearing 340.9. Anchor lng 12.093665, lat 54.175456,
 * the centroid of OSM way/34314460.
 *
 * One building: the passenger terminal of 2005 on the Passagierkai, a long
 * hall under one white roof that sweeps up from a low land side to a high,
 * flat edge over the canal. The 2019/20 terminal at berths P7/P8, about
 * 100 m south (OSM way/781375108 with its roof part way/760728075 and parts
 * way/760728070-74, and way/799480721 with way/702277759), stands apart;
 * no licensed photo of it was found, so it is not modelled here. Ships,
 * quay, gangway towers and car parks are not modelled.
 *
 * Identity, in order: the roof's long convex sweep, about 7 m over the land
 * side rising to 13.7 m over the canal, its edge a light grey band; the
 * glazed canal side under the roof's edge with its row of raking struts;
 * the white "bow" frames at both ends of the land-side strip, round a dark
 * recessed entrance; the land wall flaring outward as it rises, with its
 * red door reveals and the blue "WARNEMÜNDE CRUISE CENTER" letters near
 * the north end.
 *
 * Evidence
 *  - OSM (© OpenStreetMap contributors, ODbL): way/34314460 (building=
 *    transportation, name Kreuzfahrtterminal, height 14.70 m, wikidata
 *    Q126723322, "Kreuzfahrt-Terminal Warnemünde"). Its roof tags
 *    (gambrel, roof:height 1) are wrong: the roof is one convex sweep. The
 *    outline's land-side strip (8 m wide) runs 4.5-4.7 m past both ends:
 *    the end frames.
 *  - Surface model and bare earth, 1 m, © GeoBasis-DE/M-V 2024 (DOM1, WCS
 *    https://www.geodaten-mv.de/dienste/dom_wcs; DGM, WCS
 *    https://www.geodaten-mv.de/dienste/dgm_wcs): every height and the
 *    roof's plan. Read in a frame turned to grid bearing 343.2, because
 *    the grid is UTM 33N, whose grid north lies 2.36 degrees west of true
 *    north here; the true bearing is 343.2 - 2.36 = 340.9, which agrees
 *    with the OSM outline's 341.1. z = 0 is 1.7 m a.s.l., the lowest bare
 *    earth under the outline (the quay; the canal is at 0).
 *  - Orthophoto, © GeoBasis-DE/M-V 2024 (DOP 20 cm, WMS
 *    https://www.geodaten-mv.de/dienste/adv_dop): the plan, the white roof,
 *    its two rows of skylights (7 at x = 5.6, 9 at x = -15.2, 10 m apart).
 *  - Photos (Wikimedia Commons, licences checked with the Commons API,
 *    extmetadata LicenseShortName):
 *    Mark König, "Warnemünde Cruise Center.jpg", 2016, CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Warnem%C3%BCnde_Cruise_Center.jpg
 *      (from a boat in the canal, south-east, eye about 10 m up: the roof's
 *      sweep and its south end, the soffit, the glazed canal side, the
 *      raking struts, the south frame);
 *    Bahnfrend, "Warnemünde Cruise Center, 2019 (01).jpg", CC BY-SA 4.0,
 *      https://commons.wikimedia.org/wiki/File:Warnem%C3%BCnde_Cruise_Center,_2019_(01).jpg
 *      (the north end from the land side: the frame and its dark recess
 *      with doors and a window band, the flared land wall, the red door
 *      reveals, the sign, the grey roof end over the canal side);
 *    Stevy76, "Rostock-Warnemuende Rostock Port.jpg", 2007, CC BY 2.5,
 *      https://commons.wikimedia.org/wiki/File:Rostock-Warnemuende_Rostock_Port.jpg
 *      (the south end from the land side: the frame, the flare, red doors,
 *      the roof's south end and two raking posts under it);
 *    Federal Waterways Engineering and Research Institute, "Rostock Ostsee
 *      (49833071246).jpg", 2019, CC BY 4.0,
 *      https://commons.wikimedia.org/wiki/File:Rostock_Ostsee_(49833071246).jpg
 *      (aerial from the south-west: the white roof by the ships).
 *  - Published: de.wikipedia.org/wiki/Hafen_Rostock (the Warnemünde Cruise
 *    Center opened in 2005; a further terminal building at P7/P8 in
 *    2019/2020).
 *  - No look-only sources. No commercial imagery.
 *
 * Numbers (z over the quay):
 *  - measured (surface model): the roof, z = 13.7 - 0.00445 (18 - x)^2 for
 *    x < 18 and 13.7 beyond (fitted to the median of 41 sections, within
 *    0.07 m); its land edge at x = -21.3 (6.8 m), its canal edge at
 *    x = 19.6; the main roof from y = -45.6 to 46.4; the land-side strip
 *    (x -21.3 to -11.5) to y = -49.4 and 50.3;
 *  - between OSM and the photos: the land wall's foot at x = -18.3 (OSM's
 *    outline is at -18.6; the wall flares 3.0 m outward as it rises);
 *  - estimated from the photos: the roof's edge band, white and 1.5 m
 *    deep at the ends, charcoal and 0.8 m over the canal; the canal glass
 *    2 m behind the roof's edge; the end glass 3.5 m behind the roof's
 *    ends under a dark soffit that falls 1.6 m toward it; 12 struts, 7 m
 *    apart, leaning 5 m north; the frames' legs 1.8-1.9 m and top 1.6 m
 *    wide round a recess 1.4 m deep with a window band at 4.6-6.2 m, the
 *    strip's east face leaning 1.5 m west as it rises; the door reveals
 *    2.6 by 3.0 m; the sign's letters 0.7 m high at 2.6-4.2 m; the two
 *    posts under each roof end (one upright, one raking toward the canal);
 *    the skylights' curbs 0.4 m. The 1 m surface model does not see the
 *    struts, the posts, the curbs or the glass setbacks.
 *
 * Doubts: the struts' count and lean, the posts under the roof's ends and
 * the glass setbacks are read from photos taken at an angle. The north
 * end's canal corner is drawn like the south one; a mobile gangway tower
 * stands there in 2019 and is left out. The door reveals' count along the
 * land wall is estimated (the 2019 photo shows arched heads at the north,
 * the 2007 one square heads at the south; all are drawn square). The 2007
 * "ROSTOCK PORT" sign at the south end is not drawn (no recent photo). No
 * night photo: the glass glows, the sign is unlit.
 */
import { Part, type V3, cross, sub } from './mesh'
import { PALETTE, finish } from './palette'
import { saveLods } from './rostock-rathaus'
import { Pen, strokes, type Pt } from './lettering'

type Layer = { part: Part; material: { name: string; color: number; roughness?: number } }

// ------------------------------------------------------------------ dimensions
const XW = -21.3 // the land eave (top of the flare)
const XF = -18.3 // the land wall's foot
const XP = -11.5 // the east side of the land-side strip (the frames)
const XG = 17.6 // the canal glass
const XE = 19.6 // the roof's canal edge
const YS = -45.6, YN = 46.4 // the main roof's ends
const YSG = YS + 3.5, YNG = YN - 3.5 // the end glass, deep under the roof's ends
const YPS = -49.4, YPN = 50.3 // the land-side strip's ends (the frames' faces)
const FAS = 1.5 // the roof's edge band at the ends (white)
const FASE = 0.8 // the canal-side edge band (dark)
const SOF = 1.6 // how far the ends' soffit falls from the edge band to the glass
const roofZ = (x: number) => (x < 18 ? 13.7 - 0.00445 * (18 - x) ** 2 : 13.7)
const roofDZ = (x: number) => (x < 18 ? 2 * 0.00445 * (18 - x) : 0)
const ZW = roofZ(XW) // 6.83
/** The land wall's x at height z: vertical at the foot, leaning out to the eave. */
const flareX = (z: number) => XF + (XW - XF) * (z / ZW) ** 2
const flareDX = (z: number) => (2 * (XW - XF) * z) / ZW ** 2
/** The land-side strip's east face: 1.5 m further east at its foot than at the roof (photos: the frames' east legs lean in as they rise). */
const XPF = -10.0
const prowX = (z: number) => XPF + (XP - XPF) * (z / roofZ(XP)) ** 2
const prowDX = (z: number) => (2 * (XP - XPF) * z) / roofZ(XP) ** 2

const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
const norm = (a: V3): V3 => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l] }

/** A planar polygon fanned from its first point, wound to face n. */
function fan(p: Part, pts: V3[], n: V3) {
  const g = cross(sub(pts[1], pts[0]), sub(pts[2], pts[0]))
  const flip = dot(g, n) < 0
  for (let i = 1; i < pts.length - 1; i++) flip ? p.tri(pts[0], pts[i + 1], pts[i]) : p.tri(pts[0], pts[i], pts[i + 1])
}
/** A quad wound to face n. */
const quad = (p: Part, a: V3, b: V3, c: V3, d: V3, n: V3) => fan(p, [a, b, c, d], n)
/** A smooth-shaded quad with per-corner normals. */
function squad(p: Part, a: V3, b: V3, c: V3, d: V3, na: V3, nb: V3, nc: V3, nd: V3) {
  p.tri(a, b, c, [0, 0], [0, 0], [0, 0], [na, nb, nc])
  p.tri(a, c, d, [0, 0], [0, 0], [0, 0], [na, nc, nd])
}
/** An axis-aligned box. */
function box(p: Part, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, top: Part | null = p) {
  quad(p, [x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [0, -1, 0])
  quad(p, [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1], [0, 1, 0])
  quad(p, [x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1], [-1, 0, 0])
  quad(p, [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], [1, 0, 0])
  if (top) quad(top, [x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], [0, 0, 1])
}
/** A post of n sides and radius r from a (foot) to b (head). */
function post(p: Part, a: V3, b: V3, r: number, n: number) {
  const d = norm(sub(b, a))
  const u = norm(cross(d, Math.abs(d[2]) > 0.9 ? [1, 0, 0] : [0, 0, 1]))
  const v = cross(d, u)
  const ring = (c: V3) => Array.from({ length: n }, (_, i) => {
    const t = (2 * Math.PI * (i + 0.5)) / n
    return [c[0] + r * (Math.cos(t) * u[0] + Math.sin(t) * v[0]), c[1] + r * (Math.cos(t) * u[1] + Math.sin(t) * v[1]), c[2] + r * (Math.cos(t) * u[2] + Math.sin(t) * v[2])] as V3
  })
  // the foot ring lies on the ground (z = a[2]), slid along the post's axis
  const ra = ring(a).map((q) => { const t = (a[2] - q[2]) / d[2]; return [q[0] + d[0] * t, q[1] + d[1] * t, a[2]] as V3 }), rb = ring(b)
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const m: V3 = [(ra[i][0] + ra[j][0]) / 2 - a[0], (ra[i][1] + ra[j][1]) / 2 - a[1], (ra[i][2] + ra[j][2]) / 2 - a[2]]
    if (n > 4) {
      const ni = norm(sub(ra[i], a)), nj = norm(sub(ra[j], a))
      squad(p, ra[i], ra[j], rb[j], rb[i], ni, nj, nj, ni)
    } else quad(p, ra[i], ra[j], rb[j], rb[i], m)
  }
}

// x samples across the roof: denser on the land side, where it curves most
const XS = [XW, -18.5, -15.5, XP, -7, -2, 3, 8, 13, 18, XG, XE]

// ------------------------------------------------------------------ the sign's letters
// A bold condensed sans, traced from Bahnfrend's 2019 photo: centre-lines in
// cap heights (1), each letter's advance in `w`.
const SW = 0.2 // stroke, in cap heights
function glyph(ch: string, seg: number): { w: number; pen: Pen } {
  const p = new Pen(), e = SW / 2
  const box = (w: number) => ({ x0: e, x1: w - e, y0: e, y1: 1 - e, xm: w / 2 })
  switch (ch) {
    case 'W': { const w = 0.86, b = box(w); p.moveTo([b.x0, b.y1]).lineTo([w * 0.28, b.y0]).lineTo([b.xm, 0.7]).lineTo([w * 0.72, b.y0]).lineTo([b.x1, b.y1]); return { w, pen: p } }
    case 'M': { const w = 0.72, b = box(w); p.moveTo([b.x0, b.y0]).lineTo([b.x0, b.y1]).lineTo([b.xm, 0.32]).lineTo([b.x1, b.y1]).lineTo([b.x1, b.y0]); return { w, pen: p } }
    case 'A': { const w = 0.6, b = box(w); p.moveTo([b.x0, b.y0]).lineTo([b.xm, b.y1]).lineTo([b.x1, b.y0]); p.moveTo([w * 0.24, 0.32]).lineTo([w * 0.76, 0.32]); return { w, pen: p } }
    case 'N': { const w = 0.56, b = box(w); p.moveTo([b.x0, b.y0]).lineTo([b.x0, b.y1]).lineTo([b.x1, b.y0]).lineTo([b.x1, b.y1]); return { w, pen: p } }
    case 'E': { const w = 0.46, b = box(w); p.moveTo([b.x1, b.y1]).lineTo([b.x0, b.y1]).lineTo([b.x0, b.y0]).lineTo([b.x1, b.y0]); p.moveTo([b.x0, 0.5]).lineTo([b.x1 - 0.04, 0.5]); return { w, pen: p } }
    case 'R': { const w = 0.54, b = box(w); p.moveTo([b.x0, b.y0]).lineTo([b.x0, b.y1]).lineTo([b.x1 - 0.16, b.y1]).arc([b.x1 - 0.16, 0.71], -Math.PI, seg).lineTo([b.x0, 0.47]); p.moveTo([b.x1 - 0.2, 0.47]).lineTo([b.x1, b.y0]); return { w, pen: p } }
    case 'D': { const w = 0.56, b = box(w); p.moveTo([b.x0, b.y0]).lineTo([b.x0, b.y1]).lineTo([b.x1 - 0.2, b.y1]).cubicTo([b.x1 + 0.02, b.y1], [b.x1 + 0.02, b.y0], [b.x1 - 0.2, b.y0], seg).lineTo([b.x0, b.y0]); return { w, pen: p } }
    case 'U': case 'Ü': {
      const w = 0.56, b = box(w), r = (b.x1 - b.x0) / 2
      p.moveTo([b.x0, b.y1]).lineTo([b.x0, b.y0 + r]).arc([b.xm, b.y0 + r], Math.PI, seg).lineTo([b.x1, b.y1])
      if (ch === 'Ü') { p.moveTo([b.xm - 0.15, 1.13]).lineTo([b.xm - 0.15, 1.25]); p.moveTo([b.xm + 0.15, 1.13]).lineTo([b.xm + 0.15, 1.25]) }
      return { w, pen: p }
    }
    case 'C': { const w = 0.54, b = box(w); p.moveTo([b.x1, 0.78]).cubicTo([b.x1 - 0.06, b.y1 + 0.03], [b.x0, b.y1 + 0.03], [b.x0, 0.62], seg).lineTo([b.x0, 0.38]).cubicTo([b.x0, b.y0 - 0.03], [b.x1 - 0.06, b.y0 - 0.03], [b.x1, 0.22], seg); return { w, pen: p } }
    case 'S': { const w = 0.52, b = box(w); p.moveTo([b.x1, 0.8]).cubicTo([b.x1 - 0.05, b.y1 + 0.02], [b.x0, b.y1 + 0.02], [b.x0, 0.74], seg).cubicTo([b.x0, 0.52], [b.x1, 0.52], [b.x1, 0.27], seg).cubicTo([b.x1, b.y0 - 0.02], [b.x0 + 0.05, b.y0 - 0.02], [b.x0, 0.2], seg); return { w, pen: p } }
    case 'I': { const w = 0.24, b = box(w); p.moveTo([b.xm, b.y0]).lineTo([b.xm, b.y1]); return { w, pen: p } }
    case 'T': { const w = 0.5, b = box(w); p.moveTo([b.x0 - e, b.y1]).lineTo([b.x1 + e, b.y1]); p.moveTo([b.xm, b.y1]).lineTo([b.xm, b.y0]); return { w, pen: p } }
    case ' ': return { w: 0.3, pen: p }
  }
  throw new Error(`no glyph ${ch}`)
}
function line(text: string, seg: number): { pen: Pen; w: number } {
  const pen = new Pen(), gap = 0.07
  let u = 0
  for (const ch of text) {
    const g = glyph(ch, seg)
    pen.add(g.pen, u, 0)
    u += g.w + gap
  }
  return { pen, w: u - gap }
}

// ------------------------------------------------------------------ the model
function build(detail: boolean): Layer[] {
  const white = new Part(), roof = new Part(), win = new Part(), dark = new Part(), blue = new Part(), red = new Part()

  // ---------------------------------------------------------------- the roof's top: one convex sweep
  for (let i = 0; i < XS.length - 1; i++) {
    const x0 = XS[i], x1 = XS[i + 1]
    const prow = x1 <= XP
    const y0 = prow ? YPS : YS, y1 = prow ? YPN : YN
    const n0 = norm([-roofDZ(x0), 0, 1]), n1 = norm([-roofDZ(x1), 0, 1])
    squad(roof, [x0, y0, roofZ(x0)], [x1, y0, roofZ(x1)], [x1, y1, roofZ(x1)], [x0, y1, roofZ(x0)], n0, n1, n1, n0)
  }

  // ---------------------------------------------------------------- the roof's edge band: canal side and the two ends
  const zE = roofZ(XE)
  quad(dark, [XE, YS, zE - FASE], [XE, YN, zE - FASE], [XE, YN, zE], [XE, YS, zE], [1, 0, 0])
  const endXs = XS.filter((x) => x >= XP)
  for (const [y, s] of [[YS, -1], [YN, 1]] as [number, number][]) {
    for (let i = 0; i < endXs.length - 1; i++) {
      const a = endXs[i], b = endXs[i + 1]
      quad(white, [a, y, roofZ(a) - FAS], [b, y, roofZ(b) - FAS], [b, y, roofZ(b)], [a, y, roofZ(a)], [0, s, 0])
    }
  }
  // the soffit under the canal-side overhang (0.8 m band) and under the ends' deeper overhangs (1.5 m band), dark
  const zC = zE - FASE
  quad(dark, [XG, YSG, zC], [XE, YSG, zC], [XE, YNG, zC], [XG, YNG, zC], [0, 0, -1])
  {
    for (const [ya, yb, s] of [[YS, YSG, 1], [YNG, YN, -1]] as [number, number, number][]) {
      for (let i = 0; i < endXs.length - 1; i++) {
        const a = endXs[i], b = endXs[i + 1]
        const da = s > 0 ? 0 : SOF, db = s > 0 ? SOF : 0 // the soffit falls toward the glass
        quad(dark, [a, ya, roofZ(a) - FAS - da], [b, ya, roofZ(b) - FAS - da], [b, yb, roofZ(b) - FAS - db], [a, yb, roofZ(a) - FAS - db], [0, 0, -1])
      }
      // the step from the ends' soffit up to the canal-side soffit, and the canal band's foot over the ends
      const yc = s > 0 ? yb : ya
      quad(dark, [XG, yc, zE - FAS - SOF], [XE, yc, zE - FAS - SOF], [XE, yc, zC], [XG, yc, zC], [0, s, 0])
      const yo = s > 0 ? ya : yb // the edge band's end
      fan(dark, [[XE, yo, zE - FAS], [XE, yc, zE - FAS - SOF], [XE, yc, zC], [XE, yo, zC]], [1, 0, 0])
    }
  }

  // ---------------------------------------------------------------- the glass: canal side and the two ends
  const zg = (x: number) => roofZ(x) - FAS - SOF
  quad(win, [XG, YSG, 0], [XG, YNG, 0], [XG, YNG, zC], [XG, YSG, zC], [1, 0, 0])
  {
    const exs = endXs.filter((x) => x <= XG)
    for (const [y, s] of [[YSG, -1], [YNG, 1]] as [number, number][]) {
      for (let i = 0; i < exs.length - 1; i++) {
        const a = exs[i], b = exs[i + 1]
        quad(win, [a, y, 0], [b, y, 0], [b, y, zg(b)], [a, y, zg(a)], [0, s, 0])
      }
    }
  }
  if (detail) {
    // mullions every 2.6 m and two transoms, flush light grey bars
    const mw = 0.07, out = 0.06
    for (let y = YSG + 2.6; y < YNG - 0.5; y += 2.6) quad(roof, [XG + out, y - mw, 0], [XG + out, y + mw, 0], [XG + out, y + mw, zC], [XG + out, y - mw, zC], [1, 0, 0])
    for (const z of [3.2, 7.4]) quad(roof, [XG + out, YSG - out, z - mw], [XG + out, YNG + out, z - mw], [XG + out, YNG + out, z + mw], [XG + out, YSG - out, z + mw], [1, 0, 0]) // meets the ends' transoms at the corners
    for (const [y, s] of [[YSG, -1], [YNG, 1]] as [number, number][]) {
      const yo = y + s * out
      for (let x = XP + 2.6; x < XG - 0.5; x += 2.6) quad(roof, [x - mw, yo, 0], [x + mw, yo, 0], [x + mw, yo, zg(x)], [x - mw, yo, zg(x)], [0, s, 0])
      for (const z of [3.2, 7.4]) quad(roof, [XP, yo, z - mw], [XG + out, yo, z - mw], [XG + out, yo, z + mw], [XP, yo, z + mw], [0, s, 0])
    }
  }

  // ---------------------------------------------------------------- the land wall, flaring out as it rises
  {
    const zs = [0, 1.5, 2.9, 4.1, 5.1, 6.0, ZW]
    for (let k = 0; k < zs.length - 1; k++) {
      const za = zs[k], zb = zs[k + 1]
      const na = norm([-1, 0, flareDX(za)]), nb = norm([-1, 0, flareDX(zb)])
      squad(white, [flareX(za), YPN, za], [flareX(za), YPS, za], [flareX(zb), YPS, zb], [flareX(zb), YPN, zb], na, na, nb, nb)
    }
    if (detail) {
      // the gutter line at the eave
      const g0 = ZW - 0.35
      quad(dark, [flareX(g0) - 0.04, YPN, g0], [flareX(g0) - 0.04, YPS, g0], [XW - 0.04, YPS, ZW], [XW - 0.04, YPN, ZW], [-1, 0, -0.3])
      // its top, back to the roof's edge (from above its back showed beyond the roof)
      quad(dark, [XW - 0.04, YPN, ZW], [XW - 0.04, YPS, ZW], [XW, YPS, ZW], [XW, YPN, ZW], [0, 0, 1])
    }
  }

  // ---------------------------------------------------------------- the land-side strip's east face, leaning west as it rises
  const ZP = roofZ(XP)
  {
    const zs = [0, ZP * 0.5, ZP * 0.8, ZP]
    for (const [ya, yb] of [[YNG, YPN], [YPS, YSG]]) {
      for (let k = 0; k < zs.length - 1; k++) {
        const za = zs[k], zb = zs[k + 1]
        const na = norm([1, 0, -prowDX(za)]), nb = norm([1, 0, -prowDX(zb)])
        squad(white, [prowX(za), ya, za], [prowX(za), yb, za], [prowX(zb), yb, zb], [prowX(zb), ya, zb], na, na, nb, nb)
      }
    }
  }

  // ---------------------------------------------------------------- the end frames: a white bow round a dark recess
  for (const [yf, s] of [[YPN, 1], [YPS, -1]] as [number, number][]) {
    const RD = 1.4, yr = yf - s * RD
    // outer path: up the flare, along the roof, down the leaning east side; the inner path the same, inset
    const LW = 1.9, LE = 1.8, LT = 1.6 // the west leg (at its foot), the east leg, the top band
    const nW = 6, nT = 4, nE = 3
    const outer: [number, number][] = [], inner: [number, number][] = []
    const zTopIn = (x: number) => roofZ(x) - LT
    const wIn = (z: number) => flareX(z) + LW - 0.5 * (z / ZW) // the west leg narrows a little upward
    const eIn = (z: number) => prowX(z) - LE
    const meet = (f: (z: number) => number) => { for (let z = 0; z < 12; z += 0.01) if (z >= zTopIn(f(z))) return z; return 0 }
    const zWi = meet(wIn), zEi = meet(eIn)
    for (let k = 0; k <= nW; k++) {
      const z = (ZW * k) / nW, zi = (zWi * k) / nW
      outer.push([flareX(z), z]); inner.push([wIn(zi), zi])
    }
    for (let k = 1; k < nT; k++) {
      const x = XW + ((XP - XW) * k) / nT, xi = wIn(zWi) + ((eIn(zEi) - wIn(zWi)) * k) / nT
      outer.push([x, roofZ(x)]); inner.push([xi, zTopIn(xi)])
    }
    for (let k = 0; k <= nE; k++) {
      const z = ZP * (1 - k / nE), zi = zEi * (1 - k / nE)
      outer.push([prowX(z), z]); inner.push([eIn(zi), zi])
    }
    const P = (q: [number, number], y: number): V3 => [q[0], y, q[1]]
    for (let k = 0; k < outer.length - 1; k++) quad(white, P(outer[k], yf), P(outer[k + 1], yf), P(inner[k + 1], yf), P(inner[k], yf), [0, s, 0])
    // the jambs, from the frame's face back to the recess
    for (let k = 0; k < inner.length - 1; k++) {
      const a = inner[k], b = inner[k + 1]
      const t: [number, number] = [b[0] - a[0], b[1] - a[1]]
      const n: V3 = [t[1], 0, -t[0]] // inward of the path (toward the opening's middle)
      quad(white, P(a, yf), P(b, yf), P(b, yr), P(a, yr), n)
    }
    // the recess: dark, fanned from its bottom east corner
    fan(dark, [P(inner[inner.length - 1], yr), ...inner.slice(0, -1).map((q) => P(q, yr))], [0, s, 0])
    // its window band and, in the detail model, its doors
    const wz0 = 4.6, wz1 = 6.2
    const yw = yr + s * 0.06
    fan(win, [[wIn(wz0) + 0.3, yw, wz0], [eIn(wz0) - 0.3, yw, wz0], [eIn(wz1) - 0.3, yw, wz1], [wIn(wz1) + 0.3, yw, wz1]], [0, s, 0])
    if (detail) {
      const yd = yr + s * 0.12
      const xa = wIn(wz0) + 0.3, xb = eIn(wz0) - 0.3
      for (let k = 1; k < 3; k++) { const xm = xa + ((xb - xa) * k) / 3; quad(roof, [xm - 0.05, yd, wz0], [xm + 0.05, yd, wz0], [xm + 0.05, yd, wz1], [xm - 0.05, yd, wz1], [0, s, 0]) }
      // the double doors' frame and their meeting stile
      const dx0 = -16.0, dx1 = -13.6, dz = 3.2
      for (const [a, b, c, d] of [[dx0 - 0.08, dx0, 0, dz], [dx1, dx1 + 0.08, 0, dz], [dx0, dx1, dz, dz + 0.08], [(dx0 + dx1) / 2 - 0.03, (dx0 + dx1) / 2 + 0.03, 0, dz]])
        quad(roof, [a, yd, c], [b, yd, c], [b, yd, d], [a, yd, d], [0, s, 0])
      // the dark coping along the frame's top
      for (let k = nW; k < nW + nT; k++) {
        const p = outer[k], q = outer[k + 1]
        // a strip 6 cm proud of the frame, closed above, below and at both ends
        const yc = yf + s * 0.06, dn = (v: [number, number]): [number, number] => [v[0], v[1] - 0.25]
        quad(dark, P(dn(p), yc), P(dn(q), yc), P(q, yc), P(p, yc), [0, s, 0])
        quad(dark, P(p, yc), P(q, yc), P(q, yf), P(p, yf), [0, 0, 1])
        quad(dark, P(dn(p), yc), P(dn(q), yc), P(dn(q), yf), P(dn(p), yf), [0, 0, -1])
        if (k === nW) quad(dark, P(p, yc), P(dn(p), yc), P(dn(p), yf), P(p, yf), [-1, 0, 0])
        if (k === nW + nT - 1) quad(dark, P(q, yc), P(dn(q), yc), P(dn(q), yf), P(q, yf), [1, 0, 0])
      }
    }
  }

  // ---------------------------------------------------------------- the land wall's doors: red reveals, dark doors
  for (const yc of [-38, -27, -16, -5, 5, 16, 27, 36]) {
    const hw = 1.3, h = 3.0, out = 0.06
    const zs = [0, h / 2, h]
    for (let k = 0; k < zs.length - 1; k++) {
      const za = zs[k], zb = zs[k + 1]
      quad(red, [flareX(za) - out, yc + hw, za], [flareX(za) - out, yc - hw, za], [flareX(zb) - out, yc - hw, zb], [flareX(zb) - out, yc + hw, zb], [-1, 0, 0])
    }
    const dw = 0.75, dh = 2.5
    quad(dark, [flareX(0) - 2 * out, yc + dw, 0], [flareX(0) - 2 * out, yc - dw, 0], [flareX(dh) - 2 * out, yc - dw, dh], [flareX(dh) - 2 * out, yc + dw, dh], [-1, 0, 0])
    if (detail) quad(red, [flareX(0) - 3 * out, yc + 0.03, 0], [flareX(0) - 3 * out, yc - 0.03, 0], [flareX(dh) - 3 * out, yc - 0.03, dh], [flareX(dh) - 3 * out, yc + 0.03, dh], [-1, 0, 0])
  }

  // ---------------------------------------------------------------- the sign on the land wall, near the north end
  {
    const seg = detail ? 6 : 3, cap = 0.7, gapL = 0.22, zb = 2.55
    const top = line('WARNEMÜNDE', seg), bot = line('CRUISE CENTER', seg)
    const u0 = 0, y0 = 44.2 // the sign's left (north) edge, seen from the land
    const plane = (z: number) => flareX(z) - 0.1
    const place = (v0: number) => (u: number, v: number, w: number): V3 => {
      const z = zb + v0 + v * cap
      return [plane(z) - w, y0 - (u0 + u) * cap, z]
    }
    strokes(blue, top.pen.paths, { width: SW, depth: 0.16, place: place(cap + gapL) })
    strokes(blue, bot.pen.paths, { width: SW, depth: 0.16, place: place(0) })
  }

  // ---------------------------------------------------------------- the struts along the canal side, and the posts under the roof's ends
  {
    const r = detail ? 0.22 : 0.28, n = detail ? 8 : 4
    for (let k = 0; k < 12; k++) {
      const y = -41.5 + 7 * k
      post(white, [XG + 1.0, y, 0], [XE - 0.4, y + 5, zC], r, n)
      if (detail) box(white, XG + 0.6, XG + 1.4, y - 0.4, y + 0.4, 0, 0.15)
    }
    // two raking posts under each end's overhang, a vertical one and one raking toward the canal (König 2016, Stevy76 2007)
    for (const [y, s] of [[YS, -1], [YN, 1]] as [number, number][]) {
      for (const [x0, x1] of [[6.0, 6.0], [6.4, 10.0]]) post(white, [x0, y - s * 0.6, 0], [x1, y - s * 0.6, roofZ(x1) - FAS - (SOF * 0.6) / (YSG - YS)], r, n)
    }
  }

  // ---------------------------------------------------------------- skylights (orthophoto)
  {
    const rows: [number, number, number, number[]][] = [
      [5.6, 1.4, 0.9, [-29.4, -19.4, -9.2, 0.9, 10.8, 20.6, 30.6]],
      [-15.2, 0.9, 0.7, [-39.5, -29.4, -19.2, -9.2, 0.9, 10.9, 20.7, 30.5, 40.3]],
    ]
    for (const [x, hx, hy, ys] of rows) for (const y of ys) {
      // a low curb whose top follows the roof's slope, 0.4 m over it; in the detail model a glazed top in a white rim
      const H = 0.4, xa = x - hx, xb = x + hx
      const za = roofZ(xa), zb = roofZ(xb), ta = za + H, tb = zb + H
      quad(white, [xa, y - hy, za - 0.1], [xb, y - hy, zb - 0.1], [xb, y - hy, tb], [xa, y - hy, ta], [0, -1, 0])
      quad(white, [xa, y + hy, za - 0.1], [xb, y + hy, zb - 0.1], [xb, y + hy, tb], [xa, y + hy, ta], [0, 1, 0])
      quad(white, [xa, y - hy, za - 0.1], [xa, y + hy, za - 0.1], [xa, y + hy, ta], [xa, y - hy, ta], [-1, 0, 0])
      quad(white, [xb, y - hy, zb - 0.1], [xb, y + hy, zb - 0.1], [xb, y + hy, tb], [xb, y - hy, tb], [1, 0, 0])
      const up = norm([-roofDZ(x), 0, 1])
      if (!detail) quad(white, [xa, y - hy, ta], [xb, y - hy, tb], [xb, y + hy, tb], [xa, y + hy, ta], up)
      else {
        const r = 0.15, T = (xx: number) => roofZ(xx) + H
        const xi0 = xa + r, xi1 = xb - r
        quad(white, [xa, y - hy, ta], [xb, y - hy, tb], [xb, y - hy + r, tb], [xa, y - hy + r, ta], up)
        quad(white, [xa, y + hy - r, ta], [xb, y + hy - r, tb], [xb, y + hy, tb], [xa, y + hy, ta], up)
        quad(white, [xa, y - hy + r, ta], [xi0, y - hy + r, T(xi0)], [xi0, y + hy - r, T(xi0)], [xa, y + hy - r, ta], up)
        quad(white, [xi1, y - hy + r, T(xi1)], [xb, y - hy + r, tb], [xb, y + hy - r, tb], [xi1, y + hy - r, T(xi1)], up)
        quad(dark, [xi0, y - hy + r, T(xi0) - 0.02], [xi1, y - hy + r, T(xi1) - 0.02], [xi1, y + hy - r, T(xi1) - 0.02], [xi0, y + hy - r, T(xi0) - 0.02], up)
        // the rim's inner edges down to the glass, closing the 2 cm step
        const yi0 = y - hy + r, yi1 = y + hy - r, d = 0.02
        quad(white, [xi0, yi0, T(xi0) - d], [xi1, yi0, T(xi1) - d], [xi1, yi0, T(xi1)], [xi0, yi0, T(xi0)], [0, 1, 0])
        quad(white, [xi0, yi1, T(xi0) - d], [xi1, yi1, T(xi1) - d], [xi1, yi1, T(xi1)], [xi0, yi1, T(xi0)], [0, -1, 0])
        quad(white, [xi0, yi0, T(xi0) - d], [xi0, yi1, T(xi0) - d], [xi0, yi1, T(xi0)], [xi0, yi0, T(xi0)], [1, 0, 0])
        quad(white, [xi1, yi0, T(xi1) - d], [xi1, yi1, T(xi1) - d], [xi1, yi1, T(xi1)], [xi1, yi0, T(xi1)], [-1, 0, 0])
      }
    }
  }

  return [
    { part: white, material: finish('terminal-white', 0xf1efea) },
    { part: roof, material: finish('terminal-roof', 0xdadddf) },
    { part: win, material: { ...PALETTE.window, color: 0x86a6b8 } },
    { part: dark, material: finish('terminal-charcoal', 0x4d535b) },
    { part: blue, material: finish('terminal-sign-blue', 0x3b5fa8) },
    { part: red, material: finish('terminal-red', 0xb4483f) },
  ]
}

await saveLods('rostock-kreuzfahrtterminal', 'Warnemünde Cruise Center', build(false), build(true), {
  frame: 'x toward compass 70.9, y toward compass 340.9, z up; metres; bearing 340.9; origin on the ground at the anchor',
  anchor: [54.175456, 12.093665],
  bearing: 340.9,
})
