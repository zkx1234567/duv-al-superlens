# Finite mesh review — 2026-09-25
The 0.075 nm paired solves completed successfully and model hashes were verified.
Temporal and enlarged-domain runs closely reproduce the 0.10 nm sampled metrics.
The 0.075 nm results show material mesh sensitivity: homogeneous C at 5 nm changes from 0.628005 to 0.587548; patterned C at 10 nm changes from 0.563069 to 0.535534. Quantitative mesh convergence is NOT established.
Read-only Lumerical grid audit found nearest y-grid positions to Al boundaries 0 and 8 nm at 0.025 and 7.975 nm for both 0.075 nm cases. Original 0.10 nm grids align with those interfaces to numerical precision. This is a grid-coordinate observation, not proof of the effective metal thickness or exclusive cause of the metric change.
Next: paired 1/14 nm local mesh runs with unchanged original geometry, domain, TFSF, 50 fs duration and material definitions. Inspect actual grid/interface positions and compare all three mesh settings. No publication-level convergence claim until reviewed.
Candidate central contrast advantage and substantial edge CD shrinkage persist qualitatively. Optical CD is not calibrated resist CD.