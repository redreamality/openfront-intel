# 构建、Astro 与 Playwright runbook

- 2027-01-01：Pages 53054434678 两次在 Astro Build 报 `Reached heap limit`，V8 约 2 GiB 后退出 134，deploy 被跳过；49672754380 也曾复现。仅在 Build 步骤给 Node 设置 `--max-old-space-size=4096`。区分堆耗尽与内容错误，核对修复提交的 Pages 任务及线上页面，不能用本地成功替代。

- 2026-12-26：离线快照构建后 `upstreamCommit` 为 `null`，紧接着运行 `pnpm check` 会在 ProvenancePanel 的 `commit.slice` 报 TS2339（never）。基线构建完成后先比对生成文件哈希、恢复登记的版本，再做类型检查和最终构建。

- 2026-12-25：五语探针整页计数 `hreflang` 得到 11，包含语言选择器的 5 个锚点。只数 `<link rel="alternate" hreflang=…>`，核对五语与 x-default 共 6 个。SEO `--verbose` 与同基线对照均为 145 个截断标题、2 个多 H1、88 个重定向引用，无新增。

- 2026-12-25：并行对照构建通过 junction 共享 `node_modules` 时，Astro 重命名 `.astro/data-store.json.tmp` 报 EPERM。对照目录单独执行 `pnpm install --frozen-lockfile`，让两次构建各用自己的写缓存。

- 2026-12-23 复核：待生产构建完全结束再读 dist；本轮完整 SEO 诊断与既有 235 项逐行一致。无上游目录时 v35 内嵌清单为 119 项，跟踪快照为 132 项，地图页测试按实际构建产物核对分类总数，勿将其当作最新大厅地图总数。
- **2026-12-22 攻略分类**：`GuideTopics.astro` 的语言前缀嵌套在带 `guides/` 后缀的模板内时，Astro 在 frontmatter 末尾报 TS1109，构建继而在 `<nav class>` 报 `Expected ">"`。把语言前缀先赋给独立变量后组件编译和 `pnpm check` 通过。构建过程中 `dist` 可能尚不存在，须等预览启动再检查 HTML。核对工具源码时将目录 `node_modules/astro/dist/cli` 与 `-g '*.js'` 分开传给 `rg`，不要给位置参数加 `preview*`。

- 2026-12-19 复发：对照构建生成 v35 fallback，`upstreamCommit: null` 使 `ProvenancePanel` 的 `slice` 报 TS2339。核对本轮生成差异并按 manifest 恢复跟踪快照后，类型检查为 0 错误。SEO 的 235 项需用 `--verbose` 比较全量，普通输出会截断。

- **2026-12-11 新 worktree 缺少版本审计依赖**：直接运行版本审计因未安装 `typescript` 报 `ERR_MODULE_NOT_FOUND`；先在本轮隔离目录运行 `pnpm install --frozen-lockfile`，再跑 `pnpm release:audit`，历史与当前合同均通过。
- **2026-12-11 五语历史补丁断言漂移**：v37.5 在 v37.3 摘要前插入了新段，`nth(1)` 误命中 v37.4。按正式 v37.3 Release 链接和 Deluxe 定位同一段，继续检查 Crowd Control，不依赖头部段落顺序。

- **2026-12-04 版本对照构建**：`astro build --outDir <缓存目录>` 成功后，直接运行 `audit-seo.mjs --help` 仍会实际审计默认 `dist/`；该脚本没有 help 或自定义路径参数。将同一审计源码在只读基线探针中指向显式缓存目录后，重新得到完整可比较的基线诊断。不要把探针路径错误计为构建失败。
- **2026-12-04 内置快照来源测试**：没有独立上游 checkout 时，生产构建会清空 extraction commit，旧 e2e 却要求其始终存在。改为根据构建时的元数据分别验证固定 commit 与无 commit 的 fallback 链接；不要在 Playwright 测试运行期间恢复生成文件。
- **2026-12-04 首页发现回归**：联盟续期完整性测试曾要求旧攻略留在首页最新五篇，因新文章排序落榜而失败。改为从首页进入攻略目录再点击该指南，保留续期事实与历史版本来源断言。

- **Windows 内容缓存**：同一 worktree 不要并行运行 `astro check` 与 `astro build`。2026-12-03 对照构建期间启动 check，写入共享 `node_modules/.astro/data-store.json.tmp` 时发生 `EPERM` rename；等构建退出后串行复验。

- **2026-11-29 对照构建与类型检查顺序**：没有相邻 `OpenFrontIO` 时，`prebuild` 记录 `[extract] mode=snapshot`，并写入 `_meta.json.upstreamCommit: null`。这时直接运行 `pnpm check`，`ProvenancePanel.astro` 的 `commit.slice` 分支会因常量被推断为 `never` 而报错。对照构建后保留产物报告，先按记录的 SHA256 恢复本轮生成文件，再用跟踪快照重跑类型检查。识别 fallback 时同时核对 JSON 和 `mode=snapshot` 日志；日志不含 JSON 的 `embedded-snapshot-v35` 字面值。

- **2026-11-27 GEO 推送前隔离复验**：基于 `25b86b3`（v36.9）创建独立 worktree，只迁移七个 GEO 文件，排除主目录生成数据改动与五语未发布草稿。最新正式 Release GET 为 v0.36.9，五语版本契约 5/5；check 0 errors/0 warnings，普通构建 1175 页，schema 1170/1170（1020 篇文章与五语首页），56249 条内链零坏链，生成数据无 diff。全站 SEO 仍因 138 项标题截断、84 项跳转链接退出 1，与该基线 runbook 的已知类型/数量一致，不称全站通过。

- **2026-11-26 GEO 结构化数据基线**：修改前普通构建为 1180 页、1185 HTML，其中 SEO 审计检查 1175 个可索引页，退出 1；完整诊断为 138 项标题截断、2 项重复 H1、84 项跳转链接，共 224 项。根因是现有内容和链接问题，不是 JSON-LD 改动；详细基线保存在 `.cache/geo-baseline-seo.log`。结构化数据独立使用 `pnpm schema:audit` 检查已完成的生产产物，不能把 schema 通过等同于全站 SEO 通过。
- 同轮 schema 审计首跑 1155/1175：审计器把机制页 `<article>` 内 FormulaBlock 等组件的后代 `<header>` 当成 DocLayout 文章头，误要求 20 个机制页包含 `Article`。改用实际内容集合路由（guides/strategies/maps/changelog 的详情页）判断文章，再完整复跑；机制页继续使用真实 `WebPage`，不为测试伪造发布日期。
- 最终 schema 1175/1175（含 1025 篇文章与五语首页）、check 0 errors/0 warnings、普通构建 1180 页、56469 条内链零坏链；SEO 224 项完整诊断前后差异为 0，仍退出 1。五个生成 JSON 的 Git blob 哈希与任务开始时精确相同；无交互行为变化，按产物做静态审计，没有运行交互 e2e，也没有提交或部署。

- **2026-11-27 v36.9 标题截断复发**：普通基线为 138 个标题截断与 84 个 redirect href；首轮最终构建新增 FR/ZH 两个版本页截断，虽然浏览器版本号与流转回归均通过。根因为新标题叠加栏目后缀超出长度预算；缩短两语标题，保留正文 Featured 及促销边界，重新构建并比较完整 SEO 集合。版本号存在不能代替“不新增截断”的验收。

- **2026-11-21 核弹切地标题恢复**：首次最终渲染核验在法语失败：`Annexion nucléaire : changements v36` 经既有 `fitTitle/compactTitle` 压缩后只剩 `Annexion nucléaire`，v36 语义被静默丢弃。缩短 en/fr/de/nl 标题并将 v36 放在不可拆的主标题中，保留实际 `<title>` 断言，重建后重跑。编辑前普通基线为 1170 页/1175 HTML，SEO 既有 134 项截断及 84 项跳转链接，退出 1；不能当全站通过。
- 最终五语渲染 65/65 断言、55,980 条内链零坏链；前后完整 218 项 SEO 诊断集合相同。1,178 个 HTML/XML 哈希比较得到 22 个去重受影响 URL，包含首页、索引、推荐及 RSS；生成 JSON 精确 SHA256 均未变。没有本站交互变化，不要求交互 e2e。

- **2026-11-20 v36.5 扩围 SEO 输出恢复**：一次最终审计遗漏 `--verbose`，虽总数仍为 212，却只输出每类前 20 条；不能将 40 条可见记录与 212 条完整基线比较而宣称消除了问题。补跑完整日志，并在本轮缓存比较器加入“记录数必须等于各类型总数之和”的检查。扩围后的最终 URL 差异为 976，取代扩围前仅联盟维护的 28。

- **2026-11-20 Nation 联盟维护 SEO 基线**：编辑前后普通生产均 1155 页、1160 HTML；SEO 两次退出 1，完整诊断集合均为既有 128 项标题截断和 84 项跳转链接，新增/消除均 0，不能称全站 PASS。55,301 内链无断链、五语渲染 35/35、生成 JSON 精确哈希不变；HTML/XML 哈希比较覆盖 28 个去重 URL，包含日期排序、相关推荐和 RSS，不只五篇正文。
- 首轮完整 e2e 为 510/526：15 项因外置配置仅预览普通产物，遗漏了项目约定的 `PUBLIC_GOOGLE_CMP_ENABLED`、CMP stub 和 `PUBLIC_FEEDLOG_URL` 测试构建变量；改为独立测试构建，不修改正式反馈地址或断言。另 1 项新回归发现德语旧三列表格在 390px 视口下使页面宽 392px；浏览器元素测量定位后加可聚焦、带名称的局部横向滚动区域，保留页面不横向溢出的断言。普通产物审计/哈希与带 stub 的测试产物分别核验，不能相互替代。

- **2026-11-19 v36.4 正式响应基线**：编辑前后普通生产构建均为 1155 页、1160 HTML；SEO 审计均因既有 128 项标题截断及 84 项跳转链接退出 1，完整诊断集合相同、无新增，不称全站通过。55,296 内链零断链、111 项渲染/哈希/SEO 差异断言和完整 e2e 521/521 通过。版本配置推进不等于旧自建指南重新核验；其 v0.36.3 来源保持固定，e2e 应按页面明确的版本范围断言，而非强制指向全站最新 tag。

- **2026-11-18 v36.3 构建启动恢复**：缓存 Node 包装器以 `shell:true` 运行正斜杠 `node_modules/.bin/astro.cmd` 时，Windows cmd 把 `node_modules` 当命令并在构建前退出 1；改为 `pnpm.cmd exec astro build` 后普通基线构建成功。基线 SEO 仍有既有诊断且退出 1，交付前须比较完整集合；不通过改写生成数据或降低断言消除历史问题。
- 同轮新增 Release 首屏断言最初按 `\n\n` 分段，未规范 CRLF，五语均被误判；改为先统一换行再选择第一段非标题正文。中文漏写旧术语 `ship`，补全 `ship` 改为 `boat` 的事实后复跑，保留六项更新与新上限保护。
- 维护 guide 审计首轮五语正文全部通过，但来源报告英文 notes 319/600 失败；维护豁免的是新主题社区配额，不是该审计器的研究记录门槛。补全正式 .3 六项变化的英文对象边界分析后重跑，不为凑数新增社区来源。
- 首轮完整浏览器回归 520/521，德语断言仍使用已移除首段的 `durchgehend rot`，实际保留的 v36.2 警告段为 `durchgehendes Rot`；按实际词形更新并完整重跑。另缩短五语版本标题，防止 SEO 回退仅剩版本号而丢失 500 人关键词，增加真实 `<title>` 保护。构建进行时读取尚未生成的 dist 和尚未落盘的缓冲日志曾报告不存在，改在进程完成后核验；未把中间文件缺失当作部署故障。
- 同轮静态渲染核验最初把语言切换锚点也计入 hreflang 数量，误报英文 alternates；改为仅统计 head 中 `link[rel=alternate][hreflang]` 六项，再完整复核五语。未修改网页或放宽六语链接合同。

- **2026-11-17 回放入口维护**：首轮静态渲染 35/40，五语 `<title>` 均被 `src/i18n/search-recovery.ts` 的既有映射覆盖；只改 frontmatter 无法更新真实搜索标题。登记新增精确文件基线后同步五语映射，并修正 `LongTailAnswers.astro` 首屏仍要求开启旧开关的文案；原链接与交互保留。最终渲染 45/45、55,276 内链无断链，生成数据精确 SHA256 未变。SEO 基线/最终均为同一 212 项既有诊断，新增/消除为 0，不将退出 1 记为全站通过。

- **2026-11-16 Ranked FFA 历史标题维护**：首轮渲染断言 39/40，德语 frontmatter 的 `Ranked FFA: Frühere Warteschlange` 被 SEO 长度回退缩成 `Ranked FFA`，虽然无生成省略号，历史语义仍丢失。缩短为 `Ranked FFA: Historie` 后重建并重跑全部五语渲染断言；保留真实标题保护，不放宽断言。普通基线 SEO 为 128 个既有标题截断加 84 个跳转链接，完整诊断集合须逐项比较；不能把退出 1 记为全站通过。正文维护跳过 extract 并核对生成 JSON 精确 SHA256，未改 AGENTS.md。

- **2026-11-15 地图尺寸维护段落门槛**：首轮核心审计 91/95，四个拉丁语种新增直答有 1–2 段超过 240 字符；首轮拆分后 94/95，英文选图段仍超限，再拆分规格、Nations/真人席位边界和选图动作后复跑，保留全部事实。编辑前 SEO 基线已为 126 个标题截断加 84 个跳转链接，不能沿用上轮 119 的计数；最终比较完整诊断集合。没有修改 AGENTS.md。

- **2026-11-14 快捷键维护恢复**：两次多文件补丁沿用猜测的德语动作/页尾句，均被原子拒绝，没有部分写入；读取实际 `Bündnis brechen` 和页尾完整行后拆批恢复。编辑前普通生产 SEO 审计仍因既有诊断退出 1，交付前比较最终完整集合，不将全站非零结果记为通过。首次 memory 全量输出被截断，随后只读最新热状态；不读取归档，不修改 AGENTS.md。

- **同轮最终验收**：普通构建基线/最终均为 1120 页、1125 HTML，SEO 完整输出相同（119 标题截断 + 84 跳转 href），五个 shortcuts 路由无命中。53,623 内链零断链，速查渲染/既有入口回归 15/15，生成 JSON 精确哈希全部未变，产物仅五个速查 HTML 改变。外置测试配置仅预览已完成的普通生产产物，不重复 extract，也不覆盖现有配置。

- **同轮并发 main 复验**：远端新增六个 replay-takeover 文件后，本轮分支无冲突 rebase 到 `54d8ac9`。在当前干净 worktree 临时 detached 构建新 main 基线，再切回本轮分支重新 check/build/content/release/links/SEO/15 项回归；新基线/最终均 1125 页、1130 HTML，53,858 内链零断链，SEO 集合仍相同、产物仅五个 shortcuts 改变。没有修改其他 worktree，也没有把并发新增攻略及其派生页计入本轮影响范围。

- **2026-11-13 手机建造正文维护**：编辑前后普通生产构建均为 1115 页、1120 HTML；SEO 均因既有 119 项标题截断及 84 项跳转链接退出 1，完整诊断集合相同，五语 mobile-controls 无命中。使用 `pnpm exec astro build` 跳过无关 extract，生成 JSON 精确哈希全部未变；53,399 内链零断链、check 0 errors/0 warnings、维护单篇五语逐节通过。产物比较仅 21 个 HTML 改变，含五篇正文及首页、索引、相关推荐同步。本站交互未改，不将游戏操作说明更新当成本站交互变更。

- **2026-11-12 v36 正式响应 SEO 复核**：普通生产产物从 1115 HTML / 1105 可索引页增加至 1120 / 1110；SEO 均退出 1，含相同的 119 项标题截断及 84 项跳转链接，完整诊断新增/消除均为 0。53,399 内链零断链，完整 e2e 521/521，check 0 errors/0 warnings；生成 JSON 全部精确哈希不变。构建与外置 e2e 配置跳过无关 extract；对普通最终产物逐页比对后记录 932 个受影响 HTML/XML URL，不把共享版本标识变动漏报为仅五篇正文。

- **2026-11-02 v35.9 教程范围维护 SEO 基线**：1080 个可索引页、1090 HTML 的编辑前后生产构建，SEO 均退出 1，完整诊断集合一致，为 115 个标题截断及 30 个跳转链接，新增 0。原因是既有全站内容问题；不能沿用 11 月 1 日的 113 计数。版本审计 5/5、核心 95/95、check 0 errors/0 warnings、1085 页构建及 51907 内链通过。1093 个 HTML/XML 仅五个版本页变化，生成 JSON 精确哈希不变；不把全站 SEO 非零结果记为 PASS。

- **2026-11-01 新手教程联盟事实维护**：普通生产基线和最终均为 1075 HTML / 1065 可索引页；SEO 退出 1，完整诊断集合仍为 113 个标题截断和 30 个跳转链接，新增/消除均为 0。根因是既有全站内容诊断，本次五语目标页均未命中。单篇维护审计、95/95 核心审计、5/5 版本契约、check 0 errors/0 warnings、1070 页构建及 51211 内链检查通过。HTML/XML 精确哈希仅五个教程页改变，所有生成 JSON 哈希未变；纯正文修正不需要运行交互 e2e。

- **2026-10-30 v35.7 响应 SEO 基线复核**：普通生产基线与最终均为 1045 HTML / 1035 可索引页；SEO 退出 1，包含相同的 113 个既有标题截断和 30 个跳转链接，完整诊断集合差异为 0。根因仍是既有全站内容诊断，不是本次版本响应新增缺陷。完整 e2e 516/516、49,714 内链零断链；三节五语正文均至少 401 词（中文另用 Intl.Segmenter），所有生成 JSON 精确 SHA256 未变。使用 `pnpm exec astro build` 跳过无关 extract，未恢复或覆盖数据。

- **2026-10-28 v35.6 响应 SEO 基线复核**：普通生产基线与最终均为 1020 HTML / 1010 可索引页，SEO 退出 1，包含 113 个既有标题截断和 30 个跳转链接；`--verbose` 完整诊断集合前后一致。非零原因是既有全站内容诊断，不是本次正式版本响应新增问题。完整 e2e 516/516，48,537 条内部链接零断链，所有生成 JSON 精确 SHA256 未变；正文维护继续用 `pnpm exec astro build` 跳过无关 extract。

- **2026-10-27 v35.5 响应 SEO 基线**：普通生产基线为 1010 HTML / 1000 可索引页，SEO 退出 1，包含 112 项既有标题截断和 30 项跳转链接；这是全站既有诊断，不是 v35.5 内容失败。交付前逐项比较最终完整诊断集合，不以发布成功或 e2e 通过声称全站 SEO PASS。本轮只改正文、首页摘要与版本配置，构建沿用 `pnpm exec astro build`，生成 JSON 保留精确基线。

- **2026-10-26 rebase 后手机表格回归**：新 main 的四列 80% 阈值表使 DE/NL 在 390px 横向溢出，全套 514/516。五语该表增加带名称、可聚焦的局部横向滚动区域，保留全部事实和原无溢出断言，再跑全套。记录补丁曾因猜测标题上下文失败，读取精确标题后重试。

- **2026-10-26 搜索恢复最终验收**：HEAD 快照与最终普通构建均为 1010 HTML / 1000 可索引页。SEO 既有 113 标题截断 + 30 跳转链接，最终 112 + 30；完整诊断集合新增 0、消除 1，仍退出 1。链接 48058 条零断链；最终完整 e2e 516/516。纯内容构建使用 `pnpm exec astro build`，临时测试配置只调整独立端口与跳过无关 extract，生成数据无改动。

- **2026-10-26 搜索恢复手机排版**：首轮 515/516，德语 First Match 新增 Overtime 表格因长词最小宽度 424.25px 超过 390px 视口，整页横向溢出。通过浏览器测量实际越界元素后，为该表增加有名称且可聚焦的局部滚动容器；保留原页面宽度断言并完整重跑，不放宽测试来掩盖溢出。

- **2026-10-26 重复 H1 维护 SEO 复核**：1005 HTML / 995 可索引页的普通生产基线为 109 个标题截断、2 个双 H1。删除德语 Ommatrypta 和荷兰语 public-special-lobbies 正文中与 DocLayout 重复的 H1 后，十个对应五语页面全部单 H1；全量 HTML/XML 哈希仅两页改变，完整诊断集合仅减少这两项。SEO 仍因同一批 109 个既有标题截断退出 1，不能报告全站 PASS；正文和模板都输出标题是本次双 H1 的根因，不需要修改模板或刷新事实核验日期。

- **2026-10-25 v35.4 正式响应 SEO 复核**：普通生产基线与最终均为 990 HTML / 980 可索引页，SEO 退出 1，诊断为 104 个标题截断、2 个双 H1（`de/guides/ommatrypta/`、`nl/guides/public-special-lobbies/`）。完整诊断集合相同、新增零。不能沿用上轮仅一个双 H1 的计数，也不能称全站 PASS。版本配置更新同时改变共享 FreshnessSummary 的站点当前基线，必须据普通产物哈希列出全部影响 URL，不能只统计五语主答案。

- **2026-10-24 v35 版本维护回归**：首轮完整 e2e 为 455/460，五项失败均因 mobile-app-download 测试把 `latestOpenFrontRelease.tag` 当成页面核验范围；正文明确保留 v0.35.2 来源，而全站配置已到 v0.35.3。测试改为从每语 `freshnessSummary` 读取实际证据 tag，继续断言正文与两条官方 Release 链接，避免为了追随全站版本伪造独立答案核验日期。版本审计的旧 v34 战速、MIRV 与地图合同另按真实 v35 Release 功能替换，保留三节、逐节门槛、五语与来源检查。修正后全套 460/460；普通生产基线与最终 SEO 均为 104 个标题截断加 1 个 NL 双 H1，完整 105 项诊断集合相同，审计仍退出 1，不宣称全站 PASS。

- **2026-10-23 外置 Playwright 配置**：配置放在 automation cache 时，webServer 默认工作目录跟随配置目录，导致 `pnpm exec astro build` 找不到项目并退出 1。外置配置必须显式设置项目绝对 `testDir` 和 `webServer.cwd`，并配置一致的预览端口；修正后从头重跑。正文维护仍可用 `pnpm exec astro build` 跳过无关 extract，且核对生成 JSON 精确 hash。

- **2026-10-23 完整回归既有版本滞后**：首轮完整结果 453/460。五语 mobile-app-download 仍链 v0.34.22，而既有用例要求当前 v0.35.2；实际读取新 tag README、iOS 文案和 Release 空 assets 后才更新正文边界与日期。另外两项是地图池硬编码遗漏已提交的 132，及 provenance 硬编码旧 v34；保留地图数量/关键 ID 校验并增加唯一 ID 检查，来源面板断言按记录的元数据版本与 checkout SHA 校验。不得改写生成数据来迁就旧测试。

- **2026-10-21 正式改键维护 SEO 复发**：普通生产基线与最终均为 935 HTML / 930 可索引页，97 个标题截断加 1 个 NL 双 H1，SEO 审计仍退出 1；完整 98 项诊断集合完全相同。十个直接维护答案没有命中，受相关推荐排序影响的 NL ranked-mode-rating-system 保留其既有截断问题。正文维护使用 `pnpm exec astro build`，完整 e2e 的私有配置同样跳过 extract；生成 JSON hash 前后相同，不需要恢复文件。

- **2026-10-20 核弹切地维护 SEO 基线**：普通生产基线为 920 HTML / 915 可索引页，97 个标题截断加 1 个 NL 双 H1，审计退出 1。最终须比较完整诊断集合，不能沿用旧运行的 88 项或称全站通过。纯 MDX 维护可直接执行 `pnpm exec astro build`，保留已验证生成数据；无需为了正文检查先刷新无关上游数据。

- **2026-10-15 改键维护 SEO 基线**：编辑前与最终普通生产构建均有 88 项（87 个标题截断、1 个 NL 双 H1），完整问题集合相同；十个维护答案路由均未命中。命令退出 1 的根因是既有内容缺陷，不能报告为全站 PASS，也不能沿用 10 月 14 日的 83 项计数。

- **2026-10-11 版本维护恢复记录**：调用猜测的 pnpm script 因脚本不存在失败；读取 `package.json` 确认真实脚本后恢复。后续 Production 被其他任务五语草稿阻塞，未运行正式内容验收，不把脚本名核查记为验收通过。

- **2026-09-08 本轮 SEO 审计记录**：修正移动安装页的五语专用标题后，`audit-seo` 曾报告两个既有页面的生成省略号（`fr/team-spawn-formation`、`nl/annexation-enclosure`）。
- **2026-09-28 复发：新增德语攻略的 frontmatter 标题会在套用栏目模板后触发生成省略号**：`pnpm seo:audit -- --verbose` 报 `Title contains generated truncation` 时，应先区分新增路由与既有基线；缩短新增页标题但保留核心检索词，重建后确认该路由不再出现，再记录剩余既有告警。不能只看 frontmatter 标题本身的长度。

仅在任务涉及本主题时读取。规则从 2026-08-20 的项目级 `AGENTS.md` 逐条迁移；原始快照见 [归档](../archive/AGENTS-through-2026-08-20.md)。

来源范围：`路径与验证` 原章节。

## 规则

- **2026-10-14 Overtime 维护基线**：编辑前全站 SEO 已有 83 项问题（82 个省略号标题、1 个 NL 双 H1），命令退出 1。维护必须比较编辑前后完整问题集合，单独报告目标页是否新增问题，不能把旧记录的 72 项标题或全站退出 1 当作当前通过证据。
- **2026-10-14 Windows 渲染核验脚本**：缓存脚本用 `await import(require.resolve('parse5'))` 导入绝对 Windows 路径时，Node 将 `C:` 当作 URL 协议，报 `ERR_UNSUPPORTED_ESM_URL_SCHEME`；改用 `pathToFileURL(require.resolve('parse5')).href` 后恢复。项目生产依赖和源码无须修改。

- **2026-10-09 检查范围与缓存冲突记录**：本轮 `astro check` 曾扫描并发任务尚未闭合的 `cache/zh-s2.mjs`，以模板字符串语法错误失败；将 `.cache`、`cache`、`_` 临时目录排除后检查恢复。随后同时执行 Astro check 与 Playwright 内置 build，在共享 `node_modules/.astro/data-store.json.tmp` 重命名时触发 EPERM；同一 checkout 的 Astro 同步、检查与构建必须顺序执行，先等现有进程退出再重跑。不得删除另一任务的草稿或结束其构建来掩盖冲突。
- **2026-10-09 全站 SEO 基线**：审计 815 HTML / 810 可索引页时，报 72 个标题生成省略号、1 个双 H1、10 个需跳转链接。对旧 HEAD SEO 函数及对应旧文章逐项复核，72 个标题与旧输出完全一致，其余 11 项正文未改；本批 76 个影响 URL 无命中。保存私有详细日志与 baseline-check，不把全站审计退出 1 写成通过，后续按独立修复批次处理。
- **2026-10-09 旧 e2e 合同校准**：初次完整套件 428/430 通过，失败为地图总数断言仍只接受 117/119（任务开始时和 checkout 4e83752 已为 123），以及 First Match changefreq 仍断言 daily（既有配置为 monthly）。保留地图关键 ID/总数一致性及 sitemap 完整性保护，更新实际支持的范围与频率后重跑全套。

- 若 `pnpm exec astro check` 报 `src/components/FormulaBlock.astro` 中 `ItemInput` 不能赋给 `{ name: string; expr: string }`，这是当前全局基线类型错误；不要误判为无关页面改动引入。仍应确认本次文件没有新增诊断，并可用 `pnpm exec astro build` 验证静态路由是否能完整生成，同时将该基线错误另行修复。
- **静态链接审计要把 Astro 的顶层 404 当作特殊产物**：即使 `trailingSlash: 'always'`，`/404/` 仍可能生成 `dist/404.html` 而不是 `dist/404/index.html`。解析尾斜杠路由时应同时接受两种候选文件。
- **Cookie 设置从“允许统计”改回“仅必要功能”时必须立即停止当前页 Analytics**：不能只改 `localStorage` 等待下次导航。应设置 `ga-disable-<MEASUREMENT_ID>`、发送 denied consent update、移除动态 Google tag，并用 e2e 覆盖 allow → essential 的撤回路径。
- **`astro check` 会一起检查 `e2e/*.ts` 的 TypeScript**：Playwright 的 `page.evaluate` 即使运行正常，直接访问 `window['自定义属性']` 仍会触发 `ts(7015)`。对 `ga-disable-*` 等自定义全局属性使用局部交叉类型声明后再读取，不要依赖运行时宽松行为。
- **补攻略视觉内容时不得伪造游戏截图**：优先用真实可核验截图；没有真实素材时，可基于现有数据和编辑规则制作 HTML/CSS 代码原生解释图，并为五语页面增加内容完整性 e2e。
- **最终回归的 prebuild 会反复刷新 `_meta.json.generatedAt`**：若数据、`upstreamVersion`、`upstreamCommit` 与配置值都没变化，最终 amend 前应移除仅时间戳变化的噪声；不要手改生成 JSON，使用针对该文件的已知基线恢复，并确认首次有效 extract 的 commit/版本元数据仍保留。
- **`pnpm <script> -- --flag` 可能把独立的 `--` 原样传给 Node 脚本**：自有 CLI 的参数解析应容忍独立 `--`；验证时也可用 `pnpm run <script> --flag`，不要假设分隔符一定会被 pnpm 吃掉。
- **Astro 内联脚本若渲染在目标 DOM 之前，不能立即 `querySelector` 后据此自删或绑定行为**：组件放在 `<main>`/`<article>` 前时，脚本会先执行并把“尚未解析”误判为“不存在”。统一在 `DOMContentLoaded` 后初始化，或把脚本移到目标 DOM 之后；对应 e2e 必须覆盖组件实际出现和交互绑定。
- **多语 SEO title 的长度保护不能直接回退到原始 H1，或把点击利益点一起丢掉**：长标题先去掉破折号/冒号后的副标题，再重新套用对应栏目模板；e2e 同时断言本地化利益短语和最大长度，避免“长度合格但搜索意图退化”。
- **2026-09-03 复发：MDX frontmatter 的纯文本值只要包含冒号加空格，就必须用引号包裹**：例如英文 `description: "... guide: ..."`；否则 YAML 会把冒号后的内容解析成嵌套映射，`astro check` 报 `bad indentation of a mapping entry`。
- **本环境访问 `support.google.com` 可能在浏览器和 `curl.exe` 两条链路同时超时**：做 AdSense/Publisher 政策审计时先使用短超时探测；若重复超时，不要循环重试，明确记录无法在线刷新官方正文，并使用项目内最近一次注明日期的官方来源快照，提醒申请前在可访问网络中复核。
- **临时 Node 调试代码不能用 `eval()` 执行静态 `import`**：`eval` 不支持模块级静态导入；改用 `await import()`，并从项目实际安装的 `@playwright/test` 导入浏览器能力，不要假设存在可直接导入的顶层 `playwright` 包。
- **Playwright webServer 不要复用本机通用 `localhost:4321`**：IPv4 与 IPv6 可能各被不同项目监听，测试会在错误页面、正确页面和 `ERR_CONNECTION_REFUSED` 之间漂移。使用项目专用的 `127.0.0.1` 端口（默认 4327，可用 `PLAYWRIGHT_PORT` 覆盖），并令 `reuseExistingServer: false`，确保每次测试启动自己的生产预览。
- **重写核心文章标题后要同步检查既有内容 e2e 的精确文案**：旧测试可能仍锁定扩写前的问句，导致正文事实正确但回归失败。对必须存在的概念优先断言稳定的语义短语或本地化正则，并在五语改稿完成后统一运行全套 e2e。
- **完整 Playwright 套件若只在 `browserContext.newPage` 建页阶段超时，且没有进入页面断言，先按资源争用处理**：用 `--workers=1 --grep <用例>` 单线程复跑失败用例；目标用例通过后再重跑完整套件。不要把 fixture 建页超时误判为对应页面内容回归，也不能仅凭定向通过就跳过最终全套回归。
- **临时 Node 调试脚本不要假设项目根目录存在可直接导入的 `node_modules/playwright` 或 `node_modules/playwright-core`**：pnpm 可能只在 `node_modules/.pnpm/` 中保存真实包目录；优先从项目已安装的 `@playwright/test` 导入浏览器能力，或先用 `pnpm why playwright` / `require.resolve()` 确认解析路径。
- **完整 Playwright 并行套件若阅读进度用例只表现为 `data-progress` 始终为 `0`，先排查首批 worker 的资源竞争/滚动帧调度**：`ReadingProgress` 用 `requestAnimationFrame` 合并滚动更新，并发长页面可能被 headless Chromium 后台节流。先用正斜杠路径执行 `pnpm test:e2e e2e/article-engagement.spec.ts --workers=1`；若单线程全过，不要改业务组件，应把这组依赖帧调度的断言放进 `test.describe.configure({ mode: 'serial' })`，再跑完整套件。
- **Feedlog v0.4.0 在 pnpm 严格依赖布局下缺少直接的 `@nuxt/kit` 声明**：其 `nuxt.config.ts` 顶层 `import { createResolver } from '@nuxt/kit'` 会让 `pnpm install` 的 `nuxt prepare` 报 `Cannot find module '@nuxt/kit'`。部署该版本时先添加与 Nuxt 匹配的精确 `@nuxt/kit` devDependency，再更新锁文件和构建。
- **e2e 已限定到某个 section 后，后代 `h2` 仍可能命中嵌套组件标题**：例如数值参考区内还包含来源面板，`[data-home-reference] h2` 会触发 strict-mode。断言区块自身标题时使用 `getByRole('heading', { level: 2, name, exact: true })` 或 `:scope > h2`，不要假设 section 内只有一个同级标题。
- **完整 Playwright 的 `browserContext.newPage` 资源争用在 `--workers=2` 下也可能换一批用例复发**：失败仍发生在 fixture 建页、且单线程定向用例通过时，不要继续试不同的中间并发；直接用 `pnpm test:e2e --workers=1` 做最终全套，避免反复生成随机三项超时。
- **2026-08-23 复发：`pnpm check:links` 只审计已经完成的 `dist/`，不会自动构建**：长构建仍运行时它可能对空目录报告 `0 HTML files` 且退出 0，这不算通过。必须先轮询构建到最终退出，再确认 HTML 数量大于 0 后运行链接审计；新工作树或清理产物后同样不能直接检查链接。
- **多语 e2e 核验严格数值或否定边界时要允许该语种的明确同义表达**：例如德语 `< 50` 可写 `weniger als 50` 或 `unter 50`；“不保证同一动作”也可能因单复数、`same` / `identical`、本地化词序或直/弯撇号而变化。用有限的本地化正则枚举等价表达，同时保留数字、比较或否定语义，不要为满足单一字面断言改坏自然正文。
- **`pnpm content:audit -- --strict` 的 240 字符限制按空行分隔的 Markdown 段落块计算**：仅插入软换行不会缩短审计段落；新增五语核心内容后若 `>240` 失败，应在自然句界处加入真正的空行拆段，并保留完整事实与断言。
- **MDX 渲染会把部分直撇号转换成弯引号**：Playwright 对法语 `d'abord` 等带撇号整句做 `toContainText` 精确字符串断言时，源码 ASCII 撇号可能渲染为 `d’abord` 而失败。优先断言不跨撇号的稳定语义片段，仍保留关键事实保护。
- **重分配相邻页面职责时同步更新既有内容完整性断言**：若完整按键表从攻略迁到速查页，旧测试可能仍锁定原表格中的斜杠、大小写或精确文案。应把断言迁到新的事实承载位置并补“表格数量/互链”合同，不能删除有效事实断言或为旧测试保留重复内容。
- **运行内容审计前先用 `rg --files scripts` 核对真实脚本名**：本项目的实现是 `scripts/audit-core-content.mjs`，不存在 `scripts/content-audit.mjs`。`pnpm content:audit` 已把核心审计固定为 strict；不要在由 `&&` 串联的 npm script 后追加 `-- --strict`，因为参数只会传给最后一个命令。需要绕开 pnpm 时运行 `node scripts/audit-core-content.mjs --strict`。
- **Astro content collection schema 位于 `src/content/config.ts`，不是 `src/content.config.ts`**：审计 schema 或 SEO 字段前先用 `rg --files src/content` 确认真实路径；不要把猜错的旧式路径与有效搜索根一起交给 `rg`，否则会以路径错误退出 2。
- **核心页更新 `freshnessSummary` 后必须同步内容 e2e 的摘要事实映射**：正文仍保留旧事实不代表顶部摘要还应断言旧关键词；`e2e/content-integrity.spec.ts` 应锁定当前版本最重要变化，并另用正文级断言保护未改变的历史事实，避免把正确的新鲜度更新误报成回归。
- **多语浏览器断言要以渲染后的排版字符为准**：Astro 的 Markdown 排版可能把法语源码中的直撇号 `'` 转成 `’`；Playwright 的 `toContainText()` 读取的是渲染文本，新增精确断言前先核对浏览器输出，避免把正确内容误报为回归。
- **局部 Astro 语法验证不要假设 Prettier 或传递依赖可直接使用**：本项目未配置 Astro Prettier parser，pnpm 也不会在根目录暴露传递依赖 `@astrojs/compiler`。优先用 `pnpm check` 或 `pnpm build` 验证 `.astro`；只有诊断脚本确有必要时才从已确认的 `.pnpm` 实际路径导入 compiler。
- **`astro dev` 首次请求若报 `Cannot split a chunk that has already been edited (... "import.meta")`，先区分开发态转换器与生产产物**：若同一工作树的 `pnpm check`、`pnpm build` 和 Playwright 生产预览均通过，这是 Astro/Vite 的按需转换故障，不是内容或静态构建失败。最终验收改用新鲜 `dist/` 上的 `pnpm preview`；只有任务明确要求修复开发服务器时，才单独诊断插件/缓存，不要为此改写正文或回滚有效内容。
- **`pnpm guide:audit` 不是全站攻略审计**：`scripts/audit-guide-delivery.mjs` 必须同时提供 `--slug` 与 `--source-pack`，缺参退出 1 属调用方式错误。全站内容和 SEO 收口分别使用 `pnpm content:audit`、`pnpm seo:audit`；只有核验单篇交付包时才运行 `pnpm guide:audit -- --slug <slug> --source-pack <path>`。
- **来源包研究与五语正文并行时，只在写作方确认所有目标文件完整后运行整套 `guide:audit`**：审计会同时读取五语页面；在某语言仍分批写入时启动会以标题/链接不足退出 1，即使 Research 子门禁已经 PASS。中途只记录研究子结果，最终必须在文件稳定后从头重跑完整命令。
- **2026-09-01、2026-09-03 复发：`pnpm seo:audit` 可能因脚本依赖 `parse5` 未在 pnpm 依赖树中而以 `ERR_MODULE_NOT_FOUND` 失败**：先运行 `pnpm install --frozen-lockfile` 恢复根级链接，再保留构建成功的 `dist/` 并运行审计；若依赖仍缺失，才用不依赖该包的静态 HTML 检查核验 canonical/hreflang，不要把它误判为页面 SEO 内容回归。
- **2026-11-25 worktree 依赖缺失复发**：新 worktree 初始没有 `node_modules` 时，`pnpm check` 会报找不到 `astro`，`pnpm seo:audit` 会报找不到 `parse5`。先运行 `pnpm install --frozen-lockfile`，再按顺序重跑检查与构建；本轮安装后两项恢复，SEO 剩余退出 1 仍是既有标题截断与重定向诊断。
- **搜索意图标题不能只以“没有省略号”为通过标准**：`getSeoTitle()` 会按冒号等分隔符压缩长标题，可能在法语等页面静默删掉 App、download、APK 之类的核心检索词。对明确承接查询的页面应检查最终构建 HTML 的 `<title>`；通用模板无法保留关键词时，在 `src/i18n/seo.ts` 的五语 `specialPaths` 中配置短而完整的专用标题，并用 e2e 锁定。
- **`@astrojs/sitemap` 的 `serialize()` 返回值必须使用插件导出的枚举**：在当前依赖版本中，裸字符串 `'daily'` 不能赋给 `SitemapItem.changefreq`，会让 `astro check` 报 `EnumChangefreq` 类型错误；导入 `ChangeFreqEnum` 并返回 `ChangeFreqEnum.DAILY`，不要用类型断言掩盖。
- **2026-09-14 复发：Playwright 的生产预览会再次运行 `prebuild` 并刷新生成元数据**：本轮 e2e 通过后，`src/data/_meta.json` 的 `generatedAt`、上游 checkout 和 `defenseMidpoint` 又被刷新，`maps.json` 也短暂移除两张地图。结束前必须读取实际生成值，再按任务开始时记录的基线精确恢复，并用普通 diff 确认没有残留数据变化。
- **2026-09-14 复发：完整 e2e 的地图池断言必须覆盖 live checkout 与内置 fallback**：本地 `OpenFrontIO` v0.34 test-release checkout 提取 117 张地图，而无上游目录时的内置 v34 fallback 保留 119 张；硬编码单一总数会让其中一种合法构建来源失败。断言应允许受支持的来源总数，同时验证 `meta.total === list.length` 与关键地图 ID。
- **2026-09-15 复发：更新多语 Release 边界后要立即重跑 `pnpm release:audit` 的逐节计数**：替换一段来源说明可能让原本刚好通过的语种跌到 400 词；必须补充真实版本边界信息并从头复跑，不能用总字数或编辑前计数代替。
- **2026-12-07 v37.3 复发：替换首段时核对历史事实自己的语种断言**：中文和德语首轮因匿名相关词仅在旧首段命中而未过；中文明确保留“匿名模式”，德语改用正文已有 `anonymen Teamlobbys`。未改动历史版本边界。
- **2026-12-07 v37.3 产物差异**：Playwright 预览会注入测试用 CMP 和反馈配置，与普通生产构建逐页比对会扩大影响范围。用同样的生产环境与提取来源分别构建前后版本，等入口产物完成后再比较；详细 SEO 对照同时保存 stdout/stderr，审计问题写在 stderr。
- **2026-12-07 完整 e2e 复发**：首页优先卡仍断言旧 HUD 文案；加时测试仍断言已被上一批维护替换的 v0.34.25 来源和日期。分别同步当前首页摘要与加时攻略自身的 v0.37.2 核验锚点，不把站点最新版本当作旧攻略核验版本。
- **2026-10-10 大厅链接维护验收记录**：首次完整 e2e 433/435，新增测试的 H1 定位和中文 `lang` 假设与现有页面不符；使用 `article > header h1` 与 `zh-CN` 后完整重跑 435/435。SEO 审计退出 1 的剩余 73 项为既有问题（72 项省略号标题、1 项 NL 双 H1），本轮十项 redirect href 已消除；报告须区分局部修复通过和全站审计未通过，不把既有内容问题归为基础设施失败。
