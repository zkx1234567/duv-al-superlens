const fs=require('fs'),path=require('path');
const root=path.resolve('outputs/DUV_MetaSuperlens'),out=path.join(root,'report/research_report_20260927_p0'),audit=path.join(root,'audit_20260926');
function csv(p){const l=fs.readFileSync(p,'utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/).map(x=>x.split(',').map(v=>v.replace(/^"|"$/g,'')));return l.slice(1).map(r=>Object.fromEntries(l[0].map((k,i)=>[k,r[i]])));}
const u=csv(path.join(audit,'p0_uniform_n/uniform_n_results.csv')),t=csv(path.join(audit,'p0_termination/termination_results.csv'));
const s=u.filter(x=>/^[UF]\d+$/.test(x.tag)).sort((a,b)=>+a.n-+b.n),a=u.find(x=>x.tag==='A_original_uniform'),c=u.find(x=>x.tag==='C_patterned_h16');
const specs=[];
function add(name,rows,xlabel,ylabel,title,legend){fs.writeFileSync(path.join(out,'source_data',name+'.txt'),rows.map(x=>x.join('\t')).join('\n'));specs.push({name,xlabel,ylabel,title,legend});}
add('P01_uniform_depth',s.map(r=>[r.n,r.C03_depth_nm,r.C04_depth_nm,r.C05_depth_nm,c.C03_depth_nm,c.C04_depth_nm,c.C05_depth_nm]),'Uniform index n','Contrast-decay depth (nm)','Uniform-index control at 193 nm',['Uniform C=0.3','Uniform C=0.4','Uniform C=0.5','h16 C=0.3','h16 C=0.4','h16 C=0.5']);
add('P02_transmission',s.map(r=>[r.n,r.T,c.T,a.T]),'Uniform index n','Transmission','Transmission trade-off',['Uniform control','Patterned h16','Original silica']);
for(const [name,col,label] of [['P03_edge_width','shared_threshold_CD_nm','Left edge shared-threshold CD (nm)'],['P04_edge_peak','peak_x_nm','Left edge peak position (nm)']]){
const rows=['T0','T2','T4','T6'].map((tag,i)=>[[180,260,340,420][i],...[0.5,5,10].map(d=>t.find(r=>r.tag===tag&&+r.depth_nm===d&&+r.line_index===1)[col])]);
add(name,rows,'Matching-layer half-span (nm)',label,'Finite nine-line termination control',['Depth 0.5 nm','Depth 5 nm','Depth 10 nm']);
}
const f=x=>x.replace(/\\/g,'/');let lsf='';
for(const s of specs){lsf+=`d=readdata("${f(path.join(out,'source_data',s.name+'.txt'))}");\nplot(d(1:size(d,1),1),d(1:size(d,1),2:${s.legend.length+1}),"${s.xlabel}","${s.ylabel}","${s.title}");\nlegend(${s.legend.map(x=>'"'+x+'"').join(',')});\nexportfigure("${f(path.join(out,'figures',s.name+'.jpg'))}",1800,1100);\n`;}
lsf+=`write("${f(path.join(out,'figure_status.txt'))}","COMPLETE_PLOT_ONLY","overwrite");\n`;
fs.writeFileSync(path.join(out,'render_p0_figures.lsf'),lsf);fs.writeFileSync(path.join(out,'figure_manifest.json'),JSON.stringify(specs,null,2));
for(const p of ['p0_decision_report.md','p0_exact_numerical_table.csv','p0_completion_audit.csv','p0_uniform_n/uniform_n_results.csv','p0_uniform_n/multimetric_comparison.csv','p0_termination/termination_results.csv'])fs.copyFileSync(path.join(audit,p),path.join(out,'source_data',path.basename(p)));
console.log('Four plot datasets copied from LSF outputs. No scientific recomputation.');
