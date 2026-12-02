# Priority 1 validation note
日期：2026-09-19；批次：priority1_20260918_r01；软件：Ansys Lumerical 2025 R1 FDTD。

## 结论与范围

已完成 A/B 同几何材料包对照及各自 TE、no-Al TM 控制，共六组。当前离散设置下，整套真实材料替换使 TM 的 C_target_top 降低 0.87009，并使从 PR 顶部连续满足 C_target≥0.3 的 EED 从 7.063 nm 降为 0。B 在预定亮暗采样点发生对比度反转。

这是固定几何下整个材料包的影响，包括 Al 光学常数、mask Al→Cr、spacer 和 PR/基底变化。不能将差异归给 Al 的 n,k 单项。旧的 0.789→0.160 同时改了几何，且提取定义不同，不能直接分摊其下降量。几何优化能恢复多少，需要 B→C 后续对照。

## TM 主结果

|指标|A：literature simplified|B：同几何真实材料|B−A|
|---|---:|---:|---:|
|C_target_top|0.777052|−0.093041|−0.870092|
|C_target_avg|0.077919|−0.012729|−0.090648|
|EED (nm)|7.06333|0|−7.06333|
|CD_optical_top (nm)|22.75297|NaN|NaN|
|H1_abs|0.730660|0.470117|−0.260543|
|R|0.374861|0.214979|−0.159881|
|T|0.132476|0.101851|−0.030625|
|A_residual|0.492663|0.683169|+0.190506|

B 顶部整个周期的强度均超过当地最大值的一半，无法取得中心相连亮线的两个阈值交点，所以 CD_optical 未定义。NaN 不是零线宽。A 的新线宽使用原始半高阈值，不能直接与旧的暗背景扣除线宽约 21 nm 等同。

|控制|A C_target_top|B C_target_top|EED|
|---|---:|---:|---:|
|TE|0.00121480|0.00080192|均为 0 nm|
|no-Al TM|0.01635831|0.00310923|均为 0 nm|

A 的 TM 优于 TE/no-Al 的趋势支持偏振相关的近场增强，但单一控制趋势不能独立证明完整 SPP 机制。B 即使保留离散倏逝谐波，也没有形成达到阈值的目标曝光对比度。

## 几何、网格与求解检查

共同几何为 P40 / CD20 / mask40 / Al13 / upper20 / lower8 / PR60 nm。物理深度 z=−solver y，PR 顶为 y=0。Al 区间 y=8..21 nm；mask y=41..81 nm。no-Al 以 spacer 材料填充原 13 nm 槽位；CSV 的 Al_nm=0、lens_slot_nm=13，避免把替换槽厚度称为金属厚度。

六组实际 x/y 网格坐标长度均为 161/677，坐标逐点差为 0；几何、光源、通量及谐波监视器位置差为 0，见 grid_identity.csv。13 nm CAD Al 与相邻网格边界跨度一致，边界浮点偏差约 1e−13 nm。这仅证明网格边界放置一致，尚未证明有效材料张量金属厚度。

当前设置：活动区 y=−62..83 nm、全周期 x 范围，0.25 nm override；外围 4 nm override；conformal variant 0；dt stability=0.99。细网格仍覆盖整个活动堆栈，接口局部细化策略与网格扫描待 Priority 2。variant 0 不将 conformal 处理用于金属，必须进一步评估金属界面的离散误差。参见 [Ansys mesh refinement](https://optics.ansys.com/hc/en-us/articles/360034382614-Selecting-the-best-mesh-refinement-option-in-the-FDTD-simulation-object)。

TM 的 Ez 强度分量为 0；TE 的 Ex/Ey 为 0、Ez 占比为 1。六组引擎成功结束，最大仿真时间 1000 fs、auto shutoff=1e−6。实际停止时间如下，不能把最大允许时间当作实际积分时长：

|算例|实际时间 fs|结束 shutoff|
|---|---:|---:|
|A TM|20.61223|8.94218e−7|
|A TE|10.64791|8.98411e−7|
|A no-Al TM|17.95901|9.27498e−7|
|B TM|12.94737|9.10499e−7|
|B TE|8.289491|9.96113e−7|
|B no-Al TM|8.171570|9.71065e−7|

源距 mask 顶部 75 nm，通量监视器距 mask 顶/PR 底各 45 nm，名义 PML buffer 170 nm。这些距离尚未做敏感性验证。相同网格消除了网格改变的混杂因素，但不能消除材料相关的离散误差；尚未完成 mesh/time convergence。

## 指标的可复现定义

1. I_norm=|E|²/|E_inc|²，源振幅 1 V/m，使用 FDTD CW 归一化场。
2. I_bright 为开口中心 x=0 的插值强度；I_dark 为 x=±P/2 两个遮光条中心的平均。C_target=(I_bright−I_dark)/(I_bright+I_dark)，保留符号，禁止取绝对值。
3. top 为严格位于 PR 内的最近样点 z=0.25 nm，bottom 为 59.75 nm。排除浮点误差落在界面的伪内部点。C_avg 在深度上梯形积分，顶部/底部各 0.25 nm 缺口使用最近样点延拓。
4. EED 从物理 PR 顶部开始连续满足 C_target≥0.3，首个交叉点线性插值；顶部 0..0.25 nm 使用首样点值。7.063 nm 精度受 0.25 nm 采样与该延拓假设限制，不是传统成像 DOF。
5. CD_optical 使用 0.5×当层最大 I_norm 阈值，求中心相连区间宽度，不扣暗背景。没有有限双侧交点时为 NaN。不是 printed/resist CD；完整 CD_optical(z) 与 C_target(z) 均在 *_depth.csv。
6. R=1+transmission(R_monitor)，T=−transmission(T_monitor)；A_residual=1−R−T。尚无独立分材料吸收积分，A_Cr、A_Al、A_PR、energy_error 与 CD_resist 为 NaN，不能把 A_residual 宣称为已验证的材料吸收。
7. 周期模型 sidelobe 为 not_applicable；未输出有限图形旁瓣结论。

## 离散谐波

对完整周期场作梯形 Fourier 积分，kx=m·2π/P，m=−5..5。TM 使用 Ex，TE 使用 Ez。输入/输出面在 Al 界面外各 0.125 nm；H_m=E_out,m/E_in,m，保留相位。输入谱需超过相对最大幅度 1e−3 与绝对 1e−10 两个门槛。no-Al 使用其自身输入/输出比；H_noAl>1e−6 且输入有效才输出 G。

m=1 对应 kx/k0=4.825，属于倏逝波。A/B 输入幅度分别约 0.55542/0.06537，输出约 0.40582/0.03073。H_noAl 分别为 0.14262/0.13842，G 约 5.123/3.396，仅为次要指标。该 G 与历史原始输出幅度比“69×”定义不同。

当前为固定 mask 耦合总场比，包含反馈和激励差异，不是去嵌后的 Al 本征连续传递函数；连续 H(kx) 留给后续扫描。

## 文件与验收边界

六个已求解 FSP 和 *_p0.log 位于 ../../models/priority1_20260918_r01/。本目录保存所有 CSV、两张同坐标同归一化折线图、脚本快照与校验清单；未用独立色标场图比较材料性能。原始场可从 FSP 读取。

精确文献复现 case_reference_exact 尚无完整可核验参数；缺失项为 parameter_unavailable_from_source。不得把 Case A 称作 exact literature reproduction。

Priority 1 完成。Priority 2 起的收敛、能量预算、Case C、连续 H(kx)、PR 剂量模型和有限图形均未完成，当前不能宣布 baseline 已达到论文级数值可信或进入 metasurface 阶段。旧 Word 报告仅为历史资料，本说明与 baseline_summary_v2.csv 为当前结论依据。
