# Finite nine-line mesh sensitivity comparison

Read-only edge-threshold reanalysis of two completed 50 fs solves with local mesh maximum step 1/14 nm at PR top, Al, matching layer and slit edges. Compare against both the original 0.10 nm pair and the noncommensurate 0.075 nm pair. Interface alignment must be checked from actual grid coordinates; this run alone does not separate step size from grid alignment. Actual FDTD grid coordinates are exported separately. Original nine-line Cr mask, TFSF, x-PML, Al/PR geometry and source amplitude retained. The h16 / fill0.65 / P40 relief occupies nine cells (-180 to +180 nm); outside is homogeneous SiO2, including the TFSF sidewalls. The homogeneous control receives the identical added matching-layer mesh.

|Variant|Depth nm|Center C|Center optical CD nm|Left edge CD nm|Right edge CD nm|Outside max / central peak|
|---|---:|---:|---:|---:|---:|---:|
|homogeneous|0.5000000000000000|0.8768861533643661|21.82612016873199|13.83418672624595|13.83412729152928|0.2586316958602996|
|homogeneous|5|0.6278574215742245|24.30579615364049|18.52689119556246|18.52690342546847|0.2647149770508492|
|homogeneous|10|0.2782247657325965|NaN|26.86275762112739|26.86275858056582|0.2952956739683701|
|homogeneous|15|0.08577926833400973|NaN|NaN|NaN|0.3232964977530495|
|homogeneous|20|0.007881967854150435|NaN|NaN|NaN|0.3372159405552008|
|homogeneous|30|-0.02178326191141355|NaN|NaN|NaN|0.3360033881519112|
|homogeneous|59|-0.003769827697182407|NaN|NaN|NaN|0.3148853591547995|
|patterned_h16|0.5000000000000000|0.9204461734115159|21.44100129012538|10.00687455821256|10.00676620444216|0.1341928226110550|
|patterned_h16|5|0.9229593636663511|20.76918464368101|12.46916239329316|12.46917168178192|0.1508967321942631|
|patterned_h16|10|0.5676939470910569|24.79405718592475|18.01664166225868|18.01661830837321|0.2006499377301206|
|patterned_h16|15|0.2512379381935690|NaN|NaN|NaN|0.2602033011270229|
|patterned_h16|20|0.08696057809509040|NaN|NaN|NaN|0.3049003783440581|
|patterned_h16|30|-0.008157603047478557|NaN|NaN|NaN|0.3404552650002467|
|patterned_h16|59|-0.003857351770887935|NaN|NaN|NaN|0.3250294845744727|

Field maps share one intensity color scale and source amplitude. Optical CD uses the existing central-peak half-height threshold; it is not a chemically calibrated resist CD. Edge C averages the neighboring half-pitch dark samples. Periodic R/T and periodic energy formulas are not applied to this finite TFSF model. Source/domain stability of the earlier homogeneous model does not by itself validate the new patterned case: candidate time/domain/mesh checks remain necessary before final claims. The finite relief termination at +/-180 nm is part of this model, not an infinite metasurface.
