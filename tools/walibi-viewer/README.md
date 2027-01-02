# Walibi Holland model viewer

This is the [Walibi review app](https://walibi-holland-model-review.zippycow2048.chatgpt.site/)
from the [original model batch](https://github.com/alexwohlbruck/landmarks/pull/392).
It runs locally with the 16 Walibi models in your checkout. The website and
`bun run viewer` use the separate viewer in `web/`.

## Run it

From the repository root, run these commands with Bun.

```sh
cd tools/walibi-viewer
bun install --frozen-lockfile
bun start
```

Open [the park](http://127.0.0.1:4175/#park) in a browser with WebGL 2.
Try [YOY's stall](http://127.0.0.1:4175/#thrill/stall) or
[Goliath's lift](http://127.0.0.1:4175/#goliath/track).
Choose **Fit model** to pull back. In **Detail**, drag the height profile
to scrub through the ride. Use the target button to follow a vehicle.

Restart the command and reload the page after editing code, data, or models.
Set `PORT` to change the port. The browser stores reviews per origin, so
changing ports gives you a separate set of notes.

**Export review** downloads a JSON file with notes, credits, and decisions.
A change to either GLB resets that model's approval and keeps its notes.
The viewer never writes to the catalog. **Sources** lists the catalog references.
To fetch thumbnails from the public review site, choose **Load photos**.

## Where to make changes

- `viewer.js` sets up Three.js. Start at `start()` for loading, `fit()` for
  framing, `inspect()` for close-ups, and `draw()` for motion and train following.
  The `inspections` and `elements` tables hold the camera presets.
- `index.html` and `style.css` define the controls and phone layout.
  `content()` builds the sidebar. `init()` connects controls and exports reviews.
- `serve.js` reads both GLBs and the catalog entries at startup. It serves
  the same bytes it hashes. The local server binds to the loopback address.
- `park.json` holds the display order, survey anchors, ground offsets, and
  ride statistics from the original review. These and the review prompts
  are snapshots. Update them if the track geometry or placement changes.
  The scene uses a flat ground plane, with metres east and north of
  5.76° E, 52.44° N. It does not simulate the website's terrain.

## Check a change

Run `bun run check` in this directory with Node.js and Chrome installed.
Set `CHROME` to the browser executable if it differs from
`/usr/bin/google-chrome-stable`. The check starts its own server and a
fresh Chrome profile. It exercises desktop and phone controls, playback,
camera links, and review exports. It substitutes local images for remote
thumbnails so the check can run offline.

## Data credits

- `map.json` contains paths, water, woods, plazas, and buildings adapted
  from the [Flevoland extract](https://download.geofabrik.de/europe/netherlands/flevoland.html).
  © [OpenStreetMap contributors](https://www.openstreetmap.org/copyright),
  [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
- `trees.json` contains approximate tree positions and heights derived from
  local maxima in [AHN6](https://www.ahn.nl/dataroom) lidar, tiles
  180000_494000 and 180000_495000, 2026. © Actueel Hoogtebestand Nederland,
  [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- `park.json` uses the Walibi generators' survey and ride data. See the
  individual catalog entries for model credits, sources, and licences.
  `photos.json` maps reference URLs to thumbnail names. Each photograph
  retains its original licence and credit.
