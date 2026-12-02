const fs=require('fs'),path=require('path');
const out=__dirname,src=path.resolve(out,'../paper_revision_v4/source_data');
const spec=[
['P01_uniform_depth','Uniform index n','Contrast-decay depth (nm)',['Uniform C0.3','Uniform C0.4','Uniform C0.5','h16 C0.3','h16 C0.4','h16 C0.5']],
['P02_transmission','Uniform index n','Total transmission',['Uniform','h16','SiO2 baseline']],
['Fig02_finite_contrast','PR depth (nm)','Center contrast',['SiO2 baseline','h16']],
['Fig04_center_edge_CD','PR depth (nm)','Shared-threshold CD (nm)',['Center','Left edge','Right edge']],
['P03_edge_width','Matching-layer half-span (nm)','Left edge shared-threshold CD (nm)',['Depth 0.5 nm','Depth 5 nm','Depth 10 nm']],
['P04_edge_peak','Matching-layer half-span (nm)','Left edge peak displacement (nm)',['Depth 0.5 nm','Depth 5 nm','Depth 10 nm','Mask center']],
['Fig07_width_tolerance','Ridge width error (nm)','C0.3 contrast-decay depth (nm)',['h16']],
['Fig07_offset_tolerance','Offset error (nm)','C0.3 contrast-decay depth (nm)',['h16']],
['Fig07_Al_tolerance','Al thickness error (nm)','C0.3 contrast-decay depth (nm)',['h16']],
['Fig05_offset_contrast','PR depth (nm)','Center contrast',['h16 offset 0','h16 offset -2 nm','h16 offset +2 nm']],
['Fig06_Al_contrast','PR depth (nm)','Center contrast',['Al 7 nm','Al 8 nm','Al 9 nm']],
['Finite_F3_comparison','PR depth (nm)','Center contrast',['SiO2 baseline','F3 n=1.675','h16']]
];
let s='[Main]\n// Run in a NEW empty Origin project. Scientific values are copied, not recalculated.\n';
for(let i=0;i<spec.length;i++){let [name,x,y,labels]=spec[i],rows;
if(name==='Finite_F3_comparison'){let a=fs.readFileSync(path.join(src,'finite_results.csv'),'utf8').trim().split(/\r?\n/),h=a.shift().split(',');let data=a.map(l=>Object.fromEntries(l.split(',').map((v,j)=>[h[j],v])));rows=['0.5000000000000000','5','10','15','20','30'].map(z=>[z,...['finite_SiO2','finite_F3','finite_h16'].map(tag=>data.find(r=>r.tag===tag&&r.depth_nm===z&&r.line_index==='5').center_contrast)]);
}else rows=fs.readFileSync(path.join(src,name+'.txt'),'utf8').trim().split(/\r?\n/).map(l=>l.trim().split(/\s+/));
const book='DUV'+(i+1);s+=`\nnewbook name:="${book}" option:=lsname;\nwks.nCols=${labels.length+1};\n`;
for(let j=0;j<rows[0].length;j++)s+=`col(${j+1})={${rows.map(r=>r[j]==='NaN'?'NANUM':r[j]).join(',')}};\n`;
if(name==='P04_edge_peak')s+='col(2)=col(2)+160;col(3)=col(3)+160;col(4)=col(4)+160;col(5)={0,0,0,0};\n';
labels.forEach((v,j)=>s+=`wks.col${j+2}.lname$="${v}";\n`);
for(let j=1;j<=labels.length;j++){
const ref=(name==='P01_uniform_depth'&&j>=4)||(name==='P02_transmission'&&j>=2)||(name==='P04_edge_peak'&&j===4);
s+=`plotxy [${book}]1!(1,${j+1}) plot:=${ref?200:202} color:=${[1,2,4,1,2,4][j-1]}${j>1?' ogl:=1':''};\n`;
const dataset=book+'_'+String.fromCharCode(65+j);
s+=`set ${dataset} -wp 1.2;\n`;
if(ref)s+=`set ${dataset} -d 2;\n`;else s+=`set ${dataset} -z ${j===2?6:4};set ${dataset} -k ${j};\n`;
}
s+=`label -xb ${x};\nlabel -yl ${y};\nlegend -r;\nlegend.fsize=13;\n`;
if(name==='P01_uniform_depth')s+='layer.y.from=0;layer.y.to=20;legend.x=1.60;legend.y=17.5;\n';
if(name==='P02_transmission')s+='legend.x=1.32;legend.y=0.214;\n';
if(name==='P04_edge_peak')s+='layer.y.from=-0.2;layer.y.to=4;legend.x=325;legend.y=3.55;\n';
if(name==='P03_edge_width')s+='layer.y.to=23;legend.x=330;legend.y=21;\n';
if(name==='Fig04_center_edge_CD')s+='layer.y.to=30;legend.x=3;legend.y=28;\n';
s+=`expGraph type:=pdf path:="${out.replaceAll('/','\\')}\\figures" filename:="${name}_origin" overwrite:=replace;\nexpGraph type:=png path:="${out.replaceAll('/','\\')}\\figures" filename:="${name}_origin" tr1.unit:=2 tr1.width:=1800 overwrite:=replace;\n`;
}
s+=`save -di "${out.replaceAll('/','\\')}\\origin\\DUV_v4_origin.opju";\n`;
fs.writeFileSync(path.join(out,'origin/replot_all.ogs'),s);
fs.writeFileSync(path.join(out,'origin/plot_manifest.json'),JSON.stringify(spec.map(([name,x,y,labels])=>({name,x,y,labels,status:'PREPARED_NOT_EXECUTED'})),null,2));
console.log('Prepared 12 Origin graph jobs');


