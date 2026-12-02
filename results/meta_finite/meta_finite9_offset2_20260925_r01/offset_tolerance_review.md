# Finite offset tolerance review
Both +/-2 nm solves finished successfully at approximately 22:53 on 2026-09-25. Postprocessing and model hashes verified.
At 10 nm PR depth: center contrast approximately0.53149 versus nominal0.56769; center CD approximately24.8308 versus24.7941 nm.
At 0.5 nm depth, one edge has undefined original center-seeded CD (opposite edges for opposite offsets). Read-only Lumerical threshold diagnostics establish:
- minus2, right edge: intensity at mask center is0.977614 times threshold; local peak is1.072940 times threshold, atx155.7143 nm versus mask center160 nm.
- plus2, left edge: center/threshold0.977607, peak/threshold1.072938, peak atx-155.7143 nm versus mask center-160 nm.
The original CD algorithm correctly rejects an interval containing a sub-threshold mask center. This does NOT imply the optical peak has vanished.
A separate peak-seeded diagnostic gives width about7.139 nm at the same threshold. Its interval search is centered differently and is not a replacement baseline metric.
Conclusion: center-depth improvement persists at +/-2 nm, but finite edge placement and shared-threshold linewidth are vulnerable. Periodic passing status cannot establish full nine-line tolerance.
Next substantive work is a scoped finite Al-thickness sensitivity check, followed by final evidence synthesis. No claim of full manufacturing robustness is supported yet.