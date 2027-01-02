/**
 * Leuchtturm List West, Ellenbogen, Sylt (Denmark, 1857, lit 1858; cast iron; listed monument
 * 9023; Germany's northernmost building) - original procedural geometry, CC0-1.0, no textures.
 * bun generators/sylt-leuchtturm-list-west.ts   (writes the low and the detail GLB)
 *
 * The geometry is `buildTower` in sylt-leuchtturm-list-ost.ts, shared with its twin; this file
 * holds what is different here.
 *
 * Map frame: x east, y north, z up, metres, catalog bearing 0. Azimuths are compass degrees.
 * Anchor = the tower's centre in the state survey, 8.4014343, 55.0529303, 0.4 m from the
 * centroid of the OSM outline way/1088240910 (radius 1.6 m).
 *
 * What makes it recognisable: a short, stout, plain white cone on a red foot held by eight pairs
 * of red anchor plates; a red gallery on eight white scroll brackets; a red lantern with zigzag
 * glazing bars, a pointed red roof with a ball, and a crown of twelve leaning lightning rods.
 *
 * List West against List Ost (from the photos): 11.3 m against 13.6 m and stouter at the foot;
 * no red band; one arched window over the door against two; the hatch under the gallery 69
 * degrees from the door against 100; a plain top rod without the small ball.
 *
 * Evidence
 * - Published: height 11.3 m, light 19 m above sea, cast iron, 1857 (de.wikipedia.org "Leuchtturm
 *   List West"; Wikidata Q979088; OSM). Light sectors from OSM's seamark tags.
 * - Measured, (c) GeoBasis-DE/LVermGeo SH/CC BY 4.0, https://geodaten.schleswig-holstein.de :
 *   bDOM20 2024 surface model and DGM1 ground, 20 cm aerial. Centre; gallery radius 1.6-1.75;
 *   roof edge 9.25 m over the ground (model 9.27).
 * - Scaled from "in 2026" against 11.3 m, estimates to about 5 cm: the file's GPS puts the camera
 *   34.8 m away at 113 degrees, and heights are corrected for that. Radii 1.70 at the foot to
 *   1.10 under the gallery; plate rings at 1.77, 2.64, 4.49, 6.47 m; window 4.6-5.5 m; deck
 *   7.25 m; glazing 8.2-9.1 m; roof top 10.2 m; ball 10.5 m. Door 0.6 m wide in a 1 m frame.
 * - Azimuths from the camera positions: door and window 99 degrees (east), hatch 168, one gallery
 *   bracket at 101 and then every 45. Good to about 5 degrees.
 *
 * Photos (all evidence, Wikimedia Commons, https://commons.wikimedia.org/wiki/File:...)
 * - Leuchtturm_List_West_in_2026.jpg, Unukorno, CC BY 4.0 (from 113 degrees, door side)
 * - Leuchtturm_List_West_01.jpg (from the south-west) and _02.jpg (from the south), Arnoldius, CC BY-SA 4.0
 * - List_West_Leuchtturm.jpg and Sylt_Leuchtturm_List_West_2021.jpg, Oberlausitzerin64, CC BY-SA 4.0
 * - Sylt_Ellenbogen_Leuchtturm_List_Ost_(38388156574).jpg, dronepicr, CC BY 2.0 (from the
 *   north-west; the title is wrong: the tower is List West, List Ost stands far behind it)
 * - Leuchtturm_List–West@Ellenbogen_Sylt_(1).JPG, Hajotthu, CC BY-SA 3.0
 * No look-only sources.
 *
 * Low and detail model, and what is left out or invented: as listed in sylt-leuchtturm-list-ost.ts.
 * Also left out: the measuring antennas on the roof walkway, on the photos of 2014 to 2018 and
 * gone in 2026.
 *
 * Doubts: no photo shows the north-east side; it stays plain. The light at 19 m above sea does
 * not quite fit 12.1 m of ground plus 8.7 m of tower; the photos and the survey agree on the tower.
 * Ground: elevation 0; the drawn ground is level to 0.1 m. The real ground level is at y = 0.32, as
 * explained in sylt-leuchtturm-list-ost.ts, so the model is 11.62 m high for the real 11.3.
 */
import { writeTower } from './sylt-leuchtturm-list-ost'

if (import.meta.main) {
  await writeTower('sylt-leuchtturm-list-west', 'Leuchtturm List West', [55.0529303, 8.4014343], {
    wall: [[1.7, 0], [1.685, 0.43], [1.595, 1.77], [1.52, 2.64], [1.35, 4.49], [1.16, 6.47], [1.1, 7.2]],
    foot: 0.43, seams: [1.77, 2.64, 4.49, 6.47], lift: 0,
    door: { az: 99, front: 1.98 },
    windows: [{ z0: 4.62, z1: 5.52, red: false }],
    hatch: 168, bracket: 101, glazing: 88,
    lugs: [132, 166, 211, 256, 301, 346, 31, 66],
    sectors: [[47, 86], [249, 313]], rods: 27, rodBall: false,
  })
}
