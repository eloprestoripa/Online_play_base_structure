// Pantalla Jugar: alterna entre lobby y partida.
import { Network } from "../../net/network.js";
import { mountLobby } from "./lobby.js";
import { mountMatch } from "./match.js";

export function mountPlay(el) {
  const net = new Network();
  el.innerHTML = `<a class="back" href="#/">← Volver</a><div id="play-view"></div>`;
  const view = el.querySelector("#play-view");
  let stop = null;
  const showLobby = () => { stop?.(); stop = mountLobby(view, net, showMatch); };
  const showMatch = (session) => { stop?.(); stop = mountMatch(view, net, session); };
  showLobby();
  return () => { stop?.(); net.close(); };
}
