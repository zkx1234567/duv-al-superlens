# Contributors

This lists who did what in this repository. It records contributions to the **files here**; it is not an author list for the paper. AI tools are not authors of the paper (see the note at the end).

## Author

- **zkx1234567 (repository owner)** — research design, all FDTD simulations (Ansys Lumerical), data, figures, and the manuscript. Sole author of the paper at present.

## AI tools used

| Tool | Model | What it did | Where it is recorded |
|---|---|---|---|
| Claude Code (Anthropic) | Claude Fable 5.2, Claude Opus 5.5 | Restored the project from the archive; checked the manuscript against the data (279 table cells); built the teacher review package; v4_3 language polish and LaTeX fixes; the presentation HTML; set up this repository, `AGENTS.md`, `docs/HANDOFF.md`; v4_4 corrections, invariant checks, review of every Antigravity edit, and the VSCode builds. | Commit co-author lines; `docs/HANDOFF.md` log; `deliverables/review_package_20261112/verification_20261112/`; `tools/` |
| Codex CLI (OpenAI) | gpt-6.2-astra | Read-only review before the first push (2026-12-02). Found licensing parameters in the Lumerical engine logs, the misclassified infeasible sensitivity case, the h16/h17 mesh-change wording, and the FSP size error. Made no file changes. | `docs/HANDOFF.md` log |
| Antigravity CLI (Google) | gemini-4-neon-high | Language polish of revision v4_4 (29 main-text and 13 supplement paragraphs), under fixed rules that forbid changing numbers, citations, tables, equations or claims. No file access. | `revision_v4_4/evidence/*_polish_log.json`; `docs/HANDOFF.md` log |

Every AI edit was checked before it was accepted: numbers, citations, cross-references, tables, equations and the bibliography are verified by `tools/check_invariants.py`, and the scientific wording was reviewed by hand. The scientific content, data and conclusions are the author's.

## Note on the paper

Under the policies of arXiv and most journals, AI tools cannot be listed as authors, and the authors remain responsible for all content. If required by the target journal, the use of these tools should be described in the acknowledgments or methods section of the paper.
