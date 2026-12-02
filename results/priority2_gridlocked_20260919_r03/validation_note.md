# Priority 2 validation note

日期：2026-09-19  
最终批次：`priority2_gridlocked_20260919_r03`  
求解器：Ansys Lumerical 2025 R1 FDTD，全部科学计算与图表由 LSF 完成。

## 判定

Priority 2 的预定扫描和数值诊断已经完成，但验收结果不是“两套模型均完全收敛”。

- Case A（Literature-inspired simplified benchmark）未通过空间网格收敛。最细两档之间：`ΔC=0.06799`、`ΔCD=0.771 nm`、`ΔR=0.00759`、`ΔT=0.01475`。C 和 T 超过标准，且 conformal variant 0/1 给出相反符号的对比度。
- Case B（同几何真实材料包）在最细两档之间通过 C、R、T 标准：`ΔC=0.000951`、`ΔR=0.001834`、`ΔT=0.000417`。但目标图形反转使 CD_optical 没有有限双侧阈值交点，因此 CD 收敛无法验证，整体状态为部分收敛。
- 两个 Case 的 50→100 fs 固定时间窗均通过 C、R、T 增量标准。时间收敛不构成当前主要误差源。
- 所有最终批次的 A/B 坐标网格逐点相同；13 nm Al 的 CAD、相邻网格跨度及介电张量积分等效厚度均为 13 nm，消除了不同 mesh 档位的金属厚度 snapping 混杂。

因此，Priority 1 中“真实材料 Case B 在当前 40/20 nm 几何下产生负目标对比度”的方向性结论得到数值支持；A→B 的精确差值仍不能作为收敛后的材料效应定量值，因为 Case A 未收敛。

## 最终网格策略

使用局部 override：

- PR bulk：1 nm；
- PR top、整个 Al 与上下界面、Cr/Al mask 边缘：目标档位不大于 0.50、0.35、0.25、0.20、0.15 nm；
- 外围 buffer：4 nm；
- 主收敛序列使用 conformal variant 0；另做 variant 1 金属界面对照；
- `dt stability factor=0.99`，自动终止扫描为 `1e-8`。

为保持所有整数纳米界面共格，实际局部步长取能整除 1 nm 的最大步长：0.5、1/3、0.25、0.2、1/7 nm。由此 mask 边缘、PR top、Al 的 8 nm 与 21 nm 界面都落在网格线上。

`grid_identity.csv` 显示五档 A/B 网格坐标的最大差均为 0。`effective_Al_thickness_audit.csv` 显示所有档位、两种 conformal variant、两套材料的 CAD Al、网格跨度和各向介电张量积分等效厚度均为 13 nm，仅有浮点舍入量级差异。

早期诊断批次 `priority2_20260919_r01` 与 `priority2_aligned_20260919_r02` 被保留。它们证明简单指定 0.35/0.15 nm 或只对 Al core 做整数分割仍会发生界面偏移；这些批次不作为最终收敛表。

## 网格结果

主序列为 grid-locked conformal variant 0；`C_target` 统一在 PR 内 `z=0.5 nm` 比较，避免不同网格首样点位置变化。

|目标 mesh (nm)|实际局部步长 (nm)|A C_target|A EED (nm)|A CD_optical (nm)|B C_target|B EED (nm)|
|---:|---:|---:|---:|---:|---:|---:|
|0.50|0.500000|0.786564|8.7204|23.0447|−0.091885|0|
|0.35|0.333333|0.792443|7.8297|22.7161|−0.087856|0|
|0.25|0.250000|0.773701|7.2120|22.7713|−0.086453|0|
|0.20|0.200000|0.742570|6.6409|23.0326|−0.085386|0|
|0.15|0.142857|0.674576|5.6488|23.8038|−0.084435|0|

Case A 的最细档仍沿一个明显斜率变化，不能外推为极限值。其无损 spacer/PR、Al mask 和超薄 plasmonic 层形成的近共振配置对离散方法很敏感。Case B 的负号在所有 mesh 档位保持不变。

## Conformal metal-interface 对照

|Case|目标 mesh|variant 0 C|variant 1 C|
|---|---:|---:|---:|
|A|0.25|0.773701|−0.262120|
|A|0.15|0.674576|−0.196257|
|B|0.25|−0.086453|−0.082339|
|B|0.15|−0.084435|−0.082547|

Case A 对是否在金属界面应用 conformal mesh 极端敏感，当前没有证据选择其中一条作为唯一正确极限。Case B 的两种处理给出一致的对比度反转和接近的 R/T。

Ansys 官方说明，variant 0 不对金属使用 CMT；variant 1 对金属使用 CMT，但在金属介电常数与介质差异大且网格不足时可能产生数值伪影，应通过严格收敛比较决定。参考：[Selecting the best mesh refinement option](https://optics.ansys.com/hc/en-us/articles/360034382614-Selecting-the-best-mesh-refinement-option-in-the-FDTD-simulation-object) 与 [Convergence testing process](https://optics.ansys.com/hc/en-us/articles/360034915833-Convergence-testing-process-for-FDTD-simulations)。

## 时间收敛

最细 grid-locked variant 0 采用 25/50/100 fs 固定窗口，关闭自动终止以便直接比较。

|Case|窗口 (fs)|C_target|R|T|相对前一档通过|
|---|---:|---:|---:|---:|---:|
|A|25|0.674359|0.368534|0.158304|—|
|A|50|0.675014|0.368531|0.158274|是|
|A|100|0.675013|0.368531|0.158274|是|
|B|25|−0.084504|0.218468|0.102511|—|
|B|50|−0.084546|0.218469|0.102512|是|
|B|100|−0.084546|0.218469|0.102512|是|

50 fs 已足以满足本轮 C/R/T 时间增量标准；最终表保留 100 fs 作为验证点。

## 边界与距离敏感性

诊断批次 r01 在最细 variant 1 上分别改变 PML buffer、source distance、flux-monitor distance 和 PR bulk mesh。Case A/B 的 C、R、T 变化均显著小于 Case A 的 mesh/conformal 差异；这些检查支持当前主要问题来自空间离散与金属界面处理。详细数值见 `../priority2_20260919_r01/numerical_checks.csv`。

## 文件与下一步

- `mesh_convergence_local.csv`：最终 grid-locked 主扫描；
- `mesh_convergence_assessment.csv`：逐档差值与判定；
- `time_convergence.csv`：固定时间窗；
- `effective_Al_thickness_audit.csv`：CAD、网格跨度、介电张量积分；
- `conformal_variant_comparison.csv`：variant 0/1 端点；
- `grid_identity.csv`：A/B 实际坐标一致性；
- `models/priority2_gridlocked_20260919_r03/`：20 个已求解 FSP 和引擎日志。

Priority 3 可以继续做 absorption budget，但应同时保留以下限制：Case B 可作为数值较稳定的真实材料 baseline；Case A 仅保留为未收敛的敏感 benchmark，不能用于精确定量材料损失。进入 Case C 优化前，应以真实材料 Case B 为起点，并继续对最终候选几何做局部 mesh 复核。
