"""
大厅实时聊天 WebSocket 服务。
阿里云 ECS 上建议：Nginx 终止 TLS（wss）并反代到本机 uvicorn。
"""
import json
import time
import uuid
from typing import Any

from fastapi import FastAPI, WebSocket, WebSocketDisconnect

app = FastAPI(title="Lobby Chat")


class LobbyHub:
    def __init__(self) -> None:
        self._clients: dict[str, WebSocket] = {}

    async def register(self, client_id: str, ws: WebSocket) -> None:
        await ws.accept()
        self._clients[client_id] = ws

    def unregister(self, client_id: str) -> None:
        self._clients.pop(client_id, None)

    async def broadcast(self, payload: dict[str, Any]) -> None:
        dead: list[str] = []
        for cid, ws in list(self._clients.items()):
            try:
                await ws.send_text(json.dumps(payload, ensure_ascii=False))
            except Exception:
                dead.append(cid)
        for cid in dead:
            self.unregister(cid)

    async def broadcast_except(self, exclude_id: str, payload: dict[str, Any]) -> None:
        dead: list[str] = []
        for cid, ws in list(self._clients.items()):
            if cid == exclude_id:
                continue
            try:
                await ws.send_text(json.dumps(payload, ensure_ascii=False))
            except Exception:
                dead.append(cid)
        for cid in dead:
            self.unregister(cid)


hub = LobbyHub()


@app.get("/health")
async def health() -> dict[str, str]:
    return {"status": "ok"}


@app.websocket("/ws/lobby")
async def lobby(ws: WebSocket) -> None:
    client_id = str(uuid.uuid4())
    await hub.register(client_id, ws)
    await hub.broadcast_except(
        client_id,
        {
            "type": "system",
            "text": "有人进入大厅",
            "ts": int(time.time() * 1000),
        },
    )
    try:
        while True:
            raw = await ws.receive_text()
            try:
                data = json.loads(raw)
            except json.JSONDecodeError:
                continue
            if not isinstance(data, dict):
                continue
            if data.get("type") != "chat":
                continue
            text = (data.get("text") or "").strip()
            if not text:
                continue
            nickname = (data.get("nickname") or "访客").strip()[:32] or "访客"
            await hub.broadcast(
                {
                    "type": "chat",
                    "id": str(uuid.uuid4()),
                    "nickname": nickname,
                    "text": text[:2000],
                    "ts": int(time.time() * 1000),
                }
            )
    except WebSocketDisconnect:
        pass
    finally:
        hub.unregister(client_id)
        await hub.broadcast(
            {
                "type": "system",
                "text": "有人离开大厅",
                "ts": int(time.time() * 1000),
            }
        )
