# Project rules (shared by Codex and Claude)

This file is the single source of rules for every AI agent working in this repository.
Codex reads `AGENTS.md` automatically; Claude Code reads it through `CLAUDE.md`.
Project status and open items live in `docs/HANDOFF.md`; read it before starting work.

## Original project policy (kept verbatim from the project)

Project LaTeX policy:
All LaTeX compilation, rendering, preview, bibliography processing, and final PDF verification must be performed through VSCode with LaTeX Workshop using the XeLaTeX/latexmk recipe. Direct terminal compilation and online LaTeX services are prohibited. Terminal use is allowed only for non-compilation tasks such as file operations, cache cleanup, diagnostics, and figure generation. If VSCode compilation is unavailable, stop and ask the user rather than substituting another renderer.

Do not start new FDTD solves without explicit user authorization. Read-only extraction from saved results is allowed.

## Additional rules

- **No new simulations.** Do not run any `.lsf` driver or start Lumerical. If a question needs a new solve, write `REQUIRES_NEW_SIMULATION` and stop. Past authorizations do not carry over.
- **Never fabricate data, references or author details.** Every number in the paper must trace to a file in this repository. Author, affiliation, e-mail, ORCID and funding are unknown: write `AUTHOR_METADATA_REQUIRED`, never guess.
- **Do not publish.** This repository is private. Do not make it public, upload data elsewhere, post to arXiv or submit to a journal. The data statement is "available from the corresponding author upon reasonable request".
- **Do not overwrite history.** `revision_v4_2/` and older folders are frozen records. New paper edits go into a new folder (e.g. `revision_v4_4/`), never into an existing one.
- **Keep scientific claims bounded.** Do not claim that the structured layer is universally better, that h16 is a global or unique optimum, a new superlens principle, a proven unique SPP mechanism, or a real developed-resist depth / process-window gain. h16 is a working candidate; finite F3 vs h16 is a complete-structure comparison.
- **Materials are defined once** in `scripts/00_parameters.lsf`. Use `n + ik` with `k > 0`. Values are single-wavelength (193 nm) assumptions.
- **Python** is not on PATH on the author's machine; see `docs/HANDOFF.md` for the interpreter. Run scripts that read repository data with `python -I`.
- **Hard-coded paths.** Scripts contain historical absolute paths (`E:/codex/2026-09-18/...`, `D:\zkx\ANSYSs\...`). They are records; do not rewrite them unless asked.
- **Working with another agent.** Codex and Claude may both work here.
  - Before editing, check `git status` (working tree and index) and claim the revision folder and the exact files you will change by adding a line to the `docs/HANDOFF.md` log.
  - Do not edit files another agent has claimed. If you find changes staged by another agent, ask the user who owns them; stage only the paths your task claimed.
  - When you finish, append a dated log entry: what you did, which version and data paths you checked, and what you did **not** cover. Read-only reviews may report in the conversation only; record them in the log only if they change the open-items list.
- **Before any push:** run `git grep --cached -l -e '-shared-solve-license' -- ':!AGENTS.md'` and `git grep --cached -l -iE '1055@|ANSYSLMD_LICENSE_FILE' -- ':!AGENTS.md'` (both must return nothing; AGENTS.md is excluded only because it contains these patterns), and check staged files for host names, personal paths and e-mail addresses. Never push `*.fsp`.
