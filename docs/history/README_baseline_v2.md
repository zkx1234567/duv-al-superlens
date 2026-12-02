# 193 nm Al superlens baseline v2

## 当前状态

Priority 7 扫描数据集已封版（priority7_kx_20260921_r01）：24 对 Al/no-Al、48 个已求解模型（含 4 个 P6 复用副本）、6 张图。新增周期尚未逐点完成网格/时间收敛。详见 [验证说明](results/priority7_kx_20260921_r01/validation_note.md) 和 [H(kx) 数据](results/H_kx.csv)。

Priority 1–5 已完成。Priority 6 已正式建立 Case C realistic optimized：Al=8 nm、上 spacer=17 nm、下 spacer=0 nm，在 0.10 nm 网格、50 fs 下得到 `C_target(0.5 nm)=0.876603`、`EED=9.73000 nm`、`CD_optical(0.5 nm)=21.9844 nm`、`H1=1.104627`。25/50/100 fs 时间收敛通过；TE 和 no-Al 控制均失去 EED；3×3 Al×下 spacer 联合扫描仍选择 8 nm/0 nm。全深度 CD 仍无效。

- [验证说明](results/priority1_20260918_r01/validation_note.md)
- [统一汇总 CSV](results/baseline_summary_v2.csv)
- [材料影响差值](results/priority1_20260918_r01/material_only_comparison.csv)
- [实际网格一致性](results/priority1_20260918_r01/grid_identity.csv)
- [Priority 2 验证说明](results/priority2_gridlocked_20260919_r03/validation_note.md)
- [最终局部网格扫描](results/mesh_convergence_local.csv)
- [时间收敛](results/time_convergence.csv)
- [Priority 3 吸收预算说明](results/priority3_absorption_20260919_r01/validation_note.md)
- [分材料吸收预算](results/absorption_budget.csv)
- [Priority 4 验证说明](results/priority4_Al_sweep_20260920_r01/validation_note.md)
- [Al 厚度粗扫](results/Al_thickness_coarse.csv)
- [Al 厚度局部复核](results/Al_thickness_refined.csv)
- [Priority 5 验证说明](results/priority5_spacer_sweep_20260920_r01/validation_note.md)
- [下 spacer 粗扫](results/lower_spacer_coarse.csv)
- [上 spacer 粗扫](results/upper_spacer_coarse.csv)
- [spacer 候选汇总](results/spacer_candidate_summary.csv)
- [最终候选细网格收敛](results/candidate_17_fine_convergence.csv)
- [Priority 6 验证说明](results/priority6_case_C_20260920_r01/validation_note.md)
- [Case C 时间收敛](results/case_C_time_convergence.csv)
- [Case C 控制比较](results/case_C_control_comparison.csv)
- [A/B/C 因果汇总](results/ABC_causal_summary.csv)
- [Al×下 spacer 联合扫描](results/Al_lower_joint_coarse.csv)

## 配置与脚本

所有活动材料常数仅定义在 scripts/00_parameters.lsf，默认 material_profile="realistic_baseline"。Case A 选择 literature_simplified，Case B 选择 realistic_baseline。按最新命名要求，简化模型不再用 literature_reproduction 标签。

统一几何：P=40 nm，开口 CD=20 nm，mask=40 nm，Al=13 nm，上 spacer=20 nm，下 spacer=8 nm，PR=60 nm。A 的 mask 为 Al、spacer 为无损 n=1.70；B 的 mask 为 Cr、spacer 为 SiO2、PR 为 AZ AX2110P。详细 n,k 见配置及各结果目录 materials_used.csv。

- 00_parameters.lsf：唯一参数入口及 case 选择。
- 00_case_builder.lsf：共享几何与材料构建。
- 01_baseline_superlens.lsf：六组运行及重提取入口。
- 01_priority1_io.lsf：设置、网格、几何与 CSV 审计。
- 06_effective_exposure_depth.lsf：有符号 C_target、EED、CD_optical。
- 07_harmonic_transfer.lsf：离散 H_m；不是连续 H(kx)。
- 02_local_mesh_functions.lsf：局部网格、网格锁定与介电张量审计。
- 05_mesh_convergence_gridlocked.lsf：Priority 2 最终批次入口。
- 08_absorption_budget.lsf：Priority 3 分材料界面通量预算。
- 08_absorption_helpers.lsf：可复用的分区通量监视器与能量预算函数。
- 08_Al_thickness_sweep.lsf：Priority 4 的 8–50 nm 粗扫。
- 08_Al_thickness_refine.lsf：Priority 4 的 8–10 nm 局部网格复核。
- 08_Al_thickness_finalize.lsf：Priority 4 汇总、交叉检查与作图。
- 08_lower_spacer_sweep.lsf / 08_lower_spacer_refine.lsf：Priority 5 下 spacer 粗扫与复核。
- 08_upper_spacer_sweep.lsf / 08_upper_spacer_refine.lsf：Priority 5 上 spacer 粗扫与复核。
- 08_spacer_finalize.lsf：Priority 5 汇总、恢复对照、深度曲线与作图。
- 08_spacer_candidate_crosscheck.lsf：17 nm 候选的 0.25/0.125 nm 直接检查。
- 08_spacer_candidate_convergence.lsf：17 nm 候选的 0.125/0.10 nm 最终收敛检查。
- 08_case_C_validation.lsf：Priority 6 已求解模型的验证与表格重建入口。
- 08_case_C_single_run.lsf 与六个 wrapper：Case C 时间、偏振、no-Al 和网格匹配模型。
- 08_case_C_finalize.lsf：LSF 内完成时间收敛、TM/TE/no-Al 与 A/B/C 因果后处理。
- 08_Al_lower_joint_sweep.lsf：Al=8–10 nm、下 spacer=0–2 nm 的局部 3×3 联合检查。

全部仿真、科学计算和图形均由 Ansys Lumerical FDTD / LSF 完成。单波长结果仅适用于 193 nm；不得将单点 n,k 外推为 180–210 nm 宽带数据。

## 保存与复用

Priority 1 run_id 为 priority1_20260918_r01。Priority 2 最终 run_id 为 priority2_gridlocked_20260919_r03。Priority 3 run_id 为 priority3_absorption_20260919_r01。Priority 4 run_id 为 priority4_Al_sweep_20260920_r01。Priority 5 run_id 为 priority5_spacer_sweep_20260920_r01。Priority 6 run_id 为 priority6_case_C_20260920_r01，保存 15 个已求解 FSP、15 个成功引擎日志、时间收敛、TM/TE/no-Al 控制、A/B/C 因果表和 9 点联合扫描。根 results 下保存当前阶段 CSV 副本。

本阶段已封存，继续计算应创建新的 run_id、模型和结果目录，并更新配置；不要覆盖已封存结果。恢复未封存批次时，驱动会复用带 PR_field 数据的 FSP；因此修改物理配置必须换 run_id，不能复用旧模型冒充新计算。

## 历史版本与待办

archive/v1_before_priority1_20260918 保存旧脚本与旧 README；旧 models、results 和 report/193nm_DUV_Al_superlens_FDTD_baseline_report.docx 保留为历史资料。旧 Word 的异几何比较、DOF/线宽/增益定义不作为 v2 结论。

case_reference_exact 尚未构建：原论文 MgO matching layer、完整层序/厚度、mask 与 resist 等未确证参数标记为 parameter_unavailable_from_source，保留用户待补充，不猜值。A 只能称 Literature-inspired simplified benchmark。

后续先用新 run_id 补充关键周期收敛与细扫，再完成 Priority 8 PR 吸收/阈值 CD 和 Priority 9 finite-mask validation。Case A 的空间网格/conformal 未收敛限制继续保留；全部验收前不进入 metasurface。


## Priority 7 补充验证

固定占空比 P100/P120 的 50→100 fs 时间窗检查已完成，四个 Al/noAl 模型满足既有 C/R/T 增量条件，复数 H 相对变化见 results/kx_time_comparison.csv。详见 results/priority7_timecheck_20260921_r01/validation_note.md。空间网格补充批次 priority7_meshcheck_20260921_r01 已完成并封存，四点复数 H 相对变化均低于 0.0041，限制见该阶段 validation_note.md。下一步为 Priority 8。


## Priority 8 完成

Case C 的 TM+Al、TM no-Al、TE+Al 吸收与统一归一化剂量阈值后处理已封存：results/priority8_PR_20260921_r01/validation_note.md。顶部阈值线宽 21.9844 nm，中部/靠近底部未达阈值，全深度 variation 无效。此为相对剂量模型，不是化学显影模型。下一阶段为 Priority 9 finite-mask validation。

## Priority 9 运行中

priority9_finite_20260921_r01 已启动 5/7/9 个透光线条的 TFSF/PML 初始批次。配置与尚待验证的源/边界条件见该阶段 RUNNING.md。结果尚未验收。

Priority 9 初始 5/7/9-line 已求解并生成 CSV/图；初步结果见 results/priority9_finite_20260921_r01/validation_note.md。补充源、时间窗和横向域检查在 priority9_checks_20260921_r01 运行中，尚未封版。

Priority 9 源背景、时间窗及横向域检查已完成：results/priority9_checks_20260921_r01/validation_note.md。9-line 独立细网格检查 priority9_mesh_20260921_r01 正在求解；Priority 9 整体验收仍待该结果。

## Priority 9 已封存

初始有限掩模、源背景、时间窗、横向域和代表性 9-line 网格检查均已完成。最终数值范围与限制见 results/priority9_mesh_20260921_r01/validation_note.md。整个 baseline 的 Case A 空间收敛、精确文献结构及全深度 CD 限制仍保留，不进入 metasurface。新版 Word 已组装，但因 Word 渲染会话错误尚未逐页复核，保存在 report 中作为待复核稿。
