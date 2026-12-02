# 193 nm铝超透镜论文图表

版本4  修订工作稿  数据截止2026年9月28日

本图册按正文首次引用顺序重排图号，统一使用SiO₂ baseline及h16命名。所有离散曲线增加marker；连接线只引导视线，不拟合连续最优。图5a/5b保持原共同源归一化与共同色标。图9各纵轴已改为C0.3 contrast-decay depth。

均匀折射率控制的最佳采样准则为C≥0.3。透射率降低、有限边缘不均匀、峰位未恢复及性能失败点与正面深度结果同时保留。

<!-- PAGE -->

## 图1 结构与仿真定义

![图1 结构与仿真定义](figures/Figure01_structure.jpg)

周期单元与有限九线结构；纵向非等比例示意。红线为Al前/后监测面，蓝线为源/TFSF边界。L是匹配层半跨度。上层、残余层、Al及PR分别标注；比较用均匀F3将整个17 nm上层替换为无损n=1.675介质。

独立图文件：figures/Figure01_structure.jpg

<!-- PAGE -->

## 图2 均匀折射率控制的阈值深度

![图2 均匀折射率控制的阈值深度](figures/P01_uniform_depth.jpg)

标记为全部13个实际均匀控制，虚线为固定h16参考。best sampled under C≥0.3为n=1.675；C0.5的最佳采样n=1.65，不能泛称单一最佳均匀折射率。C1/3见表4和表S1。零值保留，无连续拟合。Lines are guides to the eye.

独立图文件：figures/P01_uniform_depth.jpg

<!-- PAGE -->

## 图3 总透射率比较

![图3 总透射率比较](figures/P02_transmission.jpg)

纵轴为total transmission。h16 T=0.13694低于所采样的均匀控制，C≥0.3最佳采样F3为0.19317；SiO₂原基线为0.17494。参考虚线无扫描点含义。Lines are guides to the eye.

独立图文件：figures/P02_transmission.jpg

<!-- PAGE -->

## 图4 有限九线中心对比度

![图4 有限九线中心对比度](figures/Fig02_finite_contrast.jpg)

SiO₂基线与h16在0.5、5、10、15、20、30 nm深度的中心对比度，标记为实际样本。同一源幅度及匹配网格；15 nm处h16已低于C=0.3。中心改善不代表边缘均匀。Lines are guides to the eye.

独立图文件：figures/Fig02_finite_contrast.jpg

<!-- PAGE -->

## 图5a SiO₂基线有限九线场图

![图5a SiO₂基线有限九线场图](figures/Fig03a_homogeneous_field.jpg)

与图5b采用同一源归一化和共同色标0至0.6836520322398157；不对单个结构重新归一化或单独增强色标。只从原FSP读取保存场重绘，未重新求解。

独立图文件：figures/Fig03a_homogeneous_field.jpg

<!-- PAGE -->

## 图5b h16有限九线场图

![图5b h16有限九线场图](figures/Fig03b_patterned_field.jpg)

与图5a相同归一化、共同色标及显示范围。颜色表示|E|²/|E_inc|²，坐标为x与PR深度，单位nm。

独立图文件：figures/Fig03b_patterned_field.jpg

<!-- PAGE -->

## 图6 中心与边缘共享阈值CD

![图6 中心与边缘共享阈值CD](figures/Fig04_center_edge_CD.jpg)

各线共用中央开口峰值的一半作为阈值；标记为0.5、5、10 nm有效样本。左右边缘近似重合，以不同标记区分；更深NaN不置零，也不插补。局部半峰宽不是本图阈值。Lines are guides to the eye.

独立图文件：figures/Fig04_center_edge_CD.jpg

<!-- PAGE -->

## 图7 匹配层终止与边缘线宽

![图7 匹配层终止与边缘线宽](figures/P03_edge_width.jpg)

The mask remains fixed at nine openings. Matching-layer half-span changes from 180 to 260, 340 and 420 nm. 左边缘CD仅部分恢复；0.5 nm深度T6约14.767 nm，仍低于中心21.413 nm。右边缘另见表7与源CSV。Lines are guides to the eye.

独立图文件：figures/P03_edge_width.jpg

<!-- PAGE -->

## 图8 匹配层终止与边缘峰位

![图8 匹配层终止与边缘峰位](figures/P04_edge_peak.jpg)

The mask remains fixed at nine openings. Peak displacement is x_peak minus the left mask center (−160 nm). A zero reference denotes alignment; the shallow displacement remains about +2.929 nm. Extending the matching region only partially restores linewidth and does not restore alignment. Lines are guides to the eye.

独立图文件：figures/P04_edge_peak.jpg

<!-- PAGE -->

## 图9a 周期ridge宽度敏感性

![图9a 周期ridge宽度敏感性](figures/Fig07_width_tolerance.jpg)

横轴为相对名义26 nm宽度的偏差。纵轴为C0.3 contrast-decay depth，不是化学显影深度。所有标记为独立单参数样本。Lines are guides to the eye.

独立图文件：figures/Fig07_width_tolerance.jpg

<!-- PAGE -->

## 图9b 周期横向偏移敏感性

![图9b 周期横向偏移敏感性](figures/Fig07_offset_tolerance.jpg)

±5 nm虽仍有非零C0.3深度，但未通过既定性能筛选；其点保留，不以非零深度替代通过判据。周期筛选不能外推有限边缘鲁棒性。Lines are guides to the eye.

独立图文件：figures/Fig07_offset_tolerance.jpg

<!-- PAGE -->

## 图9c 周期Al厚度敏感性

![图9c 周期Al厚度敏感性](figures/Fig07_Al_tolerance.jpg)

横轴为相对名义Al 8 nm的厚度偏差，不是绝对厚度。深度变化仅描述该单参数系列，不构成完整制造窗口。Lines are guides to the eye.

独立图文件：figures/Fig07_Al_tolerance.jpg

<!-- PAGE -->

## 图10 有限偏移敏感性

![图10 有限偏移敏感性](figures/Fig05_offset_contrast.jpg)

名义h16及±2 nm ridge偏移；掩模、残余层和外侧均匀SiO₂终止位置固定。正负曲线近似重合。浅层一侧原CD为NaN的结果仍保留在正文，不能由中心曲线推断边缘通过。Lines are guides to the eye.

独立图文件：figures/Fig05_offset_contrast.jpg

<!-- PAGE -->

## 图11 有限Al厚度敏感性

![图11 有限Al厚度敏感性](figures/Fig06_Al_contrast.jpg)

h16自身Al为7、8、9 nm的对照，未配对同厚度均匀层。Al7在15 nm深度C>0.3，但中心CD约37.079 nm，并不保持20 nm线宽。Lines are guides to the eye.

独立图文件：figures/Fig06_Al_contrast.jpg

<!-- PAGE -->

## 图12 有限九线F3配对中心对比度

![图12 有限九线F3配对中心对比度](figures/Finite_F3_comparison.jpg)

同源幅度、相同名义局部网格。F3在浅层中心C更高，h16在5–20 nm较高；共享阈值CD、峰位及TFSF参考堆栈差异见表S5。标记为实际离散样本，连接线只引导视线。

独立图文件：figures/Finite_F3_comparison.jpg
