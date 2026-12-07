// Red P2P (WebRTC via PeerJS). El anfitrión es la autoridad: los invitados
// solo le hablan a él. Sin backend propio, compatible con GitHub Pages.
const PREFIX = "cartas-app-"; // cambiá esto por algo único para tu proyecto

export class Network {
  constructor() { this.peer = null; this.conns = new Map(); this.handlers = {}; this.isHost = false; this.hostConn = null; }
  on(type, fn) { (this.handlers[type] ||= []).push(fn); }
  _emit(type, data, from) { (this.handlers[type] || []).forEach(f => f(data, from)); }

  _open(id) {
    return new Promise((res, rej) => {
      this.peer = new Peer(id);
      this.peer.on("open", res);
      this.peer.on("error", rej);
    });
  }
  _wire(conn) {
    conn.on("data", m => this._emit(m.type, m.data, conn.peer));
    conn.on("close", () => { this.conns.delete(conn.peer); this._emit("peer-left", null, conn.peer); });
  }

  async host() {
    this.isHost = true;
    const code = Math.random().toString(36).slice(2, 8).toUpperCase();
    await this._open(PREFIX + code);
    this.peer.on("connection", conn => {
      conn.on("open", () => { this.conns.set(conn.peer, conn); this._wire(conn); this._emit("peer-joined", null, conn.peer); });
    });
    return code;
  }
  async join(code) {
    await this._open();
    return new Promise((res, rej) => {
      const conn = this.peer.connect(PREFIX + code.toUpperCase(), { reliable: true });
      conn.on("open", () => { this.hostConn = conn; this._wire(conn); res(); });
      this.peer.on("error", rej);
      setTimeout(() => rej(new Error("Tiempo agotado")), 10000);
    });
  }
  // Invitado -> host. Host -> todos.
  send(type, data) {
    const m = { type, data };
    if (this.isHost) this.conns.forEach(c => c.send(m));
    else this.hostConn?.send(m);
  }
  close() { this.handlers = {}; const p = this.peer; this.peer = null; this.conns.clear(); this.hostConn = null; try { p?.destroy(); } catch (e) { console.warn(e); } }
  sendTo(id, type, data) { this.conns.get(id)?.send({ type, data }); }
}


