# SmartHSB 官网状态

更新于 2026-11-30。

## 当前基线
本次目录整理时本地 main 为 fb6b4e2，最近两次业务提交统一站内联系邮箱并整理帮助页。历史交接补丁、设计证据和旧日志快照已归入 docs/历史记录/本地交接资料/，仅本地保留。正式页面位于 website/，根 index.html 用于本地预览。赠金活动由 campaigns/welcome-bonus/tiers.json 提供档位，发布流程调用同目录 render.py。

## 已完成
协作入口和历史日志已分开。[历史工作日志](docs/历史记录/WORKLOG.md) 保留历次页面与发布记录。本轮为本地文档整理。

## 待跟进
2026-11-30 本地运行 node --test --test-reporter=tap tests/*.test.cjs，28 项全部通过，历史日志中的财经日历测试失败本次未复现。线上版本需按具体部署记录验证。
