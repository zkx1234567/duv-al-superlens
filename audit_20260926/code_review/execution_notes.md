# 审计执行说明

本轮只读FSP后处理完成标记：
- metric_recalculation/status.txt：COMPLETE_SAVED_FIELD_POSTPROCESS_ONLY
- geometry_status.txt：COMPLETE_READ_ONLY
- finite_status.txt：COMPLETE_READ_ONLY
- consistency_status.txt：COMPLETE
- code_review/patch_unit_result.txt：valid_mid=21; mixed_mid=-1; passed=1

审计脚本首次配置导出对字符串调用num2str导致退出，修正后重开完成；首次consistency脚本CSV引号转义不正确，修正后148项完整生成。XML错误文件可能保留初次尝试，不代表生产FSP错误。以脚本、完成标记及对应CSV完整内容为准；没有借失败重试启动电磁求解。

独立有限FSP后处理再次得到：Al7 z15 C=0.3358865258089310、CD=37.07907868187981nm；offset_minus2右边缘z0.5的中心/阈值0.9776136136538126、峰/阈值1.072939929681511、峰位置155.7142857142457nm，NaN原因CENTER_BELOW_THRESHOLD。

minimal_changes.diff 为原脚本到审计目录副本的可审阅差异，不应直接运行副本18 driver：其历史输出run_id尚未切换，正式实验必须使用新独立driver及新目录。两份metrics守卫函数做了最小有效/无效插值LSF测试；完整生产调用回归与termination建模验证尚未执行。未应用原脚本，未创建新求解FSP。

原Case C参考值与比值也完成独立LSF复算，见reference_arithmetic.txt。首次参考导出受load改变工作目录影响，修正为加载前固定绝对根目录后成功；未在模型目录生成输出文件。
