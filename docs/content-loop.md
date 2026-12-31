# OpenFront Intel 当前执行状态

更新日期：2026-12-10。

本文件只保留活动队列、最新来源锚点、统一度量与最近有效运行。选择原则和门槛见 [`content-strategy.md`](content-strategy.md)；当前长文路由与批次见 [`long-form-content-program.md`](long-form-content-program.md)；`What's New` 字段合同见 [`whats-new-content-plan.md`](whats-new-content-plan.md)。2026-07-31 至 2026-08-20 的完整信号、合规自检与逐 PR 记录已移至 [归档](archive/content-loop-through-2026-08-20.md)，定时任务不要读取归档。

## 定时任务

- Codex 自动化：`openfront`，唯一内容生产调度器，启用，每天本地时间 09:00，以 `executionEnvironment=worktree` 为每次触发建立独立工作区。主目录只作项目定位，不编辑或切分支。
- Hermes 定时任务：`openfront`（`4777a6e26b00`），启用，每 360 分钟运行，只执行 `scripts/openfront-release-watch.py` 的已安装副本，`no_agent=true`，不再调度内容生产。正式 Release、upstream main 与远端站点版本分别记录到 automation cache，主目录脏文件不能阻止监测。
- Scout：始终只读仓库；即使主目录脏也完成 Release、到期 GSC、自有 PR 与输入指纹核验；不读取 Feedlog，缓存写入 automation 自有目录。重复脏文件只抑制重复归属调查，不关闭版本监测。
- Monitoring：每日固定检查 `What's New` 的 Release/tag 与 upstream `main` 双游标、已跟踪 Issue/PR、`verifiedAt` / `reviewBy` 和状态转换；Issue/PR 只用于内部证据，不直接出现在公共文章；无实质变化时只写 automation memory，不刷新公共日期或制造内容 PR。
- Production：正式 Release 与事实错误门禁后，执行 `LF-COMMUNITY-ROLLING`，优先当前 [搜索改善计划](search-improvement-plan.md) 的现有答案。新增长文先记录精确/邻近搜索需求、现有答案缺口与唯一主路由，并保留 3 个 Reddit、3 个 YouTube 与五语各 1500 词的质量门槛；中文按 `Intl.Segmenter` 的 `isWordLike` 计词。无搜索信号的教学探索每周最多一个。标题、入口与事实维护可独立交付，不强制新文。只在本轮独立 worktree 和唯一 codex/ 分支编辑；编辑前登记 run manifest 和精确文件基线，优先恢复同意图自有任务，按 [工作区 runbook](agent-runbooks/automation-workspace.md) 完成 WIP checkpoint 或交付收口。主目录或历史任务中的脏文件原样保留，不 stash/reset/clean。
- 热上下文：项目级 `AGENTS.md`、[`content-strategy.md`](content-strategy.md)、本文件，以及当前 Production 项直接链接的计划。提示词只保留短门禁、研究/维护接口与自动发布门禁，不复制候选、历史或平台避坑。
- 交付：同一主题的内容、测试与预期完成状态进入同一个 PR。PR 内预先写明“合并即完成/转入 Monitoring/Parked”及下一触发点；合并后不为勾选完成、补 SHA 或记录运行再开收口 PR。
- 纯运行记录：PR 状态、merge SHA、网络重试、无变化扫描和完整命令日志只写 automation memory，不追加到本文件。
- 结束报告：用 `URL | 变更类型 | 原因` 表格逐行列出全部受影响的绝对 URL 并写去重总数；不能用语言分组省略。维护任务列具体差异、验证和交付状态；新增 guide 另列五语词数、社区来源数与来源包。无成熟候选时明确停车原因，硬阻塞时明确阶段。

## 当前活动队列

原 A–E 的 13 个主题保持完成。滚动 Production 优先改善已有搜索答案；新独立主题必须说明需求与现有页无法承接的原因。

2026-10-26 用户批准[搜索恢复计划](seo-recovery-plan-2026-10-26.md) A–F 全部一次实施，使用独立 worktree 与子代理。此批交付后即进入 Monitoring：保存实际部署日 T，完整效果窗口为 T+1 至 T+28；未部署不得提前开始效果计时。至 2026-11-09 暂停无搜索需求证据的批量新主题，优先已知事实错误、主答案可发现性与现有词簇承接。10/9 原窗口仍保留，但本批重叠修改须标记，不能作单次改动因果归因。

| 通道 | ID | 当前状态 | 下一动作 / 触发点 |
|---|---|---|---|
| Monitoring | `WN-01` | 五语 `/whats-new/` 文章索引、v34 预发布文章、首页/导航入口、RSS Released 筛选和文章状态 e2e 已交付 | 每日维护 Release/tag 与 upstream `main` 双游标；状态转换或复核期限到期才触发文章同步，正式机制页只在 Release 后更新。 |
| Monitoring | `LF-COMMUNITY-ROLLING` | 八项搜索改善于 2026-10-09 部署，见 [计划](search-improvement-plan.md)；[核弹切地五语正式版与事实维护](research/2026-10-20-nuke-cut-stable-maintenance.md) 发布即完成并回到 Monitoring | 原批次继续等待 2026-10-10 至 2026-11-06 的完整 GSC final 窗口；各维护批次另从实际部署日 T 的 T+1 至 T+28 观察。固定词簇，国家/设备固定或分别报告；核弹切地只随正式规则变化或已确认错误重开。 |
| Parked | `ATTACK-01` | 规则已核验，需求弱且 #4237 风险未定 | #4237 状态变化，或出现真实重复问题/精确需求后恢复；指纹不变则不读取来源包。 |
| Parked | `MAP-01` | Caribbean/Danish Straits 差异已核验，连续有效窗口精确需求为 0 | 出现真实问题、搜索意图或足够具体的布局来源后恢复。 |

`LF-NUKE-01/02`、`LF-ECON-01/02`、`LF-MAP-01/02/03/04`、`LF-LOBBY-01`、`LF-AI-01`、`LF-PLAY-01/02/03` 均已完成。`DOOM-SEO-01` 已完成并等待稳定 GSC 窗口；`FRESH-01` 的 v33.6 响应已由 PR #36 完成；`NUKE-01` 已退出 Monitoring；`SPAWN-01` 与 `ROOM-01` 已合并进既有主答案。已完成项不再逐轮复核，除非触发条件变化。

## 最新来源锚点

- 五语单位、建筑速查和快捷键练习：按 [v0.38.6](https://github.com/openfrontio/OpenFrontIO/tree/v0.38.6) 的 Config、EngineConfig、WarshipExecution、ShellExecution、UserSettings 与 InputHandler，区分基础价格、实际伤害、维修撤退、升级效果及连续按键设置。保留 v35 数据快照，表格解释按正式机制更新。合并并验证生产后转 Monitoring；正式变化或确认错误立即重开，部署后 T+1 至 T+28 完整 final 窗口分国家、设备复盘。

- 第一局、AI 和运输船五语攻略：按 [v0.38.6](https://github.com/openfrontio/OpenFrontIO/tree/v0.38.6) 的 MapPlaylistOvertime 测试、WinCheckExecution、EngineConfig、AttackExecution、TransportShipUtils 及 TransportShipExecution 校正公开 FFA 25:00、默认出兵与实际守军、海岸发船和连续载兵。旧版表格与历史示例保留原范围。本 PR 合并并验证生产即转 Monitoring；正式变化、确认错误或部署后 T+1 至 T+28 完整 final 窗口触发复盘，按国家和设备分列新手、AI 与运输船词簇。

- 2026-12-18 正式 [v38.0](https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.38.0) 与 [v38.1](https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.38.1)（`ed1a133d000ac5db464be84ec09ebfd753add81b`）：五语首页指向 `/changelog/v38/`，区分 1v1/2v2 与 FFA 赛季、休闲队列和氏族战历史记录。相关开局、核弹、地图、账号与移动入口按事实局部维护，旧统计仍为 v35。上游 main `0eede726730a641922cbcd27362d5d079339fe98` 单列。合并核对生产后执行 GSC 索引并转 Monitoring；下一触发为正式补丁、事实错误或部署日 T 后 T+1 至 T+28 完整 final 窗口。固定 v38、排位赛季、氏族战、FFA 出生、发射井词簇与各语等价词，国家、设备分列。

- 五语「最新动态」与首页版本卡片：明确区分文章发布/更新日期与正式补丁日期，栏目标题与摘要直接承接补丁说明，把旧版本浏览继续交给版本历史。以 v0.37.6 正式笔记及现有文章日期为依据，保留路由、排序、发布状态和源日期；五语首页同时修复迁移至 `packages/` 的两个快照源码链接。本 PR 合并并核对生产即完成，转入 Monitoring；下一触发为日期或链接出现漂移、正式版本变化，或部署后 T+1 至 T+28 的完整 final 窗口。复盘固定五语版本更新/补丁说明词簇，按国家及设备分别观察，不作单次改动归因。

- 正式 v37.6 同系列补丁响应：以 [`v0.37.6`](https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.37.6) 与 tag `00a2aecfab738eb1268f364dc4221cad49e0e084` 为准，五语首页和 `/changelog/v37/` 同步，既有私房与可跳转回放攻略分别补充选图资格和玩家视角分享。两篇攻略只增加 v0.37.6 局部事实，不重标旧章节核验范围。`main` 游标 `7b7d5a04f9e04c030694a7ae7b936fb139022534` 单独记录，不作为正式规则；数据快照仍为 v35。合并且核对生产即完成并转 Monitoring；仅相关正式变化、确认错误，或实际部署日 T 后 T+1 至 T+28 完整 GSC final 窗口重开。固定词簇为已发布地图、私人自定义局及回放查看器/跟随玩家的五语等价词。

- Overtime 现有答案维护：五语模式页和 `winning-overtime` 统一普通公开 FFA 25:00、启用加时的私人/单人局默认 30:00，以及标准 80% 门槛，每 30 秒下降 1 个百分点且必须严格超过门槛。以 v0.37.5 tag 的轮换、配置及胜利检查为证据；模式页的其他历史段落不改核验范围。合并并验证部署后转 Monitoring；相关正式变化、确认错误或部署后第一个完整 GSC final 窗口才重开。

- 正式 v37.5 响应：[`v0.37.5`](https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.37.5) 于 `2026-12-08T16:24:26Z` 发布，tag commit 为 `fdcc0a3e211fad86077a029a2d6a5346aa038615`。五语唯一答案 `/changelog/v37/` 已推进到 v37.5：1,024+ 玩家对局地图视图修复（渲染容量修复，不改大厅规则/档位公式/玩家上限）与场景编辑器 Terrain/Scenario 标签页拆分。站点版本 pin、五语首页与 FreshnessSummary 由 `src/config/openfront-release.ts` 派生，已同步 v0.37.5；release:audit 5/5、content:audit 95/95、check 0 errors、build 1235 页、check:links 59641 零断链通过。不从渲染修复推断任何大厅或玩法变化。本 PR 合并即完成并转 Monitoring；仅新正式 Release、事实错误或部署日 T 后 T+1 至 T+28 完整 GSC final 窗口触发复核。
- 正式 v37 响应：[`v0.37.3`](https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.37.3) 于 `2026-12-06T15:45:04Z` 发布，tag commit 为 `d796769165dae977114777e5797c955fd79c7cb4`；独立查询的上游 `main` 本轮恰与 tag 同点。沿用现有五语唯一答案 `/changelog/v37/`，补齐单人自定义地图资格、主播 Crowd Control、场景编辑、攻击禁运与账号提示。由首页 Hero、优先卡、What's New 和历史索引发现。不从单人入口推断公开多人或 Steam Workshop 支持，也不将攻击禁运修复泛化到其他禁运。保留 v37.2 历史补丁、v36.12 历史来源及 v35 数据快照。
- 固定词簇：OpenFront v37.3 / patch notes / Solo custom maps / Crowd Control / alliance trade 及各语等价词。玩家任务是判断自己的地图游玩资格、主播连接入口和结盟后贸易恢复条件；上一版主答案缺少这些正式变化。GSC 2026-11-04 至 2026-12-01（Web final，schema 2，词级用 byProperty，页面诊断用 byPage）早于发布，不估算新版收益。五语版本、内容、类型、生产构建、链接、SEO 差异和首页导航验收后，合并即完成并转 Monitoring；仅新正式变化、事实错误或部署日 T 后 T+1 至 T+28 完整 GSC final 窗口触发复核，国家和设备固定或分列。

以下为此前批次核验记录，版本和游标以各段记录日期为准。

- 核弹切地当前答案维护：[v36 正式修正与 v35 历史清单](research/2026-11-21-nuke-annexation-v36-maintenance.md) 在五语既有主答案首屏区分辐射坑隔海仍可兼并、同 tick Nation 重复兼并修复、内陆小尖角保护；原精细捕获排序与案例保留 v0.35.0..v0.35.2 范围，各旧小节标题明确历史。正式正文没有给出的当前完整算法、数字或普遍海岸豁免不扩写。本 PR 合并即完成并转 Monitoring；仅相关正式变化、确认错误或实际部署日 T 后 T+1 至 T+28 完整 GSC final 窗口触发。

- 正式 v36.5 与 Nation 联盟答案维护：[五语正式补丁及 v36.4 续期确认边界](research/2026-11-20-alliance-renewal-maintenance.md) 同步五语首页与版本主答案：广告开启时游戏首页页脚留白修复，氏族地图 staff-lock 提示可翻译并解释兼并期间无法放弃领地。既有联盟指南补齐请求只在续期提示出现期间有效，双方同意且活动倒计时更新后才可依赖新期限，不保证 Nation 接受。其他 AI 分支、请求计时和旧案例保留 2026-09-18 / v0.34.9 范围。本 PR 合并即完成并转 Monitoring；仅相关正式变化、确认错误或实际部署日 T 后 T+1 至 T+28 的完整 GSC final 窗口触发重开。

- 正式 v36.4 响应：[五语补丁与建造倍率设置维护](research/2026-11-19-v364-release-maintenance.md) 同步既有版本主答案、首页与 shortcuts；设置默认开启，可关闭重复建造键的倍率循环，Alt+滚轮仍可调量。联盟续期只在提示窗口接受请求；巨图水上核爆崩溃、大厅误退出提示、榜单和氏族基金政策文案按正式正文保留范围。本 PR 合并即完成并转 Monitoring；下一触发为正式变化、确认错误或实际部署日 T 后 T+1 至 T+28 的完整 GSC final 窗口。

- v36.3 正式维护：[五语 500 人公开自建上限与氏族基金](research/2026-11-18-v363-release-maintenance.md) 同步五语版本页、首页版本及既有私人房间主答案首屏；旧 v36.2 设置保留 2026-11-15 范围，生成数据仍为 v35。本 PR 合并即完成并转 Monitoring；下一触发为相关正式变化、确认错误或实际部署日 T 后 T+1 至 T+28 完整 GSC final 窗口。正式游标为 v0.36.3（2026-11-17T13:50:53Z），tag commit `295829ac34a4e7043af1759be238438783720a4e`；upstream main 独立游标为 `8f1a0addc4b3ca7863dd370ba06dcafa17ba1f94`，不据其后续条款变更扩写公开游戏机制。

- 回放入口维护：[五语 v36 默认查看器与 Continue 入口](research/2026-11-17-replay-default-maintenance.md) 修正既有 seekable-replay-viewer 的首屏、标题与摘要，说明新查看器已默认启用并直达已有本语接管指南；下文保留 2026-10-21 的 v35 细节边界，不把旧开关、存储与性能数字重新认证为当前规则。本 PR 合并即完成并转 Monitoring；下一触发为正式回放变化、确认错误或本批 T+1 至 T+28 完整 GSC final 窗口。

- Ranked FFA 历史答案维护：[五语旧队列与现行评分入口](research/2026-11-16-ranked-ffa-history-maintenance.md) 将旧页标题、摘要与首屏明确为历史，按正式 v36 的替代说明直达已有 FFA Rating 主答案；旧机制保留 2026-10-12 范围，不认证为当前公开 FFA 规则。本 PR 合并即完成并转 Monitoring；下一触发为正式评分变化、确认错误或本批 T+1 至 T+28 完整 GSC final 窗口。

- 地图尺寸答案维护：[v36 World 地图边界](research/2026-11-15-map-size-maintenance.md) 为既有五语 map-size-compact-mode 补齐 World 10000、World 4000 替换 Giant World 及手机负载边界；v33.7 尺寸排行、Compact 数值和人数例子明确保留历史范围，不冒充当前全图排名。本 PR 合并即完成并转 Monitoring；下一触发为相关正式地图变化、确认错误或本批自身完整 GSC final 窗口。

- 快捷键速查维护：[v36 五语操作增量](research/2026-11-14-shortcuts-maintenance.md) 补齐既有 `/shortcuts/` 的 J/O 捐赠、I 玩家面板、H 独立建造，以及建造数量 1→5→10→15 至 50 的循环和 Alt+滚轮。训练长文保留原 v35 核验范围，不新增重复答案。本 PR 合并即完成并转 Monitoring；下一触发为相关正式操作变化、确认错误或本批自身完整 GSC final 窗口。

- 移动建造维护：[五语快捷建造答案](research/2026-11-13-mobile-quick-build-maintenance.md) 将既有 mobile-controls 的首屏和建造小节同步至正式 v36 常驻栏、预览移动及二次点按确认；手势阈值和舰队细节保留旧核验边界。本 PR 合并即完成并转 Monitoring，下一触发仅为正式操作变化、确认错误或自身完整 GSC final 窗口，不新增同意图页面。
- 正式 v36 响应：[`v0.36.12`](https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.36.12) 仍是最新正式版；当前 tag commit 为 `b73086031c1f2a42d468207b9a66ad6895585b12`，API 发布于 `2026-12-02T13:54:33Z`。五语 `/changelog/v36/` 补齐 Steam 应用内的 Jingle Jam 横幅和 GOSH Charity 礼包，并保留库存显示修复与 v36.11 的卡片、地图和捐赠声明。五语首页既有 v36.12 入口、[活动边界](research/2026-12-01-v3610-release-maintenance.md)、v35 生成快照与 Footer 不变。详见 [v36.12 维护来源](research/2026-12-02-v3612-release-maintenance.md)。五语版本、内容、类型、生产构建、链接和 SEO 差异验收后，本 PR 合并即完成并转 Monitoring；下一触发为新正式 Release、已确认错误或部署后 T+1 至 T+28 的完整 GSC final 窗口。
- upstream `main` 独立游标为 `973f3d6cfc447b281b8d811f6c31d18c1ad4ff8e`（2026-12-03 核验）；其场景编辑器改动和 `v0.37.0-beta2` 预发布不作为正式版玩家承诺。
- 开局落后节奏维护：[五语首城预算案例](research/2026-11-30-early-game-behind-tempo-pivot-community-source-pack.md#2026-11-30-standard-ffa-city-budget-correction) 保留既有唯一答案，区分机器人面板与自己的金币余额，修正首城门槛并移除固定兵力上限跳变。五语单篇审计、渲染及链接验证后，合并即完成并转 Monitoring；仅相关正式变化、确认错误或发布后 T+1 至 T+28 完整 GSC final 窗口触发复核。
- 中期生存答案维护：[五语 SAM 与导弹发射井造价修正](research/2026-11-29-midgame-sam-maintenance.md) 修正现有攻略的摘要、表格和海峡案例，不将四座 SAM 写成廉价或保证成功的防御。本 PR 合并即完成并转 Monitoring；仅相关正式规则变化、确认错误或实际部署日 T 后 T+1 至 T+28 的完整 GSC final 窗口触发复核。
- 正式 Release 游标：[`v0.35.10`](https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.35.10)，tag commit `79aed26b677c234046ac6c82d1ed95f82b0e0227`；API 发布时间为 2026-11-03T04:05:22Z，非 TEST、非预发布。五语 v35 主答案已补齐 Viverse 集成的正式边界；v35.9 的 Tutorial 扩充、氏族 Top donors 与 Store 余额修复，v35.7 的 Tutorial、氏族 Map alpha、加载失败反馈与外观 AI 标签保留各自边界。v35.10 没有宣布战斗、经济、地图或成长规则变化。对应维护记录见 [v35.10 Release maintenance](research/2026-11-04-v3510-release-maintenance.md)；发布后转 Monitoring，仅新正式变化、确认错误或自身完整 final 窗口触发重开。
- 核弹切地编辑核验边界：正式 v0.35.0（`dfd420fd7836ae023504a9440d9d68897745b7b4`）至 v0.35.2 的 `PlayerExecution.ts` 相同；旧 v0.34.25 没有新增切地路径。其他常青页尚未因此自动升级。
- 改键维护：[五语正式版操作边界](research/2026-10-21-stable-controls-maintenance.md) 发布即完成并转 Monitoring；速查页和训练页同步 X 全舰队、F 表情、R 快捷聊天及自定义绑定优先。只核验本轮所改操作，核武数值保留原引用边界；下次由正式操作变化、已确认错误或完整 GSC final 窗口触发。
- 上游 `main` 独立游标：`4ae6e3e4c277166a457cfa5e84fb43d3ffc94fd9`；2026-11-04 已用 GitHub REST 核验，包含未发布的服务端 JWKS 请求修复，不据 main 改写公开事实。v35.10 维护依据正式 Release，发布即转 Monitoring。
- 禁运答案维护：[五语事实修正与重复路由合并](research/2026-10-23-embargo-answer-maintenance.md) 发布即完成并转 Monitoring；唯一主答案保留 `guides/embargo-timing-and-trade-control/`，新 v35 重复路由跳转到对应语言。下次仅由相关正式规则变化、事实错误或其自身完整 GSC final 窗口触发。
- 历史边界：`v0.33.11...main` 已分叉（ahead 128 / behind 38），不能把 ahead/behind 当成线性“版本后新增”。
- GSC 历史 7 天缓存：2026-09-10..09-16，旧页面求和口径，不能当当前 query 排名基线。
- GSC 历史 28 天缓存：2026-08-20..09-16，旧页面求和口径；当前 schemaVersion 2 基线保存在私有缓存，截止日和对账见搜索改善计划。
- 需求源：站点开放 Issues/PR 为 0；Feedlog 按自动化策略不访问；上游 #4237 无新讨论。
- 本轮铁路网络社区及 tag 核验：[`2026-08-28-train-network-community-source-pack.md`](research/2026-08-28-train-network-community-source-pack.md)。
- 本轮全局威胁评估社区及 tag 核验：[`2026-09-01-threat-assessment-community-source-pack.md`](research/2026-09-01-threat-assessment-community-source-pack.md)。
- 本轮 Defense Post 社区及 tag 核验：[`2026-09-02-defense-posts-community-source-pack.md`](research/2026-09-02-defense-posts-community-source-pack.md)。
- 本轮 Four Islands 团队协同社区及 tag 核验：[`2026-09-03-four-islands-team-coordination-community-source-pack.md`](research/2026-09-03-four-islands-team-coordination-community-source-pack.md)。
- 本轮兼并与包围社区及 tag 核验：[`2026-09-04-annexation-enclosure-community-source-pack.md`](research/2026-09-04-annexation-enclosure-community-source-pack.md)。
- 本轮团队出生布局社区及 tag 核验：[`2026-09-05-team-spawn-formation-community-source-pack.md`](research/2026-09-05-team-spawn-formation-community-source-pack.md)。
- 本轮集中发展与扩张转换社区及 tag 核验：[`2026-09-06-tall-vs-wide-community-source-pack.md`](research/2026-09-06-tall-vs-wide-community-source-pack.md)。
- 本轮移动端触控执行社区及 tag 核验：[`2026-09-07-mobile-controls-community-source-pack.md`](research/2026-09-07-mobile-controls-community-source-pack.md)。
- 本轮运输船登陆社区及 tag 核验：[`2026-09-08-transport-landings-community-source-pack.md`](research/2026-09-08-transport-landings-community-source-pack.md)。
- 本轮团队经济空间社区、官方及 tag 核验：[`2026-09-09-team-economy-space-community-source-pack.md`](research/2026-09-09-team-economy-space-community-source-pack.md)；官方事实补充见 [`2026-09-09-team-economy-official-notes.md`](research/2026-09-09-team-economy-official-notes.md)。
- 本轮回放复盘社区、正式 Release 及 tag 核验：[`2026-09-15-replay-review-community-source-pack.md`](research/2026-09-15-replay-review-community-source-pack.md)。
- 本轮自适应建造顺序社区、正式 v0.34.3 Release、tag 源码与测试核验：[`2026-09-16-adaptive-build-order-community-source-pack.md`](research/2026-09-16-adaptive-build-order-community-source-pack.md)。
- 本轮 Ranked 1v1 社区、正式 v0.34.3 Release、Ranked 配置与 tag 源码核验：[`2026-09-16-ranked-1v1-community-source-pack.md`](research/2026-09-16-ranked-1v1-community-source-pack.md)。
- 本轮 Ranked 1v1 选题 Scout 与边界报告：[`2026-09-16-next-community-scout.md`](research/2026-09-16-next-community-scout.md)。
- 本轮 Europe FFA 地图路线社区与正式 v0.34.7 tag 核验：[`2026-09-17-europe-ffa-openings-community-source-pack.md`](research/2026-09-17-europe-ffa-openings-community-source-pack.md)。
- 本轮 Nation 联盟决策社区与正式 v0.34.9 tag 核验：[`2026-09-18-nation-alliance-decisions-community-source-pack.md`](research/2026-09-18-nation-alliance-decisions-community-source-pack.md)。
- 本轮 World FFA 出生与首路的社区、正式 v0.34.11 tag 核验：[`2026-09-19-world-map-ffa-spawns-community-source-pack.md`](research/2026-09-19-world-map-ffa-spawns-community-source-pack.md)。
- 本轮 Impossible 单人默认奖章战役的社区、正式 v0.34.11 tag 核验：[`2026-09-20-impossible-singleplayer-community-source-pack.md`](research/2026-09-20-impossible-singleplayer-community-source-pack.md)。
- 本轮 No Alliances 决策的社区、正式 v0.34.12 Release、tag 源码与测试核验：[`2026-09-21-no-alliances-mode-community-source-pack.md`](research/2026-09-21-no-alliances-mode-community-source-pack.md)。
- 本轮 Team 胜利门槛决策的社区、正式 v0.34.15 Release、tag 源码与测试核验：[`2026-09-23-team-victory-threshold-community-source-pack.md`](research/2026-09-23-team-victory-threshold-community-source-pack.md)。

## What's New 跟踪摘要

| 玩家主题 | 当前状态 | 公开边界 | 下一转换 |
|---|---|---|---|
| Overtime 胜利门槛 | `Released` | v0.34.25 普通公开 FFA 默认启用且无独立大厅徽标；30:00 后每 30 秒降低 1 点；严格高于门槛才获胜；自定义 Team 启用时基础门槛为 80% | 本次五语主攻略事实维护发布即完成；后续只随正式规则变化、事实错误或有效完整观察窗口更新 |
| Team Doomsday 门槛 + wasteland | `Released` | v0.33.7：团队使用 3/6/10/15/21/28/35% 七档门槛，腐化地变为 wasteland | 已同步五语 v33 总览与 Doomsday 主答案；后续只随正式规则变化更新 |
| Water Nukes 运输船寻路 | `Released` | v0.34.0-beta1 收录路径图重建；旧绕路截图仅作历史对照 | 已同步五语 Water Nukes 与公开来源；后续只随正式规则变化更新 |
| 完整大厅 Detailed View | `Released` | v0.34.0：按模式展示公开大厅、deep link 与 trusted-only 锁；v0.34.1 减少 trusted-only 排布并改善 CrazyGames 提示 | 已同步五语 v34 总览；后续只随正式入口或资格变化更新 |
| Clan Treasury 捐赠 | `Released` | v0.34.0：可向 clan treasury 转入玩家货币；继续保留永久且不可退款警告 | 已同步五语 v34 总览；后续只随正式货币或权限变化更新 |
| Spectator mode | `Released` | v0.33.7：可经大厅代码选择 Spectate，不出生、不占玩家席位 | 已同步五语 modes；后续核对正式入口变化 |
| SAM 动态升级射程 | `Merged` | 内部账本已记录；动态射程与预览尚未由正式 Release 确认，常青核武页不提前改写 | Release 收录后核对最终升级过程、范围预览与性能边界 |
| 地图预加载 | `Released` | v0.34.0 已把地图加载提前；仍不承诺固定秒数或所有设备一致 | 已同步五语 v34 总览；后续只随正式加载流程变化更新 |
| 外观 loadout | `Released` | v0.34.0：cosmetic inventory、十个编号 loadout、Unequip All、商店预览与恢复选择已上线 | 已同步五语 v34 总览；后续只随正式账号行为变化更新 |
| Warship veterancy 与 Port repair | `Released` | v33：最多三档经验；战舰击杀、10 艘运输船或 25 艘贸易船捕获可升级；升级提高最大生命与炮击伤害，不立即治疗 | 已同步五语战舰经验攻略、Team naval-control 与 nuclear-deterrence 相邻入口；后续只随正式规则变化更新 |
| MIRV 全局价格阶梯与本地装填 | `Released` | v0.34.11：25M + 本局每次既有 MIRV 发射 15M；无全局 60 秒发射锁定，每根 Silo 管独立装填 | 已同步五语 MIRV、核弹计算器、核武机制、hotkeys、Water Nukes、post-MIRV recovery 与 nuclear-deterrence；后续只随正式规则变化更新 |
| 公开 profile、history game link 与回放玩家面板 | `Released` | v0.34.0/v0.34.1：profile 公开，history card 可复制普通 game link，spectator replay 可打开 PlayerInfoPanel；旧版本 shell 仍有条件可用 | 已同步五语 v34 总览与 replay-review；后续只随正式隐私、history 或 replay 路由变化更新 |
| 联盟操作盘、可区分颜色、商店预览 | `In development` | P1/P2 观察 | 评审稳定或合并后再判断玩家价值 |
| Ranked 2v2 固定队友 | `In development` | 外部依赖不可验证，只内部观察 | 依赖与服务端状态公开可验证后再判断 |
| 安全、滥用、私有依赖、未批准/DevOps/重构 | `Suppressed` | 不公开 | 正式安全修复发布后才重新评估 |

## 统一度量表

| ID / 结果 | 基线或最新值 | 成功/停车门槛 | 当前判断 |
|---|---|---|---|
| `WN-01` 栏目交付 | 五语版本文章、稳定 v34 URL、入口、RSS Released 筛选、文章状态 e2e 已上线 | 公共页面不暴露 Issue/PR；v34 发布时只切换 `releaseStatus`；无变化不刷新公共日期 | Monitoring |
| `NUKE-01` 唯一主答案 | 有效 7 天：专页 97 展现/3 点击；hotkeys 64 展现/0 点击 | 主意图转向专页且专页排名更高 | 已达标，关闭 Monitoring |
| `ATTACK-01` 需求 | 28 天精确需求 1 次展现；#4237 无新讨论 | 行为明确或真实重复需求出现 | Parked；只比较触发指纹 |
| `MAP-01` 需求 | 两图 GSC/Issues 精确需求 0 | 需求或可操作的地图专属来源出现 | Parked；只比较触发指纹 |
| v33.6 回放入口 | GSC 截止日 2026-08-17，早于 2026-08-19 Release | 首个完整发布后窗口再评价 query-to-page | 暂不下结论，不重复改稿 |
| `DOOM-SEO-01` 落地 | 2026-08-11..17：399 展现/0 点击；v33 180，五语主攻略 57 | 路径级 title、索引入口和摘要锚文本合并后，首个完整稳定窗口中主攻略份额与点击改善 | 本批次合并即进入 Monitoring；不扩写正文 |

## 最近有效运行

| 日期 | 计划 | 结果 | 验证 / 决策 |
|---|---|---|---|
| 2026-09-23 | v0.34.15 Release response + `LF-COMMUNITY-ROLLING` Team 胜利门槛决策 | 新建五语 `/guides/team-victory-threshold/`，回答 Team 如何围绕 80% 团队领土、非 fallout 分母、严格比较、十 tick 检查、终结者/支援/储备职责与模式计时器收官；同步五语 v34 版本笔记和 Team Roles、Team Economy、Winning Overtime 入口 | 4 篇实际分析 Reddit、3 个实际核验 YouTube 页面、5 个官方 OpenFront 来源；五语正文独立达到 1500 词门槛、逐节 401、guide/release/content/check/build/links/SEO 验收并直接推送 main 后交付。 |
| 2026-09-21 | v34.12 Release response + `LF-COMMUNITY-ROLLING` No Alliances 决策 | 五语 v34 总览和移动下载页推进正式版本边界；新建五语 `/guides/no-alliances-mode/`，用 BORDER 区分预备队、敌对接触数、第三方受益者、贸易/团队关系与终局转换，并接通 Guides、威胁评估和外交背叛 | 3 篇实际分析 Reddit、3 个 watch 页官方分镜核验的 YouTube、v0.34.12 Release/tag 与官方测试；五语各 1500 词、逐节 401 词、内容、版本、构建、链接和 SEO 验收通过后交付。 |
| 2026-09-20 | `LF-COMMUNITY-ROLLING` Impossible 单人战役 | 新建五语 `/guides/impossible-singleplayer/`，回答默认设置的奖章资格、安全核心、Nation 均势、登陆出口与严格领土终局；接通 Guides 与 Nation 压力 | 3 篇实际分析 Reddit、3 段实际核验字幕、v0.34.11 tag 与来源包；单篇审计五语逐节通过。本 PR 合并即完成本轮主题并继续滚动 Production；后续只随正式规则或已确认事实错误复核。 |
| 2026-09-19 | v34.11 Release response + `LF-COMMUNITY-ROLLING` World FFA 出生与首路 | 五语 v34 总览和移动下载页推进正式版本边界；新建五语 `/guides/world-map-ffa-spawns/`，按现场邻居、首块地、独立陆/水备用出口和本土预备队作路线决策，并接通 Guides、FFA 开局和地图策略 | 3 篇实际分析 Reddit、3 段实际核验视频字幕、正式 v0.34.11 tag 与来源包；五语逐节与 1500 词门槛、内容、版本、构建、链接和 SEO 验收通过后交付，下一轮不重复本图落点与主备出口 |
| 2026-09-18 | v34.9 Release response + `LF-COMMUNITY-ROLLING` Nation 联盟决策 | 五语 v34 总览与移动下载页推进正式边界；新建五语 `/guides/nation-alliance-decisions/`，用 PACT 区分玩家请求、拒绝、可用窗口和到期/背叛前的预备队，并接通 Guides 与 Nation 压力 | 4 个实际分析 Reddit、4 个带字幕 YouTube、v0.34.9 tag 源码与测试；五语逐节与来源包、release、构建和链接验收通过后，本 PR 合并即完成本轮主题并继续滚动 Production |
| 2026-09-17 | v34.7 Release response + `LF-COMMUNITY-ROLLING` Europe FFA 开局路线 | 五语 v34 概览、移动下载页推进正式边界，铁路指南修正 v0.34.5 全局饱和曲线；新建五语 `/guides/europe-ffa-openings/`，用 LANE 检查独立 Europe 地图、河流、Nation/真人争路和主备出口，接通 Guides、FFA 开局与地图策略 | 3 个实际分析 Reddit、3 个带可核验字幕 YouTube、9 个官方 URL；guide audit 五语逐节与来源包门槛通过；本 PR 合并即完成本轮主题并继续滚动 Production |
| 2026-09-16 | `LF-COMMUNITY-ROLLING` Ranked 1v1 决策 | 新建五语 `/guides/ranked-1v1/`，用 SCOPE 框架回答出生几何、Bot/海岸路线控制、10/15 分钟 Ranked 计时，以及 City、Port、Factory、Defense、Silo、Boat 和终局停止信号；接入五语 Guides Combat 分组 | 3 个实际分析 Reddit、3 个带可核验字幕 YouTube、6 个官方来源；guide audit 五语、来源包研究门槛通过；合并即完成本轮主题并继续滚动 Production |
| 2026-09-16 | v34.3 Release response + `LF-COMMUNITY-ROLLING` 自适应建造顺序 | 五语 v34 总览与 mobile-app-download 同步 v0.34.3；新建五语 `/guides/adaptive-build-order/`，用 LIMIT 回答下一笔 Gold 应成为 City、Port、Factory、防御或流动储备，并按 v0.34.2 提速修订军力停止线 | 3 个实际分析 Reddit、3 个实际分析 YouTube、61 个官方 URL、1,775 英文研究词；guide audit、release 5/5、content 95/95 + What's New 11/395、check 0 errors/9 hints、build 420 页、links 19,027、SEO 415/415 均通过；合并即完成本轮主题并继续滚动 Production |
| 2026-09-15 | v34.1 Release response + `LF-COMMUNITY-ROLLING` 回放复盘 | 五语 v34 总览同步 v0.34.0 稳定功能和 v0.34.1 trusted-lobby 修订；新建五语 `/guides/replay-review/`，用 TRACE 区分当时已知、回放可见、可控制断点与下一局单变量实验，并接通五语 first-match | 5 个实际分析 Reddit、3 个带可核验字幕 YouTube、24 个官方 URL、3,953 英文研究词；guide audit、content audit 95/95、check、build 415 页、e2e 390/390、links 18,737、SEO 410/410 均通过；合并即完成本轮主题并继续滚动 Production |
| 2026-09-11 | `LF-COMMUNITY-ROLLING` Nation 压力与扩张停止线决策 | 新建五语 `/guides/nations-pressure/`，用 P-R-E-S-S 框架回答 Nation 目标选择、75% Troops 候选上限、外部受益者、停止线、模式/地图调整与反制；同步 MIRV v34 事实修正，并接通五语 Guides、Threat Assessment、Land Combat 与 Nuclear Deterrence | 4 个实际分析 Reddit、3 个实际播放核验 YouTube、7 个官方来源、3,407 英文研究词；guide audit、content audit、check、build、links、e2e 与交付闭环均已完成 |
| 2026-09-09 | `LF-COMMUNITY-ROLLING` 团队经济空间决策 | 新建五语 `/guides/team-economy-space/`，用 SPACE 框架回答如何为 City、Factory、Port 与铁路预留空间、按付款人计算成本、验证停站/海贸路线、分配捐赠与保护责任，并在路线失效时退出；接通五语 Guides、Port-vs-Factory、Train Network 与 Team Roles | 3 个实际分析 Reddit、3 个实际播放核验 YouTube、v0.33.14 官方 Release/tag、Config、执行逻辑与测试；guide audit、content audit、check、build、links 与交付闭环已完成 |
| 2026-09-08 | `LF-COMMUNITY-ROLLING` 运输船登陆决策 | 新建五语 `/guides/transport-landings/`，用 COAST 框架回答可达海岸、最多三艘活动运输船、递减余额波次、Warship 护航、滩头纵深和取消条件；接通五语 Guides、Island Defense 与 Team Naval Control | 3 个实际分析 Reddit、3 个实际播放核验 YouTube、9 个官方来源；guide audit 五语与研究门槛通过并合并即完成本轮主题，继续滚动 Production |
| 2026-09-07 | `LF-COMMUNITY-ROLLING` 移动端触控执行 | 新建五语 `/guides/mobile-controls/`，用 TAP 框架回答手动出生、点击/平移/缩放、动态环形菜单、攻击比例、建造/核武状态、单舰与 800 ms 框选；接通五语 Guides、Hotkeys 与 FAQ | 3 个实际分析 Reddit、3 个实际播放核验 YouTube、13 个官方来源；guide audit 五语与研究门槛通过；完整验证与 PR 合并即完成本轮主题并继续滚动 Production |
| 2026-09-06 | `LF-COMMUNITY-ROLLING` 集中发展与扩张转换 | 新建五语 `/guides/tall-vs-wide/`，回答安全核心何时应建立第二支点、L-A-N-D 转换检查、岛屿登陆、Overtime 截止点、失败反制与模式调整；接通五语 Guides、economy-fundamentals 与 island-defense | 3 个 Reddit、4 个已核验完整自动字幕的 YouTube、10 个官方来源；guide audit 五语与研究门槛通过；完整验证与 PR 合并即完成本轮主题并继续滚动 Production |
| 2026-09-05 | v33.14 Release response + `LF-COMMUNITY-ROLLING` 团队出生布局 | 五语 v33 总览同步模态框滚动修复与 v33.13 Overtime 默认边界；新建五语 `/guides/team-spawn-formation/`，回答队友圆环、独立路线、共同战线、手动与随机出生，并接通 Guides、first-match 与 team-roles | 3 个核心 Reddit、3 个已核验字幕的 YouTube、7 个官方来源；guide audit 五语与研究门槛通过后，合并即完成本轮主题并继续滚动 Production |
| 2026-08-25 | v33.11 Release response + `LF-COMMUNITY-ROLLING` Overtime 决策 | 五语 v33 总览升级到 v33.11；新建五语 `/guides/winning-overtime/`，回答门槛、严格比较、fallout 分母、领先防守与追赶截止点，并接通 Guides、modes 与 first-match | 4 Reddit、3 YouTube、20 个官方来源；guide audit 五语与研究门槛通过；本批次合并即完成本轮主题并继续 Monitoring / 滚动 Production |
| 2026-08-26 | `LF-COMMUNITY-ROLLING` Warship veterancy 与维修决策 | 新建五语 `/guides/warship-veterancy/`，解释三档经验、混合进度、升级不治疗、150 格被动维修、港口主动维修池、75% 返航线，并接通五语 Guides、Team naval-control 与 nuclear-deterrence | 6 Reddit、5 YouTube、5 个官方来源；guide audit 五语与研究门槛通过；合并即完成本轮主题并转入 Monitoring |
| 2026-08-27 | `LF-COMMUNITY-ROLLING` Trade versus Piracy 决策 | 新建五语 `/guides/trade-vs-piracy/`，解释路线距离、港口生成、捕获资格、外交开关、两个数字场景与退出条件，并接通五语 Guides、Port-vs-Factory 与 Team naval-control | 4 Reddit、3 YouTube、6 个官方来源；guide audit 五语与研究门槛通过；合并即完成本轮主题并转入 Monitoring；下一触发为新的社区唯一意图或正式规则变化 |
| 2026-08-28 | `LF-COMMUNITY-ROLLING` 铁路网络决策 | 新建五语 `/guides/train-network/`，解释 Factory 生成尝试、110 格搜索、155.6 格路段上限、十站惩罚、枢纽与分支场景，并接通五语 Guides、Port-vs-Factory 与 Economy Fundamentals | 3 Reddit、3 YouTube、8 个官方来源；guide audit 五语与研究门槛通过后，合并即完成本轮主题并转入 Monitoring |
| 2026-09-01 | `LF-COMMUNITY-ROLLING` 全局威胁评估 | 新建五语 `/guides/threat-assessment/`，回答开局后如何扫描全图、选择安全目标、保留应急储备并在新边界变成侧翼前停止；接通五语 Guides、FFA opening 与 Economy fundamentals | 3 Reddit、4 YouTube、7 个官方来源；guide audit 五语与研究门槛通过；PR 合并即完成本轮主题并继续滚动 Production |
| 2026-09-02 | `LF-COMMUNITY-ROLLING` Defense Post 部署与纵深 | 新建五语 `/guides/defense-posts/`，回答 30 格范围、50 ticks 施工、50,000–250,000 费用阶梯、同格不重复叠乘、两类数字场景与绕路反制；接通五语 Guides、building-timing 与 land-combat | 3 Reddit、3 YouTube、4 个官方来源；guide audit 五语与研究门槛通过；PR 合并即完成本轮主题并继续滚动 Production |
| 2026-09-03 | `LF-COMMUNITY-ROLLING` Four Islands 团队协同 | 新建五语 `/guides/four-islands-team-coordination/`，回答四岛分区、路线账本、桥梁/锚点/压力/储备职责、运输窗口、双队与四队核防守场景；接通五语 Guides、island-defense 与 team-roles | 5 Reddit、3 YouTube、10 个官方来源；guide audit 五语与研究门槛通过；合并即完成本轮主题并继续滚动 Production |
| 2026-09-04 | `LF-COMMUNITY-ROLLING` 兼并与包围节奏 | 新建五语 `/guides/annexation-enclosure/`，回答小额试探、内陆集群闭合、活动攻击归属、地形成本、两类数字场景、失败反制与地图/模式调整；接通五语 Guides、threat-assessment 与 land-combat | 3 Reddit、3 YouTube、4 个官方来源；guide audit 五语与研究门槛通过；合并即完成本轮主题并继续滚动 Production |
| 2026-08-23 | `LF-COMMUNITY-ROLLING` 陆战决策 | 新建五语 `/guides/land-combat/`，用实际攻击兵力、地形、Defense Post、接触面与反推抵消回答“兵多为何仍推不动”；同时修正五语军事短页的绝对化结论并接通恢复手册 | 4 Reddit、4 YouTube、7 个官方来源；guide audit 五语与研究门槛通过；本批次合并即完成本轮主题，滚动 Production 继续从新意图选择 |
| 2026-08-23 | v33.9 Release response + `WN-01` 事实修正 | 五语 v33 总览升级到 v33.9 并明确 v33.8/v33.9 不改变对局规则；v34 预览撤下已随 v33.7 发布的 spectator/Team Doomsday，改为不承诺固定秒数的地图预加载；loadout 与预加载进入内部 canonical 账本 | release contract 5/5；严格审计 95/95 + 8 internal/280 public；Astro check 0 errors；build 305 页；links 12,719；定向 e2e 149/149；合并即继续 Monitoring，正式 Release 前不改常青规则 |
| 2026-08-22 | 13 个长文主题全部交付 | A–E 五批完成五语主答案、五份来源包、核弹计算器、两张单图页、自然入口与相邻互链；全部退出活动 Production | 严格审计 95/95；Astro check 0 errors；build 305 页；links 12,719；完整 e2e 371/371；后续只在正式变化或事实错误时重开 |
| 2026-08-21 | `WN-01` 公共文章 MVP | What's New 改为五语版本文章索引；新增 v34 `Not released yet` 文章，复用 `/changelog/v34/` 稳定 URL；首页只展示文章摘要，RSS 过滤预发布版本，Issue/PR 仅留内部账本 | `pnpm content:audit -- --strict`、`pnpm check`、`pnpm build`、`pnpm check:links`、文章 e2e；正式 v34 发布时只切换 `releaseStatus` |

以后只保留最近 3–5 个改变活动通道、公共来源锚点或决策门槛的有效运行；被替换的行移入月度归档。无变化运行不得写入本文件。
