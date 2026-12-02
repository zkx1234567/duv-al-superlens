# Fixed-mask / variable matching-layer termination control

状态：设计完成，未建新FSP、未求解。目的为分离finite mask与patterned-layer termination，不预设哪个因素主导。

复用名义九线：mask中心±160nm、最外开口边缘±170nm；Al8nm，PR60nm，matching总厚17nm，residual1nm，ridge高16nm宽26nm，pitch40nm，offset0。

|条件|matching周期数|halfspan nm|最外mask边缘至termination nm|
|---|---:|---:|---:|
|旧参考|9|180|10|
|T01|13|260|90|
|T02|17|340|170|
|T03|21|420|250|

保持mask、材料、源幅度、源±500nm、FDTD±600nm、纵向边界不变。外侧均匀SiO₂从各halfspan延伸到±600nm；TFSF侧壁始终在均匀背景，最宽420nm仍距源侧壁80nm。不得只扩大残余层而不增加ridge，也不得同时把mask改成13/17/21线。

增加ridge时匹配层细mesh盒一起扩大至halfspan+2nm；保留原mask slit mesh。由于扩大mesh盒也可能改变非均匀网格，必须记录原观察区实际网格变化；如果指标改变与网格变化不可分，再提出共同宽mesh盒的旧termination复算，另行确认，不冒称几何因果已解耦。

每深度0.5/5/10/15/20/30/59nm输出九线C、共同阈值CD、local-threshold诊断、峰位置、峰/中心比、NaN分类、完整profile。场图四条件统一色标与幅度归一化。原−1 sentinel保留数值字段之外的valid与reason，不混入插值。

若边缘指标随termination移动显著恢复，支持termination贡献；若不变，只支持在测试距离范围内不敏感，不能证明无限远/所有条件无影响。需同时检查中心是否变化，不能只挑边缘恢复的深度。
