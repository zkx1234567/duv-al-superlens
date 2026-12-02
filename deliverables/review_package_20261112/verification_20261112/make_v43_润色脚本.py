"""Create revision_v4_3 from revision_v4_2: language polish + LaTeX format fixes.
No numerical value, citation, label or scientific claim is changed; this is verified below.
Usage: python -I make_v43.py <project root>
"""
import re, sys, shutil, json, os
from collections import Counter
from pathlib import Path

ROOT = Path(sys.argv[1])
SRC = ROOT / "revision_v4_2"
DST = ROOT / "revision_v4_3"
DST.mkdir(exist_ok=False)

# ---------------------------------------------------------------- main text
MAIN = {
"We investigate a dielectric matching layer":
r"We use two-dimensional finite-difference time-domain simulations under normal-incidence TM illumination to examine how a dielectric matching layer patterned in registry with a 20~nm half-pitch mask affects imaging in a 193~nm aluminum superlens. A working candidate, h16, with a 16~nm relief and a 1~nm residual SiO$_2$ layer, extends the predefined $C\geq0.3$ contrast-decay depth from 9.677~nm for the homogeneous SiO$_2$ baseline to 13.786~nm. The resulting $d_{0.3}$ is approximately 21.0\% greater than that of the best sampled point among 13 lossless homogeneous-index controls (F3, $n=1.675$, $d_{0.3}=11.392$~nm), although total transmission falls from 0.19317 for that control to 0.13694. In a finite nine-line comparison, the structured candidate retains higher central contrast at a depth of 10~nm (0.568 versus 0.374), but its shallow-edge linewidth and peak alignment are less favorable. Because the finite F3 and h16 models differ in their exterior dielectric backgrounds, this comparison is between complete structures and does not isolate the effect of local patterning. With the mask fixed, extending the matching-layer half-span from 180 to 420~nm partially restores the shallow left-edge linewidth, from 10.007 to 14.767~nm, without restoring peak alignment. Together, these results reveal a trade-off between contrast-depth persistence and finite-pattern uniformity, part of which arises from matching-layer termination and is recoverable. The reported depths and linewidths are optical metrics, not chemically calibrated developed-resist dimensions.",

"Metal superlenses modify the transmission":
r"Metal superlenses modify the transmission of the evanescent spatial-frequency components that carry subwavelength detail~\cite{ref1}. Numerical studies have already demonstrated aluminum superlens structures operating at 193~nm, including dielectric index matching, 20~nm half-pitch periodic objects, double slits, and assist features~\cite{ref2,ref3}. Matching-layer design and the control of spatial-frequency transmission are therefore established concepts. Operating close to the cutoff of the long-range mode can balance amplification against transfer-function flatness~\cite{ref4}, and double-metal-layer designs have been analyzed in terms of waveguide modes and multiple reflections~\cite{ref5}.",

"Periodic cells and isolated ideal objects":
r"Periodic cells and isolated ideal objects allow useful local comparisons, but they do not reveal how a finite multiline pattern behaves from its center to its edges. Previous studies have examined mask errors and finite periodic patterns~\cite{ref6}, coupled optical and resist models for mask correction~\cite{ref7}, and transfer-function optimization for compatibility with different patterns~\cite{ref8}. Here we address a narrower question: how does a matching layer patterned together with the mask change contrast persistence, and how does its termination affect finite-pattern imaging when the mask itself is unchanged?",

"We compare a structured SiO$_2$ layer":
r"We compare a structured SiO$_2$ layer with both its original homogeneous SiO$_2$ baseline and a predefined family of lossless homogeneous-index controls. A finite nine-line control then tests whether the periodic advantage carries over to the center and edges of a finite pattern. Finally, extending the matching layer while keeping the mask geometry fixed separates out a controllable termination contribution. The contribution of this work lies in this combination of controlled comparisons and quantified limitations; we do not claim universally superior matching layers or a new superlens principle.",

"All core calculations use normal-incidence":
r"All core calculations use normal-incidence TM illumination at 193~nm. Here TM denotes the two-dimensional polarization in which the magnetic field is normal to the $x$--$y$ simulation plane ($H_z$) and the electric field has the in-plane components $E_x$ and $E_y$. The subscript $z$ in $H_z$ labels the out-of-plane field component and should not be confused with the scalar resist-depth coordinate $z$, which increases along $-y$. The apertures are arranged along $x$. The Cr mask is 40~nm thick, with 20~nm openings on a 40~nm pitch. An 8~nm Al film is in direct contact with a 60~nm photoresist layer, and the upper dielectric layer is 17~nm thick. The structured candidate, denoted h16, has a 16~nm relief, a 1~nm residual SiO$_2$ layer, and 26~nm ridges (fill fraction 0.65) aligned with the mask; the grooves contain air. In candidate h17 the grooves extend through the full 17~nm layer. The homogeneous F3 control replaces the entire upper layer with a lossless medium of refractive index 1.675.",

"The finite mask contains nine openings":
r"The finite mask contains nine openings centered from $-160$ to $160$~nm, so that its outermost aperture edges lie at $\pm170$~nm. The nominal patterned matching layer extends to $\pm180$~nm, only 10~nm beyond the outermost aperture edge, and homogeneous SiO$_2$ remains outside it. Mask termination and matching-layer termination are therefore distinct boundaries (Fig.~\ref{fig:geometry}).",

"The AZ AX2110P optical constants agree":
r"The AZ AX2110P optical constants agree with the 193~nm values reported by Abdallah et al.~\cite{ref9}; the use of this material designation does not imply that its development chemistry has been modeled. The SiO$_2$ index is that of fused silica at 193.39~nm and 20~$^\circ$C~\cite{ref10}; applying it at 193~nm with $k=0$ is a modeling approximation. The Al and Cr optical constants in Table~\ref{tab:materials} are treated as fixed single-wavelength assumptions. Identical values appear in publicly available 193~nm lithography design data~\cite{ref11}, but we did not independently establish the provenance of the original thin-film measurements. These fixed values do not capture deposition-dependent roughness, oxidation, thickness-dependent optical response, or broadband dispersion.",

"Calculations use Ansys Lumerical 2025 R1":
r"Calculations were performed with Ansys Lumerical 2025 R1 (FDTD Solver 8.33.3999, Windows 64 bit). Periodic cells span $x=\pm20$~nm and $y=-230$ to $235$~nm, with periodic boundaries in $x$ and PML boundaries along the propagation direction. Finite models use a total-field/scattered-field (TFSF) source and lateral PML, with a nominal lateral extent of $x=\pm600$~nm; the TFSF region spans $x=\pm500$~nm and $y=-105$ to $140$~nm. The reference stack is laterally uniform where the TFSF sidewalls intersect it. F3 changes this exterior stack, whereas h16 retains exterior SiO$_2$; the finite comparison between them therefore concerns complete structures. The periodic power-flux definition of transmission is not applied to finite TFSF data.",

"The nominal simulation time is 50~fs":
r"The nominal simulation time is 50~fs, with automatic early shutoff disabled, a stability factor of 0.99, conformal variant 0, and eight-layer standard stretched-coordinate PML. The source amplitude is fixed at 1, and the frequency-domain monitors record a single point at 193~nm. The finest local mesh is nominally locked to $1/14$~nm; this is not the spacing throughout the domain, since the PR bulk and buffer regions retain 1 and 4~nm steps, respectively. Monitor positions and mesh regions are listed in Supplement 1.",

"The largest observed h16/h17 depth change":
r"Over the tested local refinements, the largest observed change in the h16/h17 depths is 0.069~nm, which exceeds their finest-grid separation of 0.0158~nm. We therefore treat h16 as a working candidate rather than a uniquely resolved optimum. For F3, local steps of $1/12$, $1/14$, and $1/16$~nm give $C\geq0.3$ depths within 11.382--11.407~nm, and the 50 and 100~fs results agree at the reported precision of 11.392~nm (higher-precision values are given in Supplement 1, Table S4). The ordering F3 $>$ U6 $>$ F2 under this depth criterion persists on the second grid. These are local mesh and time-stability checks, not a proof of full-domain convergence. Finite F3 was computed only with the nominal $1/14$~nm local mesh and a 50~fs duration. The existing finite h16 checks comprise a 50/100~fs comparison and a simultaneous domain/TFSF expansion; the latter is a single coupled boundary test.",

"Let $I=|E|^2/|E_{\\mathrm{inc}}|^2$, with the same":
r"Let $I=|E|^2/|E_{\mathrm{inc}}|^2$ denote the normalized intensity, with the same incident amplitude in all compared models. For an aperture centered at $x_j$ and a pitch $p=40$~nm, we define",

"Negative contrast is retained.":
r"Negative contrast values are retained. The contrast-decay depth $d_c$ is the depth at which $C$ first falls below $c$, obtained by linear interpolation along the contiguous interval that starts at the first sample strictly inside the resist. If that first sample already fails the threshold, $d_c$ is zero; a later recovery is not substituted. We use $c=0.3$ as the predefined primary criterion and also report $c=1/3$, 0.4, and 0.5. In the finest core models, the first interior sample lies at a depth of approximately 0.143~nm. By contrast, $C_{\mathrm{top}}$ is interpolated at 0.5~nm, and $C_{\mathrm{avg},20}$ is the trapezoidal depth average from 0.5 to 20~nm.",

"Periodic optical linewidth (CD) uses half":
r"The periodic optical linewidth (CD) is evaluated at half the maximum intensity within the unit cell. For finite patterns, all nine lines share a single threshold: half the peak intensity of the central aperture at the same depth in the same structure. For each line, a bounded interval containing the aperture center is sought within $x_j\pm20$~nm. This is a shared spatial threshold, not a common absolute exposure dose across structures. Invalid intervals are retained as NaN; they may arise from a center below threshold, a missing crossing, shifted or merged peaks, or other extraction failures. A local half-peak linewidth serves only as a diagnostic and does not replace the shared-threshold metric. The edge peak displacement is $\Delta x_{\mathrm{peak}}=x_{\mathrm{peak}}-x_{\mathrm{mask}}$.",

"The homogeneous-index family keeps":
r"The homogeneous-index family keeps the 17~nm layer thickness and all other settings fixed and uses $k=0$. A coarse scan from 1.2 to 1.8 in steps of 0.1 is followed by a single refinement, in steps of 0.025, within $\pm0.1$ of the point with the largest successful $d_{0.3}$, reusing existing points. This yields 13 distinct new controls. Cases that fail the performance screen remain in the dataset. The term ``best sampled'' refers to this criterion and this family only, not to a continuous or joint optimization of index, thickness, absorption, and wavelength.",

"For termination controls, the matching-layer":
r"For the termination controls, the matching-layer half-span is 180, 260, 340, or 420~nm (9, 13, 17, or 21 ridges), while the nine mask openings remain fixed. The matching-layer mesh region follows the layer extent and retains the same resolution strategy. Probes at 0.5, 5, 10, 15, 20, and 30~nm yield 216 case/depth/line records. The segments connecting data points in the figures are guides to the eye, and no statistical significance is inferred from these deterministic samples.",

"The SiO$_2$ baseline and h16 have $d_{0.3}=9.677$":
r"The SiO$_2$ baseline and h16 have $d_{0.3}=9.677$ and 13.786~nm, respectively, an increase of 42.5\%. Candidate h17 gives 13.801~nm, only 0.0158~nm above h16; this difference is unresolved relative to the observed refinement changes. Among the homogeneous controls, F3 ($n=1.675$) has the largest sampled $d_{0.3}$, 11.392~nm, which h16 exceeds by approximately 21.0\% (Table~\ref{tab:periodic} and Fig.~\ref{fig:periodic}). All sampled values, including zero-depth and screening-failure cases, are retained in Supplement 1.",

"The advantage is metric-specific.":
r"The advantage is metric-specific. F3 does not maximize $C_{\mathrm{top}}$, which is slightly higher for F2 ($n=1.65$), and the sampled optimum also depends on the contrast threshold. Relative to F3, h16 has lower total transmission (0.13694 versus 0.19317) and lower top-plane contrast, despite its greater depth persistence. Nor is a larger $\mathrm{CD}_{\mathrm{top}}$ inherently preferable, because the nominal target linewidth is 20~nm. The comparison therefore reveals a trade-off rather than a uniform improvement in performance.",

"The pre-Al field has already interacted":
r"The pre-Al field has already interacted with the mask and the upper matching layer. For the in-plane $E_x$ component of the TM field, replacing homogeneous SiO$_2$ with h16 reduces $|E_{x,0}|$ from 0.44210 to 0.39115 and increases $|E_{x,+1}|$ from 0.17961 to 0.22858, so that their amplitude ratio rises from 0.40626 to 0.58439. The corresponding monitor-to-monitor $H_1$ amplitudes, however, are both approximately 1.11292. These results are consistent with an excitation-dependent redistribution of the spatial spectrum, but they do not establish an increased intrinsic high-wavevector transfer gain of the Al film. The monitor ratio is not a de-embedded, source-independent transfer function. Neither the no-Al control nor the TE control reproduces the nominal TM/Al $d_{0.3}$ in the tested configuration; this dependence nevertheless does not uniquely identify a surface-plasmon-polariton mechanism.",

"At 10~nm depth, h16 has central contrast":
r"At a depth of 10~nm, h16 has a central contrast of 0.568, compared with 0.374 for F3 and 0.278 for the SiO$_2$ baseline (Table~\ref{tab:finite}, Fig.~\ref{fig:finite}). Its central CD of 24.794~nm is closer to the 20~nm target than the 32.157~nm of F3, although neither structure retains the target linewidth. At 0.5~nm, the comparison reverses for several metrics: F3 has higher central contrast, a left-edge CD closer to 20~nm (12.635 versus 10.007~nm), and a smaller peak displacement (+1.571 versus +2.929~nm). At 15~nm, both structures have central contrast below 0.3 and invalid central CDs.",

"The finite central $d_{0.3}$ values are":
r"The finite central $d_{0.3}$ values are 11.382~nm for F3 and 14.027~nm for h16; they are distinct from the periodic series. Because F3 changes the entire upper-layer background, including where it meets the TFSF sidewalls, the comparison does not separate local patterning from background effects. The absence of a separate convergence series for finite F3 is a further limitation.",

"In nominal h16, the central CD at 0.5~nm":
r"In nominal h16, the central CD at 0.5~nm is 21.441~nm, whereas both edge CDs round to 10.007~nm. The left-edge peak reaches only 0.574 of the central peak, yet its local half-peak width is approximately 22.158~nm: a distinct peak remains even though the common threshold yields a narrow interval. Renormalizing each edge separately would change the imaging criterion and conceal this nonuniformity. Common-scale SiO$_2$/h16 field maps and the h16 center/edge CD curves are provided in Supplement 1; the quantitative three-structure comparison is given here.",

"Extending the matching-layer half-span while":
r"Extending the matching-layer half-span while preserving the nine mask openings partially restores the shallow-edge linewidth (Fig.~\ref{fig:termination}). At 0.5~nm, the left-edge CD increases from 10.007 to 14.767~nm and its peak/center ratio from 0.574 to 0.668, while the central CD remains near 21.4~nm (Table~\ref{tab:termination}). Most of this recovery occurs in the first step: increasing the half-span from 340 to 420~nm adds only about 0.046~nm to the edge CD, compared with 4.576~nm from 180 to 260~nm. The recovery thus diminishes over the tested range; this does not determine the infinite-span limit.",

"The 0.5~nm peak remains near":
r"The 0.5~nm peak remains near $-157.071$~nm instead of returning to the mask center, and at 5 and 10~nm the extension moves it further into the pattern. Central metrics vary slightly, and the deeper edge metrics are not all monotonic. Linewidth recovery therefore implies neither peak realignment nor removal of the absolute-intensity nonuniformity. Matching-layer termination is an important and partly recoverable contributor, but these controls do not allow the separate contributions of mask finiteness and matching-layer termination to be isolated quantitatively.",

"Of 26 periodic single-parameter cases":
r"Of 26 periodic single-parameter cases, 24 are geometrically feasible and were solved; 22 pass the predefined performance screen, whereas the two $\pm5$~nm offset cases fail. The remaining two cases are etch-depth settings that are infeasible because the etch would exceed the layer thickness. These samples do not cover combined errors, roughness, or a probabilistic manufacturing window. Selected curves are provided in Supplement 1; the underlying records for all feasible conditions are available upon reasonable request.",

"Finite $\\pm2$~nm ridge offsets reduce":
r"In the finite model, $\pm2$~nm ridge offsets reduce the central contrast at 10~nm from approximately 0.568 to 0.531. A shallow edge can lose the bounded CD interval containing the mask center while retaining a displaced local peak, so periodic screening does not establish finite-edge robustness. For finite h16 with 7~nm Al, the central contrast at 15~nm is 0.336 but the CD is approximately 37.079~nm; with 9~nm Al, the contrast at 10~nm is 0.275 and the central CD is invalid. Passing a contrast threshold is therefore not sufficient to establish acceptable imaging. Moreover, these thickness cases have no matched homogeneous-layer controls at the same thicknesses.",

"Within the fixed 17~nm upper-layer family":
r"Within the fixed 17~nm upper-layer family, h16 retains a periodic contrast-depth advantage over the sampled homogeneous-index controls. This makes it less likely that the advantage merely reflects an unfavorable index of the original SiO$_2$ layer, but it does not establish optimality across all homogeneous-layer thicknesses or material losses. The greater contrast persistence is accompanied by lower total transmission. The measured harmonic changes are compatible with altered excitation and interference, yet they do not by themselves resolve an intrinsic enhancement of plasmonic transfer or a unique mode mechanism.",

"The finite F3 control exposes a second":
r"The finite F3 control exposes a second trade-off: deeper central contrast persistence coexists with less favorable shallow-edge linewidth and alignment. Because extending the matching layer recovers some linewidth without recovering alignment, a periodic metric alone is insufficient for finite-pattern design. Unlike a change to the mask, the termination control keeps the nine openings fixed; nevertheless, residual effects and the different exterior background of F3 preclude any claim that local patterning alone causes all the observed changes. The conclusion concerns one finite pattern, not general compatibility with arbitrary layouts~\cite{ref6,ref8}.",

"All quantities remain optical proxies.":
r"All reported quantities remain optical proxies. The model excludes photoacid generation, diffusion, post-exposure bake, and development kinetics, and coupled optical/resist studies show why an improved aerial image alone does not establish fabricated dimensions~\cite{ref7}. Under the retained common absorbed-power-density criterion, the last-valid/next-invalid sample depths are 5/6~nm for the baseline and 6/7~nm for h16 at half the reference level; at 0.3 times that level both are 11/12~nm. These values differ from $d_{0.3}$ and do not support interpreting 13.786~nm as a developed-resist depth. Supplement 1 records the threshold definition and the numerical settings needed to reproduce these distinctions.",

"In the tested configuration, the mask-synchronous":
r"In the tested configuration, the mask-synchronous structured SiO$_2$ candidate h16 extends the predefined periodic contrast-decay depth beyond that of both the original SiO$_2$ baseline and the sampled lossless homogeneous-index family, at the cost of lower total transmission. In finite nine-line imaging, h16 retains higher central contrast than F3 at 10~nm but has less favorable shallow-edge linewidth and peak alignment. Extending the matching layer partially recovers the edge linewidth without eliminating the nonuniformity. The resulting design trade-off is bounded by the tested two-dimensional geometry, the fixed material assumptions, the local numerical checks, and the use of optical rather than chemically calibrated metrics.",
}

# ---------------------------------------------------------------- supplement text
SUPP = {
"The refractive index column denotes only":
r"The refractive-index column gives only the index of the homogeneous upper layer. For h16 the ridge index is 1.5607, and a homogeneous-index entry is not applicable. All 13 new homogeneous controls completed successfully, and cases that fail the performance screen remain in the tables. The control family is discrete and does not establish a continuous optimum. The historical CSV field \texttt{EED\_nm} denotes $d_{0.3}$, not a chemically developed resist depth.",

"The periodic source is at $y=140$~nm":
r"The periodic source is at $y=140$~nm, and the reflection and transmission monitors are at $y=110$ and $-105$~nm, respectively. The pre-Al and post-Al monitors lie at $y=8.125$ and $-0.125$~nm; the latter is inside the resist. The requested PR field monitor spans $y=-59.875$ to $-0.125$~nm and $x=\pm20$~nm (periodic) or $\pm400$~nm (finite). Extraction uses the saved mesh coordinates rather than the requested positions. The pre-Al fields have already interacted with the mask and the matching layer. The h17 pre-Al monitor may intersect a material environment different from that of h16, and the two are not assumed to be equivalent.",

"The minimum mesh limits are 0.0375~nm":
r"The minimum mesh-step limits are 0.0375~nm (periodic) and $1/28$~nm (finite); these limits are not the spacing of all cells. The matching-layer override expands with the patterned region. The full saved settings are retained with the numerical records.",

"Additional local stability calculations":
r"Additional local stability calculations were performed for F3 and the neighboring sampled controls, as listed in Table~\ref{tab:stability}. The extra digits in this table and in the following comparisons are retained to resolve numerical changes; they do not imply physical accuracy. The PR bulk and buffer steps remain at 1 and 4~nm during the local refinements. For local steps from $1/16$ to $1/12$~nm, the F3 $d_{0.3}$ spans 11.382087--11.406849~nm, and its 50 and 100~fs values are 11.392215012 and 11.392215570~nm. The tested differences between principal-interface and actual-grid coordinates are below $10^{-12}$~nm. The $d_{0.3}$ ordering F3, U6, F2 is preserved on the second grid, whereas F2 slightly exceeds F3 under $d_{0.5}$. These checks support local stability but prove neither full-domain convergence nor continuous-index optimality. Finite F3 has no separate mesh/time series.",

"The 13 homogeneous-control FSP files":
r"The 13 homogeneous-control FSP files were checked for materials, source settings, observation grids, and threshold depths. The observation coordinates for matching-layer half-spans of 260 and 340~nm are identical to those at 180~nm; the 420~nm case differs laterally by at most approximately $3.10\times10^{-12}$~nm and has identical vertical coordinates. Energy closure is diagnostic: absorption inferred from flux differences is not independent volume-absorption validation.",

"Each structure shares half its central-aperture":
r"Within each structure and at each depth, all nine lines share a threshold equal to half the central-aperture peak; the absolute threshold therefore differs between structures. Missing bounded intervals are retained as NaN, with the reasons recorded in \texttt{finite\_results.csv}. Table~\ref{tab:finite-detail} lists absolute left-edge peak coordinates, whereas the main manuscript reports displacements from $-160$~nm.",

"At 0.5~nm, h16 has a larger inward":
r"At 0.5~nm, h16 has a larger inward left-peak displacement (+2.929~nm) than F3 (+1.571~nm); at 10~nm, h16 has higher central contrast and a central CD closer to 20~nm. At 15~nm, both central CDs are invalid. The finite $d_{0.3}$ is 11.382~nm for F3 and 14.027~nm for h16, distinct from the periodic series. F3 changes the entire 17~nm upper layer, including the TFSF reference background, whereas h16 keeps exterior SiO$_2$. These are therefore complete-structure comparisons.",

"Periodic single-parameter variations cover":
r"The periodic single-parameter variations cover ridge width, relief depth, lateral offset, Al thickness, and total upper-layer thickness. Of 26 conditions, 24 are geometrically feasible and were solved, including the two $\pm5$~nm offset cases that fail screening. No combined-error or roughness distribution is modeled. Three plotted subsets are shown in Fig.~\ref{fig:tolerance}; the underlying records for all 24 feasible conditions are available upon reasonable request.",

"For finite $\\pm2$~nm offsets, a shallow edge":
r"For the finite $\pm2$~nm offsets, a shallow edge can have a ratio of mask-center intensity to the common threshold of approximately 0.978 while its local-peak ratio is approximately 1.073. The mask-centered bounded CD is then invalid even though a local peak remains. Periodic offset screening therefore cannot establish finite-edge robustness.",

"The absorbed-power-density reference is":
r"The absorbed-power-density reference is $Q_{\mathrm{ref}}=2234.73$~W~m$^{-3}$, with a nominal threshold of $0.5Q_{\mathrm{ref}}$ and historical sensitivity levels of 0.3--0.7. In the absence of an exposure time, a physical calibration of the incident intensity, or development kinetics, this quantity is neither an energy density nor a dose. At the nominal level, the last-valid/next-invalid sample depths are 5/6~nm for SiO$_2$ and 6/7~nm for h16; at $0.3Q_{\mathrm{ref}}$ both are 11/12~nm. These optical thresholds must not be equated with contrast-decay depths or developed profiles.",
}

# ---------------------------------------------------------------- format fixes (exact substrings, expected count)
FMT_MAIN = [
    ("Material & n & k \\\\", "Material & $n$ & $k$ \\\\", 1),
    ("& Center C &", "& Center $C$ &", 1),
]
FMT_SUPP = [
    ("& Uniform n &", "& Uniform $n$ &", 2),
    ("& Center C &", "& Center $C$ &", 1),
    ("{figures/Fig05_offset_contrast_v42.pdf}\r\n", "{figures/Fig05_offset_contrast_v42.pdf}\\par\r\n", 1),
]
NEG = re.compile(r"(& )-(\d)")          # text-mode hyphen used as minus sign in table cells


def numbers(s):
    return Counter(re.findall(r"\d+(?:\.\d+)?", s))


def tokens(s, pat):
    return Counter(re.findall(pat, s))


def build(src_name, dst_name, repl, fmt):
    raw = (SRC / src_name).read_bytes().decode("utf-8")
    assert "\r\n" in raw
    lines = raw.split("\r\n")
    report = []
    for prefix, new in repl.items():
        hits = [i for i, l in enumerate(lines) if l.startswith(prefix)]
        assert len(hits) == 1, (src_name, prefix, hits)
        i = hits[0]
        old = lines[i]
        # abstract line etc. must be a pure paragraph line
        assert numbers(old) == numbers(new), ("numbers changed", prefix,
                                              numbers(old) - numbers(new), numbers(new) - numbers(old))
        for pat in (r"\\cite\{[^}]*\}", r"\\ref\{[^}]*\}", r"\\label\{[^}]*\}"):
            extra = tokens(new, pat) - tokens(old, pat)
            assert not (tokens(old, pat) - tokens(new, pat)), ("refs lost", prefix)
            assert set(extra) <= {r"\ref{tab:finite-detail}"}, ("refs added", prefix, extra)
        lines[i] = new
        report.append({"line": i + 1, "old": old, "new": new})
    out = "\r\n".join(lines)
    for a, b, n in fmt:
        assert out.count(a) == n, (src_name, a, out.count(a))
        out = out.replace(a, b)
    out, nneg = NEG.subn(r"\1$-$\2", out)
    # whole-document invariants
    assert numbers(raw) == numbers(out), (numbers(raw) - numbers(out), numbers(out) - numbers(raw))
    for pat in (r"\\cite\{[^}]*\}", r"\\ref\{[^}]*\}", r"\\label\{[^}]*\}", r"\\bibitem\{[^}]*\}",
                r"\\includegraphics(?:\[[^\]]*\])?\{[^}]*\}", r"\\(?:sub)?section\*?\{[^}]*\}"):
        assert not (tokens(raw, pat) - tokens(out, pat)), pat
        assert set(tokens(out, pat) - tokens(raw, pat)) <= {r"\ref{tab:finite-detail}"}, pat
    assert out.count("{") == out.count("}") and out.count("$") % 2 == 0
    (DST / dst_name).write_bytes(out.encode("utf-8"))
    return report, nneg


rep_m, neg_m = build("main_v4_2.tex", "main_v4_3.tex", MAIN, FMT_MAIN)
rep_s, neg_s = build("supplement_v4_2.tex", "supplement_v4_3.tex", SUPP, FMT_SUPP)

shutil.copytree(SRC / "figures", DST / "figures")
(DST / ".vscode").mkdir()
shutil.copy2(SRC / ".vscode" / "settings.json", DST / ".vscode" / "settings.json")
shutil.copy2(SRC / "v4_2.code-workspace", DST / "v4_3.code-workspace")
(DST / "evidence").mkdir()
(DST / "evidence" / "language_polish_v4_3.json").write_text(
    json.dumps({"main": rep_m, "supplement": rep_s,
                "format_fixes": {"main": [f[:2] for f in FMT_MAIN], "supplement": [f[:2] for f in FMT_SUPP],
                                 "table_minus_signs_fixed": {"main": neg_m, "supplement": neg_s}},
                "invariants_checked": "numeric tokens, \\cite, \\ref, \\label, \\bibitem, \\includegraphics, section titles identical to v4_2"},
               ensure_ascii=False, indent=1), encoding="utf-8")
print(f"main: {len(rep_m)} paragraphs polished, {neg_m} minus signs; supplement: {len(rep_s)} paragraphs, {neg_s} minus signs")
