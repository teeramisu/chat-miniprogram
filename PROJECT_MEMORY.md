# 项目记忆（进展摘要）

更完整的架构说明、文件索引与时间线见：

- `.cursor/skills/chat-miniprogram/SKILL.md`
- `.cursor/skills/chat-miniprogram/reference.md`

## 一句话

微信原生小程序大厅聊天 + **FastAPI WebSocket**（`/ws/lobby`），目标部署 **阿里云**，对外 **wss**；代码托管 **https://github.com/teeramisu/chat-miniprogram**。

## 当前阶段

功能与后端骨架已就绪；生产需配置域名、Nginx、`config.js` 中 `isProd`/`prodWsURL` 与微信公众平台 socket 域名。
