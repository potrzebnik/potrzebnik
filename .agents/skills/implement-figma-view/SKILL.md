---
name: implement-figma-view
description: Implement a responsive, frontend-only view from paired desktop and mobile Figma node URLs using the repository's local Figma scraper. Use for new or replacement UI in this repository when the result must use local/static content and must not add backend or application API work.
---

# Implement Figma View

Turn two scoped Figma frames into one responsive implementation. Acquire the
design context in the main thread, make the implementation decisions there,
then delegate the code changes to exactly one subagent.

## Boundaries

- The only permitted external API access is through the two Figma scraper
  invocations. Do not add or call application APIs, route handlers, server
  actions, databases, authentication services, or other backends.
- Use local/static content and local assets in the implemented view. Local
  React state is allowed for visual interactions.
- Do not edit `src/app/api`, `src/db`, `src/write`, authentication modules, or
  backend configuration. Frontend routes, `src/components`,
  `src/app/globals.css`, `public`, and co-located Storybook stories are in scope.
- Never read, print, copy, or forward the Figma token. The implementation
  subagent must not access the token file or run the scraper.
- Do not spawn an implementation subagent until both exports have succeeded
  and the implementation plan is decision-complete.

## 1. Gather the task and check prerequisites

Work from the repository root. If the original request does not identify the
target view and intended route or integration point, ask for that information
before consuming Figma requests.

Use these fixed local dependencies:

- Scraper: `.temp/figma_scraper_new/figma_scraper.mjs`
- Token file: `.temp/figma_scraper_new/.env`
- Token variable: `FIGMA_TOKEN`

Confirm the scraper and token file exist and Node.js is version 20 or newer.
Check that `FIGMA_TOKEN` is non-empty without emitting its value, for example:

```bash
node --env-file=.temp/figma_scraper_new/.env \
  -e "process.exit(process.env.FIGMA_TOKEN ? 0 : 1)"
```

If the check fails, ask the user to add a Figma Personal Access Token with
`file_content:read` permission to the ignored file as
`FIGMA_TOKEN=figd_...`. Wait for confirmation and recheck. Do not ask the user
to paste the token into chat.

Create a unique ignored working directory and retain its absolute path for the
plan and handoff:

```bash
mkdir -p .temp/figma_scraper_new/runs
mktemp -d .temp/figma_scraper_new/runs/figma-view.XXXXXX
```

Use the returned directory path explicitly in later tool calls; shell variables
do not persist between independent shell sessions. Do not delete previous runs.

## 2. Export desktop, then mobile

Ask for the desktop Figma URL first. Before any network call, require a
`figma.com` URL containing `node-id`; reject whole-file URLs locally. Quote the
URL when passing it to the shell.

Run the desktop export once:

```bash
node --env-file=.temp/figma_scraper_new/.env \
  .temp/figma_scraper_new/figma_scraper.mjs \
  "$DESKTOP_URL" --out "$RUN_DIR/desktop.json"
```

The variables in this example are placeholders. Substitute the quoted URL and
the explicit run-directory path in the actual command rather than assuming
they persist from an earlier shell call.

Validate that the output uses `figma-llm-export@2`, has a selected node, a
non-empty document, and a positive node count. Extract the temporary
`preview.pngUrl` without printing the surrounding JSON and immediately
download it to `$RUN_DIR/desktop.png`. If the preview is unavailable, retain
the JSON and explicitly note that visual comparison is degraded.

Only after desktop succeeds, ask for the mobile Figma URL. Apply the same URL
checks and run the scraper once with output `$RUN_DIR/mobile.json`; download
its preview to `$RUN_DIR/mobile.png`.

Do not automatically rerun a failed export. The scraper documents three
requests per selected frame, so the desktop/mobile pair may consume six Figma
requests. Surface the failure and wait for the user to correct the token, URL,
permissions, or rate limit before another full attempt.

Compare the exports' file identity, frame names, hierarchy, content, and source
dimensions. If they do not appear to be variants of the same view, ask the
user to confirm or replace the mismatched link before continuing. Download any
temporary image-fill assets that the implementation will need into the run
directory now, so the subagent can work without network access and copy them
into `public` under meaningful filenames.

## 3. Build the implementation plan

Inspect both JSON files and preview PNGs at original detail. Inspect the target
route, nearby components and stories, reusable UI primitives,
`src/app/globals.css`, and existing assets. Treat the repository as the source
of truth for stack and conventions.

Create a decision-complete plan that states:

- the route/view integration point and component hierarchy;
- which existing primitives and composites will be reused or extended;
- desktop and mobile layout measurements plus fluid behavior between the two
  source widths;
- typography, spacing, colors, radii, borders, and any new global design
  tokens;
- local content, localized assets, accessible semantics, and visual/local-state
  interactions;
- files or frontend subsystems expected to change;
- stories, verification commands, and visual acceptance criteria.

Prefer Figma auto-layout and constraints over absolute positioning. Use
`next/image` for raster images, existing UI primitives for controls and text,
and Tailwind design tokens rather than literal colors in components. Reuse
existing components before introducing new abstractions. Do not invent remote
data behavior or navigation destinations; ask the user only when unresolved
behavior would materially change the result.

Share the completed plan with the user as a progress update, not as the final
response, because implementation continues immediately.

## 4. Delegate implementation

Spawn exactly one implementation subagent with `fork_turns: "none"`. Give it a
fresh, bounded context without relying on inherited conversation history. Do
not override the model or reasoning effort. The prompt must include:

- the complete implementation plan and acceptance criteria;
- the target route or integration point;
- absolute paths to `desktop.json`, `mobile.json`, both preview PNGs when
  available, and all localized temporary assets;
- the allowed frontend scope and the explicit backend/API exclusions;
- instructions not to read `.env`, run the scraper, or use network access;
- repository conventions discovered during planning;
- the requirement to implement, visually inspect, test, and report changed
  files and command results.

Tell the subagent to preserve unrelated worktree changes and make no unrelated
edits. It owns all implementation edits for this workflow. Wait for it to
finish, inspect its diff and reported validation, and compare the result at the
desktop and mobile source widths against the downloaded previews. Send focused
follow-up instructions to the same agent if the implementation or evidence is
incomplete; do not spawn additional writers.

The expected validation baseline is:

```bash
pnpm check
pnpm test:storybook
pnpm build
```

New or materially changed reusable components need Storybook stories covering
desktop and mobile states. If a command cannot run for an environmental reason,
the subagent must report the exact blocker and the checks it did complete.

Finish with a concise summary of the implemented view, changed files, visual
verification, test results, and any genuine remaining limitations. Never
include the token or `.env` contents.

If the active collaboration mode or permissions prohibit code edits or
subagent spawning, present the completed implementation plan and state the
specific blocker instead of pretending the workflow continued.
