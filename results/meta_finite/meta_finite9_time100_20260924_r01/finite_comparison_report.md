# Finite nine-line matching-layer comparison at 100 fs

Two fresh time-extension solves at 100 fs, with geometry and mesh inherited from the completed 50 fs pair. Compare against meta_finite9_20260924_r01 before claiming temporal convergence. Original nine-line Cr mask, TFSF, x-PML, Al/PR geometry and source amplitude retained. The h16 / fill0.65 / P40 relief occupies nine cells (-180 to +180 nm); outside is homogeneous SiO2, including the TFSF sidewalls. The homogeneous control receives the identical added matching-layer mesh.

|Variant|Depth nm|Center C|Center optical CD nm|Left edge CD nm|Right edge CD nm|Outside max / central peak|
|---|---:|---:|---:|---:|---:|---:|
|homogeneous|0.5000000000000000|0.8746521477279655|21.85967718831484|13.83514204317761|13.83527981864580|0.2591867415903126|
|homogeneous|5|0.6280060018108736|24.31633457360446|18.51710447337197|18.51701285824911|0.2649976305680224|
|homogeneous|10|0.2782629513241111|NaN|26.81479969771473|26.81463996956921|0.2954586745239000|
|homogeneous|15|0.08538318256688443|NaN|NaN|NaN|0.3234472956941917|
|homogeneous|20|0.007419215178805420|NaN|NaN|NaN|0.3373141124801269|
|homogeneous|30|-0.02202558734509853|NaN|NaN|NaN|0.3358532450010309|
|homogeneous|59|-0.003753394839848653|NaN|NaN|NaN|0.3146692587044573|
|patterned_h16|0.5000000000000000|0.9205420107504072|21.43722403557864|10.01356000655558|10.01343719632804|0.1344575769488101|
|patterned_h16|5|0.9194065541750950|20.79623173773610|12.51836260097646|12.51824210561816|0.1514921148864538|
|patterned_h16|10|0.5630694887339956|24.89342064516116|18.10447199432631|18.10448559806492|0.2014434552701316|
|patterned_h16|15|0.2479913122689353|NaN|NaN|NaN|0.2609282081778895|
|patterned_h16|20|0.08509613103297405|NaN|NaN|NaN|0.3053375461022070|
|patterned_h16|30|-0.008632034079710501|NaN|NaN|NaN|0.3402150905575856|
|patterned_h16|59|-0.003836386874632082|NaN|NaN|NaN|0.3247776119396605|

Field maps share one intensity color scale and source amplitude. Optical CD uses the existing central-peak half-height threshold; it is not a chemically calibrated resist CD. Edge C averages the neighboring half-pitch dark samples. Periodic R/T and periodic energy formulas are not applied to this finite TFSF model. Source/domain stability of the earlier homogeneous model does not by itself validate the new patterned case: candidate time/domain/mesh checks remain necessary before final claims. The finite relief termination at +/-180 nm is part of this model, not an infinite metasurface.
