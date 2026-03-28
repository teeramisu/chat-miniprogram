const { wsURL } = require('../../config.js');

function makeSystemId(ts) {
  return `s-${ts}-${Math.random().toString(36).slice(2, 9)}`;
}

let socketHandlersBound = false;

Page({
  data: {
    nickname: '',
    inputValue: '',
    messages: [],
    intoView: '',
    connected: false,
  },

  onLoad() {
    this._loadNickname();
    this._bindSocketHandlers();
    this._connect();
  },

  onUnload() {
    wx.closeSocket();
  },

  _loadNickname() {
    let n = wx.getStorageSync('chat_nickname');
    if (!n) {
      n = `访客${Math.floor(1000 + Math.random() * 9000)}`;
      wx.setStorageSync('chat_nickname', n);
    }
    this.setData({ nickname: n });
  },

  onNicknameInput(e) {
    this.setData({ nickname: e.detail.value });
  },

  onNicknameBlur(e) {
    const n = (e.detail.value || '').trim().slice(0, 16) || '访客';
    wx.setStorageSync('chat_nickname', n);
    this.setData({ nickname: n });
  },

  onInput(e) {
    this.setData({ inputValue: e.detail.value });
  },

  _bindSocketHandlers() {
    if (socketHandlersBound) return;
    socketHandlersBound = true;
    wx.onSocketOpen(() => {
      this.setData({ connected: true });
    });
    wx.onSocketClose(() => {
      this.setData({ connected: false });
    });
    wx.onSocketError(() => {
      this.setData({ connected: false });
      wx.showToast({ title: '连接失败，请检查网络与 ws 域名', icon: 'none' });
    });
    wx.onSocketMessage((res) => {
      let payload;
      try {
        payload = JSON.parse(res.data);
      } catch (e) {
        return;
      }
      if (!payload || typeof payload !== 'object') return;

      const nick = this.data.nickname;
      let msg = { ...payload };

      if (msg.type === 'chat') {
        msg.isSelf = msg.nickname === nick;
        msg.id = msg.id || `c-${msg.ts || Date.now()}`;
      } else if (msg.type === 'system') {
        msg.id = makeSystemId(msg.ts || Date.now());
      } else {
        return;
      }

      const messages = this.data.messages.concat(msg);
      if (messages.length > 200) {
        messages.splice(0, messages.length - 200);
      }
      this.setData({
        messages,
        intoView: `m-${msg.id}`,
      });
    });
  },

  _connect() {
    wx.connectSocket({ url: wsURL });
  },

  reconnect() {
    wx.closeSocket();
    setTimeout(() => this._connect(), 300);
  },

  send() {
    const text = (this.data.inputValue || '').trim();
    if (!text || !this.data.connected) return;
    wx.sendSocketMessage({
      data: JSON.stringify({
        type: 'chat',
        nickname: this.data.nickname,
        text,
      }),
    });
    this.setData({ inputValue: '' });
  },
});
