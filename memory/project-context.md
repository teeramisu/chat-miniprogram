# chat-miniprogram — 常驻上下文（原 Cursor rule 内容）

用于快速对齐项目约束；更细的说明见 `skills/chat-miniprogram/SKILL.md`。

- **产品**：微信小程序「大厅」实时文字聊天；后端 **FastAPI** + **WebSocket** `/ws/lobby`，健康检查 **`/health`**。
- **仓库**：`teeramisu/chat-miniprogram` on GitHub；后端在 `backend/`，小程序根配置 **`config.js`**（`isProd` / `prodWsURL` 控制 `wss`）。
- **约束**：正式环境必须用 **wss** 与备案域名；微信后台配置 **socket 合法域名**。后端多实例需自行加共享消息层（当前为单机内存广播）。
- **进展与时间线**：见 [reference.md](reference.md)。
