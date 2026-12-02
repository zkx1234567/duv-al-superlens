# Figure preflight v4.2

All 14 generated figure PDFs passed pdffonts: embedded subset CID TrueType; no Type 3, no unembedded Symbol. This is a figure-asset result, not a compiled manuscript result. Raw PNG previews are direct plotting outputs, not rasterizations of a LaTeX PDF.

| Figure | Source file | Source format | Vector/raster | dpi_if_raster | Font families | Font type | Embedded | Minimum text size | Panel labels | Legend readability | Status |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Figure 1 | figures/Figure01_structure.pdf; plotting/figures_v42.py | PDF | vector | N/A | DejaVu Sans; STIX where mathematical glyphs occur | CID TrueType | YES | ~7.6–8.4 pt including scripts at 156 mm | a/b | Raw plotted preview checked for main figures; final placement pending | FIXED |
| Figure 2a | figures/P01_uniform_depth_v42.pdf; plotting/figures_v42.py | PDF | vector | N/A | DejaVu Sans; STIX where mathematical glyphs occur | CID TrueType | YES | ~8.9 pt base at 156 mm (math subscripts smaller) | a/b | Raw plotted preview checked for main figures; final placement pending | FIXED |
| Figure 2b | figures/P02_transmission_v42.pdf; plotting/figures_v42.py | PDF | vector | N/A | DejaVu Sans; STIX where mathematical glyphs occur | CID TrueType | YES | ~8.9 pt base at 156 mm (math subscripts smaller) | a/b | Raw plotted preview checked for main figures; final placement pending | FIXED |
| Figure 3 | figures/Finite_F3_comparison_v42.pdf; plotting/figures_v42.py | PDF | vector | N/A | DejaVu Sans; STIX where mathematical glyphs occur | CID TrueType | YES | ~8.9 pt base at 156 mm (math subscripts smaller) | as applicable | Raw plotted preview checked for main figures; final placement pending | FIXED |
| Figure 4a | figures/P03_edge_width_v42.pdf; plotting/figures_v42.py | PDF | vector | N/A | DejaVu Sans; STIX where mathematical glyphs occur | CID TrueType | YES | ~8.9 pt base at 156 mm (math subscripts smaller) | a/b | Raw plotted preview checked for main figures; final placement pending | FIXED |
| Figure 4b | figures/P04_edge_peak_v42.pdf; plotting/figures_v42.py | PDF | vector | N/A | DejaVu Sans; STIX where mathematical glyphs occur | CID TrueType | YES | ~8.9 pt base at 156 mm (math subscripts smaller) | a/b | Raw plotted preview checked for main figures; final placement pending | FIXED |
| Figure S2 | figures/Fig04_center_edge_CD_v42.pdf; plotting/figures_v42.py | PDF | vector | N/A | DejaVu Sans; STIX where mathematical glyphs occur | CID TrueType | YES | ~8.9 pt base at 156 mm (math subscripts smaller) | as applicable | Raw plotted preview checked for main figures; final placement pending | FIXED |
| Figure S3 | figures/Sensitivity_three_panel.pdf; plotting/figures_v42.py | PDF | vector | N/A | DejaVu Sans; STIX where mathematical glyphs occur | CID TrueType | YES | ~8.9 pt base at 156 mm (math subscripts smaller) | a/b/c | Raw plotted preview checked for main figures; final placement pending | FIXED |
| Figure S4a | figures/Fig05_offset_contrast_v42.pdf; plotting/figures_v42.py | PDF | vector | N/A | DejaVu Sans; STIX where mathematical glyphs occur | CID TrueType | YES | ~8.9 pt base at 156 mm (math subscripts smaller) | as applicable | Raw plotted preview checked for main figures; final placement pending | FIXED |
| Figure S4b | figures/Fig06_Al_contrast_v42.pdf; plotting/figures_v42.py | PDF | vector | N/A | DejaVu Sans; STIX where mathematical glyphs occur | CID TrueType | YES | ~8.9 pt base at 156 mm (math subscripts smaller) | as applicable | Raw plotted preview checked for main figures; final placement pending | FIXED |
| Figure S1a | figures/Fig03a_homogeneous_field.jpg | JPEG | raster | ~195 at 156 mm | Baked into original image | N/A | N/A | Unknown | Caption a/b; image labels unchanged | Final-size review pending | NEEDS_USER_ACTION |
| Figure S1b | figures/Fig03b_patterned_field.jpg | JPEG | raster | ~195 at 156 mm | Baked into original image | N/A | N/A | Unknown | Caption a/b; image labels unchanged | Final-size review pending | NEEDS_USER_ACTION |

## Layout and limits

Figures 2/4 use stacked panels and explicit bold labels, distinct markers and line styles, and legends above the data. Fixed full-width placement avoids height-driven text shrinkage. The planned 156 mm width gives approximately 9 pt base ticks/legends; mathematical subscripts are smaller. These assets must not simply be shrunk to an 85 mm journal column: they need a separate layout for that width. Final manuscript-size readability remains unverified until VSCode preview.

Figure 1 is fully vector, preserving the periodic/finite mask, ridge/residual layer, source/monitors, exterior SiO2, domain, TFSF and half-span definitions. Its finite drawing illustrates nominal L=180 nm; the listed larger spans are controls, not simultaneous structures.

The original two field-map JPEGs are preserved without upsampling, recoloring, new normalization, or new solves. Their font size/resolution needs final-size review; no claim that raster text is an embedded PDF font. No new FDTD is required or authorized here.

All 12 line-plot arrays were compared against retained source text/CSV; maximum differences <1e-12, with original +160 nm displacement transformation preserved. See evidence/plot_data_comparison.json.
