# Final candidate mesh validation

Fifteen solved model records: homogeneous baseline and four fine-scan candidates, each at three nominal mesh levels. Nine matching solved files are reused with provenance; six new solves complete the comparison. The same matching-layer refinement box was applied to all five geometries. No material/source/exposure normalization change.

Nominal steps 0.15, 0.10, 0.075 nm are snapped by the existing grid-lock rule; requested and locked values are both exported. Actual x/y axes are saved for every model. Nominal settings must not be misreported as exact realized spacing.

## Finest-grid results
|Geometry|Ctop|EED nm|CDtop nm|Cavg20|EED / matched homogeneous|Energy error|
|---|---:|---:|---:|---:|---:|---:|
|g1|0.8765158917164211|9.676763605962702|21.97520195142404|0.3491869603247190|1|9.478439658139326e-05|
|g2|0.9168832830250713|13.80144762119225|21.72600122944806|0.5479061812342755|1.426246230990697|7.923706313650580e-05|
|g3|0.9162291068361252|13.78564790255947|21.81625533574710|0.5474231534530540|1.424613482762452|7.976839952350545e-05|
|g4|0.8970349268315392|13.77437400148653|22.21781138355482|0.5444470301003757|1.423448434040378|7.852153043175214e-05|
|g5|0.9415468707409773|13.73739318485780|21.15395913210967|0.5474009473125504|1.419626824033708|7.899785509501989e-05|

g1: homogeneous. g2: fill 0.65 / h17 / offset0. g3: fill 0.65 / h16 / offset0. g4: fill 0.7 / h16 / offset0. g5: fill 0.6 / h17 / offset0. See mesh_comparison.csv for EED, C(z), CD(z), complex H1, energy and R/T differences. Missing CDs remain NaN, and changes in CD validity are explicit.

## Review gate
These are comparison results, not an automatic declaration of convergence. Review the 0.10 to 0.075 nm differences and the effect of adding relief refinement relative to Stage 1 before selecting the final structure. A large change requires further mesh diagnosis. The h17 candidate is at the physical etch boundary. Near-tied rankings must be compared with mesh shifts. Full H(kx), finite masks and roughness are not automatically launched.

## h17 versus h16 at fill 0.65, offset 0
Finest-grid signed EED difference (h17 minus h16), nm: 0.01579971863277940. Maximum observed 0.10-to-0.075 mesh shift for these two cases, nm: 0.06934712328673953.
The depth advantage is no larger than the observed mesh shift. Do not claim a uniquely resolved winner from EED alone. This comparison is a screening diagnostic, not a rigorous error bound.
