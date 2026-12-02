# 193 nm DUV Al superlens: first-stage FDTD benchmark

This folder contains the **first eight Lumerical Script files only**. It builds a periodic 1:1 line/space mask, two dielectric spacers, an Al film, a photoresist layer and a substrate. No metasurface has been designed or simulated. All optical constants are defined in `scripts/00_parameters.lsf`; every driver uses the selected profile and writes to its own profile directory.

## Material profiles at 193 nm

Edit the single `material_profile = "realistic_baseline";` line inside `duv_parameters()` in `scripts/00_parameters.lsf` to select `"literature_reproduction"` or `"realistic_baseline"`. The default is **realistic_baseline**. Positive `k` denotes loss in Lumerical's `n+ik` convention. These are monochromatic `(n,k) Material` definitions; do not extrapolate them over 180–210 nm without wavelength-dependent measurements and a checked material fit.

| Profile | Al `n,k` | Mask | SiO2 `n,k` | Spacers `n,k` | PR `n,k` | Initial geometry |
| --- | --- | --- | --- | --- | --- | --- |
| `literature_reproduction` | 0.09966, 2.1071 | Al | 1.55, 0 | 1.70, 0 | 1.70, 0 | 40 nm pitch, 20 nm opening, 13 nm Al, 20/8 nm spacers |
| `realistic_baseline` | 0.115, 2.24 | Cr: 0.842, 1.647 | 1.5607, 0 | SiO2: 1.5607, 0 | AZ AX2110P: 1.70, 0.03 | 80 nm pitch, 40 nm opening, 30 nm Al, 20/20 nm spacers |

The Profile A Al dielectric function is approximately `-4.43+0.42i`. [Shi, Kochergin and Wang, *Optics Express* 17, 11309 (2009)](https://doi.org/10.1364/OE.17.011309) used an additional MgO index-matching layer. This first-stage model omits that layer, so Profile A is a **simplified 20 nm half-pitch benchmark using literature optical constants**, not a layer-by-layer reproduction of the paper. The supplied Profile B Al and Cr values are used as provided by the researcher. Its fused-silica `n=1.5607` was specified at 193.39 nm and is provisionally used at 193.0 nm. The [AZ AX2110P 193 nm `n,k` values](https://doi.org/10.1117/12.772691) are reported in Abdallah et al., *Proc. SPIE* 6923, 69230U (2008). Film preparation and resist processing may change measured constants.

## Coordinate and polarization convention

Lumerical's 2D FDTD plane is solver **x–y**. The scripts map physical depth **z** to solver **y**. Light travels in **−y**, entering through the mask. The PR top is `y=0`; positive exported `z_nm` means distance **down into the PR**. TM uses in-plane electric field `Ex,Ey` (`polarization angle=0°` for this source); TE uses out-of-plane `Ez` (`90°`). Verify these components in the saved field monitor on your installation before interpreting SPP behavior.

The periodic unit cell uses `x min/max bc = Periodic`; both `y` boundaries use PML. This model is for an infinite line/space grating, **not** a finite double slit. A finite double-slit study needs a wider x domain, x-PML and a separate metric extractor.

## Before running

1. Set `material_profile` in [`scripts/00_parameters.lsf`](scripts/00_parameters.lsf). Start with `literature_reproduction` for the 20 nm half-pitch diagnostic, then restore `realistic_baseline` for the main baseline. The Cr values are only used in Profile B; Profile A uses an Al mask. The two profiles have different mask, spacer and PR assumptions, so their results are not a single-variable material comparison.
2. Open **Ansys Lumerical FDTD** and set its working directory to this project root (`DUV_MetaSuperlens`), so `scripts/`, `models/` and `results/` resolve. Enable file writing if safe mode is on.
3. In the Script File Editor, open a chosen `.lsf` file and run it, or call `feval("scripts/01_baseline_superlens.lsf");` at the Script Prompt. Each driver loads `00_parameters.lsf`, validates parameters and rebuilds its own model. The parameter file itself only defines settings and reusable functions.
4. Start with `01_baseline_superlens.lsf`; inspect geometry, polarization, field components, convergence and energy balance. Then run `02`, `06`, `07`; run large sweeps only after the baseline passes inspection. `save()` changes FDTD's working directory to the model folder; return to the project root before starting the next driver. The saved models and results use absolute paths captured before the first save.

## Completed FDTD runs (2026-09-18)

After the local license service became available, FDTD 2025 R1 completed TM, TE and spacer-filled no-Al controls for **both** profiles. The completed `01`, `02` (4–0.25 nm) and `07` `.fsp` files include solver results; their engine logs end with `Simulation completed successfully`. The current baseline grid is **0.25 nm**. Profile outputs live in separate `models/<profile>/` and `results/<profile>/` directories and do not overwrite each other.

| Profile, 0.25 nm mesh | TM top contrast | TE top contrast | no-Al TM contrast | TM top optical CD | TM DOF | first-harmonic `|E_after,Al|/|E_after,no-Al|` |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| `literature_reproduction`, 40 nm pitch | 0.7886 | 0.0012 | 0.0171 | 21.00 nm | 7.0 nm | 69.31 at `|kx|/k0=4.825` |
| `realistic_baseline`, 80 nm pitch | 0.1603 | −0.0077 | −0.0149 | undefined | 0 nm | 26.87 at `|kx|/k0=2.4125` |

The 20 nm half-pitch simplified benchmark shows a TM-specific image near the PR surface and rapid decay with depth. The realistic geometry fails the current `C≥0.3` top criterion even though its first evanescent harmonic is stronger than the no-Al control. The per-profile `baseline_summary_*.csv`, `baseline_depth_*.csv` and `transfer_function.csv` are the numerical records.

**Numerical qualification:** the 4, 2, 1, 0.5 and 0.25 nm mesh runs are in each profile's `mesh_convergence.csv`. The final 0.5→0.25 nm changes are 0.01495 in contrast and 0.0333/0.0361 in R/T for Profile A, and 0.00700 in contrast and 0.00879/0.00018 in R/T for Profile B. Thus Profile A has **not** met the stated `|ΔC|<0.01` and flux stability checks; Profile B passes that contrast-only check but still has a material R change. Treat all quantitative numbers as provisional until finer mesh or a better conformal mesh/material treatment stabilizes them. A 2 nm mesh is particularly unreliable for this stack and should not be used for conclusions.

A trial 0.125 nm Profile B model was built, but the first solve silently used the solver's default 0.25 nm **minimum mesh step** and produced an identical grid. `duv_build()` now lowers that solver limit when `p.mesh<0.25 nm`. The true 0.125 nm mesh contained about 642×1456 cells; its time step required over 3.4 million iterations and the job manager estimated hours of runtime. That trial was **cancelled without simulation results**; its obsolete CSV was removed. The saved `models/realistic_baseline/02_mesh_0.125nm.fsp` and engine log document the attempt and must not be interpreted as a solved comparison. The default and all tabulated baseline results remain at 0.25 nm. Ansys [documents that the minimum mesh step overrides mesh regions](https://optics.ansys.com/hc/en-us/articles/360034901833-Mesh-override-Simulation-Object).

The one-period domain cannot establish the paper's reported finite-mask sidelobes. At the PR top, Profile A's `sidelobe_ratio=-1` means no separate interior local maximum was found in that period; it is not evidence of zero sidelobes. Profile B's ratio is 1.39, indicating a stronger off-center local maximum than the central-region peak under this particular one-period definition. A finite multi-line mask with x-PML is required for a paper-style sidelobe verification. The MgO matching layer and experimental resist process are also absent, so these runs do not establish a full reproduction of Shi et al.

## Scripts and outputs

| Script | Main output |
| --- | --- |
| `01_baseline_superlens.lsf` | TM and TE Al models plus no-Al spacer-filled TM control; `.fsp`, depth CSV and summary CSV |
| `02_mesh_convergence.lsf` | `mesh_convergence.csv`; 4, 2, 1, 0.5, 0.25 nm |
| `03_Al_thickness_sweep.lsf` | `Al_thickness_sweep.csv`; 10–60 nm, 2 nm step |
| `04_spacer_sweep.lsf` | `baseline_optimization.csv`; both spacers 0–50 nm, 5 nm step, **121 runs** |
| `05_resolution_test.lsf` | `resolution_test.csv`; TM and TE for pitches 120–30 nm |
| `06_depth_of_exposure.lsf` | `depth_of_exposure.csv` and summary |
| `07_transfer_function.lsf` | `transfer_function.csv`; Al-interface ratio and gain against a no-Al control |

Each run saves a named `.fsp` under `models/`. Sweeps write a row after every run and overwrite their CSV at the start. `PR_field` and `Al_nearfield` retain the 2D complex field components in the saved model for physical inspection; field maps are **not** replaced by screenshots. The Script Prompt prints the requested completion summary after each simulation.

The first-stage scans use explicit **LSF loops that call the FDTD solver** and write each run's derived metrics. They have not been converted into Lumerical's GUI sweep object; the CSVs and `.fsp` files are the scan records.

## Metric definitions and limits

- At each sampled PR depth, `I=|Ex|²+|Ey|²+|Ez|²`. `I_max` is the maximum in the central half of the nominal clear region (`|x|≤CD/4`). `I_min` is the minimum near the dark cell edges (`|x|≥P/2−CD/4`). `C=(I_max−I_min)/(I_max+I_min)`.
- `CD_nm` is the width of the central contiguous intensity lobe at `I_min+0.5(I_max−I_min)`, with linear interpolation between mesh samples. It is reported only when `C≥0.3`, the center is above threshold and both crossings exist. `-1` means undefined; this is an **optical threshold width**, not a developed resist CD.
- `DOF_nm` is the **top-connected** depth span where `C≥0.3`, measured between the first and last recorded PR samples. It is zero if the top sample fails. This excludes the small unmonitored half-cell at each PR interface. `contrast_threshold` and the CD threshold fraction are editable in `00_parameters.lsf`.
- `sidelobe_ratio` is the largest **interior local maximum** outside `|x|≥CD/2+mesh`, divided by the central bright peak. `-1` means no sidelobe was identified in the one-period cell; it is not zero. This measure is especially limited for a periodic 1:1 pattern and should be complemented with a finite-mask test before a sidelobe claim.
- `R=1+transmission(R_monitor)` because the upper line monitor reports signed **+y** net flux and the incident power goes in **−y**. `T=−transmission(T_monitor)`. `A=1−R−T` includes **all** absorbers between those monitors, including mask, Al, PR and any lossy part of the substrate; it is not PR-only absorption. Check `R,T,A` for plausibility and inspect fields if they are unphysical.
- `H(kx)` in `07` is the complex **Al-interface ratio** `FFT(E_after_Al)/FFT(E_before_Al)` for `Ex` (TM). `gain_vs_no_Al` is the amplitude of the same post-film harmonic divided by that of a spacer-filled no-Al control with the same source and geometry. The periodic FFT drops one repeated cell endpoint. Lumerical's FFT uses a positive-sign forward convention. Input or control bins below `0.001×` their respective maximum amplitudes receive `-1` and an invalid flag. A single periodic mask excites discrete harmonics, so do **not** interpret invalid bins as a continuous transfer curve. `propagating=1` means `|kx|≤k0`; the target first harmonic is `|kx|/k0=λ/P`. A gain above one against the no-Al control does not mean the field grows while traversing lossy Al: Profile A has `H_abs≈0.731` and `gain_vs_no_Al≈69.3` at its first harmonic.
- The smallest `resolved_top=1` pitch in the tested list is only a **tested-grid bound** under the chosen top contrast threshold. It is not a continuous resolution limit or proof of printed PR lines.

## Acceptance checks before any meta layer

Inspect source polarization and mask geometry in the `.fsp`; verify TM and TE component maps; inspect `PR_field` through the full PR; check that `R`, `T` and inferred `A` are physically plausible and independently inspect material absorption or net power flux for an energy-balance test (`R+T+A=1` here is true by definition, so it is **not** a validation); compare the final two meshes (`|ΔC|<0.01` absolute and `|ΔCD|<1 nm`), including R/T and field maps; verify `C(z)`, `CD(z)` and valid Fourier harmonics. The scripts calculate these diagnostics but cannot certify physical enhancement without a completed FDTD run and material data.

## Ansys API references

The implementation uses documented [2D FDTD and object properties](https://optics.ansys.com/hc/en-us/articles/360034382534-FDTD-solver-Simulation-Object), [frequency-domain monitors](https://optics.ansys.com/hc/en-us/articles/36957320687763-adddftmonitor-Script-command), [monitor data](https://optics.ansys.com/hc/en-us/articles/360034409834-getdata-Script-command), [electric intensity](https://optics.ansys.com/hc/en-us/articles/360034409974-getelectric-Script-command), [signed transmission](https://optics.ansys.com/hc/en-us/articles/360034405354-transmission-Script-command), [FFT](https://optics.ansys.com/hc/en-us/articles/360034926133-fft-Script-command), [fftk](https://optics.ansys.com/hc/en-us/articles/360034406014-fftk-Script-command), [(n,k) materials](https://optics.ansys.com/hc/en-us/articles/360034409654-setmaterial-Script-command) and [file writing](https://optics.ansys.com/hc/en-us/articles/360034411134-write-Script-command).
