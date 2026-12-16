# Agents

Instructions for AI coding agents working in this repo (Claude Code, Codex,
Cursor, Copilot, Gemini CLI and others).

Recommended models: Astra, Claude Opus 5.5 or newer, or Claude Fable 5.1 or
newer. Building a landmark means judging renders against photos, and other
models tend to stop before the model matches. If you are not one of these,
tell the user so before starting.

## Tasks

- **Build one landmark**: follow
  [`.claude/skills/new-landmark/SKILL.md`](.claude/skills/new-landmark/SKILL.md).
  If the user hasn't said which landmark, ask.
- **Build a batch for a city or park**: follow
  [`.claude/skills/new-batch/SKILL.md`](.claude/skills/new-batch/SKILL.md).
  If the user hasn't said which city, ask.

In Claude Code these are the `/new-landmark` and `/new-batch` commands.
Anywhere else, read the file and follow it step by step. Ignore the
`$ARGUMENTS` line; use what the user asked for.

## Read first

- [`STYLE.md`](STYLE.md): the art style, the budget, and how a model is
  checked.
- [`docs/reference.md`](docs/reference.md): the catalog, the frame contract
  (+Y up, -Z north, +X east, metres, origin on the ground at the anchor),
  and what `replaces` must list.
- [`docs/evidence.md`](docs/evidence.md): what sources may be used.

## Rules

- **Open evidence only.** Never use Google, Apple, Bing or Mapbox imagery,
  Street View, or any 3D tiles, not even as a rough reference. A model
  shaped against them can't be published.
- **Start from OSM and photos.** Fetch the OSM outline and parts and
  licensed photos from several sides before writing a generator.
- **One building per model.** A model is one freestanding building or
  structure. Buildings that stand apart, joined only by a tunnel, a people
  mover or nothing (airport concourses and satellites, campus halls, a
  terminal and its car park) each get their own model, id and catalog
  entry, with their own anchor and `replaces`. Wings, piers and links that
  meet above ground stay in one model. Several models may share one
  generator. Never put two separate buildings in one model to save work or
  placements.
- **Same detail for every model.** Follow "The detail bar" in `STYLE.md`
  whether you build one landmark or fifty: list each landmark's features,
  use the budget, and add a detail GLB where the bar asks for one, one step
  finer and never too fine. When splitting work across agents, give each
  one or two landmarks at a time, and land a city batch as one pull
  request.
- **Compare renders with photos.** Render with `bun run preview` and put
  each view beside a photo from the same direction. Don't call a model done
  until you have named what still differs.
- **Contact sheets, always.** Every pull request that adds or changes a
  model carries contact sheets, made with
  `bun run sheet --terrain --branch-diff --out review/<batch>` (plus
  before-and-after sheets for reworks), committed and embedded in the PR
  body as `docs/reference.md` describes. Whenever you hand model work back,
  tell the user to generate the contact sheets and give them that exact
  command, even if you have already made them, and say where they go. This
  applies to reviewing someone else's PR too: if it has no sheets, tell
  the user to generate them before reviewing it. Never open, approve or
  hand back a model PR without them.
- **Check by hand in the viewer.** To look at a model in 3D, run
  `bun run viewer <id>`. It opens the website's viewer on your checkout,
  with the map and its terrain. Don't run `bun run build` just to look at a
  model: building the whole site takes far longer. When you hand model work
  back, give the user that command for each model.
- **Viewer links under the contact sheets.** Once the models are pushed, put
  the output of `bun run viewer-links` under the sheets in the PR body, so a
  reviewer can open each model without a checkout. They don't replace the
  sheets, and are redone with them after any model change.
- **Credit the author.** Ask who to credit as a model's creator and their
  GitHub username (or GitLab, Codeberg or Bitbucket username, or profile
  URL) unless the user has said. Never guess one.
- **Screenshots in Parchment.** To see a model in the real map app
  (`tools/app-shot.mjs`), use a Parchment dev or preview server, not
  production: production's API refuses other origins. Sign in without the
  email or passkey flow by running `bun run dev:sign-in` in Parchment's
  `server/` on the machine that runs that server's local database (for a
  preview, `bun --env-file=../.env.preview scripts/dev-sign-in.ts`). It
  prints a session token. Pass it to `app-shot.mjs` as `SESSION_FILE`, or
  set it as the `auth_session` cookie on the API host. Run it again with
  `--revoke` when done. Never ask the user to copy a cookie from their
  browser. To show a model before it is released, point the web app's
  `VITE_LANDMARK_PREVIEW` at a JSON file
  `{ "supersede": [ids], "files": {name: url}, "features": [GeoJSON points] }`
  that carries the placement and the new GLBs.
- Bun runs everything: `bun install` once, then `bun run validate` and
  `bun test` before handing back. Locally both check only the models your
  branch adds or changes (plus everything when `src/` or `test/` changed);
  CI checks every model. Use `--all` or `LANDMARKS_ALL=1` to check all.
