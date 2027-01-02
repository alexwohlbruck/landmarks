# Using the website

[Landmarks](https://landmarks.barrelman.dev/) combines this repository's
models with the OpenLandmarks collection. The site is a map, a searchable
collection, and a detail inspector for the selected model. On a desktop the
collection and inspector float over a full-screen map. On a phone the map fills
the screen and one bottom sheet holds either the search and results or the
selected landmark; drag its handle or header between peek, half, and full, or
tap the handle to raise it.

## Find a model

Search names, IDs, contributor names, LLM model names, GitHub usernames, tags,
and places. Press <kbd>/</kbd> to jump to the search box and <kbd>Esc</kbd> to
clear it. Combine the **Place**, **Type**, **Tag**, and **Source** filter chips
to narrow the list; a chosen chip shows its value and an × to clear it. Tags in
the inspector are also shortcuts to the tag filter. Place filters include descendants: selecting Charlotte area also
includes Carowinds and Camp North End. Models are assigned to explicit places,
not whichever city happens to be closest.

Landmarks are points, gathered into numbered clusters, until zoom 15, where the
map draws buildings and models at full height. Click a cluster to zoom into its area, then select a point, a map model, or a
search result. Filters thin out the points and clusters; the models themselves
stay on the map. **Reset view** clears the filters and fits the collection. On a
phone, tapping the search box opens the list full height; selecting a landmark
swaps the sheet to its details, and × returns to the list.
The source label distinguishes local Landmarks models from OpenLandmarks.
Upstream drafts are labeled, and the detail inspector shows their review status.
Both collections' candidates remain in search when they cover the same feature;
the map draws the selected candidate, otherwise preferring the local model.

The map is drawn by Ressel, Parchment's own 3D map engine, in Parchment's
colours and on its terrain ([Mapterhorn](https://mapterhorn.com/)) at true
height. Streets, trees, buildings, and bridge decks come from Barrelman's tiles
through Parchment's server. The landmarks do not: when the engine asks for them,
the page answers from this site's own release, or from the pull request being
looked at (`web/landmark-tiles.ts`). The engine then stands, lights, and details
them as it does Parchment's, and leaves out the buildings they replace.

Names of shops, restaurants and other everyday places are left out, and the
light and season are fixed, so a model looks the same at any hour. The note in
the corner names everyone whose data or licensed models are in view.

## Preview and appearance

The small preview auto-rotates slowly. Drag to orbit; scroll or pinch to zoom.
The model stands on the map's terrain, with the ground around it drawn: placed
whole at the height the map gives it (its grounding, the fill under a flat
model, the 0.3 m sink and `elevation`; see `web/terrain-patch.ts`), so a base
that floats or a deck that's buried shows as you turn it. Where the terrain
can't load, the model is drawn alone.
Rotation pauses during interaction and resumes after inactivity. Reduced-motion
preferences disable automatic rotation. The map does not auto-rotate.

**High LOD** is the preview default when the model has a high-detail file.
Choose **Low LOD** in the switch at the bottom of the preview for the simpler
geometry and smaller download. The switch is hidden if there is only one LOD. The map chooses LOD by zoom, independently
of the preview selector. Statistics and download links follow the preview's
selected LOD.

The sun / moon button beside the title is the **Day / Night** switch. It controls appearance and model lighting
as one setting. Day uses the light interface and daylight models; Night uses
the dark interface and Parchment's night map. Previews show a model's authored
floodlights, warm windows, entrances, lamps, and emissive materials; on the map
the engine lights the models itself, and far more dimly.
The switch initially follows the system's color-scheme preference, and saves
an explicit choice in this browser. There is no separate lighting toggle.
A model without authored lighting may simply appear dimmer. Switching modes
does not alter the downloaded GLB or its statistics and checksums.

## Model details

The top of the inspector shows the preview, name, place and coordinates, type,
source and review badges, and the triangle count, file size, and height of the
selected LOD, with **Download GLB** and **Copy link** beside them. The panel
icon in the preview's corner hides the inspector to give the map more room;
**Show details** brings it back, as does selecting another landmark.

Below that, four tabs hold the rest. **Overview** has the description, tags,
credits, licenses, and version history; **File** has geometry and file
statistics and every download; **Placement** has the replaced OSM features and
placement metadata; **Metadata** has the full published record and its JSON.
Together the inspector shows:

- Source collection, place, type, tags, description, and review status.
- Named human, organization, and AI contributors. AI credits show the model
  used separately from the assistant's name. GitHub usernames link to profiles
  and supply profile photos; Claude has its icon; other contributors use initials.
  Images that fail to load fall back to initials.
- The model's own artistic license, required attribution, and separate spatial
  data license. OpenLandmarks models and historical versions can have different
  licenses from the current local model.
- **Geometry & file:** exact GLB and gzip sizes, triangle faces, vertices,
  meshes and instances, primitives, nodes, materials, textures and images,
  animation clips and duration, channels, timestamp samples, affected nodes,
  skins, morph targets, exporter, glTF version, extensions, and checksums.
- **Replaced OSM features:** every declared `node/`, `way/`, and `relation/` ID,
  linked to OpenStreetMap. An empty list is explicitly identified.
- **Model & placement metadata:** model and placement IDs, full coordinates,
  bounds, axes, units, original bearing and scale, elevation, zoom thresholds,
  entrance-light count, Wikidata identity, and revision.
- **All published metadata** and **Metadata JSON:** every asset field, including
  upstream review information, modeling notes, references, and footprints.
- GLB/gzip, editable-source, original-source-page, metadata, OSM, Wikidata, and
  visual-reference links when available.

Face counts are triangles in the exported GLB. Original authoring n-gon counts
are not available. Vertex counts account for mesh instances, so instanced models
can have more displayed vertices than a single mesh definition. Heights can
include a conservative animation envelope rather than a surveyed building height.
Animation timestamp samples are not a rendered frame count.

Local statistics are measured during the build. Upstream files without those
statistics are inspected when selected. The inspector shows loading or
unavailable values rather than guessing that a file has no textures or animation.
Gzip files must be decompressed before opening in a normal model editor.

## History and sharing

For local models, **Version history** appears only when a past revision exists.
Select a version to update the preview, file statistics, credits, licenses,
metadata, and downloads together. A banner identifies the selected historical
commit, links to it, and has a **Current version** button. The map keeps the current placement. **Current version** restores the
latest model. OpenLandmarks entries link to the upstream collection for history.

The page opens where the map was last time in this browser, or on the whole world
on a first visit, with nothing selected. A link to a landmark opens that landmark instead.

**Copy link** (or the address bar) shares a selection:

```text
https://landmarks.barrelman.dev/#empire-state-building
https://landmarks.barrelman.dev/#open-landmarks--alcatraz-cellhouse
https://landmarks.barrelman.dev/#<placement-id>@<revision>
```

Filters, appearance preferences, camera orbit, the open tab, and preview LOD are not encoded
in the share URL. A missing revision falls back to the current model with an
explanation. A partial Git checkout or unavailable historical snapshot is noted
in the inspector.

## Look at one model

[`viewer.html`](https://landmarks.barrelman.dev/viewer.html) shows a single
model, published or not, in two views. Both have Day and Night lighting, and
switching LOD or Day / Night keeps the camera where it is. The panel beside it
says what the catalog knows of the model and what was measured on it.

- **Model** shows it lit like the preview, without auto-rotation. Drag
  to orbit, scroll or pinch to zoom, and right-drag (or drag with two fingers)
  to pan. A placed model stands on its terrain, as in the preview; one
  without a placement is drawn alone. The terrain can be turned off.
- **Map** stands it at its catalog position on this site's own map, with the
  same city, terrain and bridges, and the buildings it replaces left out. Use it to check the position, the bearing and how the
  model meets the ground. The LOD is the one selected, not chosen by zoom.

What the panel and the model view show depends on the model's `type`:

- **Anything animated** has a player: play and pause (Space), a timeline to
  drag, and the speed. Where a part travels, as a coaster's train, a log or a
  gondola does, the timeline is drawn as its height over the ride, and **Ride
  along** keeps the camera beside it. Both are read from the animation in the
  GLB, so a new ride needs no code of its own.
- **Coasters and rides** lead with height, length and speed, name the
  manufacturer, and set published figures beside the model's own.
- **Bridges** draw the height of their longest surveyed road from
  `catalog/roadways`.
- **Every type** names the architect, engineer, sculptor or other maker of the
  real thing, taken from the `role` of its `credits`.

Published figures come from the model's [`specs`](reference.md#public-metadata).
Photos in `references` that are on Wikimedia Commons are shown small, to hold the
model against. The panel also gives the height above sea level of the model's
floor (y = 0), split into the height worked out from the terrain and the
placement's `elevation`.

**Copy a link to this view** keeps the camera and the moment of the ride, to
point at something in a review.

Open a model in one of these ways:

- **From files:** drop `<id>.glb`, `<id>.detail.glb` or both on the page, or use
  **Open file**. Add `catalog/landmarks/<id>.json` to place the model; without
  it, the model is drawn as authored and **Map** is off. Files are read in the
  browser and not uploaded.
- **From a link:** paste one, or put it in the address. A GitHub file page
  works, as does any `https://` host that lets other sites read its files.
  Given either LOD, the viewer also looks for the other beside it, by name.
  For a model in a copy of this repository, the placement comes from the
  same commit.
- **From a pull request:** `?pr=<number>`, or paste the pull request's
  address. The viewer asks GitHub which models the pull request changes and
  opens them at its newest push: all of them together on the map, on its
  terrain, when there are several. Choose one on the map or in the panel to see
  it alone, and step through the rest with the arrow keys; `&landmark=<id>` opens one directly. GitHub allows each visitor 60 of these
  lookups an hour without signing in.

```text
https://landmarks.barrelman.dev/viewer.html?model=<url of the .glb>&landmark=<placement id>
```

`landmark` is optional. It is needed only when the placement isn't named after
its model, as when one model is placed twice.

`bun run viewer <id>` opens the same page for a model in your checkout, placed
from the catalog, without building the site. `bun run viewer-links` prints
the links for a pull request's description; see
[the technical reference](reference.md#batch-pull-requests).

## When something cannot load

If one collection fails to load, the other can still be browsed. Refresh to
retry. A model load error offers a retry; a night-preview error can be retried
by switching back to Day mode. Without working map tiles or WebGL, collection
metadata and downloads remain available. Basemap and terrain tiles, fonts, GitHub avatars,
and upstream GLBs require their external hosts to be reachable. If some
tiles fail, the map says so and draws what it has.

OpenLandmarks metadata is a pinned snapshot, not a live query on every visit.
Maintainers update it with `bun run sync:sources` and rebuild the site. See
[the technical reference](reference.md#combining-sources) for source maintenance,
[the catalog schema](reference.md#public-metadata) for contribution fields, and
[the README](../README.md#running-and-publishing-the-demo) for local serving and
custom-domain setup.
