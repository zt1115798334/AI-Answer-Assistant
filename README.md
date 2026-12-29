# AI Answer Assistant

基于上游 [rehuan/AI-ANSWER-ASSISTANT](https://github.com/rehuan/AI-ANSWER-ASSISTANT) 在 GPL-3.0 下复刻并扩展的 Chrome Manifest V3 扩展。

## 功能
- 识别单选、多选、填空题；优先匹配问卷星、腾讯问卷模板，未命中可调用 AI 分析页面结构。
- 支持 OpenAI Chat Completions 兼容模型、自定义 Base URL、个人 API Key、模型 ID 和多模型切换。
- 自动填写、运行日志、进度统计、停止控制。
- 后台执行：关闭侧边栏不会主动终止当前标签页 content script 任务；重新打开侧边栏可重新查询状态。关闭标签页、浏览器、刷新或导航会中断任务。
- 网页安静模式仅隐藏本扩展自己的高亮/提示，不隐藏网站原生内容或规避网站安全机制。

## 安装
Chrome 打开 `chrome://extensions/`，开启开发者模式，选择“加载已解压的扩展程序”，选中仓库目录。

## 模型配置
在侧边栏设置中添加模型，填写名称、Base URL、自己的 API Key 和模型 ID。项目不内置共享 Key 或第三方代理；题目内容会发送到用户明确配置的模型服务商。

## 隐私
移除了上游向 `d.yikfun.de5.net` 的统计上报和预置第三方 API 配置。详见 `docs/UPSTREAM.md`。

## 检查
Node.js 18+：`npm test`。

## License
GPL-3.0，保留上游版权与许可证，见 [LICENSE](LICENSE)。


### 页面内可视化鼠标

答题过程中，扩展会在网页中绘制一个独立指针，平滑移动到选项或填空框附近，并显示点击反馈。该效果仅是页面内视觉动画；Chrome 扩展无法通过普通 content script 移动 Windows/macOS 的系统鼠标。AI 指针显示期间，扩展会通过网页 CSS 隐藏当前页面内的原生光标；检测到用户真实鼠标移动或点击后，立即隐藏 AI 指针并恢复原生光标，用户停止操作 1.5 秒后再恢复 AI 指针。该机制只作用于网页内容区域，不控制操作系统级光标，也不影响浏览器工具栏或其他应用。实际答题仍使用页面 DOM 事件兼容逻辑，因此网站是否接受事件取决于站点自身实现。开启“隐藏网页内扩展提示与高亮”时，可视化指针也会隐藏。
