from pathlib import Path
import csv
from docx import Document
from docx.shared import Inches, Pt, RGBColor
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
from docx.oxml import OxmlElement
from docx.oxml.ns import qn

ROOT = Path(r"E:\codex\2026-09-18\files-pasted-by-the-user-ansys\outputs\DUV_MetaSuperlens")
REF = Path(r"C:\Users\sefaf\.codex\plugins\cache\openai-curated-remote\openai-templates\0.1.1\skills\artifact-template-minimal-letterhead\assets\reference.docx")
OUT = ROOT / "report" / "193nm_DUV_Al_superlens_FDTD_baseline_report.docx"
OUT.parent.mkdir(parents=True, exist_ok=True)

def row(profile, name):
    with (ROOT / "results" / profile / name).open(encoding="utf-8-sig", newline="") as f:
        return next(csv.DictReader(f))

def nk(profile):
    with (ROOT / "results" / profile / "materials_used.csv").open(encoding="utf-8-sig", newline="") as f:
        return {x["material"]: x for x in csv.DictReader(f)}

L = "literature_reproduction"
B = "realistic_baseline"
l_tm = row(L, "baseline_summary_TM.csv")
l_te = row(L, "baseline_summary_TE.csv")
l_no = row(L, "baseline_summary_no_Al_TM.csv")
b_tm = row(B, "baseline_summary_TM.csv")
b_te = row(B, "baseline_summary_TE.csv")
b_no = row(B, "baseline_summary_no_Al_TM.csv")
l_mat = nk(L)
b_mat = nk(B)

def harmonic(profile, target):
    with (ROOT / "results" / profile / "transfer_function.csv").open(encoding="utf-8-sig", newline="") as f:
        return min(csv.DictReader(f), key=lambda x: abs(float(x["kx_over_k0"]) - target))

l_h = harmonic(L, 4.825)
b_h = harmonic(B, 2.4125)

doc = Document(REF)
sec = doc.sections[0]

def font(run, size=None, bold=None, color=None):
    run.font.name = "Microsoft YaHei"
    rpr = run._element.get_or_add_rPr()
    rfonts = rpr.rFonts
    if rfonts is None:
        rfonts = OxmlElement("w:rFonts")
        rpr.insert(0, rfonts)
    for key in ("ascii", "hAnsi", "eastAsia"):
        rfonts.set(qn("w:" + key), "Microsoft YaHei")
    if size is not None:
        run.font.size = Pt(size)
    if bold is not None:
        run.bold = bold
    if color is not None:
        run.font.color.rgb = RGBColor(*color)
    return run

def set_para(p, txt, size=9, bold=False, after=0, before=0):
    p.clear()
    font(p.add_run(txt), size=size, bold=bold)
    p.paragraph_format.space_after = Pt(after)
    p.paragraph_format.space_before = Pt(before)
    p.paragraph_format.line_spacing = 1.16
    return p

def clear_cell(cell):
    cell.text = ""
    cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.TOP
    return cell.paragraphs[0]

def add_cell_line(cell, txt, size=9, bold=False, before=0, after=2):
    p = cell.add_paragraph()
    set_para(p, txt, size, bold, after=after, before=before)
    return p

# Retain and repurpose the selected letterhead's header, body table and footer.
header = sec.header.tables[0]
p = header.cell(0, 0).paragraphs[0]
p.clear()
font(p.add_run("FDTD"), 22, True, (216, 101, 36))
set_para(header.cell(0, 1).paragraphs[0], "193 nm DUV Al superlens", 9, True)
set_para(header.cell(0, 1).paragraphs[1], "二维周期模型 · baseline 仿真结果", 8.5)

footer = sec.footer.tables[0]
set_para(footer.cell(0, 0).paragraphs[0], "193 nm DUV Al superlens  |  FDTD baseline", 8)

body_table = doc.tables[0]
left, _, right = body_table.rows[0].cells
set_para(clear_cell(left), "2026 年 9 月 18 日", 9)
add_cell_line(left, "模型", bold=True, before=12)
add_cell_line(left, "Ansys Lumerical FDTD 2025 R1")
add_cell_line(left, "波长", bold=True, before=8)
add_cell_line(left, "193 nm，单波长")
add_cell_line(left, "配置", bold=True, before=8)
add_cell_line(left, "文献参数复现\n真实材料 baseline")

p = clear_cell(right)
p.style = doc.styles["Title"]
doc.styles["Title"].font.color.rgb = RGBColor(0, 0, 0)
set_para(p, "193 nm DUV Al superlens\nFDTD baseline 结果报告", 18, True, after=9)
add_cell_line(right, "结论摘要", 10, True, after=4)
add_cell_line(right, "文献参数配置在 20 nm half-pitch 下显示明显的 TM 成像，PR 顶部对比度为 0.789，光学 CD 为 21.0 nm，按 C ≥ 0.3 判据得到约 7 nm 的顶部连续曝光深度。", 9, after=6)
add_cell_line(right, "真实材料配置的一阶高空间频率分量虽强于无 Al 对照，但 PR 顶部对比度仅 0.160，未达到 0.3 判据。两套结果均需要进一步的数值收敛与有限掩模验证。", 9)

# Remove the template's empty trailing body paragraphs before extending it.
for p in list(doc.paragraphs):
    if not p.text.strip():
        p._element.getparent().remove(p._element)

normal = doc.styles["Normal"]
normal.font.name = "Microsoft YaHei"
normal.font.size = Pt(9)
normal.paragraph_format.space_after = Pt(5)
normal.paragraph_format.line_spacing = 1.16
for nm, size in (("Heading 1", 13), ("Heading 2", 10.5)):
    st = doc.styles[nm]
    st.font.name = "Microsoft YaHei"
    st.font.size = Pt(size)
    st.font.bold = True
    st.font.color.rgb = RGBColor(0, 0, 0)
    st.paragraph_format.space_before = Pt(13 if nm == "Heading 1" else 8)
    st.paragraph_format.space_after = Pt(5)
    st.paragraph_format.keep_with_next = True

def para(txt, bold_prefix=None, after=5):
    p = doc.add_paragraph()
    if bold_prefix and txt.startswith(bold_prefix):
        font(p.add_run(bold_prefix), 9, True)
        font(p.add_run(txt[len(bold_prefix):]), 9)
    else:
        font(p.add_run(txt), 9)
    p.paragraph_format.space_after = Pt(after)
    return p

def heading(txt, level=1):
    p = doc.add_paragraph(style=f"Heading {level}")
    font(p.add_run(txt), 13 if level == 1 else 10.5, True)
    return p

def data_table(headers, data, widths=None):
    t = doc.add_table(rows=1, cols=len(headers))
    t.alignment = WD_TABLE_ALIGNMENT.CENTER
    t.autofit = False
    for i, h in enumerate(headers):
        c = t.rows[0].cells[i]
        c.text = ""
        set_para(c.paragraphs[0], h, 8, True)
        shade = OxmlElement("w:shd")
        shade.set(qn("w:fill"), "EDEDED")
        c._tc.get_or_add_tcPr().append(shade)
    for values in data:
        cells = t.add_row().cells
        for i, value in enumerate(values):
            cells[i].text = ""
            set_para(cells[i].paragraphs[0], str(value), 8)
    if widths:
        for row in t.rows:
            for i, w in enumerate(widths):
                row.cells[i].width = Inches(w)
    for row in t.rows:
        for cell in row.cells:
            cell.vertical_alignment = WD_CELL_VERTICAL_ALIGNMENT.CENTER
            for p in cell.paragraphs:
                p.paragraph_format.space_after = Pt(3)
                p.paragraph_format.space_before = Pt(3)
    doc.add_paragraph().paragraph_format.space_after = Pt(1)
    return t

def fmt(x, digits=3):
    return f"{float(x):.{digits}f}"

heading("一 计算范围与材料")
para("二维 x–y FDTD 中，求解器 y 轴代表器件深度；193 nm 平面波自掩模侧沿 −y 入射。x 两侧为周期边界，y 两端为 PML。模型依次包含掩模、上 spacer、Al 薄膜、下 spacer、光刻胶和基底；TM、TE 与无 Al 对照使用相同的对应配置几何。")
data_table(
    ["配置", "掩模", "Al n + ik", "SiO₂ n + ik", "spacer", "PR n + ik"],
    [
        ["文献", "Al", "0.09966 + 2.1071i", "1.55 + 0i", "1.70 + 0i", "1.70 + 0i"],
        ["真实", "Cr 0.842 + 1.647i", "0.115 + 2.24i", "1.5607 + 0i", "1.5607 + 0i", "AZ AX2110P\n1.70 + 0.03i"],
    ],
    [0.58, 1.2, 1.3, 1.18, 1.1, 1.35],
)
para("所有消光系数 k 均按 Lumerical 的 n + ik 有损材料约定取非负值。上述常数只用于 193 nm 单波长计算，未外推至 180–210 nm。")
data_table(
    ["配置", "周期", "开口 CD", "Al 厚度", "上/下 spacer", "PR", "baseline 网格"],
    [
        ["文献", "40 nm", "20 nm", "13 nm", "20 / 8 nm", "60 nm", "0.25 nm"],
        ["真实", "80 nm", "40 nm", "30 nm", "20 / 20 nm", "60 nm", "0.25 nm"],
    ],
    [0.58, 0.7, 0.8, 0.8, 1.3, 0.65, 0.9],
)

heading("二 成像与能量指标")
para("顶部对比度 C = (Imax − Imin)/(Imax + Imin)。DOF 为从 PR 顶部起连续满足 C ≥ 0.3 的采样深度；光学 CD 是中心亮线在相对阈值 0.5 下的宽度，−1 表示条件不满足或交点不存在。R、T 为监视器的净通量结果，A = 1 − R − T，并非独立吸收验证。")
data_table(
    ["配置", "TM C", "TE C", "无 Al TM C", "TM CD", "TM DOF", "TM R / T / A"],
    [
        ["文献", fmt(l_tm["contrast_top"]), fmt(l_te["contrast_top"], 4), fmt(l_no["contrast_top"]), "21.00 nm", "7.0 nm", "0.370 / 0.131 / 0.499"],
        ["真实", fmt(b_tm["contrast_top"]), fmt(b_te["contrast_top"], 4), fmt(b_no["contrast_top"]), "未定义", "0 nm", "0.282 / 0.009 / 0.708"],
    ],
    [0.58, 0.67, 0.67, 0.95, 0.83, 0.7, 1.31],
)
para("文献配置中，TM 明显优于 TE 与无 Al 对照，且 C 随进入 PR 的深度迅速下降。真实配置在当前 80 nm 周期和层厚下未达到预设的顶部成像判据；不能仅凭高频分量增强判定可打印。")

heading("三 光刻胶场分布")
para("下图为 FDTD 导出的 TM 光刻胶 |E|² 分布。两图使用各自色标，不宜直接按颜色比较绝对强度。")
fig = doc.add_table(rows=2, cols=2)
fig.alignment = WD_TABLE_ALIGNMENT.CENTER
fig.autofit = False
for i, profile in enumerate((L, B)):
    img = ROOT / "results" / profile / "baseline_PR_field_TM.jpg"
    p = fig.cell(0, i).paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    p.add_run().add_picture(str(img), width=Inches(3.18))
    label = "图 1  文献配置 TM 场" if i == 0 else "图 2  真实配置 TM 场"
    set_para(fig.cell(1, i).paragraphs[0], label, 8)
    fig.cell(1, i).paragraphs[0].alignment = WD_ALIGN_PARAGRAPH.CENTER
doc.add_paragraph().paragraph_format.space_after = Pt(1)

heading("四 空间频率诊断")
para("07_transfer_function.lsf 对一个周期的复电场做 FFT，并去掉周期网格的重复端点。H 为 Al 后与 Al 前同一谐波的场幅比；增益为 Al 后与同几何、同源、同网格的无 Al spacer 填充对照在相同平面的场幅比。两种比值衡量不同问题。")
data_table(
    ["配置", "一阶 |kx|/k₀", "跨膜 |H|", "对无 Al 增益", "有效输入/对照"],
    [
        ["文献", fmt(l_h["kx_over_k0"]), fmt(l_h["H_abs"]), fmt(l_h["gain_vs_no_Al"], 2), "是 / 是"],
        ["真实", fmt(b_h["kx_over_k0"], 4), fmt(b_h["H_abs"]), fmt(b_h["gain_vs_no_Al"], 2), "是 / 是"],
    ],
    [0.9, 1.2, 1.1, 1.35, 1.55],
)
para("一阶谐波均为倏逝分量。文献配置的对照增益约 69.31 倍，但跨膜 |H| 约 0.731；真实配置分别约 26.87 倍和 0.513。前一数值表明 Al 结构相对 spacer 填充对照保留了更多该频率分量，并不表示电场穿过有损 Al 时增大。")

heading("五 网格收敛与解释边界")
data_table(
    ["配置", "0.5 → 0.25 nm ΔC", "ΔCD", "ΔR", "ΔT", "判定"],
    [
        ["文献", "0.01495", "0.462 nm", "0.03333", "0.03608", "未收敛"],
        ["真实", "0.00700", "无定义", "0.00879", "0.00018", "仅 C 基本稳定"],
    ],
    [0.8, 1.55, 0.9, 0.8, 0.8, 1.05],
)
para("0.125 nm 的真实配置试算已确认网格实际细化到约 642 × 1456 点，但所需时间步使求解器预计运行数小时，故在 FDTD 中取消。该试算没有可用的物理结果。0.25 nm 数值应作为阶段性 baseline，尤其不宜把文献配置的对比度、R/T 视为最终收敛值。")
para("一周期模型不能复现有限掩模的旁瓣形貌。文献配置的顶部 sidelobe_ratio = −1 只表示该周期内未识别到独立局部峰；真实配置约 1.39，表示按当前定义的离轴峰强于中心区域峰。文献结构还缺少 Shi 等人使用的 MgO 匹配层，因此这里是文献光学常数的简化 benchmark。")

heading("六 后续验证")
for txt in (
    "改进网格与时间步设置，复核 Al 薄膜界面附近的材料拟合、R/T 和场图，并完成更细网格的收敛证明。",
    "建立有限多线掩模及 x 向 PML，单独量化旁瓣、线间串扰和有限图形的 CD。",
    "在真实材料配置中扫描 Al 与 spacer 厚度；只有 baseline 的数值和物理判据稳定后，再引入 meta-matching layer。",
):
    p = doc.add_paragraph()
    p.paragraph_format.left_indent = Inches(0.18)
    p.paragraph_format.first_line_indent = Inches(-0.12)
    font(p.add_run("• " + txt), 9)

p = doc.add_paragraph()
p.paragraph_format.space_before = Pt(7)
p.paragraph_format.space_after = Pt(0)
font(p.add_run("数据与参考｜"), 8, True)
font(p.add_run("两套模型和 CSV 分别存于 models/ 与 results/ 的同名配置目录；材料配置见 scripts/00_parameters.lsf。Shi et al., Opt. Express 17, 11309 (2009), DOI: 10.1364/OE.17.011309；AZ AX2110P 光学常数参见 Abdallah et al., Proc. SPIE 6923, 69230U (2008), DOI: 10.1117/12.772691。"), 8)

doc.core_properties.title = "193 nm DUV Al superlens FDTD baseline 结果报告"
doc.core_properties.subject = "两套材料配置的二维 FDTD baseline 汇总"
doc.core_properties.author = ""
doc.save(OUT)
print(OUT)
