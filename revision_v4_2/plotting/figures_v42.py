"""Replot only: numeric arrays read verbatim from the retained Origin script."""
import sys
sys.path.insert(0,r'E:\codex\python_plot_deps')
from pathlib import Path
import re,json,hashlib,subprocess
import numpy as np
import matplotlib as mpl
mpl.use('Agg')
mpl.rcParams.update({'pdf.fonttype':42,'ps.fonttype':42,'font.family':'DejaVu Sans','mathtext.fontset':'stix','font.size':10,'axes.labelsize':10,'xtick.labelsize':9,'ytick.labelsize':9,'legend.fontsize':9,'axes.spines.top':False,'axes.spines.right':False})
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle
OUT=Path(__file__).resolve().parents[1]; ROOT=OUT.parent; FIG=OUT/'figures'
SRC=ROOT/'revision_v4_1/origin/replot_final.ogs'
script=SRC.read_text(encoding='utf-8')
specs=[]
def label(t):
    t=t.replace(r'\g(D)x\-(peak)',r'$\Delta x_{\mathrm{peak}}$')
    t=re.sub(r'd\\-\(([^)]+)\)',lambda m:'$d_{'+m[1]+'}$',t)
    return t.replace(r'SiO\-(2)',r'SiO$_2$').replace('PR depth','Resist depth').replace('Left edge shared-threshold CD','Left-edge CD')
for block in script.split('newbook ')[1:]:
    name=re.search(r'filename:="([^"]+)"',block)[1].replace('_origin','')
    cols={int(k):[float(x) for x in a.split(',')] for k,a in re.findall(r'col\((\d+)\)=\{([^}]+)\}',block)}
    # Preserve the Origin coordinate-to-displacement transformation, not just arrays.
    for dest,src,offset in re.findall(r'col\((\d+)\)=col\((\d+)\)\+([\d.]+);',block):
        cols[int(dest)]=[x+float(offset) for x in cols[int(src)]]
    names={int(k):label(v) for k,v in re.findall(r'wks.col(\d+).lname\$="([^"]+)"',block)}
    specs.append(dict(name=name,cols=cols,names=names,x=label(re.search(r'label -xb ([^;]+);',block)[1]),y=label(re.search(r'label -yl ([^;]+);',block)[1])))
colors=['#222222','#c44e00','#176ab5','#7a4a91']; markers=['o','s','^','D']; styles=['-','--','-.',':']
panels={'P01_uniform_depth':'a','P02_transmission':'b','P03_edge_width':'a','P04_edge_peak':'b','Fig07_width_tolerance':'a','Fig07_offset_tolerance':'b','Fig07_Al_tolerance':'c','Fig05_offset_contrast':'a','Fig06_Al_contrast':'b'}
def draw(ax,s):
    x=s['cols'][1]; name=s['name']
    for i,k in enumerate(sorted(s['cols'])[1:]):
        ref=(name=='P01_uniform_depth' and i>=3) or (name=='P02_transmission' and i>=1) or (name=='P04_edge_peak' and i==3)
        col=colors[i%3] if name=='P01_uniform_depth' else colors[i%4]
        ax.plot(x,s['cols'][k],color=col,linestyle=':' if ref else styles[i%4],marker=None if ref else markers[i%4],markersize=4.5,markerfacecolor='white',linewidth=1.3,label=s['names'][k])
    ax.set(xlabel=s['x'],ylabel=s['y']); ax.grid(axis='y',alpha=.18)
    # Legend outside axes: no data occlusion. Distinct markers/line styles survive grayscale.
    ax.legend(loc='lower center',bbox_to_anchor=(.5,1.02),ncol=3 if len(s['names'])>3 else len(s['names']),frameon=False,columnspacing=1.2,handlelength=2.3)
    if name in panels: ax.text(.015,1.07,'('+panels[name]+')',transform=ax.transAxes,fontweight='bold',fontsize=12)
    if name=='P01_uniform_depth': ax.set_ylim(0,14.5)
    if name=='P04_edge_peak': ax.set_ylim(-.2,3.4)
    if name=='P03_edge_width': ax.set_ylim(8,23)
    if name.startswith('P03') or name.startswith('P04'): ax.set_xticks([180,260,340,420])
    if name=='Fig04_center_edge_CD': ax.set_xticks([.5,5,10])
def save(fig,name):
    fig.savefig(FIG/(name+'.pdf'))
    fig.savefig(FIG/(name+'.png'),dpi=180)
    plt.close(fig)
for s in specs:
    fig,ax=plt.subplots(figsize=(6.2,2.9));fig.subplots_adjust(left=.16,right=.98,bottom=.22,top=.73)
    draw(ax,s);save(fig,s['name']+'_v42')
# Three sensitivity panels compactly stacked; text remains vector.
fig,axes=plt.subplots(3,1,figsize=(6.2,7.2));fig.subplots_adjust(left=.16,right=.98,bottom=.08,top=.91,hspace=.85)
for ax,s in zip(axes,[s for s in specs if s['name'].startswith('Fig07')]):draw(ax,s)
save(fig,'Sensitivity_three_panel')
# Redraw the existing geometry schematic as vector primitives. Geometry values unchanged.
fig=plt.figure(figsize=(7.3,6.4))
ax=fig.add_axes([0,0,1,1]);ax.set_xlim(0,100);ax.set_ylim(0,100);ax.axis('off')
def text(x,y,t,size=10,**kw):ax.text(x,y,t,fontsize=size,va='center',**kw)
def rect(x,y,w,h,c):ax.add_patch(Rectangle((x,y),w,h,facecolor=c,edgecolor='#38434c',lw=.65))
def line(x,y,X,Y,c='#38434c',ls='-'):ax.plot([x,X],[y,Y],color=c,ls=ls,lw=.9)
blue='#176ab5';red='#a32335';si='#a5d8e8';al='#b7bfc8';pr='#f4d6a0';cr='#747f8b'
text(3,96,'(a) Periodic unit cell',12,fontweight='bold');text(52,96,'(b) Finite nine-line',12,fontweight='bold')
text(3,91,'193 nm TM; propagation along −y')
text(52,91,'Fixed mask; variable half-span L')
for X in [5,32]:line(X,48,X,86,'#777','--')
line(5,84,32,84,blue,'--');text(3,88,'Source: y = 140 nm')
rect(5,72,6.75,9,cr);rect(25.25,72,6.75,9,cr)
text(18.5,77,'20 nm',ha='center');text(34,76,'Cr\n40 nm')
rect(9.725,63,17.55,9,si);text(18.5,68,'SiO$_2$',ha='center');text(34,68,'Relief\n16 nm')
rect(5,61,27,2,si);rect(5,58,27,3,al);rect(5,48,27,10,pr)
text(18.5,53,'PR 60 nm',ha='center');text(34,61,'Residual\n1 nm');text(34,56,'Al 8 nm')
line(4,61.5,33,61.5,red,'--');line(4,57.5,33,57.5,red,'--')
text(3,43,'Pitch: 40 nm; ridge width: 26 nm')
text(3,38,'Pre-Al: y = 8.125 nm',color=red)
text(3,34,'Post-Al: y = −0.125 nm',color=red)
text(3,29,'Resist depth z = −y')
text(3,25,'Periodic x; PML along y')
# Finite geometry mapped over ±600 nm.
X=lambda x:75+x*0.035
rect(X(-600),48,42,38,'white')
rect(X(-600),72,42,7,cr)
for j in range(-4,5):rect(X(j*40-10),72,.7,7,'white')
rect(X(-600),63,42,9,si);rect(X(-180),64.2,12.6,7.8,'white')
for j in range(-4,5):rect(X(j*40-13),64.2,.91,7.8,si)
rect(X(-600),60,42,3,al);rect(X(-600),50,42,10,pr)
text(75,55,'PR 60 nm',ha='center');text(59,67,'SiO$_2$',size=9);text(89,67,'SiO$_2$',size=9)
for p,q,r,s in [(X(-500),82,X(500),82),(X(-500),49,X(500),49),(X(-500),49,X(-500),82),(X(500),49,X(500),82)]:line(p,q,r,s,blue,'--')
text(75,84,'TFSF',color=blue,ha='center')
line(X(-170),79,X(-170),80.5);line(X(170),79,X(170),80.5)
text(52,43,'Aperture centers: −160 … 160 nm')
text(52,38,'Outer aperture edges: ±170 nm')
text(52,34,'Patterned region: x = ±L')
text(52,29,'L = 180, 260, 340, 420 nm')
text(52,25,'Exterior matching layer: SiO$_2$')
text(3,19,'Domain: x = ±600 nm (finite); y = −230 … 235 nm')
text(3,15,'TFSF: x = ±500 nm; y = −105 … 140 nm')
text(3,11,'Al top y = 8 nm; PR top y = 0; mask y = 25 … 65 nm')
text(3,7,'SiO$_2$ baseline / F3: uniform 17 nm upper layer replaces the relief.')
text(3,3,'Schematic only; vertical dimensions are not to scale.')
save(fig,'Figure01_structure')
(OUT/'evidence/plot_data.json').write_text(json.dumps(specs,indent=2),encoding='utf-8')
diag=[]
for p in sorted(FIG.glob('*.pdf')):
    result=subprocess.run([r'D:\texlive\2026\bin\windows\pdffonts.exe',str(p)],capture_output=True,text=True)
    diag.append('## '+p.name+'\n'+result.stdout+result.stderr)
    if result.returncode or 'Type 3' in result.stdout or re.search(r'\sno\s+(?:yes|no)\s+(?:yes|no)\s+\d+\s+\d+\s*$',result.stdout,re.M):raise RuntimeError('Font preflight failed: '+p.name)
(OUT/'evidence/figure_pdffonts.txt').write_text('\n'.join(diag),encoding='utf-8')
print('12 plots + composite + schematic generated. All figure PDF fonts embedded; no Type 3. No LaTeX compilation.')
