// MOTOR (lógica pura). Juego de prueba: "Carta más alta", gana quien llegue a 3 puntos.
// createEngine(playerIds, names) -> { applyAction(playerId, action), getState() }
import { validateAction } from "./rules.js";
const GOAL = 3;
const fresh = (players, names) => ({ players, names, scores: Object.fromEntries(players.map(p => [p, 0])),
  draws: {}, resolved: false, roundWinners: [], winner: null, round: 1, goal: GOAL });

export function createEngine(playerIds, names = {}) {
  let s = fresh(playerIds, names);
  return {
    applyAction(pid, action) {
      if (!validateAction(s, pid, action)) return false;
      if (action.type === "reset") { s = fresh(playerIds, names); return true; }
      if (s.resolved) s = { ...s, draws: {}, resolved: false, roundWinners: [], round: s.round + 1 };
      const draws = { ...s.draws, [pid]: 1 + Math.floor(Math.random() * 13) };
      s = { ...s, draws };
      if (s.players.every(p => draws[p] !== undefined)) {
        const max = Math.max(...Object.values(draws));
        const w = s.players.filter(p => draws[p] === max);
        const scores = { ...s.scores };
        if (w.length === 1) scores[w[0]]++;
        s = { ...s, scores, resolved: true, roundWinners: w, winner: w.length === 1 && scores[w[0]] >= GOAL ? w[0] : null };
      }
      return true;
    },
    getState: () => s,
  };
}
