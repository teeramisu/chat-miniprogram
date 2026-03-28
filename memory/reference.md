# chat-miniprogram — 项目记忆 / 进展明细

## 时间线（对话与实现摘要）

1. **初始状态**：仓库为贪吃蛇 + 未完成图片上传占位代码；`readme` 与连连看/贪吃蛇混杂；`package.json` 与小程序未打通。
2. **产品定型**：共同大厅、实时聊天、自建后端 **FastAPI**、部署 **阿里云**。
3. **实现**：
   - 小程序改为大厅 UI（昵称、连接状态、消息列表、输入发送）。
   - `backend/main.py`：`/ws/lobby`、系统提示（进入/离开对其他人广播）、聊天广播。
   - `config.js`：开发/正式 `wsURL` / `wssURL` 切换。
   - `backend/deploy/`：systemd、`nginx-ws.example.conf`、`Dockerfile`。
4. **仓库**：命名 **`chat-miniprogram`**；`.gitignore`；Git 用户 **teeramisu** / **eqzhjx@163.com**。
5. **网络与 Git**：本机曾无法直连 `github.com:443`；配置 **SSH**（`id_ed25519_github`）、`~/.ssh/config` 使用 **ssh.github.com:443**；推送成功，`main` 跟踪 `origin/main`。
6. **运维备忘**：ECS 路径示例 `/opt/chat-miniprogram/backend`（与 systemd 示例一致）。
7. **文档布局**：项目说明在 `skills/chat-miniprogram/SKILL.md`，进展与本文件在 `memory/`。

## 架构简图（逻辑）

```
微信客户端 --wss--> Nginx(443) --proxy--> uvicorn FastAPI :8000
                      /health  /ws/lobby
```

## 发布前检查清单

- [ ] 阿里云 Nginx `wss` 与证书正常，`curl https://域名/health` 通。
- [ ] `config.js`：`isProd === true`，`prodWsURL` 正确。
- [ ] 微信公众平台 socket 合法域名已填（仅域名）。
- [ ] `git push` 与远程一致。

## 相关链接

- GitHub：`https://github.com/teeramisu/chat-miniprogram`
- 微信：服务器域名（socket）、上传代码与审核在公众平台操作。
