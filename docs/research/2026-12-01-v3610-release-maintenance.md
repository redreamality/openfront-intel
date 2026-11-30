# v0.36.10 正式版本响应

核验日期：2026-12-01（Asia/Vladivostok）。目标词簇：OpenFront v36.10、player card、Jingle Jam、GOSH Charity pack。玩家任务：找到卡片的显示位置、募款时间、实时总额位置，以及礼包取得条件。

既有唯一答案是五语 `/changelog/v36/`，从首页最新版本卡片和版本索引进入。此前首页和正文仍显示 v36.9，未承接上述三个新增事实；不另开补丁页。正式 Release 触发本轮，不以搜索量为门槛；最近 GSC 缓存为 schemaVersion 2、web/final、2026-10-28 至 2026-11-24，不用于推断本次词簇需求。新长文词数及社区来源配额不适用。

## 来源与边界

- [正式 GitHub Release](https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.36.10)：通过 GitHub API 读取，非 draft、非 prerelease、非 TEST；发布时间 `2026-11-30T17:39:13Z`。只把最新小节的三项归给本补丁。卡片在结算、玩家面板和大厅显示；2026-12-01 至 2026-12-14 为 GOSH Charity 募款，游戏首页和大厅显示实时总额；捐赠对象必须是 OpenFront 的 Jingle Jam 活动。正文不推断最低金额、领取步骤、礼包内容或活动结束后的可领取性。
- [正式 tag commit](https://github.com/openfrontio/OpenFrontIO/commit/a7a5bb588f68e7facc9f448c12c886c08ed5bffe) 只用于标识对应源码；独立的 [upstream main](https://github.com/openfrontio/OpenFrontIO/commit/be8a77d0fdb95afde6c6236a4f96afca62aa4262) 涉及 Atlas 地图元数据，不作为本补丁事实。没有宣布对局规则或公开自建房间 500 人上限变化。抽取快照及页脚保持 v35。

## 验收与复盘

五语首段、标题、描述、官方链接和首页入口同步；保留 v36.9 商店事实及旧补丁范围。检查 release/content 契约、类型、生产构建、内链、完整 SEO 诊断差异、五语首页到版本页回归、派生 URL 与生成快照哈希。本 PR 合并并部署即转 Monitoring；待实际部署日 T 后 T+1 至 T+28 完整 GSC final 窗口，按固定词簇与国家、设备口径复盘，查询用 byProperty、落地页诊断用 byPage。
