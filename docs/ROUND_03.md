# Round 03 · 三幅照片怎样讲一个系列

## 从同一张看起

本轮只在 Interaction Lab 增加 PCS-04。先在 [P04](http://127.0.0.1:4322/interactions/project-colors/4/#P04) 与 [P03](http://127.0.0.1:4322/interactions/project-colors/4/#P03) 切换顶部 PCS-03 / PCS-04，项目编号随链接保留。单独看 T02 的 [P04](http://127.0.0.1:4322/themes/t02/#P04) 与 [P03](http://127.0.0.1:4322/themes/t02/#P03)。这是画面比较，没有做访客统计。

| 题材 | T02 原封面 | PCS-03 | PCS-04 |
| --- | --- | --- | --- |
| P04 執手眷顧。 | 单幅 04 把注意力留在交换戒指的手上，最安静。 | 主图靠中，左上花束局部被遮，红盒在右下形成第二个亮点。 | 我先看到低头的人，再沿着戒指看到捧花和手。花束未被遮挡，手的重复让这组作品比单幅更容易辨认。第一稿右上红盒抢眼，终稿宽度从主图的 36% 降到 32%。 |
| P03 Sacred Loop!! | 05 与 06 强调演唱当下，少了吉他静置的收尾。 | 人脸在近中间，手机缩略图上，歌手比在新稿中更有冲击力。 | 读图顺序是歌手、拨弦的手、停下的吉他。省去线饰，利用暗部和较窄的间隙连接照片。桌面能读出节奏，手机上主图变小，白色斜体题名也会抢第一眼。 |

因此，三图更适合交代 P04 的系列关系。P03 若以歌手的瞬间感染力为重，手机上我更愿意保留 PCS-03。没有改默认主题或选定最终方案。四个案例及各自的设计取舍见[参考记录](REFERENCE_RESEARCH.md)。

## 复现环境

在仓库根目录使用 Node 24。已有依赖时从构建开始。预览仅绑定本机，若下列地址已能打开，无需重复启动。浏览器收藏按来源隔离，切换端口不会带入其他端口的笔记。

```powershell
.\scripts\lab.ps1 build
.\node_modules\.bin\astro.cmd preview --host 127.0.0.1 --port 4322
```

如系统 Node 版本过旧，可在当前 PowerShell 先执行以下命令使用本机已有运行时。

```powershell
$env:Path = "$HOME\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin;" + $env:Path
```

[Showroom](http://127.0.0.1:4322/) · [目录对照](http://127.0.0.1:4322/compare/?view=index) · [短屏刊头](http://127.0.0.1:4322/themes/t01/) · [Interaction Lab](http://127.0.0.1:4322/interactions/) · [P03 首图](http://127.0.0.1:4322/themes/t02/P03/)

## 实测与边界

- 线上旧版六个 `/themes/t0n/index/` 请求均收到 301，最终进入对应首页。Compare 的两个 iframe 仍请求 index，最终也回到首页。T02 详情中的 Programme 复现同一结果，刷新仍是首页，返回可回详情。线上还会将 P03 改为小写 p03。T03 的 Grid/List 可用。
- 旧版本机构建具备 `index/index.html`，六个旧目录各有 8 个目标。新版内部链接经共用 url 函数指向 `projects/`，保留 `?view=index` 和旧静态目录，没有全局重写。已复查首页点击、直达、刷新、后退、Programme 和三对 Compare。6 × 8 个目标均返回对应项目内容。没有更改 P01 至 P08 的顺序、照片或日期。
- T02 旧版把 P03 照片响应延迟 1000 ms 时，切换后约 125 ms 的两张图片自然宽度仍为 0，主图容器透明度已经约 0.81。暖缓存同一时点图片宽度为 1440。T02 现在等待主图解码，PCS-04 等三图就绪再一次更新文字、链接、色票和序号。用旧图遮罩揭示新图，后两张分别延后 60 与 130 ms，总长约 660 ms。明暗相反时底色和文字同时换色，避免中途灰字落在灰底。减少动态时直接显示终态。
- 先将 P08 响应延后 1250 ms，再于约 65 ms 后选择延后 750 ms 的 P03，等待期间仍显示可进入的 P04，最后停在 P03。P03 从海报的 05 进入 01，九幅顺序不动。另有按浏览器动画时间采样的两条序列，标注的毫秒数从每次切换就绪起算。
- 本机 Edge 在 1440×900、1528×650、390×844、360×800 和 320×680 复测。320 使用两行色票和页面纵向滚动。PCS-04 控件至少 44×44。检查了键盘焦点、触控、减少动态、两个 Photo essays 选项、比较和返回。照片原有的画内署名未改。
- 本次自动化访问旧站时没有出现平台标识。按用户评审截图在本机临时模拟右下角 192×62 的遮挡，五个尺寸下 T02、PCS-03 和 PCS-04 的导航仍可点击。未移除标识，未发布，实际线上新版、旧书签的托管重定向及标识在框内的命中范围仍待复查。

## 文件与本机图版

- `src/data/{series,studio,references}.ts` 维护地址、实验注册和参考注记。R01–R21 不变。
- `src/pages/{index,compare,photography}.astro`、`src/pages/themes/[theme]/[...view].astro` 和 `src/pages/interactions/project-colors/[mode].astro` 处理预览、导航和入口。
- `src/themes/{Colors,Exhibition,Zine}.astro` 处理海报、详情标题、底栏和短屏。T03–T06 的主题源码未改。
- `tests/{lab,showroom}.spec.ts` 补充导航、交互时机和移动端回归。README、设计目录、实验目录、参考和决策记录同步更新。
- 本机 [图版总览](../screenshots/r03/review.html) 和 PNG 位于 `screenshots/r03/`，不进入 Git。AB-* 为三版两组对照，all-* 为八组，zine 为 T01 前后，indexes 为三对目录，entry 为 P03 进入前后，motion-normal 和 motion-rapid 为切换序列。
