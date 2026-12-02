# Revision log v4.1

New outputs only; existing English main.tex/main.pdf and supplement.tex/supplement.pdf are unchanged. Source files were actually read. Files named main(1).tex/main(2).pdf were not found; current English main.tex/main.pdf were selected. No .bib file was found in the project search; handwritten bibliography was retained. Existing PDFs were not re-read or validated this turn because the required VSCode interface was unavailable.

## Abstract
- Category: REPRODUCIBILITY
- Before: using two-dimensional finite-difference time-domain simulations.
- After: using two-dimensional finite-difference time-domain simulations under normal-incidence TM illumination.
- Reason: implement the requested reproducibility boundary.

## Abstract
- Category: SCIENTIFIC_CLARITY
- Before: the best point among 13 sampled lossless homogeneous-index controls
- After: the best point among 13 sampled lossless homogeneous-index controls ($n=1.675$, $d_{0.3}=11.392$ nm)
- Reason: implement the requested scientific clarity boundary.

## Methods 2.1
- Category: REPRODUCIBILITY
- Before: The two-dimensional solver plane is $x/y$;
- After: Here TM denotes the two-dimensional polarization for which the magnetic field is normal to the $x$--$y$ simulation plane ($H_z$), while the electric field contains in-plane $E_x$ and $E_y$ components. The Cartesian field-component subscript $z$ is distinct from the resist-depth coordinate $z$ used below. The two-dimensional solver plane is $x/y$;
- Reason: implement the requested reproducibility boundary.

## Methods 2.1
- Category: STYLE
- Before: The Al and Cr optical constants, $0.115+2.24i$ and $0.842+1.647i$, respectively, are treated as fixed material assumptions. Identical values appear in publicly available 193 nm lithography design data\cite{ref11}, but their original thin-film measurement provenance was not independently established here. These single-wavelength inputs are not a dispersion dataset for broadband calculations.
- After: The Al and Cr optical constants in Table~\ref{tab:materials} are treated as fixed single-wavelength material assumptions. Identical values have appeared in publicly available 193 nm lithography design data\cite{ref11}, but the original thin-film measurement provenance was not independently established here. These fixed values do not model deposition-dependent roughness, oxidation, thickness-dependent optical response, or broadband dispersion.
- Reason: implement the requested style boundary.

## Methods 2.2
- Category: PRECISION
- Before: Results at 50 and 100 fs are 11.392215012 and 11.392215570 nm.
- After: The 50 and 100 fs results are unchanged at the reported precision of 11.392 nm (the higher-precision values are retained in Supplement 1, Table S4).
- Reason: implement the requested precision boundary.

## Results 3.1
- Category: SCIENTIFIC_CLARITY
- Before: At the pre-Al monitor, changing
- After: The pre-Al field has already interacted with the mask and upper matching layer. For the in-plane $E_x$ component of the TM field, changing
- Reason: implement the requested scientific clarity boundary.

## Supplement 1
- Category: NOTATION
- Before: The historical CSV field \texttt{EED\_nm} denotes the optical $C\geq0.3$ contrast-decay depth, not a developed-resist depth.
- After: \texttt{EED\_nm} is a historical field name and denotes $d_{0.3}$, not chemically developed depth.
- Reason: implement the requested notation boundary.

## Supplement numerical settings
- Category: SUPPLEMENT
- Before: The P0 stage added 16 solved models (13 homogeneous controls and three termination extensions); the v4 evidence stage added six (five periodic stability checks and finite F3). Saved model identifiers and completion audits distinguish these stages. 
- After: (removed)
- Reason: implement the requested supplement boundary.

## Supplement numerical settings
- Category: STYLE
- Before: The T2/T4 observation coordinates equal T0; T6 differs laterally by at most approximately $3.10\times10^{-12}$ nm and has identical vertical coordinates.
- After: The observation coordinates for matching-layer half-spans of 260 and 340 nm equal those at 180 nm; the 420 nm case differs laterally by at most approximately $3.10\times10^{-12}$ nm and has identical vertical coordinates.
- Reason: implement the requested style boundary.

## Supplement sensitivity
- Category: DATA_AVAILABILITY
- Before: all 24 feasible conditions accompany the manuscript.
- After: the underlying records for all 24 feasible conditions are available upon reasonable request.
- Reason: implement the requested data availability boundary.

## Supplement mesh settings
- Category: DATA_AVAILABILITY
- Before: Full saved settings accompany the data.
- After: Full saved settings are retained with the numerical records.
- Reason: implement the requested data availability boundary.

## Supplement data organization
- Category: DATA_AVAILABILITY
- Before: The accompanying \texttt{source\_data} directory retains homogeneous controls (\texttt{uniform\_n\_results.csv}), 216 termination records (\texttt{termination\_results.csv}), 24 feasible sensitivity conditions (\texttt{tolerance\_metrics.csv}), 649 fine-scan records (\texttt{meta\_stage2\_all.csv}), and finite three-structure records (\texttt{finite\_results.csv}). Model settings and the P0/v4 audits preserve provenance. Scan size is not used as evidence of novelty. No new FDTD calculations were performed during preparation of this English manuscript.
- After: The underlying numerical records are retained by the authors and are available upon reasonable request. These records include the homogeneous-index controls, finite-pattern and termination results, sensitivity conditions, model settings, and invalid-interval reasons.
- Reason: implement the requested data availability boundary.

## Global precision and notation
- Category: PRECISION / NOTATION
- Before: six-decimal main depths/contrasts; C0.3/C0.5 table headings; escaped C_top names.
- After: main depths/CDs generally 3 decimals, contrasts 3 decimals, transmission 5 significant digits, near-tie difference 0.0158 nm retained; d_c family and math-mode C_top/C_avg,20. S4 retains stability precision.
- Reason: distinguish publication precision from stability evidence.

## Figure assets and source placement
- Category: FIGURE / LATEX
- Before: C0.3 labels, SiO2 legend, small three-across sensitivity panels.
- After: Origin exports use d subscripts, SiO2 subscript and Delta-x peak notation; source-level panel widths enlarged with bounded heights. Original data, line/marker encodings and zero-alignment reference retained.
- Reason: improve notation and readability; final font sizes, overflow and legends at manuscript scale remain unverified pending VSCode.

## References
- Category: REFERENCE
- Before: missing Pendry issue; LiBin capitalization changed in earlier drafting.
- After: issue 18 added; registered LiBin spelling restored; Shi title capitalization aligned with deposited record.
- Reason: Crossref/publisher metadata, detailed in reference_audit_v4_1.md.

## Rendering constraint
- Category: LATEX
- Before: project previously used terminal XeLaTeX and Poppler.
- After: project AGENTS.md now requires VSCode/LaTeX Workshop only. No LaTeX engine, PDF renderer, online compiler or built-in compiler invoked this turn. No new manuscript PDFs generated.
- Reason: user permanent policy; desktop interface failed with missing-path initialization error.
