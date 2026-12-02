# Finite nine-line domain and TFSF boundary comparison

Two fresh 50 fs solves with domain 1600 nm and TFSF span 1400 nm. Compare against the original 1200/1000 nm pair; this is a combined domain/source boundary sensitivity test. Nine-line mask apertures, central Al/PR geometry, source amplitude and x-PML boundary type retained; outer layers and masks extended with the enlarged domain, and TFSF sidewalls moved outward. The h16 / fill0.65 / P40 relief occupies nine cells (-180 to +180 nm); outside is homogeneous SiO2, including the TFSF sidewalls. The homogeneous control receives the identical added matching-layer mesh.

|Variant|Depth nm|Center C|Center optical CD nm|Left edge CD nm|Right edge CD nm|Outside max / central peak|
|---|---:|---:|---:|---:|---:|---:|
|homogeneous|0.5000000000000000|0.8746524623125543|21.85966524933573|13.83510439967863|13.83505789754426|0.2591863664757056|
|homogeneous|5|0.6280050491141811|24.31644114517237|18.51718448437019|18.51716941757659|0.2649957601072996|
|homogeneous|10|0.2782647191956718|NaN|26.81471613074948|26.81463951425454|0.2954580552231878|
|homogeneous|15|0.08538319112730472|NaN|NaN|NaN|0.3234444691776212|
|homogeneous|20|0.007420259405767359|NaN|NaN|NaN|0.3373094069068406|
|homogeneous|30|-0.02202503119670686|NaN|NaN|NaN|0.3358501081427460|
|homogeneous|59|-0.003754072238581769|NaN|NaN|NaN|0.3146678964931807|
|patterned_h16|0.5000000000000000|0.9205426315324146|21.43718692901811|10.01346967418540|10.01325924526666|0.1344577914551360|
|patterned_h16|5|0.9194063921256808|20.79623212009569|12.51833439029084|12.51831558118690|0.1514923932041038|
|patterned_h16|10|0.5630695929690506|24.89340705297361|18.10443874224490|18.10445154657356|0.2014446802666230|
|patterned_h16|15|0.2479915603300892|NaN|NaN|NaN|0.2609290135183097|
|patterned_h16|20|0.08509542028043926|NaN|NaN|NaN|0.3053371020970764|
|patterned_h16|30|-0.008630793205807310|NaN|NaN|NaN|0.3402155943145698|
|patterned_h16|59|-0.003837119240863365|NaN|NaN|NaN|0.3247773948353661|

Field maps share one intensity color scale and source amplitude. Optical CD uses the existing central-peak half-height threshold; it is not a chemically calibrated resist CD. Edge C averages the neighboring half-pitch dark samples. Periodic R/T and periodic energy formulas are not applied to this finite TFSF model. Source/domain stability of the earlier homogeneous model does not by itself validate the new patterned case: candidate time/domain/mesh checks remain necessary before final claims. The finite relief termination at +/-180 nm is part of this model, not an infinite metasurface.
