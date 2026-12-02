# Revision plan — conditional gate passed for the tested core result

依据 audit_report.md：本轮未发现推翻名义中心对比度改善的代码错误；潜在CD sentinel缺陷在697份已查精扫顶部括号中未触发。允许准备修订方案，不意味着补证完成或论文已通过审稿。

## 1. 无新求解的修订

- 按 patched_text_suggestions.md 修正功率密度/剂量、contrast-decay depth、termination与机制表述；保留负面数据与NaN。
- 将本轮C阈值重算作为独立新增后处理附录，注明保存场来源和日期；不改原EED定义。
- 增加证据清单、实际文件名、共同色标与局部阈值区别、r01/r02说明。
- 图中所有有限深度曲线标明确切采样点；连接线仅引导视线。容差横轴明确delta相对于名义值，不能写绝对Al厚度。
- 论文缺系统文献创新对照与数据库查重结果；需单独完成，不承诺重复率。

## 2. LSF最小修改（仅提案，原件未改）

见 code_review/minimal_changes.diff：为顶部CD的两端有效性增加守卫，保留既有有效CD插值口径；两份metrics函数同改，防止TE对照漏修。对termination实验，新增matching周期数并与mask线数解耦，同时扩大matching mesh盒。必须在实验副本/新run_id执行，不能在原results路径运行旧driver。

不把“从强度重新算顶部CD”偷偷替换“CD沿深度插值”，因为那会改变旧定义。后续可并列导出两者，但需命名清楚。

## 3. 保存场回归与新模型前检查

先仅用保存场验证守卫在有效括号时与旧值一致，在−1/有效混合括号时返回无效；再确认调用方不会将−1视为0或有效宽度。对termination副本执行几何构建和坐标检查，确认mask仍9线、TFSF侧壁平面背景、输出目录全新。

## 4. 待确认的小批补证

proposed_simulations.md列18条件；首先处理P0中的termination与均匀n对照，再域/源和Al厚度配对。每阶段保留全部结果，包括性能不合格点。

若均匀层可匹配候选改善，论文转为匹配参数/结构实现的比较研究；若termination主导边缘，则明确结构终止设计限制。不能通过选择性删除对照维持原创新叙事。

## 当前状态

audit_report.md已完成，revision_plan.md已生成，diff未应用；原Word未改，新18条件未启动。本轮FDTD调用仅加载已有FSP和LSF后处理。
