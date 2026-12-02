# English submission draft (journal-neutral)

The active main.tex is now the English manuscript. main.pdf has 8 pages. supplement.tex and supplement.pdf form the separate 5-page Supplement 1. The original 33-page complete-evidence version and its figure assets are preserved under master_v41. The earlier Chinese v4.1 zip is retained unchanged.

Compile each .tex twice using XeLaTeX from this folder. The VS Code LaTeX Workshop recipe remains in .vscode/settings.json. Local TeX Live compilation succeeds. The built-in editor compiler still reports “Unable to find standard directories for platform”; this draft does not claim that preview infrastructure was repaired.

## Contents and scope
- Four main figures and four main tables; four supplementary figures and six supplementary tables.
- Numerical rows are taken verbatim from the reviewed master, with translated headings. Finite main-table displacements remain relative to the -160 nm mask center.
- Origin PDF/PNG assets and the editable Origin project are retained. Combined manuscript panels use the existing vector assets.
- No new FDTD solving, fitting, or smoothing was performed. The existing finite_F3.fsp was found, but no new F3 field map was extracted for this draft. Existing SiO2/h16 field maps are explicitly identified as two-structure maps.
- Al/Cr values remain fixed modeling assumptions with the public design-table citation, not independently verified thin-film measurements.
- Data availability uses “from the corresponding author upon reasonable request”. Author names, affiliations, corresponding-author identity, funding and competing-interest declarations require the authors' information before submission; none was invented.

## Verification
Both PDFs compiled without undefined references, missing glyphs or Overfull warnings and rendered without Poppler errors. All 13 pages were visually inspected. Origin import object diagnostics persist, but rendered figures are intact. English editorial/internal consistency checks preserved the local-convergence limitations, exterior TFSF-background caveat, shallow/deep trade-off, NaNs and optical-versus-developed-resist distinction. This was internal checking, not a claim of a new independent scientific audit or plagiarism certification.

No journal-specific page limit or submission policy is claimed. Select a journal before applying its template, reference style and declarations. The scripts build_english.cjs and older converters are historical drafting aids; the saved .tex files are authoritative and include later layout corrections.
