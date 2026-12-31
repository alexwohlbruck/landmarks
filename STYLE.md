# Landmark art style

Landmarks sit between Apple Maps' 3D landmarks and the
[Open Landmarks](https://github.com/benjamintd/open-landmarks) dataset: clean
and slightly toy-like, true to the real building in silhouette and
proportion, in one calm shared palette, so that a city's landmarks look like
one set and sit quietly among the plain extrusions around them. A landmark
has to read as itself at a glance, from any side, on a phone at 80 to 600 px
tall.

From Apple: soft bevelled edges, big readable forms, a toy-like finish.
From Open Landmarks: the shared material library and its names, windows as
slate panels on the walls, no textures, and the asset contract, so every
model here can be contributed there unchanged.

This guide comes from reviewing models against Apple Maps, Open Landmarks
and photos. Every rule here fixes something that went wrong.

## Shape

- **Realistic but abstract.** Keep every architectural feature that makes the
  real building recognisable (its frame lines, setbacks, sloped or notched
  tops, fins, corner slots, the pattern its facade makes from a distance)
  and draw each as the simplest clean geometry that still shows it. The
  palette and panel rules below simplify how a building is drawn; they never
  remove what it is. If applying them makes a model look less like the
  photo, the feature was lost: put it back in abstract form.

- **Get the silhouette right first.** Overall proportions, setbacks, the
  crown and the spire are what people recognise. Match the footprint and
  heights of the OSM building and parts the model replaces, and use real
  dimensions for everything OSM doesn't record.
- **Use the real geometry of a feature.** A semicircular arch is a
  semicircle, not an oval or a pointed arch. A square plan is square. If the
  real building is symmetrical, the model is too: mirror its features rather
  than modelling one side.
- **Nothing hangs off the building.** Ornament stays inside the face it
  belongs to. An arch on a narrower face, a rim, a fin or a window must not
  poke past a corner or an edge. Only things that really project, such as
  the Chrysler's eagles, project.
- **Bevel the edges.** Piers, setback lips, parapets and cornices get a small
  chamfer or rounded bevel, about 0.3 to 0.6 m and smooth-shaded, so edges
  catch a highlight. Sharp boxes look like extrusions; soft edges are what
  make it feel finished.
- **Big readable forms in the low model.** No mullions, ledges, thin ribs,
  railings, fine sculpture or lettering in the low model. If it won't read
  at 200 px on a phone, leave it out of the low model. Two exceptions,
  below: the tracery of a big window, and doors (see Windows and facades).
  The next level of detail goes in the detail model (see "The detail bar").
- **Bridges are the exception, in their detail model.** A suspension
  bridge's cables, suspenders and stays are what make it itself, so they
  are modelled, along with trusses and railings, in a detail GLB the map
  draws close up (see Levels of detail and Bridges in `docs/reference.md`). The
  model owns walkways and tracks on the bridge, surfaces included; the map
  draws the road surfaces and their markings. The
  low model keeps the towers, anchorages, cables and the deck structure as
  solid bands, and drops everything thin. Draw thin members a little
  thicker than they are (a suspender 0.3–0.45 m, a cable about twice its
  real diameter) and at no more than half their real density, so they read
  without shimmering.

## Ground

- **Build up from the lowest ground the building touches.** The model's
  y = 0 is the lowest terrain point under its footprint. The map finds that
  point itself, from its own terrain. On a slope, the walls on the
  uphill side run down to y = 0 too, so they sink into the hill rather than
  leaving the downhill side floating over a gap. Never put y = 0 at the
  anchor's own ground height, or at the average.
- **Use `elevation` only for ground the terrain doesn't show.** Leave it at
  0 for an ordinary building, on a slope or not. Raise the model (positive)
  when it stands on something OSM doesn't map: Liberty on Fort Wood, a wheel
  on a pier. Sink it (negative) when its base is below the street around
  it: a stadium field dug below grade keeps y = 0 at the field, and
  `elevation` is minus the field's depth below the street outside. Never
  move y = 0 off the model's own base to fake either. See Elevation in
  `docs/reference.md`.
- **Nothing important in the bottom of the uphill walls.** Doors, plinths
  and the first band of windows on the uphill side end up below ground, so
  start the facade detail at that side's real ground level.

- **Don't model the ground.** Grass, playing fields, infield dirt, sand,
  paving and water surfaces are already on the map, and a second copy of
  them sits a few centimetres above the terrain and flickers or floats on
  a slope. A stadium is its stands, roofs and towers; the pitch is the
  map's.

**Stairs join what they serve.** A flight ends on a deck, a landing or a door,
with its railing open there, and its foot runs about 0.3 m into the terrain
the map draws. A flight between two loose points hangs in the air, which a
render without ground doesn't show: check it with `--terrain`.

## Windows and facades

- **Windows are slate panels on the walls.** Use the `window` material
  (`#64798a`) as flat panels set on, or just into, the wall they belong to
  (within 0.06 m of it, as Open Landmarks checks). They follow the real bay
  rhythm and storey groups: on a tower, one panel per bay spanning two or
  three floors, with the wall showing between bays and between groups as
  piers and spandrels. Three floors per panel usually calms an 80 px view
  where two shimmers. On a low building, a panel per real window or per
  arched opening.
- **Not a texture, not a stripe, not a dot grid.** No painted window grids;
  no full-height dark stripes from base to crown; no single-floor dot grids
  that shimmer at map distance. If the real building is a glass curtain
  wall, it is a `window` wall with a few pale `trim` mullion and floor lines,
  not a dark slab. Where the real glass reads light and reflective, use a
  lighter `windowVariant` (sky grey-blue, around `#a9bfd1`) so the tower
  reads light as it does in daylight; it still glows at night.
- **Panels never float.** A window panel needs real wall behind it: not past
  a corner, not across a gap, not on a roof.
- **Special windows are flush shapes.** Triangles, portholes and rosettes are
  flat `window` (or `glass`) geometry set into the wall, never spikes or
  cones standing proud.
- **Match the window's real shape.** A pointed lancet is pointed, a
  round-headed window is a semicircle on its jambs, a square window is
  square. Take the head, the width and the sill and head heights from the
  evidence, light by light, rather than one generic window repeated
  everywhere. A pale stone surround around a window is fine where the
  building has one.
- **Tracery is the exception to "no mullions".** Where a big window's
  tracery is what people recognise (a church's great window, its lancets,
  a belfry opening), draw it as a few bold `trim` bars set flush in the
  window: mullions dividing it into its real lights (two to four), the
  fork of Y tracery, a transom or two. Bars 0.14–0.2 m wide, stopped under
  the arch, never poking past it. No cusps, foils or fine glazing grids;
  small windows stay plain panels, a cross of bars at most.
- **Doors and entryways are modelled.** A landmark's real entrances (the
  main portal, side doors, porches, steps and entry canopies) are part of
  how it reads from the street and are drawn, where the evidence shows
  them: door leaves as a flush panel in a door finish (one material, such
  as a muted oak), a pale stone surround, and a glazed fanlight or transom
  over them in `window`, following the real head shape (round, pointed or
  flat). A gabled porch is a small gabled mass; an open canopy is a slab
  on posts, not a solid block. Doors sit at the real ground of their wall,
  not at y = 0. Don't invent a door no evidence shows.

## Translucent glass

Most glass is opaque: a curtain wall is a `window` wall, a glass roof is
`glass`. Only where seeing *through* the glass is the identity, as with a
glass cube, a glass pavilion or a glass entrance kiosk, make it translucent:
give the material an `opacity` (0.2 to 0.35 reads as glass) and the map
draws what is inside through it, faintly tinted.

- Name it `glass` (or `glass-2`, …) so it stays dark at night, and make it
  `doubleSided`, so the far walls read through the near ones.
- Model what is seen through it: the stair, the lift, the logo, the floor.
  An empty translucent box reads as nothing.
- Glass gets more opaque toward edge-on, as real glass does, so a wall seen
  at a slant reads bluer than one seen face on. Glass fins at the panel
  joints use this: seen edge-on they draw as the tinted lines that divide
  the panels, with no steel needed.
- Carry the outline with a thin solid frame: corners, the roof edge, the
  sills. Glass alone has no edges at map distance.
- Tint it: a clear blue such as `#7fc4de` reads as glass where the
  palette's grey-blue `glass` washes out to grey.
- Translucent glass casts no shadow on the map, and nothing is shadowed by
  it. A reader without blending draws it opaque in its own colour, so pick
  a colour that also works as a solid pale glass box (`glass` `#a4c4d9`).
- Use it sparingly: one or two translucent materials per model, never a
  whole tower.

## Bare metal

A few landmarks are bare, shining metal, and drawn matte they look like grey
plastic: Cloud Gate is a mirror. Give such a surface `metal: 1`
(`finish('stainless', 0xe6e9ec, 0.06, 1)`) and it reflects a simple sky and
ground, tinted by its own colour.

- **Only where the real surface is bare, clean metal**, and a photo shows it
  shine: polished or brushed steel, gold leaf, new copper, titanium,
  aluminium. Painted metal, green or brown copper, weathered bronze and lead
  stay matte, and so does metal too small to read. A material's name proves
  nothing: many "copper" roofs are green.
- **Use it sparingly.** It is for the part people know the landmark by: the
  sculpture, the dome, the crown. A mirror draws the eye, so an ordinary
  aluminium-clad tower stays matte and the map stays calm.
- **Roughness says how polished it is**: about 0.05 to 0.1 for a mirror, 0.2
  to 0.3 for gold leaf and polished panels, 0.35 to 0.5 for brushed or
  satin steel and titanium. Over about 0.6 it hardly shines: leave it matte.
- **`metal` is 1 or left out.** Values between are for a surface that is
  part metal, such as fine metal mesh over a wall, and are rare.
- **The colour is the metal's own**, seen in white light: pale neutral grey
  for steel, warm yellow for gold. Don't paint the reflected sky into it, or
  add a darker second material for the shaded side.
- **Check the shape.** A mirror shows every facet, crease and flat spot.
  Curved metal needs smooth normals taken from the true curve.
- **Look at it by day and at night.** At night bare metal is dark, with the
  city's lights along its horizon. Metal that is floodlit in reality takes
  `floodlight` as stone does.

## Reflections in glass

By day, every material named `window*` or `glass*` reflects a sky with soft
clouds over a dark skyline. The renderers draw it (`src/glass-reflection.ts`);
nothing goes in the model, so there is nothing to add to a generator.

- **Give the glass its own colour**, as the photos show it: about two fifths
  of what is seen face on is reflection, and the rest is that colour, a
  little deeper. Don't paint sky or streaks into it.
- **Name only glass `window` or `glass`.** A blank panel or a dark recess
  with that name would mirror the sky too.
- **Large panes show it best.** Mullions and spandrels in front of one sheet
  of glass keep the reflection running across the whole front.

## Colour

- **Start from the shared palette** in `generators/palette.ts`, the
  Open Landmarks material library: `stone` `#efe4d3`, `trim` `#fff0dd`,
  `roof` `#9da6ad`, `metal`, `window` `#64798a`, `glass` `#a4c4d9`,
  `entrance`, `copper`, `patina`, `terracotta`. Most masonry is `stone`; most
  roofs and setback terraces are `roof`.
- **A landmark-specific finish only where colour is identity.** Rose granite,
  red brick, a gold dome, painted red steel, a green copper roof: use
  `finish()` with the photo's hue, but pulled to the palette's lightness, so
  it reads as "the pink one" without being darker or more saturated than the
  stone beside it. A finish replaces a library colour; it doesn't add
  contrast. Large dark surfaces (navy glass curtain walls, dark brown
  brick, black stone) are pulled light. A dark colour that is itself a
  defining feature (a stadium's black towers, a dark spire against pale
  roofs) stays dark enough to read, but no darker than charcoal `#4a4f57`.
- **At most six materials**, each covering a broad region. One colour for
  the whole body is also wrong: walls, windows, trim and roof at least. A
  light (`neon-floodlight` or `neon-lantern`) may be a seventh, so never merge
  two colours to make room for the lamps. A close-up model may use up to
  twelve (see "Close-up models").
- Roof gardens are muted green as a finish; real copper, slate or tile roofs
  use `copper`, `patina` or `roof`.

## The detail bar

Every model gets the same level of detail, whether it is built alone or as
one of fifty in a batch. The size of a batch never lowers the bar; a lead
gives each builder one or two landmarks at a time so it doesn't.

- **List the features first.** From the photos, list what a visitor notices
  from the street and from above at about 100 to 300 m: the three to five
  identity features, then the secondary ones (roof forms and their real
  materials, cornices and string courses, entrances and canopies, colonnades
  with their real column count and pairing, tower stages, domes and
  lanterns, signs, statues as posed masses, a stadium's tiers, roof
  structure, screens and floodlights). Model every item, or say in the
  report why not (no photo shows it, too small for either model).
- **Low model: bold, and it uses the budget.** Everything on the list that
  reads at 200 px, as bold simple forms, with windows as grouped panels.
  A landmark with that many features should use most of the budget; a plain
  slab may stay small.
- **Detail model: one step finer, the same building.** Every landmark whose
  list has features too fine for the low model gets a detail GLB (see
  Levels of detail in `docs/reference.md`): most buildings over about 20 m
  or with ornament, and every stadium, bridge, church, palace, station and
  sculpture group. It adds one step of refinement, not a new style:
  - window panels per bay and storey instead of grouped across storeys;
  - columns, pilasters and piers at their real count;
  - balustrades and railings as a rail on posts;
  - cornices and brackets, dormers, finials and urns that photos show;
  - sculpture with limbs, heads and props as bold masses.
- **Not too fine.** The detail model is the same building seen closer, and
  it must read cleanly at zoom 16 to 18 without shimmer. Still no glazing
  bar on every pane, no bolts, no lettering except famous signs, no thin
  cables except on bridges, no textures, and no ornament no photo shows.
  It usually lands at two to five times the low model's triangles, well
  under the cap.
- **At least three rounds.** Each round puts renders beside photos from the
  same sides and names what still differs. A model is done when what is left
  is only what this bar leaves out or no photo shows.

### Close-up models

A few of the most famous landmarks, the ones people zoom in on, get a richer
detail model. The low model stays as it is and is what everybody sees from
further away, so a close-up model may go past "Not too fine" and the limit
of six materials:

- **Every real window, set back in the wall.** Lights, mullions and floors at
  their real count, with a reveal of 0.2 to 0.8 m. The shadowed reveal is
  what makes a wall look built rather than drawn.
- **What gives the building its name**, at its real count: a crown's rods, a
  cornice's brackets, a skylight's ribs, bowed bays, famous lettering.
- **Real roofs.** Parapets with a back to them, stair heads, plant and
  skylights, since a map looks down.
- **Up to twelve materials**, each one something the photos show. Neighbouring
  finishes stay close in tone, so that the model is calm from a distance.
- **Still no textures and no bolts**, nothing thinner than about 0.1 m, and
  nothing no photo shows. Say in the generator what was estimated.
- **The same budget** as any detail model: 40,000 triangles and 1.5 MB. Spend
  it well: draw a storeyed front as one sheet of glass with piers and bands
  in front of it, and leave out faces nobody can see.
- **Every pane numbered.** The `window*` parts of a close-up model carry
  `_PANES` (see "Night"), so that a map can light single windows in it. The
  kit's `bays`, `bent`, `arch`, `opening` and `glass` number theirs.
- **Dark walls at night.** With real windows to light, leave `_FLOODLIGHT` to
  what is lit in photos and small beside the building: a crown, a sign's
  wall, a spire.
- **Drawn late enough.** Keep `detailZoom` at 17, or 16 for a tower over
  about 150 m, so that fine parts never shrink below a pixel or two.

## Budget

- At most 5,000 triangles for most landmarks; 6,500 for the most complex,
  and never over Open Landmarks' low-LOD cap of 8,000 triangles and 250 KB.
- A detail model (see "The detail bar") stays under Open Landmarks' detail
  cap: 40,000 triangles and 1.5 MB, and usually far below it.
- No textures. Open Landmarks allows none, and its validator rejects them.
- Use 8 to 12 segments per semicircle and 12 to 16 around a full circle.

## How the map lights it

Parchment shades a landmark like its buildings:

- a face turned from the sun keeps about 72% of its colour, so contrast is flat;
- faces pointing up are lifted slightly;
- colours go to the screen as sRGB with no tone mapping;
- there is no texture filtering for geometry, so fine high-contrast detail
  aliases.

Shadows fall on the ground under the model.

## Night

Every landmark is also seen at night, so design its night look on purpose.
Before finishing, ask what is lit on the real building after dark, from
night photos where they exist: a neon or illuminated sign, a lit crown or
spire, floodlit stone, lit windows, cable or lantern lights. Give each the
material or attribute below, and check `bun run preview <id> --night`
beside a night photo. What is dark in reality (glass roofs, unlit walls)
stays dark.

The map lights a landmark at night by glTF material name, the same
convention as Open Landmarks. Colours stay as they are by day; the name
only decides what glows.

- **`window`**: facade windows, which glow warm at night. Punched windows,
  window bands, arched and rose windows, clerestories, and the curtain wall
  of an office or residential tower, which is lit in reality. Names are
  unique in a GLB, so a model with several window colours names the rest
  `window-2`, `window-3` and so on: any name starting with `window` is a
  window.
- **`neon`**: a lit sign that glows in its own colour at night: neon or
  illuminated letters, a sign's lit face, coloured crown lighting. Drawn in
  its day colour by day. Any name starting with `neon` is neon
  (`finish('neon-domino-yellow', 0xe9b93c)`), so a sign keeps its real
  colour.
- **`glass`**: structural glazing that stays dark: atria, skylights, glass
  roofs and crowns, the Rose Center's cube.
- **`entrance`**: a main entrance's doors or glazing, which glow at night.
  Only where the model already has a separate material for it.
- **`lamp`**: light fittings that are part of the landmark's identity at
  night, such as a bridge's cable lights and lantern heads. Parchment draws
  them as warm white points at night and not at all by day; other readers
  draw them in their own colour by day, so give them the fitting's paint
  rather than a bright colour. Any name starting with `lamp` is a lamp. Draw them as small solid beads, a little larger than
  the real fitting, at their real spacing or sparser in a low model, so
  they read as points rather than shimmer.
- **Lamps never use `window` or `glass`**, in either model: both mirror the
  sky by day. Lenses big enough to see by day (a stadium's floodlight racks,
  a mast's lamp panel, a wall lantern) are `neon-floodlight`, the `FLOODLIGHT`
  swatch in `generators/palette.ts`, on their own part in front of the
  housing. Small beads that only matter after dark are `lamp`. The glazing of
  a lighthouse's lantern room is real glass, and stays glass.

Everything else is unlit, unless it is floodlit. A landmark whose stone is
floodlit at night, such as a bridge's towers, carries a `_FLOODLIGHT`
vertex attribute: a float from 0 to 1 per vertex, how much of the
floodlighting falls there. The map washes those surfaces back toward their
own colour in warm white light at night, and ignores the attribute by day.
Set it with `floodlight` on a material in `mesh.ts`, as a function of each
vertex's position and normal, so it can be shaped like the real lighting
(brightest near the fixtures, faces looking up barely lit) and limited to
the parts that are really lit. It costs no material, and readers that don't
know it ignore it. (Parchment also glows painted `window*` textures
by their alpha, for older models; new models have no textures.)

A close-up model says which pane every bit of its glass belongs to, in a
`_PANES` vertex attribute on its `window*` parts: two floats, how many panes
along the wall and how many storeys up. Whole numbers are the edges between
panes, so one sheet of glass behind twenty bays runs from 0 to 20, and a map
that lights windows takes the whole part of the two as the pane's number.
Numbers follow each other along a storey, no two panes of a model share a
number unless it has more than 255 in a storey, and both stay from 0 to 255.
Set `panes` on the material in `mesh.ts`; `panes()` in the close-up kit does
the numbering. Readers that don't know it ignore it.

## Map-painted materials

A landmark's planting and walkways should be the map's planting and
walkways, so they match the park and the path beside them and follow the
map's style, theme and season. Name them by role and the map paints them in
its own colours; the model's colour is only what other readers draw, so give
it a plausible one. Any name starting with the role and a hyphen counts
(`foliage-hedge`), as for `window`.

- **`foliage`**: leaves and planted masses: shrub beds, hedges, the crowns
  of trees a model has to draw. Painted in the map's tree greens, with
  patchy variation, and turned with the seasons.
- **`bark`**: trunks and branches, in the map's bark.
- **`grass`**: lawns and planted ground, in the map's grass. Objects stand
  on it: see below.
- **`path`**: walking surfaces that carry on from the map's own footways:
  a footbridge's or a gangway's deck, a promenade over a structure. Painted
  in the map's footway colour and drawn flat from above, so it meets the
  path at its end without a seam. Objects stand on it too.
- **`path-casing`**: the edges of such a walkway, its kerbs and deck sides,
  in the colour the map draws a footbridge's casing.

Only the faces that look up stay flat; sides and slopes are lit like the
rest of the model.

**Don't bake trees the map can draw.** Where OSM maps trees (`natural=tree`,
`natural=tree_row`) or woods on a landmark's lawns, leave them out of the
model: the map stands its own trees on the model's highest `grass` or `path`
surface over each one, which is the only ground they have on a park built
over water or a roof garden. Baked crowns would draw every tree twice and
couldn't follow the map's style. The same goes for shrubs where OSM maps
scrub, hedges or planting beds: model the ground they grow on (Little
Island's planted mounds are hills in its `grass`) and let the map plant it.
Draw `foliage` only for planting OSM doesn't map, never as a dome or blob
standing in for it. Never list
the trees in `replaces`. Objects never stand on `foliage`, `path-casing`
or any other material, so a tree in a courtyard stays on the ground rather
than climbing onto a roof over it.

## Animation (experimental)

Rides move: wheels turn, coasters run a train and flat rides go through
their cycle. Other landmarks move only where the real one does. This is
outside the Open Landmarks v1 contract. A model that moves must still
read as itself standing still, because that is all a client without
animation will draw.

- **Rigid nodes only.** A moving part is its own glTF node, moved by one
  standard glTF `animation` that sets the node's `rotation` or
  `translation`, with LINEAR keyframes. No skinning, no morph targets, no
  `scale` channels and no cubic splines.
- **The pivot is the node's origin.** Translate the node to the axle or
  hinge and author its vertices relative to that point. A child node moves
  with its parent. The Wonder Wheel's cars are children of the wheel, each
  turned back by as much as the wheel turns, so they hang plumb.
- **Everything else stays in the root node**, untransformed, as in a static
  model.
- **Frame 0 is the static model.** The first keyframe matches the nodes'
  own transforms. Previews, clients set to reduced motion and the server's
  bounds all use that pose.
- **One loop, a few minutes at most.** Keyframe times are in seconds, and
  the last keyframe matches the first so the loop is seamless. A real
  speed is often too slow to see on a map, so pick a livelier one and say
  so in the generator. The Wonder Wheel takes 90 s a turn, against the
  real wheel's 8 to 10 minutes.
- **Same budget.** The triangle count is what is drawn, counting a mesh
  shared by several nodes once per node.

The server sizes a moving node as a sphere about its pivot that holds it
in any pose, so its `height` can come out a little over the real one.

### What moves, and in which file

- **Coasters and flat rides move only in the close-up model** where there is
  one, and the low model stands still. A flat ride with a single GLB moves in
  that one. A coaster with no close-up model gets no train until it has one,
  and one wholly inside a building, such as Space Mountain, needs none.
- **Wheels, carousels and tall towers** (the SkyTower, WindSeeker) may move in
  both, since their motion reads from far off. Both files then keep the same
  loop and pose.
- **A model with an `opening`** carries the same motion in its `.below.glb`
  as in its detail GLB.
- **Room for the keyframes.** They count towards the file's size. A coaster's
  detail GLB with its train stays within 1.5 MB; a flat ride's motion should
  add less than about 100 KB.

### Coaster trains

Build them with `train()` from `generators/coaster-train.ts`. Examples:
`nyc-thunderbolt.ts` (one car), `carowinds-fury-325.ts` (eight cars and an
opening), `heidepark-toxic-garden.ts` (inverted), `wdw-expedition-everest.ts`
(forwards and backwards).

- **One train, empty.** Even where the real ride runs several. No riders.
- **The real train as it is today,** from open photos: its number of cars,
  rows and seats, its spacing, its nose and its colours. Where no open photo
  shows it, draw the maker's standard train and say so in the header.
- **One node per car**, all alike cars sharing one mesh. About 100 to 200
  triangles a car, up to 600 for a ride with a single car. Author it with x
  forward, y to the riders' left and z up, its origin on the rails' tops half
  way along; under an inverted track it hangs below z = 0.
- **It starts standing in the station,** beside the platform, and the loop
  ends there.
- **The speed is worked out, not chosen.** Give the station and lift pace,
  the launches and brakes, and the losses the energy check uses; gravity does
  the rest. Compare the result with the published top speed and ride time. If
  the train stalls, correct the numbers or a wrongly measured height, never
  the shape of a track that matches its evidence.
- **On its rails.** Keyframes stand only where the track bends, so that a car
  is never more than about 0.05 m off its rails or 1.5 degrees off their
  lean; 0.1 m and 2.5 degrees on a long ride that would not fit otherwise.
- **A clear way.** Try the train's full outline, every car, round the whole
  loop. No support, catwalk, roof, wall or sign may be inside it. The real
  train passes, so whatever it hits is drawn in the wrong place or too thick:
  move or thin that, by as little as the evidence allows. Never move the track
  or shrink the train. Where it drives into a building, the wall has a real
  doorway with a dark reveal.

### Flat rides

Take the run from `generators/ride-motion.ts`: `turned` and `pace` for the
turning, `flungOut` for hung seats, `keyTimes` for the keyframes. Examples:
`carowinds-zephyr.ts` (chairs on chains), `carowinds-electro-spin.ts` (arms
that flip), `carowinds-ripcord.ts` (a swing and its cables),
`nyc-slingshot.ts` (cords that stretch), `carowinds-hover-and-dodge.ts` (cars
that drive about).

- **The whole ride, shortened.** It stands for 3 to 6 s, starts, runs, slows
  and stops in exactly the pose it began in, in about 45 to 90 s. A carousel
  or wheel may simply keep turning. A ride known by its raised pose, such as
  WindSeeker, may begin and end there instead.
- **The motion the real ride makes.** Find out from the maker, a ride
  database or photos which parts turn, about which axes, which way (seats face
  forwards), how fast and in what order the arms rise and the cars tip. Don't
  add a flip or a change of direction the ride doesn't make. Use the published
  speed and height where there are any.
- **Free parts obey physics.** Chairs on chains and hung cars swing out as far
  as their speed gives; a swing let go keeps a pendulum's time.
- **Everything stays joined.** Cords, cables and rams can't stretch, because
  there is no `scale` channel: build them from rigid lengths that slide in one
  another or out of sight into the machine. In every frame each arm, rod and
  rope still meets what carries it. If there is no honest rigid way, leave the
  part out and say so.
- **Nothing passes through anything:** platform, fence, booth, canopy, sign,
  column or the next car, at any time in the loop.
- **Close enough keyframes.** No node turns more than about 85 degrees between
  two, or it may go the short way round, and a car on a long arm stays within
  about 0.05 m of its true path (0.15 m on the biggest rides).

### Check it moving

`bun run preview`, `bun tools/view.ts` and the contact sheets draw frame 0
only, so they can't show a fault in the motion.

- Watch the whole loop close up in `bun run viewer <id>`: the start, full
  speed, the stop, and the seam where it repeats.
- Test the clearance with a short script that poses the nodes at 40 or more
  times in the loop, and look at a still of the tightest place.
- Check that adding motion left frame 0 looking as it did, and the low GLB
  unchanged where only the close-up model moves.
- In the generator's header, give the loop's length and say what is known,
  with its source, what is estimated and what was left out or quickened.

## Building a famous or intricate model

Simple buildings can be modelled straight from OSM and a photo or two.
Famous buildings, coasters, towers, rides and sculpture can't: people know
exactly what they look like, and a guess shows. The models that worked here
were all built this way; the ones that failed skipped a step.

### Gather evidence before modelling

Collect at least three kinds of evidence. Write down where each fact comes
from, in the generator's header.

- **OSM.** The footprint, the building parts and their heights, and for rides
  the `roller_coaster=track` ways and the station. Fetch them with the OSM
  API's map call; Overpass is unreliable. Treat OSM as exact where it is
  tagged and suspect everywhere else:
  - heights are often missing or wrong;
  - names are sometimes on the wrong building;
  - a coaster's trace can be simplified or turn the wrong way.
- **Published dimensions.** Height, length, drop, angle, capacity, element
  order. Sources:
  - Wikipedia;
  - RCDB and Coasterpedia for rides;
  - the National Register of Historic Places and local landmark commission
    reports for historic buildings.

  Prefer a published number to a measured one.
- **Photos from several sides.** Wikimedia Commons and Openverse
  (CC-licensed Flickr) for licensed photos, Mapillary for street level. Aim
  for at least one photo per side you model, plus one from above or far
  away.
  - Overhead shots (aerials, or the view from a nearby tower or wheel) are
    the most valuable. They show the plan, the roof and the relative heights
    in one picture.
- **Public-domain aerials.** USGS NAIP orthoimagery (US) and state
  orthophotos give the true plan and roof colours, and shadows give heights.
- **Look-only references.** News, venue and agency photos, historic
  postcards, and photos under non-commercial (NC) or no-derivatives (ND)
  licences may be looked at and described but never copied. Note them
  separately in the header: a model resting on them isn't clean for Open
  Landmarks until licensed photos confirm it.
- **Never commercial maps.** Google, Apple, Bing and Mapbox imagery, Street
  View and photorealistic 3D tiles are not evidence, not even when nothing
  else exists. Their terms forbid deriving content from them, and a model
  shaped against them can't be published as CC0 or contributed to Open
  Landmarks. Where no open evidence exists, say so in the header and keep
  the model plain.

`docs/evidence.md` lists the sources and the tools that fetch them.

### Build in order: massing, then the identifying features, then the facade

1. **Massing.** Block out the plain volumes only: tiers, setbacks, the crown
   envelope, a ride's whole track. Render with `bun run preview` and put each
   view beside a photo taken from about the same direction. Fix proportions
   until the outline matches in every view you have evidence for. Most
   rejected models went wrong here and were never corrected, however much
   detail followed.
2. **The identifying features.** List the three to five things that make
   the landmark recognisable, from the photos, before modelling them. For
   example:
   - Bank of America's silver crown cage;
   - Duke Energy's stone frames, V crown and corner slots;
   - the Cyclone's sign;
   - the SkyTower's flag cabin.

   Model each as clean, simple geometry, then check each one against the
   photo it came from.
3. **The facade,** per the rules above: window bays, colour, trim.
4. **Phone size.** Check the 200 and 80 px views. If the identifying
   features vanish, make them bigger or bolder, not more detailed.

### Compare like with like

Put the photo and the render side by side at the same angle, rendering
the model from the photo's viewpoint if `bun run preview`'s fixed views don't
match. A render from the wrong side proves nothing. Name
what differs before calling a model done. Every review here found something
the builder hadn't seen.

### Roller coasters and other rides

Use `generators/coaster-kit.ts`. A coaster's generator should be
almost all data.

- **Plan.**
  - Start from the OSM track ways, chained in ride direction, and check the
    chain against an aerial.
  - If the trace is simplified, too short or turns the wrong way, redraw it
    over a public-domain orthophoto. Keep OSM's turnarounds where the photo
    confirms them. The real track length is the check.
- **Element list.**
  - Write the published elements in ride order: lift, drops, hills, turns,
    inversions, brakes.
  - Place each at a position along the track from its shape in plan.
    Turnarounds are the tight curves, and an airtime hill is a straight
    stretch between them.
  - Use published heights, measured above the local ground, which may slope.
- **Energy check.** The kit checks that no hill is higher than the train can
  reach, allowing for friction of 2 to 3% of the lift height per 100 m, and
  that it never stalls. Modelled top speed and track length should land
  within a few percent of the published figures.
- **Smoothness.**
  - Heights must be smooth over the track's length: crests are rounded,
    drops have a straight steep section, and pull-outs have a large radius.
  - Banking follows speed and curvature, and changes gradually.
  - The kit flags kinks and sudden twists. Fix every flag: a kinked first
    drop is the first thing anyone notices.
- **Structure, low model.** The track is a broad ribbon in its real rail
  colours, never two thin rails. Supports are chunky columns or A-frames in
  their main real places, never lattice. A wooden coaster's trestle is broad
  walls with large regular openings.
- **Structure, close-up model.** Every coaster gets one, with `detailZoom: 16`.
  - Two rails at their real gauge on their real spine or ties, with the cross
    ties, the lift chain or launch, and catwalks with handrails on the lift
    and brakes. Nothing thinner than about 0.1 m.
  - Each support in its real place and form (column, A-frame, bent, lattice
    tower), measured from lidar or an aerial where there is one. It reaches
    the track at its head and a footing in the ground at its foot.
  - **Wooden coasters are stylised a little**, so that the timber reads as
    beams and doesn't shimmer: posts, ledgers and diagonals about half as
    thick again as the real ones, at their real spacing. `coney-island-cyclone.ts`
    shows the look.
  - Share the helpers in `heidepark-krake.ts` (`fineTrack`, `support`, `legs`,
    `catwalk`, `clearOf`, `openWalls`) rather than writing them again.
- **Station.** Its real roof, platforms and stairs, with a doorway wherever the
  track passes a wall. Stairs join the platform and the ground (see "Ground").
- **Dives below ground.** Where the track runs into a pit or tunnel the map's
  ground would hide, cut it in with an `opening` (see Openings in the ground in
  `docs/reference.md`), as Fury 325 does. Not for ground that merely slopes.
- **Triangles.** Rough guide, low / close-up: a kiddie coaster 800–2,000 /
  3,000–9,000; an ordinary steel one 3,000–4,500 / 10,000–20,000; the biggest
  and wooden ones 4,500–6,500 / 20,000–35,000.
- **The train** runs in the close-up model: see "Coaster trains" under
  Animation.
- **Photo matching.** Match renders to at least two photos from known
  positions, and check the hills line up.

### Towers, rides, sculpture and signs

- **Towers keep their real stages and parapet.** Model a tower's stages as
  the evidence shows them: a wider lower stage with a ledge where it steps
  in, the belfry openings at their real height and shape, string courses,
  and the parapet as it is (solid, crenellated, raised at the corners).
  Never add pinnacles, spirelets or finials that no photo or source model
  shows.
- **Small, famous objects** (sculpture, statues, signs, vehicles) can spend
  more of their budget on detail. Keep every part a bold, simple mass that
  reads at 200 px. Real dimensions and the real pose matter more than
  surface detail.
- **Moving rides** (wheels, observation cabins, rotating sculpture): build
  the moving part as its own node from the start, with its pivot on the real
  axle or hinge, and make it move (see Animation). Give it a detail that shows
  the motion, such as the flag stripes on the SkyTower's cabin. For a flat
  ride, model the ride at rest first, get that right, then add the run.
- **Famous signs** (the Cyclone, a theatre marquee, the Pepsi-Cola sign)
  may carry their lettering when the sign is the landmark, and note the
  exception in the generator. Other marquees and signs are plain boxes.
  - **Copy the real letterforms.** Trace each letter from a licensed photo
    of the sign: script stays script, serifs stay serifs, a condensed
    sans stays condensed, and the letters keep their real spacing, slant
    and baseline curve. Never a pixel, 5 × 7 grid or generic block font,
    and never a texture.
  - **Build them with `generators/lettering.ts`.** Draw each letter's
    centre-lines with `Pen` (lines, Bézier curves, arcs) and extrude them
    with `strokes` at the real stroke weight. Bend `place` to follow a
    curved canopy or drum. End stems and bars at the same cap line and
    baseline and draw a word in one call: `strokes` then makes every
    letter equally tall and trims the points. For letters drawn one call
    each with stems already drawn to their full height, pass the bars'
    heights as `lines`; do the same when thick stems and thin serifs are
    separate calls, so no stem stands out past its serif. Stars, arrows,
    braces and drawings are not letters: pass `figure: true`, which keeps
    their square ends and tips.
  - **Bold enough for a phone.** If the word vanishes at 200 px, thicken
    the strokes and the depth a little rather than adding detail. Compare
    the letters with the photo side by side, as for the rest of the model.

### Report the doubts

Every generator header lists what is measured, what is published, what is
estimated and what is invented. Name the estimates: a height from a shadow,
a side no photo shows, an OSM tag that looked wrong. Whoever picks the model
up next, or reviews it for Open Landmarks, needs to know which parts to
trust.

## Reworking an approved model

Once a model's silhouette and crown have been approved, they are fixed. A
later restyle, such as bringing an older model up to the current facade
rules, changes only the facade treatment and the colours.

- Read the old generator and render the old model before changing anything.
  Keep every form it got right.
- Lidar may correct a height that is clearly wrong. Scale the approved form
  to the measured height. Don't redesign it from the point cloud.
- Change the massing only where lidar or photos show the old shape is
  clearly wrong. Record the evidence for each such change in the header.
- The rework must look more like the photos than the old model did, never
  less.

The reworks of Truist Center and Bank of America Corporate Center were
rejected for breaking this. Their crowns were re-derived from lidar: Truist
lost its gables and BoA's top was reshaped.

## Rejected looks

Each of these was built, reviewed and rejected. Don't repeat them.

- **Pale "harmonised" colours.** Models came out plain white. Colours come
  from daylight photos, pulled to the palette's lightness.
- **Painted window grids and thin dark stripes.** They read as prison bars
  and shimmer. Windows are broad panels between bevelled piers.
- **Per-floor pinstripes and window dot grids.** Group panels across two or
  three storeys.
- **Ovals where the building has semicircles,** as on the Chrysler crown.
- **Ornament off the ends of the building:** arches wider than their face,
  spikes or cones near corners.
- **Asymmetry on a symmetrical building,** such as a terrace on one side of
  the Empire State Building only.
- **3D spikes for flush windows.** The Chrysler's triangular windows are
  flat inset triangles.
- **A boxy stepped tower with pinstripes and a tall spire cluster** for Bank
  of America Corporate Center. The real one has a rounded bullet top, a
  short spiky coronet and pale granite with punched windows. It was merged
  from a contact sheet without opening the reference photos.
- **A rework that redesigns an approved crown** (see above).
- **Invented pinnacles and generic windows on a church.** Myers Park
  Presbyterian's first pass gave its bell tower cone pinnacles it doesn't
  have and drew every opening as the same plain lancet, losing the
  two-stage tower, the Y-traceried lancets, the round-headed windows and
  every door. Read each opening's shape from the evidence.

## Checking a model

Run `bun run preview <id> [out-dir] [photo.png ...]` (out-dir defaults to `preview/<id>/`).
It renders the model with the map's lighting from the south, west, a high
south-west three-quarter (the usual phone view), the north-east, above, and
at phone sizes of 200 and 80 px. Give it PNG photos to get side-by-side
comparisons. For a photo that matches none of the fixed views, render the
model from the photo's side with `bun tools/view.ts` and pair the two with
`bun tools/montage.ts`. `bun run viewer <id>` opens the model in 3D and on
the map, to look for faults the fixed views miss. Look at every view and check:

- the silhouette and proportions match the photos;
- the colours match the photos, material by material;
- it is symmetrical wherever the building is;
- nothing pokes past an edge or a corner;
- it still reads as itself in the 80 px view.

Every face is wound counter-clockwise seen from outside: the map culls back
faces by winding, so a face wound inward is see-through on the map even
when its normals light it correctly. `Part.tri` winds faces to agree with
any explicit normals it is given, the preview culls by winding as the map
does, and `bun run validate` rejects a model with surfaces wound inward.

`bun tools/glb-stats.ts <id>` checks the budget: triangles, size, material
count, and that the lowest point is at y = 0.
