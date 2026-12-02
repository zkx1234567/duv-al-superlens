const fs=require('fs'),path=require('path');const d=__dirname;
const master=fs.readFileSync(path.join(d,'master_v41/main.tex'),'utf8');
const R=String.raw;
const pre=R`\documentclass[10pt,a4paper]{article}
\usepackage[margin=22mm]{geometry}
\usepackage{fontspec}
\setmainfont{TeX Gyre Termes}
\usepackage{graphicx,booktabs,longtable,array,amsmath,amssymb,caption,placeins}
\usepackage[unicode,hidelinks]{hyperref}
\usepackage{xurl}
\setlength{\emergencystretch}{2em}
\setlength{\parskip}{3pt}
\captionsetup{font=small,labelfont=bf}
\newcommand{\sio}{SiO$_2$}
\newcommand{\nan}{NaN}
\newcommand{\fig}[3]{\begin{figure}[!htbp]\centering\includegraphics[width=.86\linewidth,height=.42\textheight,keepaspectratio]{figures/#1}\caption{#2}\label{#3}\end{figure}}
\begin{document}
`;
function tableFrom(heading,index=0){const start=master.indexOf(heading);if(start<0)throw Error(heading);const tail=master.slice(start);const all=[...tail.matchAll(/\{\\small[\s\S]*?\\end\{longtable\}\}/g)];return all[index][0]}
function tr(s){const pairs=[['结构','Structure'],['均匀','Uniform '],['材料','Material'],['指标','Metric'],['基线','baseline'],['深度','Depth'],['中心','Center '],['左边','Left-edge '],['左峰偏移','Left peak shift'],['左峰','Left peak '],['局部步长','Local step'],['时长','Duration'],['模型','Model'],['半跨度','Half-span'],['ridge数','Ridges'],['左CD','Left CD'],['右CD','Right CD'],['左峰比','Left peak ratio'],['通过','Pass'],['对象','Region'],['周期x范围','Periodic x range'],['有限x范围','Finite x range'],['y范围','y range'],['最大步长','Maximum step'],['名义','Nominal '],['每个边缘','Each edge '],['每个开口边缘','Each aperture edge '],['至',' to ']]; for(const [a,b]of pairs)s=s.split(a).join(b);return s;}
function tab(body,caption,label){return R`\begin{table}[!htbp]\centering\caption{`+caption+R`}\label{`+label+R`}`+'\n'+body.replace(/\\begin\{longtable\}/,'\\begin{tabular}').replace(/\\end\{longtable\}/,'\\end{tabular}').replace('\\endhead','')+'\n'+R`\end{table}`+'\n';}
const mats=tr(tableFrom('\\subsection*{2.2'));
const metrics=tr(tableFrom('\\subsection*{3.2',1));
const finite=tr(tableFrom('\\subsection*{3.4'));
const termination=tr(tableFrom('\\subsection*{3.6'));
let main=pre+R`\title{Contrast-depth persistence and edge-uniformity trade-offs in a 193 nm aluminum superlens with a structured dielectric matching layer}
\author{}\date{}\maketitle
\begin{abstract}
We investigate a dielectric matching layer patterned synchronously with a 20 nm half-pitch mask in a 193 nm aluminum superlens using two-dimensional finite-difference time-domain simulations. A working candidate with a 16 nm relief and a 1 nm residual SiO$_2$ layer increases the predefined $C\geq0.3$ contrast-decay depth from 9.677 nm for the homogeneous SiO$_2$ baseline to 13.786 nm. This is approximately 21.0\% greater than the best point among 13 sampled lossless homogeneous-index controls, but total transmission decreases from 0.19317 to 0.13694 relative to that control. In a finite nine-line comparison, the structured candidate retains higher central contrast at a 10 nm depth (0.568 versus 0.374), while its shallow-edge linewidth and peak alignment are less favorable. This complete-structure comparison includes different exterior dielectric backgrounds and does not isolate local patterning. With the mask fixed, increasing the matching-layer half-span from 180 to 420 nm partially restores the shallow left-edge linewidth from 10.007 to 14.767 nm without restoring peak alignment. The results identify a trade-off between contrast-depth persistence and finite-pattern uniformity and a recoverable contribution from matching-layer termination. The reported depths and linewidths are optical metrics, not chemically calibrated developed-resist dimensions.
\end{abstract}
\noindent\textbf{Keywords:} near-field lithography; aluminum superlens; dielectric matching layer; finite patterns; contrast decay.

\section{Introduction}
Metal superlenses modify the transmission of evanescent spatial-frequency components that carry subwavelength detail\cite{ref1}. Aluminum superlens structures operating at 193 nm, including dielectric index matching, 20 nm half-pitch periodic objects, double slits, and assist features, have already been demonstrated numerically\cite{ref2,ref3}. Matching-layer design and spatial-frequency transmission control are therefore established concepts. Designing close to a long-range-mode cutoff can balance amplification and transfer-function flatness\cite{ref4}, and double-metal-layer designs have been analyzed through waveguide modes and multiple reflections\cite{ref5}.

Periodic cells and isolated ideal objects provide useful local comparisons but do not establish the center-to-edge behavior of a finite multiline pattern. Previous studies have considered mask errors and finite periodic patterns\cite{ref6}, coupled optical and resist models for mask correction\cite{ref7}, and transfer-function optimization for compatibility with different patterns\cite{ref8}. Here we address the narrower question of how a matching layer patterned with the mask changes contrast persistence and how its termination affects finite-pattern imaging when the mask remains fixed.

We compare a structured SiO$_2$ layer with both its original homogeneous SiO$_2$ baseline and a predefined family of lossless homogeneous-index controls. A finite nine-line control then tests whether the periodic advantage extends to the pattern center and edges. Finally, matching-layer extension separates a controllable termination contribution from the fixed mask geometry. The contribution is this combination of controlled comparisons and quantified limitations, rather than a claim of universally superior matching layers or a new superlens principle.

\section{Methods}
\subsection{Geometry and materials}
All core calculations use normal-incidence TM illumination at 193 nm. The two-dimensional solver plane is $x/y$; apertures are arranged along $x$, and resist depth $z$ increases along $-y$. The Cr mask is 40 nm thick, with 20 nm openings and a 40 nm pitch. An 8 nm Al film directly contacts a 60 nm photoresist layer. The upper dielectric layer is 17 nm thick. The structured candidate, denoted h16, has 16 nm relief, a 1 nm residual SiO$_2$ layer, and 26 nm ridges (fill fraction 0.65) aligned with the mask; grooves contain air. Candidate h17 removes the full 17 nm groove depth. The homogeneous F3 control replaces the entire upper layer with a lossless medium of refractive index 1.675.

The finite mask contains nine openings centered from $-160$ to $160$ nm. Its outer aperture edges are at $\pm170$ nm. The nominal patterned matching layer extends to $\pm180$ nm, leaving only 10 nm between its termination and the outer aperture edge; homogeneous SiO$_2$ remains outside it. Mask termination and matching-layer termination are distinct boundaries (Fig.~\ref{fig:geometry}).

\fig{Figure01_structure.jpg}{Geometry and simulation definitions. Periodic cell (left) and finite nine-line structure (right); vertical dimensions are schematic. Red dashed lines indicate pre-/post-Al monitors and blue lines indicate the source or TFSF boundary. Changing the matching-layer half-span $L$ leaves the nine mask openings fixed. The SiO$_2$ baseline and F3 have homogeneous 17 nm upper layers.}{fig:geometry}
`+tab(mats,'Single-wavelength model inputs; positive $k$ denotes loss in $n+ik$.','tab:materials')+R`
The AZ AX2110P optical constants agree with the 193 nm values reported by Abdallah et al.\cite{ref9}. This material designation does not imply that its development chemistry has been modeled. The SiO$_2$ index corresponds to fused silica at 193.39 nm and 20 $^\circ$C\cite{ref10}; using it at 193 nm and setting $k=0$ are modeling approximations. The Al and Cr optical constants, $0.115+2.24i$ and $0.842+1.647i$, respectively, are treated as fixed material assumptions. Identical values appear in publicly available 193 nm lithography design data\cite{ref11}, but their original thin-film measurement provenance was not independently established here. These single-wavelength inputs are not a dispersion dataset for broadband calculations.

\subsection{Solver and numerical checks}
Calculations use Ansys Lumerical 2025 R1 (FDTD Solver 8.33.3999, Windows 64 bit). Periodic cells have periodic $x$ boundaries and PML boundaries along propagation, with $x=\pm20$ nm and $y=-230$ to $235$ nm. Finite models use a total-field/scattered-field (TFSF) source and lateral PML, with nominal $x=\pm600$ nm; the TFSF spans $x=\pm500$ nm and $y=-105$ to $140$ nm. The reference stack is laterally uniform where the TFSF sidewalls intersect it. F3 changes this exterior stack, whereas h16 retains exterior SiO$_2$; their finite comparison therefore concerns complete structures. The periodic power-flux definition of transmission is not applied to finite TFSF data.

The nominal simulation time is 50 fs, with automatic early shutoff disabled, a stability factor of 0.99, conformal variant 0, and eight-layer standard stretched-coordinate PML. Source amplitude is fixed at 1, with one frequency-monitor point at 193 nm. The nominal finest local mesh is locked to $1/14$ nm; this is not the spacing throughout the domain. The PR bulk and buffer retain 1 and 4 nm steps, respectively. Monitor positions and mesh regions are provided in Supplement 1.

The largest observed h16/h17 depth change over the tested local refinements is 0.069347 nm, exceeding their finest-grid separation of 0.015800 nm. Accordingly, h16 is a working candidate rather than a uniquely resolved optimum. For F3, local steps of $1/12$, $1/14$, and $1/16$ nm give $C\geq0.3$ depths within 11.382087--11.406849 nm. Results at 50 and 100 fs are 11.392215012 and 11.392215570 nm. The ordering F3 $>$ U6 $>$ F2 under this depth criterion persists on the second grid. These are local mesh and time-stability checks, not a full-domain convergence proof. Finite F3 has only the nominal $1/14$ nm local mesh and 50 fs calculation. Existing finite h16 checks include 50/100 fs and a simultaneous domain/TFSF expansion; the latter is one coupled boundary test.

\subsection{Metrics and control protocol}
Let $I=|E|^2/|E_{\mathrm{inc}}|^2$, with the same incident amplitude in compared models. For an aperture centered at $x_j$ and pitch $p=40$ nm, define
\begin{align}
 I_b(x_j,z)&=I(x_j,z),\\
 I_d(x_j,z)&=\tfrac12[I(x_j-p/2,z)+I(x_j+p/2,z)],\\
 C(x_j,z)&=\frac{I_b-I_d}{I_b+I_d}.
\end{align}
Negative contrast is retained. The contrast-decay depth $d_c$ is the first downward crossing of $C=c$ along the contiguous interval starting at the first sample strictly inside the resist, using linear interpolation. It is zero if that first sample fails the threshold; later recovery is not substituted. We use $c=0.3$ as the predefined primary criterion and also report $1/3$, 0.4, and 0.5. The first interior sample is approximately 0.142857 nm in the finest core models. In contrast, $C_{\mathrm{top}}$ is interpolated at 0.5 nm, and $\overline C_{20}$ is the trapezoidal depth average from 0.5 to 20 nm.

Periodic optical linewidth (CD) uses half the maximum intensity within the unit cell. For finite patterns, all nine lines share half the central aperture's peak intensity at the same depth within that structure. A bounded interval containing the aperture center is sought within $x_j\pm20$ nm. This is a shared spatial threshold, not a common absolute exposure dose across structures. Invalid intervals are retained as NaN; they may reflect a center below threshold, a missing crossing, shifted or merged peaks, or other extraction failures. A local half-peak linewidth is diagnostic and does not replace the shared-threshold metric. The edge peak displacement is $\Delta x_{\mathrm{peak}}=x_{\mathrm{peak}}-x_{\mathrm{mask}}$.

The homogeneous-index family keeps the 17 nm layer thickness and other settings fixed and uses $k=0$. A coarse scan from 1.2 to 1.8 in steps of 0.1 is followed by one refinement within $\pm0.1$ of the largest successful $d_{0.3}$ point, in steps of 0.025, reusing existing points. This gives 13 distinct new controls. Performance-screen failures remain in the dataset. Best sampled' refers to this criterion and family, not continuous or joint optimization of index, thickness, absorption, and wavelength.

For termination controls, the matching-layer half-span is 180, 260, 340, or 420 nm (9, 13, 17, or 21 ridges), with the nine mask openings fixed. The matching mesh follows the layer extent while retaining the resolution strategy. Probes at 0.5, 5, 10, 15, 20, and 30 nm yield 216 case/depth/line records. Sample-to-sample plot segments only guide the eye. No statistical significance is inferred from these deterministic samples.
\FloatBarrier

\section{Results}
\subsection{Periodic depth advantage and transmission cost}
The SiO$_2$ baseline and h16 have $d_{0.3}=9.676764$ and 13.785648 nm, respectively, a 42.5\% increase. Candidate h17 gives 13.801448 nm, only 0.015800 nm above h16, which is unresolved relative to the observed refinement changes. Among the homogeneous controls, F3 ($n=1.675$) has the largest sampled $d_{0.3}$ of 11.392215 nm; h16 exceeds it by approximately 21.0\% (Table~\ref{tab:periodic} and Fig.~\ref{fig:periodic}). All sampled values, including zero-depth and screening-failure cases, are retained in Supplement 1.
`+tab(metrics.replaceAll('Depth',' depth'),'Periodic comparison. Top-plane metrics are evaluated at 0.5 nm; depths and CDs are in nm. The h16 ridge index is 1.5607, not an effective homogeneous index.','tab:periodic')+R`
\begin{figure}[!htbp]\centering
\includegraphics[width=.49\linewidth]{figures/P01_uniform_depth_origin.pdf}\hfill
\includegraphics[width=.49\linewidth]{figures/P02_transmission_origin.pdf}
\caption{Homogeneous-index controls: (a) threshold-dependent contrast-decay depths and (b) total periodic transmission. Markers are computed controls; dotted lines are fixed h16 references (and the SiO$_2$ transmission reference in b), not changes to the h16 ridge index. Connecting segments guide the eye.}\label{fig:periodic}
\end{figure}

The advantage is metric-specific. F3 does not maximize $C_{\mathrm{top}}$, which is slightly higher for F2 ($n=1.65$), and the sampled optimum also depends on the contrast threshold. Relative to F3, h16 has lower total transmission (0.136939 versus 0.193172) and lower top-plane contrast, despite greater depth persistence. Its wider top CD is not intrinsically an improvement. The comparison therefore shows a trade-off rather than uniform performance enhancement.

At the pre-Al monitor, changing from homogeneous SiO$_2$ to h16 reduces $|E_{x,0}|$ from 0.44210 to 0.39115 and increases $|E_{x,+1}|$ from 0.17961 to 0.22858. Their amplitude ratio increases from 0.40626 to 0.58439. However, the corresponding monitor-to-monitor $H_1$ amplitudes are nearly identical (1.112918779 and 1.112919192). These results are consistent with excitation-dependent spatial-spectrum redistribution, but do not establish an increased intrinsic high-wavevector transfer gain of Al. The monitor ratio is not a de-embedded, source-independent transfer function. No-Al and TE controls fail to retain the nominal TM/Al depth in the tested configurations; this dependence does not uniquely identify a surface-plasmon-polariton mechanism.
\FloatBarrier

\subsection{Finite patterns: deeper central contrast and shallow-edge penalties}
At 10 nm depth, h16 has central contrast 0.567694, compared with 0.373669 for F3 and 0.278225 for the SiO$_2$ baseline (Table~\ref{tab:finite}, Fig.~\ref{fig:finite}). Its central CD of 24.794 nm is closer to the 20 nm target than F3's 32.157 nm, although neither retains the target linewidth. At 0.5 nm, the comparison reverses for several metrics: F3 has higher central contrast, a left-edge CD closer to 20 nm (12.635 versus 10.007 nm), and smaller peak displacement (+1.571 versus +2.929 nm). At 15 nm, both have central contrast below 0.3 and invalid central CDs.
`+tab(finite,'Finite nine-line comparison. All CDs and left-edge peak displacements are in nm; the left mask center is $-160$ nm. The same depth-specific central threshold is shared within each structure. NaN denotes no valid bounded interval.','tab:finite')+R`
\fig{Finite_F3_comparison_origin.pdf}{Central contrast for the SiO$_2$ baseline, F3, and h16 in the finite nine-line geometry. Markers are probes at 0.5, 5, 10, 15, 20, and 30 nm; connecting segments guide the eye. This complete-structure comparison includes different exterior matching-layer backgrounds.}{fig:finite}

The finite central $d_{0.3}$ values are 11.382421 nm for F3 and 14.026879 nm for h16; these are distinct from the periodic series. Because F3 changes the entire upper-layer background through the TFSF sidewalls, the comparison does not isolate local patterning from background effects. The absence of a separate finite-F3 convergence series is an additional limitation.

In nominal h16, the central CD at 0.5 nm is 21.441 nm, whereas the two edge CDs are approximately 10.006875 and 10.006766 nm. The left-edge peak is only 0.573712 of the central peak. Its local half-peak width is approximately 22.158 nm, showing that a peak remains even when the common threshold gives a narrow interval. Renormalizing each edge separately would change the imaging criterion and obscure this nonuniformity. Common-scale SiO$_2$/h16 field maps and the h16 center/edge CD curves are provided in Supplement 1; the quantitative three-structure comparison is given here.
\FloatBarrier

\subsection{Recoverable termination contribution}
Extending the matching-layer half-span while preserving the nine mask openings partially restores the shallow-edge linewidth (Fig.~\ref{fig:termination}). At 0.5 nm, the left-edge CD increases from 10.007 to 14.767 nm and its peak/center ratio from 0.574 to 0.668, while the central CD remains near 21.4 nm (Table~\ref{tab:termination}). Increasing the half-span from 340 to 420 nm adds only about 0.046 nm to the edge CD, compared with 4.576 nm from 180 to 260 nm. This indicates diminishing recovery over the tested range, not a determined infinite-span limit.
`+tab(termination,'Termination control at 0.5 nm resist depth. Half-spans and CDs are in nm. The mask always contains nine openings; only the matching-layer extent changes. The final column is the left-edge/central peak ratio.','tab:termination')+R`
\begin{figure}[!htbp]\centering
\includegraphics[width=.49\linewidth]{figures/P03_edge_width_origin.pdf}\hfill
\includegraphics[width=.49\linewidth]{figures/P04_edge_peak_origin.pdf}
\caption{Matching-layer termination controls: (a) left-edge shared-threshold linewidth and (b) left-edge peak displacement from the mask center at $-160$ nm. Markers are computed half-spans; the zero line in b indicates alignment. Connecting segments guide the eye.}\label{fig:termination}
\end{figure}

The 0.5 nm peak remains near $-157.071$ nm rather than returning to the mask center. At 5 and 10 nm, extension moves it further into the pattern. Central metrics vary slightly, and deeper edge metrics are not all monotonic. Thus linewidth recovery does not imply peak realignment or removal of absolute-intensity nonuniformity. Matching-layer termination is an important, partly recoverable contribution, but the remaining mask and termination effects cannot be assigned unique causal percentages from these controls.

\subsection{Sensitivity limits}
Of 26 periodic single-parameter cases, 24 are geometrically feasible and solved; 22 pass the predefined performance screening, while the two $\pm5$ nm offsets fail. Two etch-depth settings are infeasible because the etch exceeds the layer thickness. These samples do not cover combined errors, roughness, or a probabilistic manufacturing window. Curves and all feasible records are supplied in Supplement 1.

Finite $\pm2$ nm ridge offsets reduce the 10 nm central contrast from approximately 0.56769 to 0.53149. A shallow edge can lose the bounded CD interval containing the mask center while retaining a displaced local peak; periodic screening therefore does not establish finite-edge robustness. For finite h16 with 7 nm Al, the central contrast at 15 nm is 0.335887 but the CD is approximately 37.079 nm. With 9 nm Al, the 10 nm contrast is 0.274853 and the central CD is invalid. Passing a contrast threshold alone is insufficient to establish acceptable imaging, and these thickness cases have no matched homogeneous-layer controls at the same thicknesses.
\FloatBarrier

\section{Discussion}
Within the fixed 17 nm upper-layer family, h16 retains a periodic contrast-depth advantage over the sampled homogeneous-index controls. This reduces the possibility that the comparison is explained solely by an unfavorable original SiO$_2$ index, but it does not establish optimality across all homogeneous-layer thicknesses or material losses. Greater contrast persistence accompanies lower total transmission. The measured harmonic changes are compatible with altered excitation and interference, yet do not independently resolve intrinsic plasmonic transfer enhancement or a unique mode mechanism.

The finite F3 control exposes a second trade-off: deeper central contrast persistence coexists with less favorable shallow-edge linewidth and alignment. Matching-layer extension recovers some linewidth without recovering alignment, so a periodic metric alone is insufficient for finite-pattern design. Unlike changing the mask, the termination control holds the nine openings fixed; nevertheless, residual effects and the exterior-background difference in F3 preclude a claim that local patterning alone causes all observed changes. The conclusion concerns one finite pattern, not general compatibility with arbitrary layouts\cite{ref6,ref8}.

All quantities remain optical proxies. The model excludes photoacid generation, diffusion, post-exposure bake, and development kinetics. Coupled optical/resist studies show why aerial-image improvement alone is insufficient to establish fabricated dimensions\cite{ref7}. Under the retained common absorbed-power-density criterion, the last-valid/next-invalid samples are 5/6 nm for the baseline and 6/7 nm for h16 at half the reference level; at 0.3 times that level both are 11/12 nm. These results differ from $d_{0.3}$ and do not support interpreting 13.786 nm as a developed-resist depth. Supplement 1 records the threshold definition and numerical settings needed to reproduce these distinctions.

\section{Conclusion}
A mask-synchronous structured SiO$_2$ matching layer increases the predefined periodic contrast-decay depth relative to the original SiO$_2$ baseline and the sampled lossless homogeneous-index family, at the cost of lower total transmission. In finite nine-line imaging, h16 retains higher central contrast at 10 nm than F3 but has less favorable shallow-edge linewidth and peak alignment. Extending the matching layer partially recovers edge linewidth without eliminating nonuniformity. The resulting design trade-off is bounded by the tested two-dimensional geometry, fixed material assumptions, local numerical checks, and optical rather than chemically calibrated metrics.

\section*{Data availability}
The numerical data and simulation scripts supporting the findings of this study are available from the corresponding author upon reasonable request.
\section*{Supplemental document}
Supplement 1 provides the complete homogeneous-control tables, numerical settings and local stability checks, finite-pattern details, field maps, and sensitivity results.
\FloatBarrier
`;
let bib=master.match(/\\begin\{thebibliography\}[\s\S]*?\\end\{thebibliography\}/)[0];
bib=bib.replace('LiBin Zhang','Libin Zhang').replace('193nm Superlens imaging structure for 20nm lithography node','193nm Superlens imaging structure for 20nm lithography node');
bib=bib.replace('\\end{thebibliography}',R`\bibitem{ref11} F. Schellenberg and K. Bennett, Nanolithography system,' US Patent Application US20070125969A1, Table I (2007). \url{https://patents.google.com/patent/US20070125969A1/en}
\end{thebibliography}`);
main+=bib+'\n\\end{document}\n';
fs.writeFileSync(path.join(d,'main.tex'),main);
// Supplement tables preserve the master numbers verbatim; labels are translated only.
const suppTable=n=>tr(tableFrom('\\subsection*{S'+n+' '));
let sup=pre+R`\renewcommand{\thetable}{S\arabic{table}}
\renewcommand{\thefigure}{S\arabic{figure}}
\title{Supplement 1: Contrast-depth persistence and edge-uniformity trade-offs in a 193 nm aluminum superlens with a structured dielectric matching layer}
\author{}\date{}\maketitle
\section{Complete homogeneous-control data}
The refractive index column denotes only the homogeneous upper-layer index. The h16 ridge index is 1.5607 and its homogeneous-index entry is not applicable. All 13 new homogeneous controls completed successfully; screening failures remain in the tables. The control family is discrete and does not establish a continuous optimum. The historical CSV field \texttt{EED\_nm} denotes the optical $C\geq0.3$ contrast-decay depth, not a developed-resist depth.
`+tab(suppTable(1),'All sampled homogeneous controls and reused references. Contrast-decay depths are in nm.','tab:all-depths')+tab(suppTable(2),'Top-plane metrics at 0.5 nm, transmission, and screening flags. CDs are in nm; mean contrast is averaged from 0.5 to 20 nm. NaN is not zero.','tab:all-metrics')+R`
\FloatBarrier
\section{Numerical settings and stability}
The periodic source is at $y=140$ nm, with reflection/transmission monitors at $y=110/-105$ nm. Pre-/post-Al monitors lie at $y=8.125/-0.125$ nm; the latter is inside the resist. The PR field-monitor request spans $y=-59.875$ to $-0.125$ nm and $x=\pm20$ nm (periodic) or $\pm400$ nm (finite). Extraction uses saved mesh coordinates, not requested positions. Pre-Al fields have already interacted with the mask and matching layer. The h17 pre-Al monitor may intersect a different material environment from that of h16 and is not assumed equivalent.

The minimum mesh limits are 0.0375 nm (periodic) and $1/28$ nm (finite); these limits are not the spacing of all cells. The matching override expands with the patterned region. Full saved settings accompany the data.
`+tab(suppTable(3),'Nominal local mesh overrides. Coordinate ranges and maximum steps are in nm.','tab:mesh')+tab(suppTable(4),'F3 local mesh/time checks and second-grid F2/U6 controls. Transmission is a periodic flux ratio.','tab:stability')+R`
The PR bulk and buffer remain at 1 and 4 nm during the local refinements. F3 spans 11.382087--11.406849 nm in $d_{0.3}$ from local steps $1/16$ to $1/12$ nm. Its 50/100 fs values are 11.392215012 and 11.392215570 nm. Tested principal-interface/actual-grid coordinate differences are below $10^{-12}$ nm. The $d_{0.3}$ ordering remains F3, U6, F2 on the second grid, whereas F2 slightly exceeds F3 under $d_{0.5}$. This supports local stability without proving full-domain convergence or continuous-index optimality. Finite F3 has no separate mesh/time series.

The 13 homogeneous-control FSP files were checked for materials, source settings, observation grids, and threshold depths. The T2/T4 observation coordinates equal T0; T6 differs laterally by at most approximately $3.10\times10^{-12}$ nm and has identical vertical coordinates. The P0 stage added 16 solved models (13 homogeneous controls and three termination extensions); the v4 evidence stage added six (five periodic stability checks and finite F3). Saved model identifiers and completion audits distinguish these stages. Energy closure is diagnostic: absorption inferred from flux differences is not independent volume-absorption validation.
\FloatBarrier
\section{Finite-pattern metrics and field maps}
Each structure shares half its central-aperture peak across all nine lines at each depth; the absolute threshold is not identical across structures. Missing bounded intervals are retained as NaN with their reasons in \texttt{finite\_results.csv}. The following table retains absolute left-edge peak coordinates; the main manuscript instead reports displacement from $-160$ nm.
`+tab(suppTable(5),'Finite nine-line comparison at selected depths. CDs and absolute peak coordinates are in nm.','tab:finite-detail')+R`
At 0.5 nm, h16 has a larger inward left-peak displacement (+2.929 nm) than F3 (+1.571 nm); at 10 nm, h16 has higher central contrast and a central CD closer to 20 nm. At 15 nm both central CDs are invalid. Finite $d_{0.3}$ is 11.382421 nm for F3 and 14.026879 nm for h16, distinct from the periodic series. F3 changes the entire 17 nm upper layer through the TFSF reference background, whereas h16 keeps exterior SiO$_2$. These are complete-structure comparisons.

\begin{figure}[!htbp]\centering
\includegraphics[width=.49\linewidth]{figures/Fig03a_homogeneous_field.jpg}\hfill
\includegraphics[width=.49\linewidth]{figures/Fig03b_patterned_field.jpg}
\caption{Saved finite-pattern intensity maps for (a) homogeneous SiO$_2$ and (b) h16. Both use the same incident normalization and shared color range, 0--0.6836520322398157. Color represents $|E|^2/|E_{\mathrm{inc}}|^2$; coordinates are $x$ and resist depth in nm. The maps are not separately normalized. F3 is included in the quantitative comparison in the main manuscript, but no F3 field map is presented here.}\label{fig:fields}
\end{figure}
\fig{Fig04_center_edge_CD_origin.pdf}{Finite h16 central and edge CDs under the common central threshold. Valid plotted depths are 0.5, 5, and 10 nm. The two edge curves nearly coincide; different symbols distinguish them. Deeper NaNs are neither set to zero nor interpolated. A local half-peak threshold is not used.}{fig:edge}
\FloatBarrier
\section{Sensitivity and optical interpretation}
Periodic single-parameter variations cover ridge width, relief depth, lateral offset, Al thickness, and total upper-layer thickness. Of 26 conditions, 24 are geometrically feasible and solved, including two $\pm5$ nm offsets that fail screening. No combined-error or roughness distribution is modeled. The three plotted subsets are retained in Fig.~\ref{fig:tolerance}; all 24 feasible conditions accompany the manuscript.
\begin{figure}[!htbp]\centering
\includegraphics[width=.32\linewidth]{figures/Fig07_width_tolerance_origin.pdf}
\includegraphics[width=.32\linewidth]{figures/Fig07_offset_tolerance_origin.pdf}
\includegraphics[width=.32\linewidth]{figures/Fig07_Al_tolerance_origin.pdf}
\caption{Periodic sensitivity of $d_{0.3}$ to (a) ridge-width error relative to 26 nm, (b) lateral offset, and (c) Al-thickness error relative to 8 nm. Markers are single-parameter calculations; lines guide the eye. The $\pm5$ nm offsets fail screening despite having nonzero depth. These samples do not define a complete manufacturing window.}\label{fig:tolerance}
\end{figure}
\begin{figure}[!htbp]\centering
\includegraphics[width=.49\linewidth]{figures/Fig05_offset_contrast_origin.pdf}
\includegraphics[width=.49\linewidth]{figures/Fig06_Al_contrast_origin.pdf}
\caption{Finite central contrast for (a) nominal h16 and $\pm2$ nm ridge offsets, with mask, residual layer, and exterior termination fixed; and (b) Al thicknesses of 7, 8, and 9 nm within h16. Positive/negative offset curves nearly coincide. Central contrast does not certify edge validity. Thickness controls are not paired with homogeneous layers at the same thickness.}\label{fig:finite-sensitivity}
\end{figure}
`+tab(tr(tableFrom('\\subsection*{3.7')),'Finite h16 thickness sensitivity. CDs are in nm; the 7 nm Al case at 15 nm does not retain a 20 nm linewidth.','tab:thickness')+R`
For finite $\pm2$ nm offsets, a shallow edge can have mask-center intensity/common-threshold ratio approximately 0.978 while its local-peak ratio is approximately 1.073. The mask-centered bounded CD is then invalid despite a remaining local peak. Periodic offset screening cannot establish finite-edge robustness.

The absorbed-power-density reference is $Q_{\mathrm{ref}}=2234.733322405644$ W m$^{-3}$ with a nominal threshold $0.5Q_{\mathrm{ref}}$ and historical sensitivity levels 0.3--0.7. Without exposure time, physical incident-intensity calibration, or development kinetics, this is neither energy density nor dose. At the nominal level, last-valid/next-invalid samples are 5/6 nm for SiO$_2$ and 6/7 nm for h16; at $0.3Q_{\mathrm{ref}}$ both are 11/12 nm. These optical thresholds must not be equated with contrast-decay depths or developed profiles.
\FloatBarrier
\section{Data organization}
The accompanying \texttt{source\_data} directory retains homogeneous controls (\texttt{uniform\_n\_results.csv}), 216 termination records (\texttt{termination\_results.csv}), 24 feasible sensitivity conditions (\texttt{tolerance\_metrics.csv}), 649 fine-scan records (\texttt{meta\_stage2\_all.csv}), and finite three-structure records (\texttt{finite\_results.csv}). Model settings and the P0/v4 audits preserve provenance. Scan size is not used as evidence of novelty. No new FDTD calculations were performed during preparation of this English manuscript.
\end{document}
`;
// Translate table headings with compounds first where generic translations leave fragments.
for(const [a,b]of [['Left peak 比','Left peak ratio'],['Center CD','Center CD'],['周期Structure','Periodic structure'],['周期x范围','Periodic x range'],['有限x范围','Finite x range'],['每个开口边缘','Each aperture edge '],['每个边缘','Each edge ']]){main=main.split(a).join(b);sup=sup.split(a).join(b)}
if(/[\u3400-\u9fff]/.test(main+sup)){const chars=[...(main+sup).matchAll(/[^\n]*[\u3400-\u9fff][^\n]*/g)].map(x=>x[0]);throw Error('Untranslated: '+chars.join('\n'))}
fs.writeFileSync(path.join(d,'main.tex'),main);fs.writeFileSync(path.join(d,'supplement.tex'),sup);
console.log('English main and supplement saved.');
