# Manufacturing tolerance review — periodic model
24 feasible single-parameter perturbations solved successfully; 2 geometrically infeasible conditions were excluded explicitly. All 24 solver logs report success and model hashes matched the manifest.
Nominal: width26 nm, etch16 nm, offset0, Al8 nm, upper SiO2 17 nm; original shared Q_reference retained.
- Width errors ±1/2/3 nm: EED values span approximately 13.555–13.794 nm.
- Offset ±5 nm: EED approximately10.673 nm, C_top approximately0.6753; both flagged invalid by the existing performance constraints. Invalid is not a solver failure.
- Al thickness7/7.5/8.5/9 nm: EED15.6497/15.4288/11.5759/9.4967 nm respectively. Strong thickness sensitivity; lower thickness must not automatically be called a new optimum based on EED alone.
- Etch18 nm at total SiO2 17 nm and total SiO2 15 nm at etch16 nm are geometrically infeasible.
22 records carry existing success classification and 2 carry invalid classification. These classifications are screening criteria, not proof of manufacturing robustness or superiority to a thickness-matched homogeneous control.
EED here is defined by optical contrast; it is not chemically calibrated resist exposure depth. Resist CD retains the original shared dose threshold.
Grid caveat: odd-nm width perturbations move edges by half nm. With 1/14 nm nominal locked step these are commensurate, but actual grid/geometry audits remain required for any selected extreme case.
Next: select finite-nine-line perturbations (offset2 nm and Al+1 nm are informative initial cases) and inspect shared-threshold center/edge performance. Periodic tolerance does not establish finite edge robustness.