/**
 * Ponte Octávio Frias de Oliveira, the Ponte Estaiada (São Paulo; opened 10
 * May 2008; Enescil Engenharia, architects Valente e Valente / João Valente
 * Filho) — procedural, CC0-1.0.  bun generators/sao-paulo-ponte-estaiada.ts
 *
 * The cable-stayed part of the bridge: the X-shaped concrete mast on the
 * east bank of the Pinheiros, its struts and tie, the two curved stayed
 * decks (edge girders, parapets and soffit; the map draws the road
 * surfaces), the 144 yellow stays, and the piers at the ends of the stayed
 * spans, where the decks run on as the approach viaducts the map draws
 * from the same OSM ways. Writes a low model (every other pair of stays,
 * drawn thick) and a detail model (all 144 stays with their steel guide
 * tubes, the anchorage brackets under the deck edges, the steel rails on
 * the parapets and the street lamps) for zoom 16 up.
 *
 * What makes it the Ponte Estaiada: one tall concrete X, its two arms
 * leaning apart above the crossing with blade-cut tips; two decks that
 * curve away from each other on either side of it, crossing over each
 * other under the X at two levels; the yellow stays fanning from each arm
 * to its deck, interlaced over the river.
 *
 * Frame: x east, y north, z up, metres; bearing 0. Origin at the decks'
 * crossing in plan (OSM way/126052480 x way/96097835), -46.698983,
 * -23.612795, which is where the mast stands (the X sits over the
 * crossover, IABSE 2008).
 *
 * Published (en.wikipedia "Octávio Frias de Oliveira Bridge", citing
 * Berger et al., 17th IABSE Congress 2008, and Ribeiro 2015;
 * pt.wikipedia): mast 138 m high, 76 m wide at its base and 35.4 m at the
 * top; two decks 16 m wide, curved at a constant 275.1 m radius, crossing
 * under the tower at 12 m and 24 m, each carried by a strut between the
 * legs; stayed spans 140 m on the Roberto Marinho side (east) and 150 m on
 * the Marginal side (west), 290 m a deck; each span hangs from the arm
 * leaning away from its deck's centre of curvature by 18 pairs of stays,
 * 144 in all, one stay of each pair on each edge beam (p15 shows the
 * guide tubes outside both railings); the stays are sheathed in yellow
 * polyethylene; the Água Espraiada stream and the bank's service road pass
 * between the legs.
 *
 * OSM: the two stayed carriageways, way/126052480 (to Brooklin, layer 2:
 * the upper deck, A) and way/96097835 (to Santo Amaro, layer 1: the lower
 * deck, B), both bridge:structure=cable-stayed, wikidata Q1075303. No
 * man_made=bridge outline and no building under the footprint, so
 * `replaces` is empty and the map keeps its own parapets and piers along
 * the ways. Circles fitted to the ways within 160 m of the crossing: A
 * about (180.7, 219.8), R 284.5; B about (63.0, -248.9), R 256.8 (the
 * published 275.1 m lies between; residuals 0.9 and 1.3 m). The decks here
 * follow the OSM circles so the girders sit on the map's roadways.
 *
 * Height. z = 0 is the Pinheiros, the lowest ground under the footprint.
 * The map's terrain here is Mapterhorn z12 only (~30 m pixels; z13-15
 * 404), embedded below as GROUND (relative to its 720 m river reading);
 * it puts the east bank at the mast 5.2 m over the river. The mast and the
 * deck levels are measured from that ground: the decks' roadways cross at
 * 5.2 + 12 and 5.2 + 24 m. Away from the mast the roadway levels are
 * ESTIMATED (no lidar in Brazil; OSM has no ele): A falls 4 m and B 1 m to
 * the span ends on gentle vertical curves, as the photos show the decks
 * nearly level. Feet (mast, end piers) stand on GROUND vertex by vertex.
 *
 * Estimated from the photos, scaled to the published dimensions: the
 * legs' centre lines are straight and cross 89 m up (p4, p11, p13 put the
 * crossing at 86-92 m; with the feet's flare the outer widths stay 76 m and
 * 35.4 m); each leg's section is a rounded rectangle with a long groove
 * down both broad faces (p4, p15, p16: every photo shows each face split
 * into two lit planes), about 9 x 10.5 m at the foot of the shaft and 6.8
 * x 3.8 m at the top, swelling into heavy feet about 22 x 18 m at the
 * ground (p12, p16); a block a little wider than the legs at the crossing
 * (p13, p15); the blade-cut tips, 7 m deep; the tie between the arms, a
 * beam arched up in the middle, 111-117 m up (p13); the portal under the
 * lower deck, a deep beam whose underside arches between the feet, and the
 * upper deck's strut haunched into the legs (p12); the stays' anchors on
 * the arms from 98 to 132 m (p4, p13), the two of a pair side by side;
 * the decks' section (a pale fascia 2.6 m deep with a drip, a haunched
 * soffit, 1 m concrete parapets under a steel rail; a bracket under the
 * edge at every stay, p12, p15); street lamps on both parapets every
 * 36 m, staggered (p15); the X's plane at 12.6 deg east of north, square
 * to the bisector of the decks' tangents at the crossing (it straddles the
 * stream, which runs west at y ~ -10).
 *
 * Photos (Wikimedia Commons, all EVIDENCE):
 *  - p0  "Ponte estaiada Octavio Frias - Sao Paulo.jpg", Marcosleal,
 *        CC BY-SA 3.0 (night, from the north-east: lit stays and mast).
 *  - p4  "Ponte Octávio Frias de Oliveira, São Paulo, Brasil.jpg",
 *        ikedaleo, CC0 (aerial from the south-east).
 *  - p5  "Octávio Frias de Oliveira Bridge, 2014.jpg", Wilfredor, CC0
 *        (along the river from the south: the mast edge-on).
 *  - p11 "Octavio Frias de Oliveira Bridge.jpg", Stephen Pace, CC BY 2.0
 *        (from a tower to the north-north-east: both decks and fans).
 *  - p12 "Ponte Octávio Frias de Oliveira.jpg", enioprado, CC BY-SA 3.0
 *        (under the decks: struts, portal arch, deck soffits).
 *  - p13 "X-shaped pylon of the Ponte Octávio Frias de Oliveira under a
 *        stormy sky, São Paulo.jpg", Wilfredor, CC0 (the X face-on, tie).
 *  - p24 "Foto do Dia - Ponte (Estaiada) Octávio Frias de Oliveira.jpg",
 *        Palácio do Planalto, CC BY 2.0 (night, looking east under it).
 *  - ph2 "Estacionamento sob a ponte - panoramio.jpg", RicardoSAPO, CC BY
 *        3.0 (looking west: the X face-on between both decks).
 *  - p7  "Ponte Estaiada Octávio Frias de Oliveira.jpg", Rodrigo Canisella
 *        Fávero, CC BY 2.0 (along the river: the mast edge-on).
 *  - p15 "Ponte Estaiada Octavio Frias de Oliveira.jpg", Halley Pacheco de
 *        Oliveira, CC BY-SA 3.0 (from the deck: the crossing block, the
 *        stays landing on both edges in steel guide tubes, the lamps).
 *  - p16 "Octavio Frias de Oliveira SAO 07 2009 6080.jpg", Mariordo (Mario
 *        Roberto Duran Ortiz), CC BY-SA 3.0 (from the Marginal: the legs'
 *        grooves, the heavy feet).
 *
 * Colours: grey concrete (every daylight photo), pulled to the palette's
 * lightness, the soffit a shade darker; the yellow stays; grey steel tubes,
 * rails and lamp posts. Night: the mast and stays are floodlit
 * (night photos; the lighting changes colour, drawn here as the map's warm
 * floodlight).
 *
 * Rework (detail bar, Dec 2026), measured on q12 ("X-shaped pylon ...",
 * the X face-on from deck A; horizontal ratios at one height don't depend on
 * the camera's tilt): at the tips the arms' centres stand 3.1 arm widths
 * apart (the first build had 2.1), so with the published 35.4 m outer top
 * the arms are about 5 m wide face-on, not 6.8 m, and the top half-span is
 * 15.2 m (crossing 89 m up, was 91); the crossing block is about two legs
 * wide; the tie's top is where the arms stand 1.75 widths apart and its
 * springing where they stand 1.4, so it spans 113-120 m with a round arched
 * soffit, deep at the arms, rather than a thin band at 111-117 m. The low
 * model rounds the legs' corners and samples them and the decks' curves
 * more finely; the stays, brackets, parapets and piers stay in it as bold
 * forms. The detail model adds all 144 stays with guide tubes, rails on
 * posts and the lamps.
 *
 * Doubts: the deck levels away from the mast; the legs' exact sections and
 * groove; the lamp spacing; the terrain under the west piers is z12 and
 * smooths the Marginal's embankments away.
 */
import { Part, type V3 } from './mesh'
import { bead, face, footedLoft, rod } from './bridge-kit'
import { finish, type Swatch } from './palette'
import { writeBoth, steps } from './dal-margaret-hunt-hill-bridge'

// ---- Ground: Mapterhorn z12, metres above the river (720 m) -----------------
/** Rows from y = +250 (north) to -250, columns x = -250..250, every 12.5 m. */
const GROUND: number[][] = [
  [9.1, 9.3, 9.4, 9.4, 8.8, 8.5, 8.3, 8.3, 7.7, 6.8, 5.9, 5.2, 4.2, 3, 1.8, 0.8, 0.2, 0, 0, 0, 0, 0, 0.3, 1, 2.2, 3.9, 5.1, 5.8, 6.1, 6.6, 7.3, 8.1, 9.4, 10.5, 11.3, 11.8, 11.4, 10.5, 9.3, 8.1, 6.5],
  [8.5, 8.5, 8.5, 8.4, 8.1, 8, 8, 8, 7.4, 6.7, 6, 5.3, 4.1, 2.6, 1.2, 0.4, 0, 0, 0, 0, 0, 0, 0.3, 1, 2.2, 4, 5.3, 6.2, 6.5, 7.2, 7.7, 8.1, 9.1, 10.4, 11.6, 12.4, 12.2, 11.3, 9.9, 8.5, 6.8],
  [8.2, 8.1, 8.1, 8.1, 7.7, 7.6, 7.6, 7.6, 7.5, 7.2, 6.7, 6, 4.6, 2.9, 1.2, 0.4, 0, 0, 0, 0, 0, 0, 0.3, 1.2, 2.6, 4.3, 5.6, 6.6, 7.2, 7.7, 7.9, 8, 8.5, 9.7, 11, 12, 12, 11.3, 9.9, 8.5, 7],
  [8.3, 8.1, 8, 8, 7.6, 7.4, 7.3, 7.5, 7.5, 7.4, 7.2, 6.5, 4.9, 3, 1.2, 0.4, 0, 0, 0, 0, 0, 0, 0.5, 1.5, 2.9, 4.9, 6.4, 7.4, 8, 7.8, 7.6, 7.5, 7.6, 8.5, 9.8, 11.1, 11.4, 10.8, 9.4, 7.9, 6.6],
  [8.8, 8.4, 8.2, 8.1, 7.6, 7.3, 7.1, 7.3, 7.5, 7.5, 7.4, 6.7, 5, 3, 1.2, 0.4, 0, 0, 0, 0, 0, 0.1, 0.8, 1.9, 3.4, 5.5, 7.2, 8.3, 8.6, 7.8, 7.1, 6.6, 6.6, 7.4, 8.5, 9.8, 10.3, 9.9, 8.6, 7.3, 6.1],
  [9.5, 9.1, 8.8, 8.4, 7.7, 7.3, 7, 7, 7.3, 7.5, 7.4, 6.7, 5, 3, 1.2, 0.4, 0, 0, 0, 0, 0.1, 0.4, 1.4, 2.7, 4.1, 5.9, 7.7, 9, 9, 7.7, 6.5, 5.5, 5.5, 6.3, 7.4, 8.4, 8.9, 8.7, 7.9, 6.9, 5.8],
  [10.9, 10.6, 10, 9.1, 8.4, 7.9, 7.6, 7.4, 7.7, 7.8, 7.8, 7.1, 5.4, 3.2, 1.2, 0.4, 0, 0, 0, 0, 0.2, 0.8, 1.8, 3.2, 4.8, 6.6, 8.1, 9, 9, 7.7, 6.5, 5.5, 5.2, 5.6, 6.2, 7, 7.4, 7.5, 7.3, 6.7, 5.9],
  [12, 11.7, 10.9, 9.8, 9.1, 8.6, 8.1, 7.6, 7.8, 8, 7.9, 7.2, 5.5, 3.4, 1.2, 0.4, 0, 0, 0, 0, 0.2, 0.9, 2.1, 3.6, 5.3, 7, 8.2, 9, 8.8, 7.7, 6.6, 5.7, 5.3, 5.2, 5.4, 5.7, 5.9, 6.2, 6.6, 6.5, 6],
  [12.9, 12.4, 11.5, 10.5, 9.7, 8.9, 8.2, 7.4, 7.7, 7.8, 7.7, 7, 5.4, 3.3, 1.2, 0.3, 0, 0, 0, 0, 0.2, 0.9, 2.3, 3.9, 5.6, 7.1, 8.2, 8.8, 8.5, 7.5, 6.7, 6, 5.6, 5.2, 4.8, 4.4, 4.3, 4.8, 5.8, 6.2, 6],
  [12.9, 12.6, 11.9, 10.8, 9.5, 8.4, 7.4, 6.7, 6.7, 6.7, 6.7, 6, 4.5, 2.6, 0.8, 0.2, 0, 0, 0, 0, 0.2, 0.9, 2.5, 4.1, 5.6, 7.1, 8, 8.5, 8.1, 7.4, 6.7, 6, 5.6, 5.1, 4.3, 3.3, 3, 3.3, 4.4, 5.3, 5.6],
  [12.7, 12.2, 11.4, 10.3, 9.1, 7.8, 6.7, 6, 6.1, 6.1, 5.8, 4.7, 3.4, 2, 0.6, 0.2, 0, 0, 0, 0, 0.3, 1.2, 2.9, 4.6, 6.2, 7.6, 8.3, 8.4, 8, 7.4, 6.8, 6.3, 5.9, 5.3, 4.5, 3.4, 2.6, 2.6, 3.5, 4.6, 5.1],
  [12.2, 11.6, 10.7, 9.7, 8.6, 7.3, 6.2, 5.6, 5.7, 5.7, 5.2, 3.8, 2.6, 1.6, 0.6, 0.2, 0, 0, 0, 0.1, 0.5, 1.5, 3.3, 5.3, 7.2, 8.5, 8.9, 8.8, 8.2, 7.5, 6.9, 6.5, 6.2, 5.7, 5, 4, 3, 2.7, 3.2, 4.1, 4.6],
  [11.5, 10.9, 10.1, 9.4, 7.9, 6.8, 5.9, 5.5, 5.5, 5.3, 4.9, 3.4, 2.3, 1.3, 0.6, 0.2, 0, 0, 0, 0.2, 0.8, 1.9, 3.9, 6.2, 8.6, 9.7, 10, 9.7, 8.6, 7.9, 7.2, 6.5, 6.5, 6.3, 5.8, 5.1, 4.1, 3.5, 3.5, 3.9, 4.2],
  [11.2, 10.5, 9.7, 8.7, 7.5, 6.8, 6.3, 5.9, 5.6, 5.3, 4.9, 3.4, 2.3, 1.3, 0.6, 0.2, 0, 0, 0, 0.4, 1.2, 2.6, 4.6, 7.1, 9.7, 11.3, 11.8, 11.4, 10.1, 8.6, 7.5, 6.9, 6.9, 6.8, 6.6, 6.1, 5.1, 4.5, 4.2, 4.3, 4.4],
  [10.9, 10.1, 9.2, 8.2, 7.3, 6.8, 6.4, 6, 5.7, 5.2, 4.7, 3.4, 2.3, 1.3, 0.6, 0.2, 0, 0, 0.2, 0.8, 1.9, 3.3, 5.3, 7.8, 10.4, 12.3, 13, 12.7, 11.1, 9.2, 7.8, 7, 7, 7.1, 7.1, 6.8, 5.8, 5, 4.7, 4.6, 4.5],
  [10.5, 9.8, 9, 7.9, 7.2, 6.8, 6.4, 6.1, 5.7, 5.1, 4.3, 3.2, 2.1, 1.2, 0.5, 0.2, 0, 0, 0.4, 1.3, 2.5, 4.1, 6, 8.2, 10.6, 12.6, 13.4, 13.1, 11.5, 9.5, 8, 7, 6.9, 7.2, 7.3, 7, 6.1, 5.4, 5, 4.6, 4.5],
  [10.1, 9.7, 9, 7.9, 7.2, 6.8, 6.5, 6.4, 5.8, 5, 3.9, 2.5, 1.6, 0.9, 0.1, 0, 0, 0, 0.4, 1.5, 3, 5.1, 6.7, 8.4, 10.2, 11.4, 11.8, 11.6, 10.7, 9.3, 8, 7, 6.7, 6.8, 7, 7, 6.3, 5.6, 5, 4.6, 4.5],
  [10.3, 9.8, 9.1, 8.2, 7.3, 6.8, 6.5, 6.5, 5.9, 4.9, 3.6, 2.1, 1.2, 0.6, 0.1, 0, 0, 0.1, 0.6, 1.9, 3.7, 5.9, 7.4, 8.6, 9.4, 9.9, 9.9, 9.6, 9.1, 8.3, 7.6, 7, 6.6, 6.6, 6.7, 6.7, 6.1, 5.5, 5, 4.6, 4.5],
  [10.5, 9.9, 9.1, 8.4, 7.3, 6.7, 6.3, 6.2, 5.5, 4.5, 3.2, 1.8, 0.8, 0.3, 0, 0, 0, 0.1, 0.8, 2.4, 4.4, 6.6, 8.1, 8.9, 9, 8.6, 8.2, 7.8, 7.6, 7.5, 7.4, 7.1, 6.6, 6.5, 6.5, 6.4, 5.8, 5.3, 4.8, 4.6, 4.6],
  [10.5, 9.8, 9.1, 8.4, 7.3, 6.5, 5.9, 5.5, 4.8, 3.9, 2.8, 1.4, 0.5, 0, 0, 0, 0, 0.1, 0.8, 2.7, 5.1, 7.3, 8.8, 9.3, 8.9, 7.8, 7, 6.5, 6.5, 7.1, 7.5, 7.4, 6.7, 6.5, 6.4, 6.1, 5.7, 5.2, 4.5, 4.5, 4.8],
  [10.2, 9.5, 8.8, 8, 6.9, 6.1, 5.4, 4.8, 4.1, 3.2, 2.2, 1.3, 0.5, 0, 0, 0, 0, 0.1, 1.1, 2.9, 5.2, 7.6, 9.1, 9.6, 8.9, 7.3, 6.3, 5.8, 5.8, 6.4, 6.9, 7.1, 6.6, 6.7, 6.8, 6.4, 6.1, 5.5, 4.9, 4.9, 5.1],
  [10.1, 9.4, 8.6, 7.9, 6.8, 5.9, 5.1, 4.3, 3.6, 2.8, 1.9, 1, 0.4, 0, 0, 0, 0.1, 0.3, 1.4, 3.1, 5.2, 7.7, 9.3, 9.7, 8.8, 7.1, 5.8, 5, 5, 5.7, 6.2, 6.5, 6.3, 6.6, 7, 7, 6.7, 6.2, 5.7, 5.5, 5.7],
  [10, 9.4, 8.6, 7.8, 6.8, 5.8, 4.9, 4.1, 3.4, 2.6, 1.8, 0.8, 0.3, 0, 0, 0, 0.2, 0.6, 1.7, 3.2, 5.2, 7.6, 9.2, 9.6, 8.8, 7, 5.5, 4.5, 4.5, 5.1, 5.7, 6, 6, 6.5, 7.1, 7.5, 7.3, 6.9, 6.5, 6.2, 6.3],
  [10.1, 9.4, 8.5, 7.5, 6.7, 6, 5.1, 4.1, 3.4, 2.5, 1.5, 0.7, 0.3, 0, 0, 0, 0.2, 0.6, 1.7, 3.2, 5.1, 7.3, 8.8, 9.2, 8.4, 6.6, 5.3, 4.5, 4.5, 5.1, 5.7, 6, 6, 6.5, 7.2, 7.9, 7.6, 7.1, 6.5, 6.5, 6.7],
  [10.7, 9.8, 8.7, 7.4, 6.7, 6.2, 5.5, 4.4, 3.3, 2.2, 1.1, 0.7, 0.3, 0, 0, 0, 0.3, 0.9, 2, 3.5, 5.3, 7, 8.1, 8.3, 7.8, 6.4, 5.7, 5.5, 5.7, 6, 6.2, 6.3, 6.6, 7, 7.5, 7.9, 7.7, 7.2, 6.5, 6.3, 6.4],
  [11.4, 10.2, 8.7, 7.3, 6.7, 6.2, 5.5, 4.4, 3.2, 2, 1, 0.5, 0.2, 0, 0, 0, 0.4, 1.1, 2.3, 3.8, 5.4, 6.7, 7.4, 7.5, 7.1, 6.3, 6.1, 6.3, 6.8, 6.7, 6.7, 6.7, 6.9, 7.3, 7.7, 8, 7.7, 7.2, 6.6, 6.3, 6.4],
  [12.1, 10.4, 8.6, 6.9, 6.6, 6, 5.2, 4.1, 3, 1.9, 0.9, 0.2, 0, 0, 0, 0, 0.4, 1.2, 2.6, 4, 5.3, 6.4, 6.8, 6.8, 6.4, 6.1, 6.3, 6.7, 7.4, 7.2, 7, 7, 7, 7.5, 8, 8, 7.7, 7.3, 7, 6.6, 6.8],
  [12.1, 10.1, 8.2, 6.6, 6.2, 5.6, 4.9, 4.1, 2.8, 1.6, 0.6, 0.1, 0, 0, 0, 0, 0.5, 1.5, 2.6, 4, 5.2, 6, 6.4, 6.4, 6.1, 6, 6.4, 7.1, 7.8, 7.6, 7.3, 7, 7.3, 7.7, 8, 8, 7.9, 7.6, 7, 6.9, 7.1],
  [11.3, 9.5, 7.7, 6.2, 5.9, 5.3, 4.5, 3.8, 2.5, 1.3, 0.5, 0.1, 0, 0, 0, 0, 0.5, 1.6, 2.9, 4.2, 5.5, 6.2, 6.6, 6.6, 6.3, 6.4, 6.9, 7.5, 8.2, 8.1, 7.9, 7.8, 7.9, 8.1, 8.2, 8.2, 8.1, 7.7, 7, 7, 7.2],
  [10.1, 8.6, 7.1, 6, 5.6, 5.1, 4.4, 3.6, 2.2, 1.1, 0.5, 0.1, 0, 0, 0, 0, 0.5, 1.6, 3.1, 4.6, 5.8, 6.5, 6.9, 6.9, 6.7, 7, 7.4, 7.8, 8.4, 8.6, 8.6, 8.6, 8.6, 8.6, 8.5, 8.5, 8.2, 7.7, 7, 6.9, 7.1],
  [8.7, 7.6, 6.7, 6, 5.6, 5.2, 4.7, 3.6, 2.2, 1.1, 0.5, 0.1, 0, 0, 0, 0, 0.5, 1.7, 3.4, 5, 6.2, 6.9, 7, 7.2, 7.4, 7.5, 7.7, 8.1, 8.5, 8.8, 9, 9, 9, 8.7, 8.5, 8.5, 8.2, 7.7, 7, 6.6, 6.5],
  [7.9, 7.3, 6.9, 6.6, 6.5, 6.1, 5.3, 4, 2.5, 1.4, 0.5, 0.1, 0, 0, 0, 0.2, 0.7, 1.7, 3.4, 5, 6.1, 6.6, 6.7, 6.8, 7.2, 7.4, 7.7, 8.1, 8.5, 8.8, 8.9, 8.7, 8.4, 8.3, 8.2, 8.2, 7.9, 7.3, 6.6, 6.3, 6.2],
  [7.3, 7.1, 7.1, 7.4, 7.5, 7, 5.9, 4.2, 2.6, 1.3, 0.5, 0.1, 0, 0, 0, 0.3, 0.9, 1.8, 3.6, 5, 5.9, 6.3, 6.3, 6.5, 6.9, 7.3, 7.7, 8.1, 8.6, 8.9, 8.8, 8.5, 8.1, 8, 8, 7.8, 7.5, 7, 6.5, 6.1, 5.9],
  [7, 7, 7.4, 8.1, 8.4, 7.8, 6.4, 4.2, 2.4, 1.1, 0.4, 0.1, 0, 0, 0, 0.3, 1, 2.2, 4, 5, 5.6, 5.9, 6, 6.2, 6.6, 7.3, 7.8, 8.3, 9, 9.1, 9, 8.6, 8.3, 8.1, 8, 7.6, 7.2, 6.8, 6.4, 6.1, 5.7],
  [6.7, 6.9, 7.5, 8.4, 8.8, 8.2, 6.7, 4.3, 2.4, 1, 0.1, 0, 0, 0, 0, 0.3, 1.2, 2.5, 4, 5, 5.5, 5.6, 5.9, 6.3, 7, 7.7, 8.3, 9, 9.7, 10.1, 10, 9.7, 9.3, 9, 8.7, 8.4, 7.5, 6.7, 6.1, 5.7, 5.5],
  [6.3, 6.7, 7.5, 8.6, 9.1, 8.3, 6.4, 3.7, 2, 0.8, 0, 0, 0, 0.1, 0.2, 0.6, 1.5, 2.9, 4.3, 5.1, 5.5, 5.5, 5.8, 6.3, 7.1, 8, 8.8, 9.5, 10.2, 10.9, 11.3, 11.3, 11.1, 11, 10.6, 9.9, 8.5, 7.3, 6.2, 5.7, 5.5],
  [6.1, 6.6, 7.5, 8.6, 9.2, 8.1, 6, 3.1, 1.6, 0.6, 0, 0, 0, 0.1, 0.5, 1, 2, 3.4, 4.7, 5.3, 5.5, 5.5, 5.8, 6.4, 7.2, 8.3, 9.1, 9.9, 10.7, 11.9, 12.8, 13.4, 13.5, 13.4, 12.9, 11.6, 9.8, 8, 6.6, 5.9, 5.6],
  [6.1, 6.3, 7.2, 8.5, 8.9, 7.8, 5.6, 2.4, 1.1, 0.3, 0, 0, 0, 0.1, 0.5, 1.4, 2.7, 4.1, 5.1, 5.5, 5.5, 5.5, 5.8, 6.5, 7.6, 8.6, 9.5, 10.3, 11.3, 13, 14.6, 15.9, 16.3, 15.9, 14.9, 13.1, 10.8, 8.6, 6.9, 6.2, 5.7],
  [6.8, 7, 7.8, 8.8, 8.7, 7.2, 4.9, 2, 0.7, 0.1, 0, 0, 0, 0.1, 0.5, 1.5, 2.6, 3.7, 4.6, 5, 5.2, 5.2, 5.7, 6.6, 7.9, 9, 10, 11.1, 12.4, 14.3, 16.1, 17.4, 17.8, 17.2, 15.9, 13.6, 10.9, 8.5, 6.6, 6.2, 5.9],
  [7.7, 7.8, 8.3, 8.9, 8.3, 6.6, 4.3, 1.8, 0.5, 0, 0, 0, 0, 0.1, 0.5, 1.5, 2.5, 3.4, 4.1, 4.4, 4.7, 5, 5.8, 6.9, 8.3, 9.5, 10.5, 11.7, 13.2, 15.4, 17.3, 18.6, 18.8, 18.1, 16.5, 13.8, 10.7, 8.1, 6.3, 5.9, 5.9],
  [8.7, 8.5, 8.6, 8.8, 7.7, 5.9, 3.8, 1.7, 0.5, 0, 0, 0, 0, 0.1, 0.5, 1.5, 2.4, 3.1, 3.7, 4, 4.2, 5, 6.1, 7.3, 8.7, 10.1, 11, 12.1, 13.9, 16.3, 18.2, 19.5, 19.5, 18.5, 16.7, 13.8, 10.3, 7.6, 5.9, 5.6, 5.7],
]

/** The map's ground at (x, y), bilinear in GROUND. */
function ground(x: number, y: number): number {
  const fx = Math.min(Math.max((x + 250) / 12.5, 0), 39.999), fy = Math.min(Math.max((250 - y) / 12.5, 0), 39.999)
  const c = Math.floor(fx), r = Math.floor(fy), tx = fx - c, ty = fy - r
  const g = (rr: number, cc: number) => GROUND[rr][cc]
  return (g(r, c) * (1 - tx) + g(r, c + 1) * tx) * (1 - ty) + (g(r + 1, c) * (1 - tx) + g(r + 1, c + 1) * tx) * ty
}

// ---- The mast ----------------------------------------------------------------
const TH = (12.6 * Math.PI) / 180
/** Along the X's plane (north-north-east) and across it (east-south-east). */
const U: [number, number] = [Math.sin(TH), Math.cos(TH)]
const NX: [number, number] = [Math.cos(TH), -Math.sin(TH)]
const BASE = ground(0, 0)          // 5.2 m: the bank at the mast
const H = 138                       // published
const TOP = BASE + H
/** Centre-line half-spans at the foot and the top: with the feet's flare, 76 m and 35.4 m outer (published). */
const S0 = 27.5, S1 = 15.2
/** Where the legs cross: 89 m up (photos p13, p4, p11 put it at 86-92 m). */
const ZX = BASE + (H * S0) / (S0 + S1)

/** Where a leg's centre line is along U at height z: leg +1 is deck A's arm (foot NNE, top SSW). */
const legS = (leg: 1 | -1, z: number) => leg * (S0 - (S0 + S1) * ((z - BASE) / H))
/**
 * Half-widths of a leg's horizontal section at z: along U (face-on width,
 * q12: about 5 m at the tips, 8.8 m at the feet's top) and across (NX;
 * edge-on, p5/p7: 3.8 m at the tip, 11 m at the decks), both swelling into
 * the heavy feet over the lowest 30 m (p12, p16).
 */
function legHalf(z: number): [number, number] {
  const t = Math.min(1, Math.max(0, (z - BASE) / H))
  const flare = Math.max(0, 1 - (z - BASE) / 30) ** 1.8
  return [2.5 + 1.9 * (1 - t) + 6.0 * flare, 1.9 + 4.2 * (1 - t) + 3.0 * flare]
}
const at = (u: number, n: number, z: number): V3 => [u * U[0] + n * NX[0], u * U[1] + n * NX[1], z]

/** Counter-clockwise from above. */
function ccw(r: V3[]): V3[] {
  let area = 0
  for (let i = 0; i < r.length; i++) { const a = r[i], b = r[(i + 1) % r.length]; area += a[0] * b[1] - b[0] * a[1] }
  return area < 0 ? r.reverse() : r
}

/**
 * A leg's section in (u, n): rounded corners (k segments a corner; 1 is a
 * chamfer) and the long groove down each broad face (n = +-wn) that splits
 * it into two lit planes in every photo (p4, p15, p16).
 */
function legSection(wu: number, wn: number, k: number): [number, number][] {
  const rc = Math.min(1.8, 0.4 * Math.min(wu, wn)), gw = 0.32 * wu, gd = Math.min(0.9, 0.18 * wn)
  const pts: [number, number][] = []
  const corner = (cu: number, cn: number, a0: number) => {
    for (let j = 0; j <= k; j++) { const a = a0 + (Math.PI / 2) * (j / k); pts.push([cu + rc * Math.cos(a), cn + rc * Math.sin(a)]) }
  }
  corner(wu - rc, wn - rc, 0)
  pts.push([gw, wn], [gw - gd, wn - gd], [-gw + gd, wn - gd], [-gw, wn])
  corner(-wu + rc, wn - rc, Math.PI / 2)
  corner(-wu + rc, -wn + rc, Math.PI)
  pts.push([-gw, -wn], [-gw + gd, -wn + gd], [gw - gd, -wn + gd], [gw, -wn])
  corner(wu - rc, -wn + rc, 1.5 * Math.PI)
  return pts
}

function leg(p: Part, l: 1 | -1, detail: boolean) {
  const k = detail ? 3 : 2
  const levels = detail
    ? [3, 5, 8, 11, 14, 18, 22, 27, 33, 40, 50, 60, 70, 80, 92, 100, 110, 118, 126, H - 7]
    : [3, 6, 10, 14, 20, 27, 35, 50, 70, 86, 96, 110, 124, H - 7]
  const rings: V3[][] = []
  const sec = (z: number, zf: (u: number) => number) => {
    const [wu, wn] = legHalf(z), c = legS(l, z)
    return ccw(legSection(wu, wn, k).map(([u, n]) => at(c + u, n, zf(u))))
  }
  // The foot: each corner on the ground, a little under it.
  rings.push(sec(BASE, () => 0).map(([x, y]) => [x, y, ground(x, y) - 0.4] as V3))
  for (const dz of levels) rings.push(sec(BASE + dz, () => BASE + dz))
  // The blade-cut tip: the outer side (the way the arm leans) reaches the top, the inner side stops 7 m lower.
  const [wu] = legHalf(TOP), out = -l
  rings.push(sec(TOP, (u) => TOP - 7 * (1 - (u * out + wu) / (2 * wu))))
  p.loft(rings)
  p.cap(rings[rings.length - 1], true)
}

/** A chamfered box in the X's frame centred on u = 0, both caps. */
function xPrism(p: Part, hu: number, hn: number, z0: number, z1: number, ch: number) {
  const r = (z: number) => ccw(([[hu - ch, -hn], [hu, -hn + ch], [hu, hn - ch], [hu - ch, hn], [-hu + ch, hn], [-hu, hn - ch], [-hu, -hn + ch], [-hu + ch, -hn]] as [number, number][]).map(([u, n]) => at(u, n, z)))
  const a = r(z0), b = r(z1)
  p.loft([a, b]); p.cap(b, true); p.cap(a, false)
}

/** A beam between the legs, its ends buried in them: u from -ua to ua, 2d deep across, between bot(u) and top(u). */
function xBeam(p: Part, ua: number, d: number, top: (u: number) => number, bot: (u: number) => number, n = 12) {
  const us = steps(-ua, ua, (2 * ua) / n)
  const nN: V3 = [NX[0], NX[1], 0]
  for (let i = 0; i < us.length - 1; i++) {
    const u0 = us[i], u1 = us[i + 1]
    for (const s of [1, -1]) face(p, at(u0, s * d, bot(u0)), at(u1, s * d, bot(u1)), at(u1, s * d, top(u1)), at(u0, s * d, top(u0)), [s * nN[0], s * nN[1], 0])
    for (const [f, up] of [[bot, -1], [top, 1]] as [(u: number) => number, number][]) {
      const du = u1 - u0, dz = f(u1) - f(u0), l = Math.hypot(du, dz)
      const nrm: V3 = [(-up * dz / l) * U[0], (-up * dz / l) * U[1], (up * du) / l]
      face(p, at(u0, -d, f(u0)), at(u1, -d, f(u1)), at(u1, d, f(u1)), at(u0, d, f(u0)), nrm)
    }
  }
}

// ---- The decks -----------------------------------------------------------------
type Deck = { cx: number; cy: number; r: number; phi0: number; dir: number; road: (s: number) => number; arm: 1 | -1 }
function deck(cx: number, cy: number, road: (s: number) => number, arm: 1 | -1): Deck {
  const r = Math.hypot(cx, cy), phi0 = Math.atan2(-cy, -cx)
  return { cx, cy, r, phi0, dir: -Math.sign(Math.sin(phi0)), road, arm }   // s grows to the east
}
/** Deck A, to Brooklin (OSM layer 2), 24 m up at the mast; deck B, to Santo Amaro (layer 1), 12 m. */
const A = deck(180.7, 219.8, (s) => BASE + 24 - 4 * (s / 150) ** 2, 1)
const B = deck(63.0, -248.9, (s) => BASE + 12 - 1 * (s / 150) ** 2, -1)
const S_WEST = -150, S_EAST = 140   // published stayed spans
const HALF = 8                       // 16 m decks

/** The deck's centre line at arc length s, and its outward (away from the centre) and tangent directions. */
function frame(d: Deck, s: number): { p: [number, number]; out: [number, number]; tan: [number, number] } {
  const phi = d.phi0 + (d.dir * s) / d.r
  const out: [number, number] = [Math.cos(phi), Math.sin(phi)]
  return { p: [d.cx + d.r * out[0], d.cy + d.r * out[1]], out, tan: [-d.dir * out[1], d.dir * out[0]] }
}
const deckPt = (d: Deck, s: number, n: number, dz: number): V3 => {
  const f = frame(d, s)
  return [f.p[0] + n * f.out[0], f.p[1] + n * f.out[1], d.road(s) + dz]
}

/**
 * The deck's section, [n, dz] (n outward from the curve's centre, dz from
 * the road), walked counter-clockwise: up the inner parapet's road face,
 * over it, down the fascia, round the drip, along the soffit and back up
 * the outer side (p12, p12, p15: a pale fascia band 2.6 m deep over a
 * shaded, haunched soffit; a 1 m concrete parapet under a steel rail).
 */
const SECTION: [number, number][] = [
  [-HALF + 0.5, -0.3], [-HALF + 0.5, 1.0], [-HALF, 1.0], [-HALF, -1.6], [-HALF + 0.6, -2.0], [-HALF + 2.6, -2.6],
  [HALF - 2.6, -2.6], [HALF - 0.6, -2.0], [HALF, -1.6], [HALF, 1.0], [HALF - 0.5, 1.0], [HALF - 0.5, -0.3],
]
/** Which segments are the soffit (drawn in shade); the rest are fascia and parapets. */
const SOFFIT_SEGS = new Set([3, 4, 5, 6, 7])

function sweepDeck(d: Deck, girders: Part, soffit: Part, ss: number[]) {
  for (let i = 0; i < SECTION.length - 1; i++) {
    const [na, za] = SECTION[i], [nb, zb] = SECTION[i + 1]
    const dn = nb - na, dzz = zb - za, l = Math.hypot(dn, dzz)
    const sn = dzz / l, sz = -dn / l     // right of the walk: outward
    for (let k = 0; k < ss.length - 1; k++) {
      const s0 = ss[k], s1 = ss[k + 1], m = frame(d, (s0 + s1) / 2)
      const n: V3 = [sn * m.out[0], sn * m.out[1], sz]
      face(SOFFIT_SEGS.has(i) ? soffit : girders, deckPt(d, s0, na, za), deckPt(d, s0, nb, zb), deckPt(d, s1, nb, zb), deckPt(d, s1, na, za), n)
    }
  }
  // End faces: the box under the road and the two parapets.
  for (const [s, sg] of [[ss[0], -1], [ss[ss.length - 1], 1]] as [number, number][]) {
    const t = frame(d, s).tan, n: V3 = [sg * t[0], sg * t[1], 0]
    const P = (q: [number, number]) => deckPt(d, s, q[0], q[1])
    const box: [number, number][] = [[-HALF, -0.3], ...SECTION.slice(3, 9), [HALF, -0.3]]
    for (let i = 1; i < box.length - 1; i++) {
      const a = P(box[0]), b = P(box[i]), c = P(box[i + 1])
      face(girders, a, b, c, c, n)
    }
    for (const [n0, n1] of [[-HALF, -HALF + 0.5], [HALF - 0.5, HALF]]) face(girders, P([n0, -0.3]), P([n1, -0.3]), P([n1, 1.0]), P([n0, 1.0]), n)
  }
}

/** The stay anchorage under the deck's edge at s, on side e: a small bracket below the fascia (p12, p15). */
function corbel(p: Part, d: Deck, s: number, e: 1 | -1) {
  const f = frame(d, s), t = f.tan
  const P = (n: number, ds: number, dz: number): V3 => { const q = deckPt(d, s, e * n, dz); return [q[0] + ds * t[0], q[1] + ds * t[1], q[2]] }
  const o: V3 = [e * f.out[0], e * f.out[1], 0], T: V3 = [t[0], t[1], 0]
  const n0 = HALF - 1.4, n1 = HALF + 0.35, w = 0.55, z0 = -2.9, z1 = -1.4
  face(p, P(n1, -w, z0), P(n1, w, z0), P(n1, w, z1), P(n1, -w, z1), o)
  face(p, P(n0, -w, z0), P(n1, -w, z0), P(n1, w, z0), P(n0, w, z0), [0, 0, -1])
  face(p, P(n0, w, z0), P(n1, w, z0), P(n1, w, z1), P(n0, w, z1), T)
  face(p, P(n0, -w, z0), P(n1, -w, z0), P(n1, -w, z1), P(n0, -w, z1), [-T[0], -T[1], 0])
  face(p, P(n1, -w, z1), P(n1, w, z1), P(HALF, w, z1), P(HALF, -w, z1), [0, 0, 1])
}

/** A wall pier under a deck at s, from the ground to the soffit. */
function pier(p: Part, d: Deck, s: number) {
  const f = frame(d, s)
  const corners: [number, number][] = [[-5, -1.4], [5, -1.4], [5, 1.4], [-5, 1.4]].map(([n, t]) =>
    [f.p[0] + n * f.out[0] + t * f.tan[0], f.p[1] + n * f.out[1] + t * f.tan[1]])
  let area = 0
  for (let i = 0; i < 4; i++) { const a = corners[i], b = corners[(i + 1) % 4]; area += a[0] * b[1] - b[0] * a[1] }
  const plan = area < 0 ? corners.reverse() : corners
  footedLoft(p, ground, [{ plan, z: 'ground' }, { plan, z: d.road(s) - 2.5 }], 2.5, false)
}

// ---- The stays -------------------------------------------------------------------
type Stay = { top: V3; foot: V3; k: number; e: 1 | -1; s: number }
/**
 * Each of a deck's two spans hangs from 18 pairs of stays: the two of a
 * pair leave the arm's face toward the span side by side, 98-132 m up, and
 * land one on each edge of the deck (p15: the stays' steel guide tubes
 * stand outside both railings), 12 m out to 4 m short of the span's end,
 * the highest to the farthest.
 */
function stays(d: Deck): Stay[] {
  const out: Stay[] = []
  for (const side of [1, -1]) {
    const L = side > 0 ? S_EAST : -S_WEST
    for (let k = 0; k < 18; k++) {
      const z = BASE + 98 + (34 * k) / 17
      const [, wn] = legHalf(z)
      const s = side * (12 + ((L - 16) * k) / 17)
      for (const e of [1, -1] as const) {
        const top = at(legS(d.arm, z) + e * 0.7, side * wn * 0.9, z)
        out.push({ top, foot: deckPt(d, s, e * (HALF + 0.2), 0.4), k, e, s })
      }
    }
  }
  return out
}

/** A point `l` metres from a toward b. */
const toward = (a: V3, b: V3, l: number): V3 => { const dd = Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); return [0, 1, 2].map((i) => a[i] + ((b[i] - a[i]) * l) / dd) as V3 }

// ---- Railings and lamps (detail) ---------------------------------------------------
function railings(metal: Part, lampP: Part, d: Deck) {
  const ss = steps(S_WEST, S_EAST, 5)
  for (const e of [1, -1]) {
    const n = e * (HALF - 0.25)
    for (let i = 0; i < ss.length - 1; i++) rod(metal, deckPt(d, ss[i], n, 1.55), deckPt(d, ss[i + 1], n, 1.55), 0.09, 4)
    for (const s of ss) rod(metal, deckPt(d, s, n, 1.0), deckPt(d, s, n, 1.55), 0.07, 3)
  }
  // Street lamps on both parapets, every 36 m, staggered (p15): a post, an arm over the road, a lamp head.
  for (let s = S_WEST + 10, j = 0; s < S_EAST - 5; s += 18, j++) {
    const e = j % 2 ? 1 : -1, n = e * (HALF - 0.25)
    const foot = deckPt(d, s, n, 1.0), head = deckPt(d, s, n, 10.5), tip = deckPt(d, s, n - e * 2.2, 10.9)
    rod(metal, foot, head, 0.14, 5)
    rod(metal, head, tip, 0.09, 4)
    bead(lampP, [tip[0], tip[1], tip[2] - 0.2], 0.35)
  }
}

function build(detail: boolean) {
  const mast = new Part(), girders = new Part(), soffit = new Part(), stay = new Part(), metal = new Part(), lamps = new Part()

  leg(mast, 1, detail)
  leg(mast, -1, detail)
  // The crossing: a block about twice a leg's width, wider than the two legs that pass through it (p13, p15, q12).
  {
    const [wu, wn] = legHalf(ZX)
    xPrism(mast, wu + 2.4, wn + 0.4, ZX - 6.5, ZX + 5.5, 0.6)
  }
  // The tie between the arms (p13, q12 face-on): a flat-topped beam 113-120 m
  // up whose soffit is a round arch springing from the arms' inner faces, so
  // it is about 7 m deep where it meets the arms and 3 m at the crown. (The
  // first build drew a thin band 111-117 m up.)
  {
    const zs = BASE + 113, zt = BASE + 120, a = Math.abs(legS(1, zs + 4)) + 0.5
    const gi = a - 0.5 - legHalf(zs + 4)[0]
    const soffit = (u: number) => zs + 4 * Math.sqrt(Math.max(0, 1 - (u / gi) ** 2))
    xBeam(mast, a, 2.4, (u) => zt + 0.4 * (1 - (u / a) ** 2), soffit, detail ? 24 : 14)
  }
  // The lower deck rests on the portal, whose underside arches between the feet (p12, p12).
  {
    const z1 = B.road(0) - 2.6, ua = Math.abs(legS(1, BASE + 3)) - legHalf(BASE + 3)[0] + 1.5
    xBeam(mast, ua, 4.6, () => z1, (u) => BASE + 2.5 + 4.6 * (1 - (u / ua) ** 2), detail ? 14 : 8)
  }
  // The upper deck's strut, haunched into the legs (p12).
  {
    const z1 = A.road(0) - 2.6, ua = Math.abs(legS(1, z1 - 3)) + 0.5
    const inner = ua - legHalf(z1 - 3)[0] - 0.5
    xBeam(mast, ua, 4.2, () => z1, (u) => z1 - 2.8 - 4.5 * Math.max(0, (Math.abs(u) - 0.45 * inner) / (0.55 * inner)) ** 2, detail ? 14 : 8)
  }

  for (const d of [A, B]) {
    sweepDeck(d, girders, soffit, steps(S_WEST, S_EAST, detail ? 5 : 7.25))
    pier(mast, d, S_WEST + 2)
    pier(mast, d, S_EAST - 2)
    for (const st of stays(d)) {
      // The low model keeps every other pair, both stays, drawn thick (STYLE: half density).
      if (!detail && st.k % 2) continue
      if (detail) {
        rod(stay, st.top, toward(st.foot, st.top, 6.5), 0.2, 5)
        rod(metal, st.foot, toward(st.foot, st.top, 7), 0.34, 6)     // the steel guide tube
        corbel(soffit, d, st.s, st.e)
      } else {
        rod(stay, st.top, st.foot, 0.45, 4)
        corbel(soffit, d, st.s, st.e)
      }
    }
    if (detail) railings(metal, lamps, d)
  }
  return { mast, girders, soffit, stay, metal, lamps }
}

if (import.meta.main) {
  const low = build(false), det = build(true)

  // Night: the mast and stays are floodlit from below; the deck's faces barely.
  const lit = (p: V3, n: V3) => (p[2] < BASE + 3 ? 0 : n[2] > 0.7 ? 0.45 : 0.9)
  const CONCRETE = { ...finish('concrete', 0xdad8d1), floodlight: lit }
  const DECK = { ...finish('concrete-deck', 0xd6d4cd), floodlight: (_p: V3, n: V3) => (n[2] > 0.7 ? 0.2 : 0.35) }
  const SOFFIT: Swatch = finish('concrete-soffit', 0xaeada7)
  const STAY = { ...finish('stay-yellow', 0xe6d256), floodlight: () => 0.85 }
  const METAL = finish('steel', 0xb9bdc0, 0.5)
  const LAMP = finish('lamp', 0x9aa0a6, 0.5)

  await writeBoth('sao-paulo-ponte-estaiada', 'Ponte Octávio Frias de Oliveira', [
    { part: low.mast, material: CONCRETE },
    { part: low.girders, material: DECK },
    { part: low.soffit, material: SOFFIT },
    { part: low.stay, material: STAY },
  ], [
    { part: det.mast, material: CONCRETE },
    { part: det.girders, material: DECK },
    { part: det.soffit, material: SOFFIT },
    { part: det.stay, material: { ...STAY, doubleSided: true } },
    { part: det.metal, material: METAL },
    { part: det.lamps, material: LAMP },
  ], {
    license: 'CC0-1.0', frame: 'Y up, -Z north, +X east, metres; origin at the decks\' crossing under the mast, on the river',
    bearing: 0, elevation: 0, mastBase: BASE, mastTop: TOP, legsCross: ZX,
    roadwayAtMast: { upper: A.road(0), lower: B.road(0) },
    roadwayEnds: { upper: [A.road(S_WEST), A.road(S_EAST)], lower: [B.road(S_WEST), B.road(S_EAST)] },
  })
}
