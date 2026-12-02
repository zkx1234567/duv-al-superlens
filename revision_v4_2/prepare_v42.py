from pathlib import Path
import re, json, shutil, hashlib
ROOT=Path(__file__).resolve().parent.parent
OUT=Path(__file__).resolve().parent
OLD=ROOT/'revision_v4_1'
for d in ['figures','plotting','evidence','.vscode']: (OUT/d).mkdir(exist_ok=True)
changes=[]
def change(s,a,b,where,cat):
    if a in s:
        changes.append((where,a,b,cat)); return s.replace(a,b)
    return s
for tag in ['main','supplement']:
    s=(OLD/f'{tag}_v4_1.tex').read_text(encoding='utf-8')
    s=change(s,'The Cartesian field-component subscript $z$ is distinct from the resist-depth coordinate $z$ used below.','The subscript $z$ in $H_z$ denotes the out-of-plane field component and should not be confused with the scalar resist-depth coordinate defined along $-y$.',tag,'NOTATION')
    s=change(s,'A working candidate with a 16~nm relief','A working candidate, h16, with a 16~nm relief',tag,'LANGUAGE')
    s=change(s,'This is approximately 21.0\\% greater than the best point among 13 sampled lossless homogeneous-index controls ($n=1.675$, $d_{0.3}=11.392$~nm)','The resulting $d_{0.3}$ is approximately 21.0\\% greater than that of the best sampled point among the 13 lossless homogeneous-index controls (F3, $n=1.675$, $d_{0.3}=11.392$~nm)',tag,'LANGUAGE')
    s=change(s,'This complete-structure comparison includes different exterior dielectric backgrounds and does not isolate local patterning.','Because the finite F3 and h16 models have different exterior dielectric backgrounds, this comparison is between complete structures and does not isolate the effect of local patterning.',tag,'LANGUAGE')
    s=change(s,'Its wider top CD is not intrinsically an improvement.','A larger $\\mathrm{CD}_{\\mathrm{top}}$ is not inherently preferable because the nominal target linewidth is 20~nm.',tag,'LANGUAGE')
    s=change(s,'No-Al and TE controls fail to retain the nominal TM/Al depth in the tested configurations','Neither the no-Al nor the TE control reproduces the nominal TM/Al $d_{0.3}$ in the tested configuration',tag,'LANGUAGE')
    s=change(s,'Matching-layer termination is an important, partly recoverable contribution, but the remaining mask and termination effects cannot be assigned unique causal percentages from these controls.','Matching-layer termination is an important, partly recoverable contributor. These controls do not permit the separate contributions of mask finiteness and matching-layer termination to be quantitatively isolated.',tag,'LANGUAGE')
    s=change(s,'A mask-synchronous structured SiO$_2$ matching layer increases','In the tested configuration, the mask-synchronous structured SiO$_2$ candidate h16 increases',tag,'LANGUAGE')
    s=change(s,'Curves and all feasible records are supplied in Supplement 1.','Selected curves are provided in Supplement 1; the underlying records for all feasible conditions are available upon reasonable request.',tag,'DATA_AVAILABILITY')
    s=change(s,'Supplement 1 provides the complete homogeneous-control tables, numerical settings and local stability checks, finite-pattern details, field maps, and sensitivity results.','Supplement 1 provides the full homogeneous-control tables, numerical settings and local stability checks, selected finite-pattern details, field maps, and summarized sensitivity results.',tag,'DATA_AVAILABILITY')
    s=change(s,'The underlying numerical records are retained by the authors and are available upon reasonable request.','The underlying numerical records and simulation scripts are retained by the authors and are available from the corresponding author upon reasonable request.',tag,'DATA_AVAILABILITY')
    s=change(s,'The PR bulk and buffer remain at 1 and 4~nm during the local refinements.','Additional local stability calculations were performed for F3 and neighboring sampled controls as listed in Table~\\ref{tab:stability}. The extra digits in this table and the following stability comparisons are retained to resolve numerical changes and do not imply physical accuracy. The PR bulk and buffer remain at 1 and 4~nm during the local refinements.',tag,'PRECISION')
    s=change(s,'\\texttt{EED\\_nm} is a historical field name and denotes $d_{0.3}$, not chemically developed depth.','The historical CSV field \\texttt{EED\\_nm} denotes $d_{0.3}$, not chemically developed resist depth.',tag,'NOTATION')
    old=s
    s=re.sub(r'(?<![~\s])\\cite',r'~\\cite',s)
    if s!=old: changes.append((tag,'word\\cite','word~\\cite','CITATION'))
    for a in ['Connecting segments guide the eye.','connecting segments guide the eye.','lines guide the eye.','Sample-to-sample plot segments only guide the eye.']:
        s=change(s,a,'Connecting segments are guides to the eye.',tag,'LANGUAGE')
    s=s.replace('; Connecting segments are guides to the eye.','. Connecting segments are guides to the eye.')
    for a,b in [('Depth nm','Depth (nm)'),('Center CD nm','Center CD (nm)'),('Left-edge CD nm','Left-edge CD (nm)'),('Left peak shift nm','Left peak shift (nm)'),('Left peak x nm','Left peak $x$ (nm)'),('$\\mathrm{CD}_{\\mathrm{top}}$~nm','$\\mathrm{CD}_{\\mathrm{top}}$ (nm)'),('Half-span & Ridges & Center CD & Left CD & Right CD','Half-span (nm) & Ridges & Center CD (nm) & Left CD (nm) & Right CD (nm)'),('Local step nm','Local step (nm)'),('Duration fs','Duration (fs)'),('Periodic x range nm','Periodic $x$ range (nm)'),('Finite x range nm','Finite $x$ range (nm)'),('y range nm','$y$ range (nm)'),('Maximum step nm','Maximum step (nm)'),('Al nm & C at10~nm & CD at10~nm & C at15~nm & CD at15~nm','Al (nm) & $C$ at 10~nm & CD at 10~nm (nm) & $C$ at 15~nm & CD at 15~nm (nm)'),(' & T &',' & $T$ &'),(' & T \\',' & $T$ \\'),('$\\mathrm{CD}_{\\mathrm{top}}$ & Pass','$\\mathrm{CD}_{\\mathrm{top}}$ (nm) & Pass')]:
        s=change(s,a,b,tag,'TABLE')
    # Preserve paragraph columns and width; right-align numerical columns.
    def cols(m):
        spec=m.group(1); n=[0]
        def align(q):
            n[0]+=1
            return (r'>{\raggedleft\arraybackslash}' if n[0]>1 else r'>{\raggedright\arraybackslash}')+q.group()
        return r'\begin{tabular}{'+re.sub(r'p\{\\dimexpr[^}]+\}',align,spec)+'}'
    s=re.sub(r'\\begin\{tabular\}\{([^\n]+)\}',cols,s)
    s=re.sub(r'(?<=& )NaN(?=\s*(?:&|\\\\))',r'\\multicolumn{1}{c}{NaN}',s)
    s=s.replace('[H]','[htbp]')
    s=s.replace('Figure01_structure.jpg','Figure01_structure.pdf').replace('_origin.pdf','_v42.pdf')
    s=s.replace('width=.94\\linewidth,height=.34\\textheight,keepaspectratio','width=.94\\linewidth')
    s=s.replace('width=.86\\linewidth,height=.25\\textheight,keepaspectratio','width=.86\\linewidth')
    s=s.replace('width=.86\\linewidth,height=.42\\textheight,keepaspectratio','width=.94\\linewidth')
    # S3's three panels get a compact vector composite generated from the same points.
    if tag=='supplement':
        s=re.sub(r'\\includegraphics\[[^\]]+\]\{figures/Fig07_width_tolerance_v42.pdf\}\s*\\includegraphics\[[^\]]+\]\{figures/Fig07_offset_tolerance_v42.pdf\}\s*\\includegraphics\[[^\]]+\]\{figures/Fig07_Al_tolerance_v42.pdf\}',r'\\includegraphics[width=\\linewidth]{figures/Sensitivity_three_panel.pdf}',s)
    (OUT/f'{tag}_v4_2.tex').write_text(s,encoding='utf-8')
shutil.copy2(OLD/'.vscode/settings.json',OUT/'.vscode/settings.json')
# Opening this workspace makes the copied recipe effective even if the parent was previously open.
(OUT/'v4_2.code-workspace').write_text(json.dumps({'folders':[{'path':'.'}],'settings':json.loads((OUT/'.vscode/settings.json').read_text(encoding='utf-8-sig'))},indent=2),encoding='utf-8')
policy='All LaTeX compilation, rendering, preview, bibliography processing, and final PDF verification must be performed through VSCode with LaTeX Workshop using the XeLaTeX/latexmk recipe. Direct terminal compilation and online LaTeX services are prohibited. Terminal use is allowed only for non-compilation tasks such as file operations, cache cleanup, diagnostics, and figure generation. If VSCode compilation is unavailable, stop and ask the user rather than substituting another renderer.'
ag=(ROOT/'AGENTS.md').read_text(); ag=re.sub(r'All LaTeX compilation[^\n]+',lambda m:policy,ag); (ROOT/'AGENTS.md').write_text(ag,encoding='utf-8')
for name in ['Fig03a_homogeneous_field.jpg','Fig03b_patterned_field.jpg']: shutil.copy2(OLD/'figures'/name,OUT/'figures'/name)
for name in ['crossref_metadata.json','polarization_saved_models.txt']: shutil.copy2(OLD/'evidence'/name,OUT/'evidence'/name)
(OUT/'evidence/editorial_changes.json').write_text(json.dumps(changes,ensure_ascii=False,indent=2),encoding='utf-8')
(OUT/'evidence/input_hashes.json').write_text(json.dumps({str(p.relative_to(ROOT)):hashlib.sha256(p.read_bytes()).hexdigest() for p in [OLD/'main_v4_1.tex',OLD/'supplement_v4_1.tex',OLD/'main_v4_1.pdf',OLD/'origin/replot_final.ogs']},indent=2))
print('Sources prepared; no LaTeX compiler or FDTD solver invoked.')
