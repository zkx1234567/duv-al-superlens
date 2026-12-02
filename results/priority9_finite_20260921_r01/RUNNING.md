# Priority 9 finite-mask validation — in progress

Run: priority9_finite_20260921_r01. This is an initial finite-mask dataset, not a completed validation gate.

## Configuration

Three TM models with 5/7/9 transparent apertures in an otherwise extended Cr screen, each 20 nm wide at 40 nm pitch. The number counts bright apertures, not opaque bars. Two-dimensional x/y solver; physical depth z=-y, invariant direction is the line direction. PML is applied to x and solver y. Case C realistic materials and layer thicknesses are unchanged. All material constants come from 00_parameters.lsf.

Common lateral spans: FDTD 1200 nm, TFSF 1000 nm, PR field monitor 800 nm. All measured fields lie inside the total-field region. The background stack at the two lateral TFSF walls is identical, with continuous Cr, spacer, Al, PR and substrate layers. Fine local mesh target 0.125 nm, conformal 0, 50 fs. This is a first finite-domain check; periodic model convergence does not prove finite-domain convergence.

## Source choice and outstanding checks

An ordinary truncated plane wave can introduce edge diffraction. Use TFSF for this non-periodic structure, following [Ansys field truncation guidance](https://optics.ansys.com/hc/en-us/articles/360034382874-Understanding-field-truncation-issues-with-finite-sized-plane-wave-sources). The TFSF box does not intersect the PML. [TFSF best practices](https://optics.ansys.com/hc/en-us/articles/360034382934-Tips-and-best-practices-when-using-the-FDTD-TFSF-source) and the multilayer geometry must be checked when interpreting results.

Required before scientific sign-off: inspect solver warnings; check time-window stability and enlarged lateral domain/source margins at a representative line count; verify TFSF reference behavior for this layered background. No periodic 1-R-T budget or discrete periodic H is inferred from these finite runs.

## Intended metrics

- Center contrast: center intensity versus the mean of the two nearest inter-line midpoint intensities.
- Center/edge CD: bounded connected width around each aperture, using the same fraction of the central-line peak at that depth. A region reaching its half-pitch window edge is unresolved, not an accepted CD.
- Inter-line crosstalk proxy: midpoint intensity divided by the mean intensity of adjacent line centers. This is coherent valley fill, not an independently excited coupling coefficient.
- Outside-pattern maximum and resolved local sidelobe peak: reported separately, relative to the central-line peak. Outside-pattern region begins half a pitch beyond the outermost aperture center; a monotonic tail is not called a sidelobe.
- Field decay outside pattern: export absolute incident-normalized profiles; no unverified exponential decay length is assumed.

All field maps must use I_norm=|E|²/|E_inc|², the same color scale, x range and PR depth. Save models, profiles, CSV, figures and validation note in this run. Earlier sealed runs remain unchanged. See progress.txt and driver_error.txt for run status.
