# Stage 2 preliminary mesh validation

Twelve FDTD solves: homogeneous baseline and coarse top three, each at three nominal local mesh levels. The same matching-layer refinement box was applied to all four geometries. No material/source/exposure normalization change.

Nominal steps 0.15, 0.10, 0.075 nm are snapped by the existing grid-lock rule; requested and locked values are both exported. Actual x/y axes are saved for every model. Nominal settings must not be misreported as exact realized spacing.

## Finest-grid results
|Geometry|Ctop|EED nm|CDtop nm|Cavg20|EED / matched homogeneous|Energy error|
|---|---:|---:|---:|---:|---:|---:|
|g1|0.8765158917164211|9.676763605962702|21.97520195142404|0.3491869603247190|1|9.478439658139326e-05|
|g2|0.8970349268315392|13.77437400148653|22.21781138355482|0.5444470301003757|1.423448434040378|7.852153043175214e-05|
|g3|0.9420364457046938|13.67212926705673|21.26394779941809|0.5445805160923305|1.412882428855876|7.929772050796480e-05|
|g4|0.9014424396320448|13.51579049307739|22.24710321961782|0.5328234676155686|1.396726327462327|7.935692030947017e-05|

g1: homogeneous. g2: fill 0.7 / h16 / offset0. g3: fill 0.6 / h16 / offset0. g4: fill 0.7 / h14 / offset0. See mesh_comparison.csv for EED, C(z), CD(z), complex H1, energy and R/T differences. Missing CDs remain NaN, and changes in CD validity are explicit.

## Review gate
These are comparison results, not an automatic declaration of convergence. Review the 0.10 to 0.075 nm differences and the effect of adding relief refinement relative to Stage 1 before selecting the fine-scan mesh. A large change requires further mesh diagnosis. Fine scan, full H(kx), finite masks and roughness are not automatically launched.
