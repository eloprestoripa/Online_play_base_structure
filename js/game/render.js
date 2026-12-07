// Dibujo del estado. dispatch(action) envía una acción al host.
export function renderState(el, s, me, dispatch) {
  const nm = id => (s.names[id] || id) + (id === me ? " (vos)" : "");
  const canDraw = !s.winner && (s.resolved || s.draws[me] === undefined);
  const rows = s.players.map(p => {
    const card = s.draws[p] !== undefined ? (s.resolved || p === me ? s.draws[p] : "?") : "…";
    return `<tr><td>${nm(p)}</td><td>Puntos: ${s.scores[p]}</td><td style="font-size:2rem">${card}</td></tr>`;
  }).join("");
  let msg = `Ronda ${s.round} — gana quien llegue a ${s.goal}`;
  if (s.resolved) msg = s.roundWinners.length === 1 ? `Ronda para ${nm(s.roundWinners[0])}` : "Empate";
  if (s.winner) msg = `🏆 Ganó ${nm(s.winner)}`;
  el.innerHTML = `<p>${msg}</p><table>${rows}</table>
    <button id="g-draw" ${canDraw ? "" : "disabled"}>Sacar carta</button>
    <button id="g-reset">Reiniciar</button>`;
  el.querySelector("#g-draw").onclick = () => dispatch({ type: "draw" });
  el.querySelector("#g-reset").onclick = () => dispatch({ type: "reset" });
}
