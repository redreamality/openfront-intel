# 2026-12-10 正式 v0.37.5 版本响应维护记录

## 触发与门禁

- 轮首 Gate 查询 `gh api -X GET 'repos/openfrontio/OpenFrontIO/releases?per_page=6'`：最新非 draft/prerelease 正式 Release 为 **v0.37.5**，API 发布 `2026-12-08T16:24:26Z`，tag commit `fdcc0a3e211fad86077a029a2d6a5346aa038615`。
- 上一轮（2026-12-09）交付时站点 pin 仍为 v0.37.4，本轮按 AGENTS「检查到正式版本更新必须同步五语首页版本展示、最新版本入口和对应链接」规则执行版本同步，属于维护交付，不适用新增长文 1500 词与 3+3 社区来源配额。
- 主检出（`PARA/00_Inbox/00.2_Sandbox/openfront-intel`）保持脏状态未触碰（20 个 tracked 修改 + 一批 untracked，与 2026-12-08/09 两轮记录的遗留文件一致）；本轮生产在隔离 worktree `C:/Users/Remy/.codex/worktrees/ofoct09c/openfront-intel`，分支 `codex/v375-sync-and-community-20261210`，基于 origin/main `09ac872`。

## 正式 Release 正文（v0.37.5，2026 年 12 月 8 日）

1. Fix the map view breaking for the rest of the game in matches with more than 1,024 players, tribes and nations — **Evan**
2. Scenario editor: separate Terrain and Scenario tabs, with their own nation lists and one tools panel. The Terrain tab shows what a published map keeps and places map nations by their spawn point — **Evan**

## 事实边界

- tag commit 正文（`Grow NamePass textures when a game has more than 1024 players (#6716)`）确认：这是 NamePass 渲染容量修复（超过 1024 slot 时倍增纹理容量并封顶于 GPU 纹理上限，至少 2048 玩家）；`MAX_BOTS=1000` 后 1000 部族 + 国家 + 人类可越过 1024，旧实现写穿缓冲区导致 `RangeError`，地图视图整局降级。
- **不推断**：大厅人数规则、档位公式、玩家上限、战斗或经济规则均无变化；低于 1024 阈值的常规对局分配不变。公开大厅仍受地图 big tier 上限约束（Indochina/White Sea 125）。
- 场景编辑器标签页拆分是编辑器 UX 变化，不改变已发布地图/场景的游玩资格（v0.37.3 的 Solo 资格边界保留）。

## 修改文件

1. `src/config/openfront-release.ts` — `latestOpenFrontRelease` v0.37.4 → v0.37.5（五语首页 tagline/CTA、FreshnessSummary、ProvenancePanel、StrategyDecisions 全部由此派生）。
2. `src/content/changelog/{en,zh,fr,de,nl}/v37.mdx` — title/description 推进到 v37.5，pubDate 2026-12-08，新增 updatedDate 2026-12-10；直接答案首段新增 v37.5 修复说明（含 1,024 阈值与各语数字格式），场景编辑器段落补 Terrain/Scenario 标签页拆分。保留 v37.4/v37.3/v37.2 全部历史段落与 v36 链接。
3. `e2e/release-v36.spec.ts` — v37 标题断言 v37.4 → v37.5；新增 `v375Signals` 每语 1,024 数字格式断言（en/zh `1,024`、fr `1 024`、de/nl `1.024`）。
4. `scripts/audit-latest-release.mjs` — 新增 `v37.5 map-view fix scope` 契约（每语 body 含对应 1,024 格式 + 场景编辑器措辞）。
5. `docs/content-loop.md` — 最新来源锚点新增 v37.5 响应条目，更新日期 2026-12-10。

## 验收

- `pnpm release:audit`：v36 历史契约 5/5 PASS；v37 最新契约 5/5 PASS（en 885 / zh 1099 / fr 1011 / de 840 / nl 862 词，均 ≥401）。
- `pnpm content:audit`：95/95 核心页 + What's New 12 内部条目 / 1210 公开文件 PASS。
- `pnpm check`：304 文件 0 errors / 0 warnings / 8 hints（均为既有）。
- `pnpm build`：1235 页成功；五语 `/changelog/v37/` 均生成且含 v37.5 标题与 1,024 信号；五语首页 tagline 显示 v37.5。
- 构建噪声：5 个 `src/data/*.json` 被 prebuild extract 刷新（generatedAt、source→embedded-snapshot-v35、upstreamCommit→null、maps 行数漂移）；业务字段 upstreamVersion v35 未变 → `git checkout --` 恢复精确基线，sha256 复核全部 OK。
- `pnpm check:links`：59641 内链 / 1240 HTML 零断链。
- `git diff --check`：干净。
- 交互未变化（首页/版本页结构不变，仅文案与数据），不新增交互 e2e；版本流 e2e 断言已同步更新。

## 交付

- 直接 main 路径：commit 于分支 `codex/v375-sync-and-community-20261210`，push `HEAD:main`。
- 部署：main push 触发 Deploy to GitHub Pages；收口时核对远端 main SHA 与部署 run 状态。