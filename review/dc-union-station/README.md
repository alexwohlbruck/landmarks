# Washington Union Station — draft review

Historic headhouse and connected concourse; separate garage and track sheds excluded.
Creator: Salty Pancakes. Procedural modeling: OpenAI Codex (GPT-6).

3,977 triangles, 171,504 bytes, four materials, no textures. OSM way/67100178
and internal elevator part way/478728802 are replaced. Offline overlap replay
against the May 2026 DC extract passes, with neighboring buildings retained.

## Evidence and limits

The OSM outline establishes the plan and 15.8° bearing; DC OCTO 2022 lidar
establishes major roof tiers and vault profiles. FRA's 2024 historic-site
assessment and HABS DC-139 establish the triumphal entrance, seven-bay lateral
arcades, end pavilions and great halls. Source URLs are in the catalog and generator.

The central roof is about 36m high; end wings about 24m; rear vault about 21m.
Arches, mouldings, windows and sculpture proportions are estimates. Rooftop
figures are abstract silhouettes; inscriptions, sculptural relief, dentils,
roof plant and detailed concourse glazing are omitted. Exterior night lighting
has not been verified; the night sheet uses the standard window material.

A public-domain HABS south-front photo has been identified:
https://commons.wikimedia.org/wiki/File:WashingtonUnionStation1974.jpg
Photo downloads are blocked in this environment. No multi-side or night photo
comparison has been completed, and this model is explicitly marked draft.
No commercial map imagery was used.

## Review images

`views.png` contains the cardinal, elevated and small-size renders.
`sheet-1.png` shows day/night terrain placement. Terrain is the cached open
DC lidar DEM, encoded as local Terrarium tiles and passed through this revision's
rigid terrain-placement renderer; it is not a live Mapterhorn sample.

Regenerate with live terrain:

```sh
bun run sheet --terrain --branch-diff --out review/dc-union-station
```

The sheet tool replaces its output directory; preserve these notes separately
when regenerating.

## Validation

- Catalog validation and offline OSM overlap check pass.
- TypeScript passes with `NODE_OPTIONS=--max-old-space-size=6144`.
- Default scoped `bun test`: 89 passed, one existing release-test fixture
  failure. Its search for a zero-bearing, unit-scale placement returns none
  in the selected fixture set plus this 15.8-degree placement.
- `LANDMARKS_ALL=1 bun test` passes that assertion, but is killed for memory
  during later whole-catalog release checks. The full suite is not green.
- `bun run build` passes in a shallow checkout of commit 4965e002: 2,836
  landmarks and 3,294 model files. History is explicitly partial (one commit).
- Headless Chromium smoke check passes: model loads, human/AI credits and
  OSM link appear, single-LOD control is hidden, history resolves, and the
  night toggle loads the night model.
