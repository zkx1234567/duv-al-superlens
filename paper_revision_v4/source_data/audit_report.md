# Independent numerical and LSF audit

审计日期：2026-09-27。目录沿用委托指定的 audit_20260926。未修改原始模型、脚本、CSV 或 Word；未启动新电磁求解。科学复核由 Lumerical LSF 读取已有 FSP 完成，PowerShell/Node 仅用于文件、文档及表格提取。

## A. Executive conclusion

**在本次实际检查范围内，没有发现会推翻“名义二维 TM 周期模型中，h16 相对原均匀 SiO₂ 基线提高对比度衰减深度”的代码错误。这个判断不是对全部历史模型或论文全部物理解释的认证。**

从保存的最细网格 FSP 独立提取 |E|²，另写插值与首次阈值交叉算法，复现基线 9.676763605962702 nm、h16 13.78564790255947 nm。原始网格匹配比较给出比值 1.424613482762452，写成 1.425× 合理。h17 为 13.80144762119225 nm。

核心物理归因仍有两项投稿前必须补证的问题：

1. **termination effect 与 finite-mask edge effect 尚未解耦。** 外开口边缘 ±170 nm，匹配层在 ±180 nm 终止，间距仅 10 nm。
2. 未找到优化均匀折射率对照，不能声称 patterning 优于 optimized homogeneous matching layer，或 patterning 是改善的必要条件。

另有一个实际代码隐患：顶部 CD 对含 −1 无效标记的数组插值。已检查精扫目录 697 份 full_C_depth 文件，0.5 nm 插值两端全部有效；没有证据显示此缺陷改变本次核心结果。应在未来复用前修复，并保留旧指标以便比较。

结论：**可进入修订与小规模补证设计；不建议按现有证据直接宣称普适 metasurface、独特 SPP 机制、真实显影深度或全图形鲁棒性。** 满足用户的条件，因此另提供 revision_plan.md 和待审最小 diff；均未应用于原脚本。

## B. Evidence provenance S01–S13

见 evidence_chain.csv：13/13 路径存在，13/13 SHA256 与 source_manifest.csv 一致；记录了各文件修改时间。清单证明报告引用文件的身份，不证明数值物理正确。

实际研究报告文件名已变为 `report/research_report_20260926/193nm_Al_superlens_研究报告_zkx-v1版本.docx`，不是委托中的 `_研究报告_v1.docx`。本审计读取前者的实际 word/document.xml，而非只相信 build_report.cjs；表格保存在 code_review/docx_tables.json，正文另存 extracted.txt。图表册仍为 `_论文图表初稿_v1.docx`。

|源|内容|本轮核对|
|---|---|---|
|S01|Stage 2|649 唯一 fill/h/offset 记录；581 success；0 failed；solver_audit 660 行全部 True|
|S02|周期网格|原始最细 metrics.csv、mesh_comparison.csv；g1/g2/g3 保存场重算|
|S03|机制|对照脚本和 metrics；候选 noAl/TE FSP 实际源角度、槽位检查|
|S04|谐波|g1/g2/g3 监测面复 Fourier 积分重算 0/+1 阶幅值与比值|
|S05|PR|17 脚本逐行审查；共享 Qreference 的来源与单位检查；未独立重算全部 Qabs 网格|
|S06|有限名义|两份保存 FSP 中心全深度场重算；实际 termination/source/domain 坐标|
|S07|有限偏移|26/27 脚本、CSV；偏移−2 FSP 单独复核|
|S08|周期容差|25 脚本几何分支、原始24行结果、Word表6逐值比较|
|S09|有限Al|最终 r02 原始CSV；Al7/Al9 保存场额外复核|
|S10|完整性|20项旧审计、2份FSP当前hash、进度和退出码；不是仅依赖进程退出|
|S11|偏移NaN|中心/峰强度、峰位置及峰起始诊断|
|S12|边缘局部阈值|共同阈值与自身半峰宽区分|
|S13|配置|哈希、材料分支、Case C 覆盖值及调用链|

原始 r02 两份 FSP 当前 hash 与 model_manifest 相同（r02_model_hash_audit.csv），两 GUI 退出码 0，Al7/Al9 progress COMPLETE，错误文件只含空白。r01 不完整，不能替代 r02。报告作图脚本 Fig06 明确读 r02；没有发现最终 Al 图或表混入 r01。r01 中断原因仍未知，不能归因为许可证、内存或用户操作。

本轮没有重新逐一打开全部649份FSP，也没有重新核验每个历史 solver log 的结束语；660点状态来自原始 solver_audit 的当前内容。此项证据层级低于本轮实际重开的模型。

## C. Critical findings

|ID/严重度|问题及位置|实际证据/结论与置信度|修复或补证|
|---|---|---|---|
|C01 MAJOR|18_meta_finite_run.lsf:11–21 将匹配层数绑定掩模线数|FSP residual±180、外侧SiO₂从180开始；mask_right从170开始。几何已证实，高置信；是否主导边缘退化尚不可判断|必须新 termination 对照；修改独立副本建模；正文降格归因|
|C02 MAJOR|缺优化均匀折射率对照|检索 scripts/results 中 effective index、uniform index、n_eff、EMT 等及控制脚本，未发现对应扫描；当前对照仅原 n=1.5607|新仿真；不改已有结果；限制创新主张|
|C03 MAJOR（解释）|报告第2/5节仍称吸收剂量|11_meta_metrics.lsf:36 与17脚本使用 0.5ωε0 Im(εr) × 电场强度；单位W/m³|文稿即可修正，无须电磁重跑；曝光时间/显影标定另需实验或模型|
|C04 MINOR（潜在代码）|11_meta_metrics.lsf:33 与15_meta_control_metrics.lsf:33|−1无效CD若与有效CD插值，会生成无物理意义数字；当前697份精扫深度文件的顶部括号均有效|提供守卫diff；保存场回归即可；目前未证实核心影响|
|C05 MAJOR（解释）|C≥0.3 与有界半高线宽不是同一标准|06脚本独立计算C/CD；7nm Al在15nm C=.33589但CD37.079nm|保留两指标，不能把13.786称真实20nm线宽显影深度|
|C06 MINOR|报告“从顶部”未说明第一内点|保存场第一内点0.142857nm；Ctop另在0.5nm插值；未真正从z=0求阈值|明确算法及起点；无需更改旧定义|
|C07 MAJOR（归因边界）|H1总场比未去嵌|07脚本与独立积分一致；h16 H1基本不变，入射Ex1/Ex0变化|不能称源无关本征H(kx)；需独立谐波激励/去嵌才支持强结论|
|C08 MINOR|能量闭合不等于独立吸收验证|08 helper 层吸收来自多个通量之差，代数上大部分望远镜抵消|现有闭合保留，另用体积吸收/PML敏感性补证；不声称闭合单独证明准确|
|C09 MAJOR（泛化）|周期容差外推有限边缘|±2nm时有限边缘中心低于共同阈值但局部峰仍存在；26只移动ridge|限制容差结论；有限结构必须单独评价|
|C10 MINOR|20域扩大同时扩大TFSF|1200→1600与1000→1400联合改变|只能称联合测试；建议独立两步对照|
|C11 MINOR|h16/h17唯一最优说法|差0.01580nm，小于观察网格变化0.06935nm|只称近并列工作候选；没有严格误差界或全局优化证明|
|C12 MINOR|多处 error(...) 异常分支依赖不可用命令风险|原项目此前错误堆栈及静态检查；本轮未触发生产guard|将来专门验证异常路径；不要因正常完成就认为guard可用，不做未经验证的大范围替换|

未找到负k、错误真实材料分支、TM/TE交换、z方向反号或候选单独归一化改变本轮核心比较的证据。未覆盖处不应据此认定绝无错误。

## D. Numerical consistency table

实际DOCX表1、2、3部分、5、6、7共148个条目，见 consistency_check.csv：12 MATCH，136 ROUNDING_ONLY，0 MISMATCH。数值差由 LSF 计算；不把这一抽样范围写成“全文所有数字均审计”。表4全部阈值区间、部分叙述数字还主要依赖源码/原CSV核查。另对7张曲线图全部作图数据点逐值核对，见figure_points_audit.json；两幅场图hash一致，图表册缩略图亦已查看。

|项目|报告值|保存场独立重算|
|---|---:|---:|
|基线 C0.3 深度 nm|9.677|9.676763605962702|
|h16 C0.3 深度 nm|13.786|13.78564790255947|
|h17 C0.3 深度 nm|13.80145|13.80144762119225|
|基线入射 Ex0|0.44210|0.4421034345866313|
|h16入射 Ex0|0.39115|0.3911502808103845|
|基线入射 Ex1|0.17961|0.1796069709819817|
|h16入射 Ex1|0.22858|0.2285848204259535|
|基线H1|1.112919|1.112918779051500|
|h16H1|1.112919|1.112919192174841|
|基线T|0.17494|0.1749394525101675|
|h16T|0.13694|0.1369391593862731|

独立阈值结果详见 metric_recalculation/thresholds.csv。finite 新导出的连续曲线是本轮保存场后处理，不能倒称原稿已有连续深度仿真验证。

## E. Metric audit

### C0.3、C1/3、C0.4、C0.5

固定亮位置x=0；暗值为x=±20nm两点平均。使用总电场强度，不用全局max/min替换，不取绝对值，负对比度保留。PR物理深度z=−y。初始点不合格返回0；合格则取首次下降穿越，不能跳过坏区间追踪第二段。若直到最后内点仍合格，旧代码返回60nm，这是边界外推规则；当前核心结果均在内部交叉，不受此分支影响。

|阈值|基线深度nm|h16深度nm|h17深度nm|
|---|---:|---:|---:|
|0.3|9.676764|13.785648|13.801448|
|1/3|9.119756|13.196015|13.214490|
|0.4|8.111393|12.126748|12.147432|
|0.5|6.747762|10.716995|10.738190|

改善不只存在于0.3阈值，但没有因此证明20nm全深度线宽。仅当亮采样等于峰、暗采样等于相关谷时，C=1/3对应暗值为亮值一半；一般非对称有限图形不能套用该等价关系。

### Optical CD、shared threshold、local diagnostic

周期06脚本以整个单元最大强度的一半为阈值，搜索包含x=0的有界连通区间；有限18脚本以中央开口±10nm内峰的一半作为所有线共同阈值，在各mask中心±20nm窗口内提取。报告“中心峰值”对周期代码不够精确，建议说明整个单元max及起始中心。局部半峰阈值会改变每条线的基准，不能替代同次曝光比较。

NaN必须区分：中心低于阈值；超过半周期窗口仍无下穿；峰移开中心；相邻区间合并；数值或数据异常。−2nm偏移的右边缘在0.5nm处，中心/阈值≈0.978，峰/阈值≈1.073，因此不能说没有峰。峰起始诊断还改变搜索中心/窗口，应单列。

### PR absorbed-power-density proxy

从原Case C保存场独立重算Qreference=2234.733322405645 W/m³，与原值2234.733322405644仅浮点末位不同；该参考随后显式传入候选与阈值分析；不是每结构重设。归一化强度乘回 incident_amplitude²；已开模型实际 amplitude=1。未引入曝光时间、物理光强标定或化学显影参数，所以不是J/m³剂量，更不是mJ/cm²曝光剂量。统一写 absorbed-power-density proxy。Ansys 的[吸收功率说明](https://optics.ansys.com/hc/en-us/articles/360034915673-Calculating-absorbed-optical-power-Simple-method)也将该量定义为单位体积吸收光功率。

## F. Model/configuration audit

本轮实际保存于 metric_recalculation/materials.csv、configuration.csv、geometry.txt。

- 五个名义保存模型的拟合单频n,k与配置一致：Al .115/2.24、Cr .842/1.647、spacer 1.5607/0、PR1.70/.03，k为正。源start=stop=193nm；不能推广到180–210nm。
- Case C显式覆盖Al8nm、上层17nm、下层0。literature_simplified分支不是已验收的精确文献复现，名称与早期用户要求literature_reproduction不同；报告已承认这一边界。
- 实际周期TM源角0，候选TE角90；07的TM Ex/TE Ez选择正确，15_control_metrics处理了TE分量。实际无Al槽位仍为0..8nm，源码材料DUV_spacer；几何没有塌缩。
- 周期FDTD x±20nm、y−230..235nm；x Periodic，y PML。有限FDTD x±600nm；TFSF x±500nm、y−105..140nm。实际PML layers=8、profile数值枚举1。读取mesh refinement时审计脚本对字符串误用num2str，该属性输出标为类型限制，不能假装已在此文件读出；生产代码设置conformal variant0。
- 核心局部网格标称.075nm实际请求1/14nm；原全域非均匀网格并非处处1/14nm。原interface_grid_audit显示.075方案Al界面最近节点偏移±.025nm，1/14方案对齐。对齐不证明有效金属厚度完全精确，也不构成严格渐近收敛。
- 有限TFSF侧壁穿过左右相同的平面Cr/SiO₂/Al/PR背景；不穿过局部ridge或开口，不能仅因穿过层状材料判其无效。[Ansys TFSF规则](https://optics.ansys.com/hc/en-us/articles/360034382934-Tips-and-best-practices-when-using-the-FDTD-TFSF-source)要求侧壁沿传播方向具有相同折射率背景。该几何满足所检查的必要条件，数值边界充分性仍需独立测试。
- E_before_Al y=8.125nm，E_after_Al y=−0.125nm。h16输入面在1nm残余SiO₂内部；h17可能横跨ridge/air，监测环境不同。
- finite不使用周期R/T；周期独立读取通量得闭合残差基线9.47844e−5、h16 7.97684e−5。由于层吸收来自通量差，该残差不是独立体吸收验证。

## G. Mechanism audit

|主张|评级|证据|
|---|---|---|
|SPP participation|PARTIALLY SUPPORTED|Al/TM依赖与高空间频率现象相容，但不是唯一模式识别|
|unique SPP mechanism|NOT SUPPORTED|noAl/TE对照不能排除一般金属近场/干涉/阻抗影响|
|intrinsic transfer-function enhancement|NOT SUPPORTED|h16监测面H1几乎不变；未做激励独立去嵌|
|incident spectrum redistribution|SUPPORTED|同源幅度下Ex0降低、Ex1升高；独立积分复现。仅限已测监测面与结构|
|total-transmission enhancement|NOT SUPPORTED|h16 T=.13694，低于基线.17494|

07积分为完整40nm单元的复场梯形积分再除以周期；+1阶，没有把±1强度相加。H为场幅值比而非强度比；输入有效性有幅值下限。零/+1阶的本轮独立复算与原结果一致。仅采样离散mask激励条件，不能称连续H(kx)。

## H. Finite-pattern edge audit

实际FSP确认：mask中心−160..160nm；开口宽20nm，外开口边缘±170nm；残余层±180nm；最右ridge147..173nm；外侧均匀SiO₂从180nm起。此模型同时包含有限mask和匹配层终止两个边界。

因此“边缘变差”作为观察可信，“有限mask本身导致/主导变差”尚未建立因果。也不能反过来断言一定由termination主导。需要固定mask九线，独立扩大匹配层13/17/21周期至±260/340/420nm，保持TFSF±500nm与其侧壁平面背景。详细模型清单见 proposed_simulations/termination_control.md。

共同阈值下候选浅层边缘CD约10.007nm，中心21.441nm；自身半峰边缘约22.158nm与峰/中心≈.574，说明强度不均匀是共享阈值线宽收缩的重要伴随因素。改变局部阈值不修复曝光均匀性。

周期±2nm合格不能外推有限边缘：有限模型固定残余层和外侧终止，只移ridge；一侧mask中心低于阈值。厚度7nm在15nm C>.3但CD37.079nm，不能称20nm线宽成像；7/9nm没有对应均匀层新对照。

## I. Innovation-risk audit

当前可以证实结构差异与改善，但不能区分“等效均匀折射率匹配足够”与“横向图案不可替代”。本轮LSF计算的粗略估计：ridge-air算术ε对应n≈1.39042，调和ε对应n≈1.27324，计入1nm残余层的厚度算术估计n≈1.40101。这些仅用于挑选控制参数；40nm周期与倏逝场条件下不构成严格均匀化证明。

优化mask与结构同为40nm，可能是pattern-synchronous near-field grating；10/20nm小周期六点失败不证明普适路线无效。先补36/44nm mask pitch失配有限结构或合法公倍周期超胞，避免把40nm单元强塞进不同周期。

最有希望的新增贡献是：在同一材料与归一化下改善中心对比度衰减深度，同时量化有限终止/边缘限制及失配敏感性。尚未完成系统文献新颖性检索、数据库查重或重复率检测；不能提供“世界首次”或“查重通过”结论。代码/结构审计不能替代这些工作。

## J. Required simulations before submission

详见 proposed_simulations.md：首批18个新条件，全部待确认，尚未建立/运行新求解模型。

- P0：3个termination延伸；7个均匀n网格点及一个二维判据下的明确优化流程；2个独立域/TFSF条件；2个Al厚度匹配均匀对照。
- P1：4个mask pitch失配的patterned/uniform配对。
- P2：有证据需要时再做PML层数、3D、圆角/氧化层、组合制造误差、材料吸收与化学标定；不得把这些全塞进第一批。

每个新模型保留相同参考、脚本快照、实际网格、单频材料检查、几何检查、完整日志、FSP和hash。完成后评估效应与数值变化，不按“是否变好”决定保留与否。

## K. Manuscript wording corrections

可直接替换文本另见 patched_text_suggestions.md。

1. “Under the predefined C ≥ 0.3 optical-contrast criterion, the contrast-decay depth increases from 9.677 nm to 13.786 nm in the nominal two-dimensional periodic model.”
2. “The reported PR threshold is based on a shared absorbed-power-density reference, not a calibrated exposure dose or developed-resist depth.”
3. “Finite-mask edge effects and matching-layer termination effects remain coupled in the present nine-line model.”
4. “The measured harmonic redistribution supports an excitation-dependent matching interpretation; it does not establish enhanced intrinsic Al transfer gain or a unique SPP mechanism.”
5. “The h16 and h17 designs are near-tied within the observed mesh sensitivity; h16 is retained as a working candidate.”

### 委托要求的15项明确回答

1. 13.786可复现：是，保存场独立复算。
2. 1.425×算术正确：是，分母为匹配网格9.67676，而非原Case C约9.73。
3. h16/h17：计算值可排序，但不能据现有误差证据宣称物理唯一优劣。
4. C=.3与CD存在不同时通过的区间：是，两定义应并列，不能互代。
5. Qreference：功率密度，非剂量。
6. NaN：报告已部分谨慎；必须保留原因，不能统称无峰。
7. termination可能主导边缘退化：可能，尚未解耦，不能判定占比。
8. 优于优化均匀层：未证实。
9. 周期±2nm外推有限边缘：不能。
10. Al7 C15>.3代表20nm线宽：不能，原CSV为37.079nm。
11. H1不是intrinsic H(kx)：是，当前为总场监测面比。
12. 场图共同归一化/色标：生产代码两模型共用maxfield、amplitude；报告两张图与原图hash相同。
13. 域测试为joint：是，不能拆称两个独立验证。
14. r01排除：核查最终图表数据路径为r02；r01仅用于中断叙述，未发现科学图表混用。
15. 最保守主结论：在已测试的193nm二维TM结构与材料假设下，patterned SiO₂相对于原均匀SiO₂基线提高名义中心对比度衰减深度；必要图案作用、普适性和全有限图形鲁棒性仍待补证。


