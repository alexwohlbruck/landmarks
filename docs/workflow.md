# Making a batch of landmarks

New models arrive in batches: one city or park, one branch, one pull request,
usually 20 to 50 models. This page is the whole process, from choosing
candidates to the models showing on the map. It is written so a new session,
human or agent, can run a batch from scratch.

Read [`STYLE.md`](../STYLE.md) and [`reference.md`](reference.md) first. Then
[`evidence.md`](evidence.md), for where facts may come from.

## Who does what

A batch has a **lead** and several **builders**. With
[Claude Code](https://claude.com/claude-code), the lead is one long-running
session and the builders are sub-agents it starts. To run a batch, open
Claude Code in the repo and run `/new-batch` (defined in
[`.claude/skills/new-batch`](../.claude/skills/new-batch/SKILL.md)). It asks
for the city, then leads with the lead brief and starts the builders with
the builder brief. The briefs are in [`briefs/`](briefs/):

- [`briefs/lead.md`](briefs/lead.md): plans the list, starts builders,
  reviews every model, merges, opens the PR.
- [`briefs/builder.md`](briefs/builder.md): builds three to six landmarks:
  evidence, generator, model, placement.

Run at most three builders at once, each with three to six related
landmarks. Give the tallest or most famous landmark a builder of its own.

## Rules that override everything else

These come from direct feedback on past batches.

- **Approved forms are fixed.** Never drop an existing model, and never skip
  a landmark the user asked for, on your own judgement. A weak model is
  reworked and flagged as weak in the PR. It is dropped only when the user
  asks.
- **A requested retry delivers a visible change.** When asked to retry a
  model, hand back a version that looks different, for the user to judge.
  Don't conclude it isn't worth changing and return the old one.
- **Restyles change the facade, not the form.** Once the user has approved a
  model's silhouette or crown, a restyle changes only facade treatment and
  colour. Lidar may correct a clearly wrong height by scaling the form. It
  must not redesign it. See "Reworking an approved model" in `STYLE.md`.
- **Open evidence only.** No Google, Apple, Bing or commercial 3D tiles,
  ever. See [`evidence.md`](evidence.md).
- **The reviewer looks at the photos.** A builder's "it reads well" is not
  evidence. The lead opens the reference photos and compares them with the
  renders before accepting a model.

## 1. Set up

```bash
git -C <landmarks> fetch -q origin
git -C <landmarks> worktree add -b batch/<city> <worktrees>/<city> origin/main
cd <worktrees>/<city> && bun install
mkdir -p <scratch>/<prefix>/{new,work}
```

- `<landmarks>` is the main clone. Leave it alone while batches run; each
  batch works in its own worktree.
- `<scratch>` is a scratch directory outside the repo for photos, lidar,
  renders and placement files. It holds a lot of images, and none of it is
  committed. Keep it somewhere that survives a reboot if the batch will
  outlive the session.
- The Python tools need a virtual environment once:
  `python3 -m venv .venv && .venv/bin/pip install -r tools/requirements.txt`.
  Only `tools/lidar.py` needs it (and `tools/bridge_ele.py measure`, which
  runs it); the rest use the standard library.

Ids share a prefix for the batch (`chi-`, `sea-`, `clt-`), so the batch
sorts together. Pick or create explicit catalog places before building. Places
can describe cities, towns, villages, sites, countries, or remote regions, with
parent relationships and optional OSM/Wikidata identities. The lead commits new
place records first, then supplies their stable IDs to each builder.

## 2. Choose the candidates

Look for the city's most recognisable buildings and structures: skyline
towers, civic buildings, monuments, stadiums and arenas, museums, churches,
bridges (one complete model each; see Bridges in [`reference.md`](reference.md)), famous
sculpture, stations, rides. Prefer things people look for on a map and that
read in 3D from above.

Skip:

- anything already in `catalog/` or in Open Landmarks;
- plain boxes with nothing distinctive;
- things too small to read at zoom 16;
- landmarks whose identity is signage, a mural or neon alone.

Never skip a landmark the user named. If one of those is hard, build the
best plain version the evidence allows and flag it.

For each candidate, confirm in OSM that it is where you think
(`tools/osm.py search`, `tools/osm.py named`), that licensed photos exist
(`tools/photos.py commons`), and whether lidar covers it
(`tools/lidar.py find`). Write the list to `<scratch>/<prefix>/plan.md` with
id, name, coordinates and one line on why. Aim for 30 to 50 in a big city.

Also write down the candidates you looked at and didn't build, with the
reason. They go in the PR so the user can ask for any of them.

## 3. Gather evidence

See [`evidence.md`](evidence.md) for sources and rules. In short, per
landmark:

- OSM outline and parts (`tools/osm.py buildings`);
- three to six licensed daylight photos from different sides
  (`tools/photos.py`, `tools/mapillary.py`);
- lidar heights where covered (`tools/lidar.py grid`, `tools/lidar_frame.py`);
- a NAIP aerial for plan, roof colour and shadows (`tools/usgs.py naip`);
- published dimensions, cited;
- an official record for the name and identity where there is any doubt.

Record each source, with URL, author and licence, in the generator header
as you go.

## 4. Build the generator

One generator per model: `generators/<id>.ts` writes `models/<id>.glb`.
Build with the kit (`generators/mesh.ts`, `palette.ts`, and `coaster-kit.ts`
for rides). Good examples to read: `empire-state-building.ts`,
`chrysler-building.ts`, `grand-central-terminal.ts`,
`bank-of-america-corporate-center.ts`, `wonder-wheel.ts`, `chi-board-of-trade.ts`,
`sf-transamerica-pyramid.ts`, `sea-space-needle.ts`, `dc-white-house.ts`;
for coasters `carowinds-fury-325.ts`.

Build in order: massing, then the three to five identifying features, then
the facade, then the phone-size check (`STYLE.md`, "Build in order").

**Shared helpers.** A helper used by several models in one batch lives in
one of their generators and is exported. The generator's own build runs
behind `if (import.meta.main)`, so importing it doesn't write its model:

```ts
export function walls(...) { ... }

if (import.meta.main) await main()
```

`chi-aon-center.ts` and `chi-board-of-trade.ts` work this way for the
Chicago towers. When merging, commit the helper's own model before any model
that imports it, or the earlier commit doesn't build on its own.
`tools/merge-model.sh` refuses the merge if the order is wrong. A helper
useful beyond one batch goes in the kit, in a commit of its own.

**The placement** goes in `<scratch>/<prefix>/new/<id>.json`, which the lead
merges:

```json
{
  "model": {
    "id": "<id>",
    "license": "CC0-1.0",
    "collection": "landmarks",
    "type": "building",
    "tags": ["historic"],
    "reviewStatus": "unreviewed",
    "credits": [
      { "name": "Alex Wohlbruck", "kind": "person", "github": "alexwohlbruck", "role": "creator" },
      { "name": "Claude", "kind": "ai", "model": "Claude Opus 5.6", "role": "procedural modeling" }
    ]
  },
  "landmark": {
    "id": "<id>",
    "name": "<display name>",
    "model": "<id>",
    "place": "<place-id>",
    "lng": 0,
    "lat": 0,
    "bearing": 0,
    "elevation": 0,
    "minzoom": 15,
    "replaces": ["way/123"]
  }
}
```

Replace the example credits with the actual contributors and LLM model used.
Every AI credit requires its own `model` field. `github` is optional and accepts
an optional `@` prefix. Choose a primary `type`, descriptive slug `tags`, and
the real license (CC0-1.0 is the default). CC-BY models need `attribution`;
custom licenses need `licenseUrl`. Include `wikidata` only when known.
The lead must prepare `<place-id>` in `catalog/places/` before merging models;
the scratch file does not create place records. Keep contributor/source credits
separate from photo references. Put publishable visual-reference credits in
`model.references` as well as the generator header.

A model placed more than once (the Eiffel Tower, in Paris and Las Vegas) uses
`"landmarks": [ ... ]` instead of `"landmark"`.

- `lng`/`lat`: the outline's centroid.
- `bearing`: the building's main axis, clockwise from north. Build the
  model in that turned frame.
- `replaces`: the outline and every `building` or `building:part` the model
  covers, even partly (`bun tools/overlap.ts` lists any left out); for a coaster, its track ways and station too. Empty when OSM has
  no building (a statue).
- `minzoom`: 13 for supertall or skyline-defining, 14 large, 15 mid-size,
  16 small.
- `elevation`: 0 unless one of the cases in
  [`evidence.md`](evidence.md#elevation) applies.

## 5. Review

The lead reviews every model, over several rounds. This is where batches
succeed or fail.

For each model:

1. Open the builder's reference photos. At least two, from different sides.
2. Render the model from each photo's side: `bun run preview <id>` for the
   fixed views, `bun tools/view.ts <id> out.png <from-deg> <elevation>` for
   any other. Pair photo and render with `bun tools/montage.ts`.
3. Compare silhouette, crown, proportions, colours material by material,
   symmetry, and anything poking past an edge. Name what differs.
4. Check the 200 px and 80 px views. The identifying features must survive
   at 80 px.
5. Check the budget: `bun tools/glb-stats.ts <id>` (at most 6 materials, or 7 with a light,
   5,000 triangles or 6,500 for complex models, 250 KB, lowest point y = 0).
6. Check the placement: anchor, bearing, `replaces` against
   `tools/osm.py buildings`, elevation, and explicit place/parent references.
   Run `bun tools/terrain.ts check <id>`: no visible top may end up under
   the map's terrain (see "The map's terrain" in `evidence.md`). Run
   `bun tools/overlap.ts <id>`: every OSM building or part the model draws
   over must be in `replaces`, or the map draws it through the model; a
   roof, canopy, podium or entrance block the model covers only partly is
   the usual miss. Then `bun tools/replacement-footprints.ts`; `bun run
   validate` fails if the stored footprints don't match `replaces`.
7. Check both LODs, textures and animation, and night lighting with
   `bun run preview <id> --night`. For interactive inspection run
   `bun run viewer <id>`; there is no need to build the site.
   Check credits, the required AI model-used field, GitHub identity, tags, license,
   and source/reference links. Structural validation is not visual or rights
   approval; leave `reviewStatus` unreviewed/draft until that review is done.

Send the model back with specific fixes when it fails any of these. Expect
two or three rounds on the famous ones. A weak model that can't be fixed
stays in the batch, marked as weak in the PR table; it is not dropped.

A contact sheet of the whole batch so far, by day and by night:

```bash
bun run sheet --terrain --branch-diff --out <scratch>/<prefix>/sheets
```

Always pass `--terrain`: each model then stands on the map's Mapterhorn
terrain exactly as the map places it (whole, with the same fill and base
sink, and the catalog `elevation`), with the ground around it drawn, so a model
that floats, sinks or is set at the wrong height shows on the sheet. The
height on the card is then the top above the lowest ground. The terrain is
read from Mapterhorn and cached under `~/.cache/landmarks/mapterhorn`.
Buildings around it (Fort Wood under the Statue of Liberty, say) are not
drawn, so a model raised onto one by `elevation` is seen floating over the
bare ground by that much.

Each landmark gets a card with one three-quarter view, turned to its real
bearing, drawn by day and at night side by side. The view is taken from the
diagonal that shows the most of it lit at night (south-west on a tie), so a
sign faces the camera; `--from <deg>` fixes the side. Phone sizes are in
`bun run preview`.

## 6. Merge

For each accepted model, in the batch worktree:

```bash
tools/merge-model.sh <scratch>/<prefix>/new/<id>.json "Add <Name>"
```

It regenerates the GLB, adds or replaces the catalog entries by id,
validates, typechecks the generator and commits the generator, the model
and its `catalog/` files: one commit per model. Then run `bun test` once the batch
is merged. New place records must already be committed: the helper only
upserts model/placement records, and its failure rollback restores the catalog files
it wrote from Git. For High LOD additions/updates, commit the detail GLB explicitly
alongside the generator, Low LOD and catalog changes; this helper stages only
`models/<id>.glb`. Reworks keep their existing IDs, `detail`, credits, and other
metadata unless the change intentionally updates them. Do not replace an entry
with a stripped-down scratch record.

**Catalog conflicts.** The catalog is one file per entry
(`catalog/places/<id>.json`, `catalog/models/<id>.json`,
`catalog/landmarks/<id>.json`), so branches adding different landmarks never
touch the same file and merge cleanly, however close their ids sort. Two
branches only conflict if they edit the same entry; resolve that file by
hand and run `bun run validate`. `web/replacement-footprints.json` holds one
landmark per line, sorted by id; if it conflicts, take either side and rerun
`bun tools/replacement-footprints.ts`.

## 7. Pull request

1. Push the branch: `git push -u origin batch/<city>`.

2. Open a draft PR against `main`, titled `<City> landmarks`. The body has:
   - one paragraph on the batch: what it covers, the evidence used, what was
     reworked;
   - at the top, the 3D viewer links: `bun run viewer-links`, run once
     the PR is open, so the links name it and follow its newest push;
   - the model table: `bun tools/pr-table.ts --prefix <prefix>- --notes notes.json`,
     where `notes.json` maps each id to `[evidence, doubts]`;
   - the weak models, said plainly;
   - the candidates looked at and not built, with reasons;
   - credits: per model, each photo's URL, author and licence, from the
     generator headers.

Under the links go the contact sheets, drawn and uploaded with
`bun run sheet --terrain --branch-diff --upload --out preview/sheets`; paste
the Markdown it prints. They go up as assets of the `review-images` GitHub
release, so never commit contact sheets, renders or other images; `review/`
is ignored. A model PR without the viewer links and sheets is not ready for
review.
Agents always give the user the PR's viewer link when they hand work back.

Don't merge the PR yourself. The user reviews it on a phone, in the 3D
viewer and against the photos.

### Is a contributor's PR safe to merge?

The `PR safety` check runs on every pull request from a fork. Green means it
holds only model files: catalog JSON, GLBs that link to nothing, and
generators that use nothing beyond the allow-list in `src/pr-safety.ts`. Red
means some files need reading first, and the check's summary lists them, with
the line where there is one. Red is normal for a PR that changes the site or
the tools.

`bun run pr-safety <number>`, from an up-to-date `main`, gives the same
report locally without checking the PR out. Do that before running a
contributor's branch.

It can't prove a generator harmless: it is an allow-list over the source, not
a sandbox. Nor does it judge whether comments or catalog text try to instruct
an AI agent. If a generator needs something new, add it to the allow-list in
a PR of its own.

## 8. Release

Merging to `main` is releasing. The `Release` workflow
(`.github/workflows/release.yml`) runs `typecheck`, `test` and `build`, and
deploys `dist/` to GitHub Pages at https://landmarks.barrelman.dev/.
There is no version to bump and no tag to cut.

The build is deterministic. The release id (`landmarks-<hash>`) depends only
on current catalog metadata, GLBs and source bytes. Metadata-only changes can
therefore publish a new release. The site build additionally materializes Git
history; CI fetches full ancestry. Older model/source objects and version indexes
are rebuilt into each deployment, without preserving old release channel files.
No manual version numbers are needed when replacing a model.

Before release, run `bun run typecheck`, `bun test`, `bun run validate`, and
`bun run build`. Smoke-check the built site: source/place/type/tag filtering,
High LOD default and Low LOD switching, hidden single-version selectors,
past-version downloads/credits, all OSM IDs, metadata/avatars, dark mode, and
night lighting. The Day / Night switch must synchronize and persist interface,
basemap, preview, and map-model lighting together;
auto-rotation belongs only to the small preview. Details are in the
[website guide](website.md).

To refresh the external collection, run `bun run sync:sources`, inspect and
commit `web/open-landmarks.json`, then rebuild. When adding upstream places,
update `web/upstream-places.json` and place records in `tools/sync-sources.ts`.
Local dataset releases remain separate from upstream metadata.

## 9. Deploy

Barrelman imports the release; Parchment draws what Barrelman serves.

- **Each Barrelman instance picks up the new release when its API starts.**
  The import fetches the release pointer, and if it moved, downloads only
  the models it doesn't have.
- **To pick it up without a restart**, run the import in the API container:

  ```bash
  docker compose exec barrelman bun run landmarks:import
  ```

  This costs one request when nothing changed.
- **Use `landmarks:import:full` when existing rows must be rewritten**: after
  a change to Barrelman's importer, or to repair a bad import. It re-reads
  every release, re-downloads and verifies every model, and rewrites every
  row.

  ```bash
  docker compose exec barrelman bun run landmarks:import:full
  ```

- **Barrelman 0.10.5 or later** is needed for `elevation`. Older versions
  import every landmark at elevation 0.
- **Barrelman 0.10.107 or later** is needed for `fillHoles`, and a map that
  reads it. Older ones stand the model at the bottom of the hole.
- New models need no Barrelman release. When a change to Barrelman itself is
  about landmarks, its release bumps only the patch number (0.10.5 to
  0.10.6).

To check a deploy: the landmark should appear in Barrelman's
`/tiles/landmarks` layer at its anchor, and on the map. For a final look in
the app itself, `tools/app-shot.mjs` screenshots landmarks from street
level in a Parchment development server, with terrain on and off. It can
also draw a landmark at a trial elevation (`SINK=<id>=<metres>`) before that
value is released. See its header for setup.

If the layer is empty or the log says `landmark import failed`, see
Barrelman's troubleshooting page: the API needs outbound HTTPS to the
release host.

## Tools

| Tool | Does |
|---|---|
| `bun run preview <id> [dir] [photo.png ...] [--night]` | Every review view of one model, plus photo side-by-sides |
| `bun run sheet --terrain <id ...>` / `--branch-diff` [`--upload`] | Contact sheets, each model by day and at night, on the map's terrain; `--upload` puts them on GitHub for the PR |
| `bun run pr-safety <n>` | Which files of a contributor's PR need reading before a merge |
| `bun run upload-images [--pr <n>] <png ...>` | Put other review images on GitHub for the PR description |
| `bun tools/view.ts <id> <out> <from> [el]` | One render from any compass side, to match a photo |
| `bun tools/montage.ts <out> <img[=label]> ...` | Photos and renders side by side, PNG or JPEG |
| `bun tools/glb-stats.ts <id ...>` | Triangles, size, materials, bounds, budget flags |
| `bun tools/pr-table.ts --prefix <p>` | The PR's model table |
| `tools/merge-model.sh <placement.json> "<msg>"` | Merge and commit one model |
| `bun run sync:sources` | Refresh the pinned OpenLandmarks metadata snapshot |
| `bun tools/overlap.ts <id ...>` / `--branch-diff` | OSM buildings a model draws over that `replaces` leaves out |
| `bun tools/replacement-footprints.ts` | Refresh stored OSM replacement outlines after `replaces` changes |
| `bun tools/format-catalog.ts` | Format every `catalog/` file, as `bun run validate` requires |
| `python3 tools/osm.py buildings\|named\|search` | OSM outlines and parts, named features, Nominatim |
| `python3 tools/photos.py commons\|openverse` | Licensed photo search, tagged evidence or look-only |
| `python3 tools/mapillary.py` | Street photos aimed at a landmark, one per side |
| `python3 tools/lidar.py find\|grid` | USGS 3DEP lidar: datasets at a point; height grid |
| `python3 tools/lidar_frame.py` | Read a lidar grid in a model's turned frame |
| `python3 tools/bridge_ele.py measure\|osc` | Lidar roadway heights along a bridge's ways; an osmChange adding `ele` ([`bridge-heights.md`](bridge-heights.md)) |
| `python3 tools/bridge_roadway.py <id>`, then `bun tools/roadways.ts <id> --write` | A bridge's roadway profile from lidar, and whether its model stands in the way of it ([`bridge-heights.md`](bridge-heights.md)) |
| `python3 tools/interchange_survey.py <id> <w,s,e,n>` | The heights of every road of an interchange from lidar, as a file for Barrelman's "Build Interchanges" |
| `bun tools/terrain.ts grid\|check` | The map's terrain (Mapterhorn) in a model's frame; tops it buries |
| `python3 tools/usgs.py naip\|dem` | NAIP aerial; bare-earth ground table |
| `python3 tools/lacounty.py buildings\|dsm` | LA County lidar footprints and surface model |
| `node tools/app-shot.mjs <scenes.json>` | Street-level screenshots in a Parchment dev server |

Every tool prints its usage when run without arguments, and its header
comment says more.

## Disk

Photos, renders and lidar add up across a batch with several builders.

- `tools/lidar.py` deletes its point-cloud downloads on exit. If you keep a
  cache with `LIDAR_CACHE`, delete it when done.
- Keep only the photos and renders you cite.
- On a full disk (`ENOSPC`), stop and report. Don't delete other builders'
  files.
- A finished batch's scratch directory can go once the PR is merged. Its
  facts are in the generator headers.
