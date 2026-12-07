// Pantalla Editar/Ver mazos.
// TODO(equipo mazos): listado, editor, catálogo de cartas, importar/exportar.
import { deckStore } from "./deck-store.js";
export function mountDecks(el) {
  el.innerHTML = `
    <a class="back" href="#/">← Volver</a>
    <h2>Mazos</h2>
    <p>Mazos guardados: ${deckStore.list().length}</p>
    <p>(Placeholder: acá va el editor de mazos)</p>`;
}
