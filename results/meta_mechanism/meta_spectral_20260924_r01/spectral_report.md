# Absolute harmonic spectrum and PR phase evolution

Read-only LSF postprocessing of the three finest-grid TM models. g1 homogeneous; g3 fill 0.65/h16; g2 fill 0.65/h17. Identical source amplitude; no per-structure intensity renormalization.

|Geometry|Input Ex0 amplitude|Input Ex1 amplitude|Input Ex1/Ex0|Original-plane H1|Contrast EED nm|
|---|---:|---:|---:|---:|---:|
|1|0.4421034345866313|0.1796069709819818|0.4062555432303191|1.112918779051500|9.676763605962702|
|3|0.3911502808103845|0.2285848204259535|0.5843912982814989|1.112919192174841|13.78564790255947|
|2|0.3905004729275087|0.2297854078222913|0.5884382318403695|1.115857948922712|13.80144762119225|

## Interpretation limits
H1 is a total-field ratio across the existing Al-adjacent planes. An unchanged H1 does not mean unchanged incident modal content. Examine absolute input amplitudes and Ex1/Ex0 together with phase and reconstructed contrast. Do not describe an increase in input modal ratio as increased intrinsic Al transfer.
At h16 a 1 nm homogeneous SiO2 residual remains, whereas h17 fully etches the trench and the input monitor can cross different materials. These cases do not have identical input-plane modal environments.
phase_statistics.csv uses population sigma about the mean of unwrapped phase changes from PR depth 0.5 nm, and maximum absolute phase change, on the common nine depth probes. Invalid input/output modes remain NaN. Sparse-probe unwrapping cannot exclude unsampled phase excursions.
Reconstruction uses vector Ex/Ey/Ez harmonics -1..1 and -3..3. It compares with intensity formed from the same linearly interpolated complex fields. C_existing retains the original intensity-based depth interpolation and can differ slightly; it is not redefined. Reconstruction error is relative spatial L2 intensity error. These data alone do not establish a unique SPP mechanism or a continuous H(kx). No new solves were launched.
