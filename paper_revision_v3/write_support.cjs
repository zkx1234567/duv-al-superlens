const fs=require('fs'),p=require('path'),o=__dirname;
const refs=[
['1','J. B. Pendry','2000','Negative Refraction Makes a Perfect Lens','Physical Review Letters 85, 3966–3969','10.1103/PhysRevLett.85.3966','https://journals.aps.org/prl/abstract/10.1103/PhysRevLett.85.3966','出版社记录及原论文；用于近场空间频率背景，不作为本结构验证'],
['2','Zhong Shi; Vladimir Kochergin; Fei Wang','2009','193nm Superlens imaging structure for 20nm lithography node','Optics Express 17(14), 11309–11314','10.1364/OE.17.011309','https://pubmed.ncbi.nlm.nih.gov/19582044/','作者摘要、出版社卷期目录交叉核对；193 nm Al、折射率匹配、20 nm周期和双狭缝/辅助特征均有前作'],
['3','Zhong Shi; Vladimir Kochergin; Fei Wang','2009','Depth-of-focus (DoF) analysis of a 193nm superlens imaging structure','Optics Express 17(22), 20538–20545','10.1364/OE.17.020538','https://pubmed.ncbi.nlm.nih.gov/19997282/','作者摘要、出版社目录；已有介质选择和DoF研究，不将其DoF直接等同本文C0.3指标'],
['4','Guillaume Tremblay; Yunlong Sheng','2010','Designing the metallic superlens close to the cutoff of the long-range mode','Optics Express 18(2), 740–745','10.1364/OE.18.000740','https://pubmed.ncbi.nlm.nih.gov/20173894/','原论文检索正文与作者摘要、出版社目录；传递函数/模式设计已有前作'],
['5','Jing Wang; Zhichao Li; Weina Liu','2022','Rigorous Analysis and Systematical Design of Double-Layer Metal Superlens for Improved Subwavelength Imaging Mediated by Surface Plasmon Polaritons','Nanomaterials 12(20), 3553','10.3390/nano12203553','https://www.mdpi.com/2079-4991/12/20/3553','出版社检索全文与作者信息；双层Al、OTF设计，不据此推断本文唯一SPP机制'],
['6','Dinghai Rui; LiBin Zhang; Yayi Wei; Huwen Ding; Yajuan Su','2025','Impact of mask errors on imaging quality in surface plasmon lithography','Optics Express 33(14), 29427–29441','10.1364/OE.565156','https://pubmed.ncbi.nlm.nih.gov/40734066/','作者摘要及出版社目录；明确包括有限周期和掩模误差，禁止宣称首次研究有限图形'],
['7','Le Ma; Libin Zhang; Jianfang He; Huwen Ding; Yayi Wei','2024','Mask correction method for surface plasmon lithography','Applied Optics 63(2), 499–505','10.1364/AO.509520','https://opg.optica.org/ao/abstract.cfm?uri=ao-63-2-499','出版社摘要；光学与光刻胶联合模型，不作为本稿20 nm显影验证'],
['8','David J. Abdallah et al.','2008','Etching spin-on trilayer masks','Proceedings of SPIE 6923, 69230U','10.1117/12.772691','https://www.researchgate.net/publication/241303465_Etching_spin-on_trilayer_masks','原论文存档页眉、DOI和Table 1核对；AX2110P 1.70/0.03，AX2050P 1.71/0.02；SPIE页面本次无法直接读取，不声称核验出版社全文']];
let ref='# v3参考文献核验清单\n\n核验日期：2026-09-27。仅列已实际核对的范围；摘要核验不等于全文复核。本清单不构成数据库查重报告或穷尽新颖性检索。\n';for(const [id,authors,year,title,journal,doi,url,note] of refs)ref+=`\n## R${id}\n\n作者：${authors}\n\n年份：${year}\n\n题名：${title}\n\n出处：${journal}\n\nDOI：https://doi.org/${doi}\n\n核验入口：${url}\n\n核验范围及引用边界：${note}。\n`;
ref+='\n## 材料出处待办\n\n[REFERENCE TO VERIFY M1] Al n=0.115,k=2.24与Cr n=0.842,k=1.647的原始测量来源尚未闭合。US11269258的表格出现相同数字，但专利引用不能替代原始测量数据，且表内其他金属行存在疑点，未将其升级为正文支持文献。候选入口：https://patents.justia.com/patent/11269258 。模型采用这些输入是可审计事实，材料准确性仍是限制。\n\n[REFERENCE TO VERIFY M2] SiO₂ n=1.5607在193.39 nm的原始数据来源尚未闭合；近似用于193 nm且k=0的假设必须保留。不得把单点参数外推至宽带。\n\nR8支持PR单波长光学常数，不支持曝光化学或显影校准。Shi文献的另一组Al常数不能替代当前真实基线材料来源。\n\n## 创新措辞边界\n\n193 nm Al超透镜、折射率匹配、OTF设计、有限周期图形与掩模误差均有前作。本稿贡献限定为当前结构中13个无损均匀控制的多指标比较，以及固定九线掩模、单独改变匹配层终止位置的受控数值证据。不能宣称首次、唯一机制或全局最优。投稿前仍应结合目标期刊与全文数据库扩展检索。\n';fs.writeFileSync(p.join(o,'reference_checklist_v3.md'),ref);
const rows=[
['C01','3.1','h16对比度深度高于原基线','audit_20260926/p0_uniform_n/uniform_n_results.csv','9.676764 → 13.785648 nm','2D周期TM','高，限当前模型','单波长单指标','C0.3深度提高约42.5%','实际显影深度13.786 nm'],
['C02','3.2','h16高于最佳采样均匀控制','audit_20260926/p0_uniform_n/uniform_n_results.csv','F3 n=1.675:11.392215 nm; h16:13.785648 nm','13个无损均匀控制','高，限采样范围','无连续全局搜索','按C≥0.3准则高约21.0%','全局最优折射率'],
['C03','3.2','h16透射率较低','audit_20260926/p0_uniform_n/uniform_n_results.csv','0.136939 < 0.193172(F3)','周期TM','高','透射率非吸收剂量','深度收益伴随较低总透射率','全面优越'],
['C04','3.4','有限中心10 nm对比度改善','results/meta_finite/meta_finite9_mesh1over14_20260925_r01/finite_summary.csv','0.278225 → 0.567694','有限九线','高','不代表所有线宽恢复','固定九线中心指标改善','整个图形均匀打印'],
['C05','3.4','边缘仍不均匀','audit_20260926/p0_termination/termination_results.csv','T0 leftCD10.006875 nm vs center约21.4 nm','有限九线','高','共享阈值依赖','仍存在边缘强度与CD退化','边缘已修复'],
['C06','3.5','终止位置贡献于边缘退化','audit_20260926/p0_termination/termination_results.csv','半跨度180→420 nm; 左CD10.006875→14.766946 nm','固定掩模终止控制','高','仅部分恢复','匹配层终止有重要贡献','只由掩模边缘造成'],
['C07','3.5','终止不是唯一已证原因','audit_20260926/p0_termination/termination_results.csv','T6 center21.413491 nm; edge14.766946 nm; 峰位仍偏移','有限九线','中高','未分解全部散射来源','扩展后残余不均匀性仍在','终止是唯一原因'],
['C08','3.3','界面谐波比例变化','audit_20260926/p0_uniform_n/uniform_n_results.csv','absEx1/absEx0:0.406256→0.584391','周期频域后处理','高','场幅比不是功率','支持界面谐波重分配','总能量或绝对高k增益全部提高'],
['C09','3.3与4.2','未建立内禀H(kx)增益','audit_20260926/p0_uniform_n/uniform_n_results.csv','H1:1.112918779 vs1.112919192','原监测面幅度比','高，对限制','混合场和归一化依赖','不能据此建立独立传递函数增益','证明唯一SPP增强'],
['C10','4.3','无化学打印验证','results/meta_PR/meta_PR_threshold_20260924_r01/PR_threshold_report.md','Qref2234.733322405644 W/m³; 0.3Q两者11/12 nm','光学吸收代理','高','无PAG/PEB/显影','仅共享光学阈值比较','曝光剂量或显影深度已验证'],
['C11','3.1','h16与h17近似并列','results/meta_final_validation/mesh_validation_report.md','深度差0.0157997 nm; 观测网格变化0.0693471 nm','网格检查','高','不作严格排序','h16是保留残余层的工作候选','h16唯一最优'],
['C12','3.6','偏移限制有限图形结论','results/meta_finite/meta_finite9_offset2_20260925_r01/finite_summary.csv','有限±2 nm出现边缘NaN; 周期±5 nm性能失败','周期与有限','高','NaN不是零宽','对齐敏感性仍需保留','周期公差证明有限制造鲁棒性'],
['C13','3.6','Al7的深层对比度不保证目标CD','results/meta_finite/meta_finite9_Al7_9_20260926_r02/finite_summary.csv','15 nm:C0.335887,CD37.079079 nm','有限厚度控制','高','宽于20 nm目标','应同时报告对比度和线宽','15 nm深度20 nm成像成功'],
['C14','2.3与3.1','数值分辨率限制排序','results/meta_final_validation/mesh_validation_report.md','h16/h17差小于观测网格变化','网格检查','中高','非严格误差上界','保留数值敏感性限制','完全收敛无误差'],
['C15','2.1','单波长材料仅支撑193 nm','00_parameters.lsf及保存模型配置','SiO₂1.5607源波长193.39 nm; PR1.70+0.03i','窄带输入','中','M1/M2出处待补','限定当前材料近似','180–210 nm宽带已验证'],
['C16','1与4.4','贡献须受前作限定','reference_checklist_v3.md R2–R7','Rui2025含有限周期; Ma2024含光刻胶模型','文献比较','中','未穷尽全文数据库','固定掩模终止控制与多指标证据','首次有限图形研究']];
const fields=['claim_id','manuscript_section','claim','evidence_source','numerical_support','simulation_type','confidence','limitation','safe_wording','overclaim_to_avoid'];const q=s=>'"'+String(s).replace(/"/g,'""')+'"';fs.writeFileSync(p.join(o,'claim_evidence_matrix_v3.csv'),'\uFEFF'+[fields,...rows].map(r=>r.map(q).join(',')).join('\r\n'));
const changes=[
['STRUCTURE','研究报告章节及证据汇总','Methods 2.1–2.7、Results 3.1–3.7、Discussion 4.1–4.4','改为论文论证顺序','v2正文与P0判决','否'],
['TERMINOLOGY','周期EED nm','C0.3 contrast-decay depth','避免与真实曝光/显影深度混淆','thresholds.csv与指标LSF','澄清'],
['CLAIM_DOWNGRADE','优化均匀折射率','best sampled lossless homogeneous-index control','n=1.675仅是离散采样且按C≥0.3选择','uniform_n_results.csv','收窄'],
['P0_UPDATE','候选比其高21.0%','保留数值并并列T与C_top劣势','避免单指标外推','multimetric_comparison.csv','否'],
['SCIENTIFIC_CORRECTION','有限浅层左边缘CD对比表','区分中心共享阈值宽度、局部半高宽和峰强度','不同阈值不可混写','termination_results.csv','澄清'],
['CLAIM_DOWNGRADE','终止位置贡献','重要贡献而非唯一原因','T6仍有CD差及峰移','termination_results.csv','收窄'],
['TERMINOLOGY','dose相关表述','absorbed-power-density proxy，W/m³','缺少时间积分和化学标定','reference_arithmetic.txt','澄清'],
['P0_UPDATE','周期性能优势','单列有限九线中心10 nm改善及边缘失败','周期不能替代有限图形','finite_summary.csv','否'],
['CLAIM_DOWNGRADE','候选排名','h16/h17近似并列，h16为工作候选','差值小于观测网格敏感性','mesh_validation_report.md','收窄'],
['SCIENTIFIC_CORRECTION','结构比较中折射率列','Uniform-layer n与Ridge-material n分列，h16前者N/A','结构化介质无单一均匀层n','保存结构及参数','澄清'],
['CLAIM_DOWNGRADE','谐波或SPP解释','界面谐波重分配，未建立内禀H(kx)或唯一模式机制','原H1近乎不变且归一化依赖','uniform_n_results.csv','收窄'],
['P0_UPDATE','Al厚度深层结果','Al7同时列C15和CD15=37.079 nm','对比度阈值不等于20 nm线宽','Al7_9 finite_summary.csv','否'],
['P0_UPDATE','公差结果','同时保留周期失败和有限偏移NaN','避免只展示有利点','tolerance_metrics.csv与offset2','否'],
['FIGURE','离散曲线无统一marker','所有离散点显式marker，Lines are guides to the eye','不得暗示拟合或连续最优','render_figures_v3.lsf','否'],
['FIGURE','场图归一化说明不足','图2a/2b共用源归一化与0.6836520322398157色标上限','可比较强度，防逐图缩放夸大','原FSP及field_scale.txt','否'],
['FIGURE','旧图EED纵轴','C0.3 contrast-decay depth','与正文指标一致','原CSV逐点重绘','否'],
['REFERENCE','前作边界未完整展开','增加Rui2025与Ma2024并限定研究问题','有限周期与光刻胶建模已有工作','R6/R7','收窄'],
['REFERENCE','材料常数仅列输入','PR由R8表1支持，Al/Cr及SiO₂标待核验','不虚构原始测量来源','reference_checklist_v3.md','澄清'],
['STYLE','内部阅读定位与版本汇总语言','中文论文摘要及英文摘要','建立论文主体语气','既有结果','否'],
['SCIENTIFIC_CORRECTION','NaN或性能失败可能被读为求解失败','保留NaN并区分未形成有界阈值区间与solver完成','失败类型有不同科学意义','P0完成审计及完整CSV','澄清'],
['CLAIM_DOWNGRADE','制造或工艺鲁棒性暗示','仅当前2D TM单波长光学模型','无粗糙度、三维、化学验证','Methods及限制','收窄'],
['STRUCTURE','结果与审计历史混排','历史audit结论以已完成P0结果更新，审计过程移入支持记录','不将旧待办冒充当前未完成或反之','p0_decision_report.md','否']];
let log='# v3正式科学修订记录\n\n2026-09-27。基于v2两份DOCX及P0既有数据进行全文科学重排。下列原文栏为原表述或明确标出的原组织方式；不表示每项都是v2已有数值错误。未修改原始科学CSV、未新建电磁求解。\n';changes.forEach((r,i)=>log+=`\n## V3-${String(i+1).padStart(2,'0')} ${r[0]}\n\n原文或原组织：${r[1]}\n\n新文：${r[2]}\n\n修改原因：${r[3]}\n\n证据来源：${r[4]}\n\n科学含义是否改变：${r[5]}。\n`);log+='\n## 数字与保存规则\n\n195个表格数值显示记录保存在qa/numeric_display_audit.json；只作显示舍入。全部15个均匀控制结果行、216个终止记录、649个精扫记录及24个公差记录随source_data保留，不删除NaN或性能失败点。旧CSV的EED字段仅作历史兼容，不更名覆盖。source_manifest_v3.json记录源文件哈希。v2原件保持不变。\n\n## 排版核验范围\n\n标准render_docx.py调用因环境缺少LibreOffice soffice.exe失败，未安装或使用用户侧办公自动化。采用docx-preview本地Chrome替代预览；它不能证明Microsoft Word原生分页完全一致。详见qa/render_audit.json与最终自检。\n';fs.writeFileSync(p.join(o,'revision_log_v3.md'),log);
console.log('Support files written');
