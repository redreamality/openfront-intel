# E2E 与交互 runbook

- 2026-12-30：v38.6 首页卡片已经说明 iOS 邀请，旧断言仍要求 `2v2`。更新补丁文案时同步核对 `homepage-priority.spec.ts` 的主题断言，保留版本、顺序和实际点击落地检查。

- **2026-12-22 工厂内链回归**：新增发车曲线链接后，五语 `[data-article-answer-route="factory"] a` 各匹配两个目标，严格模式拒绝点击。分别校验本地化基础页和曲线页 href，曲线页自身不显示自链。

- **2026-12-22 工厂分类导航**：静态 DOM 已可用但 `page.goto` 等待 `load` 满 30 秒，复现时未完成的请求来自 `pagead2.googlesyndication.com` 和 `www.pvuv.ai`。站内目录跳转用 `domcontentloaded` 后断言可见目标。若全量回归被外部脚本拖慢，可在临时 Chromium 配置隔离这两个域名，保留站内脚本、CMP、埋点断言并注明测试边界。中止的运行不能算通过。

- **2026-12-08 优先页面入口**：机制目录的新增入口与已有模式章节卡片重复，五语唯一入口回归报 2 对 1。改为链接至该目录尚未提供的开局情境练习，保留原唯一入口断言。

- 移动端纵向相邻内容的重叠断言要在同一次 `evaluate` 内读取两元素的 `getBoundingClientRect()`；分两次读取时，滚动或布局更新可能使坐标来自不同的页面位置。

- **2026-12-08 玩家互动回归**：新组件将没有前导 `/` 的相对路径传给 `getLocalizedPath`；当 `BASE_URL` 为 `/` 时，函数移除了路径中间的斜杠，链接审计报告 `mechanicstrade` 等地址。改传带前导斜杠的站内路径。不同端口的 Playwright 运行仍共享同一 worktree 的 `dist`，重建会让旧 preview 读到不完整产物；复测只采用完整重建后的测试结果。

- **2026-10-15 最新内容排序复发记录**：Hotkeys 五语维护更新日期后，首轮 445/450；失败均为 Overtime 旧用例要求它永久保留在首页最新五篇。改为点击首页“全部攻略”再从目录进入 Overtime，保留其事实、日期和来源断言；首页最新五篇仍由动态排序测试独立保护。

仅在任务涉及本主题时读取。规则从 2026-08-20 的项目级 `AGENTS.md` 逐条迁移；原始快照见 [归档](../archive/AGENTS-through-2026-08-20.md)。

来源范围：`e2e 测试` 原章节。

## 规则

- 改了页脚/导航等 UI 交互细节后，必须加/更新 `e2e/*.spec.ts` 并 `pnpm test:e2e` 跑通。
- **不要用 `astro dev` 起 webServer 做 e2e**：本机 `astro dev` 会命中 Vite 的 `Cannot split a chunk that has already been edited ("import.meta")` 报错，dev server 起不来导致超时。`playwright.config.ts` 已改为 `pnpm build && pnpm preview`，对生产 dist 跑测试，可稳定绕开。
- **测试里读 JSON 不要用 `import x from '*.json'`**：Playwright 的 Node ESM loader 会报 `needs an import attribute of "type: json"`。改用 `JSON.parse(readFileSync(new URL('../src/data/_meta.json', import.meta.url),'utf8'))`。
- **`@playwright/test` 版本要锁死匹配本机缓存浏览器**：本机 `%LOCALAPPDATA%\ms-playwright` 缓存最高到 `chromium(_headless_shell)-1208`（= Playwright **1.57**）。用 `^1.57.0` 会被解析成 1.60，要更高版本的浏览器(1223)从而报 “Executable doesn't exist / run playwright install”。devDependency 固定为精确 `1.57.0`，避免触发浏览器下载。
- **e2e 里 `page.goto` 必须用 `{ waitUntil: 'domcontentloaded' }`，不要等默认的 `'load'`**：`BaseLayout.astro` 内联了 `googletagmanager.com/gtag/js` 异步分析脚本；本机外网受限时它迟迟不返回，`'load'` 事件可能 30s 内不触发，导致**每个** `page.goto` 都超时（连无关的 footer 测试一起挂）。要断言的内容都是服务端渲染的静态 HTML，`domcontentloaded` 已足够。
- **多语种页面的断言文案要按语种参数化**：zh 页用「原子弹/氢弹」而非 "Atom Bomb/Hydrogen Bomb"，把 atom/hydrogen 等术语放进每个 case 对象里，别对所有语种硬编码英文。
- **数据驱动页常有多个同类元素，`expect(locator).toContainText()` 会触发 Playwright strict-mode 报错**（如一页有多张 `<table>` 分组，`page.locator('table')` 命中 6 个）。要么 `.first()`/`.nth()` 收窄到具体那张表，要么先 `.filter({ hasText })`。断言「整页是否含某文案」时尤其要先收窄。
- **响应式主导航只保留一份 `<nav>` DOM，用 CSS 在桌面/移动端切换布局**：不要分别渲染桌面和移动端两份同 `aria-label` 的导航；即使其中一份 CSS 隐藏，DOM 计数断言和部分辅助技术仍会看到重复链接。折叠状态用外层 `data-open` 控制即可。
- **静态 Astro 页的语言切换若要保留 query/hash，必须在客户端点击时从 `window.location` 补回**：构建阶段的 `Astro.url.search` 不包含用户运行时查询串；只在模板里拼接会丢失 query。相关 e2e 用 `toHaveURL()` 断言 URL，再等待 `domcontentloaded`，避免受第三方脚本阻塞。
- playwright 产物已 gitignore：`test-results/`、`playwright-report/`、`.playwright/`。
- **首页 Hero 的链接数量不是固定契约**：除主要两个 CTA 外还可能有其他入口；e2e 应按目标 `href` 定位并断言唯一，不要用总链接数或固定索引表达业务目标。
- **新增或更新攻略会改变首页“最新五篇”的排序契约**：`HomeLatestGuides` 先按 `updatedDate ?? pubDate` 降序、同日再按去语言前缀后的 slug 升序。内容交付后若 `homepage-latest-guides.spec.ts` 五语同时失败，先按该规则核对并更新预期列表，再做完整回归；不要把正确的新文章降级或改日期来迁就旧断言。
- **2026-09-14 复发：多语攻略 e2e 的意图断言不能假定整句与源码逐字一致**：法语 hotkeys 页面已包含训练、战斗流程和错误恢复语义，但测试使用的整句片段因当前译文措辞不同而失败。新增断言应选渲染后稳定的短语或有限同义正则，保留页面职责的关键语义即可。
- **2026-09-15 复发：重组攻略目录时要保留多语元数据标签契约**：法语目录的日期前缀由既有 e2e 锁定为“Mis à jour le”；共享目录组件若只写“Mis à jour”会让内容正确但回归失败。迁移目录卡片时同步核对各语种更新/发布标签与现有断言。
- **正文回链与 RelatedContent 的数量不是同一契约**：同一目标可能在正文出现多次，且页尾推荐再加一条。发现性 e2e 应限定 `main .prose` 并断言至少一条可见目标链接；只有产品明确要求唯一入口时才使用 `toHaveCount(1)`。2026-09-20 Impossible 五语回链测试曾因把两处有效正文链接视为失败而误报。
