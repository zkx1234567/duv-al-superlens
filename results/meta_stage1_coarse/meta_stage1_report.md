# 193 nm SiO2 relief / Al superlens: Stage 1 coarse scan

All simulation, extraction, integration and ranking used Lumerical FDTD / LSF. No later-stage simulations run.

243 requested combinations; 75 feasible patterned points; 5 unique shortlisted points. h=0 rows reuse each batch's solved builder control and are explicitly flagged. Failed points remain NaN. See per-point status and solver logs.

## Controls and definitions
Control A in each batch is an independent saved copy of the solved Case C. Control B is the same homogeneous structure through the relief builder. Each must pass C/EED/CD/R/T/H1 and PR-grid equivalence before its patterned solves.
Air trenches are etched from the upper SiO2 surface; the Cr mask stays fixed. Maximum SiO2 thickness 17 nm; Al 8 nm; PR 60 nm; direct Al/PR contact. Source and existing mesh/monitor settings retained.
EED retains the existing contiguous-from-top C >= 0.3 definition. Cavg20/30 are signed trapezoidal depth averages over 0.5–20/30 nm. Q_reference is derived once from homogeneous Case C and shared, with the existing dose threshold. This is an optical exposure proxy, not a chemically calibrated resist model.
FOM: 0.40 EED_ratio + 0.25 Cavg20_ratio + 0.20 Cavg30_ratio - 0.10 CD_penalty - 0.05 energy_penalty. CD variation uses valid optical CD samples at 0.5–20 nm divided by mask CD; if any are undefined, raw variation is NaN and the fixed configured penalty is used. Energy penalty is absolute budget error divided by configured tolerance. Components are exported.

## Best feasible EED point
- run: meta_stage1_20260922_r01_o0_h14_16
- fill: 0.7000000000000001; etch: 16 nm; offset: 0 nm
- EED: 13.73862240201600 nm; baseline ratio: 1.411985833165081
- C_top: 0.8960905827618402; C_avg20: 0.5424490067455577; C_avg30: 0.3651975408189406
- CD_optical_top: 22.22084023732367 nm; absolute energy error: 8.367483072657667e-05

## Recommendation
Meaningful improvement (>30%); a local fine scan is justified for candidate verification.
These improvement bands are internal project screening criteria, not industry standards. This report does not authorize or run Stage 2.

## Limitations and files
Relief corners have not received a new mesh convergence study; the Case C mesh was intentionally retained for this coarse comparison. Harmonic ratios are mask-excited total-field quantities, not a source-independent transfer function. Summary H1_top is evaluated at PR depth 0.5 nm; original input/output-plane H1 is retained separately. Full complex harmonics and depth data are in each point's CSV files.
Shortlists A/B/C contain up to five feasible structures each; top_candidates.csv is their deduplicated round-robin union, capped at ten. No h=0 homogeneous duplicate is shortlisted. All source FSP files remain separate.

