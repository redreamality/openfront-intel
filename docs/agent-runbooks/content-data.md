# 内容、数据与多语 runbook

- 2026-12-28：将工厂攻略末节的源码说明压缩为来源链接后，法语、荷兰语分别只剩 387、370 词。补充失去沿海工厂后如何保护最后一站的情境，再逐语检查所有小节。

- 2026-12-23：德语 MIRV 提示超过 `audit-core-content` 单段 240 字符限制，导致 94/95。按纯文本缩短后 95/95；单篇长文审计不覆盖这一上限。

- 2026-12-18：v38 中文只写“双倍经验”导致共享 XP 标识检查失败，补上游戏名称 Double XP 后三系列 15/15 通过。发布前复查发现同轮新增正式补丁，更新当前 pin、首段及来源后重新审计。

- **2026-12-17 复核恢复**：五语段落定位漏计标题段，前置断言在写入前中止，按 Safari 和 Android 实际段落核对后生成。Apple iPad 帮助首次 HTTP 429，单次重试 200 并确认 Web App 选项。SEO 非零按完整基线比对。

- **2026-12-17 手机入口复核**：独立 worktree 的相邻目录没有 `gsc-cli`，默认路径查找失败。确认实际 `gsc_cli.py` 存在后，在当次进程指定 `GSC_CLI_DIR`，取回 schema 2 Web final。官网首屏 HTML 未命中商店 URL 不能证明商店不可用；直接核对 Steam 商品页，浏览器选项分别以 Apple 和 Chrome 帮助为准。

- **2026-12-16 版本卡片维护**：首个多文件补丁把实际不相邻的翻译键当作相邻上下文，原子拒绝且未写入；读出完整键顺序、拆分锚点后恢复。系列文章的 `pubDate` 不是当前补丁日期；列表保留系列排序，用有明确标签的 `updatedDate ?? pubDate` 表示文章日期，并以 UTC 渲染日期字段。
- **2026-12-16 首页来源复核**：五语首页的旧 `src/core` 路径在提交快照与实际生产 checkout 均已迁移，查询旧路径返回 404。用两个 checkout 的递归树确认 `packages/engine-lib/src/configuration/Config.ts` 和 `packages/engine/src/game/Game.ts` 后修正链接，不改生成快照或重标数据的核验范围。

- **2026-12-08 v37.4**：五语补丁的第一个多文件补丁把荷兰语第二句的实际断句误写成同一句，工具原子拒绝。复读目标后按各语准确标题与短锚点分批插入，原 v37.3 段落保持原样，五语版本审计通过。

- **2026-12-08 版本笔记中的 MDX 组件**：新增顶层单行 `import` 后，`release:audit` 将导入语句当作 v37 五语首段，导致直接答案误报；审计跳过导入后仍对实际首段检查全部事实信号。测试文件也应先从 `rg --files e2e -g '*release*'` 定位，现有 v37 流程仍在 `release-v36.spec.ts`。

- **2026-12-03 同名正式 tag 复核**：仅比较 `v0.36.12` 字符串会漏掉正式正文、发布时间和 tag commit 的变化。重新读取正式 Release 正文与 tag commit 后，补齐五语 Steam 显示变化。首次按猜测路径查找 release 审计脚本失败；用 `rg --files scripts` 找到实际的 `scripts/audit-latest-release.mjs`。
- **同轮静态渲染复验**：中文首段先写 Steam、后写 Jingle Jam，不能用英语词序匹配五语。提取首段后独立核对平台、活动、日期和正式链接。

- **2026-11-30 五语开局案例事实维护**：v0.36.9 的 `EngineConfig.ts` 已迁到 `packages/engine/src/configuration/`；尝试旧 `src/core/configuration/` 得到 404，改读正式 tag 的递归树后成功。五语机械替换首轮因荷兰语原句无 `om` 命中保护，检查真实句子后修复；写入前先验证五语旧句均只出现一次，首轮没有部分写入。

- **2026-10-25 v35.4 补丁恢复**：两个手工补丁分别把长段首句当成完整行、猜测中文标题，导致 apply_patch 原子校验拒绝；均无部分写入。读取真实完整行和标题后拆成小补丁恢复，五语版本审计通过；禁止以补丁失败推断内容缺失。

- **2026-10-23 禁运维护读取恢复**：来源包实际名为 `2026-09-23-embargo-timing-trade-control-community-source-pack.md`，不能从 guide slug 推导文件名。先枚举真实路径再读取。`apply_patch` 不允许同一补丁同时删除并新建同一路径；首个补丁原子拒绝，按删除与新增拆成顺序调用后恢复。后续来源包补丁猜测标题同样原子拒绝，读取真实首行后恢复；没有部分写入。

- **2026-10-23 RSS 读取恢复**：真实 RSS 源文件为 `src/pages/rss.xml.js`；猜测 `.ts` 扩展名导致读取失败，按枚举得到的 `.js` 路径读取后恢复。应等待文件枚举结果再发起依赖读取。

- **2026-10-21 正式 v35 改键维护**：核心审计首轮 90/95，五语 hotkeys 的 `version` 与 `fresh` 均失败，正文与段落检查通过。根因为审计器版本集合和 freshness 正则只接受 v33/v34；在核验正式 v0.35.2 Release/tag 后同步允许 v35，保留旧内容边界与其余门槛，再完整重跑。不能把这类版本合同滞后误报为正文不达标。

- **2026-10-20 核弹切地维护恢复记录**：首轮单篇审计发现英文地图小节在删去错误推论后剩 386 words；补充有依据的接收后防守与共享前线判断，五语稳定后重新审计。原文的 18 格固定增加 9 gold/tick、辐射归投弹者、只按边界选接收者均属源码误读，维护须同时核对场景与表格，不能只升级版本标签。首次大补丁含未匹配的旧句导致原子校验失败；按实际上下文拆分补丁后恢复，没有部分写入。

- **2026-10-15 改键维护复发记录**：英、法新增改键说明各有一个段落超过严格审计的 240 字符限制，首轮 93/95；按“设置入口”和“默认值/本地映射”拆成自然段后 95/95。没有删除事实或改写 AGENTS.md。

仅在任务涉及本主题时读取。规则从 2026-08-20 的项目级 `AGENTS.md` 逐条迁移；原始快照见 [归档](../archive/AGENTS-through-2026-08-20.md)。

来源范围：`路径与验证` 原章节。

## 规则

- **来源面板必须区分“提取 checkout”与“编辑验证范围”**：`_meta.upstreamCommit` 记录本次 extract 使用的源码 checkout，`_meta.upstreamVersion` 仍表示编辑验证范围/内置 fallback 版本；不得暗示该 commit 就是 vXX 对应 tag。源码链接可以指向 checkout，但文案必须明确两者含义。
- **核验机制数据前先用 `rg --files src/data` 确认可用生成文件**：项目不存在 `src/data/mechanics.json`；机制数值分布在 `formulas.json`、`structures.json`、`units.json`，机制解释则位于对应页面与上游源码。不要根据文件名猜测路径。
- **需要解析 Neon CLI JSON 时要隔离交互提示和日志**：先固定组织与非交互参数，再校验输出确实是 JSON；不要让组织选择、认证提示或状态日志污染后直接交给 JSON 解析器。
- **`neonctl connection-string --output json` 仍可能返回裸 `postgresql://...` 文本**：不要无条件交给 `ConvertFrom-Json`；先检查输出是否以 `postgres` 开头，只有确实是 JSON 时才解析对象或字符串格式，否则会报 `Invalid JSON primitive: postgresql`。
- **多语内容完整性审计不要给中文与拉丁语种套同一个字符长度门槛**：中文信息密度更高，统一阈值会制造假失败。按语种设置最小值，并继续单独校验版本号、必备事实和非空摘要。
- **核心内容严格审计会把超过 240 字符的单个段落记为失败**：新增法语、德语、荷兰语等长句时，把规则边界、导流和页面职责拆成自然的多个短段；不要为了通过审计删除事实或缩成含义不完整的一句。
- **GSC OAuth `token.json` 缺失时不要在无头自动化中反复触发交互授权**：确认 token 不存在后立即回退最后有效缓存，明确记录截止日与未刷新状态；授权必须由用户在可见终端运行 `gsc_cli.py auth` 完成，后续自动化再恢复刷新。
- **版本边界审计不能只搜索能力词组合而忽略否定语境**：例如“普通 Host UI 没有固定队伍按钮”是正确边界，粗糙正则会把它误报为能力声明；应只匹配明确的错误肯定陈述，或先排除 `没有`、`未`、`does not`、`no` 等否定上下文。
- **最新正式 Release 只在 `src/config/openfront-release.ts` 写一次 tag**：series、展示版本、Release URL、五语首页 Hero/优先路径和来源面板都必须从该配置派生；升级后运行 `pnpm release:audit`，用静态契约核验五语 frontmatter、核心章节、事实信号、官方来源与 `{series}` 占位。
- **2026-09-06 复发：写入五语正文链接前先从现有内容文件确认集合与公开路由**：例如 `population-growth.mdx` 位于 `src/content/guides/<lang>/`，公开路径是 `/guides/population-growth/`，不能根据主题属性猜成 `/strategies/`；用 `rg --files src/content` 找到文件，再按对应 collection 路由写五语链接。
- **正式 tag 的源码链接须核对真实树路径**：2026-09-20 五语恢复页曾把 MIRV 计数实现误链到不存在的 `src/core/Stats.ts`；`v0.34.11` 的实现位于 `src/core/game/StatsImpl.ts`。写来源链接前用 `git ls-tree` 或 `git grep` 在对应 tag 核实路径，不能从类名推目录。
- **社区来源访问失败要保留失败模式并切换可核验入口**：2026-09-22 研究中 Reddit HTML/JSON/RSS 直连均返回 HTTP 403，YouTube timed-text/player API 返回 bot/sign-in 检查；使用可公开读取的 Arctic Shift Reddit 归档和 YouTube 页面章节/描述继续取证，并在来源包写明 canonical URL、访问限制和未使用字幕/数字结论。不要把搜索摘要或未核验转述计为实际来源。2026-09-29 复发：三个 canonical RSS 均为 403，Arctic Shift 两次宽搜索超时；改用帖子 exact-ID 与 `link_id` 评论接口后取得完整正文和回复。2026-10-02 再次出现 Reddit API 422/525；改用浏览器实际打开可访问的 canonical 讨论并记录访问限制，未把失败响应或搜索摘要计入来源。
- **2026-09-27、2026-09-29 复发：五语文件和来源包未稳定前不要运行完整 `guide:audit`**：缺少语种或 H2 时运行会以预期的未完成状态退出 1，不能提供有效交付结论。2026-09-29 在仅 en/zh 稳定时再次触发，fr/de/nl 以 ENOENT 失败；先用局部计数检查草稿，五语、8 个 H2、表格、互链、frontmatter 与来源包全部稳定后，再运行完整单篇交付审计。
- **2026-11-28：`guide:audit` 的内链计数只认正文 inline markdown 链接**：内链正则 `\[[^\]]+\]\(\/(?!\/)[^)]+\)` 只匹配正文 `[text](/…)` 形式的绝对内部链接，frontmatter `related:` 字段不计入。首次审计若全语 `links 0`，说明把相邻 guide 写成裸词（如 `guide`、`指南`、`handleiding`）而非链接；须把 4 个相邻 guide 引用改写成 `[anchor](/guides/<slug>/)` 再重跑审计。各语言定位锚点用词不同：en `guide`、zh `指南`、fr `guide`、de `Leitfaden|Guide`、nl `handleiding|Leiding`（nl 不用 `gids`）。
- **2026-12-09：MDX 正文中的 `{name}`/`{effect}` 占位符必须转义为 `{"{name}"}`**：Crowd Control 指南五语正文引用游戏内 UI 字符串 "Connected as {name}" 与 toast "{name} sent {effect}!"，MDX 把裸花括号解析为 JSX 表达式，`pnpm build` 在 `_createMdxContent` 报 `name is not defined` 并中止。写任何引用含花括号 UI 文案的 MDX 前先转义；构建失败信息指向 MDX chunk 时优先检查正文花括号。
- **2026-12-09：`guide:audit` 的小节词数与 `verify-1500-floor` 是不同管线**：audit 的 `plainText` 会剥离表格行 `|`、列表符号和标题前缀后再计数，同一文件在两个脚本下的小节计数可差 20–30 词。审计报 `h2 sections` 某节 LOW 时，用 audit 自身管线（或镜像脚本）逐节复核，不要只看 floor 脚本的计数。
