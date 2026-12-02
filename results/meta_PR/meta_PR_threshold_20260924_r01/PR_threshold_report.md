# Common-reference exposure-threshold validation

Existing finest-grid FSPs only; all processing in Lumerical LSF. Geometry 1 = homogeneous; 3 = fill 0.65 / h16 / offset0; 2 = fill 0.65 / h17 / offset0. Original Case C Q_reference is shared across all cases and thresholds: 2234.733322405644 W/m^3. The nominal finest mesh is 0.075 nm, locked to 1/14 nm. Source amplitude and materials unchanged.

Contrast EED retains the original contiguous C>=0.3 definition and is independent of dose threshold. A separate optical threshold-line diagnostic records the last contiguous sampled depth with a bounded central line and the next sampled depth where that line is undefined. It is a sampling bracket, not a new EED definition or a chemical development depth. NaN means no bounded line, including no exposure or a merged/full-period exposure.

|Geometry|Threshold|Contrast EED nm|CD at 0.5 nm|Last valid sample nm|Next invalid sample nm|
|---|---:|---:|---:|---:|---:|
|1|0.3000000000000000|9.676763605962702|27.45803966624681|10.99999999999995|11.99999999999995|
|1|0.4000000000000000|9.676763605962702|24.58643470921387|6.999999999999948|7.999999999999947|
|1|0.5000000000000000|9.676763605962702|21.85756642677244|4.999999999999991|5.999999999999948|
|1|0.6000000000000000|9.676763605962702|19.11821147325594|3.476607639403332|4.113795886878901|
|1|0.7000000000000000|9.676763605962702|16.22548492320880|2.689054686031440|3.018463903993327|
|3|0.3000000000000000|13.78564790255947|28.82774560996840|10.99999999999995|11.99999999999995|
|3|0.4000000000000000|13.78564790255947|26.52221742761315|7.999999999999947|8.999999999999948|
|3|0.5000000000000000|13.78564790255947|24.40057860431237|5.999999999999948|6.999999999999948|
|3|0.6000000000000000|13.78564790255947|22.35634936328368|4.999999999999991|5.999999999999948|
|3|0.7000000000000000|13.78564790255947|20.31523754502344|3.476607639403332|4.113795886878901|
|2|0.3000000000000000|13.80144762119225|28.80996794422649|10.99999999999995|11.99999999999995|
|2|0.4000000000000000|13.80144762119225|26.52684545725436|7.999999999999947|8.999999999999948|
|2|0.5000000000000000|13.80144762119225|24.43590637590836|5.999999999999948|6.999999999999948|
|2|0.6000000000000000|13.80144762119225|22.42965769034946|4.999999999999991|5.999999999999948|
|2|0.7000000000000000|13.80144762119225|20.43379470410482|3.476607639403332|4.113795886878901|

## Threshold robustness
A sampled extension is called resolved here only when the candidate's last valid sample is at or beyond the baseline's first invalid sample, with valid starting lines in both. Overlapping brackets are inconclusive; this does not assert a continuous-depth or chemical-process improvement.
Geometry 3: resolved sampled extension at 4 of 5 thresholds.
Geometry 2: resolved sampled extension at 4 of 5 thresholds.

Full Qabs maps and normalized dose maps are exported as CSV, with the same normalization. Exposed fraction is the portion of the periodic x interval above threshold, using linear crossings; it is not central CD when exposure merges or splits. The two candidate depths remain near-tied in contrast EED. Mechanism, no-Al/TE controls and finite-pattern validation remain separate tasks.
