// Lobby: crear/unirse a sala, lista de jugadores. Llama onStart({players,isHost}) al iniciar.
// TODO(equipo red/lobby): elegir mazo, estado "listo", expulsar, chat, reconexión.
export function mountLobby(el, net, onStart) {
  const players = new Map();
  const off = [];
  el.innerHTML = `
    <h2>Jugar partida</h2>
    <div id="l-menu">
      <input id="l-name" placeholder="Tu nombre" maxlength="20"><br>
      <button id="l-create">Crear sala</button>
      <input id="l-code" placeholder="Código" maxlength="6"><button id="l-join">Unirse</button>
    </div>
    <div id="l-room" hidden>
      <p>Sala: <strong id="l-roomcode"></strong></p>
      <ul id="l-players"></ul>
      <button id="l-start" hidden>Iniciar partida</button>
    </div>
    <p id="l-status"></p>`;
  const $ = s => el.querySelector(s);
  const name = () => $("#l-name").value.trim() || "Jugador" + Math.floor(Math.random() * 100);
  const draw = () => $("#l-players").innerHTML = [...players.values()].map(n => `<li>${n}</li>`).join("");
  const enter = code => { $("#l-menu").hidden = true; $("#l-room").hidden = false; $("#l-roomcode").textContent = code; };
  const session = () => ({ players: new Map(players), isHost: net.isHost });

  $("#l-create").onclick = async () => {
    const my = name();
    try { enter(await net.host()); } catch (e) { $("#l-status").textContent = e.message; return; }
    players.set(net.peer.id, my); draw(); $("#l-start").hidden = false;
    const bc = () => net.send("players", [...players]);
    net.on("hello", (n, from) => { players.set(from, n); draw(); bc(); });
    net.on("peer-left", (_, from) => { players.delete(from); draw(); bc(); });
    $("#l-start").onclick = () => { net.send("start"); onStart(session()); };
  };
  $("#l-join").onclick = async () => {
    const code = $("#l-code").value.trim().toUpperCase();
    try { await net.join(code); } catch (e) { $("#l-status").textContent = "No se pudo unir: " + e.message; return; }
    enter(code); net.send("hello", name());
    net.on("players", l => { players.clear(); l.forEach(([i, n]) => players.set(i, n)); draw(); });
    net.on("start", () => onStart(session()));
  };
}
