# Finite-mask source, time and lateral-margin checks

New run_id: priority9_checks_20260921_r01. Parent initial dataset: priority9_finite_20260921_r01. No parent FSP is overwritten.

Sequential checks, based on the solved 9-line model:

1. background_Cr: close all nine apertures with uniform Cr; retain mesh overrides. A uniform layered reference tests transverse uniformity of the TFSF illumination/background solution. The added source_background_check records total field above the mask, not a separated incident field.
2. 9_line_time100: double time window from 50 to 100 fs, retain geometry and spatial mesh.
3. 9_line_domain1600: extend FDTD x span 1200→1600 nm and TFSF x span 1000→1400 nm, keeping pattern, 800 nm monitor span and 50 fs. Extend all continuous layers and outer Cr screen to the new lateral boundaries. This is a joint source/boundary margin check, not an isolated PML parameter sweep.

All analyses remain within the total-field region. Compare center/edge line profiles, contrast, CD, valley-fill proxy and exterior local peaks before accepting finite-pattern conclusions. Monitor grids must be checked before pointwise comparisons; interpolate to common physical positions if necessary and record that choice. Periodic 1-R-T formulas do not apply to these results.

Status is in progress.txt. driver_error.txt must be empty after completion. Three new solved models are planned. Postprocessing is pending; no scientific acceptance is claimed yet.
