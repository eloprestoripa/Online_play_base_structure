// Punto de entrada: registra las rutas y arranca el router.
import { Router } from "./core/router.js";
import { mountHome } from "./features/home/home.js";
import { mountDecks } from "./features/decks/decks.js";
import { mountPlay } from "./features/play/play.js";

const router = new Router(document.getElementById("app"), {
  "/": mountHome,
  "/mazos": mountDecks,
  "/jugar": mountPlay,
});
router.start();
