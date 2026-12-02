# Priority 7 — archived run instructions

This dataset is now sealed. See validation_note.md and FINALIZED.txt for status and limitations. The instructions below describe the original run.

The two modes are fixed_duty_cycle (CD=P/2) and fixed_CD (CD=20 nm). Requested periods: 30, 35, 40, 45, 50, 60, 70, 80, 100, 120, 150, 200 nm. All use Case C realistic materials, Al=8 nm, upper spacer=17 nm, lower spacer=0 nm, local target mesh=0.10 nm, fixed 50 fs, conformal variant 0. The run configuration is in 00_parameters.lsf.

The 40 nm / 20 nm Al and no-Al models are byte-for-byte copies from Priority 6 TM_time_50fs_mesh_0p10nm.fsp and noAl_TM_time_50fs_mesh_0p10nm.fsp. The accompanying *_source_p6.log files retain their original solver provenance. They are reused, not new independent runs.

H is the m=1 complex Fourier amplitude ratio of total Ex on solver y=8.125 nm and y=-0.125 nm. It includes interface response and a finite PR/substrate stack. It is a sampled mask-excited transfer ratio, not an independently de-embedded intrinsic lens S parameter. Classification uses vacuum k0; the light lines in each dielectric differ.

Input validity uses both absolute and relative floors configured in 00_parameters.lsf. Relative gain is valid only when both inputs are valid and H_noAl exceeds H_control_min. Invalid ratios are written NaN. The no-Al slot flux residual is recorded as numerical flux mismatch, not Al absorption.

Pairwise actual x/y grid equality is checked before a row is accepted. Existing Case C mesh/time convergence at P=40 nm does not by itself establish convergence at every new period. Further checks must be selected from completed scan results.

The wrappers capture LSF errors using the official [try command](https://optics.ansys.com/hc/en-us/articles/360034928513-try-Script-command). Solver launch follows [Ansys Windows command-line documentation](https://optics.ansys.com/hc/en-us/articles/360024812334-Running-simulations-using-the-Windows-command-prompt). A nonempty driver_error.txt indicates failure of that invocation; timestamp matters if a retry is running.

09_kx_finalize.lsf reloads all completed FSP files, checks harmonic validity, and generates numeric tables and Lumerical plots. It must run after both scans finish; invoke without -nw to export figures.

