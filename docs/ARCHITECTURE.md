# 架构

Astro 静态生成页面，TypeScript 负责局部行为。src/layouts/Page.astro 提供文档和字体，src/styles/lab.css 只管理评审工具。src/pages/index.astro 从注册表生成目录，src/pages/lab/[id].astro 生成有 view 的变体。每个实验保留独立组件样式。O01 与 H01 共用 Book，动画由 src/utils/opening.ts 使用 Web Animations API 控制。

## 内容边界

src/data/collection.ts 定义 Photo、Project 和现有板号。可选翻译和日期留空即可。Print 输出响应式图片，Sequence 提供翻页。astro.config.mjs 仅在开发服务中按清单处理 JPEG，Sharp 自动校正方向，按需生成最大宽度 480、960、1440 的 WebP，移除元数据，结果仅缓存于内存。默认静态构建使用 public/plate.svg。开发服务限本机使用。

## 扩展

1. 在 src/data/experiments.ts 注册唯一分类和变体编号、标题、意图及可选来源许可。未设置 view 时保持计划状态。
2. 在 src/experiments 新增组件，将 view 键加到类型和路由的 views 映射。新分类在 Preview.astro 增加专属缩略构图。路径由小写编号导出。
3. 在 tests/lab.spec.ts 更新覆盖范围和预期条数。复查四种尺寸、窄屏交互及静态构建。同步实验清单和决策记录。

## 依赖

Astro 7、TypeScript 6、@astrojs/check 和 @types/node 支持开发与类型检查。Sharp 用于开发期缩图，Playwright 用于浏览器验证。未引入额外前端框架和动画库。

字体从 Fontsource 包自托管，使用原始拉丁字形文件。[Inter](https://fontsource.org/fonts/inter)、[IBM Plex Mono](https://fontsource.org/fonts/ibm-plex-mono)、[Bodoni Moda](https://fontsource.org/fonts/bodoni-moda) 均保留 SIL OFL 1.1 许可于 public/licenses。未复制外部站点或组件源码。
