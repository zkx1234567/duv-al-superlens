# Finite nine-line matching-layer comparison

Two fresh matched-mesh solves. Original nine-line Cr mask, TFSF, x-PML, Al/PR geometry and source amplitude retained. The h16 / fill0.65 / P40 relief occupies nine cells (-180 to +180 nm); outside is homogeneous SiO2, including the TFSF sidewalls. The homogeneous control receives the identical added matching-layer mesh.

|Variant|Depth nm|Center C|Center optical CD nm|Left edge CD nm|Right edge CD nm|Outside max / central peak|
|---|---:|---:|---:|---:|---:|---:|
|homogeneous|0.5000000000000000|0.8746522787035700|21.85973439080027|13.83526989586888|13.83523808746923|0.2591870976821081|
|homogeneous|5|0.6280053115592342|24.31643888111783|18.51721848904916|18.51719764360582|0.2649968770437612|
|homogeneous|10|0.2782652627900948|NaN|26.81466562402476|26.81468648177028|0.2954584263320459|
|homogeneous|15|0.08538399668000346|NaN|NaN|NaN|0.3234443571061763|
|homogeneous|20|0.007420504799300580|NaN|NaN|NaN|0.3373104095189665|
|homogeneous|30|-0.02202414660278298|NaN|NaN|NaN|0.3358489830723204|
|homogeneous|59|-0.003754245653324675|NaN|NaN|NaN|0.3146682221660688|
|patterned_h16|0.5000000000000000|0.9205416288332433|21.43724433262188|10.01365718188232|10.01348225963413|0.1344582593625112|
|patterned_h16|5|0.9194064807233128|20.79622974441017|12.51834338795510|12.51831886350196|0.1514921765865477|
|patterned_h16|10|0.5630694041375427|24.89341463709986|18.10449196408731|18.10448012861939|0.2014443641917401|
|patterned_h16|15|0.2479912732787497|NaN|NaN|NaN|0.2609289560822562|
|patterned_h16|20|0.08509568904643736|NaN|NaN|NaN|0.3053373140982301|
|patterned_h16|30|-0.008631096279074020|NaN|NaN|NaN|0.3402145219031560|
|patterned_h16|59|-0.003836403995746299|NaN|NaN|NaN|0.3247780399187247|

Field maps share one intensity color scale and source amplitude. Optical CD uses the existing central-peak half-height threshold; it is not a chemically calibrated resist CD. Edge C averages the neighboring half-pitch dark samples. Periodic R/T and periodic energy formulas are not applied to this finite TFSF model. Source/domain stability of the earlier homogeneous model does not by itself validate the new patterned case: candidate time/domain/mesh checks remain necessary before final claims. The finite relief termination at +/-180 nm is part of this model, not an infinite metasurface.
