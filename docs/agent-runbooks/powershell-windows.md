# PowerShell 与 Windows runbook

- 2027-01-01：运行清单在 `openfront/cache/runs`，漏掉 `cache` 会误报目录不存在。读多个 runbook 用明确路径数组，花括号会被解析成脚本块。`rg` 零匹配退出 1，脚本参数直接查 `scripts/fetch-search-console.mjs`。
- 五语价格阶梯若共用一串数字，按语言索引会越界。恢复时对本轮已登记的内容从 HEAD 重建并复核五语。`rg` 不接 PowerShell 的 `-ErrorAction`，文件筛选用 `-g`。SEO 非零时本轮基线和交付均为 145 个截断标题、1 个多 H1 和 88 个跳转引用，逐条比对一致。

- 渲染探针核对法语千位数时，Python 生成的 JS 正则曾双重转义空白，导致 `9 500` 与 `48 800` 误报；比对前规范化数字。NL 运输船页的正文 H1 与模板标题重复，单篇审计不会发现，须另查渲染后的 H1 数量。

- 2026-12-31：WSL 没有 Windows 的 `rg`，切回 PowerShell 并用 `rg -g` 过滤脚本目录；在 `uv run` 后显式写 `python -X utf8`。独立 gsc-cli 没有 pyproject，按桥接脚本使用其 `.venv/Scripts/python.exe`，避免缺 `platformdirs`。正式测试文件名含 `.test.ts`；替换多语段落后同时比较标题和逐节字数，避免德语段落偏移吞掉小标题，或法荷、英法算例低于 401。

- 2026-12-30：`rg -Encoding utf8` 会把 `ncoding` 解析成 `-E` 的编码名。UTF-8 文件直接用 `rg` 默认编码；指定编码用 `--encoding utf-8`。`-Encoding` 留给 `Get-Content`。

- 2026-12-26 复发：PowerShell 不展开花括号路径，`cut` 也不可用。用 `rg` 搜真实目录并以 `-g` 限文件，截短用 `Substring`。`whatsNew` 是扁平 JSON 目录。GSC 默认只有 7 天，28 天报告显式传 `--days 28` 并核对起止日。

- 2026-12-25 复发：`gh pr create` 的单引号正文含弯撇号时命令未执行。先查精确 head 无 PR，再把正文写入 UTF-8 文件，用 `--body-file` 创建。

- 2026-12-25：向 `rg` 传入含花括号或星号的路径未展开，改用真实目录和 `-g`。隔离 worktree 默认兄弟目录也没有 `gsc-cli`，显式设置本机已有的 `GSC_CLI_DIR` 后 OAuth 拉取成功。

- 2026-12-23 复发：本机没有 GNU `cut`。限制搜索行宽用 `rg --max-columns 160 --max-columns-preview`，只看路径用 `rg -l`。
- 同轮 `rg scripts/audit*` 再次触发错误 123，改用 `rg ... scripts -g 'audit*content*.mjs'`。What's New 的内部条目是 JSON，限定 Markdown 会漏掉全部条目。
- **2026-12-22 工厂机制核验**：`Select-Object -Index (222..278),(388..407)` 生成嵌套数组，无法转换为整数索引。用 `-Index ((222..278)+(388..407))` 合并区间。v0.38.3 的旧 `src/core` 路径无匹配时，先从 tag 树定位 `packages/engine` 与 `packages/engine-lib`。

- 2026-12-19 复发：`rg` 参数里的 Bash 花括号列表触发 PowerShell 解析错误，直接传 `e2e/release*.*` 也触发 Windows 123。改用实际目录和 `-g` 文件过滤。

- **2026-12-15 复发**：`docs/search-console*` 和 `src/components/Home*` 作为 `rg` 路径参数触发 OS error 123。改用已确认的具体文件，或目录加 `--glob`，成功定位 GSC 脚本和首页版本卡。

- **2026-12-04 首页组件定位**：`rg` 路径参数 `src/components/Home*` 或 `e2e/whats-new*` 返回 OS error 123；改从真实目录搜索并用 `--glob` 后核验五语首页和页面用例。否定匹配的 `rg` 退出 1 仅代表没有匹配项，不是读取失败。文档补丁若因长段或标题上下文不匹配被拒绝，改用已核实的短标题定位并拆分，避免误伤其他文件。

- **2026-12-02 正式版本文件定位**：再次将 `scripts/audit-release*` 当成 `rg` 路径，Windows 返回 OS error 123，掩盖了同命令的其他匹配。改用真实文件 `scripts/audit-latest-release.mjs` 并分别核对退出码后恢复；未知文件名应先用 `rg --files scripts`。

- **2026-11-29 五语内容维护**：PowerShell 会把法语弯撇号 `’` 当作单引号定界符；用单引号包装含 `d’or` 的文本会触发 `ParserError`，脚本未执行。改用不含变量的双引号字面量，保留原字符，重新通过基线和定位断言后再写入。
- **2026-12-04 复发**：manifest 校验摘要中的弯撇号同样中止了 PowerShell，改用 ASCII 摘要后重跑并逐项核对生成文件哈希。逐 URL 报告统计先筛掉表头与空行，再调用 `.Trim()`，避免对缺字段行报空值错误。

- **2026-11-21 核弹兼并维护读取恢复**：第一次读取把 slug 猜成 `nuke-cut.mdx`，文件不存在；通过 `rg --files src/content/guides/en` 找到真实 `nuke-cut-territory-annexation.mdx` 后继续。根因是未先确认文件名，不是内容缺失或网络故障。未修改 AGENTS.md。

- **2026-11-19 版本响应检索复发**：`rg` 路径误写 `src/i18n/shortcuts*`，触发 Windows os error 123；从真实 `src/pages` 目录使用 `--glob shortcuts.astro` 重新定位五语速查页后恢复。初次 memory 全量输出过大被截断，随后按最新热状态读取。未改 AGENTS.md。

- **2026-11-17 回放维护检索复发**：`rg` 路径误用 `src/content/guides/*/train-network.mdx`，触发 os error 123；恢复为真实目录加 `--glob train-network.mdx` 后成功。该候选未修改，随后按正式 Release 定位并维护已有回放答案。荷兰语 freshness 原文为 `100 (solo)`，补丁误写 `100 (singleplayer)` 导致多文件补丁原子拒绝；确认无部分写入、重读实际行后恢复。首轮 memory 全量读取输出被截断，改读最新热状态；未读取归档或改写 AGENTS.md。

- **2026-11-16 Ranked FFA 维护读取恢复**：把猜测的 `src/components/ArticleStatus.astro` 与真实文件混入同一 `rg`，导致 os error 2；恢复为读取已确认的 `DocLayout.astro` 和 `FreshnessSummary.astro`，状态与展示实现均已定位。另一次 Release GET 成功后，登记脚本重复 GET 遇 TLS handshake timeout；只重试一次取得真实正式正文与双游标。没有将失败解释为无版本变化，没有修改 AGENTS.md。

- **2026-11-01 联盟维护读取恢复**：`rg` 路径 `src/components/Home*` 再次因 Windows 不展开通配路径而报 os error 123，改为真实目录加 `--glob '*.astro'` 后恢复。另一次把 `diplomacy-betrayal.mdx` 猜为 guides 集合导致读取不存在路径；`rg --files src/content` 确认实际位于 strategies 后恢复任务。没有修改 AGENTS.md；应先确认集合和路径再进行依赖读取。

- **2026-10-30 版本维护测试定位复发**：搜索时猜测 `e2e/layout.spec.ts`，`rg` 报 os error 2；从真实 `e2e` 目录枚举后定位 `mobile-navigation.spec.ts`、`first-match-recovery.spec.ts` 等现有测试。其他有效匹配不能抵消路径失败，须保留该失败并按真实文件恢复。未修改 AGENTS.md。

- **2026-10-28 版本维护读取恢复**：直接猜测 `src/components/HomeLatest.astro` 和 `e2e/latest-release.spec.ts` 均报路径不存在；实际首页摘要在 `HomePriorityPaths.astro`，正式版本断言在 `content-integrity.spec.ts`。用 `rg --files` 及从真实目录检索配置引用定位后恢复，未修改 AGENTS.md。

- **2026-10-27 首页版本响应路径复发**：`rg` 的路径参数误写 `src/components/HomeLatest*`，触发 os error 123；恢复为真实目录 `src/components` 配合 `--glob 'Home*.astro'` 后取得首页组件，未影响内容。沿用现有通配路径规则，不修改 AGENTS.md。

- **2026-10-25 版本响应路径复发**：`rg` 路径中使用 `src/content/changelog/*/v35.mdx`、`e2e/home*` 再次触发 os error 123；恢复为真实目录与 `--glob`，已重新取得五语事实与测试位置。沿用既有规则，未改 AGENTS.md。

- **2026-10-24 开放 PR 核验复发**：`gh pr list --author @me --state open --json number,title,headRefName` 的未引用参数被 PowerShell 改写，报告 `unknown argument "open"`；按既有规则引用 `'@me'` 和完整 JSON 字段列表后返回真实 `[]`。失败不代表没有开放 PR，必须以恢复后的成功响应为依据。

- **2026-10-24 测试路径读取恢复**：按主题猜测 `e2e/search-improvements.spec.ts` 导致 `rg` 报 os error 2；从真实 `e2e` 目录检索后读取 `search-answer-routing.spec.ts` 与 `mobile-intent-pages.spec.ts`。路径缺失不代表功能缺少测试。

- **2026-10-11 版本维护复发记录**：把 Bash 花括号或通配路径直接交给 Windows `rg`，命令以 `os error 123` 失败；改用真实目录配合 `--glob` 或逐个明确路径恢复。沿用现有路径规则，不修改 AGENTS.md。

仅在任务涉及本主题时读取。规则从 2026-08-20 的项目级 `AGENTS.md` 逐条迁移；原始快照见 [归档](../archive/AGENTS-through-2026-08-20.md)。

来源范围：`路径与验证` 原章节。

## 规则

- i18n 工具函数位于 `src/i18n/index.ts`，项目中没有 `src/i18n/utils.ts`。读取不熟悉的模块前先用 `rg --files src/i18n` 确认真实路径，避免 PowerShell `Get-Content` 因猜错路径失败。
- **PowerShell 下不要把含多层引号或动态 `import()` 的复杂源码直接传给 `node -e`**：PowerShell/原生参数序列化可能剥掉内部双引号，使合法源码变成语法错误。优先使用项目内临时脚本；若任务只读不能写文件，则先把源码编码为 UTF-8 Base64，再用结构简单的 bootstrap 解码执行。
- **无 TTY 环境中 pnpm 若报 `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`，说明它想清理由另一用户创建的 `node_modules`**：优先设置 `CI=true` 后显式安装，或在依赖已完整时直接调用 `node_modules/.bin/*.cmd`，不要反复执行会触发隐式安装的 `pnpm exec`。
- **受限用户直接运行 Astro 若因创建 `%APPDATA%/astro/Config` 报 `EPERM`，先设置 `ASTRO_TELEMETRY_DISABLED=1`**，再调用 `node_modules/.bin/astro.cmd`；否则检查尚未进入项目类型分析阶段。
- **PowerShell 不要在带空格的括号表达式后直接调用 `.Substring()` 等方法**：`(...) .Substring(...)` 会报 `Unexpected token '.Substring'`。先把表达式结果赋给中间变量，再调用实例方法。
- **`rg` 在“零匹配”时会返回退出码 1，即使零匹配正是审计目标**：检查旧路径为 0 等场景不要把裸 `rg` 当成必须成功的命令；用 PowerShell 条件捕获退出码，或让脚本显式把 0/1 都解释为有效审计结果，避免把“未找到”误报成命令故障。
- **2026-08-25、2026-09-29 复发：PowerShell 外层双引号中不要直接嵌入含 `|`、内层引号、反引号或复杂字符类的 `rg` 正则**：转义稍有偏差时，原生命令序列化会剥掉内层引号，`|` 可能被当成管道，最终形成 `unclosed group` 等残缺正则。优先使用 `-F` 固定字符串、把模式放进单引号、拆成多个 `-e` 简单模式，或先赋给变量再传给 `rg`。2026-09-29 的结构预读再次因混合单双引号和未闭合分组失败，拆成多个 `-F -e` 查询后恢复。
- **PowerShell 变量名不区分大小写，`$home` 会与只读自动变量 `$HOME` 冲突**：HTTP 首页响应等临时变量不要命名为 `home`；使用 `$homeResponse`、`$rootPage` 等明确名称，避免 `Cannot overwrite variable HOME`。
- **不要在 PowerShell 单引号命令字符串里再直接嵌入含单引号的复杂正则/源码**：内层引号会提前结束字符串并造成解析失败。优先把正则赋给双引号变量、使用 here-string，或拆成更简单的多步命令；跨工具传递时先验证最终参数文本。
- **PowerShell 双引号插值中变量后紧跟冒号时必须用 `${name}:`**：写成 `$line:` 会被解析为作用域变量并报 `Variable reference is not valid`。日志位置、行号等字符串统一使用 `${line}:$value` 或格式化运算符 `-f`。
- **长时间 `exec_command` 返回 `session_id` 时，外层工具调用结束不代表命令完成**：必须让 `functions.exec` 转发嵌套结果中的 `session_id`，再用 `write_stdin` 持续轮询到返回 `exit_code` 后检查 `dist` 等产物；只转发首个空 `output` 会丢失后续结果，也不要在前一个命令未结束时重复启动。
- **Windows PowerShell 5 所用 .NET 可能没有 `[System.IO.Path]::GetRelativePath()`**：做 `dist` 审计时先解析根目录绝对路径，再对文件绝对路径安全调用 `Substring($root.Length)`；不要依赖较新 .NET API，否则循环会逐文件报 `MethodNotFound` 且仍可能以退出码 0 结束。
- **`gsc-cli` 通过 Windows 用户代理访问 Google API 时，虚拟环境必须安装 `PySocks`**：`googleapiclient` 底层 `httplib2` 在缺少该包时会静默忽略代理并直连，最终报 `WinError 10060`。用 `uv pip install --python .venv/Scripts/python.exe PySocks` 安装；桥接脚本应从 `urllib.request.getproxies()` 读取系统代理并把 `localhost` 规范为 `127.0.0.1`。
- **GSC 经本地代理偶尔会报 `SSL: UNEXPECTED_EOF_WHILE_READING`**：把它视为瞬时代理断流，只重试一次，并验证命令退出码及输出确实以 JSON 数组开头；不要让 PowerShell 后续管道把 CLI 的错误文本掩盖成退出码 0。
- **Windows 下给 Playwright CLI 传测试文件过滤器时也使用正斜杠**：`e2e\\content-integrity.spec.ts` 会作为正则处理，反斜杠可能转义后续字符并导致 `No tests found`。统一传 `e2e/content-integrity.spec.ts`，即使当前 shell 是 PowerShell。
- **命令工具名称必须以当前会话实际暴露的能力为准**：部分运行时只有 `shell_command`，调用不存在的 `exec_command` 会在命令执行前报 `TypeError: tools.exec_command is not a function`。先检查工具声明，并在本会话统一使用已暴露的命令接口，不要沿用上一轮的工具名假设。
- **PowerShell 的 `foreach (...) { ... }` 结果不要在同一语句末尾直接接管道**：` } | Format-Table` 会报 `An empty pipe element is not allowed`，本项目审计中已多次复现；一律先赋给 `$results = foreach (...) { ... }`，再单独执行 `$results | Format-Table`。
- **用 `shell_command` 跑完整 `pnpm build` 等长任务时不要设置秒级 `timeout_ms`**：该接口会在超时后终止进程，而不是保证返回可继续轮询的会话；生产构建至少预留 120 秒，并以最终退出码和 `dist` 产物为准。
- **PowerShell 审计可选路径或进程时不要把存在与不存在的目标混在一次查询里**：即使使用 `-ErrorAction SilentlyContinue`，`Get-ChildItem` 遇缺失的 `playwright-report/`，或 `Get-Process -Name rg,pwsh` 中任一进程名不存在，都可能在输出有效结果后仍以退出码 1 结束。先用 `Test-Path` 筛选路径；进程查询则读取实际进程列表后再按名称过滤，并显式区分“部分目标不存在”与真正查询失败。
- **并行执行多个只读探测时不要让 `Promise.all` 直接承接可能以 1 表示“零匹配”的 `rg`**：任一零匹配会让整个编排被判失败，其他结果也无法回传。先在每条 PowerShell 命令里把 `rg` 的退出码 1 显式转换为正常审计结果，或使用能保留各子任务结果的 settled 模式。
- **Neon CLI 的浏览器授权不要依赖默认 60 秒命令超时**：交互登录应在用户可见的 PowerShell 中运行并预留足够时间完成浏览器确认；超时退出不等同于账号或授权本身失败。
- **从非交互 shell 用 `Start-Process powershell.exe -Wait` 启动 gopass 解锁窗口不保证用户能看到或操作**：子进程可能一直等待 pinentry/`Read-Host` 直到外层超时。连续解密失败时让用户在自己的可见 PowerShell 中执行输出重定向到 `$null` 的 `gopass show -o` 来预热 gpg-agent，再继续自动化。
- **不要假设 Wrangler 会继承之前通过环境变量使用的 Cloudflare Token**：`CLOUDFLARE_API_TOKEN` 是进程级变量，后续新命令执行 `wrangler whoami` 仍会报 `Not logged in`。每次 Cloudflare 操作都要在同一 PowerShell 调用内从 gopass 注入 Token，或先完成持久化 OAuth 登录。
- **Windows `curl.exe` 若报 `CRYPT_E_REVOCATION_OFFLINE`，是 Schannel 无法联网检查证书吊销状态**：对已知 HTTPS 服务的诊断请求加 `--ssl-no-revoke` 再试；批量网络探测使用 settled 模式保留其他地址的结果，不要让一个 TLS 失败丢掉全部输出。
- **用 `functions.exec` 并行编排多个 `shell_command` 时，单个命令的 `timeout_ms` 不会自动延长外层默认执行窗口**：只要其中有网络请求或多文件读取，就应在脚本首行设置足够的 `// @exec: {"yield_time_ms": ...}`，或拆成较小调用；否则外层可能先在 10 秒超时，造成所有子检查看似一起失败。
- **审计 `.cache` 时不要无边界 `Get-ChildItem -Recurse`**：缓存目录可能包含完整项目、构建产物和 `node_modules`，递归枚举会产生巨量输出并超时。优先 `Test-Path` 后只读取明确目标（如 `.cache/gsc`），确需递归时显式排除依赖与构建目录。
- **2026-08-01 复发：并行审计中的每一条 `rg` 都要单独归一化退出码 1**：不要只包装部分子命令；任何遗漏的零匹配都会让 `Promise.all` 整体失败并吞掉其他结果。每条命令都应保存 `$LASTEXITCODE`，把 1 转成明确的 `NO_MATCH` 成功输出。
- **Windows PowerShell 的 `[pscustomobject]@{ key = ... }` 属性值里不要直接写 `(if (...) { ... })`**：Windows PowerShell 5 会把 `if` 当作命令并报 `The term 'if' is not recognized`。先把条件结果赋给中间变量，或使用 `$()` 子表达式，再写入对象属性。
- **2026-08-02、2026-08-04、2026-10-03 复发：PowerShell 的 `foreach (...) { ... }` 输出绝不能在同一语句后直接接管道**：` } | ConvertTo-Json` 与 ` } | Format-Table` 都会报 `An empty pipe element is not allowed`。先写 `$results = foreach (...) { ... }`，下一条语句再处理 `$results`。
- **PowerShell 做路径规范化时不要使用未正确转义的 `-replace '\'`**：反斜杠在正则中是转义符，表达式会报 `Invalid pattern`；优先调用字符串 `.Replace('\', '/')`，或使用正确转义的正则 `'\\'`。
- **2026-08-04、2026-10-02、2026-10-03 再次复发：Windows 下不要把 `src/content/guides/*/doomsday-clock.mdx`、`docs/agent-runbooks/*.md`、`test*` 或字幕目录里的 `*.vtt` 这类通配路径直接传给 `rg`/读取命令**：PowerShell 不会按预期展开，工具会收到非法文件名并报 `os error 123` 或找不到文件；固定从真实目录根搜索，并用 `--glob 'doomsday-clock.mdx'`、`--glob '*.md'`、`--glob '*.vtt'` 限定文件。
- **2026-08-05 复发：PowerShell 路径规范化不要写 `-replace '\'`**：`-replace` 的第一个参数是正则，单个反斜杠会触发 `InvalidRegularExpression`；不需要正则时统一用 `$path.Replace('\', '/')`，需要正则时写 `-replace '\\', '/'`。
- **2026-08-06 再次复发：Windows 下不要把 `src/data/legal.*.ts` 等通配符作为 `rg` 的路径参数**：这会被当成非法文件名并以退出码 2 失败；应从真实目录根（如 `src`）搜索，并用 `--glob 'legal.*.ts'` 限定文件，零匹配时只把退出码 1 解释为正常审计结果。
- **Astro 内容集合配置位于 `src/content/config.ts`，不是 `src/content.config.ts`**：读取 schema 前先用 `rg --files | Select-String 'content.*config'` 确认真正路径，不要沿用其他 Astro 项目的目录布局假设。
- **Windows 下消费 `rg --files` 输出时先把反斜杠规范化为正斜杠**：后续若按 POSIX 路径比较、构造 URL 或作为正则过滤器，直接使用 `\\` 会导致漏匹配或意外转义。
- **Windows PowerShell 5 的 `Get-Date` 不支持 `-AsUTC`**：统一使用 `(Get-Date).ToUniversalTime()`，再按需要调用 `ToString(...)`，避免参数不存在导致脚本中断。
- **纯 Node 审计脚本不要在无 TTY 环境里盲目经 `pnpm <script>` 启动**：Codex 的 pnpm 运行时可能先触发隐式安装/清理并报 `ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TTY`。确认脚本不依赖 pnpm 注入后，直接运行 `node scripts/<audit>.mjs --strict`，避免触碰现有 `node_modules`。
- **Windows 下经 pnpm 脚本向 Playwright 传 `--grep` 时不要使用含 `|` 的正则**：即使 PowerShell 外层写了单引号，pnpm 的 `.cmd` 转发仍可能让 `cmd.exe` 把 `|` 当管道，并报后半段“不是内部或外部命令”。改为直接传目标 spec，或分别用不含管道的单个 `--grep=<词>` 运行。
- **2026-09-29 复发：读取 Codex automation 配置前不要假设 `$env:CODEX_HOME` 一定存在**：先检查环境变量；未注入时使用已确认的用户配置目录（通常为 `$env:USERPROFILE/.codex`），或直接通过 automation API 查看配置，避免 `Join-Path` 因空路径失败。本轮 automation memory 首次读取即因空环境变量触发 `Join-Path` 参数错误，改用任务消息提供的绝对路径后恢复。
- **PowerShell 的 `foreach` 语法中关键字与变量之间必须保留空格**：统一写成 `foreach ($file in $files) { ... }`；`foreach($file in$files)` 会把 `in$files` 解析失败并在执行前报 `Missing 'in' after variable in foreach loop`。
- **Windows PowerShell 5 不支持 `Get-Date -AsUTC`**：该参数会报 `ParameterNotFound`；需要 UTC ISO 时间时使用 `(Get-Date).ToUniversalTime().ToString('o')`，不要沿用 PowerShell 7 的参数写法。
- **`Select-String` 可能返回多个 MatchInfo，不能直接把 `.LineNumber` 当标量做算术**：先用 `$matches = @(...)` 收集，再以 `[int]$matches[0].LineNumber` 选择目标；否则 `$matches.LineNumber - 2` 会因 `Object[]` 没有 `op_Subtraction` 而失败。
- **PowerShell 经 pnpm 传递 Playwright `--grep` 时不要用反斜杠转义标题里的方括号**：`Water Nukes\\[fr\\]` 可能以双反斜杠到达 Playwright 并导致 `No tests found`；改用不含方括号的稳定标题子串，或用 `Water Nukes.*fr.*` 这类无需反斜杠的正则。
- **命令工具超时终止外层 `pnpm` 不保证回收 Node/Python 子进程**：GSC 等长请求超时后先用 `Get-CimInstance Win32_Process` 核对命令行和父子链，只终止本轮精确 PID，再确认残留为 0 后重试；不要让旧请求与唯一重试同时写同一缓存。
- **按 CommandLine 清理进程时必须排除当前 PowerShell，且进程退出存在竞态**：宽泛匹配会把清理命令自身纳入并自终止；应先只读记录精确 PID，再逐个 `Stop-Process`，并把“检查后已自然退出”的 `ProcessCommandException` 视为 `ALREADY_EXITED` 后复核残留，而不是让清理脚本失败。
- **2026-08-23 再次复发：PowerShell 的 `foreach (...) { ... }` 结果不能在同一语句末尾直接接管道**：路由和五语事实审计也必须先赋给 `$results = foreach (...) { ... }`，再单独执行 `$results | Format-Table`；否则解析器会报 `An empty pipe element is not allowed`。
- **PowerShell 用 `Select-String` 检查字符串数组时，应通过管道逐行传入**：`Select-String -InputObject $lines` 可能把整个数组作为单个输入对象，导致存在的行首模式仍返回空；使用 `$lines | Select-String -Pattern ...`，再把结果收集为数组并显式选择目标匹配。
- **2026-08-20 再次复发：Windows 下即使只读 `docs/archive/*.md` 也不能把 `*` 放进 `rg` 路径参数**：从真实目录 `docs/archive` 搜索，并用 `--glob '*.md'` 过滤；否则 `rg` 会报 `os error 123`。
- **2026-08-23 再次复发：Windows 下不要把 `src/pages/*/mechanics/modes.astro`、`src/content/strategies/en/*.mdx`、`e2e/*guide*`、`.env*` 等通配表达式作为 `rg` 路径参数**：应传真实目录，再用 `--glob 'modes.astro'`、`--glob '*.mdx'`、`--glob '*guide*'` 或 `--glob '.env*'` 限定文件；否则会报 `os error 123`。
- **核验新 Release 时不要假设相邻的上游 clone 已抓取最新 tag**：先用 `git tag --list <tag>` 或 `git rev-parse --verify <tag>` 确认；本地缺失时改读 GitHub 官方 Release、tag ref 与 raw content API，不为只读核验擅自 fetch。PowerShell 中需要 annotated-tag peel 时把 `<tag>^{}` 整体加引号，否则 `{}` 可能被解析为脚本块。
- **PowerShell 下 `gh ... --json` 的逗号字段列表必须整体引用**：例如写成 `gh pr list --json 'number,title,headRefName'`；未引用的逗号会被 PowerShell 当成参数数组分隔，导致 `gh` 收到错误字段或额外参数。2026-09-27 复发：开放 PR 终检漏掉引号后，`gh` 把整串字段报成 unknown argument；加单引号重试后返回空数组。
- **2026-09-08、2026-09-18、2026-09-19、2026-09-30 复发：PowerShell 路径参数不支持 Bash 花括号扩展**：`src/content/guides/{en,zh,...}/...` 会在执行前触发解析错误；本轮 `rg` 传入 `{en,zh,fr,de,nl}` 报 `Missing argument in parameter list`，改用真实目录配合 `--glob` 或逐个明确路径后恢复。后续用语言数组循环、真实目录加 `--glob` 或逐个传入明确路径，并对含方括号的路径使用 `-LiteralPath`。
- **2026-08-27 复发：PowerShell 外层单引号包裹的 `node -e` 内联正则可能因反斜杠重写而报 `Invalid regular expression flags`**：发布 URL 等诊断优先使用无正则字符串查找，或改用项目内 UTF-8 脚本文件；失败后保留原始退出码并用简化脚本重跑，不能把解析错误当作站点响应失败。
- **2026-09-22 复发：PowerShell 单引号包裹的 `node -e` 词数脚本中若正则字符类再次包含未转义的单引号，外层字符串会提前结束并报 `Invalid regular expression: missing /`**：跨语言正文计数优先使用项目脚本或不含撇号的 Unicode 字符类；确需保留撇号时改用 Base64/临时 UTF-8 脚本传递，先用小样本核对计数再运行全量审计。
- **PowerShell 双引号命令中的 JavaScript 替换串 `$1` 会先被 PowerShell 插值**：传给 `node -e` 后可能变成空替换并让词数等审计错误地归零。优先运行项目已有审计脚本；确需内联 Node 时使用不会插值的安全编码或项目内临时脚本，并先用已知小样本验证输出。
- **`Get-ChildItem -Filter` 只接受单个字符串，不接受文件名数组**：传入 `'a.mdx','b.mdx'` 会对每个目录报 `Cannot convert System.Object[] to System.String`。多个精确文件名应先枚举目录，再用 `Where-Object { $_.Name -in $targetNames }` 过滤，或逐个使用 `-LiteralPath`。
- **2026-09-15 复发：括号表达式与 `.Substring()` 之间出现空格仍会在网络请求前报 `Unexpected token`**：构造 Release 摘要时不要写 `(...) .Substring(...)`；先保存替换后的正文到任务专用变量，再调用方法并核对请求实际执行。
- **PowerShell 不要把 `$Matches` 用作自定义匹配集合**：变量名不区分大小写，它会碰撞正则自动变量 `$Matches` 并让行号累加器异常；使用 `$matchItems`、`$lineHits` 等任务专用名称。
- **2026-09-15 复发：把 PowerShell 命令嵌进 JavaScript 模板字符串时不要直接写 PowerShell 反引号转义**：例如输出分隔符中的 `` `t `` 会先被外层 JavaScript 当作模板字符并在命令执行前触发语法错误。改用普通空格、字符串拼接或不含反引号的格式表达式，并确认项目命令尚未执行。
- **2026-09-16 复发：不要把 `git show` 的多行文本直接管道给 `Get-FileHash`**：PowerShell 会把 Git 输出逐行解析为命令/路径，导致 `Cannot find path`，即使目标文件内容未变也会误报失败。比较已跟踪文件时优先使用 `git hash-object` 与 `git rev-parse HEAD:<path>`，或先把输出写入明确的临时文件再计算哈希。
- **2026-10-09 SEO 来源核查复发记录**：把 `scripts/seo*` 作为 `rg` 路径导致 `os error 123`；同时搜索未确认存在的 `_` 目录导致 `os error 2`。随后枚举实际脚本、读取明确的 `.cache/gsc/retro-2026-10-09` 证据路径完成核查；沿用已有通配路径与可选路径规则。
- **2026-10-10 大厅链接维护恢复记录**：`gh pr list --author @me --state open` 的未引用 `@me` 在 PowerShell 参数传递中导致 `unknown argument "open"`；改用 `--author '@me'` 后成功。另一次 patch 猜测标题为 `# PowerShell`，实际为 `# PowerShell 与 Windows runbook`，上下文匹配失败且没有部分写入；读取实际标题后使用精确上下文恢复。
