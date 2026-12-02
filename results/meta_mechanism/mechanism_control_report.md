# Al and polarization controls

Homogeneous SiO2 and fill 0.65 / h16 / offset0 are compared at the same finest grid. TM+Al results are reused from final validation; four additional solves supply TM without Al and TE with Al. Source amplitude and original Case C Q_reference are shared. NoAl replaces the 8 nm metal slot with lossless SiO2 at fixed layer positions.

|Control|Geometry|Ctop|Contrast EED nm|Cavg20|H1 magnitude|T|Energy error|
|---|---|---:|---:|---:|---:|---:|---:|
|TM_Al|g1|0.8765158917164211|9.676763605962702|0.3491869603247190|1.112918779051500|0.1749394525101675|9.478439658139326e-05|
|TM_Al|g2|0.9162291068361252|13.78564790255947|0.5474231534530540|1.112919192174841|0.1369391593862731|7.976839952350545e-05|
|TM_noAl|g1|0.04749002603629732|0|0.01428685236973771|0.2674669589892580|0.2973612171504011|0.0001748660075848729|
|TM_noAl|g2|0.01103343271664931|0|0.008095282739037471|0.2674716204780989|0.2555577460440911|0.0001523023924621114|
|TE_Al|g1|0.0001042589521974549|0|-9.378534653179993e-05|0.2542332488257761|0.07635782975549658|4.203045473216704e-05|
|TE_Al|g2|0.009411958238424859|0|0.002242828781021851|0.2580201138443832|0.06198881409159308|3.308269712110068e-05|

## Interpretation limits
Use the signed changes across all three controls to assess whether the structured-spacer benefit depends on Al and TM polarization. These controls cannot uniquely establish an SPP mechanism. TM harmonics use Ex; TE uses Ez. NoAl A_Al is exactly zero; the lossless replacement-slot flux residual is exported separately, and energy error does not disguise it as Al absorption. A failed imaging constraint in a negative control is a physical result, not a solver failure. The h17 near-tie is not excluded by this working-candidate choice. No full H(kx), finite-pattern or roughness simulations were run here.
