# 已保存模型
当前六个已求解模型位于 priority1_20260918_r01 的 A/B 子目录，各含 TM.fsp、TE.fsp、noAl_TM.fsp 与引擎日志。
Priority 2 最终的 20 个 grid-locked 网格、conformal 端点和固定时间窗模型位于 priority2_gridlocked_20260919_r03。
Priority 3 的两套分材料吸收预算模型及引擎日志位于 priority3_absorption_20260919_r01。
Priority 4 的 22 个 Al 厚度粗扫模型和 5 个 0.125 nm 网格局部复核模型及引擎日志位于 priority4_Al_sweep_20260920_r01。
Priority 5 的 44 个 spacer 粗扫、局部复核和候选收敛模型及成功引擎日志位于 priority5_spacer_sweep_20260920_r01。最终候选模型为 Al_8nm_lower_0nm_upper_17nm_mesh_0p10nm.fsp。
Priority 6 的 15 个已求解 Case C 控制、时间收敛和 Al×下 spacer 联合扫描模型及成功引擎日志位于 priority6_case_C_20260920_r01。`probe_build.fsp` 是无求解数据的构建诊断文件，明确排除在科学模型计数和哈希之外。
旧 literature_reproduction / realistic_baseline 目录为历史阶段，不是 v2 同几何对照。详见项目 README。

Priority 7：priority7_kx_20260921_r01 保存两种模式共 48 个已求解模型，其中 4 个 P40 模型复用 P6，44 个为新求解。数据集已封版，后续须使用新 run_id；新周期收敛尚未逐点验证。

Priority 8：priority8_PR_20260921_r01 的三个 FSP 为 P6 原模型的逐字节副本，未重新求解；用于 PR 吸收和相对剂量阈值后处理。
