// CRUD de mazos sobre localStorage.
import { storage } from "../../core/storage.js";
const KEY = "decks";
export const deckStore = {
  list: () => storage.get(KEY, []),
  save(deck) { const all = this.list().filter(d => d.id !== deck.id); storage.set(KEY, [...all, deck]); },
  remove(id) { storage.set(KEY, this.list().filter(d => d.id !== id)); },
};
