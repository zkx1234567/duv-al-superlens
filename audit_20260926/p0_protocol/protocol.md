# P0 preregistered protocol — 2026-09-27

Scope: only termination control and optimized uniform-index control. User authorization is user_request.txt. No original scripts/results/FSP are overwritten. No shutdown, 3D, roughness, oxidation, PML sweep, combined tolerance, mask-pitch generalization or chemical resist model in this workflow.

## Frozen references and sequence

T0 = saved finite nine-line h16 at 1/14 nm overrides, 50 fs (`models/meta_finite/meta_finite9_mesh1over14_20260925_r01/patterned_h16.fsp`). Reuse solved fields; no rerun.

Uniform A = saved periodic g1, patterned C = saved periodic g3 from `models/meta_stage2/meta_final_mesh_20260924_r01_m3/`. Both reused without solving. Original Case C supplies shared Qreference.

1. Build layout-only independent termination FSPs and both preflight documents; verify actual saved object properties and new paths.
2. Run T2/T4/T6, at most two concurrent engines, retain logs and all cases.
3. Complete saved-field termination metrics and analysis before any uniform-n solve.
4. Seven predeclared uniform-n coarse cases, then at most one local refinement.
5. Decision report and stop. Solver failure blocks advancement; performance failure does not.

## P0-A

Halfspans = 260/340/420 nm, 13/17/21 total ridges. Existing nine ridges retained; add complete symmetric pairs at integer multiples of the original40nm pitch. Residual and outside homogeneous SiO2 boundaries move to the new termination. Matching mesh x coverage extends with 2nm padding; dx/dy, y bounds and all original slit meshes remain unchanged. This is the prescribed mesh strategy, not a claim of identical realized grids. Export actual grids and central-region alignment after solving.

Mask always nine apertures: centers −160..160nm in40nm increments, width20nm. Al8nm, h16 width26nm/residual1nm, source/TFSF/domain/PR/materials unchanged. TFSF±500nm and FDTD±600nm. Last ridge must remain inside termination and TFSF sidewalls.

Primary finite reporting depths:0.5/5/10/15/20/30nm. Also export full available PR depth center contrast. All nine lines: C at mask centers and half-pitch dark samples; central-aperture peak/2 common threshold; half-pitch bounded CD; local peak within each opening; peak coordinates; center/threshold; peak/central peak; explicit NaN reason. Local half-peak CD is diagnostic only. No NaN→0. Reference/deltas always T0 at the same depth/line.

Interpretation uses magnitude and direction of successive changes, with particular attention to0.5/5/10nm; no invented statistical significance cutoff. Report whether late differences shrink relative toT0→T2. Saturation is descriptive, not proof of causal exclusivity; mesh changes must be disclosed. Termination versus finite-mask dominance may remain unresolved.

## P0-B: coarse grid and one refinement rule (frozen before results)

Lossless uniform17nm layer indices: **1.20,1.30,1.40,1.50,1.60,1.70,1.80**. Material name DUV_P0_uniform; k=0. This is a hypothetical index-control dielectric, not a claim of an available commercial193nm material. Change only spacer_1 material in saved periodic homogeneous g1 layout. Keep all mesh objects, source, mask, Al, PR and monitors unchanged.

Primary search objective = largest C0.3 contrast-decay depth among successfully solved, finite/numerically readable models; retain every point even if Ctop/CD/tradeoff criteria fail. Do not exclude scientifically unfavorable points. If best C0.3 ties within1e−9nm, prefer index closest to original1.5607, then smaller index. This tiny tie threshold handles numerical identity, not significance.

Exactly one local refinement: best coarse n±0.10 at step0.025, clipped to[1.20,1.80]; reuse any exact existing n rather than rerun. At an endpoint, perform only the in-range half-neighborhood and explicitly call the optimum range-limited. No further range expansion or second refinement. At most6 new fine indices (interior). If all coarse runs have C0.3=0, skip refinement and report failure of the tested family under this objective. Any solver/data failure prevents claiming completed optimization.

Report A/B/C using all predeclared metrics: Ctop, C0.3/C1/3/C0.4/C0.5 depths, original optical CDtop with invalid-bracket guard, Cavg20, transmission, R/energy diagnostic, original-plane harmonic amplitudes. Keep each metric's direction and limitation visible; highest C0.3 alone does not establish superiority. A best sampled index is not a global optimum over every possible homogeneous material.

## Provenance and execution gates

Each case has saved FSP, solver log, progress/error files, actual geometry, source/material snapshot, grids, SHA256 and scientific exports. Solving completes only with successful solver log, readable fields and completion marker. Comparison cannot use a merely saved layout. Record protocol/script hashes before launch. Output roots are audit_20260926/p0_termination and p0_uniform_n; models under new p0_*_20260927_r01 folders. Stage advancement must preserve requested ordering.
