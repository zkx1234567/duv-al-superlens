# P0 live workflow handoff

User authorization and strict scope: p0_protocol/user_request.txt. Only termination and uniform-index controls, stop after p0_decision_report.md. No renewed permission needed for these models, but do not start all18 earlier proposed models.

2026-09-27: preflight complete; T0 saved-field metrics regression reproduced old values. T2/T4/T6 layouts validated. Uniform seven coarse layouts and predeclared refinement protocol prepared, no uniform solves launched.

Running termination orchestrator: p0_protocol/run_termination.ps1, PID38232 at launch. T2/T4 GUI30636/5588, engines17064/45628 at launch; these IDs are historical, check live process/status before action. T6 is queued, at most2concurrent. The runner verifies solver log and COMPLETE, then calls05_termination_postprocess and hashes FSPs. It ends at TERMINATION_COMPLETE_REVIEW_BEFORE_UNIFORM. It does NOT launch uniform automatically.

Next action after termination completes:
1. Read termination_results.csv, termination_analysis.md, actual grids and logs. Complete the six requested causal comparisons; compare both edges and central metrics. Engine grid was11628x1145 for T2/T4 vs original11628x1131; same configured mesh strategy does not mean identical realized grid. Assess central node alignment before strong attribution. Do not automatically add aT0solve unless specifically necessary for framework validation allowed by user.
2. Preserve all results; classify termination-dominated/finite-mask-dominated/mixed/unresolved based on actual effects, with no invented significance cutoff.
3. Only after this analysis, launch uniform U1..U7 (new layouts already under models/p0_uniform_n_20260927_r01). Reuse03_solve_case.lsf with p0_kind="uniform" and p0_tag="U1" etc. Create per-case wrappers/error files and a fail-closed orchestrator; check model preflight hashes before solve.
4. Run06_uniform_postprocess with p0_uniform_phase="coarse". ReferencesA/C are originalg1/g3. The reference-only postprocessor was tested and recovered the expected values. Later-addedperformance_passandnumericguardsareprepared; recheck fullcoarseexport on completion.
5.07_prepare_one_refinement is layout-only, follows preregistered bestC0.3±.1 step.025 clipped[1.2,1.8], excludes existing coarsepoints. Test/reread selection against coarse data; at most onefinebatch. No adaptive secondstage.
6. Run fine models if required, final06phase="final"; snapshot fine geometry/materials/source and hashes just as coarse.
7. Create p0_decision_report.md A–E with all actual new cases, solver completion/hash, adverse performance retained, four manuscript scenarios. Stop; no other simulation topics.

Currentprotocol: p0_protocol/protocol.md. Scientific calculationsLSF only. Original scripts/model/results untouched. New script changes occur only in experiment folders. No old automation or shutdown is part of this execution.

## Update2026-09-27 after termination review

Termination3/3 completed; exit0, emptyerrors, currentFSP hashes match;216 unique records. Actual grid read fromFSP: ROIx[-180,180],y[-60,65] T2/T4 exactly matchT0, T6x maxdifference3.10e-12nm andy exact. Earlierenginegridcounts did not establish observed-region mismatch. No newT0solve needed. Scientific verdictSUPPORTED for termination contribution; mixed operational classification. Partial width/intensity recovery, no peak-position realignment. Completed interpretation appended totermination_analysis.md.

Uniform orchestratorNOW RUNNING: p0_protocol/run_uniform.ps1 launchedPID3580 at17:13. U1/U2 GUI44368/48308 atlaunch, engines14864/25508 atfirstcheck (do not assumeIDs remain current). It runs7coarse, postprocesses, prepares at most6finepoints usingone preregistered refinement, snapshotsgeometry/materials, runsfine, postprocessesfinal, hashesmodels andstopsatUNIFORM_COMPLETE_FINAL_SCIENTIFIC_REVIEW_REQUIRED. It neverstartsotherfamilies. No need to write anothercoarse runner orduplicate launches.

Next: checkp0_uniform_n/batch_status.txt/logs/exitcodes/errors; ifcompleteinspectcoarse/fine selectionrule, verifyFSP/CSVhash andnumericalconsistency, review multi-metric outcome, thenwritep0_decision_report.md A–E withfour manuscript scenarios andallactualnewmodels. Stopafterreport. Any failedmodel requiresdiagnosis before resume; orchestratorduplicate-ledgerguard is intentional.

## Final completion 2026-09-27T19:06:42.3207005+08:00
Both P0 controls are complete and scientifically reviewed. All 16 new FSP hashes rechecked; all completion gates passed. The running PID notes above are historical. Final deliverable: ../p0_decision_report.md, with p0_completion_audit.csv and p0_exact_numerical_table.csv. Termination contribution SUPPORTED (mixed residual mechanism); optimized-uniform comparison PARTIALLY SUPPORTED overall, with a scoped depth advantage and lower transmission/top contrast. STOP: author review is next; do not launch further simulations.


2026-09-27 author requested continuation after P0 report: produced preserved-original Word revision and four LSF plots in report/research_report_20260927_p0. No new solves. See revision_notes.md and qa/final_qa.json. Next work is editorial/literature review, not automatically new simulation batches.

