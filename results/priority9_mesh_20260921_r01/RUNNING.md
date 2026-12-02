# Finite-mask spatial refinement

Run: priority9_mesh_20260921_r01. One new 9-line TM Al model based on priority9_finite_20260921_r01/9_line_TM_Al.fsp. Fine overrides at PR top, Al interfaces and all slit edges change from 0.125 nm to 0.10 nm; FDTD minimum mesh step changes accordingly. PR bulk and background mesh, domain, TFSF, monitors, materials and 50 fs window stay fixed.

This is the finite-mask model's own refinement increment. Compare center/edge CD, contrast, valley fill and exterior peak metrics, together with incident-normalized profiles. Record actual grids and compare at common physical coordinates. No previous solved model is overwritten.

Status: see progress.txt and driver_error.txt. A saved FSP before completion is not evidence of a solved model. Scientific assessment remains pending.
