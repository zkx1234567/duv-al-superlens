from pathlib import Path
from docx import Document
from docx.shared import Cm, Pt, RGBColor
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.enum.table import WD_TABLE_ALIGNMENT, WD_CELL_VERTICAL_ALIGNMENT
out=Path(__file__).resolve().parent
doc=Document(); sec=doc.sections[0]
sec.page_width=Cm(21);sec.page_height=Cm(29.7)
sec.top_margin=Cm(1.8);sec.bottom_margin=Cm(1.8);sec.left_margin=Cm(2);sec.right_margin=Cm(2)
for name in ['Normal','Title','Heading 1']:
    st=doc.styles[name];st.font.name='Arial';st.font.color.rgb=RGBColor(0,0,0)
    st.element.get_or_add_rPr().rFonts.set(qn('w:eastAsia'),'Microsoft YaHei')
normal=doc.styles['Normal'];normal.font.size=Pt(10.5);normal.paragraph_format.line_spacing=1.06;normal.paragraph_format.space_after=Pt(5)
doc.styles['Title'].font.size=Pt(18);doc.styles['Title'].paragraph_format.space_after=Pt(8)
doc.styles['Heading 1'].font.size=Pt(12);doc.styles['Heading 1'].paragraph_format.space_before=Pt(9);doc.styles['Heading 1'].paragraph_format.space_after=Pt(4)
doc.add_paragraph('193 nm 铝超透镜研究简报','Title')
doc.add_paragraph('结构化介质匹配层的成像深度与边缘均匀性权衡')
p=doc.add_paragraph();p.add_run('核心结论  ').bold=True
p.add_run('在所测试结构中，h16 可提高对比度随深度的保持能力，但总透射率下降，有限图案的浅层边缘线宽与峰位对准也存在代价。研究揭示的是设计权衡，尚不能据此认定实际光刻工艺全面改善。')
doc.add_heading('研究问题与方法',1)
doc.add_paragraph('采用 Ansys Lumerical 二维 FDTD，在 193 nm、TM 入射和 20 nm 半节距条件下，对比均匀 SiO₂、13 个无损均匀折射率控制及结构化匹配层。h16 由 16 nm 起伏与 1 nm 残余 SiO₂ 层构成，脊宽 26 nm，下接 8 nm Al 和光刻胶。分析同时覆盖周期单元、有限九线图案及匹配层终止位置。')
doc.add_heading('主要结果',1)
p=doc.add_paragraph('周期模型对比');p.paragraph_format.space_after=Pt(3)
table=doc.add_table(rows=1,cols=4);table.alignment=WD_TABLE_ALIGNMENT.CENTER;table.autofit=False
widths=[6.2,3.6,3.6,3.6]
for c,w in zip(table.columns,widths):c.width=Cm(w)
data=[['指标','SiO₂ 基线','均匀 F3','结构化 h16'],['对比度衰减深度 d₀.₃（nm）','9.677','11.392','13.786'],['总透射率','0.17494','0.19317','0.13694']]
for i,row in enumerate(data):
    cells=table.rows[0].cells if i==0 else table.add_row().cells
    for j,(cell,value) in enumerate(zip(cells,row)):
        cell.width=Cm(widths[j]);cell.vertical_alignment=WD_CELL_VERTICAL_ALIGNMENT.CENTER
        cell.text=value;p=cell.paragraphs[0];p.alignment=WD_ALIGN_PARAGRAPH.LEFT if j==0 else WD_ALIGN_PARAGRAPH.CENTER
        p.paragraph_format.space_after=Pt(4);p.paragraph_format.space_before=Pt(4)
        for r in p.runs:r.font.size=Pt(10);r.bold=i==0
        pr=cell._tc.get_or_add_tcPr();b=OxmlElement('w:tcBorders')
        for edge in ['top','left','bottom','right']:
            e=OxmlElement('w:'+edge);e.set(qn('w:val'),'single');e.set(qn('w:sz'),'4');e.set(qn('w:color'),'D9D9D9');b.append(e)
        pr.append(b)
        if i==0:
            sh=OxmlElement('w:shd');sh.set(qn('w:fill'),'E9EFF5');pr.append(sh)
doc.add_paragraph('注：d₀.₃ 表示从光刻胶内首个采样点起，对比度首次向下跨越 0.3 的深度；F3 的折射率为 1.675。').paragraph_format.space_before=Pt(4)
doc.add_paragraph('周期成像：h16 的 d₀.₃ 比 SiO₂ 基线提高约 42.5%，比已采样均匀控制中的最佳 F3 提高约 21.0%，但透射率更低。h17 仅比 h16 深约 0.0158 nm，小于已观察到的网格变化，因此 h16 是工作候选，而非已确认的唯一最优解。')
doc.add_paragraph('有限九线：在 10 nm 深度，h16 与 F3 的中心对比度分别为 0.568 和 0.374，中心线宽分别为 24.794 和 32.157 nm；h16 更接近 20 nm 目标。浅层 0.5 nm 则是 F3 的中心对比度、边缘线宽和峰位对准更好。15 nm 时二者均无有效中心线宽。')
doc.add_paragraph('终止位置：固定九线掩模，将匹配层半跨度从 180 增至 420 nm，浅层左边缘线宽从 10.007 部分恢复至 14.767 nm，但峰位未恢复对准。匹配层终止是重要的边缘退化因素，其贡献不能与有限掩模效应完全分离。')
doc.add_heading('贡献与适用边界',1)
doc.add_paragraph('本工作的贡献是把均匀折射率控制、周期与有限图案、匹配层终止效应放在同一比较框架中，量化深度保持与边缘均匀性的权衡。场谱变化支持激励相关的空间频谱重分配，但不足以证明 Al 的固有高空间频率增益提高或唯一的表面等离激元机制。')
doc.add_paragraph('结论限于二维、单波长和固定材料参数。已有局部网格与时间稳定性检查并不等于全域收敛，有限 F3 尚无独立收敛序列，且其外部介质背景与 h16 不同。模型未包含产酸、扩散、烘烤及显影过程，所报深度和线宽均为光学指标，不能等同于实际显影深度或工艺窗口。')
p=doc.add_paragraph('依据 v4_2 英文正文与补充材料整理');p.paragraph_format.space_before=Pt(5)
for r in p.runs:r.font.size=Pt(9);r.font.color.rgb=RGBColor.from_string('666666')
doc.core_properties.title='193 nm 铝超透镜研究简报';doc.core_properties.author='';doc.core_properties.subject='论文主要内容中文摘要'
for el in list(doc.element.xpath('//w:pBdr')):
    el.getparent().remove(el)
for st in doc.styles:
    for el in list(st.element.xpath('.//w:pBdr')):
        el.getparent().remove(el)
doc.save(out/'193nm铝超透镜中文研究简报.docx')
print(out/'193nm铝超透镜中文研究简报.docx')
