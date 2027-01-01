[English](FEATURES.md) | [Português (Brasil)](FEATURES.pt-BR.md)

# Feature map

The app is a single static page with five tabs (STEP 0–4). Flows and the user-facing actions inside each:

## Setup (`panel-setup`, tabs: setup)
- Configure AI workspace: provider, model, base URL, API key (session-only by default; "remember" opt-in).
- Privacy consent before any CV text is sent to a provider.

## Profile (`panel-profile`)
- Upload/drop a CV or paste text → `refreshProfileFromCv` parses and rebuilds profile + search criteria (asks before clearing STAR stories).
- Clear profile resets form to blank fresh-page values.

## Search (`panel-search`)
- Configure job boards (add/edit/remove, shared `boardError` validation; supported ATS: Greenhouse, Ashby, Lever, Workable, SmartRecruiters, Recruitee, Gupy, manual).
- Run search → progress bar → per-board status → errors shown per company → results rendered with fit score / coverage / cluster.
- Display filters (min score, search text, role/location/state filters, pagination) → quick view or fit-analysis dialog per job (`jobDialog`).
- Export actions are in the agent tab, not here.

## STAR (`panel-star`)
- Prepare STAR drafts from CV (+ optional target role): explicit privacy consent; asks before replacing existing stories; stories marked `draft: true` / `status: draft`.
- Add/edit/delete stories; mark verified; export.

## Agent workspace (`panel-agent`)
- Preview files (AGENTS.md, CLAUDE.md, README, candidate-profile.json, jobs.json, star-stories.json, prompts) — every download is in-session.
- Export as ZIP or individual files, or select specific files.

## Dialogs / global
- `boardDialog` / `editBoardDialog` (Add/Edit board), `jobDialog` (Job details / Quick view), per-file agent preview.
- Session: `clearSession` resets search criteria to fresh-page defaults; `deleteKeys` clears saved keys.
