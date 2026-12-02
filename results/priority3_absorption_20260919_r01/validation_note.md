# Priority 3 absorption-budget validation note

日期：2026-09-20  
批次：`priority3_absorption_20260919_r01`  
求解器：Ansys Lumerical 2025 R1 FDTD；仿真、通量归一化、材料分区和图形均由 LSF 完成。

## 方法

在最终 grid-locked 网格上重新运行 Case A 与 Case B：目标局部网格 0.15 nm，实际步长 1/7 nm，conformal variant 0，固定时间窗 100 fs，关闭 auto shutoff。

每个材料层的吸收使用其上下方无损介质中的净 Poynting 通量差计算。入射方向为 `-y`，因此定义向下功率为 `-transmission(monitor)`：

- mask 层上下通量差给出 mask absorption；
- Al superlens 上下通量差给出 lens absorption；
- PR 上下通量差给出 PR absorption；
- Case A 的 mask 与 lens 都是 Al，因此二者相加记入 `A_Al`；
- Case B 的 mask 为 Cr，因此分别记入 `A_Cr` 与 `A_Al`；
- 其余 SiO2/spacer/substrate 在本轮配置中均为 `k=0`，所以物理模型中的 `A_other=0`。

`A_residual=1-R-T` 只作为总非透反射功率。它没有被直接称作材料吸收，也没有用于强行补齐某个材料项。能量误差独立计算为：

`energy_error = 1 - (R + T + A_Cr + A_Al + A_PR + A_other)`。

## 结果

| Case | R | T | A_Cr | A_Al | A_PR | A_other | energy_error |
|---|---:|---:|---:|---:|---:|---:|---:|
| A：literature-inspired simplified | 0.368531 | 0.158274 | 0 | 0.473193 | -0.000000293 | 0 | 0.000002521 |
| B：same geometry, realistic materials | 0.218469 | 0.102512 | 0.641194 | 0.024971 | 0.012799 | 0 | 0.000055584 |

Case A 的微小负 `A_PR` 为无损 PR 两侧通量相减产生的数值噪声，量级约 `2.9e-7`，不能解释为光学增益。Case A 的 `A_Al` 由 mask Al 的 0.407511 与 superlens Al 的 0.065682 相加得到。

Case B 中总 residual 为 0.679020，其中 Cr mask 吸收 0.641194，占入射功率 64.12%；Al superlens 吸收 0.024971，占 2.50%；AZ AX2110P PR 吸收 0.012799，占 1.28%。分材料总和与 R/T 的闭合误差为 `5.56e-5`，约占入射功率 0.0056%。

## 判定与物理含义

Priority 3 通过本轮能量闭合检查。真实材料包造成的低透射与低对比度主要伴随 Cr mask 的强吸收，而 13 nm Al superlens 本身只吸收约 2.5% 的入射功率。PR 吸收可测但远小于 Cr mask 吸收。

这说明 A→B 的材料替换不仅改变 Al 的光学常数，还将简化模型中的 Al mask 替换为 realistic Cr mask；因此 `A_Cr` 的显著增加属于完整材料包效应。它不能被单独解释为 Al superlens 损耗增加。

Case A 在 Priority 2 中尚未通过空间网格/conformal 收敛，所以其场对比度与材料效应精确差值仍须保留未收敛限制。能量预算闭合良好并不能替代场分布收敛。

## 保存文件

- `absorption_budget.csv`：要求的分材料能量预算；
- `absorption_flux_detail.csv`：六个界面监视器原始向下通量和分区误差；
- `absorption_budget.jpg`：统一归一化功率分量图；
- Case 子目录中的 `absorption_settings.csv` 与 `materials_used.csv`；
- `models/priority3_absorption_20260919_r01/`：两套已求解 FSP 与引擎日志。

下一阶段为 Priority 4：保持真实材料、P=40 nm、CD=20 nm 不变，进行 Al thickness 8–50 nm 粗扫。优化结果仍需在候选厚度附近做局部网格复核。
