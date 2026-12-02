# 已保存结果
baseline_summary_v2.csv 是 Priority 1 汇总副本。mesh_convergence_local.csv 与 time_convergence.csv 是 Priority 2 最终 grid-locked 批次的副本；完整审计位于 priority2_gridlocked_20260919_r03。absorption_budget.csv 是 Priority 3 分材料能量预算副本；完整通量审计位于 priority3_absorption_20260919_r01。Al_thickness_coarse.csv、Al_thickness_refined.csv 与 Al_sweep_summary.csv 是 Priority 4 的根目录副本；完整 22 点粗扫、5 点局部复核、网格交叉检查和图位于 priority4_Al_sweep_20260920_r01。

Priority 5 根目录副本包括 lower_spacer_coarse.csv、upper_spacer_coarse.csv、spacer_candidate_summary.csv、spacer_recovery_comparison.csv 和 candidate_17_fine_convergence.csv。完整 44 点模型对应的扫描、局部复核、深度曲线、能量预算、收敛检查和图位于 priority5_spacer_sweep_20260920_r01。最终候选为 Al=8 nm、上 spacer=17 nm、下 spacer=0 nm；0.10 nm 网格的 `C_target=0.876603`，但全深度 CD 仍无效。

旧目录为历史阶段；不同几何和旧指标不得与 v2 直接混用。Case A 空间网格仍未收敛。

Priority 6 根目录副本包括 case_C_runs.csv、case_C_time_convergence.csv、case_C_control_comparison.csv、ABC_causal_summary.csv、ABC_causal_deltas.csv、Al_lower_joint_coarse.csv 与 Al_lower_joint_best.csv。完整模型、分控制深度曲线、图和验证说明位于 priority6_case_C_20260920_r01。Case C 的时间收敛和 TM/TE/no-Al 控制通过；全深度 CD 仍无效。

Priority 7 扫描数据集已封版：priority7_kx_20260921_r01。根目录 H_kx.csv 为 24 对汇总，H_kx_fixed_CD.csv 和 H_kx_fixed_duty_cycle.csv 为数值表副本。定义、结果及尚未完成的收敛验证见该阶段 validation_note.md。

Priority 8：PR_absorption_threshold_summary.csv 为 Case C 三控制汇总；完整 Q(x,z)、Q(z)、两类 CD、六张图及验证说明位于 priority8_PR_20260921_r01。
