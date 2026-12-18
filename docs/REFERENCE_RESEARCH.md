# Reference Research · 2026-12-13

使用公开网页、创作者案例页与仓库说明交叉核对。这里只记录可观察的设计与本地解读，没有转载截图、字体、品牌、外部源码或第三方照片。交互描述包括作者展示，未对外站逐项做移动端和交互测试。

A 为获得许可后移植代码的版本，本轮 0 项。B 为自行编写的结构研究。C 仅作外部参考。站内十二套设计均为 TR1GRAPHY 研究稿，B 指向其中具体机制。署名列按证据填写工作室、作者或出版机构，不推断开发者。

## 2026-12-18 · 交互实验

HOV-01 · B · [M+ 商店 · 神話與怪獸](https://shop.mplus.org.hk/tc/神話與怪獸/) · 根据用户指出的商品列表交互，独立实现移入换图、移出还原。实验使用现有摄影选片，自行设定过渡时长、键盘与触屏操作。原站仅作出处链接，未引入商品图或代码。此项不关联首页主题。

## 2026-12-14 · 原站预览

直接打开 `/research/` 默认显示预览，接近视口时按需加载。列表可从 `/research/?view=list` 直达，打开列表不向站外发请求。预览沿用原编号、主题筛选、收藏和笔记，点击画面可打开原站。R12、R14、R17 优先展示作品或演示页，另保留设计案例入口。

本机开发时可从被忽略的 `screenshots/reference-previews/Rxx.jpg` 读取选定截图。未配置截图时和静态构建使用同一套外部预览。逐条核对 39 个网址后，21 条允许尝试在沙箱中加载原页，13 条使用原站公开分享图，R07、R11、R20、R26、R31 保留直达链接。分享图可能只展示作品。嵌入策略和图片地址可能变化，仍可经原站链接查看。截图及外部图片不写入发布目录。预览不改变授权分类。

## Round 03 补充观察

四个原站页面都可读取。用用户评审稿第 16–19 页核对画面和比例。保留 R01–R21 的编号及原站入口，以下案例仅供研究，未导入网站素材。

- [Studio Naam · BredaPhoto](https://studionaam.com/projects/bredaphoto-festival2020/) 的红、黑、白海报让不同照片共享一组信息位置。PCS-04 固定顶线、展签左缘和底栏，照片关系随题材变。
- [Interval · MIT Museum](https://interval.online/mit-museum-exhibition-identities) 用 Monsters of the Deep 的高窄字和 Optiker 的错位基线区分展览。P03 用紧凑粗斜体，P04 第二行略内收，去掉通用线饰。
- [Immaterial Books · Sharp Ideas](https://www.immaterialbooks.com/sharpideas) 的三册封面在相近的下方位置落题。T01 短屏修订保留橙条与主图的相对位置，只调整封面组尺度与刊头纵向比例。
- [Roma Publications · Hinterland](https://www.romapublications.org/?book=hinterland-geert-goiris) 展开一条出版记录后仍能看到相邻行。T03 继续以对齐记录、网格和接触印样作为检索对照。

## 候选与访问限制

核查了 [Communication Arts 原线索](https://www.commarts.com/webpicks/madeleine-dalla) 和主持设计的案例材料。Madeleine Dalla 的作品域名在本机出现证书问题，改用案例页。Selects Gallery 和 Cull 只保留模板研究，Cull 独立演示未确认。Codrops 演示遇到站点验证，主链接改用项目仓库。Photofolio 以 Contra 介绍为主。Lumen 只取灯箱交互思路。Martien Mulder 直接对照工作室案例和 Stories。

补充访问可读原站的研究与本机网络复查。21 个主链接中 18 个在本机 HTTP 或 Edge 成功响应，Magnum 两个入口与 MoMA 在本机超时或受到限制，研究端可读。部分辅助入口可能被限制，不以链接可访问推断复制权限。

## R01 · [Loose Joints · Photographs](https://loosejoints.studio/projects/photographs)

Loose Joints Studio · Photobook · B · T01

图版连续出现，尺寸与制作资料留到最后。用项目导航退回总览。 先让人看完一组，再放卷末记。

No source or template licence verified

## R02 · [Hamburger Eyes](https://hamburgereyes.com/)

Hamburger Eyes · Zine · B · T01

日期、短题与连续黑白图构成一期，另有按编号回查的目录。 让一组摄影成为一期，给过刊单独入口。

No source or template licence verified

## R03 · [Roma Publications](https://www.romapublications.org/)

Roma Publications · Publishing · B · T03

搜索入口和出版编号并置。点入一条后可读书籍规格与长文。 用稳定编号串起简表与图版。

No source or template licence verified

## R04 · [The Gentlewoman Library](https://thegentlewoman.co.uk/library)

The Gentlewoman · Editorial · B · T05

精选人物引言在前，字母索引在后，点名字进入专访。 把本期选读与长期目录分开。

No source or template licence verified

## R05 · [Foam Magazine](https://www.foam.org/magazine)

Foam · Magazine · C · T05

从专题与访问进入文章，署名与阅读时长帮助选择。 用图数和题材提示阅读长度。

No source or template licence verified

## R06 · [Aperture Archive](https://archive.aperture.org/)

Aperture · Archive · C · T01

从编辑精选或季刊年份进入条目，区分文字与影像。 跨期选读可以保留原始期号。仅查看公开目录。

No source or template licence verified

## R07 · [New York at Its Core](https://www.pentagram.com/work/new-york-at-its-core)

Pentagram · Exhibition graphics · B · T02

展陈案例用同一字体家族的不同字重、色彩及位置区分空间，网页可顺序阅读展览图文。 让展厅编号保持不动，海报随系列换色、换构图。

No source or template licence verified

## R08 · [Foam Programme](https://www.foam.org/programme)

Foam · Gallery · B · T02

标题与展期、地点、类型并列。点入后看到主图、展签和相关出版物。 把八个项目做成一张可进入的展览日程。

No source or template licence verified

## R09 · [The Met Collection](https://www.metmuseum.org/art/collection)

The Metropolitan Museum of Art · Collection · B · T03

从单件作品追到相关藏品，搜索结果可以排序、筛选、重置。 显示匹配数量，保留重置入口。

No source or template licence verified

## R10 · [Magnum Photographers](https://www.magnumphotos.com/photographers/)

Magnum Photos · Directory · B · T03

字母锚点和身份筛选提供两条查找路径。 按编号定位，用缩略图与题名交叉辨认。

No source or template licence verified

## R11 · [Pace Exhibitions](https://www.pacegallery.com/exhibitions/)

Pace Gallery · Gallery · C · T04

依城市组织展览，归档页可以按地区和年份缩小范围。 把近期精选和全部项目分开，日期只占一行。

No source or template licence verified

## R12 · [Martien Mulder](https://systemstudio.co/projects/martien-mulder-portfolio-design-development/)

SYSTEM Studio · Portfolio · B · T04

工作室案例呈现留白、图墙和灯箱。作品站将 Selected Work 与附图数的 Stories 分开。 以原始比例和图间距控制阅读。

No source or template licence verified · [补充来源](https://martienmulder.com/stories/)

## R13 · [Madeleine Dalla](https://www.yaelbienenstock.com/projects/madeleinedalla)

Yaël Bienenstock · case study · Portfolio · B · T03

项目题名与编号图像提供双入口，可顺序续读。作品站证书异常，链接至设计案例。 在索引与图像之间保留同一编号。

No source or template licence verified

## R14 · [Selects Gallery](https://framplates.com/selects-gallery)

Framer8 · Template · C · T03

接触印样以悬停显色与圈选提示选择，点击可看大图。 让键盘焦点也能标记当前图。

Free Framer template · porting permission unverified · [补充来源](https://selectsgallery.framer.website/)

## R15 · [Cull](https://framplates.com/cull)

svaco · Template · C · T04

案例介绍原幅网格与悬停弱化，窄屏仍有标题。独立演示未能访问。 把重要文字留在触屏上。

Free Framer template · porting permission unverified

## R16 · [Photography Website Concept](https://github.com/codrops/PhotographyWebsiteConcept)

Codrops · Creative code · B · T06

成叠图像展开，背景倾斜强化空间关系。演示可能要求人机验证。 自己实现从一叠封面到逐帧阅读的切换。

GPLv3 demo & Flickity · camera icon CC BY 3.0 · no reuse · [补充来源](https://tympanus.net/Development/PhotographyWebsiteConcept/)

## R17 · [Photofolio](https://contra.com/p/MLk23kUW-photofolio-photographer-portfolio-website)

Devansh Prakash · Interactive portfolio · B · T06

暗色底上拖动接触印样，横向查看单组影像。 保留空间感，同时提供明确的前后控制。

No source or template licence verified · [补充来源](https://photofolio.visuvate.com/)

## R18 · [Lumen](https://pixelandoak.com/templates/photography-portfolio-website-template/)

Pixel & Oak · Template · B · T04

可筛选瀑布流、键盘灯箱和选片。 原生对话框支持方向键和 Esc 返回。

MIT code · no code or media imported · [补充来源](https://github.com/haider484991/lumen-nextjs-photography-template/blob/main/LICENSE)

## R19 · [MERSI Architecture](https://www.mersi-architecture.com/)

FLOT NOIR · Interactive archive · B · T03

纸本建筑图录可以从紧凑网格展开，移动端简化重排。 切换密度时保留筛选条件。

No source or template licence verified · [补充来源](https://tympanus.net/codrops/2026/07/27/between-print-and-digital-the-making-of-mersis-website/)

## R20 · [MoMA Collection](https://www.moma.org/collection/)

MoMA · Collection · C · T03

输入作品或艺术家名称后，可继续限定是否有图或在展。 小规模目录只保留对选择有帮助的条件。

No source or template licence verified

## R21 · [Magnum Stories](https://www.magnumphotos.com/)

Magnum Photos · Photo essays · C · T05

从专题标题、摄影师及栏目跳入长篇摄影故事。 在日期之外给读者一个题材入口。

No source or template licence verified


## 2026-12-14 · 第二组完整主题

以下为独立研究及外链。每组首项 B 用于观察版式，其余 C 仅作参考。站内没有引入外部图像、代码或字体。

- R22 · T08 · B · [IDEA Magazine · No. 416](https://www.idea-mag.com/en/idea_magazine/idea416/) · 期刊详情页。粉色封面出现两次。左栏小图跟着 416 和出版信息，右栏大图顶边与小图对齐，标题贴着大栏起笔。两种尺度把查资料和看封面分开。
- R23 · T08 · C · [GINZA · Hello, Street Snap!](https://ginzamag.com/categories/magazine/614021) · 杂志专题页。刊标退到左边缘。标题、发行日期和照片共用中间窄栏的左边线，两边都留白。
- R24 · T08 · C · [Pen Online · New Attitude Museum](https://www.pen-online.jp/article/022935.html) · 展览报道。横幅展览照下面只占一行的图注贴左。正文沿图的左边线继续，右侧保留一整栏空白。
- R25 · T18 · B · [Studio Naam · BredaPhoto Festival 2020](https://studionaam.com/projects/bredaphoto-festival2020/) · 印刷海报实景。黑、白、红三种底色上，BredaPhoto 的字标都守在海报上端。照片和文字的分量可以变，铺到一起仍能读出同一届活动。
- R26 · T18 · C · [Poster House · Collection Index](https://collection.posterhouse.org/collection/) · 在线馆藏。左侧筛选区占去一列，三张不同比例的海报沿顶边排开。题名跟在各自下方。
- R27 · T18 · C · [Immaterial Books · Sharp Ideas](https://www.immaterialbooks.com/sharpideas) · 印刷品封面。Nature、The Dance 和 Between Us 的书名都压在图像下部，黄、红、蓝各占一册。
- R28 · T11 · B · [Geert Goiris · Hinterland / Roma Publications](https://www.romapublications.org/?book=hinterland-geert-goiris) · 实体书跨页。书脊左边空出一整页。窗边人像靠近右页内侧，纸边和窗框形成两道边界。上方连续的缩略图属于出版社网页。
- R29 · T11 · C · [Alec Soth · Sleeping by the Mississippi / MACK](https://mackbooks.co.uk/collections/essential-photography-books/products/sleeping-by-the-mississippi-br-alec-soth) · 书店页面与实体封面。黄封面悬在左侧的大块白底里，书名和价格缩在右侧。这里只看书的尺度，未验证内页翻动。
- R30 · T11 · C · [Wolfgang Tillmans · P-2025-0003](https://www.tillmans.co.uk/publications/p-2025-0003) · 出版物档案。灰底上居中放一本合起的书，书目资料落在图下。整块内容偏左，右侧几乎是空的。
- R31 · T14 · B · [Dinamo Typefaces · Arizona](https://abcdinamo.com/typefaces/arizona) · 字体样张网页。Sans、Flare、Mix、Text、Serif 各占一行。同一个词逐次收窄，长短不齐的行尾让字宽变化一眼可见。
- R32 · T14 · C · [Grilli Type · GT America](https://www.grillitype.com/font/gt-america) · 字体家族网页。三个红色样字落在三个等宽栏里。字重、宽度和字腔的变化占据主要视野。
- R33 · T14 · C · [Typotheque · Nara Slab](https://www.typotheque.com/fonts/nara-slab) · 字体样张网页。一个家族名撑满横向空间，下方用小得多的字号列字重。先认外形，再读规格。
- R34 · T07 · B · [Josef Müller-Brockmann · Poster Collection 25](https://www.lars-mueller-publishers.com/josef-muller-brockmann) · Lars Müller Publishers × Museum für Gestaltung Zürich · 实体书跨页。左页四张小海报，右页一张大海报。外沿和下方说明形成共同基准，两种图幅让目光先停在右边。
- R35 · T07 · C · [Lars Müller · Pioneer of Swiss Graphic Design](https://www.lars-mueller-publishers.com/josef-muller-brockmannpioneer-swiss-graphic-design) · 印刷封面。白色人名和黑色书名沿同一左轴逐行堆叠。红底不变，换色完成层级切换。
- R36 · T07 · C · [Swissted · David Bowie, 1972](https://www.swissted.com/products/david-bowie-at-dunstable-civic-center-1972) · 重构海报。彩色几何形占上部，艺人名紧贴下方左边线。网站右边是商品说明。
- R37 · T17 · B · [Aby Warburg · Mnemosyne Atlas, Panel 45](https://warburg.library.cornell.edu/panels/panel-45/) · Cornell University Library · 数字图版。大小不一的图像聚在深色底上。绿色编号定位单张，解释文字留在图版之外的右栏。
- R38 · T17 · C · [KEEP Atlas · Comb / KEEP-0027](https://keep-atlas.com/archive#KEEP-0027) · 数字藏品详情。一把梳子单独占据左侧。右栏用短行和细线列出类型、来源等信息，档案号保留了回查路径。
- R39 · T17 · C · [Getty Research Institute · Photo Archive](https://www.getty.edu/research-conservation/tools-databases/photo-archive/) · 照片档案网页。每行标题朝左，右侧以小幅黑白照片作为索引。长标题和短说明共享同一条左边线。
