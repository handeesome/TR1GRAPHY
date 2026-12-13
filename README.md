# TR1GRAPHY Design Lab

第一阶段的摄影排版实验。启动后打开 [实验目录](http://127.0.0.1:4321/)，先比较 H01–H04，再用 T01 调整纸色、字体与边距，用 O01 观察封面展开。所有设计待评审。

## Netlify 预览

连接 GitHub 仓库 `handeesome/TR1GRAPHY`，选择 `main` 分支和仓库根目录。[netlify.toml](netlify.toml) 已指定 Node 24、构建命令 `npm run build` 和发布目录 `dist`。当前静态预览使用占位图。完整本机选片仅在开发模式下可见。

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

## 评审

- [实验清单](docs/EXPERIMENTS.md) 列出全部可用路径。首页可切换网格和列表。进入实验后用 Notes 查看意图，Preview 隐藏工具条。Esc 或右上角退出，鼠标悬停时显示退出按钮。
- O01 可在工具条调节时长和重播，进入 Preview 时会全屏幅重新播放。系统减少动态效果开启时仅显示终态。
- 本机截图位于 screenshots/ 下的 1440、1280、768、390 四个目录。每组包括目录、四版首页、字体样张和三张开场关键帧。根层 JPG 为本次评审汇总。含本地作品，请勿上传。

## 替换本机样片

1. 保留原文件。把选定 JPEG 放在 references/photography/ 内，禁止直接放入 public/。只选择可用于本机评审的作品。
2. 编辑已忽略的 .local/selection.json，以两位板号映射到单个文件名，如 `{"01":"example.jpg"}`。缺少整个清单时使用 SVG 占位。当前样本为 3:4 竖幅。
3. 在 src/data/collection.ts 同步调整宽高、替代文字与顺序。保持板号连续。修改后重启开发服务，复查图文关系及截图。正式作品信息、版权和展示范围须单独确认。
4. 默认 build 只使用占位图。原片、导出包、本地映射、截图和构建目录均不纳入 Git。不要把开发服务器转发到公网。

## 开发检查

```sh
npm run check
npm run build
npm test
```

测试优先使用本机 Edge。若未安装，在首次测试前运行 `npx playwright install chromium`。Playwright 自动复用或启动 4321 端口服务，并覆盖同名 PNG。构建最后检查 dist 的文件类型和私有路径。新增变体需更新 src/data/experiments.ts、页面组件映射和截图测试，详见 [架构](docs/ARCHITECTURE.md)。

[设计简报](docs/DESIGN_BRIEF.md) · [设计系统](docs/DESIGN_SYSTEM.md) · [决策记录](docs/DESIGN_DECISIONS.md)
