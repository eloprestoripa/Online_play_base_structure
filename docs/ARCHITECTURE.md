# Arquitectura

Sitio estático (GitHub Pages), JS con módulos ES, sin build. Router por hash.

| Carpeta | Responsabilidad | Dueño sugerido |
|---|---|---|
| `js/core/` | router, storage compartido | base |
| `js/features/home/` | pantalla principal | UI |
| `js/features/decks/` | editar/ver mazos (modelo, store, UI) | equipo mazos |
| `js/features/play/` | lobby y vista de partida | equipo online |
| `js/net/` | red P2P (PeerJS), host autoritativo | equipo online |
| `js/game/` | motor y reglas (puro, sin DOM/red) y render | equipo juego |
| `css/` | un CSS por sección | cada equipo el suyo |

Contratos entre módulos:
- Cada sección exporta `mountX(container, params)` y puede devolver `unmount()`.
- Motor: `createEngine(playerIds)` → `{ applyAction(playerId, action), getState() }`.
- Mazos: `deckStore.list()/save()/remove()`. (Pendiente: pasar el mazo elegido al motor.)

Reglas para no pisarse: cada equipo edita solo su carpeta; cambios en `core/` o en contratos se acuerdan antes.

---

# Guía de desarrollo

## Estructura completa
```
index.html              carga CSS, PeerJS (CDN) y js/main.js
css/                    base.css (variables) + un css por sección
js/main.js              registra rutas y arranca el router
js/core/                router.js, storage.js (compartido)
js/net/network.js       clase Network (host/join/send/on/close)
js/features/<seccion>/  una carpeta por pantalla
js/game/                engine.js, rules.js, render.js
docs/                   documentación
.github/workflows/      despliegue a GitHub Pages
```

## Probar en local
`python -m http.server 8000` y abrir `http://localhost:8000/`. Para probar online abrir dos pestañas (una en incógnito).

## Cómo editar cada placeholder
**Mazos** (`js/features/decks/`)
1. `deck-model.js`: definir el formato de carta/mazo y completar `validateDeck`.
2. `deck-store.js`: ya guarda en localStorage; ajustarlo si cambia el modelo.
3. `decks.js`: construir la UI (listado, editor, catálogo). Estilos en `css/decks.css`.

**Motor del juego** (`js/game/`)
1. `engine.js`: ampliar el estado inicial (mazos, manos, turnos) y la lógica dentro de `applyAction`. Debe ser puro: sin DOM ni red.
2. `rules.js`: `validateAction(state, playerId, action)` devuelve true/false.
3. `render.js`: dibujar `state` en el contenedor. `myId` sirve para ocultar la mano de los rivales.
4. Las acciones son objetos `{ type: "...", ... }`. Se envían desde la UI con `net.send("action", {...})`; el host las aplica y difunde el estado.

> Ojo: el estado completo se envía a todos. Si hay información oculta (manos), filtrar por jugador en el host antes de enviar (`net.sendTo(id, "state", ...)`).

**Online** (`js/features/play/`, `js/net/`)
- `lobby.js`: sala y jugadores. Agregar mensajes nuevos con `net.send("tipo", data)` y `net.on("tipo", (data, fromId) => ...)`.
- `match.js`: conecta red y motor. Si el motor necesita datos extra (mazo elegido), pasarlos en `createEngine`.
- `network.js`: cambiar `PREFIX` por uno único del proyecto.

## Cómo agregar una sección nueva (ej. "Reglas")
1. Crear `js/features/reglas/reglas.js`:
   ```js
   export function mountReglas(el) {
     el.innerHTML = `<a class="back" href="#/">← Volver</a><h2>Reglas</h2>`;
     return () => { /* limpieza opcional */ };
   }
   ```
2. Registrar la ruta en `js/main.js`: importar `mountReglas` y agregar `"/reglas": mountReglas`.
3. Agregar el link en `js/features/home/home.js`: `<a href="#/reglas">Reglas</a>`.
4. Si necesita estilos: crear `css/reglas.css` y enlazarlo en `index.html`.

## Convenciones
- Una sección = una carpeta + un css. No editar archivos de otra sección sin avisar.
- `core/` y los contratos (firma de `createEngine`, `mountX`, `deckStore`) se cambian solo de común acuerdo.
- Sin build ni dependencias: módulos ES nativos. Si se agrega una librería externa, cargarla por CDN en `index.html`.
- Datos locales: usar `storage` (prefijo `cartas:`), no `localStorage` directo.

## Despliegue
Push a `main` → el workflow publica en GitHub Pages (Settings → Pages → Source: GitHub Actions).
