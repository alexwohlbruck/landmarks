# Agents

Instructions for AI coding agents working in this repo (Claude Code, Codex,
Cursor, Copilot, Gemini CLI and others).

Recommended models: Astra, Claude Opus 5.6 or newer, or Claude Fable 5.1 or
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
- **3D preview links and contact sheets, always.** Every pull request that
  adds or changes a model starts its body with the output of
  `bun run viewer-links`, then its contact sheets from
  `bun run sheet --terrain --branch-diff --upload --out preview/sheets`,
  both run once the PR is open, as `docs/reference.md` describes. The links
  open the models in the website's 3D viewer at the PR's newest push. The
  sheets go up as assets of the `review-images` GitHub release, never into
  the repo: never commit images (contact sheets, renders). Redo the sheets
  after any change to a model.
  When you hand model work back, give the user the PR's viewer link
  (`https://landmarks.barrelman.dev/viewer.html?pr=<number>`), or
  `bun run viewer <id>` before there is a PR. When reviewing someone else's
  model PR, open it the same way.
- **Credit the author.** Ask who to credit as a model's creator and their
  GitHub username (or GitLab, Codeberg or Bitbucket username, or profile
  URL) unless the user has said. Never guess one.
- **Credit the artists and architects.** When a model depicts someone's art
  or architecture (a mural, a sculpture, a designed building or bridge), add
  them to its `credits` with a `role` that says what they made and a checked
  `url` to their website or biography page, such as Wikipedia. Never guess a
  name or a link. See `credits` in [`docs/reference.md`](docs/reference.md).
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
