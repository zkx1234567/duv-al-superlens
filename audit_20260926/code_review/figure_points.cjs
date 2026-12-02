// Document/CSV extraction only. Numerical differences are evaluated by LSF.
const fs=require('fs'),path=require('path');
const root=path.resolve('outputs/DUV_MetaSuperlens'),a=path.join(root,'audit_20260926');
const tables=JSON.parse(fs.readFileSync(path.join(a,'code_review/docx_tables.json'),'utf8').replace(/^\uFEFF/,''));
function csv(f){let l=fs.readFileSync(path.join(root,f),'utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/);let split=s=>(s.match(/(?:"(?:[^"]|"")*"|[^,]*)(?:,|$)/g)||[]).filter(Boolean).map(x=>x.replace(/,$/,'').replace(/^"|"$/g,'').replace(/""/g,'"'));let h=split(l.shift());return l.map(s=>Object.fromEntries(split(s).map((v,i)=>[h[i],v])));}
const manifest=JSON.parse(fs.readFileSync(path.join(root,'report/research_report_20260926/figure_manifest.json'),'utf8'));let checks=[];
for(const s of manifest){let raw=csv(s.source),tsv=fs.readFileSync(path.join(root,'report/research_report_20260926/source_data',s.name+'.txt'),'utf8').trim().split(/\r?\n/).map(x=>x.split('\t'));let ok=true,count=0;
for(let row of tsv){let expected;if(s.name.startsWith('Fig07_')){let param=s.name.split('_')[1];let q=raw.find(x=>x.parameter===param&&Number(x.delta_nm)===Number(row[0]));expected=[q.EED_nm];}else if(s.name==='Fig04_center_edge_CD'){let q=raw.find(x=>x.variant==='patterned_h16'&&Number(x.depth_nm)===Number(row[0]));expected=[q.center_CD_nm,q.left_edge_CD_nm,q.right_edge_CD_nm];}else{expected=s.tags.map(t=>raw.find(x=>x.variant===t&&Number(x.depth_nm)===Number(row[0]))[s.col]);}for(let j=0;j<expected.length;j++){count++;if(Number(row[j+1])!==Number(expected[j]))ok=false;}}
checks.push({figure:s.name,source:s.source,points_checked:count,match:ok});}
fs.writeFileSync(path.join(a,'figure_points_audit.json'),JSON.stringify(checks,null,2));console.log(checks);
