# Finite nine-line Al thickness sensitivity

Two fresh candidate solves at Al7/Al9 nm with completed nominal Al8 reference. Fixed Al/PR interface; spacer and mask translate with Al top. Top source/domain boundaries track the stack. Fixed 17 nm upper layer, h16/fill0.65, 1/14 nm overrides, 50 fs and source amplitude. This measures candidate thickness sensitivity; no thickness-matched homogeneous control is included. Optical CD retains the original shared threshold.

|Variant|Depth nm|Center C|Center optical CD nm|Left edge CD nm|Right edge CD nm|Outside max / central peak|
|---|---:|---:|---:|---:|---:|---:|
|Al7|0.5000000000000000|0.8154694921537475|22.55401166115663|12.52203425819690|12.52197969723730|0.1351059199127670|
|Al7|5|0.9032381917447729|20.76895399262134|13.06948707418787|13.06948596708622|0.1405583938285815|
|Al7|10|0.6319564174912745|23.36742815371129|17.06185385960293|17.06185688747306|0.1849817852452745|
|Al7|15|0.3358865258089310|37.07907868187981|27.87461059326332|27.87461910050697|0.2399522207802333|
|Al7|20|0.1553298794679368|NaN|NaN|NaN|0.2864187308567182|
|Al7|30|0.01854422735263950|NaN|NaN|NaN|0.3379618500188207|
|Al7|59|-0.003258402346052513|NaN|NaN|NaN|0.3328459328791694|
|Al9|0.5000000000000000|0.8317404137186295|22.29540086630915|15.18039763189332|15.18041763137797|0.1625257309363111|
|Al9|5|0.6235629040405219|24.31970172104558|18.82751196810189|18.82753792433429|0.2081097836570745|
|Al9|10|0.2748533414064114|NaN|26.82913580693263|26.82913259142142|0.2700637857359007|
|Al9|15|0.07659026231642814|NaN|NaN|NaN|0.3163089712063063|
|Al9|20|-0.0002219861930667517|NaN|NaN|NaN|0.3382850684201367|
|Al9|30|-0.02374807544914152|NaN|NaN|NaN|0.3408217061723564|
|Al9|59|-0.004198409375034064|NaN|NaN|NaN|0.3254508161705051|
|nominal_h16|0.5000000000000000|0.9204461734115159|21.44100129012538|10.00687455821256|10.00676620444216|0.1341928226110550|
|nominal_h16|5|0.9229593636663511|20.76918464368101|12.46916239329316|12.46917168178192|0.1508967321942631|
|nominal_h16|10|0.5676939470910569|24.79405718592475|18.01664166225868|18.01661830837321|0.2006499377301206|
|nominal_h16|15|0.2512379381935690|NaN|NaN|NaN|0.2602033011270229|
|nominal_h16|20|0.08696057809509040|NaN|NaN|NaN|0.3049003783440581|
|nominal_h16|30|-0.008157603047478557|NaN|NaN|NaN|0.3404552650002467|
|nominal_h16|59|-0.003857351770887935|NaN|NaN|NaN|0.3250294845744727|

Field maps share one intensity color scale and source amplitude. Optical CD uses the existing central-peak half-height threshold; it is not a chemically calibrated resist CD. Edge C averages the neighboring half-pitch dark samples. Periodic R/T and periodic energy formulas are not applied to this finite TFSF model. Time/domain/mesh reviews were performed on the nominal model; perturbed cases still require review before broad tolerance claims. The finite relief termination at +/-180 nm is part of this model, not an infinite metasurface.
