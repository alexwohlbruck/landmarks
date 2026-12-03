# Apple Carnegie Library — draft review

Original model of the restored Carnegie Library, Mount Vernon Square, now shared
by Apple Carnegie Library and the DC History Center. Creator: Salty Pancakes
(saltypancakes-1); procedural modeling: OpenAI Codex (GPT-6).

## Evidence

- OSM way/48041322: May 2026 Geofabrik DC extract; 67.1 × 34.2m T-shaped
  footprint and near-cardinal bearing. Replaces that building only. Offline
  overlap replay finds no additional building parts under the model.
- DC OCTO 2022 lidar, NOAA Digital Coast dataset 9837: central roof about 17m,
  wings about 14.5m, central skylight about 19m, wing skylights about 15.9m.
- DC Historic Preservation Office, Central Public Library additional National
  Register documentation: architectural organization and post-2019 roof changes.
  The stated total east-west dimension disagrees with the component widths;
  the mapped extent is corroborated by lidar and used here.
- DC History Center verifies the current building identity and use.

Source URLs are in the generator and catalog. No commercial map imagery used.

## Review limitations

The model captures the T-shaped mass, five front bays, paired columns, arches,
flanking wings, pediments, shallow notched parapets, five skylights, central
stairs and modern north entrance. Arch heights, column profiles, cornice
sections, door proportions and step geometry are estimates. Pink granite,
white marble and copper follow documented materials; the patina hue is an
unverified palette approximation.

Sculptural relief, inscriptions, the Apple sign, exact modern accessible ramps,
small roof fixtures, and fine glazing bars are omitted. Exterior floodlighting
has not been verified; the night sheet uses the standard illuminated-window
material while skylights stay dark.

A licensed north-side photo was identified (Ted Eytan, CC BY-SA 2.0), but the
image download returns HTTP 403:
https://commons.wikimedia.org/wiki/File:2020.12.05_DC_Street,_Washington,_DC_USA_340_08201-Edit-2-2_(50696203421).jpg
No multi-side or night photographic comparison was completed. The catalog
explicitly marks the model draft, not visually approved.

## Images and terrain

3,967 triangles; 194,904 bytes; six materials; no textures.
`views.png` contains cardinal, three-quarter, overhead and small-size renders.
`sheet-1.png` shows day/night terrain placement using the cached open DC lidar
DEM as Terrarium tiles through the current rigid placement renderer. This is
not a live Mapterhorn sample. Stair elevations are adjusted to local grade.

To regenerate contact sheets with live terrain:

```sh
bun run sheet --terrain --branch-diff --out review/dc-carnegie-library
```

The sheet tool replaces its output directory; preserve these notes separately.

## Validation

- `bun run validate` passes for this branch's model.
- `bun run typecheck` passes with a 6 GB Node heap.
- `bun test`: 90 passed, 0 failed on the final geometry.
- Offline OSM overlap replay passes.
- Cached-DEM terrain check passes: no visible tops above 0.2m buried more
  than 0.15m, and no base point floating more than 0.25m.
- `bun run build` passes in a shallow checkout of fedd4fd4: 2,873 landmarks,
  3,356 model files. History is explicitly partial (one commit).
- Headless Chromium smoke passes: model loading, human/AI credits, OSM link,
  history resolution, hidden single-LOD control and day/night switching.
