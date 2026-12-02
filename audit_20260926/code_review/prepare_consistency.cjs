// Document/CSV extraction only. Numerical differences are evaluated by LSF.
const fs=require('fs'),path=require('path');
const root=path.resolve('outputs/DUV_MetaSuperlens'),a=path.join(root,'audit_20260926');
const tables=JSON.parse(fs.readFileSync(path.join(a,'code_review/docx_tables.json'),'utf8').replace(/^\uFEFF/,''));
function csv(f){let l=fs.readFileSync(path.join(root,f),'utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/);let split=s=>(s.match(/(?:"(?:[^"]|"")*"|[^,]*)(?:,|$)/g)||[]).filter(Boolean).map(x=>x.replace(/,$/,'').replace(/^"|"$/g,'').replace(/""/g,'"'));let h=split(l.shift());return l.map(s=>Object.fromEntries(split(s).map((v,i)=>[h[i],v])));}
let rows=[];function add(item,sec,reported,raw,src){rows.push({item,report_section:sec,reported_value:reported,raw_value:raw,raw_source:src});}
let pm='results/meta_final_validation/meta_final_mesh_20260924_r01_m3/metrics.csv',pr=csv(pm);
for(let i=1;i<6;i++)for(let j=1;j<5;j++){let col=['','C_top','EED_nm','CD_opt_top','C_avg20'][j];add('g'+i+' '+col,'表1',tables[4][i][j],pr.find(r=>r.point_id==='g'+i)[col],pm);}
const finite='results/meta_finite/meta_finite9_mesh1over14_20260925_r01/finite_summary.csv',fr=csv(finite);
for(let i=1;i<6;i++)for(let j=1;j<5;j++){let variant=j%2?'homogeneous':'patterned_h16',col=j<3?'center_contrast':'center_CD_nm';add(variant+' z='+tables[8][i][0]+' '+col,'表5',tables[8][i][j],fr.find(r=>r.variant===variant&&Number(r.depth_nm)===Number(tables[8][i][0]))[col],finite);}
const tol='results/meta_tolerance/meta_tolerance_20260925_r01/tolerance_metrics.csv',tr=csv(tol),labels={'线宽':'width','刻蚀':'etch','偏移':'offset','Al厚度':'Al','上层总厚':'spacer'};
for(let ti of [10,11])for(let r of tables[ti].slice(1)){let rr=tr.find(x=>x.parameter===labels[r[0]]&&Number(x.delta_nm)===Number(r[1]));for(let j=2;j<5;j++){let col=['','','EED_nm','C_top','CD_resist_top'][j];add(rr.point_id+' '+col,'表6',r[j],rr[col],tol);}}
const al='results/meta_finite/meta_finite9_Al7_9_20260926_r02/finite_summary.csv',ar=csv(al);
for(let r of tables[12].slice(1)){let variant=r[0]==='8'?'nominal_h16':'Al'+r[0];for(let j=1;j<6;j++){let z=['','0.5000000000000000','10','10','15','15'][j],col=j===3||j===5?'center_CD_nm':'center_contrast';let rr=ar.find(x=>x.variant===variant&&Number(x.depth_nm)===Number(z));add(variant+' z='+z+' '+col,'表7',r[j],rr[col],al);}}
for(let gi=1;gi<=2;gi++){let src='results/meta_mechanism/meta_controls_20260924_r01_g'+gi+'/metrics.csv',rr=csv(src);for(let i=1;i<=3;i++){let tag=['','TM_Al','TM_noAl','TE_Al'][i],r=rr.find(x=>x.point_id===tag);add(tag+' g'+gi+' C','表2',tables[5][i][gi],r.C_top,src);add(tag+' g'+gi+' EED','表2',tables[5][i][gi+2],r.EED_nm,src);}}
let hs='audit_20260926/metric_recalculation/harmonics.csv',hr=csv(hs);for(let j=1;j<4;j++){let g=['','g1','g3','g2'][j],zero=hr.find(x=>x.geometry===g&&x.order==='0'),one=hr.find(x=>x.geometry===g&&x.order==='1');add(g+' Ex0','表3',tables[6][1][j],zero.input_amplitude,hs);add(g+' Ex1','表3',tables[6][2][j],one.input_amplitude,hs);add(g+' H1','表3',tables[6][4][j],one.H_amplitude,hs);}
let quote=s=>'"'+String(s).replace(/"/g,'""')+'"';let numeric=[],out=['item,report_section,reported_value,raw_value,raw_source,absolute_difference,relative_difference,status,scientific_impact,notes'];let lsf='format long;\n';
for(let r of rows){let vals=Object.values(r).join(',');if(r.raw_value==='NaN'){out.push(vals+',,,MATCH,定义内无有界线宽,Word未定义对应原始NaN');continue;}let n=numeric.length+1;numeric.push([r.reported_value,r.raw_value]);let decimals=(r.reported_value.split('.')[1]||'').length;let tolerance=0.5*Math.pow(10,-decimals);lsf+='ad=abs(d('+n+',1)-d('+n+',2));rd=0;if(abs(d('+n+',2))>0){rd=ad/abs(d('+n+',2));}st="MISMATCH";if(ad==0){st="MATCH";}else{if(ad<='+tolerance+'){st="ROUNDING_ONLY";}}\nwrite(out,"'+vals.replace(/"/g,'\"')+',"+num2str(ad)+","+num2str(rd)+","+st+",见报告,比较实际DOCX表格与原始CSV");\n';}
fs.writeFileSync(path.join(a,'consistency_check.csv'),out.join('\n')+'\n');fs.writeFileSync(path.join(a,'metric_recalculation/consistency_pairs.txt'),numeric.map(r=>r.join('\t')).join('\n'));
let ap=a.replace(/\\/g,'/');fs.writeFileSync(path.join(a,'metric_recalculation/consistency.lsf'),'out="'+ap+'/consistency_check.csv";d=readdata("'+ap+'/metric_recalculation/consistency_pairs.txt");\n'+lsf+'write("'+ap+'/metric_recalculation/consistency_status.txt","COMPLETE","overwrite");\n');
console.log('Extracted '+rows.length+' report comparisons; numerical comparisons pending LSF.');


