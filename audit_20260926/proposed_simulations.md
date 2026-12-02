# 最小补证集合（待确认，尚未运行）

首批18个新模型条件。旧FSP作为对照保留，不计作新求解。拟输出根目录 `results/audit_revision_r01/`，模型 `models/audit_revision_r01/`；正式执行前若目录已有内容则创建r02，不覆盖。

统一固定：193nm，原realistic_baseline材料，TM，源幅度1，Al8nm/PR60nm（指定Al对照除外），上层总厚17nm，h16/fill.65/period40nm/offset0（均匀控制除外）；相同共享Qreference，不按结构重归一化。局部override 1/14nm、50fs、conformal variant0；导出实际网格而非只记请求值。有限mask厚40nm、开口宽20nm、9线。

## P0 必须做：14个

|ID|问题/唯一改变|精确条件与对照|输出名|
|---|---|---|---|
|T01–T03|termination是否影响边缘|固定9线mask，matching layer为13/17/21个完整周期，halfspan260/340/420nm；旧±180为参考；1200域/1000TFSF不变|termination/ext260、ext340、ext420|
|U01–U07|均匀折射率是否足以解释改善|完整均匀17nm无损层 n=1.20,1.30,1.35,1.401006847739070,1.45,1.50,1.65；旧n1.5607及旧h16对照复用；同一周期模型网格盒|uniform_index/n120、n130、n135、n1401007、n145、n150、n165|
|B01|单独横向域敏感性|候选9线，域1600nm，TFSF仍1000nm，termination±180，旧1200/1000参考|boundary/domain1600_source1000|
|B02|单独TFSF敏感性|与B01比较，域1600nm固定，TFSF1200nm；旧1600/1400可作额外参考|boundary/domain1600_source1200|
|A01–A02|薄Al改善来自metal还是patterning|有限均匀上层，Al7/9nm，底界面0固定；上层、mask及上侧源/域随Al顶移动，完全匹配r02候选逻辑|Al_control/uniform_Al7、uniform_Al9|

### 均匀n控制的优化规则

这7点是**先验小扫描，不称全局优化完成**。以预定义C≥.3深度为主，并同时报告Ctop、CD、Cavg20/30、共享PR阈值CD、能量、Ex0/Ex1；不能只选有利指标。筛选限制保持原值。U04是含1nm残余层的算术ε粗估值，非严谨EMT。

先比较旧patterned是否超过所有均匀点，再检查均匀最优是否在扫描端点、局部趋势和网格误差。如果端点或未分辨，提出下一小批自适应点并再确认；不能凭7点断言“超过optimized homogeneous layer”。候选若不优于均匀控制，应调整论文主张，不能删掉该对照。

### 共同输出与接受标准

- 每模型FSP、LSF/config快照、SHA256、完整solver日志、结束状态、实际材料与源属性、网格坐标。
- `contrast_depth.csv`：完整保存场C(z)，0.3/1/3/0.4/0.5首次连续穿越，初始内点明示。
- `line_metrics.csv`：深度0.5/5/10/15/20/30/59nm，中心和全部边缘C、共同半峰CD、峰位置、峰/中心比、NaN原因；局部半峰诊断另列。
- 周期增加R/T/层通量闭合及谐波；有限不套用周期R/T。
- 新域模型固定PR观察窗口和物理采样位置，不通过更换采样改善结果。记录可比性；效果需大于观察到数值变化，不能用预设的“变好”作为完成条件。

## P1 强烈建议：4个

M01/M02：有限9线mask pitch36nm（中心−144..144，CD20nm），uniform/patterned配对。

M03/M04：有限9线mask pitch44nm（中心−176..176，CD20nm），uniform/patterned配对。

匹配层period仍40nm，扩展17周期、halfspan340nm；源/域保持1000/1200nm。均匀配对保留相同细网格盒，掩模自身slit mesh随mask移动。均匀n用原1.5607；若U扫描揭示更好的均匀n，则作为后续额外对照，不能悄悄替换原比较。

输出 `mask_mismatch/p36_uniform,p36_patterned,p44_uniform,p44_patterned`。各mask自身half-pitch用于暗采样与CD窗口；不得继续硬编码±20nm。另保留20nm固定窗口作为单独诊断，不能混入主指标。此处使用有限模型避免不合法周期边界。

## P2 后续强化（本批不启动）

1. PML层数8→16、垂向padding独立扩大；时间与网格在新最优均匀/新termination结构上复核。
2. 若要本征传递/唯一SPP主张：独立空间谐波激励、输入输出去嵌、场/色散模式识别；另立设计，不能把mask-excited比值改名代替。
3. 3D有限长度、Al氧化层/圆角/粗糙度、组合制造扰动、材料吸收敏感性；每项先明确科学问题。
4. 只有开展宽带研究才引入n(λ),k(λ)及fit检验；不可外推单点193nm材料。
5. 真实曝光/显影结论需要光强、时间和化学标定；当前光学阈值不替代这些证据。
