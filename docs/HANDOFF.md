# Handoff: 193 nm Al superlens paper

Shared status file for Codex, Claude and the author. Rules are in `AGENTS.md`.
Update the **Log** at the bottom whenever you finish a piece of work.

## The paper

**Title:** Contrast-depth persistence and edge-uniformity trade-offs in a 193 nm aluminum superlens with a structured dielectric matching layer

**Claim, bounded:** in the tested periodic model and the 13-point homogeneous-index family, the structured SiO₂ candidate h16 has a larger contrast-decay depth (d₀.₃ = 13.786 nm vs 9.677 nm SiO₂ baseline and 11.392 nm best homogeneous control F3) but lower total transmission (0.13694 vs 0.19317). In the finite nine-line model h16 keeps higher central contrast at 10 nm but has worse shallow-edge linewidth and peak alignment. Extending the matching layer partly restores edge linewidth, not peak alignment.

**Authorship:** currently a single author (the repository owner). A supervisor is expected to review and revise the paper and then be listed as an author / corresponding author; this has **not** happened yet. Do not add any name.

## Where things are

| What | Path |
|---|---|
| Latest manuscript (errors 1–2 fixed, Antigravity polish, built 2026-12-02) | `revision_v4_4/main_v4_4.tex`, `.pdf` (10 pp) |
| Latest supplement | `revision_v4_4/supplement_v4_4.tex`, `.pdf` (8 pp) |
| Previous polished version, frozen | `revision_v4_3/` |
| Polish/check tools | `tools/` (`make_v44.py`, `agy_polish.py`, `check_invariants.py`, `finalize_v44.py`) |
| Previous version, frozen | `revision_v4_2/` (PDFs: `论文初稿.pdf`, `附加数据图表.pdf`) |
| Figures used by v4_3 | `revision_v4_3/figures/` (same files as v4_2) |
| Figure script | `revision_v4_2/plotting/figures_v42.py` |
| Core data (CSV/TXT) | `paper_latex_origin/source_data/` |
| Material config + LSF scripts | `scripts/` (`00_parameters.lsf` first) |
| Uniform-index & termination LSF | `audit_20260926/p0_protocol/scripts/` |
| F3 stability / finite F3 LSF | `paper_revision_v4/scripts/` |
| Chinese one-page brief | `revision_v4_2/193nm铝超透镜中文研究简报.docx` |
| Teacher review notes, manifest, checks | `deliverables/review_package_20261112/` |
| Animated presentation (single HTML) | `deliverables/presentation/193nm铝超透镜_研究汇报.html` |
| Old baseline README (Priority 1–9 history) | `docs/history/README_baseline_v2.md` |

**Not in this repository:** the 1291 `.fsp` model files (14.38 GB = 13.39 GiB of raw field data). They exist only in the original archive `2026-09-18.zip` on the author's machine. Also excluded by `.gitignore`: historical `.zip` archives, LaTeX caches, Ansys licensing logs, **all Lumerical engine logs under `models/`** (they record licensing session parameters), a third-party `docx-preview.min.js` used for QA, and the `paper_latex_origin/qa/` page images. Those files remain in the local restore `E:\Claude\DUV_restore\`.

## Verified (2026-11-12/13)

- v4_2 PDFs correspond to the v4_2 sources (latexmk MD5 match); v4_3 was built in VSCode with LaTeX Workshop (XeLaTeX via latexmk): no undefined references, no overfull boxes, all fonts embedded, no Type 3.
- The verification script checked 279 numeric table cells of v4_2 against the CSVs with zero hard mismatches (`deliverables/review_package_20261112/verification_20261112/verify_numbers.py`). It did not cover the materials table, the mesh-override table, or the 8 nm row of the thickness table. v4_3 table bodies are identical to v4_2.
- h17 vs h16 traced to raw depth curves (2026-12-02): `results/meta_final_validation/meta_final_mesh_20260924_r01_m3/g2_full_C_depth.csv` (h17) and `g3_…` (h16) give d₀.₃ = 13.801448 / 13.785648 nm, difference 0.015800 nm.
- Derived numbers in the text (42.5 %, 21.0 %, harmonic ratios, finite d₀.₃, termination increments, absorbed-power thresholds) recomputed and consistent.
- v4_3 changes vs v4_2: language polish (29 + 10 paragraphs) and LaTeX format fixes only; numbers, citations, labels, figures unchanged (checked by script).

## Errors found in the manuscript (1 and 2 fixed in `revision_v4_4/` on 2026-12-02; v4_3 and older keep them)

1. **"Two etch-depth settings are infeasible"** (main_v4_3.tex, Sensitivity limits; same in supplement). The records show one etch case (+2 nm, etch 18 nm > 17 nm layer; `results/meta_tolerance/meta_tolerance_20260925_r01/lane2_geometry.csv`, point12) and one **upper-layer thickness** case (−2 nm, layer 15 nm < 16 nm etch; `lane1_geometry.csv`, point23). Both are infeasible because the etch exceeds the layer, but only one is an etch-depth setting.
2. **"The largest observed h16/h17 depth change over the tested local refinements is 0.069 nm."** 0.069 nm is the change between the two finest meshes (0.10 → 0.075 nm). The coarser step (0.15 → 0.10 nm) changed d₀.₃ by 0.104 nm (`results/meta_final_validation/mesh_comparison.csv`). Suggested wording: "the change between the two finest local meshes is 0.069 nm". The conclusion (h16/h17 unresolved) is unaffected.
3. The review package README and earlier notes give the FSP size as "~13.7 GB"; correct value 14.38 GB (13.39 GiB).

## Not verified / open

- Finite offset diagnostic ratios 0.978 / 1.073 and no-Al / TE control statements: direct records exist (`results/meta_finite/meta_finite_offset_diagnostic_20260925_r01/threshold_diagnostic.csv`, `results/meta_mechanism/meta_controls_20260924_r01_g2/metrics.csv`), not yet re-checked value by value.
- References not re-checked online since September; full texts not re-read.
- Figure S1 field maps (Lumerical JPEGs): oversized title text, no (a)/(b) labels.
- `AUTHOR_METADATA_REQUIRED`; target journal undecided; no public data DOI.

## Reviewer-risk list (from the 2026-11-13 assessment)

1. Unequal comparison: h16 came from a large structured parameter search, the homogeneous family has only 13 indices at fixed 17 nm thickness. State this explicitly. A thickness scan would help most (`REQUIRES_NEW_SIMULATION`).
2. Finite F3 and h16 have different exterior media.
3. Convergence is local only; finite F3 has no mesh/time series (`REQUIRES_NEW_SIMULATION`).
4. Al/Cr n,k traced only to a patent table; no oxide layer.
5. Manufacturability of a mask-aligned 16 nm relief is not discussed.
6. 2D, single wavelength, no experiment.
7. Only 11 references.

Tasks that need no new simulation: points 1 (wording), 4 (wording), 5 (a discussion paragraph), 7 (author must choose the references), Fig. S1 relabel.

## Environment notes (author's Windows machine)

- Python: `%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\python\python.exe` (numpy, matplotlib available there).
- PDF diagnostics: `pdffonts`, `pdfinfo`, `pdfimages` from TeX Live 2026.
- Lumerical 2025 R1 was at `D:\zkx\ANSYSs\ANSYS Inc\v251\Lumerical\bin\fdtd-solutions.exe` (do not run).

## Log

- 2026-11-12 Claude: restored project from `2026-09-18.zip`, verified data/paper consistency, built teacher review package, created v4_3 (language polish + format fixes) and built it in VSCode.
- 2026-11-12 Claude: made the animated presentation HTML (data injected from the CSVs).
- 2026-11-13 Claude: novelty/rigor assessment (see reviewer-risk list).
- 2026-12-02 Claude: created this private GitHub repository; added `AGENTS.md`, `CLAUDE.md`, this file.
- 2026-12-02 Codex (read-only review before first push, gpt-6.2-astra): found licensing parameters in 1,229 engine logs, the infeasible-case misclassification, the FSP size error, an over-stated verification scope, and QA clutter. Claude verified each point against the files, excluded the logs/QA files, and recorded the manuscript errors above.
- 2026-12-02 Claude (claim): creating `revision_v4_4/` (main_v4_4.tex, supplement_v4_4.tex, figures copied from v4_3) and `tools/`. Fixes errors 1–2 above, then Antigravity (gemini-4-neon-high) polishes the language; Claude checks invariants and builds in VSCode. Other agents: do not edit `revision_v4_4/` until this entry is closed.
- 2026-12-02 Claude (closed): `revision_v4_4/` done.
  - Fixes: errors 1–2 above (`tools/make_v44.py`).
  - Polish: Antigravity `gemini-4-neon-high`, tool-free JSON batches (`tools/agy_polish.py`); 29 main + 13 supplement paragraphs accepted, 0 rejected; per-paragraph old/new in `revision_v4_4/evidence/*_polish_log.json`. Claude read every change: hedges intact; 2 wordings adjusted by hand; one `PML\@.` spacing fix (`tools/finalize_v44.py`); 2 supplement sentences shortened by hand so section 3 does not spill onto a new page.
  - Checks: `tools/check_invariants.py` PASS for both files against the corrected pre-polish text (preamble, tables, equations, bibliography byte-identical; numbers, cites, refs, labels, figures, sections unchanged). chktex: no body warnings.
  - Build: VSCode + LaTeX Workshop (XeLaTeX via latexmk), 22:08 / 22:10. Main 10 pp, supplement 8 pp; no undefined references, no overfull boxes, one underfull (badness 1009, as in v4_3); all fonts embedded, no Type 3; fdb_latexmk source MD5 = current tex.
  - Not done: Fig. S1 relabel, reference expansion, comparison-fairness / manufacturability paragraphs (need the author's decisions).
