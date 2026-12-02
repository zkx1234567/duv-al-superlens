# v4.1 终审意见落实记录

日期：2026-09-28。修改现有 main.tex；旧版 main.tex/main.pdf 已保存至 archive_v4。本轮没有启动 FDTD，也未改变原始求解数据。

| 意见 | 已落实内容 |
|---|---|
| §2.7 与 S4 矛盾 | 改为已完成 F3 局部网格、50/100 fs 稳定性检查；明确 PR bulk/buffer 未同步细化，不称全域收敛。 |
| finite F3 未入正文 | 表6直接从 finite_results.csv 提取三个结构、0.5/10/15 nm 的9行；列中心C、中心/左边CD和相对掩模中心峰偏移。原图12提升为正文图4。 |
| 摘要/结论缺少权衡 | 中英文摘要、Results、Conclusion加入深度保持与浅层边缘均匀性的权衡，同时保留外侧介质/TFSF背景不同的解释限制。 |
| 主图顺序 | 图1至图11（含分图）均在 Methods/Results 中；参考文献在第27页，补充材料从第28页开始。 |
| 补充图号 | 两结构历史曲线作为补充图S1，仅是主图4的数据子集；不重复声称独立证据。 |
| 数据声明 | 经用户确认，采用 data and simulation scripts available from the authors upon reasonable request；删除仓库占位符。配套 source_data 已纳入工程包。 |
| 模型计数 | 区分P0的16个模型和v4新增6个模型，核对v4 solver_audit.csv中的6项 completed=True。 |
| Al/Cr 来源 | 明确采用固定假设参数，并以脚注给出公开表值出处；不冒充原始实测常数或Palik来源。 |

## 参数来源核查

[US20070125969A1, Nanolithography system, Table I](https://patents.google.com/patent/US20070125969A1/en) 的193 nm列确实列出Al n=0.115、k=2.24，Cr n=0.842、k=1.647。检索核对时间为2026-09-28。该专利表的存在不能建立原始实验溯源；本轮没有核实对应Palik页码或原始实验测量。稿件因此采用终审意见允许的“固定模型假设参数”处理，不宣称实验来源已闭合。

## 验证

- 本机XeLaTeX编译成功：33页。最终日志无未定义引用、缺字或Overfull警告。
- Poppler渲染无错误；33页已通过图像检查。表6完整位于第12页，图4位于第13页，图6与边缘结果位于第16页。
- 原始Origin曲线资产未重新计算；两幅场图保持共同色标。Origin PDF导入仍有既存对象诊断，但最终PDF全部页面正常渲染。
- 内置编译器仍返回 Unable to find standard directories for platform；交付PDF来自本机TeX Live，不宣称内置预览已修复。

## 尚存边界

有限F3无独立网格/时间收敛；配对改变TFSF外侧参考背景；没有化学显影标定或跨图形普适性证据。合理申请获取声明是否被目标期刊接受，需在选刊后核查。本轮修订不等于原始材料测量来源闭合，也不等于已经满足某一未指定期刊的全部投稿要求。
