// Document assembly only. All scientific values and figures are existing LSF outputs.
const fs=require('fs'), path=require('path');
const lib='C:/Users/sefaf/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules';
const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,HeadingLevel,AlignmentType,ImageRun,PageBreak,Footer,PageNumber,BorderStyle,VerticalAlign}=require(lib+'/docx');
const root=path.resolve(__dirname,'..'); const out=path.join(__dirname,'193nm_DUV_Al_superlens_baseline_v2_report_draft.docx');
const children=[]; const font='Microsoft YaHei';
function p(t,opts={}){children.push(new Paragraph({children:[new TextRun({text:t,font,size:22})],spacing:{after:130,line:300},...opts}));}
function h(t){children.push(new Paragraph({text:t,heading:HeadingLevel.HEADING_1,spacing:{before:80,after:180}}));}
function sub(t){children.push(new Paragraph({text:t,heading:HeadingLevel.HEADING_2,spacing:{before:150,after:100}}));}
function page(t){children.push(new Paragraph({children:[new PageBreak()]}));h(t);}
function table(headers,rows,widths){const border={style:BorderStyle.SINGLE,size:4,color:'D9D9D9'};children.push(new Table({width:{size:10080,type:WidthType.DXA},columnWidths:widths,rows:[headers,...rows].map((r,i)=>new TableRow({tableHeader:i===0,cantSplit:true,children:r.map((v,j)=>new TableCell({width:{size:widths[j],type:WidthType.DXA},verticalAlign:VerticalAlign.CENTER,margins:{top:100,bottom:100,left:120,right:120},shading:{fill:i===0?'E4EBF2':'FFFFFF'},borders:{top:border,bottom:border,left:border,right:border},children:[new Paragraph({alignment:j===0?AlignmentType.LEFT:AlignmentType.CENTER,spacing:{after:20,line:270},children:[new TextRun({text:String(v),font,size:20,bold:i===0,color:'000000'})]})]}))}))}));p('',{spacing:{after:15}});}
function fig(rel,caption){children.push(new Paragraph({alignment:AlignmentType.CENTER,spacing:{after:60},children:[new ImageRun({data:fs.readFileSync(path.join(root,rel)),type:'jpg',transformation:{width:520,height:347},altText:{title:caption,description:caption,name:caption}})]}));p(caption,{alignment:AlignmentType.CENTER,spacing:{after:130},style:'Caption'});}
children.push(new Paragraph({text:'193 nm Al superlens FDTD 基线验证报告',heading:HeadingLevel.TITLE,spacing:{after:230}}));
p('Baseline v2  阶段汇总与证据边界');p('版本日期 2026年9月21日');
p('本报告汇总普通 Al superlens 的材料对照、几何优化、空间频率采样、PR 吸收与有限掩模验证。真实材料下，优化后的结构恢复了 20 nm half-pitch 附近的浅层高对比度；可用曝光深度仍然很窄，尚未形成贯穿 60 nm PR 的有效线条。');
sub('主要结果');
table(['Case C 周期模型指标','结果'],[['几何 Al / 上 spacer / 下 spacer','8 / 17 / 0 nm'],['PR 内 0.5 nm 的目标对比度','0.876603'],['有效曝光深度 EED','9.73000 nm'],['0.5 nm 光学线宽','21.9844 nm'],['一阶总场传递幅度 H1','1.104627'],['PR 吸收比例','0.0239931'],['能量闭合误差','9.24538e-5']],[5700,4380]);
p('结果适用于 193 nm、TM、40 nm 周期和 20 nm 开口。主周期结果采用 0.10 nm 局部目标网格、50 fs 时间窗。优化值是已测试参数范围内的候选，Al=8 nm 位于扫描下边界，不能称为全局最优。');
sub('验收结论');p('Priority 9 的代表性 9-line 模型完成了源背景、时间窗、横向范围及一个网格细化增量检查，浅层成像与边缘效应保持。Case A 的空间网格仍未收敛，精确文献结构尚未确证，PR 阈值模型也没有化学工艺标定。因此本报告不是全部论文验收项均通过的声明。');
page('模型与材料配置');
p('所有电磁求解、数值后处理和科学图均由 Ansys Lumerical FDTD 与 LSF 完成。材料常数统一位于 scripts/00_parameters.lsf；模型和结果按 run_id 独立保存。本文只整理已有 LSF 输出。');
table(['材料','简化文献配置 n 与 k','真实基线 n 与 k'],[['Al','0.09966 / 2.1071','0.115 / 2.24'],['Cr','不用于简化配置的掩模','0.842 / 1.647'],['SiO2','1.55 / 0','1.5607 / 0'],['PR','1.70 / 0','1.70 / 0.03'],['spacer','无损 PR 参数','SiO2 参数']],[1700,4190,4190]);
p('真实 PR 为 AZ AX2110P。上述单波长参数由项目配置采用；本轮没有独立测量材料，也没有把单点参数外推为 180–210 nm 宽带数据。SiO2 的 1.5607 来自用户指定的 193.39 nm 数值并用于本次 193 nm 基线，吸收暂取零。');
p('按后续任务命名，简化配置使用 literature_simplified，而不是精确文献复现标签。Case A 使用 Al 掩模及无损 PR spacer；Case B 使用 Cr 掩模、SiO2 spacer 和有损 PR。A→B 比较的是整个材料包，不能解释为只改变 Al。');
sub('几何和指标');p('A/B 共用 Al 13 nm、上 spacer 20 nm、下 spacer 8 nm、掩模 40 nm 和 PR 60 nm。Case C 在真实材料包下优化到 Al 8 nm、上 spacer 17 nm、下 spacer 0 nm。周期模型横向采用 periodic，有限模型采用 PML。求解器使用 x/y 平面，物理深度 z 为求解器 y 的负值。');
p('目标对比度保留正负号，以开口中心和遮挡中心的强度之差除以强度之和；负值表示反相。EED 从 PR 顶部起，沿深度持续满足对比度不低于 0.3 的区间计算。CD_optical 是半峰值下的中心连通宽度；没有有效交点时记为 NaN。');
sub('适用限制');p('所有 k 使用正值表示损耗。全深度 CD 无效时，不用零值替代，也不宣称完整多指标 FOM 通过。精确参考结构中的 MgO matching layer 等参数仍需可核实来源；没有猜测补齐。');
page('材料与几何的因果对照');
p('下表固定 0.15 nm 目标网格和 50 fs 时间窗，用于 A→B→C 对照。A/B 几何相同，B/C 材料相同。它与首页的最终 0.10 nm Case C 主结果属于不同数值设置，不能混作同一数据点。');
table(['配置','C 在 0.5 nm','EED nm','H1'],[['A 简化文献','0.675014','5.65417','0.737980'],['B 真实材料原几何','-0.0845465','0','0.456337'],['C 真实材料优化几何','0.872943','9.73572','1.091446']],[3900,2060,2060,2060]);
p('在这组匹配设置下，材料包替换使高正对比度变为低负对比度；重新优化几何后，真实材料仍可恢复高正对比度。Case A 未完成空间收敛，因此材料差异的绝对量仍有数值不确定性。');
sub('优化与控制结果');p('Al 厚度扫描后，spacer 扫描选出上 spacer 17 nm、下 spacer 0 nm；局部 Al 8–10 nm 与下 spacer 0–2 nm 的联合检查继续保留 8 nm/0 nm。由于候选落在边界，结论仅限已测试范围。');
table(['0.10 nm 控制','C 在 0.5 nm','EED nm','透射 T'],[['TM 加 Al','0.876603','9.73000','0.174611'],['TE 加 Al','0.0001967','0','0.075953'],['TM 无 Al','0.0478464','0','0.296826']],[3900,2060,2060,2060]);
p('无 Al 模型的总透射率更高，但目标对比度和 EED 更差；TE 也失去有效曝光深度。恢复的成像与 TM 下 Al 层的近场传递有关，不能仅以总透射率解释。');
sub('分材料吸收');p('Case C 的 Cr、Al、PR 吸收分别为 0.603879、0.0281955、0.0239931。能量闭合检查通过，但闭合本身不能代替网格收敛。无 Al 控制中的原 Al 槽位通量差是数值残差，不记为 Al 材料吸收。');
page('空间频率传递的采样结果');
p('Priority 7 分别完成固定占空比和固定 CD 扫描，各有 12 个周期点及 Al/no-Al 对照。H 为输入 y=8.125 nm、输出 y=-0.125 nm 的总 Ex 一阶复 Fourier 幅度比，包含有限 PR 与基底响应。它是掩模激励的离散总场传递比，不是去嵌入的透镜本征 S 参数。');
fig('results/priority7_kx_20260921_r01/fixed_duty_cycle/H_kx.jpg','图 1  固定占空比下的采样总场传递幅度  连线仅连接计算样本');
table(['周期 nm','H 加 Al','H 无 Al','C 加 Al'],[['40','1.104627','0.270906','0.876603'],['100','3.202757','0.671053','-0.334010'],['120','0.180005','1.128796','0.051019']],[2520,2520,2520,2520]);
p('P100 的采样 H 较高，但成像反相且 EED 为零；高频幅度增强不能单独证明可用成像。P100/P120 的时间窗和网格补充检查保持峰、谷与反相行为，但没有确定连续频率响应的精确峰位。P35 未达到 C=0.3，P40 达到，20 nm 不能被称为精确分辨率极限。');
page('PR 吸收与相对剂量线宽');
p('从已求解 Case C 的内部场与正损耗介电参数计算吸收功率密度，并用 PR 边界通量核对。统一参考为 TM+Al 在 0.5 nm 处的峰值 2234.7333 W/m³，对应源幅度 1 V/m；各深度和控制不重新归一化，dose_threshold 固定为 0.5。');
table(['控制','顶部 0.5 nm CD','中部 30 nm CD','靠底部 59 nm CD'],[['TM 加 Al','21.9844 nm','未曝光','未曝光'],['TM 无 Al','未曝光','未曝光','未曝光'],['TE 加 Al','未曝光','未曝光','未曝光']],[2700,2460,2460,2460]);
p('三个控制均没有全深度有效线条，CD_resist_variation 记为无效。底部指 59 nm 的内部截面，未将采样外推冒充 60 nm 界面测量。顶部两类 CD 相等由参考值和两个半高阈值的选择导致，不能推广至其他深度。');
fig('results/priority8_PR_20260921_r01/TM_Al_Q_depth.jpg','图 2  TM 加 Al 的横向平均吸收功率密度  使用固定入射源幅度');
p('扩展内部积分与 PR 通量的绝对差：TM+Al 为 4.1645e-5，无 Al 为 1.7679e-4，TE 为 1.5336e-5。积分含最近内部值延伸至界面的近似。这里是 normalized exposure threshold model，未模拟光酸、扩散、烘烤和显影化学；改变剂量会改变线宽。');
page('有限图形与边缘效应');
p('Priority 9 在延伸 Cr 屏中建立 5、7、9 个透光线条，使用 TFSF 入射和横向 PML。初始网格为 0.125 nm，时间窗为 50 fs。所有线条在同一深度共用中心峰值的半高阈值，因此较弱边缘峰对应更窄的共同阈值线宽。');
table(['线条数','中心 C','中心 CD nm','边缘 CD nm'],[['5','0.882166','23.182568','14.1837'],['7','0.868876','21.463743','15.5831'],['9','0.875615','21.858703','13.7707']],[1800,2400,2940,2940]);
fig('results/priority9_finite_20260921_r01/9_line_TM_Al_top_profile.jpg','图 3  9-line 在 PR 深度 0.5 nm 的入射场归一化强度');
p('顶部图形外局部峰比约为 0.025–0.031；图形外最大强度比约为 0.236–0.276，包含边缘尾部，两者不能混用。局部峰未作突出度筛选，且包含均匀 Cr 透射背景的相干叠加。10 nm 深处三组中心线条均已不能按半高阈值分离，30/59 nm 的图形进一步合并。');
page('有限模型的数值稳定性');
table(['代表性 9-line 检查','比较结果','解释'],[['时间 50 至 100 fs','五深度 ΔC < 1.2e-7','强度与成像指标稳定'],['横向域 1200 至 1600 nm','剖面归一化最大差 < 4.9e-6','联合源和边界距离检查'],['均匀 Cr 参考','PR 横向峰谷差 / 均值 < 2.5e-5','未见明显横向源伪影'],['网格 0.125 至 0.10 nm','五深度 ΔC < 0.0016','一个空间细化增量']],[3200,3560,3320]);
p('网格细化后，五个深度的强度剖面归一化最大差低于 0.0044。网格不相同，使用原网格物理坐标进行插值比较，误差表同时记录了这一事实。不是对全部复场相位或连续域误差的严格上界。');
table(['0.5 nm 指标','0.125 nm 网格','0.10 nm 网格'],[['中心对比度','0.8756153','0.8771780'],['中心 CD nm','21.858703','21.832867'],['左边缘 CD nm','13.770614','13.777452'],['局部外峰比','0.02536558','0.02541028']],[4000,3040,3040]);
sub('验证范围');p('这些检查支持有限图形浅层成像、边缘弱化和深处合并对已测试数值设置稳定。5/7-line 未各自重复所有补充检查；有限模型只做了一个空间细化增量。局部峰数量也可能包含小数值波纹，不能用总场峰比直接宣称纯透镜旁瓣强度。');
sub('与周期模型的关系');p('周期模型适合材料和层厚扫描，不报告有限图形旁瓣。有限模型用于讨论边缘线宽、谷值填充、外场局部峰和空间衰减。本轮没有将周期 1-R-T 公式直接移用于有限 TFSF 模型，也没有把有限图形的总场剖面称为周期 H。');
page('结论与复现索引');
p('材料包改变和几何未匹配共同造成原真实配置的低对比度。重新优化几何后，普通 Al superlens 在 193 nm 下可恢复浅层高对比度；高频总场传递的增强并不必然转化为深部可用曝光，且有限图形的边缘线条明显不同于中心线条。');
sub('尚未关闭的验收项');
p('Case A 空间网格与 conformal 结果尚未收敛；精确文献层序尚未确证；Al=8 nm 是已测范围边界候选；全 PR 深度 CD 和完整 FOM 无效；PR 模型无化学标定；宽带材料数据与吸收敏感性未开展。完成上述适用项前，不进入 metasurface 阶段，也不宣称已完成精确文献复现。');
sub('项目内复现入口');
p('项目根目录：outputs/DUV_MetaSuperlens。以下路径均相对于该目录；表格与模型的完整精度以 CSV 和 FSP 为准。');
for(const t of [
'scripts/00_parameters.lsf：材料与运行配置；各阶段 scripts_snapshot 保留当时配置。',
'results/ABC_causal_summary.csv 与 priority6_case_C_20260920_r01/validation_note.md：因果对照与 Case C 主结果。',
'results/priority7_kx_20260921_r01/H_kx.csv：两种频率扫描；priority7_timecheck 与 priority7_meshcheck 目录保留补充证据。',
'results/priority8_PR_20260921_r01：吸收矩阵、阈值线宽、通量核对与说明。',
'results/priority9_finite_20260921_r01、priority9_checks_20260921_r01、priority9_mesh_20260921_r01：有限图形及源、域、时间、网格检查。',
'models/ 对应 run_id：求解模型及引擎日志；各结果目录的 SHA256 清单用于完整性复核。'])p(t,{spacing:{after:95,line:280}});
sub('方法参考');
p('Ansys Optics 官方文档：Circular polarization and phase convention；getfdtdindex；Calculating absorbed optical power Higher accuracy；Understanding field truncation issues with finite sized plane wave sources。完整网页链接记录在相关阶段 validation_note.md 和 RUNNING.md。材料文献来源为用户指定，本文未进行独立材料数据库复核。');
const doc=new Document({creator:'FDTD project',title:'193 nm Al superlens FDTD 基线验证报告',description:'Baseline v2 results and validation limits',styles:{default:{document:{run:{font,size:22,color:'000000'},paragraph:{spacing:{line:300,after:130}}}},paragraphStyles:[{id:'Title',name:'Title',basedOn:'Normal',next:'Normal',run:{font,size:38,bold:true,color:'000000'}},{id:'Heading1',name:'heading 1',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font,size:30,bold:true,color:'000000'},paragraph:{keepNext:true}},{id:'Heading2',name:'heading 2',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font,size:24,bold:true,color:'000000'},paragraph:{keepNext:true}},{id:'Caption',name:'Caption',basedOn:'Normal',run:{font,size:19,color:'000000'}}]},sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:900,bottom:900,left:1080,right:1080}}},footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.CENTER,children:[new TextRun({children:[PageNumber.CURRENT],font,size:18})]})]})},children}]});
Packer.toBuffer(doc).then(b=>{fs.writeFileSync(out,b);console.log(out)});

