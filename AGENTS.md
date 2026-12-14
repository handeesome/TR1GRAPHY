# TR1GRAPHY 工作约定

## 当前方向 · Design Showroom

- 首要目标是发现、比较、收藏设计方向。不要提前制作最终作品集。先读 README、docs/SHOWROOM_AUDIT.md、docs/THEME_CATALOGUE.md 与 docs/PHOTOGRAPHY_ASSETS.md。
- 主题使用 src/data/series.ts 的同一组照片，各自设计首页、索引、详情、介绍。添加主题时更新 src/data/studio.ts、主题路由和测试。旧实验继续使用 src/data/experiments.ts，保留 /lab/ 下的 URL。
- 涉及参考资料时维护 src/data/references.ts 和 docs/REFERENCE_RESEARCH.md，区分授权移植、独立研究与仅外链。收藏不等于批准。
- 推送即部署。用户要求推送（push）时，默认同时授权该分支对应的 Netlify 自动部署，推送到 main 即授权更新公开站点，无需再次确认。除非用户明确要求跳过部署，提交信息不得加入 [skip netlify]、[skip ci] 等跳过构建的标记。推送后核对远端提交和部署结果。新增照片的公开授权仍需单独确认。不要将真实偏好、测试下载、本机图片或社交数据提交到仓库。首次推送前核对目标分支、自动部署和批准清单。

- 本仓库是内部摄影展示实验室。坚持摄影优先、留白克制、图文有序。先阅读 README 和 docs/DESIGN_DECISIONS.md。用简体中文沟通，技术标识使用英文。
- 由单一负责人统筹。未经用户明确授权，不并行委派、不推送、不上传素材。推送触发的自动部署遵循上面的约定，其他部署操作需单独授权。M01 范围见 docs/EXPERIMENTS.md。后续方向需经评审。
- 原图与社交导出只读。不得批量导入、自动收集人名位置或复制到 public。仅使用明确选片清单和开发期衍生图，保留完整构图。禁止强制跟踪 references、.local 和截图。
- 独立实验放入 src/experiments，完整主题放入 src/themes。保留可直接访问的 URL、键盘焦点、干净预览和减少动态效果支持。
- 优先原生能力。引入第三方代码或字体前检查许可证、兼容性和维护成本，记录来源与修改并保留许可。
- 修改后执行 npm run check、npm run build、npm test。人工复核四组截图、键盘操作、动画中间态、资源错误与静态产物。不要把未执行的检查写为通过。
- 同步维护实验清单和决策记录。只有用户的明确结论可以记为 Approved 或 Rejected。
