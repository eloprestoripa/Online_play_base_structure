// Validación de acciones. Juego de prueba "Carta más alta".
export function validateAction(state, playerId, action) {
  if (!state.players.includes(playerId)) return false;
  if (action.type === "reset") return true;
  if (state.winner) return false;
  if (action.type === "draw") return state.resolved || state.draws[playerId] === undefined;
  return false;
}
