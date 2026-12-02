# Subperiod pilot: fixed mask cell

Mask period 40 nm, CD 20 nm, Al 8 nm, PR 60 nm, direct Al/PR contact. SiO2 fill 0.65 and etch 16 nm held fixed. Each subperiod has three relative offsets: 0, period/4, period/2. All extraction uses LSF, identical source amplitude and original Case C Q_reference.

|Meta period nm|Offset nm|Ctop|EED nm|Cavg20|CDtop nm|Energy error|EED / homogeneous|EED / P40|Feasible|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|20|0|0.2163374783188186|0|-0.008763033048552703|NaN|8.431071423886660e-05|0|0|0|
|20|5|0.2326291818118860|0|-0.02480208847198460|NaN|8.477430247488815e-05|0|0|0|
|20|10|0.2271753171604811|0|-0.05222748723068545|NaN|8.143014491590606e-05|0|0|0|
|10|0|0.3033209511385677|0.5812376756956568|-0.02065164193115590|NaN|8.146802419284338e-05|0.06006529655612392|0.04216252147189564|0|
|10|2.500000000000000|0.2721395113751180|0|-0.03395848627529306|NaN|8.366715547358794e-05|0|0|0|
|10|5|0.2050551902798352|0|-0.06634574490933852|NaN|7.886644987487035e-05|0|0|0|

## Scope and interpretation
This is a pilot at the P40 working candidate fill and etch depth, not a complete optimization of P20 or P10. No improvement in this pilot does not prove those periods cannot work. Conversely, an apparent advantage requires local optimization and mesh confirmation before selection.
At P20 the trench width is 7 nm; at P10 it is 3.5 nm, below the preferred 5 nm feature size. All cells keep the original 40 nm mask. Three-dimensional fabrication and roughness effects are not modeled. Spatial harmonics remain referenced to the 40 nm mask cell. Nominal mesh 0.075 nm is locked to 1/14 nm; finer-period corner placement needs separate convergence if shortlisted. No material replacement, full H(kx) or finite-mask jobs launched.
