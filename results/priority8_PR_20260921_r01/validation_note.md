# Priority 8：PR 吸收与相对剂量阈值线宽

日期：2026-09-21。状态：Case C 三组控制的首轮后处理完成并封存。run_id：priority8_PR_20260921_r01。

## 范围与数据来源

采用 Priority 6 的 Case C 已求解 TM+Al、TM no-Al、TE+Al 模型：P40/CD20，Al 8 nm，上 spacer 17 nm，下 spacer 0 nm，PR 60 nm，局部目标网格 0.10 nm，50 fs。本阶段保存三个原模型的逐字节副本和原始日志，未执行新的电磁求解。原阶段数据未修改。

三个模型使用真实材料配置 AZ AX2110P。从各 FSP 材料拟合查询的 193 nm 折射率均为 1.70+0.03i；活动材料常数仍只在 00_parameters.lsf 中定义。

## 吸收密度方法与检查

现有 PR_field 的结果清单无直接吸收密度输出，保存清单见 available_PR_results.txt。采用 Q=0.5 ω ε0 Im(εr)|E|²，使用正 k、exp(-iωt) 的被动损耗约定。该约定见 [Ansys 相位说明](https://optics.ansys.com/hc/en-us/articles/1500006150981-Circular-polarization-and-phase-convention)，材料拟合查询见 [getfdtdindex](https://optics.ansys.com/hc/en-us/articles/360034409694-getfdtdindex-Script-command)。

Q 为 CW 源幅度 1 V/m 对应的 W/m³，不是实验曝光能量或已标定剂量。深度使用 z=-y。三组记录的 PR 内部采样范围均为 0.1–59 nm。为避免外推冒充测量，“top/mid/bottom”分别使用 0.5/30/59 nm；bottom 是靠近底部的内部截面，不是 60 nm 界面本身。

二维吸收积分得到单位不变方向长度上的功率，再除以 sourcepower。分别保留仅内部采样积分和将两端最近内部值延伸至界面的积分。后一项与边界通量比较如下：

|控制|扩展体积分 A_PR|边界通量 A_PR|绝对差|
|---|---|---|---|
|TM+Al|0.02395144|0.02399309|0.00004164|
|TM no-Al|0.03720996|0.03703317|0.00017679|
|TE+Al|0.00952410|0.00950876|0.00001534|

正吸收密度与正净流入通量一致，支持本次符号和归一化。表中差异仍含场插值、积分和边界延伸误差；不可用本检查宣称局部吸收密度已严格收敛。[Ansys 的高精度吸收说明](https://optics.ansys.com/hc/en-us/articles/360034915693-Calculating-absorbed-optical-power-Higher-accuracy)指出界面场插值可影响吸收积分，后续若需更高精度，应采用原生 Yee 分量及匹配介电数据重新验证。

## 归一化阈值模型

D_norm=Q/Q_reference，其中 Q_reference 固定为 TM+Al 在 0.5 nm 深度的最大 Q：2234.733322405644 W/m³。全部控制和深度共享此参考，不作逐层重新归一化。dose_threshold=0.5 在配置文件定义。

CD_resist 指中心连通曝光区域的阈值宽度；其名称不表示已经模拟显影化学。状态 0 为两侧有阈值交点的中心线条，1 为整截面未达阈值（CD=0），2 为离轴曝光但中心不曝光，3 为曝光区域连到周期边界（不能视为分离线条）。状态 2/3 的宽度记为 NaN。全深度变化量仅在所有采样截面均有有效中心线条时定义。

|控制|0.5 nm 阈值 CD (nm)|30 nm 阈值 CD (nm)|59 nm 阈值 CD (nm)|全深度 CD variation|
|---|---|---|---|---|
|TM+Al|21.984386|0（未曝光）|0（未曝光）|无效|
|TM no-Al|0（未曝光）|0（未曝光）|0（未曝光）|无效|
|TE+Al|0（未曝光）|0（未曝光）|0（未曝光）|无效|

TM+Al 顶部的 CD_optical 与 CD_resist 相等，是此处参考值和两个 0.5 阈值定义导致，不能推广至其他深度或剂量。30/59 nm 的 optical CD 因曝光形状连到周期边界而无效；不能拿周期宽度替代可分辨线宽。各深度的两类 CD 均分别保存。

结果支持：优化 Al superlens 的顶部高对比度可以转化为浅层相对阈值曝光线条，但在当前剂量下未形成贯穿 60 nm PR 的曝光线条。no-Al 的总 PR 吸收高于 TM+Al，仍未达到共同局部阈值，说明总吸收量不能代替图形分辨能力。改变剂量会改变阈值线宽；不能将当前“未曝光”解释为任意剂量均无法曝光。

这是 normalized exposure threshold model，不是 AZ AX2110P 的真实化学显影模型。未引入曝光时间、光酸生成、扩散、烘烤或显影参数，不报告真实工艺 CD。

## 交付与复核

- PR_summary.csv：共同参考、三个截面线宽、全深度有效性和吸收交叉核对。
- 每个控制的 *_Q_abs.csv：完整 Q(x,z) 数值矩阵；首列 depth_nm，其余列标题为 x/nm，数值为 W/m³。
- *_depth.csv：Q(z)、中心相对剂量及两类 CD；*_probe_CD.csv：指定三个深度的线宽和状态。
- 六张 Lumerical 图已检查；三张剂量图使用相同 0–1.1 色标。初稿裁切标题已改正并重导出。
- scripts_snapshot、SHA256 清单和三个 FSP 副本保留复现依据。已解决的启动脚本变量名/函数加载顺序问题未影响最终结果；最终 driver_error.txt 为空。

后续：Priority 9 finite-mask validation；随后更新总 Word 报告。当前报告文件仍是历史版本。Case A 收敛和精确文献结构未确证等限制继续保留，尚不能进入 metasurface。
