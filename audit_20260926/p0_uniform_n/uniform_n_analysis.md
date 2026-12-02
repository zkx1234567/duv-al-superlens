# Uniform-index control results

Best sampled uniform index under preregistered C0.3 objective: 1.675000000000000 (F3). This is a finite-range sampled optimum, not a global material optimum. All solved cases and unfavorable points retained in uniform_n_results.csv.

|Case|n|C0.3 nm|C0.4 nm|C0.5 nm|CDtop nm|Cavg20|T|Ctop|energy error|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|A_original_uniform|1.560700000000000|9.676763605962702|8.111392768177776|6.747762102149285|21.97520195142404|0.3491869603247190|0.1749394525101675|0.8765158917164211|9.478439658139326e-05|
|F3|1.675000000000000|11.39221501221294|9.590448094866446|8.075093843669183|20.83124426150919|0.4363818576970763|0.1931723345932793|0.9927361480249046|0.0001046930468928675|
|C_patterned_h16|1.560700000000000|13.78564790255947|12.12674766491355|10.71699549971201|21.81625533574710|0.5474231534530540|0.1369391593862731|0.9162291068361252|7.976839952350545e-05|

No single favorable metric establishes superiority. Compare all predeclared metrics, actual mesh and finite-range boundary status before the final manuscript verdict. Uniform-index k=0 is a hypothetical control, not a commercially validated dielectric. The patterned reference n entry denotes ridge-material index, not an effective layer index.

## Final scientific review
Completed: see ../p0_decision_report.md sections B-E and multimetric_comparison.csv. Overall PARTIALLY SUPPORTED: h16 has greater threshold depth and Cavg20 than every sampled uniform index, while uniform controls have higher top contrast and transmission. Best sampled C0.3 index is 1.675. Saved-model material/source/grid and direct field checks completed for all 13 new uniform models in final_model_review.csv. No further simulations launched.

