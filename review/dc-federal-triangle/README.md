# Federal Triangle — nine-model draft

Coverage follows the user-selected area bounded by 14th Street, Constitution Avenue, 12th Street and Pennsylvania Avenue NW. Creator: **Salty Pancakes** (`saltypancakes-1`); procedural modeling: **OpenAI Codex (GPT-6)**.

![Coverage inventory](inventory.png)

[Building inventory](inventory.md) lists all nine models and their OSM IDs. The Clinton complex is one connected model with six open courtyards. The National Children’s Museum occupies the Reagan Building and does not receive a duplicate building shell.

## Review images

![Main buildings, day and night](main/sheet-1.png)

![Ancillary structures, day and night](ancillary/sheet-1.png)

## Evidence and limits

These are **drafts, not photographically verified final models**. Footprints come from the [May 22, 2026 OSM DC extract](https://github.com/kameronlee/heat-aware-pedestrian-routing/blob/456fd09d67aae857907e8c2b7fa6c19332734bd5/data/raw/osm/district-of-columbia-latest.osm.pbf), © OpenStreetMap contributors, ODbL. Heights and broad roof arrangements use [DC OCTO 2022 lidar, NOAA 9837](https://noaa-nos-coastal-lidar-pds.s3.amazonaws.com/laz/geoid18/9837/dc2022_wash_dc_metadata.html). The screenshot supplied by the user defines the boundary only; no geometry was derived from its imagery.

Architectural facts are sourced individually in the generators and catalog references: NPS nomination for Wilson; GSA, LOC/HABS and USGS for Reagan; GSA and the Pennsylvania Avenue historic-site nomination for Clinton.

The Cloud environment permits package hosts and GitHub but blocks image downloads from Wikimedia, LOC, GSA and USGS imagery. Web searches returned text and image placeholders rather than inspectable photographs. No render/photo comparison is claimed. Identified but uninspected photo URLs in headers are not treated as visual evidence. Multi-side, roof and night photographic review remains outstanding.

- **Reagan:** mapped perimeter and measured office roof heights; atrium opening inferred from lidar gaps. Its glazed cone, exact roof intersections, entrance treatment and bay rhythms remain approximate. The service-lane edge is inset about 1.5 m to clear a separate mapped service building. Public art, fine facade ornament and interior furnishings are omitted.
- **Clinton:** six courts and curved perimeter retained, with a central passage and simplified monumental orders. Roof intersections, porticos, columns, doorway locations and window groups are estimates grounded in published descriptions. Sculpture, balustrade details and mechanical equipment are omitted.
- **Wilson:** mapped footprint, lidar roof heights and published 13-front/9-side-bay composition. Roof infill, cornices, doorway details and window groupings are simplified. Statuary, carved capitals, masonry courses and true window subdivisions are omitted.
- **Six small structures:** intentionally plain measured envelopes. Names A–D are descriptive, west to east. Low all-return lidar surfaces support approximate heights; their present appearance, use and permanence are not verified. Canopy posts, neutral colors and roof thickness are estimates. No invented windows or doors.

Night window emission is a presentation convention, not a lighting survey. All models are texture-free and remain under 250 KB; Clinton uses the project’s complex-model triangle allowance.

## Validation

Final check results are recorded below after the batch checks complete. Terrain sheets use locally sampled DC OCTO bare-earth data through the repository’s terrain/drape algorithm because live Mapterhorn access is blocked. They are not a live-terrain verification.

To regenerate the standard live-terrain contact sheets from the branch:

```sh
bun run sheet --terrain --branch-diff --out review/dc-federal-triangle
```

This writes to `review/dc-federal-triangle/` and needs network access to the terrain source. The tool replaces its output directory; preserve these notes before running it.
