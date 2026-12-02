const fs=require('fs'),path=require('path'),crypto=require('crypto');
const lib='C:/Users/sefaf/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules';
const D=require(lib+'/docx'); const {Document,Packer,Paragraph,TextRun,Table,TableRow,TableCell,WidthType,HeadingLevel,AlignmentType,ImageRun,Footer,Header,PageNumber,BorderStyle,VerticalAlign}=D;
const root=path.resolve('outputs/DUV_MetaSuperlens'),out=path.join(root,'report/research_report_20260926'),font='Microsoft YaHei';
function csv(file){let lines=fs.readFileSync(path.join(root,file),'utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/);function split(s){return s.split(',').map(v=>v.replace(/^"|"$/g,''));}let h=split(lines.shift());return lines.map(l=>Object.fromEntries(split(l).map((v,i)=>[h[i],v])));}
let c=[];
function p(t,opt={}){c.push(new Paragraph({children:[new TextRun({text:t,font,size:22})],spacing:{after:130,line:290},...opt}));}
function h(t,first=false){if(!first)c.push(new Paragraph({children:[new D.PageBreak()],spacing:{before:0,after:0,line:20}}));c.push(new Paragraph({text:t,heading:HeadingLevel.HEADING_1,spacing:{after:200}}));}
function sub(t){c.push(new Paragraph({text:t,heading:HeadingLevel.HEADING_2,spacing:{before:140,after:100}}));}
function table(head,rows,widths){const b={style:BorderStyle.SINGLE,size:4,color:'D9D9D9'};c.push(new Table({width:{size:10080,type:WidthType.DXA},columnWidths:widths,rows:[head,...rows].map((r,i)=>new TableRow({cantSplit:true,tableHeader:i===0,children:r.map((v,j)=>new TableCell({width:{size:widths[j],type:WidthType.DXA},verticalAlign:VerticalAlign.CENTER,margins:{top:85,bottom:85,left:110,right:110},shading:{fill:i===0?'DFE8F0':i%2?'FFFFFF':'F5F7F9'},borders:{top:b,bottom:b,left:b,right:b},children:[new Paragraph({alignment:j===0?AlignmentType.LEFT:AlignmentType.CENTER,spacing:{after:0,line:255},children:[new TextRun({text:String(v),font,size:20,bold:i===0,color:'000000'})]})]}))}))}));p('',{spacing:{after:25,line:40}});}
function fig(file,caption,w=570,hg=348){c.push(new Paragraph({alignment:AlignmentType.CENTER,keepNext:true,spacing:{after:80},children:[new ImageRun({type:'jpg',data:fs.readFileSync(path.join(out,'figures',file)),transformation:{width:w,height:hg},altText:{title:caption,description:caption,name:file}})]}));p(caption,{style:'Caption',spacing:{after:150,line:260}});}
function f(v,n=3){return v==='NaN'?'未定义':Number(v).toFixed(n);}
const ft='results/meta_finite/';
const tol=csv('results/meta_tolerance/meta_tolerance_20260925_r01/tolerance_metrics.csv');
const al=csv(ft+'meta_finite9_Al7_9_20260926_r02/finite_summary.csv');
function doc(children){return new Document({creator:'研究项目资料整理',title:'193 nm 匹配层辅助铝超透镜研究报告',description:'FDTD研究报告与证据边界 2026-09-26',styles:{default:{document:{run:{font,size:22,color:'000000'},paragraph:{spacing:{line:290,after:130}}}},paragraphStyles:[{id:'Title',name:'Title',basedOn:'Normal',run:{font,size: fortyEight(),bold:true,color:'000000'},paragraph:{spacing:{after:260}}},{id:'Heading1',name:'Heading 1',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font,size:30,bold:true,color:'000000'},paragraph:{keepNext:true}},{id:'Heading2',name:'Heading 2',basedOn:'Normal',next:'Normal',quickFormat:true,run:{font,size:24,bold:true,color:'000000'},paragraph:{keepNext:true}},{id:'Caption',name:'Caption',basedOn:'Normal',run:{font,size:20,color:'000000'}}]},sections:[{properties:{page:{size:{width:12240,height:15840},margin:{top:1080,bottom:1080,left:1080,right:1080,header:480,footer:480}}},headers:{default:new Header({children:[new Paragraph({children:[new TextRun({text:'193 nm DUV Al superlens  |  研究报告初稿',font,size:18,color:'000000'})]})]})},footers:{default:new Footer({children:[new Paragraph({alignment:AlignmentType.RIGHT,children:[new TextRun({text:'2026 09 26   ·   ',font,size:18}),new TextRun({children:[PageNumber.CURRENT],font,size:18})]})]})},children}]});}
function fortyEight(){return 44;}
c.push(new Paragraph({text:'193 nm匹配层辅助铝超透镜研究报告',heading:HeadingLevel.TITLE}));
p('Ansys Lumerical FDTD数值研究与论文证据汇总');
p('版本 1.0  ·  数据截止 2026年9月26日  ·  研究报告初稿');
sub('摘要');
p('本研究在193 nm、TM偏振、20 nm half-pitch掩模条件下，将均匀SiO₂上间隔层改造成纳米结构化匹配层，考察Al超透镜成像对比度随光刻胶深度衰减的变化。所有电磁求解与科学后处理由Ansys Lumerical FDTD及LSF完成；本报告仅整理既有结果，图表不引入新的电磁计算。');
p('周期模型的工作候选采用40 nm周期、fill 0.65、16 nm刻蚀深度、1 nm残余层、8 nm Al和60 nm AZ AX2110P光刻胶。匹配网格下，对比度定义的EED由9.677 nm增至13.786 nm，约为基线的1.425倍。有限九线模型在10 nm深度的中心对比度由0.278提高至0.568，但浅层边缘线宽明显收缩，且对横向偏移与Al厚度敏感。');
p('结果支持“中心成像深度改善”，尚不支持“整个有限图形具有均匀且稳健的曝光窗口”。本文严格区分光学对比度EED、共享剂量阈值线宽和化学显影深度；未开展实际显影标定。');
table(['核心指标','均匀基线','工作候选'],[['周期EED  nm','9.677','13.786'],['周期C  深度0.5 nm','0.8765','0.9162'],['有限九线C  深度10 nm','0.2782','0.5677'],['有限浅层中心CD  nm','21.826','21.441'],['有限浅层左边缘CD  nm','13.834','10.007']],[4700,2690,2690]);
p('阅读定位：供研究讨论、论文论点选择及后续补证使用。报告形式完整，不代表全部制造鲁棒性或文献精确复现项目已经验收。研究作者与投稿期刊未指定。');
h('1 研究范围与模型配置');
p('正式创新研究以真实材料Case C为唯一基线。匹配层只改造原17 nm上SiO₂层，保持Al与PR直接接触，不新增下方厚层。采用二维模型，求解器坐标为x/y，PR物理深度z对应负y方向。');
table(['项目','设定'],[['波长与偏振','193 nm  TM'],['Cr掩模','40 nm厚  周期40 nm  开口20 nm'],['工作候选匹配层','总厚17 nm  周期40 nm  fill 0.65'],['刻蚀与残余层','刻蚀16 nm  残余SiO₂ 1 nm'],['Al与PR','Al 8 nm  PR 60 nm  下间隔层0 nm'],['有限图形','9条开口  中心−160至160 nm'],['有限匹配层范围','x为−180至180 nm  外侧均匀SiO₂'],['边界与光源','周期单元使用周期边界  有限图形使用TFSF与x方向PML']],[3100,6980]);
sub('单波长材料');
table(['材料','真实基线 n','真实基线 k'],[['Al','0.115','2.24'],['Cr','0.842','1.647'],['SiO₂及间隔层','1.5607','0'],['AZ AX2110P','1.70','0.03']],[4600,2740,2740]);
p('材料值由用户指定并在00_parameters.lsf统一定义。SiO₂的1.5607原指定波长为193.39 nm，本基线用于193 nm，吸收暂置零。正k表示损耗；这些单点值只用于单波长/窄带计算，不构成180–210 nm色散数据。');
p('当前代码保留的简化文献材料分支名为literature_simplified，Al取0.09966+2.1071i、SiO₂取1.55、无损PR取1.70；其掩模及间隔层设定与真实Case C不同。它不是已经确证的精确文献结构复现，本报告不以此宣称复现验收。');
h('2 指标定义与比较规则');
sub('目标对比度与有效深度');
p('目标对比度C以掩模开口中心强度为亮值，以相邻两侧半周期处强度的平均值为暗值；计算“亮值减暗值”除以“亮值加暗值”。保留负对比度，不用全场最大最小值替换该定义。');
p('EED从PR顶部向下连续追踪C不低于0.3的区间，并在首次阈值交叉处线性插值。周期C_avg20与C_avg30分别对0.5–20 nm和0.5–30 nm深度作梯形平均。有限图形本文主要使用既定深度探针，不从稀疏折线另造EED。');
sub('两类线宽不可混用');
table(['指标','定义与边界'],[['光学CD','以中心峰值半高为阈值，提取包含指定开口中心的有界连通区间。有限边缘沿用同一深度的中心峰值阈值。'],['PR阈值CD','基于吸收剂量及共同Q_reference的阈值区间。保持原始参考与源幅度，不对每个结构单独归一化。'],['局部峰值诊断','边缘自身峰值半高或峰位作为起点的诊断另列，不替代原CD验收定义。'],['NaN','原定义下无有效有界区间；可能低于阈值、区间合并或峰偏移，不能直接等同于无光学峰。']],[2200,7880]);
p('共同吸收参考Q_reference为2234.733322405644 W/m³。PR默认阈值为共同参考的0.5倍，附加0.3–0.7敏感性分析。阈值线的最后有效深度与下一无效深度构成采样区间，不等同于新的连续EED或实际显影深度。');
sub('数值与证据约束');
p('原始Case C的EED约9.73 nm；加入匹配层局部网格后的匹配基线约9.68 nm。不同网格基线不可混用以夸大提升。H₁为既定监测面间总场谐波比，未去嵌为独立于激励的本征传递函数。有限TFSF模型不套用周期R/T和能量公式。');
h('3 参数扫描与周期候选');
p('Stage 1覆盖243个参数记录，完成模型重开审计。Stage 2合并五个候选邻域，得到649个唯一参数点，fill步长0.05、刻蚀步长1 nm、偏移步长1 nm；581点满足既定性能约束，无failed求解点。11个offset批次分别配置同网格均匀层对照。');
p('精扫网格下最高EED点为fill 0.65、刻蚀17 nm、偏移0，EED约13.732 nm。它位于物理刻蚀上界，不是已证明的内部或全局最优。后续五种几何、三档网格共15条模型记录中，9条有来源记录的结果复用，6条新增求解。');
table(['几何','C_top','EED nm','CD_top nm','C_avg20'],[['均匀层','0.87652','9.67676','21.9752','0.34919'],['fill 0.65  h17','0.91688','13.80145','21.7260','0.54791'],['fill 0.65  h16','0.91623','13.78565','21.8163','0.54742'],['fill 0.70  h16','0.89703','13.77437','22.2178','0.54445'],['fill 0.60  h17','0.94155','13.73739','21.1540','0.54740']],[2800,1820,1820,1820,1820]);
p('表1 最细周期网格结果。名义0.075 nm经网格规则锁定为1/14 nm；不能将名义值写成所有单元的实际间距。来源S02。');
sub('工作候选选择');
p('h17相对h16的EED差仅0.01580 nm，小于两者观察到的0.10至最细网格最大变化0.06935 nm。排序未被数值证据唯一分辨。保留1 nm残余层的h16用作后续工作候选，h17结果仍保留。');
p('20 nm与10 nm匹配层小周期路线只做固定fill 0.65、h16、每种三个offset的初筛，6点均未通过约束。10 nm周期的最小沟槽为3.5 nm；本次负结果不排除其他小周期设计。');
h('4 机制对照与空间谐波');
table(['对照','均匀层 C_top','候选 C_top','均匀层 EED','候选 EED'],[['TM 有Al','0.87652','0.91623','9.677','13.786'],['TM 无Al','0.04749','0.01103','0','0'],['TE 有Al','0.00010','0.00941','0','0']],[2800,1820,1820,1820,1820]);
p('表2 对照EED单位nm。无Al对照以无损SiO₂替代原8 nm金属槽位，保留层位置；不是移除整个槽或替换为空气。TM采用Ex谐波，TE采用Ez谐波。来源S03。');
p('候选改善依赖已测试的Al与TM组合。该对照不能唯一识别SPP机制。候选TM透射量约0.13694，低于均匀层0.17494，因此对比度提升也不能简单解释为总透过率提高。');
table(['谐波量','均匀层','h16候选','h17候选'],[['入射面 |Ex₀|','0.44210','0.39115','0.39050'],['入射面 |Ex₁|','0.17961','0.22858','0.22979'],['|Ex₁| / |Ex₀|','0.40626','0.58439','0.58844'],['原监测面 H₁幅值','1.112919','1.112919','1.115858']],[3800,2093,2093,2094]);
p('表3 绝对谐波谱来自相同源幅度。h16的H₁几乎不变而入射谐波比例改变，支持入射模式成分重分配的解释；不支持“Al本征高频传递增益显著提高”的断言。h17的输入面横跨材料与h16不同，比较还受监测环境影响。来源S04。');
p('深度相位分析只覆盖有限探针，不能排除未采样相位变化；当前资料也不足以宣称连续H(kx)或明确的相位稳定性提升。');
h('5 PR阈值与曝光深度');
p('在共同剂量参考下，对比度EED仍为基线9.677 nm、h16候选13.786 nm。下表采用已有LSF采样有效性记录，方括号内给出最后有效样本至下一无效样本的位置，非严格连续深度误差条。');
table(['阈值系数','基线区间 nm','h16候选区间 nm','采样延伸判断'],[['0.3','11–12','11–12','未分辨'],['0.4','7–8','8–9','有'],['0.5','5–6','6–7','有'],['0.6','3.477–4.114','5–6','有'],['0.7','2.689–3.018','3.477–4.114','有']],[1800,2800,2800,2680]);
p('表4 共同参考阈值诊断，来源S05。4/5个阈值呈已采样延伸；0.3阈值下无已分辨延伸。h17与h16的这些深度区间相同。');
sub('解释');
p('默认0.5阈值下，候选最后有效采样点为6 nm，下一无效点为7 nm；这远小于13.786 nm的对比度EED。较高的相对对比度并不保证绝对剂量跨过阈值。');
p('该模型没有光酸生成、扩散、后烘焙、显影动力学或实际曝光剂量标定。报告中的PR阈值CD为光学代理量，不能表述为商业光刻胶经显影后已经获得的真实线宽。');
sub('论文表述建议');
p('可写“匹配层在共同光学阈值下延伸了部分采样条件的有界线区间”。不可写“实现约14 nm实际显影深度”，也不可将0.3–0.7系数扫描直接等同于实验曝光工艺窗口。');
h('6 有限九线中心成像');
fig('Fig02_finite_contrast.jpg','图1 有限九线中心对比度。曲线连接0.5、5、10、15、20、30 nm既定探针，连线仅用于引导视线，不代表新增连续采样。来源S06。');
table(['深度 nm','基线 C','候选 C','基线中心CD nm','候选中心CD nm'],[['0.5','0.8769','0.9204','21.826','21.441'],['5','0.6279','0.9230','24.306','20.769'],['10','0.2782','0.5677','未定义','24.794'],['15','0.0858','0.2512','未定义','未定义'],['20','0.0079','0.0870','未定义','未定义']],[1300,1700,1700,2690,2690]);
p('表5 1/14 nm局部网格、50 fs、原1200 nm计算域。候选在10 nm处保持较高中心对比度及有界中心线；15 nm处C低于0.3，中心CD未定义，故不能扩展为10–20 nm范围普遍满足可分辨条件。');
h('7 有限场分布与边缘限制');
fig('Fig03a_homogeneous_field.jpg','图2a 均匀SiO₂基线的有限九线PR归一化强度图。',495,330);
fig('Fig03b_patterned_field.jpg','图2b h16候选的有限九线PR归一化强度图。两图继承同一LSF导出的色标及相同源幅度；保留原监测范围，不对各结构单独调亮。来源S06。',495,330);
h('8 中心与边缘线宽');
fig('Fig04_center_edge_CD.jpg','图3 h16候选中心与边缘的共享阈值光学线宽。左右曲线接近重合，仅连接0.5、5、10 nm有效探针；不外推缺失线宽。来源S06。');
p('在0.5 nm深度，中心CD为21.441 nm，左右边缘约10.007 nm。左边缘峰值仅为中心峰值的0.574倍。改用各线自身半峰阈值时，该边缘诊断宽度约22.158 nm，说明统一曝光阈值下的收缩与强度不均匀密切相关。');
p('局部阈值随每条线改变，不能当作同一次曝光可实现的线宽指标。它帮助解释问题，不修复边缘失真。');
sub('数值复核');
table(['检查','结果与范围'],[['时间50至100 fs','名义模型采样指标接近；10 nm候选C维持约0.563'],['横向域1200至1600 nm','TFSF同时由1000至1400 nm，属联合边界测试；结果接近'],['0.075 nm局部网格','Al上下界面最近网格点偏移约±0.025 nm，指标明显变化'],['1/14 nm局部网格','检查界面与网格对齐；10 nm候选C为0.56769，0.10 nm为0.56307']],[3100,6980]);
p('网格对齐证据不能单独证明误差全部来自界面偏移。当前支持名义模型趋势较稳定，尚非严格渐近收敛证明；所有容差结构也未逐点重复完整时间、边界与网格验证。');
h('9 横向偏移对有限图形的影响');
fig('Fig05_offset_contrast.jpg','图4 候选有限九线在0及±2 nm偏移下的中心对比度。正负偏移曲线几乎重合；固定掩模及残余层/外侧SiO₂终止位置，只移动ridge阵列。来源S07。');
p('10 nm处中心C从0.56769降至约0.53149，中心CD仍约24.831 nm。浅层−2 nm偏移的右边缘及+2 nm偏移的左边缘，原中心起始的CD均为NaN。');
p('诊断表明，这些边缘在mask中心的强度约为阈值的0.978倍，局部峰仍达1.073倍阈值。峰位约在±155.714 nm，而对应mask中心为±160 nm；以峰为起点的附加诊断宽度约7.139 nm。该结果说明峰仍存在，但位置与统一阈值线区间已受到影响。');
p('负面结果必须与中心提升同时呈现。周期模型在±2 nm通过筛选，不能据此认定有限九线全部边缘具有同样的容差。');
h('10 周期制造容差');
p('围绕h16工作候选分别扰动线宽、刻蚀、偏移、Al厚度和上层总厚度，保持其余参数不变。26个条件中24个可行且求解成功，2个几何不可行。22个满足既定筛选，±5 nm偏移的2个未通过；invalid不是求解失败。');
const labels={width:'线宽',etch:'刻蚀',offset:'偏移',Al:'Al厚度',spacer:'上层总厚'};
let order=['width','etch','offset','Al','spacer'];let sorted=tol.slice().sort((a,b)=>order.indexOf(a.parameter)-order.indexOf(b.parameter)||Number(a.delta_nm)-Number(b.delta_nm));
function tolrows(r){return r.map(x=>[labels[x.parameter],f(x.delta_nm,1),f(x.EED_nm),f(x.C_top,4),f(x.CD_resist_top),x.status==='success'?'通过':'未通过']);}
table(['扰动量','变化 nm','EED nm','C_top','PR阈值CD nm','筛选'],tolrows(sorted.filter(x=>['width','etch'].includes(x.parameter))),[1800,1400,1600,1600,2280,1400]);
p('表6a 周期单参数容差。PR阈值CD取顶部探针，仍为未化学标定的代理量。来源S08。');
p('刻蚀增加2 nm会使18 nm刻蚀超过17 nm上层总厚，标记几何不可行，不运行；没有把超范围参数自动截断到17 nm。');
h('11 周期容差续表');
table(['扰动量','变化 nm','EED nm','C_top','PR阈值CD nm','筛选'],tolrows(sorted.filter(x=>!['width','etch'].includes(x.parameter))),[1800,1400,1600,1600,2280,1400]);
p('表6b 同表6a口径。上层总厚减2 nm时15 nm总厚小于16 nm刻蚀，几何不可行并排除。');
p('Al厚度变化引起EED显著变化：7 nm为15.650 nm，9 nm为9.497 nm。更深的EED不能单独作为优化结论，需要同时检查浅层对比度、线宽、有限边缘及同厚度均匀层对照。');
p('本扫描只覆盖逐项扰动，没有组合误差、统计分布或随机粗糙度。图表初稿另附线宽、偏移和Al厚度的EED曲线，标注为离散采样连接图。');
h('12 有限Al厚度敏感性');
fig('Fig06_Al_contrast.jpg','图5 有限候选Al厚度7、8、9 nm的中心对比度。固定Al/PR底界面，匹配层和mask随Al顶部移动，上侧源/域边界同步移动。来源S09。');
table(['Al nm','C  0.5 nm','C  10 nm','CD  10 nm','C  15 nm','CD  15 nm'],[['7','0.81547','0.63196','23.367','0.33589','37.079'],['8','0.92045','0.56769','24.794','0.25124','未定义'],['9','0.83174','0.27485','未定义','0.07659','未定义']],[1100,1650,1650,2000,1650,2030]);
p('7 nm在15 nm处C超过0.3，但中心线宽约37.08 nm，不能解释为该深度仍保留20 nm线宽。9 nm在10 nm处中心CD未定义。当前测试是候选自身厚度敏感性，不包含7/9 nm均匀层匹配对照。');
p('首次r01在约66–67%处异常中断，没有完成数据，不纳入科学结果。r02从头重跑，2026年9月26日18:19前后完成；两组退出码均为0，20项完整性审计通过，包括日志、21条深度记录、189条逐线记录、168条谷值、图片与模型哈希。中断原因仍未确定。');
h('13 结论与论文论点边界');
sub('可支持的结论');
p('在本研究的193 nm、TM、二维结构和材料假设下，纳米结构化SiO₂上匹配层提高了周期模型的对比度定义EED，并将中心对比度改善延续到有限九线的10 nm深度。入射谐波成分变化与Al/TM依赖的对照结果，为该改善提供了机制证据。');
sub('必须同时陈述的限制');
p('有限边缘的曝光强度与共享阈值线宽不均匀，对偏移和Al厚度敏感；改善中心成像不能等同于全图形鲁棒性。PR阈值延伸只是光学代理结果。h16与h17仍近似并列，不能宣称全局最优、唯一SPP机制、完整工艺窗口、3D或实验验证。');
sub('建议论文主线');
p('建议主线为“结构化匹配层改善中心近场成像深度，同时揭示有限图形边缘与制造偏差的限制”。将周期深度、有限中心、边缘负结果和容差一并呈现，比只展示最高EED更符合现有证据。');
sub('后续补证优先级');
p('若论文进一步主张7/9 nm条件下匹配层优势，应补同厚度均匀层对照；若主张完整制造鲁棒性，应扩展有限图形线宽、刻蚀和总厚度误差，并考虑组合误差。只有主体结论与工艺问题明确后才考虑粗糙度与3D，避免以更多扫描掩盖当前边缘问题。');
p('本报告附图为论文图表初稿：曲线采用既定样本、原场图保留共用色标，尚未按具体期刊的字体、尺寸和投稿格式定稿。材料出处与文献条目的原始页面需在投稿前独立核验；本文不捏造DOI、作者列表或实验验证。');
h('14 数据来源与追溯');
p('以下路径均相对于项目根目录DUV_MetaSuperlens。随附source_manifest.csv记录完整路径及SHA256，便于定位报告采用的原始结果。表格为既有LSF值的显示舍入，未改变科学定义。');
const sources=[
['S01','精扫汇总','results/meta_stage2_fine/meta_stage2_fine_20260923_r01/meta_stage2_fine_report.md'],
['S02','周期网格与候选','results/meta_final_validation/mesh_validation_report.md'],
['S03','Al和偏振对照','results/meta_mechanism/mechanism_control_report.md'],
['S04','谐波谱','results/meta_mechanism/meta_spectral_20260924_r01/spectral_report.md'],
['S05','PR阈值','results/meta_PR/meta_PR_threshold_20260924_r01/PR_threshold_report.md'],
['S06','名义有限九线','results/meta_finite/meta_finite9_mesh1over14_20260925_r01/finite_summary.csv'],
['S07','有限偏移','results/meta_finite/meta_finite9_offset2_20260925_r01/finite_summary.csv'],
['S08','周期容差','results/meta_tolerance/meta_tolerance_20260925_r01/tolerance_metrics.csv'],
['S09','有限Al厚度','results/meta_finite/meta_finite9_Al7_9_20260926_r02/finite_summary.csv'],
['S10','Al重跑审计','results/meta_finite/meta_finite9_Al7_9_20260926_r02/completeness_audit.csv'],
['S11','偏移NaN诊断','results/meta_finite/meta_finite_offset_diagnostic_20260925_r01/threshold_diagnostic.csv'],
['S12','名义边缘阈值','results/meta_finite/meta_finite_edge_diagnostic_20260925_r01/edge_threshold_diagnostic.csv'],
['S13','材料与配置','scripts/00_parameters.lsf']
];
for(const s of sources){p(s[0]+'  '+s[1],{keepNext:true,spacing:{before:70,after:20,line:250}});p(s[2],{spacing:{after:60,line:230},children:[new TextRun({text:s[2],font,size:18})]});}
p('材料来源归属：材料常数由用户指定，包括Shi等193 nm Al superlens文献背景和AZ AX2110P公开常数。本次整理未重新核验其原始文献。科学结论依据上述本地仿真记录，不将用户提供的材料背景描述当作独立验证。',{spacing:{before:100,after:80,line:260}});
const report=doc(c);
const captions=[
['Fig02_finite_contrast.jpg','图1 有限九线中心对比度','S06。深度0.5–30 nm；仅连接既有探针。基线与候选采用相同源幅度和1/14 nm局部网格。中心改善不代表边缘均匀。'],
['Fig03a_homogeneous_field.jpg','图2a 均匀层有限九线场图','S06。原生Lumerical导出的归一化强度，与图2b共用色标。'],
['Fig03b_patterned_field.jpg','图2b h16候选有限九线场图','S06。保留原监测范围与色标；不可通过独立调色增强候选视觉效果。'],
['Fig04_center_edge_CD.jpg','图3 中心及边缘共享阈值CD','S06。0.5、5、10 nm有效探针。左右曲线接近重合；缺失线宽不补零、不插补。'],
['Fig05_offset_contrast.jpg','图4 偏移对中心对比度的影响','S07。正负2 nm曲线近似重合；边缘NaN及峰位偏移须结合正文说明。'],
['Fig06_Al_contrast.jpg','图5 Al厚度对有限中心的影响','S09。7/8/9 nm候选自身比较，不是同厚度均匀层增益。7 nm的15 nm线宽已达37.08 nm。'],
['Fig07_width_tolerance.jpg','图6a 周期线宽误差敏感性','S08。EED为对比度定义；离散单参数点连接，未增加中间仿真。'],
['Fig07_offset_tolerance.jpg','图6b 周期偏移误差敏感性','S08。±5 nm未通过性能约束，即使仍存在非零EED；不得把EED非零等同通过。'],
['Fig07_Al_tolerance.jpg','图6c 周期Al厚度误差敏感性','S08。横轴相对Al8 nm偏差，不是绝对厚度；其他参数固定。']
];
c=[];c.push(new Paragraph({text:'193 nm铝超透镜论文图表初稿',heading:HeadingLevel.TITLE}));p('与研究报告版本1.0配套  数据截止2026年9月26日');p('包含九幅Lumerical图件及图注。源数据只从已有LSF记录按列转写用于排版；绘图由Lumerical LSF执行。全部曲线是离散样本的连线，不构成额外仿真采样。报告表1–6为可编辑Word表格。');p('图件为投稿前初稿，未按特定期刊版式定稿。参数、负面结果和指标解释应与正文共同使用。');
for(const [file,title,cap] of captions){h(title);const field=file.includes('_field');fig(file,title,570,field?380:348);p(cap);p('独立图文件  figures/'+file,{spacing:{before:200,after:150}});}
(async()=>{fs.writeFileSync(path.join(out,'193nm_Al_superlens_研究报告_v1.docx'),await Packer.toBuffer(report));fs.writeFileSync(path.join(out,'193nm_Al_superlens_论文图表初稿_v1.docx'),await Packer.toBuffer(doc(c)));let records=sources.map(([id,description,file])=>({id,description,path:path.join(root,file),sha256:crypto.createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex')}));fs.writeFileSync(path.join(out,'source_manifest.csv'),'\uFEFFid,description,path,sha256\n'+records.map(x=>[x.id,x.description,x.path,x.sha256].map(v=>'"'+v.replace(/"/g,'""')+'"').join(',')).join('\n'));fs.writeFileSync(path.join(out,'figure_captions.md'),captions.map(x=>'## '+x[1]+'\n\n'+x[2]+'\n\n'+x[0]).join('\n\n'));console.log('Created report and figure atlas; scientific values are existing LSF outputs.');})();