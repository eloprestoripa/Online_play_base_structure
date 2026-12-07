// Vista de partida: conecta la red con el motor (js/game).
// El host procesa acciones con engine.applyAction y difunde el estado.
import { createEngine } from "../../game/engine.js";
import { renderState } from "../../game/render.js";

export function mountMatch(el, net, { players, isHost }) {
  el.innerHTML = `<h2>Partida</h2><div class="play-area" id="m-area"></div>`;
  const area = el.querySelector("#m-area");
  const me = net.peer.id;
  let engine = null;
  const show = s => renderState(area, s, me, dispatch);
  const publish = () => { const s = engine.getState(); net.send("state", s); show(s); };
  function dispatch(action) {
    if (isHost) { engine.applyAction(me, action); publish(); }
    else net.send("action", action);
  }
  if (isHost) {
    engine = createEngine([...players.keys()], Object.fromEntries(players));
    net.on("action", (a, from) => { engine.applyAction(from, a); publish(); });
    publish();
  } else net.on("state", show);
}
