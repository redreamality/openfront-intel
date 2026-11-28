# 中期生存攻略：SAM 与导弹发射井事实修正

核验日期：2026-11-29。类型：既有五语答案维护，不新增页面。

## 意图与范围

小国中期生存意图继续由 `/guides/midgame-survival-low-threat/` 承接，修正玩家在海峡防御中「是否买得起拦截、是否会挤掉地面防御」的判断。保留原有索引入口；纯 SAM 造价与配置查询仍由 `/guides/sam-launchers/` 承接，不为同意图开新页。这不是对两个攻略所有玩法数字的重新核验。

最近一次 GSC 缓存为 2026-10-28 至 2026-11-24，`schemaVersion: 2`、web/final。固定词簇使用 `sam launcher`、`openfront sam launcher`、`sam launcher openfront`、`what is a sam launcher`、`sam launchers`；词级指标取 `byProperty`，落地取非锚点 `byPage` 诊断，不能用页面行重建排名。该词簇可见样本当前主要着陆在 SAM 专页；它不代表小国中期生存需求，也不是本次修正的因果基线。发布后仅在实际部署日 T 的 T+1 至 T+28 完整窗口成为 final 时按固定范围复核。

## 正式证据

- [v0.36.9 正式 Release](https://github.com/openfrontio/OpenFrontIO/releases/tag/v0.36.9) 是本次核验版本。此处纠正错误，不声称该补丁改变了这些数值。独立 `main` 游标 `3533320f3e1bfae6d9e5ff3eda3c0083433a7763` 包含 [Jingle Jam 提交](https://github.com/openfrontio/OpenFrontIO/commit/f32bc6740e28038d8e2daa7553acc11e46d75419) 和 [商店分析提交](https://github.com/openfrontio/OpenFrontIO/commit/3533320f3e1bfae6d9e5ff3eda3c0083433a7763)，不用来确认已发布功能。
- [v0.36.9 EngineConfig](https://github.com/openfrontio/OpenFrontIO/blob/v0.36.9/packages/engine/src/configuration/EngineConfig.ts)：标准 SAM 造价为 `min(3,000,000, (n+1) × 1,500,000)`，从零建四座合计 10,500,000 金币；导弹发射井设施价 1,000,000 金币，弹药另计。旧正文的 12,000 金币也与其[原内部来源包](2026-10-02-midgame-survival-low-threat-community-source-pack.md)不符。
- [v0.36.9 Config](https://github.com/openfrontio/OpenFrontIO/blob/v0.36.9/packages/engine-lib/src/configuration/Config.ts) 将 SAM 与发射井冷却均配置为 90 tick；不使用旧毫秒值。
- [v0.36.9 SAM 执行逻辑](https://github.com/openfrontio/OpenFrontIO/blob/v0.36.9/packages/engine/src/execution/SAMLauncherExecution.ts) 在开火前检查目标和冷却。正文仅承诺就绪的一级发射架可对符合条件的目标开火，不承诺拦截数量、固定阵型成功率或反击能够拖慢对方冷却。

验收定义：五语摘要、表格和海峡场景对齐；无旧造价或冷却数字，无四座必防承诺；渲染标题及现有入口不变。运行本篇交付审计、核心内容审计、Astro 检查、生产构建、链接与 SEO 差异审计、`git diff --check`。本轮没有交互变化；不运行 e2e，也不重采新增长文的社区来源。
