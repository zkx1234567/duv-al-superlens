# Finite nine-line offset tolerance

Two fresh +/-2 nm ridge-array shifts and the completed nominal h16 reference. Fixed mask, residual slab, outer SiO2 termination, source, 50 fs and 1/14 nm mesh overrides. All three maps share a color scale. CD uses the original shared central-peak half-height threshold at each depth.

|Variant|Depth nm|Center C|Center optical CD nm|Left edge CD nm|Right edge CD nm|Outside max / central peak|
|---|---:|---:|---:|---:|---:|---:|
|offset_minus2|0.5000000000000000|0.8866311110552718|21.34241497765261|12.09801640680783|NaN|0.1745434740026006|
|offset_minus2|5|0.8753758909917664|20.74611306916321|13.07929237844668|11.85764230808655|0.1755555092661307|
|offset_minus2|10|0.5314915877644403|24.83083247679898|17.56861875871691|18.61658683933280|0.2141026637521123|
|offset_minus2|15|0.2338955314506078|NaN|NaN|NaN|0.2673848042569144|
|offset_minus2|20|0.08057878899176514|NaN|NaN|NaN|0.3085091962724540|
|offset_minus2|30|-0.008126058736771394|NaN|NaN|NaN|0.3401413469878934|
|offset_minus2|59|-0.003901509224405960|NaN|NaN|NaN|0.3251707856789354|
|offset_plus2|0.5000000000000000|0.8866334999926526|21.34231148818720|NaN|12.09797807727350|0.1741218281589294|
|offset_plus2|5|0.8753761932562617|20.74611884961827|11.85765775299170|13.07927615219904|0.1748843446935149|
|offset_plus2|10|0.5314914272987520|24.83080928784773|18.61654861001580|17.56859640744559|0.2130254846306150|
|offset_plus2|15|0.2338961383365800|NaN|NaN|NaN|0.2660309391563022|
|offset_plus2|20|0.08057869400237508|NaN|NaN|NaN|0.3070744964795693|
|offset_plus2|30|-0.008125142861506887|NaN|NaN|NaN|0.3388109567414401|
|offset_plus2|59|-0.003901144593149094|NaN|NaN|NaN|0.3260637394694741|
|nominal_h16|0.5000000000000000|0.9204461734115159|21.44100129012538|10.00687455821256|10.00676620444216|0.1341928226110550|
|nominal_h16|5|0.9229593636663511|20.76918464368101|12.46916239329316|12.46917168178192|0.1508967321942631|
|nominal_h16|10|0.5676939470910569|24.79405718592475|18.01664166225868|18.01661830837321|0.2006499377301206|
|nominal_h16|15|0.2512379381935690|NaN|NaN|NaN|0.2602033011270229|
|nominal_h16|20|0.08696057809509040|NaN|NaN|NaN|0.3049003783440581|
|nominal_h16|30|-0.008157603047478557|NaN|NaN|NaN|0.3404552650002467|
|nominal_h16|59|-0.003857351770887935|NaN|NaN|NaN|0.3250294845744727|

Field maps share one intensity color scale and source amplitude. Optical CD uses the existing central-peak half-height threshold; it is not a chemically calibrated resist CD. Edge C averages the neighboring half-pitch dark samples. Periodic R/T and periodic energy formulas are not applied to this finite TFSF model. Nominal time/domain checks do not establish complete perturbed-case convergence. This read-only diagnostic preserves the baseline CD and reports a separate peak-seeded width; its window moves with the peak and it must not replace the original metric. The finite relief termination at +/-180 nm is part of this model, not an infinite metasurface.
