const fs=require('fs'),path=require('path');
const out=__dirname,src=path.resolve(out,'../paper_revision_v4');
const symbols={'₂':'$_2$','₀':'$_0$','₁':'$_1$','²':'$^2$','³':'$^3$','≥':'$\\geq$','≤':'$\\leq$','±':'$\\pm$','×':'$\\times$','→':'$\\to$','≈':'$\\approx$','−':'$-$','⁻':'$^-$','¹':'$^1$','ε':'$\\varepsilon$','λ':'$\\lambda$','μ':'$\\mu$','Δ':'$\\Delta$'};
function esc(s){let a=s.replace(/https:\/\/\S+/g,u=>'URLTOKEN'+Buffer.from(u).toString('hex')+'ENDTOKEN');a=a.replace(/[\\{}%&#_$]/g,c=>({'\\':'\\textbackslash{}','{':'\\{','}':'\\}','%':'\\%','&':'\\&','#':'\\#','_':'\\_','$':'\\$'}[c])).replace(/~/g,'\\textasciitilde{}').replace(/\^/g,'\\textasciicircum{}');for(const [x,y] of Object.entries(symbols))a=a.split(x).join(y);return a.replace(/URLTOKEN([a-f0-9]+)ENDTOKEN/g,(_,h)=>'\\url{'+Buffer.from(h,'hex').toString()+'}').replace(/\[(\d+(?:,\d+)*)\]/g,(_,n)=>'\\cite{'+n.split(',').map(i=>'ref'+i).join(',')+'}');}
let md=fs.readFileSync(path.join(src,'manuscript_v4.md'),'utf8').replace(/^\uFEFF/,'');
const figures=new Set(),refs=[];let lines=md.split(/\r?\n/),body=[];
for(let i=0;i<lines.length;i++){let s=lines[i].trim();if(!s)continue;if(s==='<!-- PAGE -->'){body.push('\\clearpage');continue;}
if(s==='## References'){body.push('\\begin{thebibliography}{99}');while(i+1<lines.length&&!lines[i+1].startsWith('## ')){s=lines[++i].trim();const m=s.match(/^\[(\d+)\] (.*)/);if(m){refs.push(m[2]);body.push('\\bibitem{ref'+m[1]+'} '+esc(m[2]));}}body.push('\\end{thebibliography}');continue;}
if(s.startsWith('|')){let rows=[];while(i<lines.length&&lines[i].trim().startsWith('|')){let cells=lines[i++].split('|').slice(1,-1).map(x=>x.trim());if(!cells.every(x=>/^:?-+:?$/.test(x)))rows.push(cells);}i--;let n=rows[0].length,w=(0.94/n).toFixed(4);body.push('{\\small\\setlength{\\tabcolsep}{3pt}\\renewcommand{\\arraystretch}{1.25}\n\\begin{longtable}{'+Array(n).fill('p{'+w+'\\linewidth}').join('')+'}\n\\toprule\n'+rows.map((a,j)=>a.map(esc).join(' & ')+' \\\\'+(j===0?' \\midrule\\endhead':'')).join('\n')+'\n\\bottomrule\n\\end{longtable}}');continue;}
const img=s.match(/^!\[(.*?)\]\((.*?)\)$/);if(img){figures.add(img[2]);body.push('\\paperfigure{'+img[2]+'}{'+esc(img[1])+'}');continue;}
const h=s.match(/^(#+) (.*)$/);if(h){body.push(h[1].length===1?'\\title{'+esc(h[2])+'}\\author{}\\date{}\\maketitle':'\\'+(h[1].length===2?'section':'subsection')+'*{'+esc(h[2])+'}');continue;}body.push(esc(s)+'\n');}
const atlas=fs.readFileSync(path.join(src,'figure_captions_v4.md'),'utf8').split(/\r?\n/);let extra=[];for(let i=0;i<atlas.length;i++){let m=atlas[i].trim().match(/^!\[(.*?)\]\((.*?)\)$/);if(m&&!figures.has(m[2])){figures.add(m[2]);extra.push('\\clearpage\n\\paperfigure{'+m[2]+'}{'+esc(m[1])+'}\n'+esc(atlas.slice(i+1).find(x=>x.trim())||''));}}
body.push('\\clearpage\\section*{Additional figure panels}',...extra);
for(const f of figures)fs.copyFileSync(path.join(src,f),path.join(out,f));
const preamble=String.raw`% Compile with XeLaTeX twice. Keep the figures directory beside this file.
% Original verified numerical values and limitations are preserved.
\documentclass[UTF8,fontset=fandol,11pt,a4paper]{ctexart}
\usepackage[margin=22mm]{geometry}
\usepackage{graphicx,booktabs,longtable,array,amsmath,amssymb,caption}
\usepackage[unicode,hidelinks]{hyperref}
\usepackage{xurl}
\setlength{\emergencystretch}{3em}
\newcommand{\paperfigure}[2]{\begin{center}\IfFileExists{#1}{\includegraphics[width=.94\linewidth,height=.60\textheight,keepaspectratio]{#1}}{\fbox{\parbox{.88\linewidth}{Figure asset unavailable in this standalone preview: \texttt{\detokenize{#1}}. Compile the complete project to include the figure.}}}\captionof*{figure}{#2}\end{center}}
\begin{document}
`;
fs.writeFileSync(path.join(out,'main.tex'),preamble+body.join('\n\n')+'\n\\end{document}\n');
fs.writeFileSync(path.join(out,'conversion_manifest.json'),JSON.stringify({source:path.join(src,'manuscript_v4.md'),references:refs.length,figures:[...figures],origin_status:'NOT_YET_GENERATED',note:'Existing Lumerical figures preserved until Origin exports verified'},null,2));
console.log('Converted manuscript; '+refs.length+' references and '+figures.size+' figures');
