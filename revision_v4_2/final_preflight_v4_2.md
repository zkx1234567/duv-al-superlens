# Final preflight v4.2

**Not yet ready.**

NO on unverified compilation items means unknown, not an observed TeX error.

| # | Check | YES/NO | Evidence |
|---|---|---|---|
| 1 | Main publication precision | YES | No six-decimal depth/CD values added; h16/h17 difference remains 0.0158 nm. |
| 2 | Unified d_c | YES | Main, Supplement and new plot labels. |
| 3 | TM convention | YES | Retained saved-model evidence: Ex/Ey/Hz; no new solver run. |
| 4 | Pre-Al definition | YES | Mask and matching-layer interaction stated. |
| 5 | h16/h17 near tie | YES | Working candidate, not a unique optimum. |
| 6 | Lower transmission | YES | 0.13694 versus 0.19317 preserved. |
| 7 | Finite F3 shallow advantage | YES | h16 penalty and deeper central benefit both retained. |
| 8 | Termination partial recovery only | YES | No total causal attribution or recovered alignment. |
| 9 | No unique SPP claim | YES | Excitation-dependent spectrum interpretation. |
| 10 | No developed-resist claim | YES | Optical proxy boundary and missing chemistry retained. |
| 11 | Finite F3 convergence limitation | YES | Independent finite convergence series absent. |
| 12 | Citation spacing | YES | Nonbreaking spaces before citations. |
| 13 | Table unit formatting | YES | Parenthesized units; numeric alignment and NaN updated. |
| 14 | Figures 2–4 no Type 3 | YES | Asset pdffonts results; compiled manuscript pending. |
| 15 | No unembedded Symbol in replacement figures | YES | All generated assets embedded; compiled manuscript pending. |
| 16 | Figure 1 no low-resolution JPEG | YES | Vector PDF used in source. |
| 17 | Figures 2/4 panel labels | YES | Bold a/b within generated plot assets. |
| 18 | Final-size figure readability verified | NO | VSCode preview unavailable; Supplement field-map text also needs inspection. |
| 19 | Supplement internal stage language removed | YES | Scientific model IDs retained only where useful. |
| 20 | Supplement package claim consistent | YES | Reasonable request, no accompanying folder promise. |
| 21 | Main/Supplement availability consistent | YES | Corresponding-author reasonable request. |
| 22 | No undefined references/citations | NO | No v4.2 build; unverified, not a detected error. |
| 23 | No severe overfull boxes | NO | No v4.2 build; unverified. |
| 24 | All final manuscript fonts embedded | NO | All generated assets pass; final manuscript not built. |
| 25 | No new FDTD | YES | Only file editing and plotting from existing records. |
| 26 | Formal PDF only via VSCode | YES | No formal PDF generated; no substitute compiler invoked. |
| 27 | AGENTS policy preserved | YES | Expanded exact XeLaTeX/latexmk rule. |

## Blocking issues

- VSCode desktop operation failed at interface initialization: `failed to write kernel assets / os error 3`. This does not prove LaTeX Workshop is broken; the existing v4.1 log demonstrates a prior XeTeX build.
- Main/Supplement v4.2 require LaTeX Workshop build, preview, cross-reference validation, missing-file/font/PDF inclusion/Unicode/fontspec/duplicate-destination/bad-box checks and final font/image diagnostics.
- Final-size figure readability, Supplement JPEG field-map quality and float placement remain pending. Float layout will be revisited under the journal template.
- AUTHOR_METADATA_REQUIRED for any non-anonymous submission. No author, affiliation, email, ORCID or funder was invented. Journal and anonymity policy unspecified.

## Build status

The local `.vscode/settings.json` and `v4_2.code-workspace` use only `XeLaTeX via latexmk` with -xelatex, SyncTeX, nonstopmode and file-line-error. Auto build remains disabled. No terminal TeX command or alternate renderer was used.

源文件已完成，需要用户在 VSCode 中通过 LaTeX Workshop 执行 XeLaTeX recipe。

Open `v4_2.code-workspace`, open each v4.2 TeX source, and use LaTeX Workshop: Build with recipe → XeLaTeX via latexmk. This is a user action, not a build executed by this agent.

## PDF pages and diagnostics

- v4.2 main pages: unknown; main_v4_2.pdf not generated.
- v4.2 Supplement pages: unknown; supplement_v4_2.pdf not generated.
- v4.2 compiler warnings/errors: unknown; zero permitted build runs.
- Desktop-interface errors: one initialization failure, os error 3.
- Prior v4.1 log: 10 pages in XDV output; one underfull hbox (badness 1009); this is not v4.2 validation.
- Generated figure assets: 14 PDFs, pdffonts PASS, zero Type 3 / zero unembedded fonts. Final main/Supplement pdffonts and pdfimages checks pending.

No new simulation requirement identified for this editorial pass. No automated upload, journal selection or submission performed.
