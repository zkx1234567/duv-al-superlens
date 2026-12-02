# Stage 2 local fine scan

All modeling, extraction, plan deduplication and ranking used Lumerical FDTD / LSF. Five coarse shortlist neighborhoods were merged into 649 unique points. Fill step=0.05000000000000000, etch step nm=1, offset step nm=1. Etch depth is capped at the existing 17 nm spacer thickness.

Feasible points=581; point-error files=0; unique candidates=6. Invalid tradeoffs are retained. Failed points remain NaN.

## Comparison basis
The 0.10 nm grid includes the matched SiO2-layer override verified in preliminary mesh checks. Each offset batch has a saved homogeneous control A and freshly solved h=0 control B. All use the original Case C Q_reference and the unchanged exposure threshold. Ratios and FOM use the same-mesh homogeneous control; the separate EED_ratio_original_Case_C column preserves comparison with the archived original. Materials, source amplitude, Al and PR thicknesses remain fixed.

## Best feasible EED
- fill=0.6500000000000000; h_nm=17; offset_nm=0
- EED_nm=13.73210067799831; matched-baseline ratio=1.419006669031829
- C_top=0.9168463588998177; Cavg20=0.5443810044858240; Cavg30=0.3668492860801078
- CD_top_nm=21.72256020097751; energy_error=8.310356323382173e-05

The best point lies at the maximum etch-depth boundary. It is not an interior local optimum; do not claim otherwise.

## Next validation
Confirm the selected final candidates with the finer mesh, examine near-tied candidates and boundary optima, and check mesh-dependent CD/H/energy metrics. Preliminary mesh checks apply to the original three coarse geometries and do not certify every fine point. This is not a chemically calibrated resist result. Full H(kx), finite masks, roughness and alternative materials have not been dispatched. Any failed points limit claims about scan coverage.
