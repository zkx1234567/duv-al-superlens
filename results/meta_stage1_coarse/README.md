# Stage 1 execution notes

- Scope: 243 requested tuples (9 fill factors x 9 depths x 3 offsets), split into nine independent subbatches.
- Preflight h=0 passed against the solved Case C, including PR monitor grid equality.
- Each subbatch saves independent Control A / Control B FSP files and gates itself before patterned solves.
- Control A reuses the original solved Case C. Control B is freshly solved through the meta builder.
- h=0 fill variants reuse that subbatch's Control B and are marked reused_h0=1. They are not 27 independent physical geometries.
- Air/vacuum fills top-down trenches; Cr mask position stays fixed. The assumption was presented before starting.
- All numerical extraction, averaging, normalization and ranking are performed in LSF. PowerShell only launches processes and records file hashes/status.
- All nine batches are dispatched by scripts/11_meta_orchestrate.ps1, with one concurrent lane per offset.
- After every batch finishes, the orchestrator invokes scripts/13_meta_stage1_merge.lsf to produce meta_stage1_all.csv, three shortlists, top_candidates.csv and meta_stage1_report.md.
- No fine scan or later-stage simulation is dispatched.
- A completed scan may still contain failed or invalid points; inspect status and the solver log audit.
- Preflight geometry_preview_only_unsolved.fsp is a construction preview, not a simulated result.

## Recovery
Do not start a second orchestrator while the current one is active. A resumed subbatch reuses solved FSPs and regenerates its CSV. A global STOP_H0_FAILED.txt requires diagnosis before any restart. Do not remove the marker to bypass the control gate.

## Script API reference
The LSF text substitution uses replacestring; replace is positional: https://optics.ansys.com/hc/en-us/articles/360034926053-replace-Script-command
