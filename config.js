/**
 * 开发：本机先启动 backend（uvicorn），微信开发者工具里勾选「不校验合法域名」，
 *       使用下面 ws://127.0.0.1 即可。
 * 发布：1) 阿里云上部署 FastAPI + Nginx 开启 wss；
 *       2) 域名已备案，在微信公众平台配置 socket 合法域名（只填域名，不含路径）；
 *       3) 将 isProd 改为 true，并把 prodWsURL 改成你的 wss 地址。
 */
const isProd = false;

/** 正式环境 WebSocket 地址（须 wss://，路径与后端一致） */
const prodWsURL = 'wss://你的域名/ws/lobby';

const devWsURL = 'ws://127.0.0.1:8000/ws/lobby';

module.exports = {
  wsURL: isProd ? prodWsURL : devWsURL,
};
