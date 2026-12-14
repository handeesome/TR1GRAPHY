# TR1GRAPHY Design Lab

启动后打开 [Design Showroom](http://127.0.0.1:4321/)。探索十二个完整主题，再把喜欢的布局或交互收藏到 My Direction。全部网站设计均待评审。

[Round 03 本机评审](docs/ROUND_03.md) 只新增一版三图海报，进入 Interaction Lab 后选择 PCS-04。T02 和 PCS-03 保留作对照。

## 评审路线

新一轮六个主题在最前面。可从 [海报墙](http://127.0.0.1:4321/themes/t18/) 或 [视觉图集](http://127.0.0.1:4321/themes/t17/) 进入，也可[并排比较](http://127.0.0.1:4321/compare/?left=t18&right=t17)。

1. 在 [双栏比较](http://127.0.0.1:4321/compare/?view=P02) 指定同一组照片，用主题下拉框切换两侧网站。Desktop 和 Mobile 改变独立预览的视口。主题页底部 Lab 可切换设计或返回。
2. [设计参考](http://127.0.0.1:4321/research/) 默认预览原站，可切换为[列表](http://127.0.0.1:4321/research/?view=list)，两种视图均可按主题筛选。[元素库](http://127.0.0.1:4321/elements/) 可筛选主题和局部。[互动实验](http://127.0.0.1:4321/interactions/) 包含四个配色实验与开场。[作品库](http://127.0.0.1:4321/photography/) 按原顺序列出八个系列。
3. 用书签收藏、铅笔记笔记。在 [My Direction](http://127.0.0.1:4321/direction/) 导出 JSON。记录只在当前浏览器和当前来源保存，localhost 和 127.0.0.1 也会分开。需要删除时清空笔记并取消书签。
4. [设计目录](docs/THEME_CATALOGUE.md) · [参考调研](docs/REFERENCE_RESEARCH.md) · [素材审查](docs/PHOTOGRAPHY_ASSETS.md) · [改版前审查](docs/SHOWROOM_AUDIT.md)。四种尺寸的本机截图位于 screenshots/studio/。

## 已有 Netlify 站点

GitHub 仓库 `handeesome/TR1GRAPHY` 使用 main 作为发布分支。[netlify.toml](netlify.toml) 已指定 Node 24、构建命令 `npm run build` 和发布目录 `dist`。Showroom 的 8 组 72 张公开 WebP 位于 `public/approved/`，构建时逐一核对 `src/data/public-photos.json` 中的 SHA-256。无需上传本机归档或原图。

## 本机启动

Windows PowerShell 进入项目根目录，新克隆的仓库先执行 `npm ci` 安装依赖，再执行下方命令。脚本在系统 Node 过旧时临时优先使用本机 Codex 附带的 Node 24，退出后恢复 PATH。

```powershell
.\scripts\lab.ps1
```

打开 http://127.0.0.1:4321/ 。停止服务按 Ctrl+C。脚本也可接收 ci、check、build、test。其他环境建议使用 Node 24 和 npm 10 或更高版本，在项目根目录依次执行以下命令。

```sh
npm ci
npm run dev
```

## 旧实验评审

- [实验清单](docs/EXPERIMENTS.md) 列出全部可用路径。首页可切换网格和列表。进入实验后用 Notes 查看意图，Preview 隐藏工具条。Esc 或右上角退出，鼠标悬停时显示退出按钮。
- O01 可在工具条调节时长和重播，进入 Preview 时会全屏幅重新播放。系统减少动态效果开启时仅显示终态。
- 本机截图位于 screenshots/ 下的 1440、1280、768、390 四个目录。每组包括目录、四版首页、字体样张和三张开场关键帧。根层 JPG 为本次评审汇总。含本地作品，请勿上传。

## 替换第一版五张本机样片

新展厅的 72 帧由 .local/sources.json 单独映射，见 [素材说明](docs/PHOTOGRAPHY_ASSETS.md)。以下条目只用于旧实验。

1. 保留原文件。把选定 JPEG 放在 references/photography/ 内，禁止直接放入 public/。只选择可用于本机评审的作品。
2. 编辑已忽略的 .local/selection.json，以两位板号映射到单个文件名，如 `{"01":"example.jpg"}`。缺少整个清单时使用 SVG 占位。当前样本为 3:4 竖幅。
3. 在 src/data/collection.ts 同步调整宽高、替代文字与顺序。保持板号连续。修改后重启开发服务，复查图文关系及截图。正式作品信息、版权和展示范围须单独确认。
4. 旧实验的五张样片在生产构建中仍使用占位图。原片、导出包、本地映射、截图和构建目录均不纳入 Git。不要把开发服务器转发到公网。

## 开发检查

```sh
npm run check
npm run build
npm test
```

测试优先使用本机 Edge。若未安装，在首次测试前运行 `npx playwright install chromium`。Playwright 自动复用或启动 4321 端口服务，并覆盖同名 PNG。构建最后检查 dist 的文件类型和私有路径。新增变体需更新 src/data/experiments.ts、页面组件映射和截图测试，详见 [架构](docs/ARCHITECTURE.md)。

[设计简报](docs/DESIGN_BRIEF.md) · [设计系统](docs/DESIGN_SYSTEM.md) · [决策记录](docs/DESIGN_DECISIONS.md)
