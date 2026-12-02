# Priority 6：Case C realistic optimized 验证说明

## 范围

- `run_id = priority6_case_C_20260920_r01`。
- Case C 使用 `realistic_baseline` 材料、P=40 nm、mask CD=20 nm、Cr mask=40 nm、PR=60 nm。
- 顺序优化得到的几何为 Al=8 nm、上 spacer=17 nm、下 spacer=0 nm。
- 最终网格目标 0.10 nm，conformal variant 0；固定时间窗，关闭 auto shutoff。
- 运行 TM 25/50/100 fs、TE 50 fs、no-Al TM 50 fs，以及一个 0.15 nm/50 fs 的 A/B/C 数值匹配点。
- 另做 Al={8,9,10} nm、下 spacer={0,1,2} nm、上 spacer=17 nm 的 3×3 局部联合扫描，网格 0.25 nm、时间窗 50 fs。

## Case C 最终性能

以 0.10 nm 网格、50 fs TM 为主结果：

| 指标 | 数值 |
|---|---:|
| `C_target`，PR 内 0.5 nm | 0.876603 |
| `C_target_avg` | 0.117285 |
| EED | 9.73000 nm |
| `CD_optical`，PR 内 0.5 nm | 21.9844 nm |
| `H1_abs` | 1.104627 |
| R | 0.169230 |
| T | 0.174611 |
| `A_Cr` | 0.603879 |
| `A_Al` | 0.0281955 |
| `A_PR` | 0.0239931 |
| 能量闭合误差 | 9.24538e-5 |

顶面附近的光学 CD 有效，但全 PR 深度 CD 仍无效，因此完整多指标 FOM 仍不能宣称通过。这里的 `CD_optical` 是 0.5 nm 深度插值值；Priority 5 报告的 22.0093 nm 是最靠近 PR 顶面的第一内部网格点，两者定义不同。

## 时间收敛

25→50 fs：

- `delta_C=6.00495e-5`
- `delta_R=6.87150e-7`
- `delta_T=5.38132e-7`

50→100 fs：

- `delta_C=6.27843e-8`
- `delta_R=5.13807e-8`
- `delta_T=8.90278e-9`

两级增量均通过 `delta_C<0.005`、`delta_R<0.01`、`delta_T<0.01`。Case C 的固定时间窗收敛通过，50 fs 足以作为后续扫描窗口。

## TM、TE 与 no-Al 控制

三组控制均使用 0.10 nm 网格和 50 fs：

| 控制 | `C_target(0.5 nm)` | `C_avg` | EED (nm) | `H1_abs` | T |
|---|---:|---:|---:|---:|---:|
| TM + Al | 0.876603 | 0.117285 | 9.73000 | 1.104627 | 0.174611 |
| TE + Al | 0.0001967 | 0.0003117 | 0 | 0.256455 | 0.075953 |
| TM no-Al | 0.0478464 | 0.0051269 | 0 | 0.270906 | 0.296826 |

TM→TE 和 Al→no-Al 都使正成像对比度与 EED 消失。该结果支持优化结构的恢复与 TM 偏振下的 Al 层近场传递有关，而不能用总透射率提高解释：no-Al 的 T 更高，但目标对比度和 EED 均显著更差。

## A→B→C 因果对照

为避免时间窗和目标网格不同，A/B/C 表使用统一 0.15 nm 目标网格与 50 fs 固定时间窗：

| Case | `C_target(0.5 nm)` | `C_avg` | EED (nm) | `H1_abs` | R | T |
|---|---:|---:|---:|---:|---:|---:|
| A literature simplified | 0.675014 | 0.0616564 | 5.65417 | 0.737980 | 0.368531 | 0.158274 |
| B same geometry, realistic materials | -0.0845465 | -0.0120549 | 0 | 0.456337 | 0.218469 | 0.102512 |
| C realistic optimized | 0.872943 | 0.117010 | 9.73572 | 1.091446 | 0.168491 | 0.174188 |

- A→B 只改变材料包：`delta_C=-0.759561`，EED 减少 5.65417 nm。
- B→C 只改变 Al/spacer 几何：`delta_C=+0.957489`，EED 增加 9.73572 nm。
- A→C 总变化：`delta_C=+0.197928`，EED 增加 4.08155 nm。

因此，真实材料在未重新匹配的 A 几何中导致强烈性能下降；重新优化 Al/spacer 几何能够恢复并超过简化 benchmark 的顶面附近对比度和 EED。Case A 在 Priority 2 未通过空间网格/conformal 收敛，所以涉及 A 的绝对数值仍需保留这一限制；B→C 的几何恢复结论更稳健。

## 局部 Al×下 spacer 联合检查

3×3 粗扫的最大对比度仍位于 Al=8 nm、下 spacer=0 nm：`C_target=0.864776`、EED=9.76901 nm。增加 Al 厚度或下 spacer 均使对比度下降；Al=10 nm、下 spacer>=1 nm 时发生对比度反转。该扫描确认顺序优化点没有被 8–10 nm、0–2 nm 范围内的参数耦合推翻。

最优点位于允许扫描域的 Al 与下 spacer 双边界。结论仅限用户规定的 Al>=8 nm 与下 spacer>=0 nm，不外推到 Al<8 nm。

## 验证与限制

- 15 个科学 FSP 对应 15 个成功引擎日志，均含 `Simulation completed successfully`。
- 目录中保留一个无求解数据的 `probe_build.fsp`，它是批处理诊断时生成的几何构建探针，明确排除在科学模型、哈希和模型计数之外。
- Case C 的 0.15→0.10 nm `delta_C=0.003660`，与 Priority 5 的 0.125→0.10 nm `delta_C=0.001825` 一致支持最终网格结果。
- 全深度 CD 尚无效；PR 吸收剂量与 `CD_resist` 尚未执行。

## 结论

Priority 6 已建立并验证 Case C。Case C 的时间收敛、能量闭合、TM/TE/no-Al 控制和局部 Al×下 spacer 联合检查均完成。下一阶段进入 Priority 7，在保持 fixed-duty-cycle 与 fixed-CD 模式明确分离的条件下计算真正的 `H(kx)`。
