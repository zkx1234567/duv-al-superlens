# 193 nm铝超透镜中结构化介质匹配层的对比度深度优势与有限终止效应

## 摘要

193 nm金属超透镜的近场成像同时受到高空间频率场的传输、随深度衰减以及有限图形不均匀性的限制。本文采用二维时域有限差分方法，在193 nm、TM偏振及20 nm半节距条件下研究与掩模共周期的结构化SiO₂上匹配层。工作候选h16在17 nm总厚度中保留1 nm残余SiO₂层，并采用16 nm刻蚀深度与0.65填充比。以从光刻胶内首个采样点连续保持C≥0.3的首次阈值交叉深度为准，原均匀SiO₂基线与h16的对比度衰减深度分别为9.677和13.786 nm，提升约42.5%。在13个无损均匀折射率控制中，该指标的最佳采样点为n=1.675、11.392 nm，h16比其高约21.0%；但h16总透射率为0.13694，低于该均匀控制的0.19317，且不具有最高顶部对比度。有限九线计算中，10 nm深度的中心对比度由基线0.278增至h16的0.568，同时仍存在边缘不均匀性。保持九条掩模开口不变，将匹配层半跨度从180扩展至420 nm，使0.5 nm深度的左边缘共享阈值线宽从10.007部分恢复至14.767 nm，仍低于约21.4 nm的中心线宽，峰位也未恢复到掩模中心。结果支持当前结构和控制范围内的光学对比度深度优势，并表明匹配层终止对边缘退化有重要贡献；它们不等同于经化学标定的显影深度。

关键词：193 nm近场成像；铝超透镜；结构化SiO₂匹配层；均匀折射率控制；有限图形；匹配层终止

<!-- PAGE -->

## English title and abstract

Contrast depth advantage and finite termination effects of a structured dielectric matching layer in a 193 nm aluminum superlens

Near-field imaging with a 193 nm aluminum superlens is constrained by spatial-frequency transmission, depth-dependent contrast decay, and finite-pattern nonuniformity. We use two-dimensional finite-difference time-domain simulations to study a pattern-synchronous SiO₂ upper matching layer under TM illumination and a 20 nm half-pitch mask. The h16 working candidate has a 16 nm etch depth and a 1 nm residual layer within a 17 nm upper layer. The predefined C0.3 contrast-decay depth is the first downward crossing of C=0.3 along the contiguous interval starting at the first sample strictly inside the photoresist. This depth increases from 9.677 nm for the original SiO₂ baseline to 13.786 nm for h16, an increase of approximately 42.5%. Among 13 sampled lossless homogeneous-index controls, the best sampled point under this criterion is n=1.675, with a depth of 11.392 nm; h16 exceeds it by approximately 21.0%. However, h16 has lower total transmission, 0.13694 versus 0.19317, and does not maximize top-plane contrast. For a finite nine-line mask, the central contrast at a 10 nm depth increases from 0.278 to 0.568, while edge nonuniformity persists. With the mask fixed, extending the matching-layer half-span from 180 to 420 nm partially restores the shallow left-edge shared-threshold linewidth from 10.007 to 14.767 nm, still below the approximately 21.4 nm central linewidth, without restoring peak alignment. These results support a structure-dependent optical contrast-depth advantage within the tested configuration and identify termination as an important contributor to edge degradation. They do not establish universal matching-layer superiority, a unique surface-plasmon-polariton mechanism, or chemically developed resist depth.

<!-- PAGE -->

## 1 Introduction

常规投影成像主要收集可传播的空间频率分量，而亚波长图形的细节还包含随距离快速衰减的倏逝分量。金属薄层超透镜可在特定材料和偏振条件下改变这些近场分量的传输，从而形成不同于远场投影的成像路径[1]。193 nm Al超透镜并非新的概念：Shi、Kochergin和Wang已提出包含折射率匹配层的193 nm结构，并研究20 nm半节距周期图形、双狭缝图形和辅助特征[2]；其后续工作进一步讨论了周期与双狭缝图形的焦深及介质选择[3]。

匹配层和传递特性的调节也已有明确基础。Shi等通过介质匹配改变特定波矢带的倏逝分量透射[2,3]。Tremblay和Sheng讨论了接近长程表面等离激元模式截止条件的金属超透镜设计，以平衡放大与传递函数平坦性并抑制旁瓣[4]。Wang、Li和Liu进一步对双金属层结构进行波导模式和多重反射分析，在193 nm理想双狭缝对象中验证成像改善[5]。因此，增加介质匹配层、调节高空间频率传输或采用多层超透镜本身不构成本文的首创点。

周期单元、双狭缝及理想对象有利于识别局部传输规律，但不能自动给出有限多线图形的中心与边缘表现。有限周期与掩模误差也并非未被研究：Rui等已比较表面等离激元光刻结构在尺寸误差、位置偏差及有限周期图形下的表现[6]；Ma等将光学与光刻胶模型结合，用于掩模修正[7]。Ren等进一步利用相干传递函数分析与优化不同掩模图形的兼容性[8]，因此跨图形鲁棒性也不是本文提出的新概念。在这些既有工作背景下，本文聚焦于一个更具体的待量化问题：对与目标图形共周期的结构化上介质层，保持有限掩模不变时，其终止位置如何影响中心改善、边缘强度、共享阈值线宽与峰位。这里的研究范围判断不意味着有限图形问题从未研究，也不宣称对全部相关文献具有穷尽覆盖。

本文提供三方面结果。首先，将结构化SiO₂工作候选同时与原SiO₂基线及预定义的无损均匀折射率采样族比较，检验对比度深度优势是否仅来自较弱的原始对照。其次，利用有限九线模型检验周期模型中的改善是否延续到有限图形中心。最后，通过独立扩展匹配区域和有限偏移及厚度敏感性分析，量化周期单元评价未显式呈现的终止与边缘限制。论文重点是这些受控比较及其适用边界，而非扫描点数或单一最大深度。

<!-- PAGE -->

## 2 Methods

### 2.1 Geometry

所有核心模型采用193 nm单波长、正入射TM照明。二维求解平面为x/y，图形沿x排列，本文光刻胶深度z沿−y计量。Cr掩模厚40 nm、开口宽20 nm、节距40 nm。Al厚8 nm并直接接触60 nm厚光刻胶；上介质层总厚17 nm。原基线为均匀SiO₂。h16在该上层刻蚀16 nm，留下1 nm残余SiO₂；ridge与掩模共40 nm周期，填充比0.65，对应宽26 nm，槽区为空气。h17去除全部17 nm槽区介质，用于候选近并列比较。

有限模型有九条开口，中心为−160至160 nm、间隔40 nm，最外开口边缘为±170 nm。名义结构化区域为−180至180 nm，区域外保留均匀SiO₂层。原匹配层终止距最外开口边缘仅10 nm。有限掩模与有限匹配层具有不同物理边界，不能将二者的影响预先合并为掩模效应。

![图1 结构与仿真定义](figures/Figure01_structure.jpg)

图1 结构、坐标及计算定义。左图为周期单元，右图为有限九线结构；纵向为示意比例。红色虚线表示Al前/后监测面，蓝色表示源或TFSF边界。匹配半跨度L改变时九条掩模开口不变。原SiO₂与F3使用17 nm均匀上层。

<!-- PAGE -->

### 2.2 Materials

| 材料 | n | k |
| --- | --- | --- |
| Al | 0.115 | 2.24 |
| Cr | 0.842 | 1.647 |
| SiO₂ | 1.5607 | 0 |
| AZ AX2110P | 1.70 | 0.03 |

表1 所有数值为当前计算采用的单波长输入。SiO₂的1.5607原对应193.39 nm，当前模型近似用于193 nm，并令其k=0。采用复折射率n+ik，正k表示损耗；这些单点值不构成180–210 nm色散数据。AZ AX2110P为本模型选用的ArF光刻胶名称，不因此代表已经验证其显影行为。AZ AX2110P的193 nm光学常数与Abdallah等原论文表1一致[9]。SiO₂的n与Gupta等在193.39 nm、20 °C给出的熔融石英数据相符[10]；k=0是本文近似，而非该文的吸收测量结论。Al和Cr输入保持当前模型所用常数，其原始测量出处尚未闭合，相关结论仍以这组材料假设为条件。

### 2.3 FDTD and boundary conditions

计算由Ansys Lumerical FDTD完成。周期单元的x边界为Periodic，传播方向为PML；审计模型的x范围为±20 nm、y范围为−230至235 nm。有限模型采用TFSF源及横向PML，名义计算域x为±600 nm，TFSF横向为±500 nm、纵向为−105至140 nm。源幅度在比较结构之间固定。有限TFSF侧壁穿过相同平面层状背景，周期模型的R/T计算口径不用于有限TFSF结果。周期总透射率T是相同源归一化下的功率通量比，不是单个高空间频率的传递增益。

保存模型与运行日志表明，计算使用Ansys Lumerical 2025 R1，FDTD Solver 8.33.3999（Windows 64 bit）。主要比较模型的simulation time为50 fs，auto shutoff min=0，即关闭提前自动截止；dt stability factor=0.99。局部网格使用conformal variant 0。PML采用stretched-coordinate形式、8层，profile为Standard（保存编号1）；其余具体对象范围列于补充表S3。源振幅为1，TM偏振角为0°，频域监测频点数为1，源起止波长均为193 nm。

周期源坐标y=140 nm，R/T监测面为y=110/−105 nm。Al前监测面y=8.125 nm，Al后监测面y=−0.125 nm；后者位于PR内。PR_field请求范围为y=−59.875至−0.125 nm，周期x=±20 nm，有限x=±400 nm。监测面名称不表示外部入射场：Al前场已经经过掩模和上匹配层。实际采样坐标由网格决定，指标提取使用保存坐标而非将请求位置当作离散采样点。

<!-- PAGE -->

### 2.4 Optical metrics

定义归一化电场强度I=|E|²/|E_inc|²。对位于x_j的目标开口，亮值取I_bright=I(x_j,z)，暗值取两侧半周期位置的平均：I_dark=[I(x_j−p/2,z)+I(x_j+p/2,z)]/2，其中p=40 nm。对比度定义为

C(x_j,z) = (I_bright − I_dark) / (I_bright + I_dark).  （1）

该定义不改用全场最大最小值，保留负对比度。C0.3对比度衰减深度从首个严格位于PR内的网格样本开始，连续追踪C≥0.3的区间，取首次向下穿越C=0.3时的线性插值深度；首个样本不满足阈值时返回0，不跳过失败区间另找深处峰值。最细核心模型的首个PR内样本约为0.142857 nm。C_top另在0.5 nm处插值，二者起点不混同。C1/3、C0.4、C0.5采用相同算法，仅改变阈值。C_avg20为0.5至20 nm内按既定梯形积分计算的深度平均对比度。

周期光学CD以整个单元最大强度的一半为阈值，提取包含开口中心的有界连通区间。有限图形的共享阈值CD则以同一深度中央开口内的峰值一半作为所有线的共同阈值，在各掩模中心±20 nm的窗口中提取有界区间。每条线自身的局部半峰宽仅用于诊断，不能替代共同阈值评价。顶部CD沿深度插值时保留原定义，对无效端点使用守卫，避免将无效标记与有效宽度混合插值。

NaN表示相应定义下无法提取有效有界线宽，并不等于不存在光学峰。原因可能包括中心低于阈值、搜索窗口内无下穿、峰偏移、区间合并或数据异常。本文保留NaN及原始原因，不将其改成0，也不将尚存局部峰等同于满足共享阈值成像。

另采用共同吸收功率密度参考Q_reference=2234.733322405644 W/m³评价光学阈值区间。其量纲是单位体积吸收功率；没有曝光时间、入射物理强度及显影标定，因此不是J/m³能量密度或mJ/cm²曝光剂量。默认共同阈值为0.5Q_reference，并保留0.3–0.7的历史敏感性结果。这些代理量与对比度衰减深度分别报告。

<!-- PAGE -->

### 2.5 Homogeneous-index control

仅将周期基线的17 nm均匀上层替换为k=0的假设均匀介质，固定其余几何、材料、源及监测器。预定义初扫n为1.2、1.3、1.4、1.5、1.6、1.7和1.8。选择C0.3深度最大的成功求解点后，仅执行一次以其为中心、±0.1范围、0.025步长的细化，并裁剪到[1.2,1.8]；已有点复用。初扫赢家为1.7，新增六点为1.625、1.650、1.675、1.725、1.750和1.775，总计13个新控制。

“最佳采样无损均匀折射率控制”在未另说明时特指C≥0.3深度准则。性能筛选不合格点仍保留，不以是否超过h16决定数据纳入。该控制族不是连续或全局优化，不包括均匀层厚度、吸收或波长的联合变化，也不假定每个n都对应可获得的193 nm商业材料。h16的ridge材料n与均匀层n分列，未赋予h16一个等效均匀折射率。

### 2.6 Finite-pattern termination control

保持九条Cr开口及其位置完全不变，将匹配层半跨度设为180、260、340、420 nm，对应9、13、17、21个ridge。180 nm的T0复用保存结果，T2、T4、T6分别增加对称的同相位完整ridge对；残余层与外侧均匀SiO₂的分界随终止位置移动。Al、PR、源、TFSF和计算域固定。局部匹配网格覆盖随区域扩展，并保持原分辨率策略，随后核对实际观察区坐标。

报告0.5、5、10、15、20、30 nm六个深度的九线结果，共216个case/depth/line记录。中心与两边缘的C、共享阈值CD、局部峰位及峰/中心比均保留。比较深度的探针连线只引导视线，不作为新增连续采样。终止效应由受控变化的幅度和方向解释，不虚构统计显著性或因果百分比。

### 2.7 Numerical validation

候选比较采用相同匹配层局部细化盒。名义最细步长0.075 nm经既有规则锁定为1/14 nm；整个非均匀计算域并非处处具有该间距。h16/h17从0.10 nm至最细设置的最大观察深度变化为0.069347 nm，大于两者最细结果差0.015800 nm，该比较不是严格误差界。名义有限模型另有50至100 fs以及计算域/TFSF同步扩大测试；后者仅为联合边界测试，不能称两个独立验证。

13个均匀控制的保存FSP已逐一复核材料、源、实际观察区网格和阈值深度。终止控制中T2/T4观察区坐标与T0相同，T6横向最大差约3.10×10⁻¹² nm且纵向相同。全部16个P0新增模型通过求解日志、完成标记、退出码及FSP哈希检查。尚无F3单独的完整时间/网格收敛系列，不能声称排除全部系统误差。周期能量闭合残差保留为诊断，因层吸收来自通量差，不能单独替代独立体吸收验证。

<!-- PAGE -->

## 3 Results

### 3.1 Periodic candidate and numerical stability

| 周期结构 | C0.3深度 nm | C_top | CD_top nm |
| --- | --- | --- | --- |
| SiO₂基线 | 9.676764 | 0.876516 | 21.975 |
| h16 | 13.785648 | 0.916229 | 21.816 |
| h17 | 13.801448 | 0.916883 | 21.726 |

表2 匹配网格下的周期候选。深度单位为nm，均采用C≥0.3定义；不代表化学显影深度。

原均匀SiO₂基线的C0.3深度为9.6767636 nm，h16为13.7856479 nm，比值1.4246135。该比较使用匹配网格分母，而非较早设置下约9.73 nm的值。h17的深度为13.8014476 nm，仅比h16高0.0157997 nm，小于已观察的网格变化。因而本文将保留1 nm残余SiO₂的h16作为工作候选，不将其或h17宣称为物理上唯一最优。完整参数扫描及筛选结果移至补充数据，正文不以点数证明创新。

### 3.2 Homogeneous-index control

| Structure | Upper-layer form | Uniform-layer n | Ridge-material n |
| --- | --- | --- | --- |
| SiO₂基线 | 均匀17 nm | 1.5607 | N/A |
| F3 | 均匀17 nm | 1.675 | N/A |
| h16 | 16 nm relief + 1 nm residual | N/A | 1.5607 |

表3 比较对象的上层形式。h16的Uniform-layer n为N/A；1.5607是ridge材料折射率，不是有效均匀折射率。F3仅按C≥0.3深度从13个控制中选取。

| 指标 | SiO₂基线 | F3 | h16 |
| --- | --- | --- | --- |
| C0.3深度 nm | 9.676764 | 11.392215 | 13.785648 |
| C1/3深度 nm | 9.119756 | 10.744365 | 13.196015 |
| C0.4深度 nm | 8.111393 | 9.590448 | 12.126748 |
| C0.5深度 nm | 6.747762 | 8.075094 | 10.716995 |
| C_top | 0.876516 | 0.992736 | 0.916229 |
| C_avg20 | 0.349187 | 0.436382 | 0.547423 |
| Total transmission | 0.174939 | 0.193172 | 0.136939 |
| CD_top nm | 21.975202 | 20.831244 | 21.816255 |

表4 多指标对照。C_top与光学CD_top取0.5 nm，C_avg20取0.5–20 nm。F3的顶部CD更接近20 nm，更宽的CD本身不代表更优成像。

<!-- PAGE -->



![图2 均匀折射率控制的阈值深度](figures/P01_uniform_depth.jpg)

图2 均匀折射率控制的阈值深度。标记为13个实际均匀控制，虚线为h16固定参考，不表示h16的n发生变化。best sampled under C≥0.3为n=1.675。C1/3及所有顶部/平均指标见表4和补充表S1–S2。Lines are guides to the eye.

最佳采样F3的C0.3深度为11.3922150 nm，h16为13.7856479 nm，增加约21.0%。h16在C0.4及C0.5深度上也超过相应指标的最佳采样均匀点，但赢家身份随指标变化：C0.5的最佳均匀n为1.65、深度8.0971124 nm，而不是F3；h16为10.7169955 nm。C_top的最佳均匀n同样为1.65，值0.9934034，高于h16的0.9162291。不得以C0.3赢家替代所有指标的均匀族比较。

U1–U4未通过既定性能筛选：n=1.2/1.3的C_top为负且C0.3深度为0，n=1.4的C0.3深度约0.861 nm且顶部CD为NaN，n=1.5的C_top约0.697低于0.75门槛。它们全部求解成功，均纳入图2及补充表；性能不合格与求解失败严格分开。原始零值和NaN没有重设，也未通过平滑或外推寻找新的连续最优。

<!-- PAGE -->



![图3 总透射率比较](figures/P02_transmission.jpg)

图3 周期模型总透射率。所有实际均匀控制均有标记；h16与SiO₂基线为固定参考。h16的total transmission低于已采样的均匀控制，包括C≥0.3最佳采样F3。Lines are guides to the eye.

h16的T为0.1369392，低于原SiO₂基线0.1749395与F3的0.1931723。扫描内最高T出现在n=1.8、约0.2161291。因此，增强的对比度持续性不能用更高总透射率解释。当前证据支持特定对比度深度指标的优势，不支持结构化层在所有成像或工艺指标上全面优于均匀层。

<!-- PAGE -->

### 3.3 Spatial-harmonic and mechanism evidence

| 量 | SiO₂基线 | h16 |
| --- | --- | --- |
| abs(Ex₀) | 0.442103435 | 0.391150281 |
| abs(Ex₁) | 0.179606971 | 0.228584820 |
| H₁ amplitude | 1.112918779 | 1.112919192 |
| T | 0.174939453 | 0.136939159 |
| abs(Ex₁)/abs(Ex₀) | 0.406255543 | 0.584391298 |

表5 同一源幅度下，Al前监测面的零阶和+1阶Ex幅值及原监测面间H₁。幅值比不是强度比。H₁为两固定监测面间总场谐波比，未去嵌为源无关的本征H(k_x)。

由原SiO₂基线改为h16后，Al前监测面的|Ex₀|由0.44210降至0.39115，|Ex₁|由0.17961增至0.22858，二者比值由0.40626增至0.58439。与此同时，H₁幅值分别为1.112918779和1.112919192，近乎相同。结果与激励相关的空间谐波重分配相一致；它并未建立Al本征高波矢传递增益提高，也未测得完整连续H(k_x)。

原无Al控制以SiO₂替代相同8 nm槽位，TE控制改变偏振，二者在所测试配置中均不保持名义TM有Al的对比度深度。因此改善依赖已测试的Al/TM组合，但这些控制不足以唯一识别SPP机制。h17的Al前监测面还可能跨越不同材料，而h16的Al前监测面位于残余SiO₂内，两者的监测环境不能无条件等同。

### 3.4 Finite nine-line central imaging

| z nm | 基线 C | h16 C | 基线CD nm | h16 CD nm |
| --- | --- | --- | --- | --- |
| 0.5 | 0.876886 | 0.920446 | 21.826 | 21.441 |
| 5 | 0.627857 | 0.922959 | 24.306 | 20.769 |
| 10 | 0.278225 | 0.567694 | NaN | 24.794 |
| 15 | 0.085779 | 0.251238 | NaN | NaN |
| 20 | 0.007882 | 0.086961 | NaN | NaN |

表6 有限九线中心探针结果。NaN保留原“无有效有界区间”的定义。该表不与周期深度混作同一排名。

在10 nm深度，基线中心C为0.278225，h16为0.567694，h16仍有约24.794 nm的有界中心CD；但这已不同于20 nm目标线宽。15 nm处h16的C约0.251<0.3，中心CD为NaN。因而改善不能写成10–20 nm范围均满足成像准则。图4给出实际深度探针，图5a/5b用共同归一化及色标展示有限场分布。

<!-- PAGE -->



![图4 有限九线中心对比度](figures/Fig02_finite_contrast.jpg)

图4 有限九线中心对比度。标记为0.5、5、10、15、20、30 nm的既有探针，SiO₂基线和h16采用相同源幅度及匹配网格。Lines are guides to the eye.

### 3.5 Edge nonuniformity

在0.5 nm深度，名义h16中心共享阈值CD为21.441 nm，而左右边缘分别约10.006875和10.006766 nm。左边缘峰值仅为中心峰的0.573712倍。若按边缘自身局部半峰重新取阈值，诊断宽度约22.158 nm，说明边缘并非没有峰；低峰强度与统一阈值线宽收缩相伴存在。逐线改变阈值会改变比较问题，不能据此认为同一共同阈值下的边缘不均匀已被修复。

图6并列中心与两侧边缘CD，深处NaN不绘成零。该模型同时具有有限掩模与距外开口仅10 nm的匹配层终止，其边缘退化不能预先完全归因于有限掩模本身。下一节在固定掩模下改变匹配层范围，直接检验终止贡献。

<!-- PAGE -->

### 3.6 Matching-layer termination control

![图7 匹配层终止与边缘线宽](figures/P03_edge_width.jpg)

图7 固定九条掩模开口时，改变matching-layer half-span的左边缘共享阈值CD。标记分别对应180、260、340、420 nm四个模型。右边缘数据保留在表7及完整逐线CSV。Lines are guides to the eye.

| 半跨度 | ridge数 | 中心CD | 左CD | 右CD | 左峰比 |
| --- | --- | --- | --- | --- | --- |
| 180 | 9 | 21.441 | 10.007 | 10.007 | 0.573712 |
| 260 | 13 | 21.413 | 14.583 | 14.583 | 0.661469 |
| 340 | 17 | 21.408 | 14.721 | 14.721 | 0.666672 |
| 420 | 21 | 21.413 | 14.767 | 14.767 | 0.667888 |

表7 PR深度0.5 nm的终止控制。半跨度单位为nm，CD单位为nm，峰比指左边缘峰/中央开口峰。掩模始终九条开口。

从T0至T6，浅层左边缘CD由10.007部分恢复至14.767 nm，峰/中心比从0.574增至0.668，而T6中心CD仍为21.413 nm。T4至T6仅再增加约0.046 nm，远小于T0至T2的约4.576 nm，显示测试范围内恢复趋于饱和。该趋势不等于无限跨度极限已经确定；10 nm及更深指标并非全部单调。

<!-- PAGE -->



![图8 匹配层终止与边缘峰位](figures/P04_edge_peak.jpg)

图8 固定九条开口的左边缘峰位偏移Δx_peak=x_peak−x_mask，x_mask=−160 nm。零位虚线表示与掩模中心对齐；标记为四个已计算模型。Lines are guides to the eye.

在0.5 nm深度，左峰仍约位于−157.071 nm，未回到−160 nm掩模中心；5及10 nm处，扩展后的峰位反而向图形内部移动。中心C和CD有小幅变化，不能写成严格不变。线宽恢复不等于峰位恢复，也不能消除绝对强度不均匀。

因此，匹配层终止对原边缘退化具有重要且可恢复的贡献，但延伸到±420 nm仍残留不均匀性。原有限掩模与匹配层终止构成mixed effects；现有对照未识别唯一主因或二者各自的因果百分比，既不支持全部由掩模造成，也不支持终止为唯一原因。

<!-- PAGE -->

### 3.7 Sensitivity

周期单参数分析分别改变ridge宽度、刻蚀深度、横向偏移、Al厚度和上层总厚度。26个条件中24个几何可行并完成求解，2个因刻蚀超过上层厚度而不可行；24个求解中22个通过既定筛选，±5 nm偏移的两个条件未通过。图9a–9c保留宽度、偏移与Al厚度的离散曲线，完整24行数据在补充CSV中；没有组合误差、随机分布或粗糙度模拟。

有限±2 nm偏移使10 nm中心C从0.56769降至约0.53149。浅层一侧原中心起始的CD为NaN，但局部峰仍存在；mask中心强度/共同阈值约0.978而局部峰/阈值约1.073。这说明位置与共享阈值条件发生变化，不能从周期±2 nm筛选通过推导有限边缘鲁棒性。图10给出中心对比度，负面边缘结果同时保留。

| Al nm | C at10 nm | CD at10 nm | C at15 nm | CD at15 nm |
| --- | --- | --- | --- | --- |
| 7 | 0.631956 | 23.367 | 0.335887 | 37.079 |
| 8 | 0.567694 | 24.794 | 0.251238 | NaN |
| 9 | 0.274853 | NaN | 0.076590 | NaN |

表8 有限h16自身的Al厚度敏感性。该组没有7/9 nm的均匀层配对，不表示这些厚度下的结构增益。Al7在15 nm处C>0.3而CD约37.079 nm，不能称保持20 nm目标线宽。

Al=7 nm虽然在15 nm处仍有C约0.33589，但中心线宽已扩展至约37.079 nm；Al=9 nm在10 nm处C约0.27485、CD为NaN。图11与表8共同表明，仅有对比度超过阈值不足以定义可接受成像。这里的结论是有限的敏感性评估，不是完整制造或工艺窗口。

<!-- PAGE -->

## 4 Discussion

### 4.1 Structured-layer advantage within the sampled control family

在固定17 nm上层厚度及无损均匀n控制范围内，h16的多个对比度深度指标仍较高，使“原均匀SiO₂折射率不利”不足以单独解释所观察优势。结构化层可能通过改变空间谐波组成、局部匹配与干涉条件影响成像；现有同源幅度的Ex₀/Ex₁变化与这种解释一致。可是H₁近乎不变，不能将这一解释升级为独立于激励的Al本征高波矢增益增强。与已有传递函数设计研究[4,5]相比，本研究没有完成相应模式识别或源无关去嵌，机制论断应保持在证据范围内。

### 4.2 Contrast depth and total transmission

更大的对比度深度伴随较低T，表明最大化通过系统的总功率与维持目标图形的相对亮暗关系不是同一优化目标。相对空间谱平衡或部分非目标成分抑制可能参与其中，但目前仅有特定监测面、有限谐波阶次与既定掩模激励的证据，尚不能定量分离每种贡献。较高C不会自动补偿共同功率密度阈值下的不足，因此本文并列报告C_top、C_avg20、CD与T，不给出全面性能胜出的判决。

### 4.3 Periodic-to-finite gap

周期单元隐去了边缘强度损失、有限匹配层终止及其与对准的耦合。有限九线中心改善与边缘收缩同时存在，固定掩模的终止控制又显示其中一部分可以通过扩大匹配区域恢复。残余峰位偏移与不均匀性说明该恢复不能替代完整有限图形验证。已有文献对有限周期及掩模误差已有研究[6]，Ren等也已将空间频率带宽与多图形兼容性联系起来[8]。本文单一九线图形的终止控制不能替代跨图形验证。本文的受控贡献是分开改变匹配层终止而保持九线掩模固定，并与同一候选的均匀折射率控制相结合。新增有限F3配对（表S5、图12）支持h16在10 nm深度的中心对比度优势，但浅层边缘CD及峰位并非全面优于F3。F3的整个17 nm均匀上层延伸至TFSF侧壁，h16外侧仍为SiO₂；因此该结果是完整结构比较，不能把差异全部归因于局部图案化。

### 4.4 Lithographic interpretation

本文没有PAG反应、酸扩散、曝光后烘焙、显影动力学或实际曝光剂量标定。C0.3深度、共享阈值CD及吸收功率密度阈值均为光学代理量，不能直接等同printed resist profile。已有光学与光刻胶联合建模工作[7]也说明，仅凭空中像不足以确立制造结果。在共同0.5Q_reference阈值下，原基线有界区间的最后有效/下一无效采样为5/6 nm，h16为6/7 nm，均不同于其C0.3深度；0.3Q_reference时二者都为11/12 nm，未分辨延伸。该负结果进一步限制将13.786 nm解释为实际显影深度。

<!-- PAGE -->

## 5 Conclusion

第一，在当前193 nm二维TM Al超透镜模型中，共周期结构化SiO₂上层h16相对原SiO₂基线及已采样的无损均匀折射率控制具有更大的预定义C0.3对比度衰减深度。该结论针对固定材料、几何与离散控制范围，不代表所有指标或全部均匀层族的最优。

第二，深度改善伴随更低总透射率。现有谐波结果与激励相关的空间谱重分配一致，但不建立唯一SPP机制或Al本征传递增益提高。

第三，有限九线中心改善不自动转化为均匀边缘成像。匹配层终止是边缘退化的重要贡献因素，扩大结构化区域只部分恢复共享阈值线宽，仍残留强度不均匀和峰位偏移。未来工作可面向三维结构、化学光刻胶、粗糙度及更广泛图形的适用性；这些验证尚未完成。

## Data availability and reproducibility

The numerical datasets underlying the figures and tables comprise the sampled homogeneous-index controls, finite-pattern termination controls, sensitivity data, and model identifiers. Public repository and persistent identifier: [DATA REPOSITORY TO BE ADDED].

<!-- PAGE -->

## References

[1] J. B. Pendry. Negative Refraction Makes a Perfect Lens. Physical Review Letters 85, 3966–3969 (2000). https://doi.org/10.1103/PhysRevLett.85.3966

[2] Zhong Shi, Vladimir Kochergin, and Fei Wang. 193nm Superlens imaging structure for 20nm lithography node. Optics Express 17(14), 11309–11314 (2009). https://doi.org/10.1364/OE.17.011309

[3] Zhong Shi, Vladimir Kochergin, and Fei Wang. Depth-of-focus (DoF) analysis of a 193nm superlens imaging structure. Optics Express 17(22), 20538–20545 (2009). https://doi.org/10.1364/OE.17.020538

[4] Guillaume Tremblay and Yunlong Sheng. Designing the metallic superlens close to the cutoff of the long-range mode. Optics Express 18(2), 740–745 (2010). https://doi.org/10.1364/OE.18.000740

[5] Jing Wang, Zhichao Li, and Weina Liu. Rigorous Analysis and Systematical Design of Double-Layer Metal Superlens for Improved Subwavelength Imaging Mediated by Surface Plasmon Polaritons. Nanomaterials 12(20), 3553 (2022). https://doi.org/10.3390/nano12203553

[6] Dinghai Rui, LiBin Zhang, Yayi Wei, Huwen Ding, and Yajuan Su. Impact of mask errors on imaging quality in surface plasmon lithography. Optics Express 33(14), 29427–29441 (2025). https://doi.org/10.1364/OE.565156

[7] Le Ma, Libin Zhang, Jianfang He, Huwen Ding, and Yayi Wei. Mask correction method for surface plasmon lithography. Applied Optics 63(2), 499–505 (2024). https://doi.org/10.1364/AO.509520

[8] Pengyu Ren, Huwen Ding, Libin Zhang, Le Ma, Yajuan Su, and Yayi Wei. Robustness optimization of superlens imaging structures in surface plasmon lithography. Optics Express 33(13), 27056–27070 (2025). https://doi.org/10.1364/OE.560087

[9] David J. Abdallah et al. Etching spin-on trilayer masks. Proceedings of SPIE 6923, 69230U (2008). https://doi.org/10.1117/12.772691

[10] Rajeev Gupta, John H. Burnett, Ulf Griesmann, and Matthew Walhout. Absolute refractive indices and thermal coefficients of fused silica and calcium fluoride near 193 nm. Applied Optics 37(25), 5964–5968 (1998). https://doi.org/10.1364/AO.37.005964

<!-- PAGE -->

## Supplementary tables

### S1 All sampled homogeneous controls and contrast depths

| 结构 | 均匀n | C0.3 | C1/3 | C0.4 | C0.5 |
| --- | --- | --- | --- | --- | --- |
| SiO₂ | 1.5607 | 9.676764 | 9.119756 | 8.111393 | 6.747762 |
| U1 | 1.2000 | 0.000000 | 0.000000 | 0.000000 | 0.000000 |
| U2 | 1.3000 | 0.000000 | 0.000000 | 0.000000 | 0.000000 |
| U3 | 1.4000 | 0.860609 | 0.179487 | 0.000000 | 0.000000 |
| U4 | 1.5000 | 7.161004 | 6.646633 | 5.662154 | 4.234096 |
| U5 | 1.6000 | 10.687882 | 10.098291 | 9.042541 | 7.652903 |
| F1 | 1.6250 | 11.077909 | 10.486821 | 9.398684 | 7.959903 |
| F2 | 1.6500 | 11.315145 | 10.691194 | 9.571151 | 8.097112 |
| F3 | 1.6750 | 11.392215 | 10.744365 | 9.590448 | 8.075094 |
| U6 | 1.7000 | 11.335492 | 10.669804 | 9.478880 | 7.919646 |
| F4 | 1.7250 | 11.163326 | 10.484146 | 9.252557 | 7.656516 |
| F5 | 1.7500 | 10.901179 | 10.198910 | 8.930004 | 7.291201 |
| F6 | 1.7750 | 10.573779 | 9.840648 | 8.544998 | 6.842298 |
| U7 | 1.8000 | 10.166983 | 9.425541 | 8.077571 | 6.330620 |
| h16 | N/A | 13.785648 | 13.196015 | 12.126748 | 10.716995 |

表S1 全部13个新控制及两个复用参考。n列仅表示均匀层n；h16填N/A，ridge材料n见表3。深度单位nm，C1/3为阈值1/3。没有拟合连续最优，原始0值保留。

### Supplementary index

source_data/uniform_n_results.csv保留全部周期指标；source_data/termination_results.csv保留216条逐线记录和NaN原因；source_data/tolerance_metrics.csv保留24个可行单参数条件；source_data/meta_stage2_all.csv保留649条精扫记录；source_data/p0_exact_numerical_table.csv及p0_completion_audit.csv保存P0模型身份与完整性。未将这些大表作为正文创新论据。

<!-- PAGE -->

### S2 All sampled homogeneous controls and trade-offs

| 结构 | 均匀n | C_top | C_avg20 | T | CD_top | 通过 |
| --- | --- | --- | --- | --- | --- | --- |
| SiO₂ | 1.5607 | 0.876516 | 0.349187 | 0.174939 | 21.975202 | 1 |
| U1 | 1.2000 | -0.270102 | -0.205830 | 0.137169 | NaN | 0 |
| U2 | 1.3000 | -0.030629 | -0.146190 | 0.143439 | NaN | 0 |
| U3 | 1.4000 | 0.318074 | -0.002493 | 0.153023 | NaN | 0 |
| U4 | 1.5000 | 0.697430 | 0.222488 | 0.165984 | 24.090333 | 0 |
| U5 | 1.6000 | 0.951559 | 0.404138 | 0.180989 | 21.281608 | 1 |
| F1 | 1.6250 | 0.979981 | 0.425075 | 0.184942 | 21.022694 | 1 |
| F2 | 1.6500 | 0.993403 | 0.435417 | 0.188998 | 20.877555 | 1 |
| F3 | 1.6750 | 0.992736 | 0.436382 | 0.193172 | 20.831244 | 1 |
| U6 | 1.7000 | 0.979496 | 0.429637 | 0.197481 | 20.872902 | 1 |
| F4 | 1.7250 | 0.955613 | 0.416980 | 0.201934 | 20.995301 | 1 |
| F5 | 1.7500 | 0.923200 | 0.400108 | 0.206531 | 21.194042 | 1 |
| F6 | 1.7750 | 0.884381 | 0.380493 | 0.211266 | 21.466027 | 1 |
| U7 | 1.8000 | 0.841143 | 0.359328 | 0.216129 | 21.811221 | 1 |
| h16 | N/A | 0.916229 | 0.547423 | 0.136939 | 21.816255 | 1 |

表S2 所有新控制及复用参考的顶部指标和透射。C_top及CD_top在0.5 nm处取值；CD单位nm；C_avg20为0.5–20 nm平均。NaN不是0。性能通过标记沿用原LSF筛选，U1–U4性能不合格，但13个新均匀控制均完成求解。n列仅表示均匀层n；h16的ridge材料n为1.5607。

原始数据中的历史字段EED_nm保持不变以便追溯；EED here denotes the optical contrast-decay depth under C≥0.3, not a chemically developed resist depth. 正文及新图轴使用C0.3 contrast-decay depth，不沿用含混的曝光深度命名。


<!-- PAGE -->

### S3 Mesh override settings

|对象|周期x范围 nm|有限x范围 nm|y范围 nm|最大步长 nm|
|---|---|---|---|---|
|common_buffer_mesh|−20至20|−600至600|−230至235|4|
|PR_bulk|−20至20|−600至600|−62至0|1|
|PR_top_mesh|−20至20|−400至400|−2至2|1/14|
|Al interface|−20至20|−400至400|−2至10|1/14|
|matching layer mesh|−20至20|名义−182至182|6至27|1/14|
|mask edge mesh|每个边缘±2|每个开口边缘±2|23至67|1/14|

表S3 名义最细比较模型的局部网格。终止扩展模型将matching mesh跟随结构区域扩展。周期最小网格下限为0.0375 nm，有限为1/28 nm；这一下限不是实际所有单元的步长。网格请求值与保存的实际坐标分别核对。完整对象数据随saved_model_settings.txt提供。


<!-- PAGE -->

### S4 F3 local mesh and time stability

|模型|局部步长 nm|时长 fs|C0.3深度 nm|C0.5深度 nm|T|
|---|---|---|---|---|---|
|F3_ref|1/14|50|11.392215|8.075094|0.193172|
|F2_ref|1/14|50|11.315145|8.097112|0.188998|
|U6_ref|1/14|50|11.335492|7.919646|0.197481|
|F3_m12|1/12|50|11.406849|8.090466|0.193054|
|F3_m16|1/16|50|11.382087|8.064359|0.193263|
|F3_t100|1/14|100|11.392216|8.075093|0.193172|
|F2_m16|1/16|50|11.305212|8.086426|0.189084|
|U6_m16|1/16|50|11.325712|7.910236|0.197576|

表S4 PR顶部、Al界面、掩模边缘与匹配层局部网格检查。PR bulk与buffer仍为1和4 nm，不能把本检查称为全域网格收敛。F3从1/12到1/16 nm的C0.3深度范围为11.382087–11.406849 nm，50与100 fs的C0.3深度分别为11.392215012及11.392215570 nm。所查主要界面与实际网格坐标之差均小于10⁻¹² nm。

在第二网格上，C0.3排序仍为F3、U6、F2；C0.5仍由F2略高于F3。因此“最佳采样”必须附带阈值。检查支持当前F3局部网格与时间稳定性，不证明折射率连续全局最优。有限F3本轮只用1/14 nm与50 fs，未单独完成其网格及时间收敛。

<!-- PAGE -->

### S5 Finite nine-line F3 comparison

|结构|深度 nm|中心C|中心CD nm|左边CD nm|左峰x nm|
|---|---|---|---|---|---|
|finite_SiO2|0.5|0.876886|21.826120|13.834187|-159.714286|
|finite_SiO2|10|0.278225|NaN|26.862758|-159.428571|
|finite_SiO2|15|0.085779|NaN|NaN|-156.642857|
|finite_h16|0.5|0.920446|21.441001|10.006875|-157.071429|
|finite_h16|10|0.567694|24.794057|18.016642|-158.142857|
|finite_h16|15|0.251238|NaN|NaN|-156.857143|
|finite_F3|0.5|0.988690|20.463088|12.635380|-158.428571|
|finite_F3|10|0.373669|32.156524|24.101058|-158.428571|
|finite_F3|15|0.158127|NaN|NaN|-156.214286|

表S5 共用各结构该深度中央开口峰值一半作为全九线CD阈值；源幅度相同，不是跨结构共同绝对剂量阈值。NaN表示没有有效有界区间，不能替换为0。两侧逐线结果及原因保存在finite_results.csv。

10 nm处，F3中心C为0.373669、中心CD为32.156524 nm，h16对应0.567694及24.794057 nm；两者均不能称为保持20 nm线宽。0.5 nm处F3中心C更高，h16左边CD更窄，且h16左峰偏移约+2.929 nm，大于F3约+1.571 nm。15 nm时二者中心CD均无有效区间。有限中心C0.3深度为F3 11.382421 nm、h16 14.026879 nm，不能与周期值混为同一数据系列。

固定九线掩模、几何厚度、源幅度和名义局部网格；F3均匀上层同时改变TFSF参考堆栈，h16保留外侧SiO₂。这是完整结构配对，尚不足以单独隔离局部图案因果效应。

<!-- PAGE -->

### S6 Finite paired contrast

![图12 有限九线F3配对中心对比度](figures/Finite_F3_comparison.jpg)

图12 有限九线SiO₂、F3和h16中心对比度。离散深度为0.5、5、10、15、20、30 nm；连接线仅引导视线。浅层F3高于h16，而5–20 nm处h16较高。详见表S5的线宽及边缘负结果。

