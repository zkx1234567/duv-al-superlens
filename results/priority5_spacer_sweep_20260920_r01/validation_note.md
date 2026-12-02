# Priority 5：realistic Case B spacer 优化验证说明

## 范围与方法

- `run_id = priority5_spacer_sweep_20260920_r01`。
- 材料配置为 `realistic_baseline`，波长 193 nm，TM 入射，周期 40 nm、开口 20 nm、Cr mask 40 nm、PR 60 nm。
- 使用 Priority 4 的高通量种子 Al=8 nm；Al=13 nm baseline 保留为历史对照，本阶段不重复扫描。
- 先固定上 spacer=20 nm，扫描下 spacer 0–30 nm；再固定下 spacer=0 nm，扫描上 spacer 0–30 nm。粗扫步长 2 nm、局部网格 0.25 nm；候选区用 0.125 nm 复核，最终候选再用 0.10 nm 检查。
- 零厚度 spacer 的吸收预算使用共享界面通量面，避免把监视面偏移到相邻有损材料内部。
- 44 个 `.fsp` 均保留对应引擎 `.log`；所有日志均含 `Simulation completed successfully`。

## 下 spacer 扫描

粗扫 16 点中有 4 点得到正顶面对比度，2 点得到正 EED，没有任何点得到有效全深度 CD。最大顶面对比度位于下 spacer=0 nm：`C_target=0.806501`、`C_avg=0.087057`、`EED=7.46255 nm`。

0–2 nm 的 0.125 nm 网格复核仍给出边界最优。下 spacer=0 nm 时：

- `C_target=0.803629`
- `C_avg=0.0865635`
- `EED=7.39001 nm`
- `H1=1.096952`
- `T=0.185200`
- 能量闭合误差 `1.00381e-4`

0.25→0.125 nm 的 `delta_C=0.002872`，通过 `|delta_C|<=0.005`；下 spacer=2 nm 的 `delta_C=0.005720`，未通过同一阈值。因此后续固定下 spacer=0 nm。

## 上 spacer 扫描

粗扫 16 点全部为正顶面对比度，14 点具有正 EED，没有任何点得到有效全深度 CD。粗扫中顶面对比度峰值在 18 nm，`C_target=0.865617`；平均对比度峰值在 12 nm，`C_avg=0.139033`；EED 峰值在 8 nm，`EED=13.0530 nm`。

16–20 nm 的 0.125 nm 网格复核显示顶面对比度峰值位于 17 nm：`C_target=0.874778`、`C_avg=0.117214`、`EED=9.73812 nm`、顶面光学 CD=22.0344 nm。16、18 nm 的粗细网格 `delta_C` 分别为 0.013462 和 0.005821，说明 0.25 nm 粗网格不足以封版该峰区。17 nm 的直接 0.25→0.125 nm 检查也未通过，`delta_C=0.010002`。

## 最终候选与收敛

最终候选为 Al=8 nm、上 spacer=17 nm、下 spacer=0 nm。0.10 nm 网格结果为：

| 指标 | 数值 |
|---|---:|
| `C_target`（PR 顶面下 0.5 nm） | 0.876603 |
| `C_avg` | 0.117285 |
| EED | 9.73000 nm |
| 顶面光学 CD | 22.0093 nm |
| 顶面 CD 有效 | 1 |
| 全深度 CD 有效 | 0 |
| `H1` | 1.104627 |
| R | 0.169230 |
| T | 0.174611 |
| Cr 吸收 | 0.603879 |
| Al 吸收 | 0.0281955 |
| PR 吸收 | 0.0239931 |
| 能量闭合误差 | 9.24538e-5 |

0.125→0.10 nm 的 `delta_C=0.001825`，通过 `|delta_C|<=0.005`；`delta_EED=0.00812 nm`，`delta_T=0.000260`。因此最终报告采用 0.10 nm 结果。

全深度 CD 仍无效，所以完整 FOM 仍无效。候选选择依据为正且收敛的顶面对比度、局部峰值趋势、EED 以及仅作排序用途的 provisional FOM；不能把 provisional FOM 表述为已通过的全深度成像指标。

## 与固定 spacer 种子的对照

在同为 Al=8 nm、0.125 nm 网格的条件下：

- 固定 spacer 种子（上 20 nm、下 8 nm）：`C_target=-0.0589450`、`C_avg=-0.0219271`、EED=0、`H1=0.920899`。
- 优化 spacer（上 17 nm、下 0 nm）：`C_target=0.874778`、`C_avg=0.117214`、EED=9.73812 nm、`H1=1.096953`。

同材料和 Al 厚度下，spacer 调整使 `delta_C_target=+0.933723`。这表明几何匹配是本阶段恢复正对比度的主因。Case C 的正式因果结论仍需在下一阶段通过 TM/TE/no-Al、时间收敛及统一网格控制建立。

## 结论与下一步

Priority 5 已完成并封存。推荐将 Al=8 nm、上 spacer=17 nm、下 spacer=0 nm 作为 Priority 6 Case C 的起点，并使用 0.10 nm 网格结果作为当前数值基准。下一阶段应完成 Case C 的 TM/TE/no-Al 控制、时间收敛，并根据控制结果决定是否进行局部 Al×下 spacer 联合扫描。
