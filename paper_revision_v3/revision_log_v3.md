# v3正式科学修订记录

2026-09-27。基于v2两份DOCX及P0既有数据进行全文科学重排。下列原文栏为原表述或明确标出的原组织方式；不表示每项都是v2已有数值错误。未修改原始科学CSV、未新建电磁求解。

## V3-01 STRUCTURE

原文或原组织：研究报告章节及证据汇总

新文：Methods 2.1–2.7、Results 3.1–3.7、Discussion 4.1–4.4

修改原因：改为论文论证顺序

证据来源：v2正文与P0判决

科学含义是否改变：否。

## V3-02 TERMINOLOGY

原文或原组织：周期EED nm

新文：C0.3 contrast-decay depth

修改原因：避免与真实曝光/显影深度混淆

证据来源：thresholds.csv与指标LSF

科学含义是否改变：澄清。

## V3-03 CLAIM_DOWNGRADE

原文或原组织：优化均匀折射率

新文：best sampled lossless homogeneous-index control

修改原因：n=1.675仅是离散采样且按C≥0.3选择

证据来源：uniform_n_results.csv

科学含义是否改变：收窄。

## V3-04 P0_UPDATE

原文或原组织：候选比其高21.0%

新文：保留数值并并列T与C_top劣势

修改原因：避免单指标外推

证据来源：multimetric_comparison.csv

科学含义是否改变：否。

## V3-05 SCIENTIFIC_CORRECTION

原文或原组织：有限浅层左边缘CD对比表

新文：区分中心共享阈值宽度、局部半高宽和峰强度

修改原因：不同阈值不可混写

证据来源：termination_results.csv

科学含义是否改变：澄清。

## V3-06 CLAIM_DOWNGRADE

原文或原组织：终止位置贡献

新文：重要贡献而非唯一原因

修改原因：T6仍有CD差及峰移

证据来源：termination_results.csv

科学含义是否改变：收窄。

## V3-07 TERMINOLOGY

原文或原组织：dose相关表述

新文：absorbed-power-density proxy，W/m³

修改原因：缺少时间积分和化学标定

证据来源：reference_arithmetic.txt

科学含义是否改变：澄清。

## V3-08 P0_UPDATE

原文或原组织：周期性能优势

新文：单列有限九线中心10 nm改善及边缘失败

修改原因：周期不能替代有限图形

证据来源：finite_summary.csv

科学含义是否改变：否。

## V3-09 CLAIM_DOWNGRADE

原文或原组织：候选排名

新文：h16/h17近似并列，h16为工作候选

修改原因：差值小于观测网格敏感性

证据来源：mesh_validation_report.md

科学含义是否改变：收窄。

## V3-10 SCIENTIFIC_CORRECTION

原文或原组织：结构比较中折射率列

新文：Uniform-layer n与Ridge-material n分列，h16前者N/A

修改原因：结构化介质无单一均匀层n

证据来源：保存结构及参数

科学含义是否改变：澄清。

## V3-11 CLAIM_DOWNGRADE

原文或原组织：谐波或SPP解释

新文：界面谐波重分配，未建立内禀H(kx)或唯一模式机制

修改原因：原H1近乎不变且归一化依赖

证据来源：uniform_n_results.csv

科学含义是否改变：收窄。

## V3-12 P0_UPDATE

原文或原组织：Al厚度深层结果

新文：Al7同时列C15和CD15=37.079 nm

修改原因：对比度阈值不等于20 nm线宽

证据来源：Al7_9 finite_summary.csv

科学含义是否改变：否。

## V3-13 P0_UPDATE

原文或原组织：公差结果

新文：同时保留周期失败和有限偏移NaN

修改原因：避免只展示有利点

证据来源：tolerance_metrics.csv与offset2

科学含义是否改变：否。

## V3-14 FIGURE

原文或原组织：离散曲线无统一marker

新文：所有离散点显式marker，Lines are guides to the eye

修改原因：不得暗示拟合或连续最优

证据来源：render_figures_v3.lsf

科学含义是否改变：否。

## V3-15 FIGURE

原文或原组织：场图归一化说明不足

新文：图2a/2b共用源归一化与0.6836520322398157色标上限

修改原因：可比较强度，防逐图缩放夸大

证据来源：原FSP及field_scale.txt

科学含义是否改变：否。

## V3-16 FIGURE

原文或原组织：旧图EED纵轴

新文：C0.3 contrast-decay depth

修改原因：与正文指标一致

证据来源：原CSV逐点重绘

科学含义是否改变：否。

## V3-17 REFERENCE

原文或原组织：前作边界未完整展开

新文：增加Rui2025与Ma2024并限定研究问题

修改原因：有限周期与光刻胶建模已有工作

证据来源：R6/R7

科学含义是否改变：收窄。

## V3-18 REFERENCE

原文或原组织：材料常数仅列输入

新文：PR由R8表1支持，Al/Cr及SiO₂标待核验

修改原因：不虚构原始测量来源

证据来源：reference_checklist_v3.md

科学含义是否改变：澄清。

## V3-19 STYLE

原文或原组织：内部阅读定位与版本汇总语言

新文：中文论文摘要及英文摘要

修改原因：建立论文主体语气

证据来源：既有结果

科学含义是否改变：否。

## V3-20 SCIENTIFIC_CORRECTION

原文或原组织：NaN或性能失败可能被读为求解失败

新文：保留NaN并区分未形成有界阈值区间与solver完成

修改原因：失败类型有不同科学意义

证据来源：P0完成审计及完整CSV

科学含义是否改变：澄清。

## V3-21 CLAIM_DOWNGRADE

原文或原组织：制造或工艺鲁棒性暗示

新文：仅当前2D TM单波长光学模型

修改原因：无粗糙度、三维、化学验证

证据来源：Methods及限制

科学含义是否改变：收窄。

## V3-22 STRUCTURE

原文或原组织：结果与审计历史混排

新文：历史audit结论以已完成P0结果更新，审计过程移入支持记录

修改原因：不将旧待办冒充当前未完成或反之

证据来源：p0_decision_report.md

科学含义是否改变：否。

## 数字与保存规则

195个表格数值显示记录保存在qa/numeric_display_audit.json；只作显示舍入。全部15个均匀控制结果行、216个终止记录、649个精扫记录及24个公差记录随source_data保留，不删除NaN或性能失败点。旧CSV的EED字段仅作历史兼容，不更名覆盖。source_manifest_v3.json记录源文件哈希。v2原件保持不变。

## 排版核验范围

标准render_docx.py调用因环境缺少LibreOffice soffice.exe失败，未安装或使用用户侧办公自动化。采用docx-preview本地Chrome替代预览；它不能证明Microsoft Word原生分页完全一致。详见qa/render_audit.json与最终自检。
