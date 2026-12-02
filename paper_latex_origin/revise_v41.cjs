const fs=require('fs'),path=require('path');
const d=__dirname,f=path.join(d,'main.tex'); let s=fs.readFileSync(f,'utf8');
if(s.includes('% Revision v4.1')) throw Error('Already revised');
fs.mkdirSync(path.join(d,'archive_v4'),{recursive:true});
for(const n of ['main.tex','main.pdf','conversion_manifest.json'])fs.copyFileSync(path.join(d,n),path.join(d,'archive_v4',n));
function rep(a,b){if(!s.includes(a))throw Error('Missing '+a.slice(0,80));s=s.replace(a,b)}
rep('% Original verified numerical values and limitations are preserved.','% Original verified numerical values and limitations are preserved.\n% Revision v4.1: manuscript consistency and finite-F3 integration; no new solves.');
rep('Al和Cr输入保持当前模型所用常数，其原始测量出处尚未闭合，相关结论仍以这组材料假设为条件。','Al和Cr的复折射率分别作为本数值模型的固定假设参数，取0.115+2.24i及0.842+1.647i。公开专利参数表中可找到相同数值，但本研究未核实其原始实验测量来源，因此不将这些输入归为已验证的实验薄膜常数，也不推定其涵盖制备、氧化或厚度依赖。相关结论以表1的材料假设为条件。');
rep('全部16个P0新增模型通过求解日志、完成标记、退出码及FSP哈希检查。尚无F3单独的完整时间/网格收敛系列，不能声称排除全部系统误差。','P0阶段的16个新增模型（13个周期均匀控制及3个终止扩展模型）通过求解日志、完成标记、退出码及FSP哈希检查。v4阶段另完成6个新增模型：F3的两组局部网格检查与100 fs检查、F2及U6的第二套网格检查，以及有限九线F3。\n\n本轮进一步对F3进行了局部网格与时间稳定性检查（表S4）。局部细化步长由1/12 nm改变至1/16 nm时，C0.3对比度衰减深度为11.382087–11.406849 nm；50 fs与100 fs结果分别为11.392215012和11.392215570 nm。第二套网格下C0.3排序仍为F3、U6、F2。该检查支持当前F3的局部网格与时间稳定性，但PR bulk和buffer未同步细化，因此不构成全域严格网格收敛证明。有限F3仅在1/14 nm局部网格和50 fs下计算，尚无其独立网格及时间收敛检查。');
rep('同时仍存在边缘不均匀性。保持九条掩模开口不变，','同时仍存在边缘不均匀性。有限九线F3配对进一步显示，h16在10 nm深度保持更高中心对比度（0.568对0.374），但浅层边缘线宽与峰位对准不优于F3，呈现深度保持与边缘均匀性之间的权衡。该配对比较完整结构，包括不同的外侧介质背景，不能单独归因于局部图案化。保持九条掩模开口不变，');
rep('while edge nonuniformity persists. With the mask fixed,','while edge nonuniformity persists. A paired finite-pattern F3 control shows that h16 retains higher central contrast at a 10 nm depth (0.568 versus 0.374), but has less favorable shallow-edge linewidth and peak alignment, revealing a trade-off between depth persistence and edge uniformity. This comparison includes different exterior dielectric backgrounds and does not isolate local patterning. With the mask fixed,');
rep('第三，有限九线中心改善不自动转化为均匀边缘成像。匹配层终止是边缘退化的重要贡献因素，扩大结构化区域只部分恢复共享阈值线宽，仍残留强度不均匀和峰位偏移。未来工作可面向三维结构、化学光刻胶、粗糙度及更广泛图形的适用性；这些验证尚未完成。','第三，有限九线结果表明，h16的深度优势不自动转化为浅层边缘优势。与有限F3相比，h16在10 nm深度保持更高的中心对比度，但浅层边缘CD与峰位对准较差；扩大结构化匹配区域也只能部分恢复边缘线宽。因此该设计呈现对比度深度与有限图形均匀性之间的权衡，而非所有有限成像指标的全面提升。F3与h16的外侧介质背景不同，该比较不能单独隔离局部图案化的因果作用。结论限于所测试的二维结构、材料假设和光学指标，不代表经化学标定的显影结果。');
const tailStart=s.indexOf('\\clearpage\\section*{Additional figure panels}');
let tail=s.slice(tailStart).replace('\\clearpage\\section*{Additional figure panels}\n','').replace('\\end{document}','').trim();
s=s.slice(0,tailStart)+'\\end{document}\n';
const panels=tail.split(/\\clearpage\s*/).map(x=>x.trim()).filter(Boolean);
if(panels.length!==8)throw Error('panel count '+panels.length);
rep('\\subsection*{3.5 Edge nonuniformity}',panels.slice(0,2).map(x=>'\\clearpage\n'+x).join('\n\n')+'\n\n\\clearpage\n\\subsection*{3.5 Edge nonuniformity}');
rep('\\subsection*{3.6 Matching-layer termination control}',panels[2]+'\n\n\\clearpage\n\\subsection*{3.6 Matching-layer termination control}');
rep('\\section*{4 Discussion}',panels.slice(3).join('\n\n\\clearpage\n')+'\n\n\\clearpage\n\\section*{4 Discussion}');
const lines=fs.readFileSync(path.join(d,'../paper_revision_v4/source_data/finite_results.csv'),'utf8').trim().split(/\r?\n/),header=lines.shift().split(',');
const records=lines.map(l=>Object.fromEntries(l.split(',').map((v,i)=>[header[i],v])));
let rows=[];const fmt=(x,n=6)=>Number.isFinite(+x)?(+x).toFixed(n):'NaN';
for(const z of [.5,10,15])for(const tag of ['finite_SiO2','finite_F3','finite_h16']){const r=records.find(r=>r.tag===tag&&+r.depth_nm===z&&+r.line_index===1);if(!r)throw Error('No row'); rows.push(`${tag==='finite_SiO2'?'SiO$_2$':tag.replace('finite_','')} & ${z} & ${fmt(r.center_contrast)} & ${fmt(r.center_shared_CD_nm,3)} & ${fmt(r.shared_threshold_CD_nm,3)} & ${fmt(+r.peak_x_nm-(+r.mask_center_nm),3)} \\\\`)}
const start=s.indexOf('{\\small',s.indexOf('\\subsection*{3.4 ')),end=s.indexOf('\\subsection*{3.5 '); // replace only original table and figure, not moved fields
const oldEnd=s.indexOf('\\clearpage\n\\paperfigure{figures/Fig03a',start);
if(oldEnd<0)throw Error('field boundary');
const cols=Array(6).fill('p{\\dimexpr\\linewidth/6-2\\tabcolsep\\relax}').join('');
const body=`{\\small\\setlength{\\tabcolsep}{3pt}\\renewcommand{\\arraystretch}{1.25}
\\begin{longtable}{${cols}}
\\toprule
结构 & 深度 nm & 中心C & 中心CD nm & 左边CD nm & 左峰偏移 nm \\\\ \\midrule\\endhead
${rows.join('\n')}
\\bottomrule
\\end{longtable}}

表6 有限九线SiO$_2$、F3及h16的配对结果。各结构在同一深度以其中央开口峰值的一半作为全九线的共享CD阈值；源幅度相同，但这不是跨结构的共同绝对剂量阈值。左峰偏移为$\\Delta x_{\\rm peak}=x_{\\rm peak}-x_{\\rm mask}$，左侧$x_{\\rm mask}=-160$ nm。NaN表示无有效有界区间，不能替换为0。更多逐线结果和绝对峰坐标见表S5及配套数据。

在10 nm深度，h16的中心C为0.567694，高于F3的0.373669及SiO$_2$基线的0.278225；h16中心CD为24.794 nm，比F3的32.157 nm更接近20 nm目标，但二者均未保持20 nm线宽。相反，在0.5 nm处F3中心C为0.988690，高于h16的0.920446；F3左边CD为12.635 nm，比h16的10.007 nm更接近目标，峰偏移也更小（+1.571对+2.929 nm）。15 nm处二者中心CD均为NaN且中心C低于0.3。因此结果体现深度保持与浅层边缘均匀性之间的权衡，不能表述为所有深度或指标全面改善。

有限中心C0.3深度分别为F3的11.382421 nm和h16的14.026879 nm，与周期值分开报告。F3的整个17 nm均匀上层延伸至TFSF侧壁，而h16保留外侧SiO$_2$背景；固定九线掩模、厚度、源幅度和名义局部网格并不能排除该背景差异。因此这里是完整结构配对，而非单独隔离局部图案化作用的实验。图4给出三个结构的中心对比度，图5a/5b使用共同归一化及色标展示基线与h16有限场分布。

\\clearpage
\\paperfigure{figures/Finite_F3_comparison_origin.pdf}{图4 有限九线SiO$_2$、F3与h16中心对比度}
图4 标记为0.5、5、10、15、20、30 nm处的实际深度探针。浅层0.5 nm处F3较高，而5–20 nm处h16较高；连接线仅引导视线，不代表新增连续采样。有限F3尚无独立的网格与时间收敛系列；完整结构比较的边界条件见正文。仅SiO$_2$与h16的历史两结构图移至补充图S1。

`;
s=s.slice(0,start)+body+s.slice(oldEnd);
rep('新增有限F3配对（表S5、图12）','有限F3配对（表6、图4；补充表S5）');
const a=s.indexOf('\\subsection*{S6 Finite paired contrast}'),b=s.indexOf('\\end{document}',a);
s=s.slice(0,a)+`\\subsection*{S6 Two-structure finite contrast reference}
\\paperfigure{figures/Fig02_finite_contrast_origin.pdf}{补充图S1 SiO$_2$基线与h16有限九线中心对比度}
补充图S1 保留历史两结构对照，数据为主文图4的SiO$_2$及h16子集，不构成独立新增证据。采样深度为0.5、5、10、15、20、30 nm，连线仅引导视线。F3三结构比较见主文图4和表6。

`+s.slice(b);
fs.writeFileSync(f,s);
console.log('v4.1 edits saved; finite table rows='+rows.length);
