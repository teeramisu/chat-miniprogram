---
name: chat-miniprogram
description: >-
  Describes the chat-miniprogram repo (WeChat mini program + FastAPI WebSocket lobby,
  Aliyun deployment, GitHub teeramisu/chat-miniprogram). Use when editing this
  project, debugging wss/未连接, extending the backend, releasing the mini program,
  or when the user asks about project history, architecture, or ops.
---

# chat-miniprogram 项目

## 是什么

- **小程序端**：原生微信小程序，单页大厅聊天（`pages/index`），通过 `wx.connectSocket` 连后端。
- **后端**：FastAPI，`WebSocket /ws/lobby`，广播 JSON；`GET /health` 健康检查。
- **目标**：共同大厅、实时聊天；生产环境自建后端在 **阿里云 ECS**，对外 **wss**，域名在微信公众平台配置 **socket 合法域名**。

## 仓库与路径

- **GitHub**：`https://github.com/teeramisu/chat-miniprogram`
- **本地**：工作区根目录即项目根；后端在 `backend/`，小程序在 `pages/`、`app.json`、`config.js`。

## 关键文件（改功能时先看）

| 区域 | 路径 | 说明 |
|------|------|------|
| WS 地址 | `config.js` | `isProd`、`devWsURL`、`prodWsURL`；上线必须 `wss://` |
| 聊天页逻辑 | `pages/index/index.js` | 连接、收发、昵称存 `wx.getStorageSync('chat_nickname')` |
| 后端入口 | `backend/main.py` | `LobbyHub`、`/ws/lobby`、消息类型 `chat` / `system` |
| 部署示例 | `backend/deploy/chat-backend.service`、`nginx-ws.example.conf` | systemd、Nginx 反代 wss |
| 容器 | `backend/Dockerfile` | `uvicorn` 监听 8000 |

## 协议约定

- 客户端 → 服务端：`{"type":"chat","nickname":"…","text":"…"}`（服务端校验后广播）。
- 服务端 → 客户端：`type` 为 `chat`（含 `id`、`nickname`、`text`、`ts`）或 `system`。

## 环境与发布注意

- **开发**：本机 `uvicorn`，开发者工具勾选「不校验合法域名」，`config.js` 中 `isProd: false` 使用 `ws://127.0.0.1:8000/ws/lobby`。
- **发布**：`isProd: true`，`prodWsURL` 指向 `wss://你的域名/ws/lobby`；服务器 Nginx 终止 TLS 并反代 WebSocket；小程序上传提审。

## Git / 协作

- 默认分支 `main`，远程 `origin` 指向 GitHub。
- Windows 若 HTTPS 不通，可用 SSH（`git@github.com:teeramisu/chat-miniprogram.git`），`~/.ssh/config` 可配置 `ssh.github.com:443`。

## 已知边界

- 大厅为**内存广播**，多实例 ECS 需 Redis 等共享层（未实现）。
- 根目录 `package.json` 含 Vue/Vite 遗留脚本，与当前原生小程序主流程无关。

## 更细的进展与时间线

见 [memory/reference.md](../../memory/reference.md)。
