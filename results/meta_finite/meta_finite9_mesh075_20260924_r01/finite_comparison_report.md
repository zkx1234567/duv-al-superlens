# Finite nine-line mesh sensitivity comparison

Two fresh 50 fs solves with local mesh maximum step 0.075 nm at PR top, Al, matching layer and slit edges. Compare against the original 0.10 nm pair. Actual FDTD grid coordinates are exported separately. Original nine-line Cr mask, TFSF, x-PML, Al/PR geometry and source amplitude retained. The h16 / fill0.65 / P40 relief occupies nine cells (-180 to +180 nm); outside is homogeneous SiO2, including the TFSF sidewalls. The homogeneous control receives the identical added matching-layer mesh.

|Variant|Depth nm|Center C|Center optical CD nm|Left edge CD nm|Right edge CD nm|Outside max / central peak|
|---|---:|---:|---:|---:|---:|---:|
|homogeneous|0.5000000000000000|0.8419461791147307|22.27674322199789|14.17696013339593|14.17714032026685|0.2660198602731995|
|homogeneous|5|0.5875475811394644|25.21272097198164|18.94915624205288|18.94916465295566|0.2723352077652310|
|homogeneous|10|0.2499520970582609|NaN|28.01949361890214|28.01947873061573|0.3023624793077103|
|homogeneous|15|0.06987203228371970|NaN|NaN|NaN|0.3284604905693643|
|homogeneous|20|-0.0002785044781112493|NaN|NaN|NaN|0.3403378454232382|
|homogeneous|30|-0.02364627041922109|NaN|NaN|NaN|0.3363859549221639|
|homogeneous|59|-0.004176571399144900|NaN|NaN|NaN|0.3149757168701482|
|patterned_h16|0.5000000000000000|0.9233472601993971|21.46582936598643|9.901321895319651|9.901444191236692|0.1347425986037175|
|patterned_h16|5|0.8984873579176312|21.02708249934247|12.66213619486909|12.66217115645008|0.1543847967303089|
|patterned_h16|10|0.5355338624083770|25.60393080536575|18.47250051981715|18.47249392868374|0.2059861498328346|
|patterned_h16|15|0.2299919141024153|NaN|NaN|NaN|0.2652239393168859|
|patterned_h16|20|0.07554159358065551|NaN|NaN|NaN|0.3082108946879049|
|patterned_h16|30|-0.01078953657447392|NaN|NaN|NaN|0.3401367951768743|
|patterned_h16|59|-0.004200320526317262|NaN|NaN|NaN|0.3246058769845241|

Field maps share one intensity color scale and source amplitude. Optical CD uses the existing central-peak half-height threshold; it is not a chemically calibrated resist CD. Edge C averages the neighboring half-pitch dark samples. Periodic R/T and periodic energy formulas are not applied to this finite TFSF model. Source/domain stability of the earlier homogeneous model does not by itself validate the new patterned case: candidate time/domain/mesh checks remain necessary before final claims. The finite relief termination at +/-180 nm is part of this model, not an infinite metasurface.
