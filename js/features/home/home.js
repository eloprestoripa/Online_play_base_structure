// Pantalla principal: título y menú.
export function mountHome(el) {
  el.innerHTML = `
    <section class="home">
      <h1>Juego de cartas online</h1>
      <nav class="home-menu">
        <a href="#/mazos">Editar / Ver mazos</a>
        <a href="#/jugar">Jugar partida</a>
      </nav>
    </section>`;
}
